import type { SpanishFeedbackPair } from "./assessment-feedback-1";

/** Round-13 Spanish item feedback, batch 2: factors, decimals, percentages, order of operations and algebra. */
export const ES_ASSESSMENT_FEEDBACK_2: Record<string, SpanishFeedbackPair> = {
  "factors-primes:a4": [
    "Los divisores de 9 son 1, 3 y 9, y los de 12 son 1, 2, 3, 4, 6 y 12. Los que están en las dos listas son 1 y 3.",
    "Un divisor común debe dividir a 9 y a 12 a la vez. El 9 divide a 9 pero no a 12, y el 2 divide a 12 pero no a 9, así que no se incluyen. Solo quedan 1 y 3.",
  ],
  "decimals:a1": [
    "Multiplica las cifras: 3 × 2 = 6. Cada factor tiene un decimal, así que la respuesta lleva dos decimales: 0.06.",
    "El producto de 0.3 y 0.2 es menor que cada factor: 3 × 2 = 6 con dos cifras decimales da 0.06. Si escribes 0.6 (un decimal) o 6 (ninguno), colocas mal la coma decimal; se suman los decimales de los dos factores.",
  ],
  "percentages:a1": [
    "18% de 50 = 0.18 × 50 = 9. (También: 10% es 5 y 8% es 4; 5 + 4 = 9.)",
    "El porcentaje es una parte de 50, no una cantidad que se suma: 18% de 50 es 9, no 68. Multiplica 50 por 0.18 o suma 10% (5) y 8% (4); el resultado es menor que 50.",
  ],
  "percentages:a4": [
    "£68 es el 85% del precio original, porque se descontó el 15%. Precio original = 68 ÷ 0.85 = £80. Comprobación: 80 × 0.85 = 68.",
    "El precio con descuento no es el 100%: es el 85% del original. Sumar el 15% de £68 (£10.20) da £78.20, que es demasiado poco porque el descuento se calculó sobre £80. Divide 68 entre 0.85 para obtener £80.",
  ],
  "order-ops:a1": [
    "La división va antes que la suma: 6 ÷ 2 = 3, y 4 + 3 = 7.",
    "El resultado 5 sale de sumar primero 4 + 6: la división tiene prioridad sobre la suma. Haz primero 6 ÷ 2 = 3 y después 4 + 3 = 7.",
  ],
  "order-ops:a3": [
    "Primero la potencia: 2² = 4. Después la multiplicación: 3 × 4 = 12. Por último la suma: 5 + 12 = 17.",
    "Elevar al cuadrado solo el 2, no el 3: 2² = 4. Si sumas antes de multiplicar o haces 3², obtienes otro número. El orden es potencia, multiplicación y suma: 5 + 12 = 17.",
  ],
  "indices-intro:a2": [
    "Multiplica los coeficientes (4 × 3 = 12) y suma los exponentes de la misma base (2 + 5 = 7): 12x⁷.",
    "En un producto, las potencias de la misma base se suman: x² × x⁵ = x⁷, no x¹⁰. Además, los coeficientes se multiplican (4 × 3 = 12), no se suman. El resultado es 12x⁷.",
  ],
  "indices-intro:a3": [
    "27^(2/3) significa raíz cúbica y después cuadrado: 27^(1/3) = 3 y 3² = 9.",
    "El denominador 3 es la raíz cúbica y el numerador 2 es el cuadrado: primero 27^(1/3) = 3 y después 3² = 9. Multiplicar 27 por 2/3 o calcular 27² = 729 no aplica la definición del exponente fraccionario.",
  ],
  "algebra-expressions:a2": [
    "Agrupa por familias: 8x − 3x = 5x y 5 + 2 = 7. Resultado: 5x + 7.",
    "Los términos con x se agrupan aparte de los números: 8x − 3x = 5x y 5 + 2 = 7. Si escribes 11x + 7 has sumado 8 y 3 en lugar de restar; 5x + 5 + 2 está sin terminar.",
  ],
  "algebra-expressions:a3": [
    "Multiplica el 4 por cada término del paréntesis: 4 × 2x = 8x y 4 × (−3) = −12. Resultado: 8x − 12.",
    "El 4 multiplica a los dos términos: 4 × 2x = 8x y 4 × (−3) = −12. Escribir 8x − 3 olvida multiplicar el −3; escribir 8x + 12 pierde el signo negativo.",
  ],
  "algebra-expand:a1": [
    "Multiplica todos los términos: x² − 3x + 7x − 21 = x² + 4x − 21.",
    "Multiplica cada término del primer paréntesis por cada término del segundo: x² − 3x + 7x − 21. Los términos cruzados se suman a +4x. Si das x² − 21 te faltan los términos con x; x² + 21 tiene mal el signo de 7 × (−3).",
  ],
  "algebra-expand:a3": [
    "25x² − 49 es una diferencia de cuadrados: (5x)² − 7² = (5x + 7)(5x − 7).",
    "Los dos términos son cuadrados: (5x)² y 7². Una diferencia de cuadrados se factoriza como suma por diferencia: (5x + 7)(5x − 7). (5x − 7)² no sirve porque al desarrollarlo aparece un término −70x.",
  ],
};
