import type { PortugueseFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Portuguese item feedback, batch 2: circuits, chemical calculations, energy, cells, sound and ratio. */
export const PT_ASSESSMENT_FEEDBACK_2: Record<string, PortugueseFeedbackPair> = {
  "electricity-circuits:a2": [
    "Em série, R total = 4 + 8 = 12 Ω. I = U / R = 12 / 12 = 1 A. Em cada resistência, U = RI: 4 Ω → 4 V e 8 Ω → 8 V; 4 + 8 = 12 V.",
    "Em série, as resistências somam-se (12 Ω) e a corrente é a mesma em todas: I = 12 ÷ 12 = 1 A. Depois U = RI dá 4 V e 8 V. Dividir 12 V por cada resistência em separado aplica a tensão toda a cada uma e as quedas já não somam 12 V.",
  ],
  "moles-calcs:a1": [
    "n = massa ÷ massa molar = 5,0 g ÷ 100 g/mol = 0,050 mol.",
    "Divide a massa pela massa molar: 5,0 g ÷ 100 g/mol = 0,050 mol. Multiplicar daria 500; a unidade mol indica que é preciso dividir.",
  ],
  "moles-calcs:a2": [
    "40,0 cm³ = 0,0400 dm³. Depois n = c × V = 0,250 × 0,0400 = 0,0100 mol.",
    "Converte primeiro o volume em dm³: 40,0 ÷ 1 000 = 0,0400 dm³. Depois n = cV = 0,250 × 0,0400 = 0,0100 mol. Usar 40,0 diretamente torna o resultado 1 000 vezes maior.",
  ],
  "moles-calcs:a5": [
    "m = n × M = 0,25 × 44 = 11 g.",
    "A massa é o número de mols multiplicado pela massa molar: 0,25 × 44 = 11 g. Dividir 0,25 por 44 dá um número minúsculo e com unidade errada.",
  ],
  "equations-stoich:a2": [
    "8,8 g de propano = 8,8 ÷ 44 = 0,2 mol. A equação dá 3 mol de CO₂ por mol de propano: 0,2 × 3 = 0,6 mol. Com M(CO₂) = 44 g/mol: 0,6 × 44 = 26,4 g.",
    "Converte primeiro em mols: 8,8 ÷ 44 = 0,2 mol. A razão da equação é 3 mol de CO₂ por 1 mol de propano, logo formam-se 0,6 mol, não 0,2. Multiplica então por 44: 0,6 × 44 = 26,4 g.",
  ],
  "equations-stoich:a3": [
    "32 g de metano = 32 ÷ 16 = 2 mol. A equação dá 1 mol de CO₂ por mol de CH₄, logo 2 mol. Depois 2 × 44 = 88 g.",
    "Converte o metano em mols (32 ÷ 16 = 2 mol). A razão é 1:1, por isso formam-se 2 mol de CO₂; multiplicar por 44 dá 88 g. Multiplicar outra vez por 2 (176 g) ou fazer 32 × 44 esquece converter em mols e usar a razão.",
  ],
  "energy-changes:a1": [
    "Ligações quebradas: 436 + 193 = 629 kJ/mol. Ligações formadas: 2 × 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol (exotérmica).",
    "Usa ΔH = energia das ligações quebradas − energia das ligações formadas: (436 + 193) − (2 × 366) = 629 − 732 = −103 kJ/mol. Inverter a subtração dá +103; o sinal negativo indica que se liberta energia. Esquecer o 2 dos dois H–Br erra o valor.",
  ],
  "energy-changes:a2": [
    "q = m c ΔT = 50,0 × 4,18 × 4,0 = 836 J.",
    "Multiplica a massa em gramas, o calor específico e a variação de temperatura: 50,0 × 4,18 × 4,0 = 836 J. Esquecer o 4,0 ou converter a massa em kg antes de usar 4,18 J/g °C dá um resultado errado; a unidade é J, não kJ.",
  ],
  "cells:a3": [
    "A mitocôndria liberta a energia da glucose pela respiração celular.",
    "É na mitocôndria que ocorre a respiração celular que liberta energia da glucose. O núcleo guarda as instruções e não liberta energia; nomear outro organelo muda a função.",
  ],
  "photosynthesis:a5": [
    "Acima de 20 unidades a luz já não limita: a velocidade não sobe mais. Outro fator, como a concentração de CO₂ ou a temperatura, fixa o patamar; mais luz não pode aumentar a velocidade global.",
    "A parte plana significa que a variável do eixo (a luz) deixou de ser o fator limitante. Nomeia outro fator (CO₂ ou temperatura) e explica que está saturado ou é escasso. Dizer que mais luz aumenta a velocidade contradiz o patamar do gráfico.",
  ],
  "sound-acoustics:a1": [
    "O som faz a ida e volta: 340 × 0,8 = 272 m. A distância à parede é metade: 136 m.",
    "O eco vai até à parede e regressa: 340 × 0,8 = 272 m é o percurso total. Divide por 2 para obter a distância à parede: 136 m. Dar 272 m esquece o regresso.",
  ],
  "sound-acoustics:a2": [
    "De v = fλ, λ = v ÷ f = 340 ÷ 250 = 1,36 m.",
    "Reescreve v = fλ como λ = v ÷ f: 340 ÷ 250 = 1,36 m. Multiplicar 340 × 250 dá um número enorme; o comprimento de onda é a distância percorrida num ciclo e tem de ser pequeno.",
  ],
  "circle-area-arc:a1": [
    "O setor é 60/360 = 1/6 do círculo inteiro: (1/6) × πr² = (1/6) × 36π = 6π cm².",
    "Usa a fração do ângulo: 60/360 = 1/6 da área do círculo. (1/6) × 36π = 6π cm². Usar a fórmula do perímetro (12π) ou esquecer a fração dá uma área errada.",
  ],
  "circle-area-arc:a2": [
    "Comprimento do arco = (60/360) × 2πr = (1/6) × 12π = 2π cm.",
    "A fração é a mesma 1/6, mas agora sobre o perímetro 2πr = 12π: 12π ÷ 6 = 2π cm. Usar πr² (a área do setor) em vez do perímetro confunde as duas fórmulas.",
  ],
  "work-power:a1": [
    "O peso é 5 × 9,8 = 49 N. Trabalho = força × distância = 49 × 2,0 = 98 J.",
    "Calcula primeiro o peso com g: 5 × 9,8 = 49 N. Depois multiplica pela altura: 49 × 2,0 = 98 J. Usar a massa 5 kg como força esquece multiplicar por 9,8; a unidade de trabalho é o joule (J).",
  ],
  "work-power:a2": [
    "P = W ÷ t = 900 J ÷ 6,0 s = 150 W.",
    "A potência é a energia transferida dividida pelo tempo: 900 ÷ 6,0 = 150 W. Multiplicar 900 × 6 dá um número grande demais; a unidade de potência é o watt (W).",
  ],
  "work-power:a4": [
    "Rendimento = saída útil ÷ entrada total = 375 ÷ 500 = 0,75 (ou 75%), e 0,75 < 1 porque parte da energia se perde.",
    "Divide a saída útil pela entrada total: 375 ÷ 500 = 0,75. O rendimento é sempre menor que 1 (ou 100%) porque a energia útil não pode exceder a que entra. Inverter a fração (500/375) dá mais de 1, o que é impossível.",
  ],
  "addition:a1": [
    "6 + 8 = 14: escreve 4 e leva 1 dezena. 7 + 4 + 1 = 12 dezenas. Resultado: 124.",
    "Nas unidades, 6 + 8 = 14: escreve 4 e passa 1 para as dezenas. Depois 7 + 4 + 1 = 12: o resultado é 124. Esquecer o que se leva dá 114; fazer 76 + 8 = 84 esquece o 40.",
  ],
  "subtraction:a1": [
    "400 − 86: pede uma centena (10 dezenas) e depois uma dezena (10 unidades). 10 − 6 = 4; 9 − 8 = 1; 3 − 0 = 3. Resultado: 314.",
    "Nas unidades não podes fazer 0 − 6, por isso pedes emprestado: 400 fica com 3 centenas, 9 dezenas e 10 unidades. Então 10 − 6 = 4 e 9 − 8 = 1; sobra 314. Escrever 6 em 0 − 6 ou esquecer de retirar o empréstimo erra o resultado.",
  ],
  "division:a1": [
    "252 ÷ 7: 25 dezenas ÷ 7 = 3 dezenas e sobram 4 dezenas; 42 unidades ÷ 7 = 6. Resultado: 36.",
    "Reparte centenas e dezenas: 252 são 25 dezenas. 25 ÷ 7 = 3 dezenas e sobram 4 dezenas, que passam a 40 unidades: 42 ÷ 7 = 6. Resultado 36. Se abandonares o resto das dezenas em vez de o converter em unidades, o resultado fica errado.",
  ],
  "division:a4": [
    "263 ÷ 6: 26 dezenas ÷ 6 = 4 dezenas (resto 2); 23 unidades ÷ 6 = 3 e sobram 5. Quociente 43, resto 5. Verificação: 43 × 6 + 5 = 263.",
    "Reparte as dezenas (26 ÷ 6 = 4, sobram 2 dezenas que dão 23 unidades) e as unidades (23 ÷ 6 = 3, resto 5). Quociente 43 e resto 5. O resto tem de ser menor que o divisor 6; se obtiveres 8, ainda cabe mais um 6.",
  ],
  "ratio:a1": [
    "Divide as duas partes por 15: 45 ÷ 15 = 3 e 60 ÷ 15 = 4. A razão é 3 : 4.",
    "Para simplificar tens de dividir as duas partes pelo mesmo número, aqui 15: 45 : 60 = 3 : 4. Subtrair uma parte da outra ou dividir só uma muda o valor da razão.",
  ],
  "ratio:a3": [
    "5 + 4 = 9 partes iguais. Uma parte é 72 ÷ 9 = 8. Então 5 × 8 = 40 e 4 × 8 = 32.",
    "Soma os termos da razão (5 + 4 = 9), divide 72 por 9 para achar uma parte (8) e multiplica: 40 e 32. Dividir 72 por 5 ou por 4 em separado dá partes que não somam 72.",
  ],
};
