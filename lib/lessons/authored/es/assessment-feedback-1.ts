/** Round-13 Spanish item feedback, batch 1: place value, multiplication, negatives and fractions. */
export type SpanishFeedbackPair = [correct: string, incorrect: string];

export const ES_ASSESSMENT_FEEDBACK_1: Record<string, SpanishFeedbackPair> = {
  "place-value:a1": [
    "3,040 tiene el 3 en los millares, el 4 en las decenas y un cero en las centenas, así que se escribe 3040.",
    "El 4 está en las decenas, no en las centenas: entre el 3 y el 4 hay un cero. Si omites el cero y escribes 340, el 4 pasa a las centenas y el número cambia de valor.",
  ],
  "multiplication:a1": [
    "36 × 17 = 36 × 10 + 36 × 7 = 360 + 252 = 612.",
    "Al multiplicar por la cifra de las decenas, el 1 de 17 vale 10: 36 × 10 = 360, no 36. Suma 360 + 252 = 612. Si colocas 36 en la columna de las unidades, el resultado sale 288.",
  ],
  "multiplication:a4": [
    "43 = 40 + 3, así que 27 × 40 = 1,080 y 27 × 3 = 81. Sumando: 1,080 + 81 = 1,161.",
    "El 4 de 43 son 40, no 4. Multiplica 27 × 40 = 1,080 y 27 × 3 = 81; si sumas 27 × 4 = 108 en lugar de 1,080, el resultado sale 189, demasiado pequeño.",
  ],
  "negatives:a1": [
    "Desde −6, muévete 9 lugares a la derecha: −6 + 9 = 3.",
    "No sumes los tamaños sin mirar el signo: 6 y 9 tienen signos distintos. Resta 9 − 6 = 3 y conserva el signo del mayor, que es positivo. Si sumas 6 + 9 = 15 estás tratando −6 como si fuera +6.",
  ],
  "negatives:a6": [
    "En la recta numérica, −9 queda a la izquierda de −4 y ambos a la izquierda de 0: −9, −4, 0, 2.",
    "En los negativos el orden se invierte: −9 es menor que −4 aunque 9 sea mayor que 4. Ordenar −4, −9, 0, 2 mira el tamaño del número y no su posición en la recta. Los negativos van primero, del más alejado de cero al más cercano.",
  ],
  "fractions:a4": [
    "Multiplica denominador y numerador por 4: (2 × 4)/(3 × 4) = 8/12.",
    "Para llegar de 3 a 12 multiplicas el denominador por 4, así que también multiplicas el numerador por 4: 2 × 4 = 8. Sumar 4 a cada parte (6/7) cambia el valor de la fracción; multiplicar solo el denominador tampoco da una fracción equivalente.",
  ],
  "fraction-ops:a1": [
    "Denominador común 10: 2/5 = 4/10 y 1/2 = 5/10. Entonces 4/10 + 5/10 = 9/10.",
    "Sumar numeradores y denominadores (2/5 + 1/2 = 3/7) es el error típico: las partes no tienen el mismo tamaño. Busca el denominador común 10, convierte a 4/10 y 5/10 y suma solo los numeradores: 9/10.",
  ],
  "fraction-ops:a3": [
    "Convierte a fracciones impropias: 21/5 y 11/4. Con denominador 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
    "Pasa cada número mixto a fracción impropia (21/5 y 11/4) antes de restar; si restas partes y enteros por separado, 1/5 − 3/4 sale negativo y el préstamo se pierde. Con denominador 20: 84/20 − 55/20 = 29/20, que vuelve a ser 1 9/20.",
  ],
  "factors-primes:a1": [
    "36 = 2 × 18 = 2 × 2 × 9 = 2 × 2 × 3 × 3. Los cuatro factores son primos y su producto es 36.",
    "El producto debe contener solo factores primos: si queda un 4, un 6 o un 9, ese factor es compuesto y hay que seguir descomponiéndolo. 36 = 2 × 2 × 3 × 3; parar en 2 × 2 × 9 no completa la descomposición.",
  ],
  "factors-primes:a2": [
    "36 = 2 × 2 × 3 × 3 = 2² × 3².",
    "Agrupa las repeticiones con exponentes: dos 2 se escriben 2² y dos 3 se escriben 3². Escribir 2×2×3×3 no usa la forma de potencia que pide la pregunta; escribirlo como 6² tampoco porque la base tiene que ser prima.",
  ],
};
