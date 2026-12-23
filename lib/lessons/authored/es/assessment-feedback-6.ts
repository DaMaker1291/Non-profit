import type { SpanishFeedbackPair } from "./assessment-feedback-1";

/** Round-13 Spanish item feedback, batch 6: inequalities, simultaneous equations, functions, trigonometry and circle theorems. */
export const ES_ASSESSMENT_FEEDBACK_6: Record<string, SpanishFeedbackPair> = {
  "inequalities:a1": [
    "Divide los dos miembros entre −5 y cambia el signo: −5x ≥ 20 se convierte en x ≤ −4.",
    "Al dividir una desigualdad entre un número negativo, el signo se invierte: −5x ≥ 20 da x ≤ −4. Si mantienes ≥, obtienes x ≥ −4, pero prueba x = −5: 25 ≥ 20 es cierto, así que la solución debe incluir valores menores que −4.",
  ],
  "inequalities:a3": [
    "Resuelve la cadena: resta 3 (−4 ≤ 2x < 6), divide entre 2 (−2 ≤ x < 3). Los enteros −2, −1, 0, 1 y 2 son 5 valores.",
    "Opera en las tres partes: −1 − 3 = −4 y 9 − 3 = 6, así que −4 ≤ 2x < 6 y −2 ≤ x < 3. Cuenta los enteros desde −2 hasta 3 sin incluirlo: 5 valores. Incluir el 3 o empezar en −1 da un número equivocado.",
  ],
  "simultaneous:a1": [
    "Suma las ecuaciones: y y −y se anulan y queda 2x = 14, así que x = 7. Sustituyendo en x + y = 12, y = 5. Comprobación: 7 + 5 = 12 y 7 − 5 = 2.",
    "Sumar elimina la y porque +y y −y se cancelan: 2x = 14 y x = 7. Después sustituye para hallar y = 5 y comprueba las dos ecuaciones. Si restas, eliminas la x (2y = 10, y = 5) y aún tienes que sustituir para hallar x = 7; los errores de signo al eliminar son el fallo habitual.",
  ],
  "simultaneous:a3": [
    "Sustituye y = x + 2 en 2x + y = 11: 3x + 2 = 11, luego 3x = 9, x = 3 y y = 5.",
    "Cambia la y por x + 2 en la segunda ecuación: 2x + x + 2 = 11, así que 3x = 9 y x = 3. Después y = 3 + 2 = 5. Sustituir en la ecuación equivocada u olvidar sumar el 2 da otra x.",
  ],
  "functions:a1": [
    "Sustituye cada valor: f(3) = 4 × 3 − 1 = 11 y f(−1) = 4 × (−1) − 1 = −5.",
    "Cambia la x por el valor indicado: 4 × 3 − 1 = 11 y 4 × (−1) − 1 = −5. Olvidar que 4 × (−1) es negativo o elevar la entrada al cuadrado da un resultado equivocado para f(−1).",
  ],
  "functions:a3": [
    "(a) El denominador no puede ser cero, así que x ≠ 5. (b) La raíz necesita una expresión no negativa: x + 3 ≥ 0, es decir, x ≥ −3.",
    "En (a), resuelve x − 5 = 0 para hallar el valor excluido x = 5. En (b), lo de dentro de la raíz debe ser al menos cero: x + 3 ≥ 0, así que x ≥ −3. Escribir x ≤ −3 invierte la desigualdad; ignorar la restricción deja el dominio incompleto.",
  ],
  "trig-ratios:a1": [
    "Con hipotenusa 20 cm: opuesto = 20 × sen 28° ≈ 9,39 cm y adyacente = 20 × cos 28° ≈ 17,66 cm.",
    "Usa SOH y CAH con la hipotenusa: opuesto = 20 sen 28° ≈ 9,39 cm y adyacente = 20 cos 28° ≈ 17,66 cm. Cambiar seno por coseno o usar la tangente sin la hipotenusa da lados equivocados; comprueba que el opuesto es el lado más corto aquí.",
  ],
  "trig-ratios:a3": [
    "tan θ = opuesto ÷ adyacente = 9/40 = 0,225. Para hallar el ángulo, usa la tangente inversa en grados: θ ≈ 12,68°.",
    "TOA da tan θ = 9/40 = 0,225. La tangente inversa (tan⁻¹) en modo grados convierte ese número en el ángulo: θ ≈ 12,68°. Dividir 40 entre 9 da 79,7° y olvidar la inversa deja 0,225, que no es un ángulo.",
  ],
  "trig-identity:a1": [
    "cos²θ = 1 − sen²θ = 1 − 49/625 = 576/625, así que cos θ = 24/25 (positivo porque θ es agudo). Después tan θ = sen θ ÷ cos θ = (7/25) ÷ (24/25) = 7/24.",
    "Usa sen²θ + cos²θ = 1: cos²θ = 1 − 49/625 = 576/625, así que cos θ = 24/25 para un ángulo agudo. Después tan θ = sen θ ÷ cos θ = 7/24. Un coseno negativo o tan θ = 24/7 sale de un cuadrante equivocado o de dividir coseno entre seno.",
  ],
  "trig-identity:a3": [
    "El ángulo de referencia es 60°. El coseno es negativo en el segundo y tercer cuadrante: θ = 180° − 60° = 120° o θ = 180° + 60° = 240°.",
    "Halla el ángulo de referencia con cos 60° = 1/2. El coseno es negativo en el segundo y tercer cuadrante, así que θ = 180° − 60° = 120° y θ = 180° + 60° = 240°. Dar solo 60° o 300° usa el signo contrario; dar solo 120° omite la segunda solución.",
  ],
  "circle-theorems:a1": [
    "El ángulo central es el doble del ángulo de la circunferencia en el mismo arco: 146° = 2 × ∠ACB, así que ∠ACB = 73°.",
    "∠AOB (centro) = 2 × ∠ACB (circunferencia), así que divide 146° entre 2 para obtener 73°. Duplicar a 292° aplica el teorema al revés; el ángulo de la circunferencia es el menor.",
  ],
  "circle-theorems:a3": [
    "Los ángulos opuestos de un cuadrilátero cíclico suman 180°: 4x + 2x + 30 = 180, así que 6x = 150 y x = 25. Los ángulos son 4 × 25 = 100° y 2 × 25 + 30 = 80°.",
    "Los ángulos opuestos de un cuadrilátero cíclico suman 180: 4x + (2x + 30) = 180. Resuelve 6x = 150, x = 25, y sustituye: 100° y 80°, que suman 180°. Igualar la suma a 360 u olvidar el +30 da una x equivocada.",
  ],
};
