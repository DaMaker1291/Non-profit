import type { SpanishFeedbackPair } from "./assessment-feedback-1";

/** Round-13 Spanish item feedback, batch 4: circuits, moles, energy, cells, photosynthesis and sound. */
export const ES_ASSESSMENT_FEEDBACK_4: Record<string, SpanishFeedbackPair> = {
  "electricity-circuits:a2": [
    "En serie, R total = 4 + 8 = 12 Ω. I = V / R = 12 / 12 = 1 A. En cada resistencia: V = IR, 4 Ω → 4 V y 8 Ω → 8 V; 4 + 8 = 12 V.",
    "En serie las resistencias se suman (12 Ω) y la corriente es la misma en las dos: I = 12 ÷ 12 = 1 A. Después V = IR da 4 V y 8 V. Si divides 12 V entre cada resistencia por separado, usas la tensión completa en cada una y las caídas no suman 12 V.",
  ],
  "moles-calcs:a1": [
    "n = masa ÷ masa molar = 5.0 g ÷ 100 g/mol = 0.050 mol.",
    "Divide la masa entre la masa molar: 5.0 g ÷ 100 g/mol = 0.050 mol. Multiplicar da 500; la unidad mol indica que hay que dividir.",
  ],
  "moles-calcs:a2": [
    "40.0 cm³ = 0.0400 dm³. Después n = c × V = 0.250 × 0.0400 = 0.0100 mol.",
    "Convierte el volumen a dm³ primero: 40.0 ÷ 1 000 = 0.0400 dm³. Después n = cV = 0.250 × 0.0400 = 0.0100 mol. Usar 40.0 directamente hace que el resultado sea 1 000 veces mayor.",
  ],
  "moles-calcs:a5": [
    "m = n × M = 0.25 × 44 = 11 g.",
    "La masa es moles por masa molar: 0.25 × 44 = 11 g. Dividir 0.25 entre 44 da un número diminuto y con unidad equivocada; 44 g/mol × 0.25 mol da gramos.",
  ],
  "equations-stoich:a2": [
    "8.8 g de propano son 8.8 ÷ 44 = 0.2 mol. La ecuación da 3 mol de CO₂ por mol de propano: 0.2 × 3 = 0.6 mol. Como M(CO₂) = 44 g/mol, 0.6 × 44 = 26.4 g.",
    "Convierte primero a moles: 8.8 ÷ 44 = 0.2 mol. La razón de la ecuación es 3 moles de CO₂ por 1 de propano, así que se producen 0.6 mol, no 0.2. Después multiplica por 44: 0.6 × 44 = 26.4 g.",
  ],
  "equations-stoich:a3": [
    "32 g de metano son 32 ÷ 16 = 2 mol. La ecuación da 1 mol de CO₂ por mol de CH₄, así que se forman 2 mol. Después 2 × 44 = 88 g.",
    "Convierte el metano a moles (32 ÷ 16 = 2 mol). La razón es 1:1, así que se producen 2 mol de CO₂; multiplicar por 44 da 88 g. Multiplicar por 2 otra vez (176 g) o multiplicar 32 × 44 olvida convertir a moles y usar la razón.",
  ],
  "energy-changes:a1": [
    "Enlaces rotos: 436 + 193 = 629 kJ/mol. Enlaces formados: 2 × 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol (exotérmica).",
    "Usa ΔH = energía de enlaces rotos − energía de enlaces formados: (436 + 193) − (2 × 366) = 629 − 732 = −103 kJ/mol. Invertir la resta da +103; el signo negativo indica que se libera energía. Olvidar el 2 de los dos H–Br da un valor incorrecto.",
  ],
  "energy-changes:a2": [
    "q = m c ΔT = 50.0 × 4.18 × 4.0 = 836 J.",
    "Multiplica masa en gramos, calor específico y cambio de temperatura: 50.0 × 4.18 × 4.0 = 836 J. Olvidar el 4.0 o convertir la masa a kilogramos antes de usar 4.18 J/g °C da un resultado equivocado; la unidad es J, no kJ.",
  ],
  "cells:a3": [
    "La mitocondria libera la energía de la glucosa mediante la respiración celular.",
    "La mitocondria es donde ocurre la respiración celular que libera energía de la glucosa. El núcleo guarda instrucciones y no libera energía; nombrar otro orgánulo cambia la función.",
  ],
  "photosynthesis:a5": [
    "Por encima de 20 unidades la luz ya no limita: la velocidad no sube más. Otro factor, como la concentración de CO₂ o la temperatura, está limitando y la meseta marca ese tope; más luz no puede aumentar la velocidad global.",
    "La sección plana significa que la variable del eje (la luz) ha dejado de ser el factor limitante. Nombra otro factor (CO₂ o temperatura) y explica que está saturado o escaso. Decir que más luz aumenta la velocidad contradice la meseta de la gráfica.",
  ],
  "sound-acoustics:a1": [
    "El sonido recorre ida y vuelta: 340 × 0.8 = 272 m. La distancia a la pared es la mitad: 136 m.",
    "El eco viaja hasta la pared y vuelve, así que 340 × 0.8 = 272 m es el recorrido total. Divide entre 2 para obtener la distancia a la pared: 136 m. Dar 272 m olvida el viaje de vuelta.",
  ],
  "sound-acoustics:a2": [
    "De v = fλ, λ = v ÷ f = 340 ÷ 250 = 1.36 m.",
    "Reordena v = fλ como λ = v ÷ f: 340 ÷ 250 = 1.36 m. Multiplicar 340 × 250 da un número enorme; la longitud de onda es la distancia que recorre el sonido en un ciclo y debe ser pequeña.",
  ],
  "circle-area-arc:a1": [
    "El sector es 60/360 = 1/6 del círculo completo: (1/6) × πr² = (1/6) × 36π = 6π cm².",
    "Usa la fracción del ángulo: 60/360 = 1/6 del área del círculo. (1/6) × 36π = 6π cm². Emplear la fórmula de la circunferencia (12π) o no aplicar la fracción da un área equivocada.",
  ],
  "circle-area-arc:a2": [
    "Longitud del arco = (60/360) × 2πr = (1/6) × 12π = 2π cm.",
    "La fracción es la misma 1/6, pero ahora sobre la circunferencia 2πr = 12π: 12π ÷ 6 = 2π cm. Usar πr² (el área del sector) en lugar de la circunferencia confunde las dos fórmulas.",
  ],
};
