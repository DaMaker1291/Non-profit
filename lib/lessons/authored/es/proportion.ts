import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (es). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SPANISH_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "proportion",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemáticas del GCSE, razón, proporción y tasas de cambio: proporcionalidad directa e inversa, la constante de proporcionalidad y las gráficas de relaciones proporcionales",
    "level": "De la etapa clave 3 a GCSE Foundation y Higher",
    "note": "Alcance citado conforme al contenido publicado de la materia. La lección deduce las relaciones directas e inversas a partir de sus invariantes, utiliza una tabla y una gráfica y no considera que toda línea recta sea proporcional. No se reproduce texto alguno de especificaciones ni de libros de texto."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Decide si dos cantidades son directamente proporcionales comprobando si su cociente es constante y halla la constante de proporcionalidad.",
      "evidence": "Dada una tabla en la que cada valor de y dividido entre x es 3.5, el alumno identifica la proporcionalidad directa, escribe y = 3.5x y explica por qué una tabla cuyas diferencias son constantes pero cuyos cocientes no lo son no es proporcional."
    },
    {
      "statement": "Utiliza una proporcionalidad directa para escalar una cantidad, incluso una que no aparece en la tabla, y comprueba el resultado con la razón unitaria.",
      "evidence": "El alumno comprueba que 5 kg cuestan £12.50, calcula la razón unitaria de £2.50 por kg y la usa para hallar que 8 kg cuestan £20, en lugar de limitarse a sumar £12.50 y £7.50 sin justificación."
    },
    {
      "statement": "Reconoce la proporcionalidad inversa a partir de un producto constante, utiliza y = k/x y la distingue de una relación que simplemente disminuye.",
      "evidence": "El alumno muestra que seis trabajadores tardan ocho días y cuatro trabajadores tardan doce porque ambos cálculos dan 48 días de trabajo, y rechaza y = 10 − x como proporcionalidad inversa porque su producto no es constante."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "ratio"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Una receta utiliza 2 partes de harina por 3 partes de leche. ¿Qué fracción de la mezcla es harina?",
        "answer": "2/5. El total tiene 2 + 3 = 5 partes, así que la harina constituye dos de esas cinco partes; 2/3 compararía la harina con la leche, no con el total.",
        "targets": [
          "ratio"
        ]
      },
      {
        "id": "d2",
        "question": "Simplifica la razón 18 : 24.",
        "answer": "3 : 4, tras dividir ambos términos entre 6. La comparación no cambia porque ambas cantidades se dividieron entre el mismo número.",
        "targets": [
          "ratio"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Una tienda vende patatas a £2.50 el kilogramo. Otra cobra £5 de envío más £2 por kilogramo. Ambos precios suben con el peso, pero solo uno es proporcional. ¿Cuál es y cómo puedes saberlo?",
    "why": "La proporción es la matemática de las tasas fijas. En la proporcionalidad directa, el cociente permanece constante; en la proporcionalidad inversa, el producto permanece constante. Comprueba qué magnitud se mantiene constante antes de escribir cualquier ecuación."
  },
  "explanation": [
    {
      "heading": "La proporción directa tiene un cociente constante",
      "paragraphs": [
        "Dos cantidades están en proporción directa cuando cada una es un múltiplo fijo de la otra. Escrito como ecuación, y = kx, donde k es la constante de proporcionalidad. Divide y entre x para cualquier par correspondiente y obtienes k. Este cociente es la prueba y la respuesta en un solo paso. Un puesto de mercado cobra 2,50 £ por cada kilogramo de manzanas. Cada peso da el mismo cociente, 2,50. Multiplica el peso por dos y el precio también se duplica. Cuanto mayor es la tasa, más pronunciada se vuelve la línea. Los puntos se encuentran en una línea recta que pasa por (0, 0).",
        "Una línea recta por sí sola no prueba la proporción directa. Un taxi cobra 3 £ de bajada de bandera más 2 £ por cada kilómetro. Su coste es 2d + 3, que es lineal pero no proporcional. Para d = 4 el cociente es 2,75. Para d = 9 el cociente es 2,33. La tarifa inicial se paga una vez, por lo que nunca aumenta con la distancia. Por eso la línea debe pasar por el origen. La comprobación del cociente detecta un cargo fijo oculto al instante."
      ],
      "taught": {
        "paragraphs": [
          "Dos cantidades están en proporción directa cuando cada una es un múltiplo fijo de la otra, escrito como y = kx, donde k es la constante de proporcionalidad. Divide y entre x para cualquier par correspondiente para obtener k. A 2,50 £ el kilogramo, cada peso da el cociente 2,50; duplicar el peso duplica el coste. Los puntos se sitúan en una recta que pasa por el origen.",
          "Una línea recta por sí sola no demuestra la proporción directa. Un taxi cobra 3 £ de inicio más 2 £ por kilómetro, de modo que C = 2d + 3; para d = 4 el cociente es 11/4 = 2,75, y para d = 9 es 21/9 ≈ 2,33. La tarifa fija de inicio no aumenta con la distancia, por lo que el cociente cambia y la recta no pasa por el origen."
        ],
        "keyTerms": [
          "proporción directa",
          "constante de proporcionalidad",
          "origen"
        ],
        "question": "La tabla muestra masa 2 kg → 5 £, 4 kg → 10 £ y 6 kg → 15 £. ¿Es el coste directamente proporcional a la masa?",
        "choices": [
          {
            "text": "Sí, porque cada par da 2,5 al dividir el coste entre la masa.",
            "correct": true,
            "why": "5 ÷ 2 = 2,5, 10 ÷ 4 = 2,5 y 15 ÷ 6 = 2,5. El cociente es constante, por lo que el coste es directamente proporcional."
          },
          {
            "text": "No, porque el coste aumenta con la masa.",
            "correct": false,
            "why": "La proporción directa aumenta a medida que aumenta la otra cantidad. La prueba es un cociente constante, y aquí es 2,5."
          },
          {
            "text": "Sí, porque cualquier línea recta es proporcional.",
            "correct": false,
            "why": "Una línea recta con un cargo fijo no es proporcional. La recta debe pasar por el origen, y el cociente constante da 2,5 aquí."
          },
          {
            "text": "No, porque 2, 4 y 6 no están en proporción.",
            "correct": false,
            "why": "Las masas están en la razón 1 : 2 : 3, y los costes están en la misma razón. El cociente es 2,5 en todo momento."
          }
        ],
        "why": "Divide cada coste entre su masa: 5/2 = 10/4 = 15/6 = 2,5, por lo que el cociente es constante y la relación es de proporción directa.",
        "rule": "Dos cantidades son directamente proporcionales cuando su cociente es constante, de modo que y = kx y la gráfica pasa por el origen.",
        "formula": {
          "notation": "y = kx, k = y ÷ x\n2 kg → 5 £: k = 5 ÷ 2 = 2,5\n4 kg → 10 £: k = 10 ÷ 4 = 2,5\n6 kg → 15 £: k = 15 ÷ 6 = 2,5\ntaxi: 11 £ ÷ 4 = 2,75, 21 £ ÷ 9 ≈ 2,33   (no es constante)",
          "meaning": "Un cociente constante es la prueba de la proporción directa. Un recargo fijo añadido a una tarifa cambia el cociente, por lo que la relación es lineal pero no proporcional.",
          "example": "A 2,50 £ el kilogramo, 5 kg cuestan 12,50 £ y 8 kg cuestan 20 £. Ambos cocientes son 2,50, y la gráfica es una línea recta que pasa por (0, 0)."
        },
        "quickGo": {
          "prompt": "Cinco kilogramos de manzanas cuestan 16 £ y ocho kilogramos cuestan 25,60 £. ¿Muestra esto proporción directa y cuál es k?",
          "choices": [
            {
              "text": "Sí, k = 3,20 £ por kg.",
              "correct": true,
              "why": "16 ÷ 5 = 3,20 y 25,60 ÷ 8 = 3,20. El cociente es constante, por lo que el coste es directamente proporcional a la masa con k = 3,20."
            },
            {
              "text": "No, porque el precio total cambia con el peso.",
              "correct": false,
              "why": "La proporción directa permite que el total cambie. La prueba es si el cociente se mantiene constante, y ambos se dividen a 3,20."
            },
            {
              "text": "Sí, k = 16 £ por kg.",
              "correct": false,
              "why": "16 £ es el coste total para 5 kg. La constante es el coste de 1 kg: 16 ÷ 5 = 3,20 £."
            },
            {
              "text": "No, porque el cociente cambia.",
              "correct": false,
              "why": "16 ÷ 5 = 3,20 y 25,60 ÷ 8 = 3,20, por lo que el cociente es el mismo."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Encuentra la constante y luego utilízala",
      "paragraphs": [
        "La constante es el valor correspondiente a una unidad. Supón que 3 bolígrafos cuestan 1.20 £. Divide 1.20 entre 3 para obtener 0.40 £ por bolígrafo. Por tanto, k = 0.4 y la ecuación de coste es C = 0.4n. Ahora, calcular el precio de cualquier número de bolígrafos es rápido. Siete bolígrafos cuestan 7 × 0.40 = 2.80 £. Doce bolígrafos cuestan 12 × 0.40 = 4.80 £. Una receta funciona de la misma manera. Cuatrocientos gramos de harina sirven para cinco personas. Ochenta gramos por persona sirven entonces para siete personas con 560 gramos. Este método funciona cuando la nueva cantidad no es un simple doble. Duplicar y dividir a la mitad fallan con números como el siete.",
        "Una tabla de valores muestra la misma idea en columnas. Calcula el cociente de cada fila junto a los números. Cuando todos los cocientes coinciden, los pares están en proporción directa. Ese valor compartido es k. Mantén la unidad con la constante para que el significado quede claro. Un total que sigue aumentando no resuelve la cuestión. La tarifa del taxi aumentó, pero sus cocientes no coincidieron. Una tasa como millas por hora también es un cociente constante. Te indica la velocidad para cada hora de un trayecto constante."
      ],
      "taught": {
        "paragraphs": [
          "La constante es el valor para una unidad. Si 3 bolígrafos cuestan 1,20 £, divide 1,20 entre 3 para obtener 0,40 £ por bolígrafo, de modo que k = 0,4 y C = 0,4n. Entonces, 7 bolígrafos cuestan 7 × 0,40 = 2,80 £ y 12 bolígrafos cuestan 12 × 0,40 = 4,80 £. Una receta funciona de la misma manera: 400 g de harina para cinco personas son 80 g por persona, por lo que siete personas necesitan 560 g.",
          "En una tabla, divide cada valor de salida entre su valor de entrada correspondiente y anota el cociente al lado de la fila. Cuando todos los cocientes coinciden, los pares son directamente proporcionales y ese valor compartido es la constante. Mantén la unidad con la constante y comprueba el nuevo par dividiendo de nuevo. Una tasa unitaria constante, como millas por hora, también es un cociente constante."
        ],
        "keyTerms": [
          "constante",
          "tasa unitaria",
          "cociente"
        ],
        "question": "Tres bolígrafos cuestan 1,20 £. ¿Cuánto cuestan siete bolígrafos a la misma tarifa?",
        "choices": [
          {
            "text": "£2.80",
            "correct": true,
            "why": "Un bolígrafo cuesta 1,20 £ ÷ 3 = 0,40 £, por lo que siete bolígrafos cuestan 7 × 0,40 £ = 2,80 £."
          },
          {
            "text": "£1.20",
            "correct": false,
            "why": "Este es el precio de tres bolígrafos, no de siete. Un bolígrafo cuesta 0,40 £, por lo que siete cuestan 2,80 £."
          },
          {
            "text": "£8.40",
            "correct": false,
            "why": "Esto multiplica 1,20 £ por 7, tratando 1,20 £ como el coste de un bolígrafo. El precio unitario es 0,40 £."
          },
          {
            "text": "£1.60",
            "correct": false,
            "why": "1,60 £ es el coste de cuatro bolígrafos a 0,40 £ cada uno. Siete bolígrafos cuestan 2,80 £."
          }
        ],
        "why": "Halla el precio de un bolígrafo: 1,20 £ ÷ 3 = 0,40 £. Luego multiplícalo por 7 para obtener 2,80 £.",
        "rule": "Halla la constante dividiendo una cantidad entre su cantidad correspondiente y, a continuación, multiplica la nueva cantidad por dicha constante.",
        "formula": {
          "notation": "3 bolígrafos cuestan 1,20 £\nun bolígrafo = 1,20 £ ÷ 3 = 0,40 £\nC = 0,4n\n7 bolígrafos: 7 × 0,40 = 2,80 £\n12 bolígrafos: 12 × 0,40 = 4,80 £",
          "meaning": "Dividir entre la cantidad proporciona el valor para una unidad, que es la constante. Multiplicar por una cantidad nueva aplica la misma tasa.",
          "example": "Si 400 g de harina sirven para 5 personas, una persona necesita 80 g. Siete personas necesitan 7 × 80 = 560 g, lo cual funciona incluso cuando el nuevo número no es un doble simple."
        },
        "quickGo": {
          "prompt": "Cuatro bolígrafos cuestan 6 £. A la misma tarifa, ¿cuánto cuestan diez bolígrafos?",
          "choices": [
            {
              "text": "£15",
              "correct": true,
              "why": "Un bolígrafo cuesta 6 £ ÷ 4 = 1,50 £, por lo que diez bolígrafos cuestan 10 × 1,50 £ = 15 £."
            },
            {
              "text": "£12",
              "correct": false,
              "why": "12 £ es el coste de ocho bolígrafos a 1,50 £ cada uno. Diez bolígrafos cuestan 15 £."
            },
            {
              "text": "£10",
              "correct": false,
              "why": "Esto asume 1 £ por bolígrafo. La tasa unitaria es 6 £ ÷ 4 = 1,50 £, lo que da 15 £ por diez bolígrafos."
            },
            {
              "text": "£24",
              "correct": false,
              "why": "Esto multiplica 6 £ por 4 en lugar de escalar a diez bolígrafos. Diez bolígrafos cuestan 15 £."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "La proporción inversa tiene un producto constante",
      "paragraphs": [
        "Dos cantidades son inversamente proporcionales cuando su producto permanece constante. Por lo tanto, xy = k, lo que se reorganiza como y = k/x. Cuatro trabajadores tardan 6 días en terminar un trabajo. El trabajo total es 4 × 6 = 24 días-trabajador. Con 3 trabajadores, divide 24 entre 3 para obtener 8 días. Si duplicas los trabajadores, el tiempo se reduce a la mitad, porque el trabajo total es fijo. Aquí k = 24 y la ecuación es d = 24/w. Una tirada de impresión también es inversa. Seis máquinas necesitan 10 minutos, por lo que doce máquinas necesitan 5 minutos.",
        "Una gráfica que desciende no demuestra una proporción inversa. Una bañera contiene 100 litros y se vacía a razón de 2 litros por minuto. El agua restante es 100 − 2t litros. En t = 5, el producto es 5 × 90 = 450. En t = 10, el producto es 10 × 80 = 800. Los productos difieren, por lo que el par no es inversamente proporcional. Dibuja los ejes desde cero al representar el par. La prueba del producto distingue un total fijo repartido de una cantidad decreciente. Cualquier regla de este tipo asume que la tasa permanece constante en todo el intervalo. Comprueba esa suposición antes de confiar en la fórmula."
      ],
      "taught": {
        "paragraphs": [
          "Dos cantidades son inversamente proporcionales cuando su producto permanece constante, por lo que xy = k y y = k/x. Cuatro trabajadores que tardan 6 días emplean 4 × 6 = 24 trabajador-días; tres trabajadores tardan 24 ÷ 3 = 8 días. Duplicar el número de trabajadores reduce el tiempo a la mitad cuando el trabajo total es fijo. Seis máquinas que tardan 10 minutos emplean 60 máquina-minutos, por lo que doce máquinas tardan 5 minutos.",
          "Una gráfica que desciende no demuestra una proporción inversa. Una bañera contiene 100 litros y se vacía a razón de 2 litros por minuto, quedando 100 − 2t litros. En t = 5 el producto es 5 × 90 = 450, y en t = 10 es 10 × 80 = 800; los productos difieren, por lo que no es una proporción inversa. Multiplica la pareja para comprobar el producto constante y verifica que la tasa se mantenga constante en todo el intervalo."
        ],
        "keyTerms": [
          "proporción inversa",
          "producto constante",
          "trabajador-días"
        ],
        "question": "Cuatro trabajadores tardan 6 días en terminar un trabajo. ¿Cuánto tiempo tardan tres trabajadores al mismo ritmo?",
        "choices": [
          {
            "text": "8 días",
            "correct": true,
            "why": "El trabajo fijo es 4 × 6 = 24 trabajador-días. Tres trabajadores tardan 24 ÷ 3 = 8 días."
          },
          {
            "text": "4.5 días",
            "correct": false,
            "why": "Esto reduce los 6 días multiplicando por 3/4 como si fuera una proporción directa. Menos trabajadores tardan más, por lo que la respuesta es 8 días."
          },
          {
            "text": "7 días",
            "correct": false,
            "why": "Esto añade un día por un trabajador menos. El trabajo fijo es de 24 trabajador-días, por lo que tres trabajadores necesitan 8 días."
          },
          {
            "text": "24 días",
            "correct": false,
            "why": "24 es el total de trabajador-días, no el número de días para tres trabajadores. Divide entre 3 para obtener 8 días."
          }
        ],
        "why": "El trabajo es de 4 × 6 = 24 trabajador-días, por lo que tres trabajadores necesitan 24 ÷ 3 = 8 días.",
        "rule": "Dos magnitudes son inversamente proporcionales cuando su producto es constante, de modo que y = k/x y al aumentar una disminuye la otra cuando el total permanece fijo.",
        "formula": {
          "notation": "xy = k, y = k/x\n4 trabajadores × 6 días = 24 trabajador-días\n3 trabajadores: 24 ÷ 3 = 8 días\ncomprobación: 3 × 8 = 24\n8 máquinas × 3 horas = 24 máquina-horas\n6 máquinas: 24 ÷ 6 = 4 horas",
          "meaning": "El trabajo total es el producto constante. Al dividirlo entre el nuevo número de trabajadores o máquinas se obtiene el nuevo tiempo.",
          "example": "Una bañera que se vacía a un ritmo constante tiene un volumen decreciente, pero el producto tiempo × volumen cambia: 5 × 90 = 450 y 10 × 80 = 800. Disminuir por sí solo no es una proporción inversa."
        },
        "quickGo": {
          "prompt": "Cinco máquinas tardan 12 horas en terminar un trabajo. ¿Cuánto tiempo tardan seis máquinas al mismo ritmo?",
          "choices": [
            {
              "text": "10 horas",
              "correct": true,
              "why": "El trabajo fijo es 5 × 12 = 60 máquina-horas. Seis máquinas tardan 60 ÷ 6 = 10 horas."
            },
            {
              "text": "14.4 horas",
              "correct": false,
              "why": "Esto utiliza una proporción directa, 12 × 6/5 = 14.4. Más máquinas terminan antes, por lo que el producto 60 es fijo y el tiempo es de 10 horas."
            },
            {
              "text": "13 horas",
              "correct": false,
              "why": "Más máquinas reducen el tiempo, no lo aumentan. 60 máquina-horas ÷ 6 = 10 horas."
            },
            {
              "text": "2 horas",
              "correct": false,
              "why": "Esto divide 12 entre 6 directamente en lugar de usar las 60 máquina-horas fijas. 60 ÷ 6 = 10 horas."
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
      "body": "x, y y k son cantidades sin unidad; m es la masa en kg; C es el coste en £. Las fórmulas dicen y = kx y C = 2.50m: dividir y entre x da k = 2.50.",
      "notation": "y = kx   ·   k = y/x   ·   C = 2.50m   ·   5 kg → £12.50, por lo que k = 2.50",
      "caption": "El cociente es la prueba y la constante. Cinco kilogramos a £2.50 el kilogramo dan £12.50. Ocho kilogramos dan £20, porque cada kilogramo añade la misma cantidad."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x e y son las dos cantidades de la tabla, sin unidad. La tabla y la línea muestran y = 3.5x, porque al dividir y entre x siempre da 3.5.",
      "notation": "x: 2, 4, 6   ·   y: 7, 14, 21   ·   y/x = 3.5 en todo momento   ·   y = 3.5x",
      "caption": "El cociente es 3.5 para cada par. Esa es la evidencia de la proporcionalidad directa. La gráfica asciende de manera constante y pasa por el origen. Una línea con un cargo inicial fijo asciende pero no pasa por el origen.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "kilogramos",
          "yLabel": "coste (£)",
          "xMin": 0,
          "xMax": 7,
          "yMin": 0,
          "yMax": 24,
          "points": [
            {
              "x": 2,
              "y": 7
            },
            {
              "x": 4,
              "y": 14
            },
            {
              "x": 6,
              "y": 21
            }
          ],
          "line": {
            "gradient": 3.5,
            "intercept": 0
          }
        },
        "caption": "Los tres pares se encuentran en una sola línea recta que pasa por el origen. 2 kg cuestan £7, 4 kg cuestan £14 y 6 kg cuestan £21. Su pendiente es 3.5, el mismo cociente que da cada fila de la tabla. Pasar por el origen es lo que hace que sea proporcional."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x, y y k son las dos cantidades que cambian y su producto constante, todas sin unidad. Las ecuaciones dicen xy = k e y = k/x: aquí 6 × 8 = 48 trabajador-días.",
      "notation": "xy = k   ·   y = k/x   ·   6 trabajadores × 8 días = 48 trabajador-días   ·   4 trabajadores → 48 ÷ 4 = 12 días",
      "caption": "Seis trabajadores durante ocho días y cuatro trabajadores durante doce días dan 48 trabajador-días. El trabajo total es fijo, por lo que multiplicar las dos cantidades es el invariante. El producto no es el número de trabajadores por sí solo, ni el número de días por sí solo."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cinco kilogramos de patatas cuestan £12.50 a un precio fijo por kilogramo. Calcula el coste de ocho kilogramos.",
      "steps": [
        {
          "move": "Comprueba que el coste es directamente proporcional a la masa. Calcula el coste de un kilogramo: 12.50 ÷ 5 = £2.50.",
          "why": "Un precio fijo por kilogramo significa que el cociente es constante. Divide el coste entre la masa para obtenerlo. Dividir entre cinco da la tasa unitaria, que es la constante de proporcionalidad."
        },
        {
          "move": "Escribe la relación como C = 2.50m. C es el coste en libras y m es la masa en kilogramos.",
          "why": "La ecuación registra la constante una vez y permite reutilizarla. No es un método nuevo. Es la tasa unitaria escrita para cualquier masa."
        },
        {
          "move": "Sustituye m = 8: C = 2.50 × 8 = 20. Ocho kilogramos cuestan £20. Comprobación: 20 ÷ 8 = 2.50, la misma tasa unitaria.",
          "why": "La sustitución aplica la constante a la nueva masa. La comprobación muestra que el nuevo par tiene el mismo cociente que el primer par. La respuesta es £20, no £12.50 más una estimación."
        }
      ],
      "answer": "£20"
    },
    {
      "id": "w2",
      "prompt": "Seis trabajadores pueden completar un trabajo en ocho días. Suponiendo que trabajan al mismo ritmo, ¿cuánto tardarán cuatro trabajadores?",
      "steps": [
        {
          "move": "Calcula la cantidad fija de trabajo. Multiplica los trabajadores por los días: 6 × 8 = 48 trabajador-días.",
          "why": "El trabajo es la misma cantidad total. Por lo tanto, el producto de los trabajadores y los días es constante. Este es el invariante de la proporción inversa."
        },
        {
          "move": "Escribe 4 × d = 48. Cuatro trabajadores aún deben realizar los mismos 48 trabajador-días.",
          "why": "Hay menos trabajadores, pero cada uno trabaja al mismo ritmo. El trabajo total no cambia. El producto se mantiene en 48, por lo que los días deben aumentar."
        },
        {
          "move": "Divide ambos lados entre 4: d = 48 ÷ 4 = 12. Cuatro trabajadores tardan doce días. Comprobación: 4 × 12 = 48.",
          "why": "La división aísla el nuevo tiempo. La comprobación muestra que el producto coincide con el primer par. La respuesta es doce días, no ocho más dos."
        }
      ],
      "answer": "12 días"
    },
    {
      "id": "w3",
      "prompt": "La tabla muestra x = 2, 5, 8 e y = 7, 17.5, 28. Decide si y es directamente proporcional a x y escribe la relación.",
      "steps": [
        {
          "move": "Divide cada y entre su x. 7 ÷ 2 = 3.5. 17.5 ÷ 5 = 3.5. 28 ÷ 8 = 3.5.",
          "why": "La proporción directa requiere el mismo cociente para cada par. Un cociente diferente significa que la relación no es directa, incluso si los resultados aumentan."
        },
        {
          "move": "El cociente es siempre 3.5. Por lo tanto, la relación es directamente proporcional y k = 3.5.",
          "why": "Un cociente constante es lo que significa la proporción directa. La constante multiplica cada x para dar su y. No es la diferencia entre valores sucesivos de y."
        },
        {
          "move": "Escribe y = 3.5x. Comruébalo con el tercer par: 3.5 × 8 = 28, lo que coincide con la tabla.",
          "why": "La ecuación genera cada par. Introduce una de las entradas originales y obtén su salida correspondiente. Esa es la comprobación de que la constante se ha aplicado correctamente."
        }
      ],
      "answer": "Sí, y = 3.5x"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Toda relación en línea recta es una proporción directa.",
      "whyItFails": "Una proporción directa requiere un cociente constante y una gráfica que pase por el origen. La línea y = 3x + 2 es recta, কিন্তু su cociente cambia. En x = 1 el cociente es 5. En x = 2 es 4. El +2 es una cantidad fija que no escala con x. Por lo tanto, duplicar x no duplica y.",
      "correction": "Prueba el cociente, no la forma. Divide y entre x para al menos dos pares. Resultados diferentes significan que la relación es lineal pero no proporcional. La gráfica también debe pasar por el origen.",
      "contrast": {
        "wrong": "y = 3x + 2 es proporcional porque su gráfica es una línea recta",
        "right": "y = 3x es proporcional. y = 3x + 2 tiene un cargo fijo, por lo que su cociente cambia"
      }
    },
    {
      "id": "m2",
      "belief": "Si una cantidad aumenta mientras la otra disminuye, la relación es de proporción inversa.",
      "whyItFails": "Una relación decreciente puede seguir cualquier regla. La cantidad y = 100 − 2x disminuye a medida que x aumenta. Su producto con x no es constante. En x = 5 el producto es 450. En x = 10 es 800. La proporción inversa requiere que el producto permanezca invariable. Así, un total idéntico se reparte entre un número cambiante.",
      "correction": "Multiplica el par. No juzgues solo por la dirección. Un valor xy constante significa proporción inversa. Un producto cambiante significa que el descenso se debe a otra cosa.",
      "contrast": {
        "wrong": "el depósito se está vaciando, por lo que el tiempo y el volumen son inversamente proporcionales",
        "right": "el volumen disminuye, pero solo un producto constante haría que la relación fuera inversa"
      }
    },
    {
      "id": "m3",
      "belief": "La constante de proporcionalidad es la cantidad que se suma cada vez. Por lo tanto, una tabla con incrementos iguales es proporcional.",
      "whyItFails": "Unos incrementos iguales significan una diferencia constante, no un cociente constante. Toma la secuencia 3, 6, 9, 12. Sus incrementos son iguales. Su cociente es 3 en todo momento: 3/1 = 6/2 = 9/3 = 12/4 = 3. Por lo tanto, es proporcional. Ahora toma 5, 8, 11, 14. Sus incrementos también son iguales. Pero los cocientes son 5, 4, 3.67 y 3.5. Por lo tanto, no es proporcional. El incremento igual por sí solo no es suficiente para decidir. La prueba del cociente es la que decide.",
      "correction": "Calcula k dividiendo un resultado entre su entrada. Luego prueba el mismo cociente con otro par. Una diferencia constante no es una razón constante.",
      "contrast": {
        "wrong": "5, 8, 11, 14 tiene un incremento constante de 3, por lo que es proporcional",
        "right": "5/1, 8/2, 11/3 y 14/4 no son iguales, por lo que la relación no es proporcional"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Cuatro bolígrafos cuestan £6. Al mismo ritmo, ¿cuánto cuestan diez bolígrafos?",
      "hint": "Calcula primero el coste de un bolígrafo. Divide £6 entre cuatro. Luego multiplica esa tasa unitaria por diez.",
      "answer": "£15, porque un bolígrafo cuesta £1.50 y 10 × 1.50 = 15",
      "feedback": {
        "correct": "Has encontrado la tasa unitaria y la has aplicado para diez bolígrafos. Se aplica el mismo cociente a ambos pares.",
        "incorrect": "Cuatro bolígrafos cuestan £6, por lo que un bolígrafo cuesta £1.50. Diez bolígrafos cuestan diez veces eso, es decir, £15. Sumar £6 y £9 solo funcionaría por casualidad."
      }
    },
    {
      "id": "p2",
      "prompt": "Cinco máquinas tardan doce horas en completar un trabajo. ¿Cuánto tardarían seis máquinas al mismo ritmo?",
      "hint": "El trabajo total es constante. Multiplica las máquinas por las horas para obtener máquina-horas. Luego divide entre seis.",
      "answer": "10 horas, porque 5 × 12 = 60 máquina-horas y 60 ÷ 6 = 10",
      "feedback": {
        "correct": "Has utilizado el producto constante, no una diferencia constante. Por lo tanto, la máquina adicional acortó el trabajo en la cantidad correcta.",
        "incorrect": "El trabajo fijo es 5 × 12 = 60 máquina-horas. Seis máquinas tardan 60 ÷ 6 = 10 horas, no doce menos uno. Lo que permanece constante es el producto."
      }
    },
    {
      "id": "p3",
      "prompt": "y es inversamente proporcional a x. Cuando x = 5, y = 8. Calcula y cuando x = 10.",
      "hint": "La proporción inversa tiene un producto constante. Multiplica 5 por 8 para hallar la constante. Luego divide entre la nueva x.",
      "answer": "4, porque 5 × 8 = 40 y 40 ÷ 10 = 4",
      "feedback": {
        "correct": "Has utilizado el producto constante y también has comprobado que 10 × 4 = 40. Se cumple la relación inversa.",
        "incorrect": "La constante es 5 × 8 = 40. El nuevo valor es 40 ÷ 10 = 4, no 8 ÷ 2 por ocurrencia. Duplicar x reduce y a la mitad solo porque el producto se mantiene en 40."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "y es directamente proporcional a x. Cuando x = 6, y = 18. Halla y cuando x = 10.",
      "modelAnswer": "30",
      "marking": [
        "Calcula la constante a partir de 18 ÷ 6 = 3.",
        "Multiplica la constante por 10 para obtener 30."
      ],
      "check": {
        "accepted": [
          "30"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Un alumno dice que y = 3x + 2 es una proporción directa porque al duplicar x se duplica la parte de 3x. Explica por qué la relación no es directamente proporcional.",
      "modelAnswer": "La proporción directa requiere que el cociente y/x sea constante y que la gráfica pase por el origen. Para y = 3x + 2, cuando x = 1, y = 5 e y/x = 5; cuando x = 2, y = 8 e y/x = 4. El cociente ha cambiado, por lo que la relación no es directa. Duplicar x duplica 3x, pero el 2 fijo se sigue sumando una vez; 2(3x + 2) = 6x + 4, mientras que al sustituir 2x en la regla se obtiene 6x + 2, por lo que los resultados no están en la misma razón. La línea es recta pero su ordenada en el origen es 2, no 0.",
      "marking": [
        "Afirma que la proporción directa requiere un cociente constante y una gráfica que pase por el origen.",
        "Calcula dos cocientes, como 5/1 y 8/2, y muestra que son diferentes.",
        "Explica que el 2 fijo no cambia de escala con x, por lo que duplicar x no duplica y."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "y es inversamente proporcional a x. Cuando x = 3, y = 4. Halla y cuando x = 6.",
      "modelAnswer": "2",
      "marking": [
        "Calcula el producto constante 3 × 4 = 12.",
        "Divide 12 entre el nuevo valor de x para obtener 2."
      ],
      "check": {
        "accepted": [
          "2"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "El tiempo de viaje de un ciclista es inversamente proporcional a su velocidad media para una ruta fija. A 15 km/h el viaje dura 40 minutos. ¿Cuánto dura a 20 km/h y qué velocidad media haría que el viaje durara 30 minutos?",
      "whyItTransfers": "El alumno tiene que identificar la proporción inversa a partir de una situación real, hallar la constante a partir de un tiempo y una velocidad en lugar de un recuento de trabajadores, y luego usar la misma constante en dos direcciones. Las unidades son diferentes a los ejemplos de la lección, por lo que hay que comprender el invariante en lugar de ajustarlo a una tabla recordada.",
      "answer": "La constante es 15 × 40 = 600 velocidad-minutos. A 20 km/h el tiempo es 600 ÷ 20 = 30 minutos. Para un viaje de 30 minutos la velocidad es 600 ÷ 30 = 20 km/h, lo cual coincide con el primer resultado. El producto se mantiene en 600 porque la ruta es la misma; duplicar la velocidad reduce el tiempo a la mitad, pero solo porque la distancia es fija.",
      "marking": [
        "Multiplica 15 por 40 para hallar la constante 600.",
        "Divide 600 entre 20 para obtener 30 minutos.",
        "Divide 600 entre 30 para obtener 20 km/h.",
        "Explica que la distancia fija hace que el producto sea constante, por lo que la relación es inversa."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Si y es directamente proporcional a x e y = 12 cuando x = 4, halla y cuando x = 7.",
      "answer": "21. La constante es 12 ÷ 4 = 3, por lo que y = 3 × 7 = 21; el cociente es 3 para ambos pares.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Si y es inversamente proporcional a x e y = 5 cuando x = 6, halla y cuando x = 15.",
      "answer": "2. El producto es 30, por lo que y = 30 ÷ 15 = 2; el producto es 30 para ambos pares.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Una tabla da x = 1, 2, 3 e y = 4, 7, 10. ¿Es y directamente proporcional a x? Explícalo en una frase.",
      "answer": "No: los cocientes son 4, 3,5 y 3,33, por lo que no son constantes. Las diferencias iguales de 3 muestran una relación lineal, no proporcional.",
      "when": "month-later"
    }
  ],
  "summary": [
    "¿Puedes comprobar la proporción directa comprobando que el cociente es constante y pasa por el origen?",
    "¿Puedes hallar la constante de proporcionalidad y utilizarla para cambiar la escala de una cantidad?",
    "¿Puedes reconocer la proporción inversa a partir de un producto constante y utilizar y = k/x?",
    "¿Puedes distinguir las relaciones proporcionales de las líneas que simplemente suben o bajan?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada relación se lee como una oración: y es igual a k por x, o x por y es igual a k; y cada tabla se describe por sus pares y no solo por la posición de sus columnas."
    },
    {
      "need": "dyslexia",
      "alternative": "La prueba se escribe en su propia línea antes del álgebra: dividir para la proporción directa, multiplicar para la proporción inversa y luego escribir la ecuación."
    },
    {
      "need": "motor",
      "alternative": "Las respuestas se escriben como un valor o una ecuación corta; no se requiere trazar gráficas ni arrastrar elementos para demostrar la relación."
    },
    {
      "need": "colour-vision",
      "alternative": "La gráfica se describe por su ordenada en el origen y su cociente constante, por lo que una diferencia de color entre las líneas nunca es la única evidencia."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para OpenMind.",
      "reproduction": "none",
      "note": "Todas las explicaciones, tablas, ejemplos resueltos, ejercicios y la transferencia del ciclismo son originales de OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Alcance citado conforme al contenido publicado de matemáticas del GCSE para razón, proporción y tasas de cambio.",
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

export const SPANISH_TITLE = "Proporción";
