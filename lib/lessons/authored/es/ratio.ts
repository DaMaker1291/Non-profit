import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "ratio",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas de GCSE, razones, proporción y tasas de cambio: notación de razones, simplificación y razones equivalentes, división de una cantidad en una razón dada y razones en contexto",
    "level": "De la etapa clave 3 a GCSE Foundation",
    "note": "Alcance citado según el contenido programático publicado. La lección distingue claramente entre parte-parte y parte-todo, y trata una razón como una comparación en lugar de como una fracción. No se reproduce ningún texto de especificaciones ni de libros de texto."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Interpretar una razón como una comparación de partes y decir cuál es el todo cuando las partes se combinan.",
      "evidence": "Para una razón de 3 : 2, el alumno identifica tres partes de un tipo y dos de otro, afirma que hay cinco partes en total y escribe las dos porciones como 3/5 y 2/5 del todo en lugar de como 3/2 y 2/3."
    },
    {
      "statement": "Simplificar una razón y formar una razón equivalente multiplicando o dividiendo cada parte por el mismo número distinto de cero.",
      "evidence": "El alumno simplifica 18 : 24 a 3 : 4 dividiendo ambas partes por 6, y explica por qué sumar 1 a ambas partes de 3 : 2 da 4 : 3, lo cual no es equivalente."
    },
    {
      "statement": "Dividir una cantidad en una razón dada, incluida una razón cuyas partes tienen unidades diferentes, y comprobar que las porciones reconstruyen el todo.",
      "evidence": "El alumno reparte £84 en la razón 5 : 2 como £60 y £24, y convierte 1.5 m : 50 cm a 150 : 50 antes de simplificarla a 3 : 1."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions",
      "division",
      "multiplication"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Una clase tiene 12 niñas y 18 niños. ¿Qué fracción de la clase son niñas?",
        "answer": "12/30, que se simplifica a 2/5. El denominador es el total de la clase, 12 + 18 = 30, no el número de niños.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d2",
        "question": "Simplifica 15/20 y di por qué número dividiste ambas partes.",
        "answer": "3/4, tras dividir el numerador y el denominador por 5. El valor no cambia porque ambas partes se dividieron por el mismo número.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d3",
        "question": "¿Cuánto es 84 dividido entre 7?",
        "answer": "12. Repartir en una razón divide la cantidad entre el número total de partes, por lo que se asume esta división. Si no se domina, utiliza la lección de división para reconstruir el método de valor posicional antes de continuar.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d4",
        "question": "¿Cuánto es 5 multiplicado por 12?",
        "answer": "60. Cada porción es el valor de una parte multiplicado por su número de partes. Si esto no se domina, divide 12 en 10 y 2 y multiplica cada parte por 5.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Una botella de zumo concentrado indica una parte de zumo por cuatro partes de agua. Si interpretas eso como un cuarto de zumo, ¿la bebida sería más fuerte o más floja de lo previsto?",
    "why": "Una razón compara una parte con otra parte, mientras que una fracción compara una parte con el todo. Sumar las partes primero muestra el todo, y el mismo modelo simplifica, reparte y convierte unidades."
  },
  "explanation": [
    {
      "heading": "Una razón compara partes con partes",
      "paragraphs": [
        "Una razón coloca dos cantidades una al lado de la otra, como 3 : 2. Te indica que hay tres partes de un tipo y dos partes del otro. Los dos puntos simplemente muestran que se están comparando las cantidades; no significan división ni fracción. Una razón cuenta cuántas partes hay de cada tipo y nunca indica el tamaño de una sola parte. Por lo tanto, 3 : 2, 6 : 4 y 30 : 20 representan una misma mezcla, ya que cada versión mantiene la misma proporción de tres a dos. Una botella de concentrado puede indicar una parte de zumo por cuatro partes de agua; eso es una razón y no una cuarta parte de zumo, ya que el zumo comparte la bebida con cuatro partes de agua.",
        "Cuando quieres calcular la proporción del total, debes sumar las partes primero. Una mezcla de 3 : 2 tiene cinco partes en total, por lo que la primera cantidad representa 3/5 de la mezcla y la segunda, 2/5. Escribir 3/2 compara una parte con la otra parte, lo cual no representa una fracción del total. En su lugar, debes colocar cada parte sobre el número total de partes. Ambas fracciones deben sumar uno porque juntas forman el todo. Comprobación: 3/5 + 2/5 = 5/5 = 1. Suma las partes de cada razón antes de escribir una fracción; este paso es donde suelen producirse la mayoría de los errores con las razones, ya que a menudo se comete el fallo de poner una parte sobre la otra, y utilizar un total incorrecto altera todas las proporciones siguientes."
      ],
      "taught": {
        "paragraphs": [
          "Una razón coloca dos cantidades una al lado de la otra, como 3 : 2. Significa que hay tres partes de un tipo y dos del otro. Los dos puntos comparan las cantidades; no significan división ni fracción. Por tanto, 3 : 2, 6 : 4 y 30 : 20 representan la misma mezcla.",
          "Para expresar una proporción del total, suma las partes primero. Una mezcla de 3 : 2 tiene cinco partes en total, por lo que la primera cantidad es 3/5 del total y la segunda es 2/5. Escribir 3/2 compara una parte con la otra, no con el total. Las dos proporciones deben sumar 1."
        ],
        "keyTerms": [
          "razón",
          "parte",
          "total"
        ],
        "question": "Una bebida se prepara con una razón de 1 : 4 (zumo : agua). ¿Qué fracción de la bebida es zumo?",
        "choices": [
          {
            "text": "1/5",
            "correct": true,
            "why": "La razón tiene 1 + 4 = 5 partes en total, por lo que el zumo corresponde a 1 de esas 5 partes: 1/5."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Esto compara el zumo únicamente con el agua. El total de la bebida incluye ambas partes, por lo que el zumo es 1/5."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Esta es la proporción de agua. El zumo es 1 parte de 5, por lo que es 1/5."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Las dos cantidades están en razón 1 : 4, no son iguales. El zumo es 1/5 de la bebida."
          }
        ],
        "why": "Suma las partes: 1 + 4 = 5. El zumo es una parte de cinco, por lo que su fracción es 1/5.",
        "rule": "Una razón compara partes con partes, así que suma las partes para hallar el total antes de escribir una proporción en forma de fracción.",
        "formula": {
          "notation": "1 : 4 zumo : agua\npartes = 1 + 4 = 5\nproporción de zumo = 1/5\nproporción de agua = 4/5\ncomprobación: 1/5 + 4/5 = 1",
          "meaning": "La razón cuenta las partes, por lo que el total es la suma de las partes. Cada proporción es su recuento de partes dividido entre el número total de partes.",
          "example": "Una mezcla de 3 : 2 tiene cinco partes, por lo que sus proporciones son 3/5 y 2/5, no 3/2 y 2/3. Esas fracciones suman 1."
        },
        "quickGo": {
          "prompt": "Una mezcla de pintura utiliza rojo y blanco en una razón de 3 : 5. ¿Qué fracción de la mezcla es roja?",
          "choices": [
            {
              "text": "3/8",
              "correct": true,
              "why": "La mezcla tiene 3 + 5 = 8 partes, y 3 de ellas son rojas, por lo que el rojo es 3/8."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Esto compara el rojo únicamente con el blanco. La mezcla total tiene 8 partes, por lo que el rojo es 3/8."
            },
            {
              "text": "5/8",
              "correct": false,
              "why": "Esta es la proporción de blanco. El rojo ocupa 3 de las 8 partes, por lo que es 3/8."
            },
            {
              "text": "5/3",
              "correct": false,
              "why": "Esto compara el blanco con el rojo y es mayor que un todo. El rojo es 3/8 de la mezcla."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Las razones equivalentes se forman escalando cada parte",
      "paragraphs": [
        "Multiplica cada parte por el mismo número y la comparación se mantiene. A partir de 3 : 2, multiplicar ambas partes por cuatro da 12 : 8. El lote es mayor, pero la mezcla es idéntica. Para simplificar una razón, divide cada parte por un factor común. Toma 18 : 24. Ambas partes se dividen entre 6, por lo que la forma más simple es 3 : 4. De igual manera, 6 : 9 se reduce a 2 : 3 tras dividir entre 3. Una razón en su forma más simple no tiene ningún número entero que divida a cada parte. Esta regla asume que cada parte se escala por el mismo factor. Escalar ambas partes deja la comparación inalterada.",
        "Sumar la misma cantidad a cada parte no es escalar. A partir de 3 : 2, sumar uno a ambas partes da 4 : 3. Esa es una mezcla diferente. Tres partes frente a dos no es cuatro frente a tres. Una receta duplicada sumando una taza a cada ingrediente sabría mal. Solo multiplicar o dividir cada parte por un mismo número mantiene la comparación. Restar la misma cantidad tampoco funciona, por la misma razón. Toma 6 : 4. Resta 2 a cada parte. Eso da 4 : 2, que es 2 : 1. La proporción ha cambiado, por lo que la razón ha cambiado."
      ],
      "taught": {
        "paragraphs": [
          "Multiplicar cada parte de una razón por el mismo número mantiene la comparación. Partiendo de 3 : 2, si multiplicamos ambas partes por 4 obtenemos 12 : 8: la cantidad es mayor, pero la mezcla es la misma. Para simplificar una razón, divide cada parte por un factor común, como 18 : 24 dividido entre 6 para dar 3 : 4. Una razón en su forma más simple no tiene ningún número entero mayor que 1 que divida a cada parte.",
          "Sumar o restar la misma cantidad a cada parte no mantiene la razón. A partir de 3 : 2, sumar 1 a ambas partes da 4 : 3, una mezcla diferente; de 6 : 4, restar 2 a cada una da 4 : 2 = 2 : 1, que también es diferente. Solo multiplicar o dividir cada parte por el mismo número distinto de cero da una razón equivalente."
        ],
        "keyTerms": [
          "razón equivalente",
          "simplificar",
          "forma más simple"
        ],
        "question": "¿Qué razón es equivalente a 3 : 2?",
        "choices": [
          {
            "text": "12 : 8",
            "correct": true,
            "why": "Multiplicar tanto 3 como 2 por 4 da 12 : 8, que es la misma comparación de 3 a 2."
          },
          {
            "text": "4 : 3",
            "correct": false,
            "why": "Esto suma 1 a cada parte. Sumar cambia la comparación; 3 : 2 escalado por 4 es 12 : 8."
          },
          {
            "text": "9 : 4",
            "correct": false,
            "why": "Esto eleva al cuadrado cada parte. Elevar al cuadrado no es escalar por el mismo factor: 3 : 2 se convierte en 9 : 6 si se multiplica por 3."
          },
          {
            "text": "6 : 5",
            "correct": false,
            "why": "Esto suma 3 a cada parte. Solo multiplicar o dividir cada parte mantiene la razón equivalente."
          }
        ],
        "why": "Multiplicar ambas partes de 3 : 2 por 4 da 12 : 8, por lo que la comparación se mantiene igual.",
        "rule": "Multiplicar o dividir cada parte de una razón por el mismo número distinto de cero da una razón equivalente, pero sumar o restar la misma cantidad la cambia.",
        "formula": {
          "notation": "3 : 2 × 4 = 12 : 8\n18 : 24 ÷ 6 = 3 : 4\n3 : 2 sumar 1 a cada parte = 4 : 3   (mezcla diferente)\n6 : 4 restar 2 = 4 : 2 = 2 : 1   (mezcla diferente)",
          "meaning": "Escalar cada parte por el mismo factor mantiene la misma comparación. Sumar o restar cambia los tamaños relativos, por lo que la mezcla cambia.",
          "example": "18 : 24 se simplifica a 3 : 4 dividiendo ambas partes por 6. La forma más simple no tiene ningún factor entero común restante."
        },
        "quickGo": {
          "prompt": "¿Cuál es la forma más simple de 24 : 36?",
          "choices": [
            {
              "text": "2 : 3",
              "correct": true,
              "why": "Divide ambas partes por su máximo común divisor, 12: 24 ÷ 12 = 2 y 36 ÷ 12 = 3."
            },
            {
              "text": "4 : 6",
              "correct": false,
              "why": "Ambas partes aún se pueden dividir por 2, por lo que esto no está en su forma más simple. Dividir por 12 da 2 : 3."
            },
            {
              "text": "3 : 2",
              "correct": false,
              "why": "Esto invierte el orden de la comparación. 24 : 36 se simplifica a 2 : 3."
            },
            {
              "text": "12 : 18",
              "correct": false,
              "why": "Ambas partes aún se pueden dividir por 6, por lo que esto no está en su forma más simple. Dividir por 12 da 2 : 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Repartir una cantidad significa dar a cada parte su valor",
      "paragraphs": [
        "Para repartir una cantidad, primero suma las partes de la razón. En 3 : 5, el total es de ocho partes. Divide la cantidad entre ocho para hallar una parte. Después multiplica por el número de partes de cada una. Ahora reparte 80 £ en la razón 3 : 5. Una parte es 80 £ ÷ 8 = 10 £. El primer reparto es 3 × 10 £ = 30 £. El segundo es 5 × 10 £ = 50 £. Comprobación: 30 £ + 50 £ = 80 £. La comprobación es importante, porque detecta un número de partes equivocado. Si los repartos no vuelven a dar la cantidad, revisa el total de partes.",
        "Un modelo de barras muestra el mismo razonamiento con casillas. Dibuja ocho casillas iguales, tres para el primer reparto y cinco para el segundo. Marca una casilla con su valor. Si divides entre tres o entre cinco en lugar de entre ocho, sobrarían casillas. El número de casillas siempre es la suma de las partes. Convierte las unidades antes de repartir o comparar. Un metro y medio son 150 centímetros. Así, 1.5 m : 50 cm se convierte en 150 : 50. Eso se simplifica a 3 : 1. Dejar metros frente a centímetros sería comparar cosas distintas. Este método supone que todas las partes tienen el mismo valor."
      ],
      "taught": {
        "paragraphs": [
          "Para repartir una cantidad en una razón, suma las partes para hallar el número total de partes, divide la cantidad entre ese total para obtener el valor de una parte y, luego, multiplica por el número de cada parte. Para 3 : 5, el total es 8 partes; repartir £80 da £10 por parte, resultando en £30 y £50. Comprueba que las partes sumen £80.",
          "Un modelo de barras muestra el mismo razonamiento con cajas iguales, dibujando el total de cajas y sombreando las correspondientes a cada parte. Convierte las unidades antes de comparar o repartir: 1.5 m : 50 cm se convierte en 150 cm : 50 cm, dando 150 : 50 = 3 : 1. Dejar metros frente a centímetros compara unidades diferentes. El método asume que cada parte tiene el mismo valor unitario."
        ],
        "keyTerms": [
          "repartir",
          "modelo de barras",
          "unidad"
        ],
        "question": "Reparte £80 en la razón 3 : 5. ¿Cuáles son las partes?",
        "choices": [
          {
            "text": "£30 y £50",
            "correct": true,
            "why": "Hay 3 + 5 = 8 partes, por lo que una parte es £80 ÷ 8 = £10. Las partes son 3 × £10 = £30 y 5 × £10 = £50."
          },
          {
            "text": "£50 y £30",
            "correct": false,
            "why": "Esto invierte las partes. Las 3 partes van primero: £30, luego las 5 partes: £50."
          },
          {
            "text": "£3 y £5",
            "correct": false,
            "why": "Estos son los recuentos de partes, no los valores monetarios. Una parte es £10, lo que da £30 y £50."
          },
          {
            "text": "£15 y £25",
            "correct": false,
            "why": "Estos usan un valor de parte de £5. Las ocho partes reparten £80, por lo que una parte es £10."
          }
        ],
        "why": "Hay 8 partes en total, así que una parte es £80 ÷ 8 = £10, lo que da 3 partes = £30 y 5 partes = £50.",
        "rule": "Para repartir una cantidad, suma las partes, divide la cantidad entre el número total de partes y multiplica por cada parte.",
        "formula": {
          "notation": "£80 en 3 : 5\npartes = 3 + 5 = 8\nuna parte = £80 ÷ 8 = £10\npartes = 3 × £10 = £30 y 5 × £10 = £50\ncomprobar: £30 + £50 = £80\n1.5 m : 50 cm = 150 : 50 = 3 : 1",
          "meaning": "La cantidad se reparte equitativamente entre el número total de partes. Cada parte se construye a partir de su cantidad.",
          "example": "Un modelo de barras con ocho cajas iguales muestra tres cajas para £30 y cinco cajas para £50. Cada caja vale £10."
        },
        "quickGo": {
          "prompt": "Reparte 45 en la razón 4 : 5.",
          "choices": [
            {
              "text": "20 y 25",
              "correct": true,
              "why": "Hay 4 + 5 = 9 partes, por lo que una parte es 45 ÷ 9 = 5. Las partes son 4 × 5 = 20 y 5 × 5 = 25."
            },
            {
              "text": "25 y 20",
              "correct": false,
              "why": "Esto invierte las partes. Las 4 partes van primero: 20, luego las 5 partes: 25."
            },
            {
              "text": "4 y 5",
              "correct": false,
              "why": "Estos son los recuentos de partes, no las cantidades resultantes. Una parte vale 5, lo que da 20 y 25."
            },
            {
              "text": "22 y 23",
              "correct": false,
              "why": "Esto divide 45 casi por igual e ignora la razón 4 : 5. Una parte es 5, lo que da 20 y 25."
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
      "body": "La razón 3 : 2 compara tres partes con dos partes y muestra cinco partes iguales en total. Las porciones son 3/5 y 2/5 del total, no 3/2 o 2/3.",
      "notation": "3 : 2   →   3 partes por cada 2 partes   →   3 + 2 = 5 partes en total   →   3/5 y 2/5 del total",
      "caption": "La razón 3 : 2 tiene cinco partes en total. La primera porción es tres de esas cinco partes. La segunda porción son dos partes. Las fracciones del total son 3/5 y 2/5. No son 3/2 y 2/3."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "La barra se divide en cinco cuadros iguales: tres cuadros sombreados para el 3 y dos cuadros en blanco para el 2. El diagrama muestra la razón 3 : 2 como tres partes y dos partes de un total.",
      "notation": "3 : 2   →   [ ][ ][ ] | [ ][ ]   →   cinco partes iguales",
      "caption": "La barra tiene cinco cuadros porque 3 + 2 = 5. Tres cuadros sombreados son tres quintos de la barra. Los dos cuadros en blanco son dos quintos. Solo tres cuadros estaría mal, porque la segunda porción necesita dos.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "3 partes",
              "units": 3,
              "shade": true
            },
            {
              "label": "2 partes",
              "units": 2
            }
          ],
          "totalLabel": "5 partes iguales"
        },
        "caption": "Una barra dividida en cinco cuadros iguales: tres sombreados y dos en blanco. El total son cinco partes. La porción sombreada es 3/5. La porción en blanco es 2/5."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "El cálculo muestra 1.5 m : 50 cm cambiados a la misma unidad: 150 cm : 50 cm, luego 150 : 50, que se simplifica a 3 : 1.",
      "notation": "1.5 m : 50 cm   →   150 cm : 50 cm   →   150 : 50   →   3 : 1",
      "caption": "Un metro y medio son 150 centímetros. La comparación es 150 a 50. Eso se simplifica a 3 : 1. Escribir 1.5 : 50 compara metros con centímetros. Da una razón sin sentido."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Simplifica 18 : 24 y escribe cada porción como una fracción del total.",
      "steps": [
        {
          "move": "Encuentra un número que divida ambas partes. El seis divide a 18 y 24, así que divide ambos por 6.",
          "why": "Dividir cada parte por el mismo número mantiene la comparación igual. Las partes se agrupan en conjuntos más grandes. La mezcla no cambia."
        },
        {
          "move": "La razón simplificada es 3 : 4. Suma las partes para encontrar el total: 3 + 4 = 7.",
          "why": "El total es la suma de las partes. La razón simplificada tiene siete partes iguales en total. Combinar las dos porciones forma un todo."
        },
        {
          "move": "La primera porción es 3 de las 7 partes. La segunda es 4 de las 7. Las fracciones son 3/7 y 4/7. Verifica que 3/7 + 4/7 = 1.",
          "why": "Una fracción del total utiliza el total como denominador. Las dos porciones deben sumar uno. Juntas forman el total. Por lo tanto, 3 : 4 significa 3/7 y 4/7, no 3/4 y 4/3."
        }
      ],
      "answer": "3 : 4; las porciones son 3/7 y 4/7 del total"
    },
    {
      "id": "w2",
      "prompt": "Reparte £84 en la razón 5 : 2.",
      "steps": [
        {
          "move": "Suma las partes: 5 + 2 = 7 partes iguales en total.",
          "why": "La razón indica cuántas partes recibe cada porción. No dice cuánto vale una parte. Sumar las partes da el número de cuadros iguales."
        },
        {
          "move": "Divide £84 por 7 para encontrar el valor de una parte. 84 ÷ 7 = £12.",
          "why": "Siete partes iguales forman £84. Así que una parte es £84 dividido por siete. Cada porción se construye a partir de este valor unitario."
        },
        {
          "move": "Multiplica cada parte de la razón por £12. 5 × 12 = £60 y 2 × 12 = £24. Verifica que £60 + £24 = £84.",
          "why": "La primera porción recibe cinco de las siete partes. La segunda recibe dos. Así que las porciones son cinco y dos veces el valor unitario. La verificación muestra que las porciones reconstruyen £84 sin perder nada."
        }
      ],
      "answer": "£60 y £24"
    },
    {
      "id": "w3",
      "prompt": "Escribe la razón 1.5 m : 50 cm en su forma más simple.",
      "steps": [
        {
          "move": "Convierte ambas cantidades a la misma unidad. 1.5 m son 150 cm, por lo que la razón se convierte en 150 cm : 50 cm.",
          "why": "Una razón compara cantidades del mismo tipo. Metros y centímetros son unidades de distinto tamaño. Convertir primero pone ambos números en una unidad. Eso es lo que requiere la comparación."
        },
        {
          "move": "Elimina la unidad común. Divide ambas partes por 50. 150 ÷ 50 = 3 y 50 ÷ 50 = 1.",
          "why": "Ambas cantidades están ahora en centímetros. La unidad común puede omitirse de la razón. Dividir ambos números por el mismo factor simplifica la comparación."
        },
        {
          "move": "La forma más simple es 3 : 1. La primera longitud es tres veces la segunda.",
          "why": "La razón simplificada dice que 150 cm es tres veces 50 cm. El 3 y el 1 son la comparación. No son las medidas originales. Verifica: 3 × 50 = 150."
        }
      ],
      "answer": "3 : 1"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Una razón de 3 : 2 significa que la primera porción es 3/2 del total.",
      "whyItFails": "La fracción 3/2 compara la primera parte con la segunda parte. No compara una parte con el total. El total contiene ambas porciones, por lo que tiene 3 + 2 = 5 partes. La primera porción es 3/5. La segunda es 2/5. Una porción de 3/2 sería más que un total. El segundo ingrediente no tendría lugar.",
      "correction": "Suma las partes primero para encontrar el total. Luego coloca cada parte sobre ese total. Para 3 : 2 las porciones son 3/5 y 2/5. Esas dos fracciones suman 1.",
      "contrast": {
        "wrong": "3 : 2 significa que 3/2 de la mezcla es el primer ingrediente",
        "right": "3 : 2 divide la mezcla en cinco partes. La primera es 3/5 y la segunda es 2/5"
      }
    },
    {
      "id": "m2",
      "belief": "Sumar la misma cantidad a ambas partes mantiene una razón equivalente.",
      "whyItFails": "Sumar cambia el tamaño de las partes. No las escala juntas. De 3 : 2, sumar uno da 4 : 3. Cuatro contra tres es una comparación diferente a tres contra dos. La primera porción crece de tres quintos a cuatro séptimos. Solo multiplicar o dividir cada parte mantiene la comparación.",
      "correction": "Escala mediante multiplicación o división, no mediante suma. Multiplica ambas partes por el mismo factor para un lote más grande. Divide ambas por un factor común para simplificar. Sumar un número cambia la razón.",
      "contrast": {
        "wrong": "Sumar 1 a ambas partes mantiene la mezcla igual. 3 : 2 se convierte en 4 : 3",
        "right": "Multiplicar ambas partes por 2 da 6 : 4, que sigue siendo tres a dos"
      }
    },
    {
      "id": "m3",
      "belief": "Una razón puede simplificarse sin convertir primero a unidades diferentes.",
      "whyItFails": "Una razón solo compara cantidades en la misma unidad. La razón 1.5 m : 50 cm no es 1.5 : 50. El primer número cuenta metros. El segundo cuenta centímetros. Dividirlos compara un metro con un centímetro. La respuesta sale cien veces más pequeña.",
      "correction": "Convierte ambas cantidades a una unidad común antes de simplificar. 1.5 m se convierte en 150 cm. Así que la razón es 150 : 50, que se simplifica a 3 : 1.",
      "contrast": {
        "wrong": "1.5 m : 50 cm se simplifica a 1.5 : 50",
        "right": "1.5 m : 50 cm es 150 cm : 50 cm. Eso se simplifica a 3 : 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Simplifica la razón 24 : 36.",
      "hint": "Encuentra el número más grande que divide a ambas partes. Ambos son múltiplos de doce. Divide cada parte por doce.",
      "answer": "2 : 3. Ambas partes se dividen por 12. 24 ÷ 12 = 2 y 36 ÷ 12 = 3",
      "feedback": {
        "correct": "Ambas partes fueron divididas por el mismo factor. La comparación no ha cambiado. La razón está en su forma más simple.",
        "incorrect": "El factor común más grande es 12. 24 dividido por 12 es 2 y 36 dividido por 12 es 3. Así que la forma más simple es 2 : 3. Dividir solo una parte cambiaría la comparación."
      }
    },
    {
      "id": "p2",
      "prompt": "Reparte 45 en la razón 4 : 5.",
      "hint": "Suma las partes primero. Cuatro partes más cinco partes hacen nueve partes iguales. Una parte es 45 dividido por nueve.",
      "answer": "20 y 25. 4 + 5 = 9, así que una parte es 45 ÷ 9 = 5. Luego 4 × 5 = 20 y 5 × 5 = 25",
      "feedback": {
        "correct": "Las partes se sumaron para encontrar el total. Se valoró una parte. Ambas porciones fueron verificadas contra 45.",
        "incorrect": "Hay nueve partes iguales, así que una parte es 5. Las porciones son cuatro partes y cinco partes: 20 y 25. Dividir 45 por cuatro o cinco usaría una porción como el total."
      }
    },
    {
      "id": "p3",
      "prompt": "Se mezclan harina y azúcar en la razón 5 : 2. La receta utiliza 300 g de harina. ¿Cuánta azúcar se necesita? ¿Cuál es la masa total?",
      "hint": "Cinco partes de harina son 300 g. Encuentra primero la masa de una parte. Luego usa dos partes para el azúcar.",
      "answer": "120 g de azúcar, y 420 g en total. Una parte es 300 ÷ 5 = 60 g. Así que el azúcar es 2 × 60 = 120 g. El total es 300 + 120 = 420 g.",
      "feedback": {
        "correct": "Valoraste una parte a partir de la harina. La usaste para el azúcar y el total. La razón se aplicó de la misma manera cada vez.",
        "incorrect": "Cinco partes de harina son 300 g, así que una parte es 60 g. El azúcar son dos partes, 120 g. El total es 300 + 120 = 420 g. Dividir 300 por 2 invertiría la razón."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Simplifica la razón 45 : 60.",
      "modelAnswer": "3 : 4",
      "marking": [
        "Divide ambas partes por el mismo factor común, en este caso 15.",
        "Da la razón en su forma más simple como 3 : 4."
      ],
      "check": {
        "accepted": [
          "3 : 4",
          "3:4",
          "3 to 4",
          "3 a 4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un estudiante dice que 3 : 2 significa que la primera parte es 3/2 del total. Explica qué es incorrecto. Escribe las dos partes como fracciones del total.",
      "modelAnswer": "La razón 3 : 2 compara la primera parte con la segunda parte, no con el total. El total contiene ambas partes, por lo que tiene 3 + 2 = 5 partes iguales. Por tanto, la primera parte es 3/5 del total y la segunda es 2/5. La fracción 3/2 compara la primera parte con la segunda, y es mayor que un entero porque la primera parte es más grande que la segunda; no puede ser una parte del total cuando la segunda también debe caber en él. La comprobación es que 3/5 + 2/5 = 1, así que las dos partes suman la mezcla completa.",
      "marking": [
        "Identifica que la razón compara parte con parte, mientras que una fracción del total compara una parte con el total.",
        "Suma las partes para obtener un total de cinco partes.",
        "Da 3/5 y 2/5 y comprueba que suman uno."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Reparte 72 en la razón 5 : 4.",
      "modelAnswer": "40 y 32",
      "marking": [
        "Suma las partes para obtener nueve partes iguales y divide 72 entre 9.",
        "Multiplica 5 y 4 por el valor de una parte, 8."
      ],
      "check": {
        "accepted": [
          "40 and 32",
          "40:32",
          "40,32",
          "40 and 32 pounds",
          "40 y 32",
          "40 y 32 libras"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Simplifica la razón 1.5 m : 50 cm. Explica por qué se deben convertir las unidades antes de simplificar la razón.",
      "modelAnswer": "1.5 m son 150 cm, por lo que la razón es 150 cm : 50 cm. Las unidades son ahora iguales, así que ambas partes se pueden dividir por 50 para dar 3 : 1. Sin convertir, 1.5 : 50 compararía metros con centímetros, y los dos números contarían unidades de tamaño diferente; la razón no describiría la misma comparación.",
      "marking": [
        "Convierte 1.5 m a 150 cm.",
        "Simplifica 150 : 50 a 3 : 1.",
        "Explica que una razón compara conteos de la misma unidad, por lo que las unidades deben coincidir primero."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Una mezcla de pintura usa azul y blanco en la razón 2 : 5. Un decorador tiene 1.2 litros de azul y 4 litros de blanco. Si se usa todo el azul, ¿cuánta pintura blanca se necesita y cuánta sobra? Si en su lugar se usa todo el blanco, ¿cuánta pintura azul se necesita? ¿Qué color limita la mezcla?",
      "modelAnswer": "Por cada 2 litros de azul la mezcla necesita 5 litros de blanco, así que 1.2 litros de azul necesitan 1.2 × 5/2 = 3 litros de blanco. Eso deja 4 − 3 = 1 litro de blanco. Usar todos los 4 litros de blanco necesitaría 4 × 2/5 = 1.6 litros de azul, lo cual es 0.4 litros más de lo que tiene el decorador. Por tanto, el azul es el color limitante: el stock de blanco es más que suficiente para todo el azul, pero el azul no es suficiente para todo el blanco.",
      "marking": [
        "Escala la razón de 2 partes de azul a 1.2 litros, no sumando la misma cantidad a ambos lados.",
        "Encuentra que se necesitan 3 litros de blanco y sobra 1 litro.",
        "Encuentra que se necesitan 1.6 litros de azul para todo el blanco e identifica el azul como limitante."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Una mezcla de hormigón usa cemento y arena en razón 1 : 4 por masa. Un constructor tiene 150 kg de cemento y 750 kg de arena. Si el constructor usa todos los 150 kg de cemento, ¿cuánta arena se necesita, cuánta sobra, y qué se necesitaría para usar todos los 750 kg de arena en su lugar?",
      "whyItTransfers": "El alumno debe elegir el total de un stock real en lugar de repartir un total ya dado. La razón no cambia, pero la pregunta pide qué ingrediente limita la mezcla, por lo que la aritmética debe estar ligada a una decisión. Esa es una tarea diferente a dividir una cantidad dada, aunque utilice las mismas partes.",
      "answer": "Con 150 kg de cemento, la razón 1 : 4 requiere 4 × 150 = 600 kg de arena, por lo que sobran 750 − 600 = 150 kg de arena. Para usar todos los 750 kg de arena con la misma razón, el cemento necesario es 750 ÷ 4 = 187.5 kg, lo cual es 37.5 kg más de lo que tiene el constructor. Por tanto, el cemento es el ingrediente limitante; usar toda la arena requeriría más cemento, no una razón diferente.",
      "marking": [
        "Usa la razón para calcular 600 kg de arena para 150 kg de cemento.",
        "Resta para encontrar que sobran 150 kg de arena.",
        "Divide 750 entre 4 para encontrar 187.5 kg de cemento y declara que al constructor le faltan 37.5 kg.",
        "Explica que la razón se mantiene 1 : 4; solo las cantidades disponibles deciden qué ingrediente limita la mezcla."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Simplifica 16 : 24.",
      "answer": "2 : 3, porque ambas partes se dividen por 8. La comparación no cambia; las partes simplemente se han agrupado en unidades más grandes.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Reparte 35 en la razón 2 : 5.",
      "answer": "10 y 25. Hay siete partes, una parte es 5, y las partes son 2 × 5 y 5 × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Una razón es 4 : 5 y el total es 63. ¿Cuáles son las dos partes?",
      "answer": "28 y 35. Hay nueve partes, 63 ÷ 9 = 7, y 4 × 7 = 28 mientras que 5 × 7 = 35.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes explicar una razón como comparación de partes y encontrar el total?",
    "¿Puedes escribir cada parte como una fracción del total?",
    "¿Puedes simplificar una razón y crear una razón equivalente mediante escalado?",
    "¿Puedes repartir una cantidad en una razón dada y comprobar las partes?",
    "¿Puedes convertir unidades antes de simplificar una razón como 1.5 m : 50 cm?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada razón se lee como palabras — tres a dos — y el modelo de barras se describe como tres cuadros sombreados de cinco cuadros iguales, por lo que los dos puntos nunca son la única señal."
    },
    {
      "need": "dyslexia",
      "alternative": "Las partes se enumeran en líneas separadas antes de que aparezca la notación de razón, y cada ejemplo de reparto repite los mismos tres pasos: sumar las partes, valorar una parte, multiplicar cada parte."
    },
    {
      "need": "motor",
      "alternative": "Todas las respuestas se escriben como números o frases cortas; no se requiere arrastrar ni colorear para demostrar el método de razones."
    },
    {
      "need": "colour-vision",
      "alternative": "El modelo de barras etiqueta cada grupo con su recuento de parte y su proporción, por lo que los dos grupos no dependen de una diferencia de color."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para OpenMind.",
      "reproduction": "none",
      "note": "Todas las explicaciones, ejemplos, prácticas, evaluaciones y el ejercicio de transferencia de la mezcla de hormigón son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado contra el contenido sujeto de matemáticas GCSE publicado para razón, proporción y tasas de cambio.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipo curricular de OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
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

export const SPANISH_TITLE = "Razón";
