import type { SpanishFeedbackPair } from "./assessment-feedback-1";

/** Round-13 Spanish item feedback, batch 3: equations, coordinates, lines, quadratics and surds. */
export const ES_ASSESSMENT_FEEDBACK_3: Record<string, SpanishFeedbackPair> = {
  "linear-equations:a2": [
    "Suma 5 a los dos lados: 6x = 30. Divide entre 6: x = 5.",
    "Para deshacer el −5, suma 5 en los dos lados: 6x = 30. Si restas 5 obtienes 6x = 20 y x = 3,33. Después divide entre 6: x = 5.",
  ],
  "linear-equations:a3": [
    "Resta 2x en los dos lados: 2x + 7 = 19. Resta 7: 2x = 12. Divide entre 2: x = 6.",
    "Agrupa las x en un lado: 4x − 2x = 2x, y los números en el otro: 19 − 7 = 12. Entonces 2x = 12 y x = 6. Si pasas los términos sin cambiar el signo, obtienes 6x = 26 o x = 1,5.",
  ],
  "coordinates:a2": [
    "Primero el movimiento horizontal (3) y después el vertical (4 hacia abajo es −4): (3, −4).",
    "Las coordenadas dan primero el desplazamiento horizontal y después el vertical: 3 a la derecha es x = 3, 4 hacia abajo es y = −4. Escribir (−4, 3) cambia los ejes; escribir (3, 4) olvida el signo de abajo.",
  ],
  "coordinates:a3": [
    "La recta x = −2 es vertical y el eje x tiene y = 0, así que el cruce es (−2, 0).",
    "La recta x = −2 cruza el eje x donde y = 0: el punto es (−2, 0). Poner el 0 primero, (0, −2), busca el cruce con el eje y, no con el eje x.",
  ],
  "straight-lines:a1": [
    "Pendiente = cambio en y ÷ cambio en x = (12 − 4) ÷ (3 − (−1)) = 8 ÷ 4 = 2.",
    "Resta en el mismo orden: Δy = 12 − 4 = 8 y Δx = 3 − (−1) = 4, así que la pendiente es 8 ÷ 4 = 2. Dividir al revés da 0,5; olvidar el doble signo de 3 − (−1) da un denominador incorrecto.",
  ],
  "straight-lines:a3": [
    "Las rectas paralelas tienen la misma pendiente, −2. Sustituye (1, 1): 1 = −2(1) + c, así que c = 3 y la recta es y = −2x + 3.",
    "Paralela significa la misma pendiente −2. Con el punto (1, 1): 1 = −2 + c, luego c = 3, y la ecuación es y = −2x + 3. Copiar el +5 de la otra recta o usar la pendiente invertida da una recta que no pasa por (1, 1).",
  ],
  "quadratics:a2": [
    "Factoriza: (x − 2)(x − 5) = 0. Cada factor puede ser cero: x = 2 o x = 5.",
    "Busca dos números que multiplicados den 10 y sumados den −7: −2 y −5. Así (x − 2)(x − 5) = 0 y las soluciones son x = 2 o x = 5. Si das −2 y −5 confundes los factores con las raíces; si das 7 y 10 usas los coeficientes directamente.",
  ],
  "quadratics:a3": [
    "El discriminante es b² − 4ac = (−4)² − 4 × 1 × 5 = 16 − 20 = −4. Al ser negativo, no hay raíces reales.",
    "Sustituye a = 1, b = −4 y c = 5: 16 − 20 = −4. Un discriminante negativo significa que no hay soluciones reales porque no se puede sacar la raíz cuadrada de un número negativo. Decir dos raíces confunde el signo del discriminante.",
  ],
  "surds:a1": [
    "98 = 49 × 2 y √49 = 7, así que √98 = 7√2.",
    "Busca el mayor factor cuadrado: 98 = 49 × 2, entonces √98 = √49 × √2 = 7√2. Si dejas √49 sin simplificar la respuesta está incompleta; 98 no es un cuadrado perfecto.",
  ],
  "surds:a3": [
    "Multiplica arriba y abajo por √5: (10√5)/(√5 × √5) = 10√5/5 = 2√5.",
    "Para quitar la raíz del denominador, multiplica numerador y denominador por √5: 10√5/5 = 2√5. Elevar el 10 al cuadrado o dejar la raíz en el denominador no racionaliza la expresión.",
  ],
  "completing-square:a1": [
    "Divide el coeficiente 12 entre 2 para obtener 6 y eleva 6 al cuadrado: 36.",
    "El número que completa el cuadrado es la mitad del coeficiente de x, elevada al cuadrado: (12 ÷ 2)² = 6² = 36. Elevar 12 al cuadrado (144) o usar 6 a secas olvida el último paso.",
  ],
  "completing-square:a2": [
    "Completa el cuadrado: (x − 5)² − 25 + 27 = (x − 5)² + 2. El mínimo es 2.",
    "Toma la mitad de −10 (−5), eleva al cuadrado (25) y ajústalo: (x − 5)² − 25 + 27 = (x − 5)² + 2. El mínimo es la constante que queda después del cuadrado, 2; responder 27 o −25 lee un número antes de completar el cuadrado.",
  ],
};
