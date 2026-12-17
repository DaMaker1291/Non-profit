import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_10: Record<string, TaughtLesson> = {
  "electricity-circuits": {
    hook:
      "Dos bombillas idénticas. Una pila. Conéctalas una después de la otra. Las dos se ven tenues. Ahora conéctalas en paralelo. Da a cada bombilla su propio camino de vuelta a la pila. Las dos se ven tan brillantes como una bombilla sola.",
    why:
      "Las bombillas no cambiaron. La pila no cambió. Así que la diferencia debe estar en lo que recibe cada bombilla. Un circuito es una historia de energía contada en dos monedas. La carga fluye y nunca se gasta. La energía por carga se entrega y se gasta. Mantén esas dos cosas separadas y este tema es sencillo.",
    sections: [
      {
        heading: "La corriente es carga que pasa, no carga que se gasta",
        paragraphs: [
          "Un circuito es un camino cerrado para la carga. La corriente es la tasa a la que la carga pasa por un punto. Se mide en amperios. Un amperio es un culombio cada segundo.",
          "Un culombio es una cantidad grande de carga. La carga nunca se crea ni se pierde. Así que en un bucle, la misma carga pasa por todos los puntos. La corriente es la misma antes de la bombilla que después de ella.",
          "Una bombilla no gasta corriente. Toma energía de la carga que pasa a través de ella. Por eso un amperímetro marca lo mismo en cualquier punto de un bucle en serie.",
          "Un amperímetro es el medidor que mide la corriente. Las dos lecturas a cada lado de un componente no son un antes y un después. Si la corriente se gastara, la carga se acumularía dentro de la bombilla. Nada en la física permite eso.",
        ],
        keyTerms: ["corriente", "carga", "amperio", "amperímetro"],
        question: "Una bombilla está en un bucle en serie. ¿Cómo es la corriente después de la bombilla comparada con la corriente antes de ella?",
        choices: [
          c("Es la misma", true, "La carga se conserva, así que la misma carga pasa por todos los puntos de un bucle en serie."),
          c("Es menor, porque la bombilla gasta algo", false, "La bombilla transfiere energía, no carga. La corriente no se gasta."),
          c("Es mayor, porque la bombilla añade carga", false, "Una bombilla no crea carga; la carga se conserva."),
          c("Es cero después de la bombilla", false, "El bucle está cerrado, así que la corriente continúa después de la bombilla."),
        ],
        why: "La carga se conserva, así que la corriente es la misma en todo un bucle en serie.",
        rule: "La corriente es la tasa de flujo de carga, y la carga nunca se gasta en un circuito.",
        quickGo: q("¿Qué toma una bombilla de la carga que pasa a través de ella?", [
          c("Energía", true, "La bombilla transfiere energía de la carga a la luz y al calor."),
          c("Carga", false, "La carga no se gasta; la misma carga continúa por el bucle."),
          c("Corriente", false, "La corriente es la tasa de flujo de carga y sigue igual en serie."),
          c("Resistencia", false, "La resistencia es una propiedad de la bombilla, no algo que la carga ceda."),
        ]),
      },
      {
        heading: "La diferencia de potencial es energía por carga, y es lo que se reparte",
        paragraphs: [
          "La pila da a cada culombio una cierta cantidad de energía. Cuando la carga pasa por un componente, algo de energía sale como luz y calor. La diferencia de potencial a través de ese componente cuenta la energía.",
          "Es la energía transferida por cada culombio que pasa. Su unidad es el voltio. Un voltio es un julio por culombio. Así que el número y su unidad forman parte de la respuesta.",
          "En un bucle en serie, la carga pasa por cada componente por turno. La energía por culombio se reparte en etapas. Así que las diferencias de potencial se suman a la tensión de la fuente.",
          "En un circuito en paralelo, cada rama está directamente a través de la fuente. Cada rama recibe toda la energía por culombio. Así que cada rama tiene toda la tensión de la fuente. La corriente se divide entonces, porque la carga tiene más de una ruta.",
          "Un voltímetro mide la diferencia de potencial. Se conecta a través de un componente, no en línea con él.",
        ],
        keyTerms: ["diferencia de potencial", "voltio", "voltímetro"],
        question: "Dos bombillas idénticas están en serie a través de una fuente de 12 V. ¿Cuál es la diferencia de potencial a través de cada bombilla?",
        choices: [
          c("6 V", true, "La tensión de la fuente se reparte por igual, así que cada bombilla recibe 12 ÷ 2 = 6 V."),
          c("12 V", false, "En serie la tensión se reparte; cada bombilla no recibe toda la fuente."),
          c("24 V", false, "Las tensiones se suman a la fuente, así que cada una es menor que 12 V, no mayor."),
          c("0 V", false, "Las dos bombillas están a través de la fuente y cada una toma algo de tensión."),
        ],
        why: "En serie las diferencias de potencial se suman a la tensión de la fuente.",
        rule: "La diferencia de potencial es energía por culombio; en serie se reparte, y en paralelo cada rama recibe toda la fuente.",
        quickGo: q("Dos bombillas están en paralelo a través de una fuente de 6 V. ¿Cuál es la diferencia de potencial a través de cada bombilla?", [
          c("6 V", true, "Cada rama en paralelo está directamente a través de la fuente, así que cada una recibe los 6 V completos."),
          c("3 V", false, "Eso sería cierto en serie con bombillas idénticas, no en paralelo."),
          c("12 V", false, "Las ramas en paralelo no suman tensiones; cada una recibe la tensión de la fuente."),
          c("0 V", false, "Cada rama está conectada a través de la fuente."),
        ]),
      },
      {
        heading: "La resistencia es la oposición que fija la corriente",
        paragraphs: [
          "La resistencia mide cuánto se opone un componente a la corriente. Su unidad es el ohmio. Para un componente a temperatura constante, la corriente es proporcional a la diferencia de potencial.",
          "Proporcional significa que una se duplica cuando la otra se duplica. La constante de esa relación es la resistencia. Así que la diferencia de potencial es igual a la corriente por la resistencia.",
          "Reordenar es la habilidad cotidiana. La resistencia es la tensión dividida por la corriente. La corriente es la tensión dividida por la resistencia.",
          "Esa regla supone que la temperatura se mantiene igual. Una bombilla de filamento se calienta al brillar. Su resistencia sube al calentarse. Así que su gráfica de corriente frente a tensión se curva. La línea no es recta.",
          "Nombrar la suposición es parte de usar la ecuación con honestidad. Algunos componentes rompen la suposición a propósito. Un termistor cambia su resistencia con la temperatura. Un diodo deja pasar la corriente en un solo sentido.",
        ],
        keyTerms: ["resistencia", "ohmio", "termistor", "diodo"],
        question: "Una fuente de 12 V impulsa 3 A a través de una resistencia. ¿Cuál es su resistencia?",
        choices: [
          c("4 Ω", true, "R = V ÷ I = 12 V ÷ 3 A = 4 Ω."),
          c("36 Ω", false, "Multiplica solo si quieres obtener tensión a partir de corriente y resistencia; aquí divide."),
          c("0.25 Ω", false, "Eso divide corriente entre tensión, al revés."),
          c("4 V", false, "La resistencia se mide en ohmios, no en voltios."),
        ],
        why: "Reordena V = I R para obtener R = V ÷ I.",
        rule: "V = I R se cumple para un componente a temperatura constante, y la resistencia se mide en ohmios.",
        quickGo: q("¿Por qué se curva la gráfica corriente–tensión de una bombilla de filamento?", [
          c("Su resistencia sube al calentarse", true, "El filamento se calienta, así que su resistencia aumenta y la gráfica no es una línea recta."),
          c("Su resistencia se mantiene constante", false, "Una resistencia constante daría una línea recta que pasa por el origen."),
          c("Su tensión es siempre cero", false, "La bombilla tiene una tensión a través de ella; la curva se debe al calentamiento."),
          c("Deja de cumplir la conservación de la carga", false, "La carga se sigue conservando; solo falla la suposición de temperatura constante."),
        ]),
        formula: {
          notation: "V = I R",
          meaning: "V es la diferencia de potencial en voltios, I es la corriente en amperios y R es la resistencia en ohmios.",
          example: "Una fuente de 12 V que impulsa 3 A a través de una resistencia da R = 12 ÷ 3 = 4 Ω.",
        },
      },
      {
        heading: "Serie y paralelo son consecuencias, no convenciones",
        paragraphs: [
          "En serie hay un solo camino. La corriente no tiene otro sitio adonde ir. Así que es la misma en todo el bucle. Las resistencias se suman, porque la carga es empujada a través de cada obstáculo por turno.",
          "En paralelo hay varios caminos. La corriente se divide entre ellos. La resistencia total baja. Un camino nuevo facilita el paso de la carga. Así que un circuito en paralelo toma más corriente de la misma fuente.",
          "Las dos reglas salen de los mismos dos hechos. La carga se conserva en un nudo. La energía por culombio se conserva alrededor de un bucle.",
          "Un alumno que puede deducir las reglas puede empezar una pregunta nueva. Esa pregunta puede ser una que nunca ha visto. Un alumno que memorizó «en serie se suma» no tiene nada a lo que recurrir. Un circuito mixto necesita las dos reglas a la vez.",
        ],
        keyTerms: ["serie", "paralelo", "resistencia total"],
        question: "Dos resistencias de 6 Ω están en serie a través de una fuente de 12 V. ¿Cuál es la corriente?",
        choices: [
          c("1 A", true, "Resistencia total = 6 + 6 = 12 Ω; I = V ÷ R = 12 ÷ 12 = 1 A."),
          c("2 A", false, "Eso usa solo una resistencia de 6 Ω en lugar de la total de 12 Ω."),
          c("0.5 A", false, "Eso usa 24 Ω, pero las resistencias en serie suman 12 Ω."),
          c("12 A", false, "Divide 12 V entre 12 Ω; no dejes la tensión como corriente."),
        ],
        why: "En serie las resistencias se suman; después usa I = V ÷ R.",
        rule: "En serie la corriente es la misma y las resistencias se suman; en paralelo la tensión es la misma y las corrientes se suman.",
        quickGo: q("Dos bombillas de 3 Ω están en paralelo a través de una fuente de 6 V. ¿Cuál es la corriente total de la fuente?", [
          c("4 A", true, "Cada rama toma 6 ÷ 3 = 2 A, así que el total es 2 + 2 = 4 A."),
          c("1 A", false, "Eso usa una resistencia total de 6 Ω, pero la resistencia en paralelo es menor."),
          c("2 A", false, "Esa es la corriente de una rama, no el total."),
          c("12 A", false, "Divide la tensión de cada rama entre su resistencia antes de sumar."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar por qué la corriente no se gasta en una bombilla?",
      "¿Puedes explicar qué mide la diferencia de potencial?",
      "¿Puedes usar V = I R y nombrar su suposición?",
      "¿Puedes calcular corrientes y tensiones en serie y en paralelo?",
    ],
  },

  "moles-calcs": {
    hook:
      "No puedes contar 6.02 × 10²³ partículas una a una. Puedes pesar una muestra. El mol une esas dos acciones. Es un número fijo de partículas. La masa de un mol en gramos es igual a la masa molar relativa de la sustancia. Esa masa es la masa molar, en gramos por mol. Así un químico puede convertir una lectura de una balanza en una cuenta de partículas y después convertir la cuenta de vuelta en una masa de producto.",
    why:
      "Todo cálculo químico hace el mismo movimiento. Obtén primero la cantidad en moles. Después usa una proporción. Una masa, un volumen de disolución y una ecuación ajustada no se pueden comparar tal como están. El mol les da una unidad común. También decide qué puede producir una reacción: el reactivo que se acaba primero limita el producto.",
    sections: [
      {
        heading: "Un mol es una cuenta que se puede pesar",
        paragraphs: [
          "Un mol es una cantidad de sustancia. Contiene 6.02 × 10²³ partículas. Ese número es la constante de Avogadro. Un mol no es una masa ni un volumen; es una cuenta.",
          "La masa de un mol en gramos es igual a la masa molar relativa. Un mol de carbono-12 son 12 g, un mol de agua son unos 18 g y un mol de hidróxido de sodio son 40 g. Cada muestra contiene el mismo número de unidades fórmula.",
          "La masa molar relativa, Mr, se halla sumando las masas atómicas relativas de cada átomo de la fórmula. Para NaOH, Mr = 23 + 16 + 1 = 40. Para CO₂, Mr = 12 + 2 × 16 = 44. La masa molar M es la masa de un mol en g/mol, y n = m ÷ M.",
        ],
        keyTerms: ["mol", "constante de Avogadro", "masa molar relativa", "masa molar"],
        question: "¿Cuál es la masa molar de CO₂? (C = 12, O = 16)",
        choices: [
          c("44 g/mol", true, "Mr = 12 + 2 × 16 = 44. La masa molar tiene el mismo número pero la unidad g/mol."),
          c("12 g/mol", false, "12 es solo la contribución del carbono. Suma dos átomos de oxígeno: 12 + 32 = 44."),
          c("32 g/mol", false, "32 es solo los dos átomos de oxígeno. Suma el carbono: 12 + 32 = 44."),
          c("28 g/mol", false, "28 es la masa molar del monóxido de carbono, CO. El dióxido de carbono tiene dos oxígenos: 44."),
        ],
        why: "Mr = 12 + 2 × 16 = 44. La masa molar tiene el mismo número pero la unidad g/mol.",
        rule: "Un mol son 6.02 × 10²³ partículas, y su masa en gramos es igual a la masa molar relativa; n = m ÷ M.",
        quickGo: q("¿Cuántos moles hay en 10.0 g de CaCO₃? (M = 100 g/mol)", [
          c("0.100 mol", true, "n = m ÷ M = 10.0 ÷ 100 = 0.100 mol."),
          c("0.0100 mol", false, "Eso divide entre 1000 en lugar de 100. n = 10.0 ÷ 100 = 0.100 mol."),
          c("1.00 mol", false, "Un mol de CaCO₃ son 100 g. 10.0 g es una décima parte, 0.100 mol."),
          c("10.0 mol", false, "Eso trata los gramos como moles. Divide entre la masa molar 100 g/mol: 0.100 mol."),
        ]),
        formula: {
          notation: "n = m ÷ M",
          meaning: "n son moles, m es la masa en gramos y M es la masa molar en g/mol. La masa molar relativa Mr no tiene unidad; M tiene la unidad g/mol.",
          example: "NaOH: 8.0 g ÷ 40 g/mol = 0.20 mol. Comprobación: 0.20 mol × 40 g/mol = 8.0 g.",
        },
      },
      {
        heading: "Trabaja en moles y luego convierte a la unidad pedida",
        paragraphs: [
          "La mayoría de las preguntas dan una cantidad y piden otra. Cambia primero la cantidad dada a moles. Después usa el enlace químico. Después cambia la respuesta a la unidad pedida.",
          "Toma 8.0 g de hidróxido de sodio. Mr = 40, así que su masa molar M = 40 g/mol. Entonces n = 8.0 ÷ 40 = 0.20 mol. Vuelve al otro sentido: m = 0.20 × 40 = 8.0 g. El paso inverso es la comprobación.",
          "Una pregunta de disolución da concentración y volumen en lugar de masa. La concentración es la cantidad de soluto en un decímetro cúbico de disolución, en mol/dm³. Un decímetro cúbico son 1000 cm³, así que divide primero un volumen en cm³ entre 1000. Después usa n = c × V.",
        ],
        keyTerms: ["concentración", "decímetro cúbico", "masa molar"],
        question: "¿Cuál es la cantidad en 25.0 cm³ de hidróxido de sodio 0.100 mol/dm³?",
        choices: [
          c("0.00250 mol", true, "V = 25.0 ÷ 1000 = 0.0250 dm³. Entonces n = c × V = 0.100 × 0.0250 = 0.00250 mol."),
          c("2.50 mol", false, "Eso usa 25 dm³ en lugar de 0.0250 dm³. Divide cm³ entre 1000 primero. n = 0.00250 mol."),
          c("0.250 mol", false, "Eso divide entre 100 en lugar de 1000. 25.0 cm³ son 0.0250 dm³, así que n = 0.00250 mol."),
          c("0.0250 mol", false, "0.0250 es el volumen en dm³, no la cantidad. Multiplica por 0.100 mol/dm³ para obtener 0.00250 mol."),
        ],
        why: "V = 25.0 ÷ 1000 = 0.0250 dm³. Entonces n = c × V = 0.100 × 0.0250 = 0.00250 mol.",
        rule: "Convierte primero la cantidad dada a moles, después aplica el enlace químico y después convierte a la unidad pedida.",
        quickGo: q("¿Cuál es la masa de 0.250 mol de CaCO₃? (M = 100 g/mol)", [
          c("25.0 g", true, "m = n × M = 0.250 × 100 = 25.0 g."),
          c("0.00250 g", false, "Eso divide entre 100 en lugar de multiplicar. m = 0.250 × 100 = 25.0 g."),
          c("250 g", false, "Eso es diez veces demasiado grande. m = 0.250 × 100 = 25.0 g."),
          c("100 g", false, "100 g es un mol. 0.250 mol es un cuarto de eso, 25.0 g."),
        ]),
        formula: {
          notation: "n = c × V",
          meaning: "n son moles, c es la concentración en mol/dm³ y V es el volumen en dm³. Convierte cm³ a dm³ dividiendo entre 1000.",
          example: "25.0 cm³ = 0.0250 dm³. 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol.",
        },
      },
      {
        heading: "La ecuación ajustada da una proporción en moles",
        paragraphs: [
          "Los coeficientes de una ecuación ajustada dan la proporción en moles en la que reaccionan las partículas. En 2H₂ + O₂ → 2H₂O, dos moles de hidrógeno reaccionan con un mol de oxígeno para formar dos moles de agua.",
          "Los coeficientes no son masas. Dos moles de H₂ tienen una masa de unos 4 g, y un mol de O₂ tiene una masa de unos 32 g. Cambia primero cada masa a moles.",
          "La combustión del propano es un ejemplo completo. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Toma 4.4 g de propano, con M = 44 g/mol. Entonces n = 4.4 ÷ 44 = 0.10 mol. La proporción da 0.40 mol de agua. Su masa es 0.40 × 18 = 7.2 g.",
        ],
        keyTerms: ["proporción en moles", "coeficiente", "ecuación ajustada"],
        question: "En C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, ¿cuántos moles de agua se forman a partir de 0.10 mol de propano?",
        choices: [
          c("0.40 mol", true, "La proporción en moles es 1 propano : 4 agua. 0.10 mol × 4 = 0.40 mol de agua."),
          c("0.10 mol", false, "Esa es la cantidad de propano. La ecuación da 4 de agua por cada 1 de propano, así que son 0.40 mol."),
          c("0.30 mol", false, "El coeficiente del agua es 4, no 3. 0.10 × 4 = 0.40 mol."),
          c("0.020 mol", false, "Eso divide por la proporción en lugar de multiplicar. 0.10 × 4 = 0.40 mol."),
        ],
        why: "La proporción en moles es 1 propano : 4 agua. 0.10 mol × 4 = 0.40 mol de agua.",
        rule: "Usa los coeficientes de la ecuación ajustada como proporción en moles, nunca como proporción de masas.",
        quickGo: q("¿Qué masa de dióxido de carbono se forma a partir de 0.30 mol? (M = 44 g/mol)", [
          c("13.2 g", true, "m = n × M = 0.30 × 44 = 13.2 g."),
          c("0.0068 g", false, "Eso divide entre 44 en lugar de multiplicar. m = 0.30 × 44 = 13.2 g."),
          c("1.32 g", false, "Eso multiplica por 4.4 en lugar de 44. m = 0.30 × 44 = 13.2 g."),
          c("44 g", false, "44 g es un mol. 0.30 mol es menos de un mol, así que la masa es 13.2 g."),
        ]),
        formula: {
          notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
          meaning: "Los coeficientes dan la proporción en moles: 1 mol de propano : 5 mol de oxígeno : 3 mol de dióxido de carbono : 4 mol de agua.",
          example: "4.4 g C₃H₈ ÷ 44 g/mol = 0.10 mol. 0.10 × 4 = 0.40 mol H₂O. 0.40 × 18 = 7.2 g.",
        },
      },
      {
        heading: "El reactivo limitante se acaba primero",
        paragraphs: [
          "Los reactivos a menudo no se suministran en la proporción exacta. Uno de ellos se agota primero. Ese reactivo es el reactivo limitante. Limita la cantidad de producto. El otro reactivo está en exceso.",
          "Divide la cantidad de cada reactivo entre su coeficiente. El cociente más pequeño marca el reactivo limitante. Para 2H₂ + O₂ → 2H₂O con 4.0 mol H₂ y 1.0 mol O₂, el hidrógeno da 4.0 ÷ 2 = 2.0 y el oxígeno da 1.0 ÷ 1 = 1.0. El oxígeno tiene el cociente menor, así que limita la reacción.",
          "El producto son 2.0 mol de agua, y quedan 2.0 mol de hidrógeno. Una vez que tienes el reactivo limitante, usa su cantidad con la proporción. No uses la cantidad en exceso como si toda ella hubiera reaccionado.",
        ],
        keyTerms: ["reactivo limitante", "exceso", "cociente"],
        question: "En 2H₂ + O₂ → 2H₂O con 4.0 mol H₂ y 1.0 mol O₂, ¿qué reactivo es limitante?",
        choices: [
          c("Oxígeno", true, "Divide cada cantidad entre su coeficiente: H₂ da 4.0 ÷ 2 = 2.0, O₂ da 1.0 ÷ 1 = 1.0. El cociente más pequeño es el oxígeno, así que el oxígeno limita la reacción."),
          c("Hidrógeno", false, "El hidrógeno da 4.0 ÷ 2 = 2.0 y el oxígeno da 1.0 ÷ 1 = 1.0. El oxígeno tiene el cociente menor, así que el oxígeno es limitante."),
          c("Agua", false, "El agua es un producto, no un reactivo. El reactivo limitante es el oxígeno."),
          c("Ninguno es limitante", false, "Las cantidades no están en la proporción 2:1. El oxígeno se acaba primero, así que es limitante."),
        ],
        why: "Divide cada cantidad entre su coeficiente: H₂ da 4.0 ÷ 2 = 2.0, O₂ da 1.0 ÷ 1 = 1.0. El cociente más pequeño es el oxígeno, así que el oxígeno limita la reacción.",
        rule: "El reactivo limitante tiene la menor cantidad dividida entre su coeficiente, y limita el producto.",
        quickGo: q("¿Cuántos moles de agua se forman a partir de 2.0 mol H₂ y 2.0 mol O₂?", [
          c("2.0 mol", true, "H₂ da 2.0 ÷ 2 = 1.0 y O₂ da 2.0 ÷ 1 = 2.0. El hidrógeno es limitante. La proporción da 2.0 ÷ 2 × 2 = 2.0 mol de agua."),
          c("4.0 mol", false, "Eso supone que todo el oxígeno reacciona. El hidrógeno es limitante: 2.0 mol H₂ forman 2.0 mol H₂O."),
          c("1.0 mol", false, "Eso usa solo un hidrógeno por agua. La ecuación necesita dos H₂ por O₂, lo que da 2.0 mol de agua."),
          c("3.0 mol", false, "Eso suma los reactivos en lugar de usar el reactivo limitante. 2.0 mol H₂ dan 2.0 mol de agua."),
        ]),
        formula: {
          notation: "limitante = menor (moles ÷ coeficiente)",
          meaning: "Divide los moles de cada reactivo entre su coeficiente en la ecuación ajustada. El cociente más pequeño identifica el reactivo limitante.",
          example: "H₂: 4.0 ÷ 2 = 2.0; O₂: 1.0 ÷ 1 = 1.0. El oxígeno es limitante.",
        },
      },
      {
        heading: "Comprueba la unidad, el orden de magnitud y el cálculo inverso",
        paragraphs: [
          "Tres comprobaciones detectan la mayoría de los errores con moles. Primera, la unidad: gramos ÷ masa molar da moles, concentración × volumen en dm³ da moles, y moles × masa molar da gramos. Segunda, el tamaño: unos pocos gramos de un compuesto suelen ser una fracción de mol. Tercera, el inverso: multiplica tu respuesta de vuelta y mira si vuelve el valor inicial.",
          "Mantén la conversión de volumen fuera de la proporción. Cambiar 25.0 cm³ a 0.0250 dm³ es un paso de medición. Aplicar los coeficientes es un paso químico.",
          "Redondea solo al final y da la unidad que pide la pregunta. Una respuesta de concentración necesita mol/dm³, una respuesta de masa necesita gramos y una respuesta de cantidad necesita moles. Por último, pregunta si la respuesta tiene sentido químico: una reacción no puede producir más producto del que permite el reactivo limitante.",
        ],
        keyTerms: ["masa molar", "concentración", "reactivo limitante"],
        question: "Un alumno calcula 0.0025 para una cantidad en moles pero no escribe unidad. ¿Por qué hace falta la unidad?",
        choices: [
          c("Sin unidad, el número podría ser una masa, un volumen o una cantidad", true, "La unidad dice qué mide el número. 0.0025 mol es una cantidad, mientras que 0.0025 g es una masa y 0.0025 dm³ es un volumen."),
          c("Las unidades no importan en química", false, "Las unidades importan porque muestran qué cantidad se midió. Sin ellas, el número es ambiguo."),
          c("La unidad cambia el número", false, "La unidad no cambia el número; etiqueta qué mide el número."),
          c("Una unidad convierte la respuesta en una proporción", false, "Una proporción no tiene unidad. Moles, gramos y dm³ son unidades de cantidad, masa y volumen."),
        ],
        why: "La unidad dice qué mide el número. 0.0025 mol es una cantidad, mientras que 0.0025 g es una masa y 0.0025 dm³ es un volumen.",
        rule: "Comprueba la unidad, el tamaño y el cálculo inverso, y redondea solo al final.",
        quickGo: q("¿Qué cálculo da moles a partir de una masa?", [
          c("Gramos ÷ masa molar", true, "n = m ÷ M. Gramos divididos por gramos por mol deja moles."),
          c("Gramos × masa molar", false, "Multiplicar da gramos al cuadrado por mol, no moles. Divide la masa entre la masa molar."),
          c("Moles × masa molar", false, "Eso da masa en gramos. Para obtener moles a partir de masa, divide entre la masa molar."),
          c("Concentración ÷ volumen", false, "Eso da mol/dm⁶, no moles. Moles = concentración × volumen."),
        ]),
      },
    ],
    summary: [
      "¿Puedes convertir masa a moles y de vuelta?",
      "¿Puedes convertir concentración y volumen a moles?",
      "¿Puedes usar una ecuación ajustada como proporción en moles y mostrar el desarrollo?",
      "¿Puedes identificar el reactivo limitante?",
    ],
  },
};
