import type { AuthoredLesson } from "../../../lesson-contract";
import { MATHS_DECIMALS as EN } from "../decimals";

// Batch 45 — versión española provisional de decimals.
// Variante: español peninsular (España). Los números, símbolos, IDs y claves de
// respuesta no cambian respecto a la lección inglesa.
export const SPANISH_LESSON: AuthoredLesson = {
  ...EN,
  authors: [
    {
      author: "Equipo curricular de OpenMind",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],
  curriculum: {
    reference: "LOMLOE y SEP: números decimales y valor posicional decimal",
    level: "De 1.º de ESO al inicio de bachillerato",
    note: "Objetivo redactado a partir de los contenidos publicados; no se reproduce texto curricular.",
  },
  objectives: [
    {
      statement:
        "Decir cuánto vale una cifra después de la coma decimal. Comparar dos decimales por su primera columna diferente, no por cuántas cifras tienen.",
      evidence:
        "Ante 0.45 y 0.5, el alumno dice que 0.5 es mayor porque la columna de las décimas tiene 5 frente a 4, y no argumenta que 45 es mayor que 5.",
    },
    {
      statement: "Escribir un decimal como fracción con denominador diez, cien o mil. Convertir esa fracción de nuevo en decimal.",
      evidence:
        "El alumno escribe 0.07 como siete centésimas y escribe tres décimas como 0.3, nombrando el denominador por la columna en la que está la cifra.",
    },
    {
      statement: "Multiplicar dos decimales. Colocar la coma pensando en el tamaño que debe tener la respuesta.",
      evidence:
        "El alumno calcula 0.3 multiplicado por 0.2 como 0.06 y dice que la respuesta es menor que los dos factores, porque dos décimas de tres décimas son seis centésimas.",
    },
    {
      statement:
        "Convertir un decimal periódico en fracción. Usar el denominador para decir si una fracción da un decimal finito o periódico.",
      evidence:
        "El alumno convierte 0.272727... en 3/11 restando una copia desplazada, y dice que 5/12 debe ser periódico porque 12 tiene el factor primo 3 además del 2.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "division"],
    check: [
      {
        id: "d1",
        question: "En el número 452, ¿cuánto vale el 4 y por qué?",
        answer:
          "Cuatrocientos, porque está en la columna de las centenas: una cifra vale su valor nominal por la columna que ocupa.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "¿Qué ocurre con el valor de una cifra cuando se mueve una columna a la izquierda?",
        answer:
          "Pasa a valer diez veces más, porque cada columna vale diez veces la columna de su derecha.",
        targets: ["place-value"],
      },
      {
        id: "d3",
        question: "¿Qué es tres décimas escrito como fracción, y qué es un cuarto escrito como decimal?",
        answer:
          "Tres décimas es 3/10 y un cuarto es 0.25. La lección convierte entre fracciones y decimales todo el tiempo. Si alguna conversión todavía no está segura, lee las secciones de fracciones y decimales en las lecciones previas antes de continuar.",
        targets: ["fractions"],
      },
      {
        id: "d4",
        question: "¿Cuánto es 5 dividido entre 12, en decimal?",
        answer:
          "0.41666..., con el 6 repitiéndose. La lección obtiene esa división y después hace el camino contrario. Si la división larga todavía no está segura, haz 5 ÷ 12 cifra por cifra, guardando cada resto, antes de la sección de decimales periódicos.",
        targets: ["division"],
      },
    ],
  },
  introduction: {
    hook:
      "Dos tiempos de carrera aparecen en la pantalla. Uno es 10.9 segundos. El otro es 10.45 segundos. El tiempo con más cifras, 10.45, es el más rápido. Cuarenta y cinco centésimas es menos que nueve décimas. Contar las cifras dice lo contrario.",
    why:
      "Un decimal no es un número entero con un punto al final. Es la misma fila de columnas que ya conoces. Siguen después de las unidades. El punto decimal solo marca dónde termina la columna de las unidades. Cuando ves eso, comparar decimales pasa a ser comparar columnas. Multiplicar decimales pasa a ser contar columnas. Esta lección también usa fracciones y división. Las dos últimas preguntas iniciales comprueban esa base. Si falta alguna, estudia primero la lección de fracciones o la de división.",
  },
  explanation: [
    {
      heading: "El punto marca dónde terminan las unidades",
      paragraphs: [
        "Las columnas a la izquierda del punto cuentan enteros: unidades, decenas, centenas. Cada columna vale diez veces la de su derecha. Las columnas a la derecha siguen el mismo patrón. Eso es valor posicional, llevado más allá del punto. El punto es el punto decimal. Separa la columna de las unidades de la columna de las décimas. La primera columna cuenta décimas. La siguiente cuenta centésimas. Cada una vale una décima parte de la columna a su izquierda. Así que un decimal es una sola fila de columnas. No son dos números unidos por un punto.",
        "Por eso 0.3 se lee como tres décimas. No es solo cero punto tres. El nombre debe decir en qué columna está la cifra. El 3 está en la columna de las décimas. Así que cuenta tres décimas. Tres décimas es la misma cantidad que la fracción tres sobre diez. La cifra no cambió de sentido. Sigue siendo una cuenta. Lo que cambió fue el tamaño de lo que se cuenta. El número de arriba de una fracción es el numerador. El número de abajo es el denominador.",
      ],
    },
    {
      heading: "Un cero al final no altera el valor",
      paragraphs: [
        "Un cero al final de un decimal no cambia nada. Cuenta cero centésimas o cero milésimas. Así que 0.50 y 0.5 son el mismo número. 2.700 es 2.7. El cero extra puede ayudar cuando los dos números deben mostrar las mismas columnas. Es útil en la suma. Nunca cambia el valor.",
        "Un cero entre el punto y una cifra hace el trabajo opuesto. En 0.05 el cero llena la columna de las décimas. Esa columna está vacía. El 5 cuenta centésimas, así que son cinco centésimas. Quita ese cero y tienes 0.5. Eso es cinco décimas, diez veces mayor. El cero interno mantiene abierta una columna. El cero en 3,040 hace lo mismo.",
      ],
    },
    {
      heading: "Multiplica las cifras y después cuenta las columnas",
      paragraphs: [
        "Para multiplicar dos decimales, multiplica las cifras como números enteros. Después decide dónde va la coma. Tres décimas por dos décimas pide dos décimas de tres décimas. Tres por dos es seis. Una décima de una décima es una centésima. Así que la respuesta es seis centésimas, 0.06. La respuesta tiene tantas cifras decimales como los dos factores juntos.",
        "La respuesta es menor que los dos factores. Eso sorprende a alumnos que esperan que la multiplicación aumente un número. La multiplicación aumenta un número solo cuando el multiplicador es mayor que uno. Un multiplicador menor que uno toma una parte de la cantidad. La mitad de la mitad es un cuarto. Dos décimas de tres décimas es menos que tres décimas. Comprueba esa dirección para detectar una coma en el lugar equivocado.",
      ],
    },
    {
      heading: "Algunas fracciones no dan un decimal finito",
      paragraphs: [
        "Divide 1 entre 3. El resto es 1 cada vez. Diez dividido entre 3 es 3, con resto 1. Después la misma división ocurre otra vez. Así que el 3 se repite para siempre. Escribimos 0.333... o ponemos un punto sobre el 3. Un decimal que termina es un decimal finito. Un decimal que se repite para siempre es un decimal periódico. Los puntos no son señal de respuesta aproximada. Muestran que un bloque se repite sin fin. Del mismo modo 1/6 = 0.1666..., donde el 6 se repite. Y 1/7 = 0.142857142857..., donde las seis cifras 142857 se repiten.",
        "Que una fracción dé un decimal finito depende del denominador. El denominador es el número de abajo. Un decimal finito puede escribirse con denominador 10, 100 o 1000. Esos números están formados solo por los primos 2 y 5. Así que una fracción en forma irreducible solo da un decimal finito en un caso. El denominador no puede tener factores primos además de 2 y 5. Toma 3/8. 8 es 2 al cubo, así que 3/8 = 0.375, y termina. Toma 5/12. 12 = 2² × 3. El 2 pequeño es un exponente. Significa 2 multiplicado por sí mismo. Ninguna potencia de diez es divisible por 3. Así que 5/12 es periódico. El factor 3 obliga a la división a repetirse.",
      ],
    },
    {
      heading: "Un decimal periódico puede convertirse en fracción",
      paragraphs: [
        "La parte que se repite hace posible la conversión. Toma x = 0.272727... Multiplica por 100. Eso mueve el punto después de un bloque entero: 100x = 27.272727... Los dos números tienen las mismas cifras después del punto. Así que restar x elimina la parte repetida. 99x = 27, y x = 27/99 = 3/11. El multiplicador es 10 elevado a la longitud del bloque. Un bloque de dos cifras necesita 100. Un bloque de una cifra necesita 10.",
        "A veces solo parte del decimal se repite. Entonces desplaza primero por la longitud de toda la parte que se repite. Toma x = 0.41666... . Entonces 100x = 41.666... y 10x = 4.1666... . Restando, 90x = 37.5. Entonces x = 37.5/90 = 375/900 = 5/12. El mismo argumento resuelve 0.999... . 10x = 9.999..., así que 9x = 9 y x = 1. Un decimal que se repite sigue siendo un número racional. Racional significa un entero sobre otro. Continuar para siempre no significa no tener fracción. Significa que el mismo bloque vuelve una y otra vez.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "Cada igualdad muestra el mismo número como decimal y como fracción. La ecuación dice que 0.3 = 3/10, 0.07 = 7/100 y 0.25 = 25/100.",
      notation: "0.3 = 3/10   0.07 = 7/100   0.25 = 25/100",
      caption:
        "Una cifra decimal vale décimas y dos cifras valen centésimas. El denominador se elige por la columna, no por la cifra.",
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "La recta numérica coloca 0.09 a la izquierda de 0.10. La comparación muestra que nueve centésimas son menos que diez centésimas.",
      notation: "0.09 — 0.10",
      caption:
        "Las cifras 9 y 1 engañan, pero la columna de las décimas decide: 0 frente a 1. Por eso 0.09 es menor.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0.08,
          max: 0.11,
          ticks: [
            { value: 0.08, label: "0.08" },
            { value: 0.11, label: "0.11" },
          ],
          marks: [
            { value: 0.09, label: "0.09" },
            { value: 0.10, label: "0.10" },
          ],
        },
        caption:
          "Nueve centésimas queda una centésima a la izquierda de diez centésimas. La escala muestra cómo el intervalo es pequeño. Aun así, 9 y 1 parecen lejanos. La columna de las décimas decide, no las cifras.",
      },
    },
    {
      id: "r3",
      kind: "maths.area-model",
      body:
        "El modelo de área muestra un cuadrado de cien celdas: 0.3 cubre tres columnas y 0.2 toma dos de esas columnas. La ecuación dice que el cruce es 6 celdas de 100, o 0.06.",
      notation: "0.3 × 0.2 = 0.06",
      caption:
        "Seis celdas de cien son seis centésimas. La imagen explica por qué décimas por décimas caen en la columna de las centésimas.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Las tres divisiones nunca tienen resto cero y producen un bloque que se repite. La notación muestra 1/3 = 0.333..., 1/6 = 0.1666... y 1/7 = 0.142857142857...",
      notation: "1/3 = 0.333...   1/6 = 0.1666...   1/7 = 0.142857142857...",
      caption:
        "Los puntos suspensivos marcan el bloque que se repite. Su longitud indica por cuánto multiplicar para volver a la fracción.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "x es el número decimal que se repite, sin unidad. La ecuación dice que al multiplicar por 100 y restar queda 99x = 27, así que x = 27/99 = 3/11.",
      notation: "x = 0.272727...   100x = 27.272727...   99x = 27   x = 27/99 = 3/11",
      caption:
        "Multiplicar por 100 alinea dos copias del bloque repetido. La resta elimina la parte decimal y deja una ecuación de enteros.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "¿Cuál es mayor, 0.09 o 0.1? Explica tu respuesta.",
      steps: [
        {
          move: "Escribe los dos números con el mismo número de cifras decimales. Ahora las columnas quedan alineadas.",
          why:
            "La comparación funciona columna por columna. Las columnas solo quedan alineadas cuando los dos números muestran las mismas columnas. Escribir 0.1 como 0.10 coloca una cifra en la columna de las centésimas.",
        },
        {
          move: "Compara primero la columna de las décimas: 0 frente a 1.",
          why:
            "La columna más alta que difiere decide la comparación. Una décima vale más que cualquier cantidad de centésimas por debajo. Aquí decide la respuesta en el acto.",
        },
        {
          move: "Entonces 0.1 es mayor. Compruébalo con una cantidad que conoces.",
          why:
            "Diez centésimas es una décima, que son diez céntimos frente a los nueve céntimos de 0.09. La comprobación con dinero concuerda con las columnas. Eso hace fiable la conclusión.",
        },
      ],
      answer: "0.1 es mayor, porque su columna de las décimas tiene uno frente a cero",
    },
    {
      id: "w2",
      prompt: "Calcula 0.4 multiplicado por 0.3.",
      steps: [
        {
          move: "Multiplica las cifras como si los puntos no existieran. Cuatro por tres es doce.",
          why:
            "Las cifras se comportan como en la multiplicación de enteros. Solo el punto está en cuestión. Haz las cifras primero y después coloca la coma.",
        },
        {
          move: "Cuenta las cifras decimales. Una en 0.4 y una en 0.3, así que la respuesta necesita dos.",
          why:
            "Una décima por una décima da una centésima. Cada cifra decimal en un factor añade una cifra a la respuesta. Dos cifras en total aquí.",
        },
        {
          move: "Coloca la coma para formar 0.12. Después comprueba el tamaño frente a los factores.",
          why:
            "Tres décimas de cuatro décimas deben ser una parte pequeña de 0.4. 0.12 es un poco menos que la mitad. Una coma equivocada da 1.2, que es mayor que los dos factores. Eso es imposible.",
        },
      ],
      answer: "0.12",
    },
    {
      id: "w3",
      prompt: "Escribe 0.41666... como fracción irreducible.",
      steps: [
        {
          move: "Haz x = 0.41666... y multiplica por 100. Entonces 100x = 41.666... .",
          why:
            "El bloque que se repite es la cifra 6. La primera cifra después del punto, 4, no se repite. Multiplicar por 100 mueve el punto después del 4 y del primer 6. En 100x la parte que se repite empieza en ese punto.",
        },
        {
          move: "Multiplica también por 10: 10x = 4.1666... .",
          why:
            "Las dos copias desplazadas deben tener la misma parte repetida. Así, restar una de la otra cancela esa parte. 10x está desplazado una cifra, lo que alinea las partes.",
        },
        {
          move: "Resta: 90x = 37.5. Entonces x = 37.5/90 = 375/900 = 5/12.",
          why:
            "41.666... menos 4.1666... es 37.5. Multiplica numerador y denominador por 10 para quitar el decimal. Divide los dos por 75 para simplificar. La respuesta es menor que 1 y cerca de 0.4, lo que concuerda.",
        },
      ],
      answer: "5/12",
    },
    {
      id: "w4",
      prompt: "Escribe 5/12 como decimal y di si es finito o periódico.",
      steps: [
        {
          move: "Divide 5 entre 12 con división larga. Guarda los restos.",
          why:
            "Un decimal es el resultado de una división. La división larga muestra por qué un decimal termina o se repite. 50 dividido entre 12 es 4 con resto 2. Baja un cero para formar 20. 20 dividido entre 12 es 1 con resto 8.",
        },
        {
          move: "Continúa. 80 dividido entre 12 es 6 con resto 8. El resto 8 ya apareció antes.",
          why:
            "Cuando un resto se repite, toda cifra después de él debe repetirse. La misma división está ocurriendo otra vez. El decimal no termina. Se repite: 0.41666... .",
        },
        {
          move: "Así que 5/12 = 0.41666..., que es periódico. Comprueba el denominador. 12 = 2² × 3.",
          why:
            "Un decimal finito necesita un denominador formado solo por 2 y 5. Esos son los únicos primos de 10, 100 y 1000. El factor 3 no es ninguno de los dos. Ninguna potencia de diez es múltiplo de 12. Así que la fracción no puede dar un decimal finito.",
        },
      ],
      answer: "0.41666..., que es periódico",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "0.45 es mayor que 0.5, porque 45 es mayor que 5.",
      whyItFails:
        "Las cifras se leen como números enteros. Eso trata los dos como si estuvieran en la misma columna. No lo están. 0.45 es cuarenta y cinco centésimas. 0.5 es cincuenta centésimas. Cincuenta es la cuenta mayor. Comparar cadenas de cifras ignora las columnas que dan tamaño a cada cifra.",
      correction:
        "Da a los dos números el mismo número de cifras decimales. Después compara columna por columna desde la izquierda. Como 0.45 y 0.50, la columna de las décimas muestra 4 frente a 5. La cuestión se resuelve antes de llegar a las centésimas.",
      contrast: {
        wrong: "0.45 es mayor que 0.5 porque 45 es mayor que 5",
        right: "0.5 es mayor que 0.45, porque cinco décimas son cincuenta centésimas",
      },
    },
    {
      id: "m2",
      belief: "Multiplicar siempre aumenta un número. Así que 0.3 por 0.2 debe ser más que 0.3.",
      whyItFails:
        "La multiplicación aumenta un número solo cuando el multiplicador es mayor que uno. Un multiplicador menor que uno toma una parte de la cantidad. Así que la respuesta debe ser menor que el número inicial. Si esperas crecimiento, una coma en el lugar equivocado parece razonable.",
      correction:
        "Lee la multiplicación como una fracción de una cantidad: dos décimas de tres décimas. Una décima de tres décimas es tres centésimas. Dos de ellas son seis centésimas, que es menor que tres décimas. La estimación da el tamaño antes de colocar la coma.",
      contrast: {
        wrong: "0.3 × 0.2 = 0.6, porque tres por dos es seis",
        right: "0.3 × 0.2 = 0.06, porque décimas por décimas son centésimas",
      },
    },
    {
      id: "m3",
      belief: "0.999... es menor que 1, porque empieza por 0 y nunca llega a 1.",
      whyItFails:
        "La notación no describe un proceso que se para un poco antes de 1. Nombra el único número al que se acerca la sucesión 0.9, 0.99, 0.999, ... . Haz x = 0.999... . Entonces 10x = 9.999... . Restando, 9x = 9, así que x = 1. No existe número entre 0.999... y 1. Así que son el mismo número, escrito de dos formas.",
      correction:
        "Trata el decimal periódico como número, no como suma inacabada. Usa el argumento de la resta. Si los dos números fueran distintos, la diferencia sería positiva. Toda copia interrumpida queda por debajo de 1 en una cantidad que se encoge por debajo de cualquier límite. Así que no queda diferencia positiva. El álgebra hace la igualdad exacta, no aproximada.",
      contrast: {
        wrong: "0.999... es casi 1, pero menor",
        right: "0.999... es igual a 1",
      },
    },
    {
      id: "m4",
      belief: "Un decimal infinito no puede ser fracción. Entonces debe ser irracional.",
      whyItFails:
        "Continuar para siempre no es lo mismo que no tener patrón. Un decimal periódico repite un bloque fijo. El método de la resta convierte ese bloque en fracción: 0.272727... = 3/11. Números irracionales, como la raíz cuadrada de 2, no terminan ni se repiten. Un decimal periódico es racional por construcción.",
      correction:
        "Busca el bloque que se repite. Si hay uno, multiplica por 10 elevado a la longitud del bloque. Resta el número original y resuelve. El resultado es un entero sobre otro. Eso lo hace racional. Solo un decimal sin bloque repetido puede ser irracional.",
      contrast: {
        wrong: "0.333... es irracional porque nunca termina",
        right: "0.333... es igual a 1/3, así que es racional",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "¿Cuánto vale la cifra 7 en 0.27?",
      hint: "Cuenta las columnas a la derecha del punto: décimas primero, después centésimas.",
      answer: "Siete centésimas, porque está en la segunda columna después del punto",
      feedback: {
        correct: "Nombraste la columna primero, y el valor salió de ella.",
        incorrect: "El 7 no vale siete décimas. La columna de las décimas tiene el 2; el 7 está una columna más a la derecha.",
      },
    },
    {
      id: "p2",
      prompt: "¿Cuál es mayor, 0.6 o 0.58?",
      hint: "Escribe los dos con dos cifras decimales antes de comparar.",
      answer: "0.6 es mayor, porque 0.60 tiene seis décimas frente a cinco décimas",
      feedback: {
        correct: "Igualar las cifras convirtió una comparación de cifras en comparación de columnas.",
        incorrect: "Compara la columna de las décimas, no las cifras: 6 frente a 5 decide antes de que importen las centésimas.",
      },
    },
    {
      id: "p3",
      prompt: "Calcula 0.5 multiplicado por 0.6. Di si la respuesta debe ser menor que 0.5.",
      hint: "Multiplica cinco por seis primero y después decide cuántas cifras decimales necesita la respuesta.",
      answer: "0.30, que es menor que 0.5 porque seis décimas de 0.5 son una parte de 0.5",
      feedback: {
        correct: "Dos cifras decimales, y la comprobación de tamaño concuerda con las cifras.",
        incorrect: "Cinco por seis es treinta, y dos cifras decimales dan 0.30: una respuesta 3 o 0.3 tiene la coma en el lugar equivocado.",
      },
    },
    {
      id: "p4",
      prompt: "Escribe 1/6 como decimal y di qué cifra se repite.",
      hint: "Divide 1 entre 6 y observa el resto después de la primera cifra.",
      answer: "0.1666..., así que el 6 se repite",
      feedback: {
        correct: "Seguiste el resto, que es lo que hace visible la cifra que se repite.",
        incorrect: "Uno dividido entre seis no es 0.16. Después de la primera cifra el resto es 4, y bajar un cero da 40 dividido entre 6, que es 6 con resto 4; el 6 se repite.",
      },
    },
    {
      id: "p5",
      prompt: "Escribe 0.444... como fracción irreducible.",
      hint: "Haz x = 0.444..., multiplica por 10 y resta x.",
      answer: "4/9, porque 10x menos x es 9x, y 9x = 4",
      feedback: {
        correct: "La resta eliminó la parte repetida y dejó una ecuación de enteros.",
        incorrect: "Multiplicar por 10 da 4.444..., no 4. Resta también la x original: 10x menos x es 9x, y las partes repetidas se cancelan dejando 4.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Calcula 0.3 multiplicado por 0.2 y da la respuesta decimal.",
      modelAnswer: "0.06",
      marking: [
        "Multiplica las cifras y obtiene seis.",
        "Da la respuesta con dos cifras decimales, porque cada factor tiene una.",
      ],
      check: { accepted: ["0.06", ".06", "0.060"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Un alumno dice que 0.45 debe ser mayor que 0.5 porque 45 es mayor que 5. Explica qué está mal en el razonamiento. Muestra la comparación que resuelve la cuestión.",
      modelAnswer:
        "El razonamiento compara las cifras como si fueran enteros en la misma columna, pero no lo son: 0.45 es cuarenta y cinco centésimas y 0.5 es cinco décimas, que son cincuenta centésimas. Escritos con el mismo número de cifras decimales, 0.45 y 0.50, la columna de las décimas muestra 4 frente a 5, así que 0.5 es el número mayor. La cantidad de cifras no importa; la columna es lo que da valor a la cifra.",
      marking: [
        "Dice que las cifras de los dos números quedan en columnas distintas.",
        "Convierte los dos a centésimas, o completa 0.5 como 0.50, para comparar iguales con iguales.",
        "Concluye que 0.5 es mayor, de acuerdo con la comparación de columnas.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Escribe 0.272727... como fracción irreducible. Muestra la resta que elimina la parte repetida.",
      modelAnswer:
        "Haz x = 0.272727... . Entonces 100x = 27.272727..., porque multiplicar por 100 mueve el punto después de un bloque entero de dos cifras. Restar x de 100x da 99x = 27, así que x = 27/99 = 3/11. La parte repetida se cancela porque los dos números tienen las mismas cifras después del punto.",
      marking: [
        "Parte (a): 100x − x = 27 (1 punto).",
        "Parte (b): escribe la fracción 27/99 (1 punto).",
        "Parte (b): simplifica 27/99 a 3/11 (1 punto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Haz x = 0.272727... . ¿Cuánto es 100x − x?",
            marks: 1,
            answer: 27,
            explanation:
              "100x = 27.272727... y x = 0.272727..., así que la resta da exactamente 27. La parte repetida es igual en los dos números y se cancela.",
          },
          {
            id: "b",
            prompt: "Así, escribe x como fracción irreducible.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "3/11",
                accept: ["3/11", "3 / 11"],
              },
            ],
            explanation:
              "La resta da 99x = 27, así que x = 27/99. Los dos números se dividen por 9, dando 3/11. La respuesta es menor que 1 y cerca de 0.27, lo que concuerda con el decimal original.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "Escribe 5/12 como decimal. Usa puntos o puntos suspensivos para mostrar la parte que se repite.",
      modelAnswer:
        "0.41666..., en el que el 6 se repite. En la notación con punto, el punto va sobre el 6.",
      marking: [
        "Parte (a): escribe 0.41666... y muestra el 6 repitiéndose (1 punto).",
        "Parte (b): identifica 6 como la cifra que se repite (1 punto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Escribe 5/12 como decimal, continuando hasta que una cifra se repita.",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "0.41666..., con el 6 repitiéndose",
                accept: ["0.41666...", "0.4166...", "0.416 recurring", "0.41 6 recurring"],
              },
            ],
            explanation:
              "Dividir 5 entre 12 da 0.4 con resto 2, después 0.41 con resto 8, después 0.416 con resto 8 otra vez. El resto 8 se repite, así que la cifra 6 se repite para siempre: 0.41666... .",
          },
          {
            id: "b",
            prompt: "¿Qué cifra se repite?",
            marks: 1,
            answer: 6,
            explanation:
              "Después de las cifras 4 y 1, el resto 8 sigue volviendo, así que toda cifra siguiente es 6. La parte que se repite es la única cifra 6.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Explica por qué 5/12 es un decimal periódico y no finito. Usa los factores primos de 12 en la respuesta.",
      modelAnswer:
        "12 = 2 × 2 × 3. Una fracción irreducible solo tiene decimal finito cuando el denominador puede escribirse con potencias de 2 y 5, porque esos son los únicos factores primos de 10, 100, 1000 y de los otros denominadores que dan decimales finitos. El factor 3 en 12 no puede cancelarse porque 5 y 12 no tienen factor común, así que ninguna potencia de diez es múltiplo de 12. La división por tanto nunca llega a resto cero y el decimal se repite: 5/12 = 0.41666... .",
      marking: [
        "Escribe 12 = 2 al cuadrado por 3, o enumera los primos 2, 2 y 3 (1 punto).",
        "Dice que un decimal finito exige un denominador formado solo por 2 y 5 (1 punto).",
        "Concluye que el factor 3 hace que el decimal se repita, observando que 5/12 ya está en forma irreducible (1 punto).",
      ],
    },
    {
      id: "a6",
      kind: "constructed-response",
      prompt:
        "Un alumno dice que 0.999... debe ser menor que 1 porque empieza por 0. Explica, usando álgebra, por qué 0.999... = 1.",
      modelAnswer:
        "Haz x = 0.999... . Entonces 10x = 9.999... . Restar x de 10x da 9x = 9, así que x = 1. La resta es exacta: las partes infinitas son iguales y se cancelan. No hay número entre 0.999... y 1, así que las dos notaciones nombran el mismo número. El 0 antes del punto describe la primera cifra, no un valor que se para antes de 1.",
      marking: [
        "Hace x = 0.999... y multiplica por 10 (1 punto).",
        "Resta para obtener 9x = 9 (1 punto).",
        "Concluye x = 1 y explica que las partes repetidas se cancelan exactamente, en vez de redondearse (1 punto).",
      ],
    },
    {
      id: "a7",
      kind: "structured",
      prompt:
        "Escribe 0.41666... como fracción irreducible. Muestra las dos multiplicaciones que restas.",
      modelAnswer:
        "Haz x = 0.41666... . Entonces 100x = 41.666... y 10x = 4.1666... . Restando, 90x = 37.5, así que x = 37.5/90 = 375/900 = 5/12.",
      marking: [
        "Parte (a): 100x − 10x = 37.5 (1 punto).",
        "Parte (b): escribe 375/900 (1 punto).",
        "Parte (b): simplifica 375/900 a 5/12 (1 punto).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Haz x = 0.41666... . ¿Cuánto es 100x − 10x?",
            marks: 1,
            answer: 37.5,
            explanation:
              "100x = 41.666... y 10x = 4.1666..., así que la resta da 37.5. La parte repetida del 6 es igual en los dos números y se cancela.",
          },
          {
            id: "b",
            prompt: "Así, escribe x como fracción irreducible.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "5/12",
                accept: ["5/12", "5 / 12"],
              },
            ],
            explanation:
              "La resta da 90x = 37.5, así que x = 37.5/90. Multiplicando numerador y denominador por 10 da 375/900, y dividiendo los dos por 75 da 5/12.",
          },
        ],
      },
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Escribe 0.07 como fracción irreducible. Escribe 3/10 como decimal. Explica qué dicen las columnas en cada dirección.",
      modelAnswer:
        "0.07 es 7 centésimas, o 7/100; el 0 en la columna de las décimas dice que esa columna está vacía y el 7 cuenta centésimas. 3/10 es 0.3, porque el 3 está en la columna de las décimas, la primera columna después del punto. El punto marca dónde terminan las unidades; las columnas después de él cuentan décimas y centésimas, así que un denominador 10 o 100 se conecta directamente con esas columnas.",
      marking: [
        "Da 7/100 para 0.07, no 7/10.",
        "Da 0.3 para 3/10.",
        "Explica las columnas de las décimas y centésimas y el papel del cero interno.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "Una etiqueta de farmacia muestra 0.5 mg y una segunda muestra 0.45 mg. Un paciente dice que la segunda etiqueta debe ser la dosis mayor porque tiene más cifras. ¿Qué dosis es mayor, y qué le dirías para corregir el razonamiento sin solo repetir la regla?",
      whyItTransfers:
        "El contexto es una etiqueta de medicamento, no una lista de ejercicios, y una respuesta equivocada tiene consecuencias. El alumno debe usar la comparación de columnas para corregir una creencia, no para calcular una respuesta.",
      answer:
        "La dosis de 0.5 mg es mayor: cinco décimas son cincuenta centésimas frente a cuarenta y cinco centésimas. Más cifras significan más precisión en la impresión, no una cantidad mayor.",
      marking: [
        "Identifica 0.5 mg como la dosis mayor.",
        "Explica la comparación en centésimas, o completando 0.5 como 0.50.",
        "Separa la cantidad de cifras del tamaño de la cantidad.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Un cajero divide 1 euro igual entre tres personas. Muestra cada parte como 0.33 euros, y un cliente dice que el cajero ha perdido un céntimo. Explica cuál es la parte exacta. Di por qué la pantalla está redondeada. Di si se ha perdido un céntimo.",
      whyItTransfers:
        "El alumno debe distinguir un valor periódico exacto de una pantalla redondeada, y razonar sobre dónde fue la fracción de céntimo que falta, en vez de tratar la pantalla como respuesta.",
      answer:
        "Cada parte exacta es 1/3 = 0.333... de euro, que es periódica. El cajero muestra 0.33 euros porque enseña dinero hasta el céntimo más cercano. Tres pantallas de 0.33 euros suman 0.99 euros, pero el céntimo no se perdió: las partes exactas suman 1 euro, y un pago en efectivo necesitaría una decisión de redondeo. El decimal periódico es el valor exacto, no una aproximación.",
      marking: [
        "Da la parte exacta como 1/3 o 0.333... (1 punto).",
        "Explica que 0.33 es una pantalla redondeada al céntimo más cercano (1 punto).",
        "Explica el céntimo aparente sin afirmar que las partes exactas suman 0.99 (1 punto).",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "¿Cuál es mayor, 0.7 o 0.65?",
      answer: "0.7, porque siete décimas son setenta centésimas frente a sesenta y cinco.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Calcula 0.5 multiplicado por 0.4.",
      answer: "0.2, porque cinco por cuatro es veinte y dos cifras decimales dan veinte centésimas.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "¿Cuál es mayor, 0.305 o 0.35? Explica nombrando la columna que decide.",
      answer:
        "0.35 es mayor. Compara primero las décimas: los dos tienen tres décimas; después 0.305 no tiene centésimas mientras 0.35 tiene cinco centésimas, así que la columna de las centésimas decide.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Escribe 0.363636... como fracción irreducible.",
      answer: "4/11, porque 100x − x = 99x = 36, y 36/99 se simplifica a 4/11.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "¿Cuál de 7/8 y 5/6 tiene decimal finito? Explica usando el denominador.",
      answer:
        "7/8 tiene decimal finito, porque 8 = 2 al cubo y el denominador usa solo el primo 2. 5/6 es periódico, porque 6 = 2 × 3 y el factor 3 no es 2 ni 5.",
      when: "month-later",
    },
  ],
  summary: [
    "Las columnas continúan después del punto: décimas, centésimas, milésimas. Cada una vale una décima parte de la anterior.",
    "Compara decimales columna por columna. Primero da a los dos el mismo número de cifras decimales.",
    "Un cero al final no cambia nada. Un cero justo después del punto mantiene abierta una columna.",
    "Para multiplicar decimales, multiplica las cifras. Suma las cifras decimales. Después comprueba el tamaño de la respuesta.",
    "Una fracción irreducible solo da decimal finito en un caso. El denominador no puede tener factores primos además de 2 y 5. Si no, el decimal es periódico.",
    "Para convertir un decimal periódico en fracción, multiplica para alinear un bloque. Después resta y resuelve.",
  ],
  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Cada decimal se anuncia columna por columna, con el punto nombrado como frontera entre unidades y décimas, para que la cifra y su columna se oigan juntas. Un decimal periódico se anuncia como 'cero coma tres, tres repitiendo', o con el bloque repetido nombrado, para que el punto no se lea como número inacabado.",
    },
    {
      need: "dyslexia",
      alternative:
        "Los decimales aparecen con las columnas espaciadas y rotuladas encima de las cifras, y las comparaciones se escriben un número sobre otro para que las columnas queden visiblemente alineadas.",
    },
    {
      need: "motor",
      alternative:
        "Las respuestas pueden darse con la coma ya colocada y solo las cifras tecleadas, para que la respuesta no dependa de encontrar una tecla pequeña.",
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
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Alcance citado a partir del contenido curricular publicado de Matemáticas para números.",
      reproduction: "none",
    },
  ],
  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "es",
      status: "machine",
      translator: "OpenMind research-based Spanish draft; awaiting native Spanish teacher check",
      lessonVersion: EN.version,
    },
  ],
};
