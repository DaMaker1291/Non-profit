import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "addition",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas de GCSE, número: suma y métodos escritos",
    "level": "De la etapa clave 2 a la etapa clave 3",
    "note": "El objetivo se formula de acuerdo con el contenido de la asignatura publicado; no se reproduce el texto de la especificación."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Sumar dos números enteros con un método escrito que alinee los valores posicionales, trasladando un grupo de diez a la columna siguiente.",
      "evidence": "El alumno calcula 47 más 25 obteniendo 72 y muestra el intercambio de diez unidades por una decena, en lugar de escribir un total de dos dígitos dentro de una sola columna."
    },
    {
      "statement": "Explicar por qué la suma da el mismo total en cualquier orden y usarlo para elegir un orden más fácil.",
      "evidence": "El alumno reordena 198 más 203 como 200 más 201, o suma 2 a un número y resta 2 al otro, y afirma que el total no cambia."
    },
    {
      "statement": "Comprobar una suma estimando primero y sumando de nuevo.",
      "evidence": "El alumno estima 47 más 25 en unos 75, rechaza una respuesta de 612 por imposible y comprueba una resta sumando las partes."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "En el 47, ¿cuánto vale el 4 y cuánto vale el 7?",
        "answer": "El 4 vale cuarenta y el 7 vale siete, debido a las columnas en las que se encuentran.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "¿Cuántas unidades forman una decena?",
        "answer": "Diez unidades forman una decena, por lo cual una columna que llega a diez puede ser intercambiada.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "¿Cuánto es 7 más 5 y cuánto es 8 más 7?",
        "answer": "7 más 5 es 12; 8 más 7 es 15. Estos hechos de un solo dígito se asumen, no se enseñan aquí. Si alguno no es seguro, constrúyalo con contadores o un marco de diez: llene diez, luego cuente el resto. Vuelva a la suma por columnas una vez que se pueda recordar el hecho sin contar cada contador.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Un torno de estadio cuenta 47 personas por una puerta y 25 por otra. Las colas se cuentan como cantidades: cuarenta y siete y veinticinco. Sumar los dígitos 4, 7, 2 y 5 en fila no describiría ninguna de las dos colas. ¿Cómo se deberían combinar las dos cantidades?",
    "why": "La suma combina dos cantidades del mismo tipo. El método escrito mantiene los tipos separados: unidades con unidades, decenas con decenas. Cuando una columna llega a diez, diez de ellas se intercambian por una en la siguiente columna. Ver el traslado como un intercambio hace que el método sea fiable y fácil de comprobar."
  },
  "explanation": [
    {
      "heading": "Solo se pueden sumar cosas del mismo tipo",
      "paragraphs": [
        "Imagina juntar dos montones de monedas sobre una mesa. Un montón tiene cuarenta y siete monedas y el otro tiene veinticinco. El trabajo es contar toda la colección una vez. Agrupa las monedas antes de contarlas. Las decenas van con las decenas y las unidades sueltas con las unidades sueltas. La suma escrita hace exactamente este trabajo. Cada columna reúne cantidades iguales, por lo que la respuesta describe una cantidad real.",
        "Es por esto que apilas los números verticalmente antes de sumar. Los dígitos de las unidades deben estar directamente uno sobre otro. Supongamos que un 7 y un 5 aterrizan en columnas separadas. La suma uniría cosas diferentes. El resultado describiría una cantidad que no existe. Alinear las columnas no es por orden por sí mismo. Es la parte que hace que el método sea correcto.",
        "Leer a través de las columnas de izquierda a derecha asume que cada dígito mantiene su valor posicional en todo momento. El encabezado de la columna no cambia cuando un dígito se mueve. Solo su posición lo hace. Por lo tanto, una columna de unidades nunca se convierte en una columna de decenas por sí sola. Cualquier cambio de tamaño tiene que provenir de un intercambio que realizas a propósito."
      ],
      "taught": {
        "paragraphs": [
          "Sumar combina cuentas del mismo tamaño. Las unidades deben sumarse a las unidades, las decenas a las decenas y las centenas a las centenas. Es por esto que las sumas escritas se alinean según el valor posicional, con los dígitos en columnas coincidentes. El dígito lleva su valor consigo, por lo que una columna nunca cambia lo que cuenta por sí sola.",
          "Alinear las columnas no es por orden. Es la regla que hace que la respuesta describa una cantidad real. Si un dígito de unidades se suma a un dígito de decenas, la suma une cantidades diferentes. Sumar 52 y 31 significa cinco decenas más tres decenas y dos unidades más una unidad, dando ocho decenas y tres unidades."
        ],
        "keyTerms": [
          "valor posicional",
          "columna",
          "dígito"
        ],
        "question": "¿Por qué 47 + 25 debe escribirse con los dígitos de las unidades uno debajo del otro?",
        "choices": [
          {
            "text": "Para que las unidades se sumen a las unidades y las decenas a las decenas",
            "correct": true,
            "why": "Cada columna tiene un valor posicional, por lo que alinear las columnas suma cuentas del mismo tamaño."
          },
          {
            "text": "Solo para mantener la página ordenada",
            "correct": false,
            "why": "La alineación no es decoración. Las columnas desalineadas suman dígitos de diferentes valores posicionales."
          },
          {
            "text": "Porque el número más grande debe ir arriba",
            "correct": false,
            "why": "Cualquier orden da el mismo total. Lo importante es que las columnas de valor posicional estén alineadas."
          },
          {
            "text": "Porque el traslado necesita una fila vacía arriba",
            "correct": false,
            "why": "El traslado marca un intercambio dentro de las columnas. No decide cómo se alinean los dígitos."
          }
        ],
        "why": "Las columnas son cuentas del mismo tamaño, por lo que los dígitos deben estar debajo de los dígitos con el mismo valor posicional.",
        "rule": "Solo se pueden sumar cantidades con el mismo valor posicional, así que alinea las columnas antes de sumar.",
        "formula": {
          "notation": "47 + 25\n= (4 decenas + 7 unidades) + (2 decenas + 5 unidades)\n= 6 decenas + 12 unidades\n= 72",
          "meaning": "Alinear decenas con decenas y unidades con unidades mantiene cada columna como una cuenta de un solo tamaño. Doce unidades se intercambian entonces por una decena y dos unidades.",
          "example": "53 + 24 suma 50 + 20 = 70 y 3 + 4 = 7 obteniendo 77. No se necesita intercambio porque el total de unidades es menor que diez."
        },
        "quickGo": {
          "prompt": "¿Cuánto es 52 + 31?",
          "choices": [
            {
              "text": "83",
              "correct": true,
              "why": "5 decenas + 3 decenas = 8 decenas y 2 unidades + 1 unidad = 3 unidades, obteniendo 83."
            },
            {
              "text": "82",
              "correct": false,
              "why": "Esto tiene las decenas correctas pero las unidades incorrectas: 2 + 1 = 3, no 2."
            },
            {
              "text": "93",
              "correct": false,
              "why": "Esto tiene una decena extra. Cinco decenas más tres decenas son ocho decenas, dando 83."
            },
            {
              "text": "73",
              "correct": false,
              "why": "Esto usa 50 + 20 para las decenas en lugar de 50 + 30. El total de decenas es 80, dando 83."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "El traslado es un intercambio, no un truco",
      "paragraphs": [
        "Ahora calcula 47 más 25. En la columna de las unidades, 7 y 5 dan 12. Doce unidades sueltas no permanecerán en una sola columna. Diez de ellas se cambian por una decena en la siguiente columna. Eso deja 2 unidades atrás en su propia posición. Un pequeño 1 escrito sobre la columna de las decenas registra el intercambio. Marca una decena que llegó desde la derecha.",
        "Debido a que es un intercambio, la cantidad permanece igual. Solo cambia la forma escrita. Diez unidades más las dos sobrantes equivalen a una decena y dos unidades. Un alumno que ve eso puede trasladar en cualquier columna con confianza. También puede explicar por qué un total de columna menor que diez no necesita traslado. Simplemente no hay nada que intercambiar todavía. La idea funciona también en las columnas de centenas y millares.",
        "El traslado es fácil de olvidar una vez que se suman las decenas. Un alumno que escribe el pequeño 1 pero lo ignora pierde exactamente diez. El método parece terminado, por lo que el error se oculta. Siempre suma la decena trasladada en la columna de las decenas. Luego comprueba la respuesta con una estimación rápida. Una estimación no puede probar un total, pero puede detectar una decena perdida al instante."
      ],
      "taught": {
        "paragraphs": [
          "En una columna que llega a diez o más, se hace un intercambio de diez unidades por una unidad en la columna siguiente a la izquierda. En 47 + 25 las unidades suman 12. Doce unidades es una decena y dos unidades, así que escribe 2 en la columna de unidades y traslada la decena a la columna de decenas. La cantidad no ha cambiado; solo su forma escrita.",
          "El traslado debe entonces sumarse con las otras decenas. Dejarlo fuera pierde exactamente diez mientras el trabajo sigue pareciendo terminado. Una estimación rápida detecta ese tipo de error: 47 + 25 es aproximadamente 50 + 30 = 80, por lo que 72 tiene el tamaño correcto mientras que una respuesta con una decena perdida no lo tiene."
        ],
        "keyTerms": [
          "traslado",
          "intercambio",
          "estimación"
        ],
        "question": "Cuando 7 + 5 unidades hacen 12 en la columna de unidades, ¿qué haces?",
        "choices": [
          {
            "text": "Escribes 2 unidades y trasladas 1 decena",
            "correct": true,
            "why": "Diez de las doce unidades se intercambian por una decena, dejando dos unidades en la columna de unidades."
          },
          {
            "text": "Escribes 12 en la columna de unidades",
            "correct": false,
            "why": "Una columna tiene un solo dígito. Escribir 12 ahí reclamaría doce unidades y ninguna decena."
          },
          {
            "text": "Escribes 1 unidad y trasladas 2 decenas",
            "correct": false,
            "why": "El intercambio es diez unidades por una decena, no una unidad por dos decenas. Doce unidades es una decena y dos unidades."
          },
          {
            "text": "Trasladas todas las 12 unidades a la columna de decenas",
            "correct": false,
            "why": "Solo se intercambia el grupo completo de diez. Dos unidades se quedan atrás en la columna de unidades."
          }
        ],
        "why": "Diez unidades hacen una decena, por lo que doce unidades son dos unidades más una decena trasladada.",
        "rule": "Cuando una columna llega a diez o más, mantén el dígito de las unidades ahí y traslada cada grupo de diez a la columna siguiente a la izquierda.",
        "formula": {
          "notation": "47 + 25:\nunidades: 7 + 5 = 12 = 1 decena + 2 unidades\nescribe 2, traslada 1 decena\ndecenas: 4 + 2 + 1 = 7\n47 + 25 = 72",
          "meaning": "El intercambio de diez unidades por una decena mantiene el total sin cambios. La decena trasladada se une a la columna de las decenas.",
          "example": "Para 68 + 27, las unidades hacen 15: escribe 5 y traslada 1 decena. Luego 6 + 2 + 1 = 9 decenas, dando 95."
        },
        "quickGo": {
          "prompt": "Calcula 58 + 36.",
          "choices": [
            {
              "text": "94",
              "correct": true,
              "why": "8 + 6 = 14, así que escribe 4 y traslada 1 decena. Luego 5 + 3 + 1 = 9 decenas, dando 94."
            },
            {
              "text": "84",
              "correct": false,
              "why": "Esto olvida la decena trasladada. Las decenas son 5 + 3 + 1 = 9, no 8."
            },
            {
              "text": "814",
              "correct": false,
              "why": "Esto escribe los dos totales de columna uno al lado del otro sin intercambiar la decena."
            },
            {
              "text": "96",
              "correct": false,
              "why": "Comprueba las unidades: 8 + 6 = 14, por lo que el dígito de las unidades es 4, no 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "El orden no cambia el total, y eso es útil",
      "paragraphs": [
        "Juntar los dos montones en el orden opuesto da la misma colección. Por lo tanto, la suma es conmutativa. Cuarenta y siete más veinticinco y veinticinco más cuarenta y siete hacen ambos setenta y dos. Agrupar tres números de una manera diferente también deja el total solo. Esa propiedad se llama asociativa. Una lista larga puede, por lo tanto, sumarse en el orden que parezca más fácil.",
        "Esa libertad es una herramienta, no solo una regla para citar. Doscientos tres más ciento noventa y ocho es torpe en columnas. Visto de otra manera, es doscientos más doscientos uno. Eso llega a cuatrocientos uno en un paso. Identificar un número cercano a uno redondo vale la pena. Ajústalo, luego suma las partes redondas.",
        "La estimación funciona con la misma libertad a la inversa. Redondea cada número, suma el par redondeado, luego juzga tu respuesta escrita contra él. Un total de columna lejos de la estimación tiene un error. Este atajo asume que los números redondeados permanecen cerca de los originales. Cuando lo hacen, una respuesta incorrecta es difícil de perder. Es una prueba rápida, no una prueba definitiva. Trabaja las columnas de nuevo antes de confiar en la cifra."
      ],
      "taught": {
        "paragraphs": [
          "La suma es conmutativa: 47 + 25 y 25 + 47 dan el mismo total. También es asociativa, lo que significa que agrupar tres números de forma diferente deja el total sin cambios. Estas propiedades te permiten reorganizar una suma en un orden más fácil sin cambiar la respuesta.",
          "Una estrategia útil es ajustar números cercanos a un valor redondo. Reemplaza 198 con 200 − 2 y 203 con 200 + 3, suma las partes redondas, luego combina los pequeños ajustes. Una estimación funciona de la misma manera: redondea primero, suma y usa el resultado para juzgar el tamaño de la respuesta exacta."
        ],
        "keyTerms": [
          "conmutativa",
          "asociativa",
          "estimación"
        ],
        "question": "¿Qué cálculo ajustado resuelve 198 + 203 más fácilmente?",
        "choices": [
          {
            "text": "(200 − 2) + (200 + 3)",
            "correct": true,
            "why": "Ambos números están cerca de 200, por lo que el ajuste solo necesita −2 + 3 = 1."
          },
          {
            "text": "(190 − 2) + (200 + 3)",
            "correct": false,
            "why": "190 no está tan cerca de 198 como 200, por lo que el ajuste es mayor y más difícil."
          },
          {
            "text": "(200 − 2) + (200 − 3)",
            "correct": false,
            "why": "203 es 3 más que 200, no 3 menos, así que el signo del ajuste es incorrecto."
          },
          {
            "text": "400 + 2 + 3",
            "correct": false,
            "why": "Esto suma los ajustes sin mantener el −2. El total sería cinco demasiado grande."
          }
        ],
        "why": "Redondear cada número a 200 deja ajustes que son fáciles de combinar mentalmente.",
        "rule": "La suma se puede reordenar o reagrupar sin cambiar el total, y los números cercanos a un valor redondo se pueden ajustar antes de sumar.",
        "formula": {
          "notation": "198 + 203\n= (200 − 2) + (200 + 3)\n= 400 + 1\n= 401\n47 + 25 = 25 + 47 = 72",
          "meaning": "Las propiedades conmutativa y asociativa permiten un agrupamiento más simple. Ajustar cerca de un número redondo mantiene la aritmética pequeña.",
          "example": "Para 203 + 198, los ajustes +3 y −2 se combinan en +1, así que 400 + 1 = 401."
        },
        "quickGo": {
          "prompt": "Calcula 297 + 305 ajustando a 300.",
          "choices": [
            {
              "text": "602",
              "correct": true,
              "why": "297 = 300 − 3 y 305 = 300 + 5. Luego 600 − 3 + 5 = 602."
            },
            {
              "text": "592",
              "correct": false,
              "why": "Esto resta ambos ajustes. El segundo número es 5 por encima de 300, así que su ajuste es +5."
            },
            {
              "text": "612",
              "correct": false,
              "why": "Esto suma ambos ajustes como positivos. El primer número es 3 por debajo de 300, así que su ajuste es −3."
            },
            {
              "text": "605",
              "correct": false,
              "why": "Esto mantiene el +5 pero deja fuera el ajuste −3."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "La suma escrita muestra cuarenta y siete más veinticinco. Las unidades suman doce, por lo que dos unidades se quedan y una decena se traslada a la columna de decenas.",
      "notation": "47 + 25 = 72",
      "caption": "Siete unidades y cinco unidades hacen doce unidades. Dos unidades se quedan en la columna de unidades. Una decena se traslada a la columna de decenas. Las columnas mantienen los tipos separados, por lo que las decenas nunca se mezclan con las unidades."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Cuatro decenas y siete unidades más dos decenas y cinco unidades hacen siete decenas y dos unidades. La imagen muestra diez unidades cambiando por una barra, por lo que el total se mantiene igual.",
      "notation": "4 decenas + 7 unidades  +  2 decenas + 5 unidades  =  7 decenas + 2 unidades",
      "caption": "Diez cubos unitarios se convierten en una barra, por lo que la imagen es un intercambio. El uno trasladado pertenece a la columna de las decenas. Es una decena, no una unidad, así que se une a las otras decenas."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "La recta numérica suma veinticinco en dos saltos: primero cuarenta y siete más veinte hace sesenta y siete, luego más cinco hace setenta y dos. Los saltos muestran la suma como movimiento a lo largo de la línea.",
      "notation": "47 → 67 → 72",
      "caption": "Cuarenta y siete más veinte es sesenta y siete. Luego cinco más es setenta y dos. Los saltos en la línea muestran la suma como movimiento y como un método mental escrito."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Calcula 68 más 27 usando un método escrito.",
      "steps": [
        {
          "move": "Escribe los números uno encima del otro, con las unidades debajo de las unidades.",
          "why": "El método solo suma iguales con iguales si las columnas están alineadas. Alinear por columnas convierte dos números en dos colecciones de los mismos tipos."
        },
        {
          "move": "Suma las unidades: 8 y 7 hacen 15, así que escribe 5 y traslada una decena.",
          "why": "Quince unidades es una decena y cinco unidades. Solo cinco pueden quedarse en la columna de unidades. La decena se intercambia a la columna donde se cuentan las decenas."
        },
        {
          "move": "Suma las decenas, incluyendo la decena trasladada: 6 y 2 y 1 hacen 9.",
          "why": "La decena trasladada es una decena, por lo que pertenece a las otras decenas. Dejarla fuera es el error más común. Pierde diez de la respuesta."
        },
        {
          "move": "Lee el total como 95 y compruébalo con una estimación rápida.",
          "why": "Setenta más treinta es aproximadamente cien, por lo que noventa y cinco es el tamaño correcto. Una estimación no puede probar la respuesta. Puede rechazar una que sea terriblemente incorrecta."
        }
      ],
      "answer": "95"
    },
    {
      "id": "w2",
      "prompt": "Calcula 198 más 203 sin un método de columnas escrito.",
      "steps": [
        {
          "move": "Nota que ambos números están cerca de un número redondo.",
          "why": "Un número a dos de doscientos es fácil de ajustar mentalmente. El trabajo de columnas sería más lento. Elegir el método es parte de hacer la suma."
        },
        {
          "move": "Escribe 198 como 200 menos 2, y 203 como 200 más 3.",
          "why": "Ambas formas describen las mismas cantidades. Esta forma pone las partes redondas juntas. Solo queda un pequeño ajuste."
        },
        {
          "move": "Suma 200 y 200 para obtener 400, luego toma 2 y suma 3, dando 401.",
          "why": "Los ajustes son opuestos, por lo que se cancelan en parte. Hazlos después de las partes redondas. La aritmética se mantiene lo suficientemente pequeña como para confiar en ella."
        }
      ],
      "answer": "401"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Sumar cada columna y escribir el total completo de dos dígitos en esa columna. Así, 47 más 25 se convierte en 612.",
      "whyItFails": "Escribir 12 en la columna de unidades pone una decena donde se cuentan las unidades. La respuesta reclama entonces doce unidades y ninguna decena. El total 612 es una cantidad diferente, no solo desordenada. Cada columna tiene un dígito. El resto tiene que ser intercambiado.",
      "correction": "Cuando una columna llega a diez o más, mantén un dígito ahí. Intercambia cada diez por uno en la columna siguiente a la izquierda. Doce unidades se convierten en dos unidades y una decena. La decena se suma con las decenas.",
      "contrast": {
        "wrong": "47 + 25 = 612, con 12 escrito en la columna de unidades",
        "right": "47 + 25 = 72, con 12 unidades intercambiadas por una decena y dos unidades"
      }
    },
    {
      "id": "m2",
      "belief": "La decena trasladada está separada de las otras decenas. Puede escribirse al lado de la respuesta en lugar de sumarse.",
      "whyItFails": "El traslado es una decena que se ha unido a la columna de decenas. Por lo tanto, es parte del total de esa columna. Registrarlo por separado lo pierde de la suma. 68 más 27 se leería como 85 en lugar de 95. La decena perdida es exactamente el grupo intercambiado.",
      "correction": "Suma la decena trasladada en el mismo paso que las otras decenas. La pequeña cifra sobre la columna es un recordatorio. No es un lugar para dejar la decena.",
      "contrast": {
        "wrong": "68 + 27 = 85, con el uno trasladado anotado pero no sumado",
        "right": "68 + 27 = 95, con 6 y 2 y el 1 trasladado haciendo 9 decenas"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Calcula 36 más 48.",
      "hint": "Empieza con la columna de unidades, luego decide si algo necesita ser intercambiado.",
      "answer": "84, porque 6 y 8 hacen 14, dando 4 unidades y una decena trasladada",
      "feedback": {
        "correct": "El intercambio se hizo antes de que se sumaran las decenas. Ese es el orden que funciona.",
        "incorrect": "Comprueba las unidades: 6 más 8 es 14. Así que 4 se queda y una decena se traslada a la columna de decenas."
      }
    },
    {
      "id": "p2",
      "prompt": "Estima 397 más 205. Di si 6,020 es plausible.",
      "hint": "Redondea ambos números a la centena más cercana antes de decidir.",
      "answer": "Aproximadamente 600, por lo que 6,020 es diez veces demasiado grande",
      "feedback": {
        "correct": "Una estimación es suficiente para rechazar una respuesta del tamaño incorrecto.",
        "incorrect": "Cuatrocientos más doscientos es seiscientos. No es seis mil."
      }
    },
    {
      "id": "p3",
      "prompt": "Calcula 199 más 201 ajustando un número redondo.",
      "hint": "Un número está uno por debajo de doscientos y el otro está uno por encima.",
      "answer": "400, porque los dos ajustes se cancelan",
      "feedback": {
        "correct": "Los ajustes se cancelaron, por lo que el total redondo se mantuvo exacto.",
        "incorrect": "Intenta 200 más 200, luego resta uno y suma uno. El total no cambia."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Calcula 76 plus 48.",
      "modelAnswer": "124",
      "marking": [
        "Suma las unidades (6 + 8 = 14) e intercambia diez de ellas por una decena.",
        "Suma la decena trasladada con las otras decenas, dando doce decenas y luego ciento veinticuatro."
      ],
      "check": {
        "accepted": [
          "124"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un alumno calcula 47 más 25 y escribe 612 como respuesta. Explica qué hizo y la respuesta correcta. Di por qué existe el traslado.",
      "modelAnswer": "Sumó cada columna y escribió el total completo en la columna, por lo que doce unidades se escribieron como 12 en una columna que solo puede contener un dígito. Doce unidades es una decena y dos unidades, por lo que el dos se queda en la columna de unidades y la decena se intercambia a la columna de decenas, donde se suma a 4 y 2 para dar 7 decenas. La respuesta es 72, y el traslado es el registro de ese intercambio.",
      "marking": [
        "Identifica que el total de la columna de unidades se escribió como dos dígitos en una columna.",
        "Explica el intercambio de diez unidades por una decena, en lugar de describir una regla para memorizar.",
        "Da 72 y muestra la decena trasladada sumada a la columna de decenas."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Calcula 198 más 205 ajustando un número redondo. Muestra el ajuste y di por qué el total no cambia.",
      "modelAnswer": "200 más 205 es 405. Pero 198 es 2 menos que 200, por lo que el total real es 2 menos: 403. El ajuste es legítimo porque mover 2 de un número al otro, o restar los 2 extra después de redondear, no cambia la cantidad combinada.",
      "marking": [
        "Usa un número redondo como 200 en lugar de una suma de columnas.",
        "Considera el ajuste en la dirección correcta: 405 menos 2, no 405 más 2.",
        "Da 403 y explica por qué el total no cambia."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Un alumno dice que 397 más 205 es 5,092. Usa una estimación para mostrar por qué 5,092 es imposible. Luego da el total correcto.",
      "modelAnswer": "397 es aproximadamente 400 y 205 es aproximadamente 200, por lo que el total es aproximadamente 600. 5,092 es más de ocho veces esa estimación y no puede provenir de sumar dos números de estos tamaños. El total correcto es 602.",
      "marking": [
        "Estima ambos números a la centena más cercana.",
        "Compara la estimación de aproximadamente 600 con 5,092 y rechaza la respuesta por ser del tamaño incorrecto.",
        "Da 602, consistente con la estimación."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Las tres colecciones de un club tienen 198, 205 y 197 insignias. Calcula el total sin escribir una suma de columnas. Explica el ajuste que hiciste.",
      "whyItTransfers": "Los números se eligen para que tres cantidades se sitúen a ambos lados de un número redondo, y el alumno tiene que decidir un método antes de calcular. Reconocer cuándo no usar el método escrito es la habilidad que se está probando.",
      "answer": "600 insignias. Redondea ambas cantidades finales a 200: 200 + 205 + 200 = 605. Pero 198 es 2 por debajo de 200 y 197 es 3 por debajo de 200, por lo que el total es 2 + 3 = 5 demasiado alto. Resta 5: 605 - 5 = 600.",
      "marking": [
        "Usa un número redondo y ajusta, en lugar de sumar dígito por dígito.",
        "Considera cada ajuste realizado, en la dirección correcta.",
        "Da 600 con el razonamiento lo suficientemente visible como para comprobarlo."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Calcula 58 más 36.",
      "answer": "94, porque 8 y 6 hacen 14 y la decena trasladada hace 9 decenas.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "¿Cuánto es 199 más 205?",
      "answer": "404, porque 200 más 205 es 405 y quitar uno deja 404.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calcula 276 más 158 y di qué columnas necesitaban un intercambio.",
      "answer": "434. Las unidades hacen catorce, por lo que diez unidades se convierten en una decena; las decenas entonces hacen trece, por lo que diez decenas se convierten en una centena. La columna de centenas tiene la nueva centena.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes explicar por qué los dígitos deben estar alineados por valor posicional antes de sumar?",
    "¿Puedes trasladar una decena como un intercambio y mostrar dónde va?",
    "¿Puedes usar un orden fácil o un ajuste de número redondo para sumar mentalmente?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Una suma escrita se anuncia columna por columna, con la cifra trasladada nombrada como parte de la columna de decenas en lugar de como un número separado."
    },
    {
      "need": "dyslexia",
      "alternative": "Las columnas están rayadas y etiquetadas (centenas, decenas, unidades), y la cifra trasladada se coloca en una casilla marcada encima de su columna en lugar de flotar."
    },
    {
      "need": "motor",
      "alternative": "El intercambio se puede registrar seleccionando un botón de traslado en lugar de escribir una pequeña cifra encima de la columna."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para OpenMind.",
      "reproduction": "none",
      "note": "Todas las explicaciones, ejemplos, prácticas y evaluaciones de esta lección son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado frente al contenido de la asignatura de matemáticas GCSE publicado para números.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipo curricular de OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "es",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Spanish teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const SPANISH_TITLE = "Adición";
