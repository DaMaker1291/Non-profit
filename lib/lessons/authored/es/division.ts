import type { AuthoredLesson } from "../../../lesson-contract";

export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "division",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas de GCSE, número: división, restos y métodos escritos",
    "level": "De la etapa clave 2 a la etapa clave 3",
    "note": "Objetivo redactado a partir del contenido oficial de la asignatura; no se reproduce texto de la especificación."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Dividir un número entero por un número de un solo dígito con un método escrito, llevando el resto entre columnas.",
      "evidence": "El estudiante calcula 156 dividido por 4 como 39 y lleva el resto de las centenas a las decenas en lugar de descartarlo."
    },
    {
      "statement": "Distinguir entre repartir y agrupar, e identificar qué lectura requiere un problema de palabras.",
      "evidence": "El estudiante responde 'cuántos grupos de 4 caben en 156' y 'cuán grande es cada parte cuando 156 se divide en 4 partes' con la misma división, y explica por qué la lectura cambia el significado del resto."
    },
    {
      "statement": "Determinar cuándo un cociente es mayor que el número que se está dividiendo, y verificar una división multiplicando.",
      "evidence": "El estudiante dice que dividir por un medio duplica el número, por lo que 47 dividido por 0.5 es 94, y verifica una división multiplicando el resultado por el divisor."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "multiplication",
      "subtraction"
    ],
    "check": [
      {
        "id": "d1",
        "question": "En 156, ¿cuánto vale el 5?",
        "answer": "Cincuenta, porque está en la columna de las decenas.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "¿Qué significa intercambiar una decena por diez unidades?",
        "answer": "La cantidad permanece igual mientras su forma cambia, por lo que la decena se convierte en diez unidades.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "¿Cuánto es 4 multiplicado por 39?",
        "answer": "156. La verificación de la división multiplica el cociente por el divisor, por lo que se asume este producto. Si no está seguro, separe 39 en 30 y 9: cuatro veces treinta es 120 y cuatro veces nueve es 36, lo que da 156.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "d4",
        "question": "¿Cuánto es 15 menos 12?",
        "answer": "3. El método escrito resta la parte repartida de cada columna para encontrar el resto. Si esto no es seguro, tome doce contadores de quince y cuente cuántos quedan antes de regresar.",
        "targets": [
          "subtraction"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un entrenador tiene 156 jugadores y cuatro minibuses del mismo tamaño. Una pregunta pide cuántos jugadores caben en cada autobús. Otra pregunta pide cuántos grupos de cuatro jugadores se pueden hacer. Ambas usan 156 ÷ 4, pero ¿qué describe la respuesta?",
    "why": "La división deshace la multiplicación, por lo que multiplicar la respuesta por el divisor verifica el trabajo. Repartir y agrupar son dos lecturas del mismo cálculo, y dan al resto diferentes significados. El método escrito reparte desde la izquierda y lleva cada resto a la siguiente columna como decenas."
  },
  "explanation": [
    {
      "heading": "Dos lecturas, un cálculo",
      "paragraphs": [
        "Repartir significa dividir una cantidad en un número establecido de partes iguales. Sabes cuántas partes hay y quieres saber el tamaño de cada una. Agrupar funciona al revés. Sabes el tamaño de cada grupo y quieres saber el número de grupos. Ambos son división y ambos usan el mismo cálculo. Ambas lecturas se enseñan juntas por esta razón. Con 156 jugadores y 4 minibuses, repartir responde 39 jugadores por minibus. Agrupar hace una pregunta diferente: ¿cuántos grupos de 4 jugadores harían esos jugadores? La suma es 156 ÷ 4 en cualquier caso. Lo que la respuesta describe no es lo mismo.",
        "Un resto aclara la diferencia. Supongamos que 13 dulces se reparten entre 4 niños. Cada niño recibe 3 dulces y queda 1 dulce. Repartir deja un dulce que no se puede dividir justamente sin cortarlo. Ahora empaqueta los mismos dulces en bolsas de 4. Llenas 3 bolsas y queda 1 dulce. Aquí, lo que sobra es una bolsa que aún no está llena. Solo la lectura te dice qué significa lo que sobra. La aritmética nunca cambia entre estos dos casos. La pregunta decide si lo que sobra es una cantidad utilizable o un grupo incompleto."
      ],
      "taught": {
        "paragraphs": [
          "Repartir divide una cantidad en un número conocido de partes iguales y pide el tamaño de cada parte. Agrupar conoce el tamaño de cada grupo y pide cuántos grupos se pueden hacer. Ambos usan el mismo cálculo. Trece dulces repartidos entre cuatro niños usa 13 ÷ 4, y empaquetarlos en grupos de cuatro también usa 13 ÷ 4.",
          "Un resto significa algo diferente en cada lectura. Al repartir, 13 ÷ 4 = 3 resto 1 significa que cada niño recibe 3 dulces y 1 dulce no se puede repartir sin cortarlo. Al agrupar, significa que se pueden hacer 3 grupos completos de cuatro y sobra 1 dulce. El cociente es la respuesta al cálculo; las palabras a su alrededor te dicen qué cuenta el cociente."
        ],
        "keyTerms": [
          "repartir",
          "agrupar",
          "resto",
          "cociente"
        ],
        "question": "Se reparten 13 dulces equitativamente entre 4 niños. ¿Qué significa el resto 1?",
        "choices": [
          {
            "text": "Queda un dulce que no se puede repartir justamente",
            "correct": true,
            "why": "Repartir da a cada niño 3 dulces y queda 1, y ese dulce no se puede dividir sin cortarlo."
          },
          {
            "text": "Cada niño recibe 1 dulce",
            "correct": false,
            "why": "El cociente 3 dice que cada niño recibe 3 dulces. El resto es lo que sobra."
          },
          {
            "text": "Hay 1 niño más",
            "correct": false,
            "why": "El número de niños es fijo en 4. El resto cuenta dulces, no niños."
          },
          {
            "text": "La respuesta es 1",
            "correct": false,
            "why": "El cociente es 3 con resto 1. Uno es la cantidad que sobra, no la parte que recibe cada niño."
          }
        ],
        "why": "Al repartir, el resto es la parte que sobra y no puede formar otra parte igual.",
        "rule": "Repartir pide el tamaño de cada parte y agrupar pide el número de grupos; el resto tiene un significado diferente en cada lectura.",
        "formula": {
          "notation": "13 ÷ 4 = 3 resto 1\nrepartir: 3 cada uno, queda 1 dulce\nagrupar en 4s: 3 grupos completos, queda 1\n156 ÷ 4 = 39",
          "meaning": "La misma división da el mismo cociente y resto. La lectura decide si el cociente cuenta el tamaño de una parte o el número de grupos.",
          "example": "156 jugadores en 4 minibuses da 39 jugadores por minibus. Agrupar 156 jugadores en grupos de 4 da 39 grupos de 4."
        },
        "quickGo": {
          "prompt": "Un entrenador tiene 96 jugadores y llena autobuses con capacidad para 24 jugadores cada uno. ¿Qué lectura es esta?",
          "choices": [
            {
              "text": "Agrupar, porque se conoce el tamaño del grupo",
              "correct": true,
              "why": "El tamaño de cada grupo es fijo en 24, y la pregunta pide cuántos grupos o autobuses se necesitan."
            },
            {
              "text": "Repartir, porque la cantidad se divide",
              "correct": false,
              "why": "Repartir tiene un número conocido de partes y pide el tamaño de cada parte. Aquí se conoce el tamaño de la parte."
            },
            {
              "text": "Resta, porque los jugadores se van",
              "correct": false,
              "why": "La resta repetida puede modelar la agrupación, pero la lectura directa aquí es la división por un tamaño de grupo conocido."
            },
            {
              "text": "Multiplicación, porque los grupos son iguales",
              "correct": false,
              "why": "La multiplicación contaría el total a partir de un número conocido de grupos. Aquí se desconoce el número de grupos."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "El método escrito reparte por columnas y lleva lo que sobra",
      "paragraphs": [
        "Trabaja en 156 ÷ 4 con un método escrito. Comienza en la columna de las centenas. Una centena no puede formar cuatro centenas enteras, así que cámbiala por diez decenas. Ahora tienes quince decenas para repartir. Quince decenas repartidas entre cuatro da tres decenas a cada uno. Quedan tres decenas, así que llévalas a la columna de las unidades como treinta unidades. Una decena descartada haría la respuesta demasiado pequeña. Añade las seis unidades que ya estaban allí, y tienes treinta y seis unidades. Treinta y seis unidades repartidas entre cuatro da nueve unidades a cada uno. Cada parte es treinta y nueve.",
        "Cada paso mantiene el valor igual mientras cambia su forma. La suma y la resta usan el mismo intercambio. Un resto de una columna nunca se tira. Se convierte en diez de la columna siguiente, como dicta el valor posicional. Descartar ese dígito es el error más común en este método. El método escrito asume que cada dígito permanece en su propia columna de valor posicional. También asume que el resto se vuelve a contar en la columna de abajo. Verifica la respuesta multiplicándola por el divisor. Si el producto devuelve tu número inicial, el trabajo es correcto."
      ],
      "taught": {
        "paragraphs": [
          "En el método escrito, comienza en la columna de la izquierda. Para 156 ÷ 4, una centena no puede formar cuatro centenas enteras, así que cámbiala por diez decenas. Ahora, 15 decenas se reparten en cuatro grupos. Cada grupo obtiene 3 decenas y sobran 3 decenas. Llevar el resto a la columna de las unidades da 30 unidades; añade las 6 unidades que ya estaban ahí para obtener 36 unidades. Repartir 36 unidades entre cuatro da 9 a cada uno, por lo que el cociente es 39.",
          "Cada paso cambia la forma del número sin cambiar su valor. El divisor es 4, el número de partes iguales. Descartar un resto haría que la respuesta fuera demasiado pequeña, porque la parte descartada aún tiene valor. Verifica multiplicando: 39 × 4 = 156. Si el producto devuelve el dividendo 156, la división es correcta."
        ],
        "keyTerms": [
          "método escrito",
          "resto",
          "llevar",
          "divisor"
        ],
        "question": "En 156 ÷ 4, después de repartir 15 decenas y obtener 3 decenas con 3 decenas sobrantes, ¿qué sucede con las 3 decenas?",
        "choices": [
          {
            "text": "Se convierten en 30 unidades y se unen a las 6 unidades",
            "correct": true,
            "why": "Tres decenas son 30 unidades. Sumar las 6 unidades da 36 unidades, que se reparten entre cuatro como 9 cada una."
          },
          {
            "text": "Se descartan como resto",
            "correct": false,
            "why": "Descartarlas pierde 30 del valor y hace que el cociente sea demasiado pequeño."
          },
          {
            "text": "Se escriben al lado de la respuesta",
            "correct": false,
            "why": "Un resto de una columna debe llevarse a la siguiente columna, no aparcarse al lado de la respuesta."
          },
          {
            "text": "Se convierten en 3 unidades",
            "correct": false,
            "why": "Tres decenas equivalen a 30 unidades, no 3. El valor posicional hace que cada decena sea diez unidades."
          }
        ],
        "why": "Un resto de 3 decenas son 30 unidades, así que se une a la columna de las unidades antes del siguiente reparto.",
        "rule": "En la división escrita, lleva cualquier resto a la columna de la derecha como diez veces su valor y verifica multiplicando el cociente por el divisor.",
        "formula": {
          "notation": "156 ÷ 4:\n1 centena = 10 decenas; 10 + 5 = 15 decenas\n15 decenas ÷ 4 = 3 decenas, resto 3 decenas\n3 decenas = 30 unidades; + 6 = 36 unidades\n36 ÷ 4 = 9\ncociente: 39\nverificación: 39 × 4 = 156",
          "meaning": "Cada columna se reparte desde la izquierda, y cada resto se convierte en diez de la columna de abajo antes de continuar.",
          "example": "Para 96 ÷ 8, 9 decenas ÷ 8 da 1 decena con 1 decena sobrante. Eso se convierte en 10 unidades, más 6 son 16 unidades, y 16 ÷ 8 = 2. El cociente es 12."
        },
        "quickGo": {
          "prompt": "Calcula 85 ÷ 5.",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "8 decenas ÷ 5 = 1 decena con 3 decenas sobrantes. Luego 30 unidades + 5 unidades = 35 unidades, y 35 ÷ 5 = 7, dando 17."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Esto divide cada dígito por separado: 8 ÷ 5 y 5 ÷ 5. Ignora las 3 decenas que se llevaron."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Verifica las unidades: 35 ÷ 5 = 7, no 6."
            },
            {
              "text": "15",
              "correct": false,
              "why": "Verifica la multiplicación: 15 × 5 = 75, no 85."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La división no siempre reduce",
      "paragraphs": [
        "Dividir por un número mayor que uno reduce la cantidad. Dividir por un número menor que uno la hace más grande. Pregunta cuántas mitades caben en 47. Cada entero tiene dos mitades, así que 47 enteros tienen 94 mitades. El cociente 94 es mayor que el 47 con el que empezaste, y eso es correcto. Restar un número positivo, por el contrario, siempre reduce un número positivo. La división depende del tamaño del divisor. Compara el divisor con uno antes de decidir qué tamaño esperar. Ese hábito convierte una suposición en una predicción que puedes probar.",
        "El dinero muestra cómo el llevado continúa en decimales. Reparte tres libras entre cuatro personas. Cada persona recibe setenta y cinco peniques, no tres libras. Las libras se convierten en centésimas, y el método escrito continúa más allá del punto decimal. Recuerda que dividir por 0.5 no es lo mismo que reducir a la mitad. Reducir 47 a la mitad da 23.5, mientras que 47 ÷ 0.5 da 94. Un cociente con un resto todavía no es un decimal. Para verificar cualquier división, multiplica el cociente por el divisor. Suma un resto si lo hay. El resultado debería restaurar el número con el que empezaste."
      ],
      "taught": {
        "paragraphs": [
          "Dividir por un número mayor que 1 hace que la cantidad sea menor. Dividir por un número menor que 1 la hace mayor, porque más de un divisor cabe en cada entero. En 47 ÷ 0.5, cada entero tiene dos mitades, así que 47 contiene 94 mitades. El cociente es mayor que el dividendo 47, y eso es correcto.",
          "Compara el divisor con 1 antes de predecir el tamaño. Un resto todavía no es un decimal: 13 ÷ 4 = 3 resto 1 es igual a 3.25 porque el 1 sobrante se convierte en 10 décimas, repartidas entre cuatro da 2 décimas, y las 2 décimas sobrantes se convierten en 20 centésimas, repartidas entre cuatro da 5 centésimas. Verifica la división multiplicando el cociente por el divisor (y sumando el resto si lo hay)."
        ],
        "keyTerms": [
          "cociente",
          "divisor",
          "dividendo",
          "resto"
        ],
        "question": "¿Cuánto es 47 ÷ 0.5?",
        "choices": [
          {
            "text": "94",
            "correct": true,
            "why": "Cada entero contiene dos mitades, así que 47 enteros contienen 47 × 2 = 94 mitades."
          },
          {
            "text": "23.5",
            "correct": false,
            "why": "Esto divide 47 a la mitad. Dividir por 0.5 pregunta cuántas mitades caben, lo cual es lo opuesto a dividir a la mitad."
          },
          {
            "text": "47.5",
            "correct": false,
            "why": "Esto suma 0.5 a 47. La división por 0.5 cuenta mitades, no suma una mitad."
          },
          {
            "text": "9.4",
            "correct": false,
            "why": "Esto divide por 5 en lugar de 0.5. Dividir por 0.5 es multiplicar por 2, dando 94."
          }
        ],
        "why": "Dividir por 0.5 es lo mismo que multiplicar por 2, porque cada entero tiene dos mitades.",
        "rule": "Dividir por un número menor que 1 da un cociente mayor que el dividendo; compara el divisor con 1 antes de predecir.",
        "formula": {
          "notation": "47 ÷ 0.5 = 47 ÷ 1/2 = 47 × 2 = 94\nverificación: 94 × 0.5 = 47\n13 ÷ 4 = 3 resto 1 = 3.25\n3 ÷ 4 = 0.75",
          "meaning": "Dividir por un medio es multiplicar por su recíproco 2. Un resto continúa en columnas decimales llevando diez de la siguiente columna.",
          "example": "Tres libras repartidas entre cuatro personas da setenta y cinco peniques cada una, 0.75, no tres libras. El resto se llevó a las décimas y centésimas."
        },
        "quickGo": {
          "prompt": "Sin calcular, ¿80 ÷ 0.4 es mayor o menor que 80?",
          "choices": [
            {
              "text": "Mayor",
              "correct": true,
              "why": "El divisor 0.4 es menor que 1, por lo que más de un divisor cabe en cada entero. El cociente es mayor que 80."
            },
            {
              "text": "Menor",
              "correct": false,
              "why": "Dividir reduce una cantidad solo cuando el divisor es mayor que 1. Aquí 0.4 es menor que 1."
            },
            {
              "text": "Igual",
              "correct": false,
              "why": "Dividir por 0.4 cambia la cantidad. Solo dividir por 1 la deja igual."
            },
            {
              "text": "No se puede decidir sin calcular",
              "correct": false,
              "why": "Compara el divisor 0.4 con 1: menor que 1 significa un cociente mayor."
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
      "body": "El cálculo muestra 156 repartido en cuatro grupos iguales, dando 39 en cada grupo sin resto; el método de columnas mueve el resto de las centenas a las decenas.",
      "notation": "156 ÷ 4 = 39",
      "caption": "Una centena se convierte en diez decenas, lo que da quince decenas. Repartir quince decenas deja tres decenas. Se convierten en treinta unidades y se unen a las seis, dando treinta y seis unidades para repartir entre cuatro."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "El diagrama muestra un rectángulo de 156 cuadrados cortado en cuatro columnas iguales. Cada columna tiene treinta y nueve cuadrados.",
      "notation": "4 × 39 = 156",
      "caption": "La imagen muestra el vínculo inverso. Cuatro columnas de treinta y nueve forman el 156 con el que comenzó la división. La división y la multiplicación describen el mismo rectángulo desde dos direcciones."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "La recta numérica muestra cuatro saltos iguales de 39 de 0 a 156; el divisor es 4 y cada salto es 39, por lo que el cociente es 39.",
      "notation": "0 → 39 → 78 → 117 → 156",
      "caption": "Cada salto es un grupo de treinta y nueve, y cuatro saltos iguales llegan a 156. El número de saltos es el divisor 4, y el tamaño de cada salto es el cociente 39. La verificación 4 × 39 = 156 usa ambos."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Calcula 156 dividido por 4.",
      "steps": [
        {
          "move": "Empieza por las centenas. Una centena no formará cuatro centenas enteras. Cámbiala por diez decenas.",
          "why": "El reparto se hace columna por columna, desde la izquierda. Una columna que no se puede repartir se intercambia, no se salta. Saltar la perdería silenciosamente una centena."
        },
        {
          "move": "Reparte quince decenas entre cuatro. Cada parte obtiene tres decenas. Sobran tres decenas.",
          "why": "Tres decenas por cuatro son doce decenas. Sobran tres. Ese resto son decenas, así que conviértelo antes de la columna de las unidades."
        },
        {
          "move": "Cambia las tres decenas por treinta unidades. Añade las seis unidades. Reparte treinta y seis entre cuatro, lo que da nueve.",
          "why": "Treinta y seis unidades en cuatro partes iguales da nueve en cada parte. Convertir el resto mantiene correcto el último dígito, no tres corto."
        },
        {
          "move": "La respuesta es 39. Verifícala multiplicando 39 por 4, lo que da 156.",
          "why": "La verificación devuelve el inicio. Eso es lo que promete el vínculo inverso cuando el trabajo es correcto."
        }
      ],
      "answer": "39"
    },
    {
      "id": "w2",
      "prompt": "Calcula 47 dividido por 0.5, y explica por qué la respuesta es mayor que 47.",
      "steps": [
        {
          "move": "Lee la división como agrupación. ¿Cuántas mitades caben dentro de 47?",
          "why": "La lectura de agrupación muestra el tamaño de la respuesta antes de cualquier suma. Dividir por un medio no es cortar 47 a la mitad."
        },
        {
          "move": "Cada entero tiene dos mitades. Así que 47 enteros tienen 47 veces dos mitades.",
          "why": "El vínculo entre un entero y sus mitades es exacto. No se necesita pedir prestado. Multiplicar por dos es la misma suma escrita de otra manera."
        },
        {
          "move": "La respuesta es 94. Verifícala multiplicando 94 por 0.5, lo que da 47.",
          "why": "La verificación devuelve el inicio. También confirma la dirección: un divisor menor que uno da una respuesta mayor."
        }
      ],
      "answer": "94"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "La división siempre hace que un número sea más pequeño. Por lo tanto, una respuesta mayor que el inicio debe estar mal.",
      "whyItFails": "La división pregunta cuántos divisores caben en la cantidad. Cuando el divisor es menor que uno, cabe más de uno en cada entero. Por lo tanto, la respuesta es mayor que la cantidad. 47 dividido por 0.5 es 94, porque cada entero tiene dos mitades. Rechazar esa respuesta descarta un resultado correcto.",
      "correction": "Compara el divisor con uno antes de predecir. Arriba de uno, la respuesta es menor. Debajo de uno, es mayor. Igual a uno, no cambia. La predicción entonces verifica la suma en lugar de luchar contra ella.",
      "contrast": {
        "wrong": "47 ÷ 0.5 debe ser menor que 47, así que la respuesta es 23.5",
        "right": "47 ÷ 0.5 = 94, porque cada entero contiene dos mitades"
      }
    },
    {
      "id": "m2",
      "belief": "Un resto se puede descartar. O puede ir después de un punto, así que 13 dividido por 4 es 3.1.",
      "whyItFails": "El resto cuenta unidades, no décimas. Uno que sobra de trece repartidos entre cuatro partes es un cuarto. Es un cuarto del siguiente entero. Así que la respuesta exacta es 3.25, no 3.1. Descartarlo pierde un cuarto de la cantidad.",
      "correction": "Cambia el resto a la columna de abajo. Un entero se convierte en diez décimas. Repartidas entre cuatro, eso da dos décimas y sobran dos décimas. Continúa, y la respuesta es 3.25.",
      "contrast": {
        "wrong": "13 ÷ 4 = 3.1, escribiendo el resto de 1 como una décima",
        "right": "13 ÷ 4 = 3 resto 1 = 3.25, porque el resto es un uno entero"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Calcula 96 dividido por 8.",
      "hint": "Empieza por las decenas. ¿Se pueden repartir 9 decenas en 8 partes iguales?",
      "answer": "12, porque 8 decenas dan 1 decena cada una con 1 decena sobrante, que se convierte en 16 unidades",
      "feedback": {
        "correct": "El resto de la columna de las decenas se cambió, no se descartó.",
        "incorrect": "Nueve decenas repartidas entre ocho da una decena a cada una. Sobra una decena, que son dieciséis unidades."
      }
    },
    {
      "id": "p2",
      "prompt": "Se reparten trece dulces entre cuatro niños. ¿Cuántos para cada uno, y qué sucede con lo que sobra?",
      "hint": "Decide si la pregunta es de reparto o agrupación. Luego trata con el resto.",
      "answer": "Tres cada uno con uno sobrando; lo que sobra no se puede repartir sin cortarlo",
      "feedback": {
        "correct": "El resto fue leído, no solo calculado.",
        "incorrect": "Cuatro veces tres son doce. Sobra un dulce, y la pregunta es qué significa aquí."
      }
    },
    {
      "id": "p3",
      "prompt": "Sin calcular, ¿250 dividido por 5 es mayor o menor que 250?",
      "hint": "Compara el divisor con uno antes de predecir.",
      "answer": "Menor, porque el divisor es mayor que uno y la cantidad se corta en cinco partes",
      "feedback": {
        "correct": "La predicción da un tamaño contra el cual verificar la respuesta.",
        "incorrect": "Dividir por cinco corta 250 en cinco partes. La respuesta debe ser menor."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Calcula 252 dividido por 7.",
      "modelAnswer": "36",
      "marking": [
        "Intercambia las dos centenas por veinte decenas, haciendo veinticinco decenas para repartir.",
        "Convierte el resto de la columna de las decenas en unidades en lugar de descartarlo."
      ],
      "check": {
        "accepted": [
          "36"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un estudiante dice que 36 dividido por 0.5 debe ser menor que 36, porque la división hace que los números sean más pequeños, y escribe 18. Explica qué está mal y da la respuesta correcta.",
      "modelAnswer": "La división pregunta cuántos divisores caben en la cantidad, por lo que el cociente es menor solo cuando el divisor es mayor que uno. Una mitad cabe en cada entero dos veces, así que 36 enteros contienen 72 mitades y la respuesta es 72. El estudiante ha dividido 36 a la mitad en lugar de contar mitades, y multiplicar 72 por 0.5 devuelve 36, lo cual verifica la respuesta correcta.",
      "marking": [
        "Establece que la división por un número menor que uno da un cociente mayor.",
        "Explica la lectura de agrupación: dos mitades caben en cada entero.",
        "Da 72 y lo verifica multiplicando por 0.5."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Una clase tiene 96 lápices. Un alumno dice 'repartirlos en 8 botes iguales' y otro dice 'hacer paquetes de 8'. Ambos obtienen 12. Explica qué significa cada pregunta. Di cómo se lee un resto en cada caso.",
      "modelAnswer": "Repartir en 8 botes pregunta cuántos lápices van en cada bote: 12 por bote. Hacer paquetes de 8 pregunta cuántos paquetes se pueden llenar: 12 paquetes. Si hubiera 100 lápices, repartirlos en 8 botes daría 12 cada uno con 4 sobrantes para distribuir, mientras que paquetes de 8 daría 12 paquetes completos con 4 lápices que no alcanzan para otro paquete. El cálculo es el mismo; el significado del resto no.",
      "marking": [
        "Distingue reparto (número conocido de partes) de agrupación (tamaño conocido de parte).",
        "Da 12 en ambas lecturas.",
        "Interpreta un resto de manera diferente: una cantidad sobrante versus un grupo incompleto."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Calcula 263 dividido por 6, dando el cociente y el resto.",
      "modelAnswer": "43 resto 5",
      "marking": [
        "Reparte las decenas y convierte el resto en unidades.",
        "Da 43 con 5 sobrantes, y verifica 43 × 6 + 5 = 263."
      ],
      "check": {
        "accepted": [
          "43 resto 5",
          "43 remainder 5",
          "43 r 5",
          "43r5",
          "43 y resto 5",
          "43, resto 5",
          "43 con resto 5",
          "43 y sobran 5",
          "cociente 43 y resto 5",
          "cociente 43, resto 5",
          "cociente 43 resto 5"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Una escuela tiene 1,250 hojas de papel y fotocopiadoras que usan 25 hojas por folleto. El personal también quiere dividir el papel equitativamente entre cinco grupos de año. ¿Qué pregunta no puede responder el papel dos veces, y qué significa el resto en cada caso?",
      "whyItTransfers": "El estudiante tiene que elegir entre las dos lecturas de la división para la misma cantidad, y interpretar un resto de manera diferente en cada una. Esa decisión es el concepto, y no es visible en un cálculo desnudo.",
      "answer": "El papel divide exactamente de ambas formas: 1,250 dividido por 25 son 50 folletos, y 1,250 dividido por 5 son 250 hojas por grupo de año. Si los números no se dividieran exactamente, una hoja sobrante sería una parte inutilizable de un folleto en la primera lectura y una hoja que aún se podría repartir en la segunda.",
      "marking": [
        "Da ambos cocientes, 50 y 250.",
        "Nombra la lectura utilizada en cada caso, agrupación y reparto.",
        "Explica qué significaría un resto en cada lectura."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Calcula 84 dividido por 7.",
      "answer": "12, porque siete veces doce son ochenta y cuatro.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "¿Cuánto es 13 dividido por 4, como decimal?",
      "answer": "3.25, porque el resto de uno es un cuarto del siguiente entero.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "257 libros se empaquetan en cajas de 6. Calcula el número de cajas llenas y explica qué significa el resto aquí.",
      "answer": "42 cajas llenas con 5 libros sobrantes: 42 veces 6 son 252. El resto no puede formar otra caja llena, pero siguen siendo cinco libros reales que necesitan a dónde ir.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes explicar el reparto y la agrupación e interpretar un resto en cada caso?",
    "¿Puedes usar la división escrita y llevar cada resto a la siguiente columna?",
    "¿Puedes predecir si un cociente es mayor o menor a partir del divisor?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "El reparto y el resto de cada columna se anuncian juntos, por lo que la cantidad llevada se escucha como parte de la siguiente columna en lugar de como un dígito perdido."
    },
    {
      "need": "dyslexia",
      "alternative": "El método escrito se presenta en columnas etiquetadas con el resto convertido escrito en la siguiente columna, coincidiendo con el modelo de área al lado."
    },
    {
      "need": "motor",
      "alternative": "La división se puede responder ingresando el cociente y el resto de cada columna por separado, por lo que no se requiere un diseño de división larga única."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para OpenMind.",
      "reproduction": "none",
      "note": "Todas las explicaciones, ejemplos, prácticas y evaluaciones en esta lección son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado contra el contenido de la asignatura de matemáticas GCSE publicado para números.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipo de currículo de OpenMind",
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

export const SPANISH_TITLE = "División";
