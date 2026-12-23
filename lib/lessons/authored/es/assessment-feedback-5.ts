import type { SpanishFeedbackPair } from "./assessment-feedback-1";

/** Round-13 Spanish item feedback, batch 5: work, arithmetic, ratio, proportion, rounding and standard form. */
export const ES_ASSESSMENT_FEEDBACK_5: Record<string, SpanishFeedbackPair> = {
  "work-power:a1": [
    "El peso es 5 × 9.8 = 49 N. Trabajo = fuerza × distancia = 49 × 2.0 = 98 J.",
    "Primero halla el peso con g: 5 × 9.8 = 49 N. Después multiplica por la altura: 49 × 2.0 = 98 J. Usar la masa 5 kg como fuerza olvida multiplicar por 9.8, y la unidad del trabajo es el julio (J).",
  ],
  "work-power:a2": [
    "P = W ÷ t = 900 J ÷ 6.0 s = 150 W.",
    "La potencia es energía transferida entre tiempo: 900 ÷ 6.0 = 150 W. Multiplicar 900 × 6 da una cifra demasiado grande; la unidad de potencia es el vatio (W).",
  ],
  "work-power:a4": [
    "Rendimiento = salida útil ÷ entrada total = 375 ÷ 500 = 0.75 (o 75%), y 0.75 < 1 porque parte de la energía se pierde.",
    "Divide la salida útil entre la entrada total: 375 ÷ 500 = 0.75. Un rendimiento siempre es menor que 1 (o que 100%) porque la energía útil no puede superar la que entra. Invertir la fracción (500/375) da más de 1, que es imposible.",
  ],
  "addition:a1": [
    "6 + 8 = 14: escribe 4 y llevas 1 decena. 7 + 4 + 1 = 12 decenas. Resultado: 124.",
    "Al sumar las unidades 6 + 8 = 14 se escribe 4 y se lleva 1 a las decenas. Después 7 + 4 + 1 = 12: el resultado es 124. Si olvidas la que llevas obtienes 114; si sumas 76 + 8 = 84, te falta el 40.",
  ],
  "subtraction:a1": [
    "400 − 86: pide prestada una centena (10 decenas) y después una decena (10 unidades). 10 − 6 = 4; 9 − 8 = 1; 3 − 0 = 3. Resultado: 314.",
    "En las unidades no puedes hacer 0 − 6, así que pides prestado: 400 se convierte en 3 centenas, 9 decenas y 10 unidades. Entonces 10 − 6 = 4 y 9 − 8 = 1; queda 314. Restar 6 de 0 y escribir 6, o no descontar el préstamo, da un resultado equivocado.",
  ],
  "division:a1": [
    "252 entre 7: 25 decenas entre 7 es 3 decenas y sobra 4 decenas; 42 unidades entre 7 es exactamente 6. Resultado: 36.",
    "Reparte las centenas y decenas: 252 es 25 decenas. 25 ÷ 7 = 3 decenas y sobra 4 decenas, que se convierten en 40 unidades: 42 ÷ 7 = 6. Resultado 36. Si descartas el resto de las decenas en lugar de convertirlo en unidades, el resultado queda mal.",
  ],
  "division:a4": [
    "263 ÷ 6: 26 decenas ÷ 6 = 4 decenas (resto 2); 23 unidades ÷ 6 = 3 y sobran 5. Cociente 43, resto 5. Comprobación: 43 × 6 + 5 = 263.",
    "Reparte las decenas (26 ÷ 6 = 4, sobra 2 decenas que pasan a 23 unidades) y las unidades (23 ÷ 6 = 3, resto 5). Cociente 43 y resto 5. El resto tiene que ser menor que el divisor 6; si obtienes 8, aún cabe otro 6.",
  ],
  "ratio:a1": [
    "Divide las dos partes entre 15: 45 ÷ 15 = 3 y 60 ÷ 15 = 4. La razón es 3 : 4.",
    "Para simplificar hay que dividir las dos partes entre el mismo número, aquí 15: 45 : 60 = 3 : 4. Si restas una parte de otra o divides solo una, la razón cambia de valor.",
  ],
  "ratio:a3": [
    "5 + 4 = 9 partes iguales. Una parte es 72 ÷ 9 = 8. Entonces 5 × 8 = 40 y 4 × 8 = 32.",
    "Suma los términos de la razón (5 + 4 = 9), divide 72 entre 9 para hallar una parte (8) y multiplica: 40 y 32. Dividir 72 entre 5 o entre 4 por separado da partes que no suman 72.",
  ],
  "proportion:a1": [
    "En proporción directa la razón es constante: k = 18 ÷ 6 = 3. Cuando x = 10, y = 3 × 10 = 30.",
    "Halla el multiplicador con el par dado: 18 ÷ 6 = 3. Entonces y = 3x, y si x = 10, y = 30. Sumar la diferencia (10 − 6 = 4) a 18 da 22, que supone una suma fija en vez de una razón fija.",
  ],
  "proportion:a3": [
    "En proporción inversa el producto es constante: k = 3 × 4 = 12. Cuando x = 6, y = 12 ÷ 6 = 2.",
    "En proporción inversa x × y no cambia: 3 × 4 = 12, así que cuando x = 6, y = 12 ÷ 6 = 2. Si lo tratas como proporción directa y duplicas y hasta 8, olvidas que al aumentar x, y debe disminuir.",
  ],
  "rounding:a1": [
    "A dos cifras decimales, 0.649 se redondea hacia arriba porque la tercera cifra es 9: 0.65.",
    "La tercera cifra decimal es 9, mayor que 5, así que las centésimas suben: 0.65. Escribir 0.6 deja solo un decimal; escribir 0.64 mira mal la tercera cifra; 0.650 tiene tres decimales.",
  ],
  "standard-form:a1": [
    "Mueve la coma siete lugares para obtener 8.2: 0.00000082 = 8.2 × 10⁻⁷.",
    "La primera cifra significativa es 8.2 y la coma se desplaza 7 lugares, así que el exponente es −7. Un exponente positivo indicaría un número grande; contar 8 lugares da una potencia equivocada.",
  ],
  "standard-form:a3": [
    "Multiplica los coeficientes (2.4 × 5 = 12) y suma los exponentes (10³ × 10⁴ = 10⁷). Después 12 × 10⁷ = 1.2 × 10⁸.",
    "Multiplica los números (12) y suma las potencias (10⁷). Como el coeficiente debe estar entre 1 y 10, reescribe 12 × 10⁷ como 1.2 × 10⁸. Dejar 12 × 10⁷ no es notación científica; multiplicar los exponentes en lugar de sumarlos da 10¹².",
  ],
};
