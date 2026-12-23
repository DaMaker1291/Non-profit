import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "subtraction",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas de GCSE, número: resta y métodos escritos",
    "level": "De la etapa clave 2 a la etapa clave 3",
    "note": "Objetivo formulado según el contenido de la materia publicado; no se reproduce el texto de la especificación."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Restar un número entero de otro con un método escrito, intercambiando una decena cuando una columna no puede reducirse.",
      "evidence": "El alumno calcula 63 menos 28 como 35 y muestra la decena intercambiada en la columna de las unidades, en lugar de invertir los dígitos para evitar el intercambio."
    },
    {
      "statement": "Decir qué responden las restas y elegir entre quitar o hallar la diferencia.",
      "evidence": "El alumno responde a una pregunta de \"cuántos quedan\" y a una de \"qué distancia hay\" con el mismo cálculo, y dice qué lectura pedía la pregunta."
    },
    {
      "statement": "Comprobar una resta sumando la respuesta, y estimando primero.",
      "evidence": "El alumno comprueba 300 menos 47 como 253 sumando 253 y 47, y rechaza una respuesta mayor que la cantidad inicial."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "addition"
    ],
    "check": [
      {
        "id": "d1",
        "question": "En 63, ¿cuánto vale el 6 y cuánto vale el 3?",
        "answer": "El 6 vale sesenta y el 3 vale tres, por sus columnas.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Si divides una decena en unidades, ¿cuántas unidades has hecho?",
        "answer": "Diez unidades, porque una decena son diez unidades escritas en un símbolo.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "¿Cuánto es 35 más 28?",
        "answer": "63. La comprobación al final de una resta suma la respuesta, por lo que este hecho debe estar disponible. Si no, suma las decenas y unidades por separado con contadores o una suma escrita, luego vuelve a la resta.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Un frasco tiene 63 canicas: 40 rojas y 23 azules. Una pregunta pide cuántas canicas no son azules. Otra pide cuántas canicas rojas más que azules hay. Ambas preguntas usan la resta, pero lo que empiezas y lo que significa la respuesta son diferentes.",
    "why": "La resta invierte la suma, así que sumar la respuesta comprueba el trabajo. El método escrito es el método de columnas con un movimiento nuevo: cuando una columna no puede perder su dígito, intercambia una de la columna siguiente por diez unidades. Nombrar primero las dos cantidades te dice qué lectura del cálculo necesitas."
  },
  "explanation": [
    {
      "heading": "Dos preguntas, un cálculo",
      "paragraphs": [
        "La resta responde a dos tipos de preguntas, y ambas usan el mismo signo menos. La primera pregunta qué queda después de eliminar una parte. De una bolsa de 63 contadores, quitar 23 deja 40. La segunda pregunta la diferencia entre dos cantidades. Los rojos anotan 40 puntos y los azules 23. La diferencia es 17 puntos. En la primera pregunta el número inicial es 63, el todo. En la segunda, el número inicial es 40, la parte mayor. Decide qué pregunta se hace antes de elegir los números. Las palabras alrededor de los números suelen decir cuál es.",
        "Dos ejemplos más muestran las mismas dos lecturas. Un autobús lleva 52 personas y 19 se bajan en la parada. Son 52 − 19 = 33 personas todavía a bordo. Sam ha ahorrado 52 libras y Tom ha ahorrado 19 libras. Son 52 − 19 = 33 libras más. Los números y la respuesta coinciden, pero la pregunta difiere. Una pregunta de \"cuántos quedan\" elimina una parte del todo. Una pregunta de \"cuántos más\" mide la distancia a lo largo de una línea. Nombrar primero las dos cantidades evita que se pierda la segunda lectura."
      ],
      "taught": {
        "paragraphs": [
          "La resta responde a dos preguntas con el mismo signo menos. Una pregunta de quitar empieza con un todo y elimina una parte: 52 personas en un autobús, 19 se bajan, y quedan 52 − 19 = 33. Una pregunta de diferencia compara dos cantidades y halla la diferencia: 52 libras ahorradas contra 19 libras ahorradas son 52 − 19 = 33 libras más.",
          "Los números pueden ser los mismos mientras el significado cambia. En una pregunta de quitar, el número inicial es el todo. En una pregunta de diferencia, el número inicial es la parte mayor. Lee las palabras alrededor de los números y nombra lo que se va a quitar o comparar antes de calcular."
        ],
        "keyTerms": [
          "resta",
          "diferencia",
          "todo"
        ],
        "question": "Un autobús lleva 52 personas y 19 se bajan. ¿Qué cálculo halla cuántas quedan?",
        "choices": [
          {
            "text": "52 − 19",
            "correct": true,
            "why": "Empezar con el todo 52 y quitar 19 deja 33 personas en el autobús."
          },
          {
            "text": "52 + 19",
            "correct": false,
            "why": "Sumar aumentaría el número de personas. 19 se bajaron, así que deben quitarse."
          },
          {
            "text": "19 − 52",
            "correct": false,
            "why": "Esto resta el todo de la parte y da un número negativo. El todo 52 va primero."
          },
          {
            "text": "52 ÷ 19",
            "correct": false,
            "why": "La división reparte o agrupa una cantidad. Esta pregunta quita una parte de un todo."
          }
        ],
        "why": "Una pregunta de quitar resta la parte del todo; una pregunta de brecha resta la cantidad menor de la mayor.",
        "rule": "La resta halla lo que queda después de quitar una parte o la diferencia entre dos cantidades, y la redacción te dice cuál se busca.",
        "formula": {
          "notation": "quitar: 52 − 19 = 33 quedan\ndiferencia: 52 − 19 = 33 más\n52 personas en el autobús, 19 se bajan\nSam tiene £19, Tom tiene £52: £33 diferencia",
          "meaning": "Una resta sirve para ambas lecturas. En la lectura de quitar, el todo va primero; en la lectura de diferencia, la cantidad mayor va primero.",
          "example": "Tom ha ahorrado £52 y Sam £19. La diferencia es £52 − £19 = £33, así que Tom tiene £33 más."
        },
        "quickGo": {
          "prompt": "Un frasco tiene 63 canicas, 23 de ellas azules. ¿Qué cálculo da cuántas no son azules?",
          "choices": [
            {
              "text": "63 − 23",
              "correct": true,
              "why": "El todo es 63 y la parte azul es 23, así que la parte que no es azul es 63 − 23 = 40."
            },
            {
              "text": "23 − 63",
              "correct": false,
              "why": "Esto resta el todo de la parte. El todo 63 debe ir primero."
            },
            {
              "text": "63 + 23",
              "correct": false,
              "why": "Sumar da un total mayor que el frasco. Las canicas no azules son la parte restante, así que resta."
            },
            {
              "text": "63 ÷ 23",
              "correct": false,
              "why": "Esto pregunta cuántos grupos de 23 caben en 63, no cuántas canicas quedan."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "El intercambio es la inversa de llevar",
      "paragraphs": [
        "Para números mayores, alinea los dígitos en columnas por valor posicional. Empieza con la columna de las unidades a la derecha. En 63 − 28, el dígito de las unidades es 3 y debe perder 8. No puedes quitar 8 unidades de 3 unidades. Intercambia una decena de la columna de las decenas por diez unidades. La columna de las decenas cae de 6 a 5. La columna de las unidades sube de 3 a 13. Ahora resta: 13 − 8 = 5. Luego 5 − 2 = 3 decenas. Así que 63 − 28 = 35. Comprueba sumando: 35 + 28 = 63.",
        "Un intercambio cambia la forma de un número, no su tamaño. Una decena y diez unidades valen lo mismo. Así que 6 decenas y 3 unidades coinciden con 5 decenas y 13 unidades. Un pequeño 1 escrito al lado de la columna de las unidades marca el intercambio. Muestra al siguiente lector de dónde vinieron las unidades extra. El método de columnas asume que cada dígito se queda en su propia columna de valor posicional. También asume que cada columna lleva solo después de pasar el nueve. Cuando la columna de las decenas es cero, mira un lugar más a la izquierda. En 300 − 47 no hay decenas para cambiar. Convierte una centena en diez decenas, luego una decena en diez unidades. La columna de las centenas tiene entonces 2 y las decenas tienen 9. Luego 10 − 7 = 3 en las unidades. Las decenas dan 9 − 4 = 5. Así que 300 − 47 = 253.",
        "Los decimales usan las mismas columnas, con décimas y centésimas añadidas a la derecha. Dale a ambos números la misma cantidad de lugares primero. Escribe 4.2 como 4.20 antes de restar 1.65. La columna de las centésimas tiene 0 y debe perder 5. Cambia una décima por diez centésimas. La columna de las décimas baja de 2 a 1. Las centésimas se convierten en 10. Luego la columna de las décimas tiene 1 y debe perder 6. Cambia una unidad por diez décimas. Las unidades bajan de 4 a 3. Las décimas se convierten en 11. Así que 10 − 5 = 5. Luego 11 − 6 = 5. Y 3 − 1 = 2. Así que 4.20 − 1.65 = 2.55. Alinea los puntos decimales y la respuesta mantiene su lugar."
      ],
      "taught": {
        "paragraphs": [
          "Escribe números mayores en columnas por valor posicional y empieza por las unidades. En 63 − 28 la columna de las unidades no puede quitar 8 de 3. Intercambia una decena de la columna de las decenas por diez unidades. La columna de las decenas baja de 6 a 5 y la columna de las unidades sube de 3 a 13. Ahora 13 − 8 = 5 unidades y 5 − 2 = 3 decenas, dando 35.",
          "Un intercambio mantiene el mismo valor porque una decena es igual a diez unidades. Es la inversa del movimiento de llevar usado en la suma. Cuando una columna es cero, mira un lugar más a la izquierda: en 300 − 47, convierte una centena en diez decenas, luego una decena en diez unidades, dando 253. Los decimales usan las mismas columnas después de alinear los puntos decimales, por lo que 4.20 − 1.65 = 2.55."
        ],
        "keyTerms": [
          "intercambio",
          "inversa",
          "columna"
        ],
        "question": "En 63 − 28, ¿por qué debes intercambiar antes de restar?",
        "choices": [
          {
            "text": "La columna de las unidades no puede quitar 8 de 3",
            "correct": true,
            "why": "Se intercambia una decena por diez unidades, por lo que las unidades se convierten en 13 y 13 − 8 puede hacerse."
          },
          {
            "text": "Porque el dígito de las decenas es mayor",
            "correct": false,
            "why": "Las decenas están bien. El problema está en la columna de las unidades, donde 3 es menor que 8."
          },
          {
            "text": "Para hacer la respuesta más grande",
            "correct": false,
            "why": "El intercambio no cambia el valor de 63. Solo cambia la forma escrita a 5 decenas y 13 unidades."
          },
          {
            "text": "Porque la resta siempre empieza con el dígito mayor",
            "correct": false,
            "why": "Quitar el dígito menor del mayor da la respuesta incorrecta. Intercambia de la siguiente columna."
          }
        ],
        "why": "Cuando el dígito superior es menor, intercambia una unidad de la columna de la izquierda por diez en la columna actual.",
        "rule": "Cuando una columna no puede restarse, intercambia una de la columna de la izquierda por diez de la columna actual.",
        "formula": {
          "notation": "63 − 28:\n6 decenas 3 unidades = 5 decenas 13 unidades\n13 − 8 = 5 unidades\n5 − 2 = 3 decenas\n63 − 28 = 35\ncomprobación: 35 + 28 = 63",
          "meaning": "Una decena se convierte en diez unidades, por lo que la cantidad se mantiene en 63 mientras que la columna de las unidades tiene suficiente para restar.",
          "example": "Para 300 − 47, intercambia una centena por diez decenas, luego una decena por diez unidades: 10 − 7 = 3 unidades y 9 − 4 = 5 decenas, dando 253."
        },
        "quickGo": {
          "prompt": "Calcula 52 − 37.",
          "choices": [
            {
              "text": "15",
              "correct": true,
              "why": "Intercambia una decena: 4 decenas y 12 unidades. Luego 12 − 7 = 5 unidades y 4 − 3 = 1 decena, dando 15."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Esto quitó el dígito menor del mayor en cada columna: 7 − 2 = 5 y 5 − 3 = 2. Resta en el otro orden después de intercambiar."
            },
            {
              "text": "115",
              "correct": false,
              "why": "El intercambio cambia 52 en 4 decenas y 12 unidades, no en 115. Luego 12 − 7 = 5 y 4 − 3 = 1."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Comprueba las unidades: 12 − 7 = 5, no 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La respuesta es comprobable, porque la operación tiene una inversa",
      "paragraphs": [
        "Una recta numérica convierte la resta en un salto. Para 40 − 23, empieza en 23 y salta hasta 40. Salta 7 para llegar a 30, luego 10 más para llegar a 40. Los dos saltos hacen 17, la diferencia. Contar hacia arriba asume que ambos números se sientan en la misma recta numérica. Funciona para diferencias y para el cambio de una compra. Una tienda quita 23 libras de un billete de 40 libras. Cuenta hacia arriba desde 23 a 40 y devuelve 17 libras.",
        "La resta es la inversa de la suma. Sumar la respuesta debe aterrizar en el inicio. Si 300 − 47 = 253, entonces 253 + 47 = 300. Una comprobación que pierde el inicio muestra un error en una columna. Una estimación da una segunda red de seguridad. Redondea primero: 300 − 50 = 250. Una respuesta cercana a 250 tiene el tamaño correcto. Una respuesta mayor que el inicio no puede ser correcta. Eso es cierto cuando se quita una cantidad positiva. Quitar más de lo que empiezas da una respuesta negativa. Por ejemplo, 12 − 20 = −8. Eso está permitido, y significa que el todo era demasiado pequeño. Lee la pregunta de nuevo antes de aceptarla. Comprueba el signo tan cuidadosamente como los dígitos."
      ],
      "taught": {
        "paragraphs": [
          "La resta es la inversa de la suma. Suma la respuesta al número eliminado y debes volver al inicio. Si 300 − 47 = 253, entonces 253 + 47 = 300, así que el cálculo se comprueba. Una recta numérica muestra lo mismo que contar hacia arriba desde la cantidad menor a la mayor.",
          "Una estimación da una segunda comprobación de tamaño. Para 300 − 47, redondea a 300 − 50 = 250, por lo que una respuesta cercana a 250 es plausible. Cuando se quita una cantidad positiva de un inicio positivo, la respuesta debe ser menor que el inicio. Quitar más de lo que tienes da un resultado negativo, como 12 − 20 = −8, lo cual está permitido y significa que el todo era demasiado pequeño."
        ],
        "keyTerms": [
          "inversa",
          "estimación",
          "negativo"
        ],
        "question": "¿Qué suma comprueba 300 − 47 = 253?",
        "choices": [
          {
            "text": "253 + 47 = 300",
            "correct": true,
            "why": "Sumar la cantidad eliminada a la respuesta devuelve el inicio, así que la resta es correcta."
          },
          {
            "text": "300 + 47 = 347",
            "correct": false,
            "why": "Esto suma 47 al inicio en lugar de a la respuesta. No comprueba la resta."
          },
          {
            "text": "253 − 47 = 300",
            "correct": false,
            "why": "Esto resta 47 de nuevo en lugar de sumarlo. 253 − 47 es 206, no 300."
          },
          {
            "text": "300 + 253 = 47",
            "correct": false,
            "why": "Ni la operación ni los números están organizados para devolver el inicio."
          }
        ],
        "why": "Sumar la cantidad eliminada a la respuesta debe devolver el número inicial.",
        "rule": "Suma la respuesta a la cantidad eliminada para comprobar una resta, y usa una estimación para rechazar una respuesta del tamaño incorrecto.",
        "formula": {
          "notation": "300 − 47 = 253\ncomprobación: 253 + 47 = 300\nestimación: 300 − 50 = 250\n4.20 − 1.65 = 2.55\ncomprobación: 2.55 + 1.65 = 4.20",
          "meaning": "La operación inversa devuelve el inicio. Redondear a números cercanos comprueba que la respuesta tiene el tamaño correcto.",
          "example": "Una respuesta por encima de 300 para 300 − 47 no puede ser correcta, porque se eliminó una cantidad positiva. La estimación 250 apunta a una respuesta cercana a 253."
        },
        "quickGo": {
          "prompt": "¿Qué suma demuestra que 81 − 46 = 35?",
          "choices": [
            {
              "text": "35 + 46 = 81",
              "correct": true,
              "why": "Sumar la cantidad eliminada 46 a la respuesta 35 devuelve el inicio 81."
            },
            {
              "text": "35 + 81 = 46",
              "correct": false,
              "why": "Esto suma la respuesta al inicio. Una comprobación debe sumar la respuesta a la cantidad eliminada."
            },
            {
              "text": "46 − 35 = 81",
              "correct": false,
              "why": "Restar la respuesta no deshace la resta. Suma la respuesta de nuevo."
            },
            {
              "text": "81 + 46 = 127",
              "correct": false,
              "why": "Esto suma los dos números originales. No usa la respuesta para comprobar la resta."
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
      "body": "La resta escrita cambia una decena por diez unidades: 63 se convierte en cinco decenas y trece unidades. La ecuación muestra que trece unidades menos ocho dejan cinco, y cinco decenas menos dos dejan tres: treinta y cinco.",
      "notation": "63 − 28 = 35",
      "caption": "Trece unidades menos ocho dejan cinco. Cinco decenas menos dos dejan tres. La respuesta es 35. El cambio de una decena por diez unidades es el único movimiento nuevo."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Los bloques de base diez muestran 63 como cinco decenas y trece unidades después de romper una barra en diez cubos. La imagen muestra ocho cubos eliminados, dejando tres decenas y cinco unidades, que es treinta y cinco.",
      "notation": "5 decenas + 13 unidades  −  2 decenas + 8 unidades  =  3 decenas + 5 unidades",
      "caption": "La imagen muestra el intercambio. Una barra se convierte en diez cubos. La cuenta de decenas cae en uno y la de unidades sube en diez. El total se mantiene en 63, y ahora se pueden quitar ocho cubos."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "La recta numérica cuenta desde 28 hasta 63 en dos saltos: primero a 35, luego a 63. Los saltos muestran que la diferencia es 35, por lo que la resta mide la diferencia entre los dos números.",
      "notation": "28 → 35 → 63",
      "caption": "Cuenta desde 28 hasta 63 y la diferencia es 35. Quita 28 de 63 y la respuesta es también 35. La resta mide la diferencia entre los dos números. Ambas lecturas coinciden, así que la comprobación es simple."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Calcula 300 menos 47.",
      "steps": [
        {
          "move": "Escribe los números en columnas: 3 centenas, 0 decenas, 0 unidades, menos 4 decenas y 7 unidades.",
          "why": "Las columnas deben ser visibles primero. Solo entonces puedes ver que esta suma necesita dos cambios."
        },
        {
          "move": "La columna de las unidades no puede perder 7 y la columna de las decenas está vacía. Cambia una centena por diez decenas primero.",
          "why": "Un cambio necesita una columna con algo. Arreglar la columna vacía de las decenas primero hace posible el siguiente cambio."
        },
        {
          "move": "Cambia una de esas decenas por diez unidades. Luego 10 − 7 = 3.",
          "why": "La columna de las decenas ahora tiene 10. Quitar una deja 9 decenas y 10 unidades, y la cantidad sigue siendo 300."
        },
        {
          "move": "Resta las decenas: 9 − 4 = 5. La respuesta es 253.",
          "why": "Nueve decenas menos cuatro dejan cinco. La respuesta está por debajo de 300, que es la dirección que dio la estimación."
        }
      ],
      "answer": "253"
    },
    {
      "id": "w2",
      "prompt": "Calcula 63 menos 28, luego comprueba la respuesta.",
      "steps": [
        {
          "move": "Cambia una decena por diez unidades. La columna de las unidades tiene 13 y la de las decenas tiene 5.",
          "why": "Tres unidades no pueden perder ocho. El cambio mantiene el total en 63 y da suficiente a la columna de las unidades."
        },
        {
          "move": "Resta: 13 − 8 = 5, y 5 − 2 = 3.",
          "why": "Ambas columnas ahora pueden reducirse directamente, así que no se necesita más cambios."
        },
        {
          "move": "Comprueba sumando: 35 + 28 = 63, el número con el que empezaste.",
          "why": "La comprobación devuelve el inicio, como promete la inversa. Una respuesta incorrecta suele fallar en este paso."
        }
      ],
      "answer": "35"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "En cada columna, resta el dígito menor del mayor.",
      "whyItFails": "Esa regla da la misma respuesta al revés. Entonces 63 − 28 y 28 − 63 coincidirían. La resta no es conmutativa: el orden nombra lo que se quita. Invertirlo cambia la respuesta y su significado.",
      "correction": "Cuando una columna no puede reducirse, cambia una de la columna de la izquierda. No cambies los dígitos. 13 − 8 = 5, y quedan cinco decenas.",
      "contrast": {
        "wrong": "63 − 28 = 45, al quitar 3 de 8 en la columna de las unidades",
        "right": "63 − 28 = 35, al intercambiar una decena por diez unidades"
      }
    },
    {
      "id": "m2",
      "belief": "Contar hacia arriba puede hacer que la respuesta sea mayor que el inicio.",
      "whyItFails": "Contar hacia arriba halla la diferencia. No suma una segunda cantidad. Una diferencia no puede ser mayor que el número mayor. Así que una respuesta por encima del inicio es imposible.",
      "correction": "Estima primero. 300 menos unos 50 son unos 250. La respuesta debe estar por debajo de 300. Una respuesta por encima del inicio significa que las columnas se sumaron.",
      "contrast": {
        "wrong": "300 − 47 = 347, porque 300 y 47 se combinaron",
        "right": "300 − 47 = 253, que está por debajo de 300 como debe estar una resta"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Calcula 52 menos 37.",
      "hint": "La columna de las unidades no puede perder 7. Decide qué cambiar antes de restar.",
      "answer": "15, porque una decena se intercambia para hacer doce unidades",
      "feedback": {
        "correct": "Intercambiaste primero, así que ambas columnas pudieron restarse.",
        "incorrect": "12 − 7 = 5 y 4 − 3 = 1. La respuesta es 15, así que comprueba a dónde fue el intercambio."
      }
    },
    {
      "id": "p2",
      "prompt": "Una tienda tiene 250 cajas y vende 76. Aproximadamente cuántas quedan, ¿y es 326 una respuesta posible?",
      "hint": "Redondea ambos números primero. Luego di hacia qué lado debe moverse la respuesta.",
      "answer": "Unas 170, así que 326 es imposible: vender cajas no puede dejar más de lo que tenías",
      "feedback": {
        "correct": "La estimación descartó una respuesta que la resta no puede producir.",
        "incorrect": "250 menos unos 80 dejan unos 170. No puede ser 326, porque vender no puede dejar más de lo que tenías."
      }
    },
    {
      "id": "p3",
      "prompt": "Comprueba si 81 menos 46 es igual a 35 sumando de nuevo.",
      "hint": "Suma la respuesta al número que se resta.",
      "answer": "Sí: 35 más 46 es 81, así que la resta es correcta",
      "feedback": {
        "correct": "Sumar de nuevo devolvió el inicio, que es para lo que sirve la comprobación.",
        "incorrect": "35 + 46 = 81, así que la resta es correcta. Comprueba tu columna de las decenas de nuevo."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Calcula 400 menos 86.",
      "modelAnswer": "314",
      "marking": [
        "Intercambia una centena por diez decenas, luego una decena por diez unidades, antes de reducir la columna de las unidades.",
        "Da una respuesta por debajo de cuatrocientos, como debe hacer una resta."
      ],
      "check": {
        "accepted": [
          "314"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un alumno calcula 63 menos 28 y escribe 45, explicando que quitó 3 de 8 en la columna de las unidades. Explica qué salió mal y la respuesta correcta. Refiérete a las cantidades, no a una regla.",
      "modelAnswer": "Quitar 3 de 8 ha invertido la resta en esa columna, lo que hace que la respuesta sea la misma sea cual sea el número que esté encima, por lo que no puede ser correcto. Tres unidades no pueden perder ocho, así que una de las seis decenas se intercambia por diez unidades: la columna de las decenas cae a cinco y la columna de las unidades se convierte en trece. Trece menos ocho es cinco, cinco decenas menos dos decenas es tres decenas, y la respuesta es 35. Sumar 35 y 28 devuelve 63, lo que la comprueba.",
      "marking": [
        "Identifica que invertir los dígitos en una columna cambia qué cantidad se está restando.",
        "Describe el intercambio de una decena por diez unidades, con la cuenta de las decenas cayendo en uno.",
        "Da 35 y lo apoya con una comprobación de suma."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Un frasco tiene 74 contadores rojos y 58 azules. (a) Escribe la resta que responde '¿cuántos rojos más que azules hay?' (b) Resuélvela.",
      "modelAnswer": "(a) 74 menos 58. La comparación empieza desde el grupo rojo, no desde el todo. (b) 16 contadores rojos más. Intercambia una decena por diez unidades: 14 menos 8 es 6, y 6 decenas menos 5 decenas es 1 decena, dando 16.",
      "marking": [
        "Elige 74 menos 58, no 74 menos 16 o 132 menos 74.",
        "Explica que la comparación usa los dos grupos, no el todo y un grupo.",
        "Da 16 y lo comprueba sumando 16 y 58 para obtener 74."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Un alumno dice que 402 menos 158 es 444. Explica por qué la respuesta es imposible, luego da la respuesta correcta.",
      "modelAnswer": "Quitar 158 de 402 debe dejar menos de 402, porque se está eliminando una cantidad. 444 es mayor que el número inicial, así que no puede ser un resultado de resta aquí. La respuesta correcta es 244: intercambia una centena por diez decenas y una decena por diez unidades, luego resta.",
      "marking": [
        "Afirma que la resta debe reducir la cantidad inicial cuando se elimina una cantidad positiva.",
        "Rechaza 444 porque es mayor que 402.",
        "Da 244 y lo apoya sumando 244 y 158 para obtener 402."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Dos pueblos están a 147 km de distancia. Un conductor ha cubierto 89 km. Calcula la distancia restante. Explica por qué contar desde 89 coincide con 147 menos 89.",
      "whyItTransfers": "La pregunta se formula como distancia restante en lugar de como una resta, y pide al alumno que justifique el método en lugar de solo producir el número. Elegir la lectura de la operación es el acto transferible.",
      "answer": "Quedan 58 km. Contar desde 89 a 147 pasa por 100 y luego 47 más, así que la diferencia es 58; quitar 89 de 147 elimina la misma distancia, así que ambos métodos miden la misma diferencia.",
      "marking": [
        "Da 58 km.",
        "Explica que ambos métodos miden la diferencia entre las dos cantidades.",
        "Muestra los pasos de contar hacia arriba o la resta escrita consistentemente."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Calcula 74 menos 38.",
      "answer": "36, porque intercambiar una decena hace catorce unidades y catorce menos ocho son seis.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "¿Qué debe sumarse a 47 para hacer 100?",
      "answer": "53, porque 47 más 53 es 100.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calcula 500 menos 268, y describe los intercambios que necesitaste.",
      "answer": "232. Intercambia una centena por diez decenas, luego una decena por diez unidades, para que la columna de las unidades pueda restar ocho; la respuesta se comprueba porque 232 más 268 es 500.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes distinguir una pregunta de quitar de una de diferencia?",
    "¿Puedes intercambiar una decena por diez unidades cuando no se puede restar una columna?",
    "¿Puedes comprobar una resta sumando de nuevo y estimando?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "La columna intercambiada se anuncia con sus valores antes y después, para que el cambio de forma se oiga en lugar de inferirse de una cifra flotante."
    },
    {
      "need": "dyslexia",
      "alternative": "Las columnas están rayadas y etiquetadas, y el intercambio se muestra como una decena tachada con diez unidades escritas en la columna de al lado."
    },
    {
      "need": "colour-vision",
      "alternative": "Las cantidades intercambiadas están marcadas por forma y etiqueta, nunca solo por un cambio de color."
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
      "attribution": "Alcance citado conforme al contenido publicado de matemáticas del GCSE para número.",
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

export const SPANISH_TITLE = "Resta";
