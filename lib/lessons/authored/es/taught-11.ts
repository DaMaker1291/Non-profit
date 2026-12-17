import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const SPANISH_TAUGHT_11: Record<string, TaughtLesson> = {
  "equations-stoich": {
    hook:
      "Una cocina de gas quema metano con una llama azul limpia. Una caldera defectuosa quema el mismo metano con una llama amarilla. Esa llama produce un gas que puede matar a la gente mientras duerme. El combustible es el mismo. El suministro de aire no. La cantidad de oxígeno que llegó a la llama cambió el producto.",
    why:
      "La química tiene una afirmación central sobre los átomos. Una reacción nunca los crea ni los destruye. Solo los reorganiza. Una ecuación tiene que registrar eso. Una vez que el registro es correcto, la ecuación también dice cuánto se necesita y se produce de cada sustancia.",
    sections: [
      {
        heading: "Una ecuación registra la conservación. No es una descripción.",
        paragraphs: [
          "Una ecuación química ajustada muestra el mismo número de átomos de cada elemento antes y después de una reacción. Los átomos solo se reorganizan. Para la combustión del metano, CH₄ + 2O₂ → CO₂ + 2H₂O tiene un carbono, cuatro hidrógenos y cuatro oxígenos en cada lado.",
          "Cuenta cada elemento por separado en los dos lados. Si una cuenta difiere, la ecuación ha inventado o perdido materia. Ninguna reacción real hace eso. Por eso una ecuación ajustada es un registro de conservación, no una descripción de cómo ocurre la reacción.",
          "Los coeficientes también planifican un proceso real. Una cocina de gas quema metano con abundante aire y da una llama azul. Una caldera defectuosa quema el mismo metano con demasiado poco aire y produce monóxido de carbono, que puede matar a la gente mientras duerme.",
        ],
        keyTerms: ["ecuación química ajustada", "conservación"],
        question: "El metano arde como CH₄ + 2O₂ → CO₂ + 2H₂O. ¿Cuántos átomos de oxígeno hay en cada lado?",
        choices: [
          c("Cuatro en cada lado", true, "2O₂ da cuatro átomos de oxígeno, y CO₂ + 2H₂O también da cuatro. La ecuación conserva el oxígeno."),
          c("Dos en cada lado", false, "2O₂ significa dos moléculas de oxígeno, que son cuatro átomos de oxígeno, no dos."),
          c("Tres en cada lado", false, "Cuenta el oxígeno en CO₂ y en 2H₂O: dos más dos da cuatro."),
          c("Seis en cada lado", false, "Cuenta el oxígeno en 2O₂ a la izquierda y en CO₂ + 2H₂O a la derecha: cuatro en cada lado, no seis."),
        ],
        why: "2O₂ da cuatro átomos de oxígeno, y CO₂ + 2H₂O también da cuatro. La ecuación conserva el oxígeno.",
        rule: "Una ecuación ajustada tiene el mismo número de átomos de cada elemento en los dos lados, porque una reacción solo reorganiza átomos.",
        quickGo: q("El propano arde como C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. ¿Cuántos átomos de oxígeno hay a la derecha?", [
          c("Diez", true, "3CO₂ da seis átomos de oxígeno y 4H₂O da cuatro, así que la derecha tiene diez. Los cinco O₂ de la izquierda también dan diez."),
          c("Ocho", false, "Cuenta el oxígeno en 3CO₂ y 4H₂O: seis más cuatro da diez, no ocho."),
          c("Cinco", false, "Cinco es el número de moléculas de O₂ a la izquierda, no el número de átomos de oxígeno a la derecha."),
          c("Trece", false, "Cuenta el oxígeno en 3CO₂ y 4H₂O: seis más cuatro da diez, no trece."),
        ]),
        formula: {
          notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
          meaning: "CH₄ es metano, O₂ es oxígeno, CO₂ es dióxido de carbono y H₂O es agua. Los coeficientes cuentan moléculas, y cada elemento tiene el mismo número de átomos en los dos lados.",
          example: "Un carbono, cuatro hidrógenos y cuatro oxígenos aparecen en cada lado.",
        },
      },
      {
        heading: "Un número delante cambia la cantidad. Un número dentro cambia la sustancia.",
        paragraphs: [
          "Un número delante de una fórmula es un coeficiente. Multiplica toda la especie. Dos O₂ significa cuatro átomos de oxígeno, no dos. Un número pequeño dentro de una fórmula es un subíndice y pertenece a la sustancia misma.",
          "H₂O es agua, mientras que H₂O₂ es peróxido de hidrógeno, una lejía. Las dos son sustancias químicas reales, así que un subíndice nunca es tuyo para cambiarlo. Cambiar H₂O por H₂O₂ puede ajustar los átomos, pero describe una reacción distinta.",
          "El único movimiento permitido es poner un coeficiente delante de una fórmula entera o cambiar uno. Sigue hasta que cada elemento coincida en los dos lados. El conjunto de números enteros más pequeño es la respuesta que espera un examinador.",
        ],
        keyTerms: ["coeficiente", "subíndice"],
        question: "En 2H₂ + O₂ → 2H₂O, ¿qué significa el 2 delante de H₂?",
        choices: [
          c("Dos moléculas de hidrógeno", true, "Un coeficiente multiplica toda la fórmula. 2H₂ significa dos moléculas de hidrógeno, que son cuatro átomos de hidrógeno."),
          c("Dos átomos de hidrógeno en cada molécula", false, "Eso se escribiría H₂, con el 2 como subíndice. El 2 de delante cuenta moléculas enteras."),
          c("El hidrógeno tiene una masa de 2", false, "El coeficiente cuenta partículas. No da una masa en gramos."),
          c("Hay dos átomos de oxígeno", false, "El 2 está delante de H₂, así que cuenta moléculas de hidrógeno, no de oxígeno."),
        ],
        why: "Un coeficiente multiplica toda la fórmula. 2H₂ significa dos moléculas de hidrógeno, que son cuatro átomos de hidrógeno.",
        rule: "Un coeficiente cambia cuántas partículas hay; un subíndice forma parte de la fórmula de la sustancia y no se debe cambiar para ajustar.",
        quickGo: q("¿Qué cambio ajusta H₂ + O₂ → H₂O sin cambiar una sustancia?", [
          c("2H₂ + O₂ → 2H₂O", true, "Poner un 2 delante de H₂ y de H₂O da cuatro átomos de hidrógeno y dos de oxígeno en cada lado. Cambiar H₂O por H₂O₂ cambia la sustancia."),
          c("H₂ + O₂ → H₂O₂", false, "H₂O₂ es peróxido de hidrógeno, no agua. Un subíndice cambia la sustancia."),
          c("H₂ + O₂ → 2H₂O", false, "Esto da cuatro átomos de hidrógeno a la derecha pero solo dos a la izquierda."),
          c("H₂ + 2O₂ → H₂O", false, "Esto da cuatro átomos de oxígeno a la izquierda pero solo uno a la derecha."),
        ]),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning: "El coeficiente 2 multiplica toda la fórmula. Dos moléculas de hidrógeno y una molécula de oxígeno forman dos moléculas de agua.",
          example: "Cuatro átomos de hidrógeno y dos átomos de oxígeno aparecen en cada lado.",
        },
      },
      {
        heading: "Una ecuación ajustada es una razón de cantidades",
        paragraphs: [
          "Los coeficientes dan la proporción en la que reaccionan las partículas. Dos moléculas de H₂ reaccionan con una molécula de O₂ para formar dos moléculas de H₂O. Cuenta en moles, y la proporción es idéntica, porque un mol es un número fijo de partículas.",
          "La proporción es una proporción de cantidades, nunca una proporción de masas. Un mol de moléculas de oxígeno tiene una masa de 32 g, mientras que un mol de moléculas de hidrógeno tiene una masa de 2 g. La proporción en moles y la proporción de masas son números distintos.",
          "La proporción supone que los dos reactivos están presentes en las cantidades correctas. El reactivo que se acaba primero es el reactivo limitante, y decide cuánto producto se puede formar. El otro reactivo está en exceso y sobra algo de él.",
        ],
        keyTerms: ["mol", "reactivo limitante", "exceso"],
        question: "2H₂ + O₂ → 2H₂O. Si tienes 2 mol de H₂ y 1 mol de O₂, ¿cuántos moles de H₂O se forman?",
        choices: [
          c("2 mol", true, "La ecuación da dos moles de agua por cada dos moles de hidrógeno, así que 2 mol de H₂ forman 2 mol de H₂O."),
          c("1 mol", false, "Un mol de O₂ reacciona con dos moles de H₂, y la ecuación forma dos moles de agua."),
          c("3 mol", false, "Suma los moles solo si la ecuación lo dice. Aquí dos moles de H₂ dan dos moles de H₂O."),
          c("4 mol", false, "El coeficiente de H₂O es 2, no 4. La proporción es 2 : 1 : 2."),
        ],
        why: "La ecuación da dos moles de agua por cada dos moles de hidrógeno, así que 2 mol de H₂ forman 2 mol de H₂O.",
        rule: "Los coeficientes de una ecuación ajustada dan la proporción en moles, y el reactivo limitante decide cuánto producto se forma.",
        quickGo: q("2H₂ + O₂ → 2H₂O. ¿Qué reactivo es limitante si mezclas 2 mol H₂ con 2 mol O₂?", [
          c("H₂", true, "2 mol de H₂ solo necesitan 1 mol de O₂, así que el H₂ se acaba primero. El O₂ extra está en exceso."),
          c("O₂", false, "Hay más O₂ del que necesita el H₂, así que el O₂ está en exceso, no es limitante."),
          c("Los dos son limitantes", false, "Solo un reactivo se acaba primero. Aquí el H₂ necesita 1 mol de O₂ y hay 2 mol."),
          c("Ninguno es limitante", false, "Un reactivo siempre se acaba primero en una proporción fija."),
        ]),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning: "Los coeficientes 2, 1 y 2 son la proporción en moles: 2 mol H₂ reaccionan con 1 mol O₂ para formar 2 mol H₂O.",
          example: "2 mol H₂ y 1 mol O₂ forman 2 mol H₂O.",
        },
      },
      {
        heading: "Masa y moles se unen con una división",
        paragraphs: [
          "Un mol contiene el número de Avogadro de partículas, un número fijo y muy grande. La masa de un mol en gramos es la masa molar relativa. El agua tiene una masa molar relativa de 18, así que un mol de agua pesa 18 g.",
          "Los moles son iguales a la masa dividida por la masa molar relativa. La proporción de la ecuación te lleva después a la otra sustancia, y una multiplicación te devuelve a los gramos. Para 4.4 g de propano, divide entre 44 para obtener 0.1 mol.",
          "La ecuación da cuatro moles de agua por cada mol de propano, así que 0.1 mol de propano forma 0.4 mol de agua. Multiplica por 18 para obtener 7.2 g. Escribe los tres pasos antes de sustituir números, para que las unidades sigan siendo honestas.",
        ],
        keyTerms: ["número de Avogadro", "masa molar relativa"],
        question: "¿Cuántos moles hay en 18 g de agua? (Mᵣ = 18)",
        choices: [
          c("1 mol", true, "Moles = masa ÷ masa molar relativa = 18 ÷ 18 = 1 mol."),
          c("18 mol", false, "Divide la masa entre la masa molar relativa. 18 ÷ 18 = 1, no 18."),
          c("0.5 mol", false, "0.5 mol serían 9 g de agua, no 18 g."),
          c("324 mol", false, "Eso multiplica la masa por Mᵣ. La regla es masa dividida por Mᵣ."),
        ],
        why: "Moles = masa ÷ masa molar relativa = 18 ÷ 18 = 1 mol.",
        rule: "Para ir de masa a masa, cambia la masa a moles, aplica la proporción en moles y después cambia los moles de vuelta a masa.",
        quickGo: q("4.4 g de propano (Mᵣ = 44) arden para dar agua. ¿Cuántos moles de propano son?", [
          c("0.1 mol", true, "Moles = masa ÷ Mᵣ = 4.4 ÷ 44 = 0.1 mol."),
          c("4.4 mol", false, "Divide la masa entre Mᵣ. 4.4 ÷ 44 es 0.1, no 4.4."),
          c("44 mol", false, "44 es la masa molar relativa, no el número de moles."),
          c("0.01 mol", false, "4.4 ÷ 44 = 0.1. Revisa el lugar de la coma decimal."),
        ]),
        formula: {
          notation: "n = m / Mᵣ",
          meaning: "n es la cantidad en moles, m es la masa en gramos y Mᵣ es la masa molar relativa, que no tiene unidad.",
          example: "4.4 g de propano con Mᵣ = 44 da n = 4.4 / 44 = 0.1 mol.",
        },
      },
    ],
    summary: [
      "¿Puedes explicar por qué una ecuación ajustada tiene los mismos átomos en los dos lados?",
      "¿Puedes distinguir un coeficiente de un subíndice?",
      "¿Puedes usar una ecuación ajustada para hallar una proporción en moles entre dos sustancias?",
      "¿Puedes cambiar masa a moles, aplicar la proporción y volver a masa?",
    ],
  },

  "energy-changes": {
    hook:
      "Abre un calentador de manos y se calienta. Rompe una bolsa de frío y se enfría. Las dos son reacciones químicas. Ninguna está enchufada. La diferencia es la dirección de la energía. En el calentador de manos, los productos contienen menos entalpía que los reactivos. La energía sobrante sale como calor. En la bolsa de frío, los productos contienen más. Esa energía extra viene de tu mano.",
    why:
      "Los cambios de energía son cómo la química se paga a sí misma. Un combustible es útil porque quemarlo libera energía. Una bolsa de frío es útil porque disolver una sal absorbe energía. La misma contabilidad explica un perfil de reacción y por qué un catalizador hace más rápida una reacción sin cambiar la energía liberada.",
    sections: [
      {
        heading: "El signo de ΔH dice hacia dónde fue la energía",
        paragraphs: [
          "La entalpía es la energía que contiene un sistema a presión constante. Una reacción puede cambiar esa contención. Los productos pueden estar más abajo que los reactivos, o más arriba. ΔH es productos menos reactivos.",
          "Cuando los productos contienen menos, ΔH es negativo. Esa reacción es exotérmica. La energía que salió del sistema calienta el entorno. Cuando los productos contienen más, ΔH es positivo. Esa reacción es endotérmica, así que toma energía del entorno y este se enfría.",
          "El termómetro lee el entorno, no el sistema. Por eso el signo puede parecer al revés. Una reacción exotérmica tiene un ΔH negativo pero hace más caliente la disolución. Una reacción endotérmica tiene un ΔH positivo y hace más fría la disolución.",
        ],
        keyTerms: ["entalpía", "exotérmica", "endotérmica", "ΔH"],
        question: "Una reacción tiene ΔH = −120 kJ/mol. ¿Qué significa?",
        choices: [
          c("Es exotérmica y libera energía al entorno", true, "ΔH es productos menos reactivos. Un valor negativo significa que los productos contienen menos entalpía, así que la energía sale del sistema y calienta el entorno."),
          c("Es endotérmica y toma energía", false, "Una reacción endotérmica tiene un ΔH positivo. Un ΔH negativo significa exotérmica."),
          c("Hace más frío el entorno", false, "Una reacción exotérmica calienta el entorno. Un ΔH negativo no lo hace más frío."),
          c("No tiene cambio de energía", false, "ΔH = −120 kJ/mol no es cero. Se libera energía."),
        ],
        why: "ΔH es productos menos reactivos. Un valor negativo significa que los productos contienen menos entalpía, así que la energía sale del sistema y calienta el entorno.",
        rule: "ΔH es productos menos reactivos; negativo significa exotérmica y positivo significa endotérmica.",
        quickGo: q("¿Qué signo tiene ΔH en una reacción endotérmica?", [
          c("Positivo", true, "En una reacción endotérmica los productos contienen más entalpía que los reactivos, así que ΔH es positivo."),
          c("Negativo", false, "Un ΔH negativo es exotérmico. Endotérmica es positivo."),
          c("Cero", false, "Cero significaría que no hay cambio de entalpía. Endotérmica significa que se toma energía."),
          c("No tiene signo", false, "ΔH siempre tiene un signo que muestra la dirección de la transferencia de energía."),
        ]),
      },
      {
        heading: "Romper enlaces cuesta energía; formar enlaces la devuelve",
        paragraphs: [
          "Un enlace covalente es una disposición estable de electrones compartidos. Separar los átomos cuesta energía, así que cada enlace roto en los reactivos es un coste. Formar un enlace nuevo libera energía, así que cada enlace formado en los productos es un pago.",
          "Una reacción es exotérmica cuando los pagos son mayores que los costes, y endotérmica cuando los costes son mayores. Romper un enlace no libera energía; la contabilidad global simplemente tiene más entradas que salidas.",
          "Las entalpías de enlace son medias, medidas para enlaces en estado gaseoso, así que el total es una estimación y no un valor exacto. El método predice bien el signo y el tamaño aproximado, pero hace falta un calorímetro para un valor preciso.",
        ],
        keyTerms: ["entalpías de enlace", "exotérmica", "endotérmica"],
        question: "¿Por qué cuesta energía romper un enlace?",
        choices: [
          c("Un enlace es una disposición estable, así que separar los átomos cuesta energía", true, "Un enlace covalente es una disposición estable de electrones compartidos. Separar los átomos cuesta energía; formar un enlace nuevo la libera."),
          c("Romper un enlace libera energía", false, "Romper un enlace cuesta energía. Formar un enlace nuevo libera energía."),
          c("Los enlaces son débiles", false, "Los enlaces son disposiciones estables. Romperlos cuesta energía, sean fuertes o no."),
          c("Romper un enlace hace más frío el entorno", false, "El entorno se enfría solo si la reacción global es endotérmica. Romper un enlace siempre cuesta energía."),
        ],
        why: "Un enlace covalente es una disposición estable de electrones compartidos. Separar los átomos cuesta energía; formar un enlace nuevo la libera.",
        rule: "Romper enlaces cuesta energía y formar enlaces la libera; ΔH es enlaces rotos menos enlaces formados.",
        quickGo: q("En una reacción exotérmica, ¿qué es verdad sobre los enlaces?", [
          c("Se libera más energía al formar enlaces de la que se toma al romper enlaces", true, "Exotérmica significa que la energía liberada al formar enlaces nuevos es mayor que la energía necesaria para romper los enlaces viejos."),
          c("Se toma más energía al romper enlaces de la que se libera al formar enlaces", false, "Eso sería endotérmica. Exotérmica significa que formar enlaces libera más de lo que cuesta romperlos."),
          c("No se rompe ningún enlace", false, "En cualquier reacción se rompen enlaces en los reactivos. Exotérmica solo significa que formar enlaces libera más energía."),
          c("Romper enlaces libera energía", false, "Romper enlaces cuesta energía. El calor viene de formar enlaces nuevos."),
        ]),
        formula: {
          notation: "ΔH = Σ(enlaces rotos) − Σ(enlaces formados)",
          meaning: "ΔH es el cambio de entalpía en kJ/mol; Σ significa la suma de las entalpías de enlace. Romper enlaces es un coste, formar enlaces es un pago.",
          example: "Si los enlaces rotos cuestan 2,000 kJ/mol y los enlaces formados liberan 2,400 kJ/mol, ΔH = 2,000 − 2,400 = −400 kJ/mol.",
        },
      },
      {
        heading: "La calorimetría mide el calor; después el mol lo divide",
        paragraphs: [
          "Un experimento de calorimetría deja que la reacción caliente o enfríe una masa conocida de agua. El calor intercambiado es q = m × c × ΔT. Aquí m es la masa de agua en gramos, c es la capacidad calorífica específica, unos 4.18 J/g°C para el agua, y ΔT es el cambio de temperatura.",
          "El resultado, q, es el calor para la cantidad que reaccionó en ese experimento. No es el calor de un mol entero. Para informar ΔH por mol, divide q entre el número de moles que reaccionaron.",
          "Convierte julios a kilojulios antes de informar kilojulios por mol. Después elige el signo a partir del cambio de temperatura. Si el agua se calentó, la reacción liberó calor, así que ΔH es negativo.",
        ],
        keyTerms: ["calorimetría", "capacidad calorífica específica", "ΔH"],
        question: "Una reacción calienta 100 g de agua 5.0 °C. ¿Cuánto vale q? Usa c = 4.18 J/g°C.",
        choices: [
          c("2,090 J", true, "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J."),
          c("418 J", false, "Eso divide entre 5 en lugar de multiplicar. q = 100 × 4.18 × 5.0 = 2,090 J."),
          c("20,900 J", false, "Eso es diez veces demasiado grande. Revisa la multiplicación: 100 × 4.18 × 5.0 = 2,090 J."),
          c("0.0209 J", false, "Eso divide entre los números en lugar de multiplicar. q = 2,090 J."),
        ],
        why: "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J.",
        rule: "La calorimetría da q = m × c × ΔT para la cantidad que reaccionó; divide entre moles y convierte a kJ/mol para ΔH.",
        quickGo: q("¿Por qué hay que dividir q entre el número de moles?", [
          c("Para hallar el cambio de entalpía por mol en lugar del calor total de ese experimento", true, "q es el calor total de la cantidad que reaccionó. Dividir entre moles da la energía por mol, que es lo que informa ΔH."),
          c("Para cambiar julios a kilojulios", false, "Dividir entre moles no convierte unidades. Para convertir julios a kilojulios, divide entre 1,000."),
          c("Para hacer negativo el signo", false, "El signo viene del cambio de temperatura, no de dividir entre moles."),
          c("Para medir el cambio de temperatura", false, "El cambio de temperatura se mide antes del cálculo. Dividir entre moles da la energía por mol."),
        ]),
        formula: {
          notation: "q = m × c × ΔT",
          meaning: "q es el calor en julios; m es la masa de agua en gramos; c es la capacidad calorífica específica en J/g°C; ΔT es el cambio de temperatura en °C.",
          example: "100 g × 4.18 J/g°C × 5.0 °C = 2,090 J.",
        },
      },
      {
        heading: "Un perfil muestra una barrera y una diferencia",
        paragraphs: [
          "Un perfil de reacción representa la energía frente al avance de la reacción. Los reactivos están a un nivel y los productos a otro. Entre ellos hay un pico. La subida desde los reactivos hasta el pico es la energía de activación.",
          "La diferencia entre los dos niveles es ΔH. Son dos alturas distintas. Confundirlas es el error que mejor expone el diagrama.",
          "Un catalizador abre otra ruta. Baja el pico, así que más colisiones tienen suficiente energía y la velocidad sube. El catalizador no mueve los niveles de reactivos o productos, así que ΔH no cambia.",
        ],
        keyTerms: ["energía de activación", "catalizador", "ΔH"],
        question: "En un perfil de reacción, ¿qué muestra la altura desde los reactivos hasta el pico?",
        choices: [
          c("La energía de activación", true, "La subida desde los reactivos hasta el pico es la energía de activación. ΔH es la diferencia entre los niveles de reactivos y productos."),
          c("El cambio de entalpía", false, "ΔH es la diferencia entre los niveles de reactivos y productos. La subida hasta el pico es la energía de activación."),
          c("La cantidad de producto", false, "El perfil es un esquema de energía, no de cantidad de producto."),
          c("La velocidad de reacción", false, "El perfil muestra barreras de energía, no la velocidad directamente."),
        ],
        why: "La subida desde los reactivos hasta el pico es la energía de activación. ΔH es la diferencia entre los niveles de reactivos y productos.",
        rule: "En un perfil, la energía de activación es la subida hasta el pico y ΔH es la diferencia entre los niveles de reactivos y productos; un catalizador solo baja el pico.",
        quickGo: q("¿Qué cambia un catalizador en un perfil de reacción?", [
          c("Baja el pico de energía de activación pero deja ΔH igual", true, "Un catalizador ofrece una ruta de menor energía, así que el pico baja. Los niveles de reactivos y productos siguen igual, así que ΔH no cambia."),
          c("Cambia los niveles de reactivos y productos", false, "Un catalizador no cambia la energía de los reactivos ni de los productos."),
          c("Hace más negativo ΔH", false, "Un catalizador deja ΔH sin cambios. Solo baja la energía de activación."),
          c("Elimina por completo la energía de activación", false, "Un catalizador baja la energía de activación pero no la elimina."),
        ]),
      },
    ],
    summary: [
      "¿Puedes explicar qué significa un ΔH negativo?",
      "¿Puedes explicar por qué romper enlaces cuesta energía?",
      "¿Puedes usar q = m × c × ΔT y dividir entre moles?",
      "¿Puedes leer la energía de activación y ΔH de un perfil de reacción?",
    ],
  },
};
