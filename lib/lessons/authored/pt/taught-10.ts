import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_10: Record<string, TaughtLesson> = {
  "electricity-circuits": {
    hook:
      "Duas lâmpadas idênticas e uma bateria. Ligue-as uma depois da outra: as duas ficam fracas. Agora ligue-as lado a lado, cada uma com seu próprio caminho de volta à bateria: as duas brilham como uma lâmpada sozinha.",
    why:
      "As lâmpadas não mudaram e a bateria não mudou. A diferença está no que cada lâmpada recebe. Um circuito conta uma história de energia em duas grandezas separadas: a carga circula e nunca é gasta; a energia por carga é transferida e consumida. Mantenha essas duas ideias separadas e o assunto fica simples.",
    sections: [
      {
        heading: "Corrente é carga passando, não carga gasta",
        paragraphs: [
          "Um circuito é um caminho fechado para a carga. A corrente é a taxa à qual a carga passa por um ponto. Medimos a corrente em ampères: um ampère é um coulomb por segundo.",
          "Um coulomb é uma quantidade grande de carga. A carga nunca é criada nem perdida. Assim, em um único laço, a mesma carga passa por todos os pontos. A corrente é a mesma antes e depois da lâmpada.",
          "Uma lâmpada não gasta corrente. Ela retira energia da carga que passa por ela. Por isso um amperímetro marca o mesmo valor em qualquer ponto de um circuito em série. Ele mede a corrente. As duas leituras de cada lado de um componente não são um antes e um depois. Se a corrente fosse gasta, a carga se acumularia dentro da lâmpada, o que a física não permite.",
        ],
        keyTerms: ["corrente", "carga", "ampère", "amperímetro"],
        question:
          "Uma lâmpada está em um laço em série. Como a corrente depois da lâmpada se compara com a corrente antes dela?",
        choices: [
          c(
            "É a mesma",
            true,
            "A carga se conserva, então a mesma carga passa por todos os pontos de um laço em série.",
          ),
          c(
            "É menor, porque a lâmpada gasta parte dela",
            false,
            "A lâmpada transfere energia, não carga. A corrente não é gasta.",
          ),
          c(
            "É maior, porque a lâmpada adiciona carga",
            false,
            "Uma lâmpada não cria carga; a carga se conserva.",
          ),
          c(
            "É zero depois da lâmpada",
            false,
            "O laço está fechado, então a corrente continua depois da lâmpada.",
          ),
        ],
        why: "A carga se conserva, então a corrente é a mesma em todo um laço em série.",
        rule: "A corrente é a taxa de fluxo de carga, e a carga nunca é gasta em um circuito.",
        quickGo: q("O que uma lâmpada retira da carga que passa por ela?", [
          c("Energia", true, "A lâmpada transfere energia da carga na forma de luz e calor."),
          c("Carga", false, "A carga não é gasta; a mesma carga continua pelo laço."),
          c(
            "Corrente",
            false,
            "A corrente é a taxa de fluxo de carga e permanece a mesma em série.",
          ),
          c(
            "Resistência",
            false,
            "A resistência é uma propriedade da lâmpada, não algo que a carga entrega.",
          ),
        ]),
      },
      {
        heading: "Diferença de potencial é energia por carga, e é o que se divide",
        paragraphs: [
          "A bateria dá certa quantidade de energia a cada coulomb. Quando a carga passa por um componente, parte da energia sai como luz e calor. A diferença de potencial nesse componente mede essa energia.",
          "A diferença de potencial é a energia transferida para cada coulomb que passa. Sua unidade é o volt. Um volt é um joule por coulomb, então o número e a unidade fazem parte da resposta.",
          "Em um laço em série, a carga passa por cada componente por vez. A energia por coulomb é entregue em etapas, então as diferenças de potencial se somam para dar a tensão da fonte.",
          "Em um circuito em paralelo, cada ramo fica ligado diretamente à fonte. Cada ramo recebe toda a energia por coulomb, então cada ramo tem a tensão total da fonte. A corrente então se divide, porque a carga tem mais de um caminho.",
          "Um voltímetro mede a diferença de potencial. Ele é ligado entre os terminais do componente, não em série com ele.",
        ],
        keyTerms: ["diferença de potencial", "volt", "voltímetro"],
        question:
          "Duas lâmpadas idênticas estão em série em uma fonte de 12 V. Qual é a diferença de potencial em cada lâmpada?",
        choices: [
          c(
            "6 V",
            true,
            "A tensão da fonte é dividida igualmente, então cada lâmpada recebe 12 ÷ 2 = 6 V.",
          ),
          c(
            "12 V",
            false,
            "Em série a tensão é dividida; cada lâmpada não recebe a fonte inteira.",
          ),
          c(
            "24 V",
            false,
            "As tensões somam a tensão da fonte, então cada uma é menor que 12 V, não maior.",
          ),
          c(
            "0 V",
            false,
            "As duas lâmpadas estão ligadas à fonte e cada uma recebe parte da tensão.",
          ),
        ],
        why: "Em série, as diferenças de potencial somam a tensão da fonte.",
        rule:
          "A diferença de potencial é energia por coulomb; em série ela é dividida e, em paralelo, cada ramo recebe a fonte inteira.",
        quickGo: q(
          "Duas lâmpadas estão em paralelo em uma fonte de 6 V. Qual é a diferença de potencial em cada lâmpada?",
          [
            c(
              "6 V",
              true,
              "Cada ramo em paralelo fica ligado diretamente à fonte, então cada um recebe os 6 V completos.",
            ),
            c(
              "3 V",
              false,
              "Isso valeria em série com lâmpadas idênticas, não em paralelo.",
            ),
            c(
              "12 V",
              false,
              "Ramos em paralelo não somam tensões; cada um recebe a tensão da fonte.",
            ),
            c("0 V", false, "Cada ramo está ligado à fonte."),
          ],
        ),
      },
      {
        heading: "Resistência é a oposição que determina a corrente",
        paragraphs: [
          "A resistência mede quanto um componente se opõe à corrente. Sua unidade é o ohm. Para um componente em temperatura constante, a corrente é proporcional à diferença de potencial.",
          "Proporcional significa que uma dobra quando a outra dobra. A constante nessa relação é a resistência, então a diferença de potencial é igual à corrente vezes a resistência. Reorganizar a fórmula é uma habilidade cotidiana: resistência é tensão dividida por corrente, e corrente é tensão dividida por resistência.",
          "Essa regra supõe que a temperatura permaneça a mesma. Uma lâmpada de filamento esquenta enquanto brilha, e sua resistência aumenta conforme fica mais quente. Por isso o gráfico de corrente por tensão dela é uma curva, não uma reta.",
          "Explicitar a suposição faz parte de usar a equação com honestidade. Alguns componentes quebram a suposição de propósito. Um termistor muda a resistência com a temperatura. Um diodo deixa a corrente passar em um sentido só.",
        ],
        keyTerms: ["resistência", "ohm", "termistor", "diodo"],
        question:
          "Uma fonte de 12 V empurra 3 A por um resistor. Qual é a resistência dele?",
        choices: [
          c("4 Ω", true, "R = V ÷ I = 12 V ÷ 3 A = 4 Ω."),
          c(
            "36 Ω",
            false,
            "Só multiplique se quiser a tensão a partir da corrente e da resistência; aqui divida.",
          ),
          c("0,25 Ω", false, "Isso divide a corrente pela tensão, na ordem errada."),
          c("4 V", false, "A resistência é medida em ohms, não em volts."),
        ],
        why: "Reorganize V = I R para R = V ÷ I.",
        rule:
          "V = I R vale para um componente em temperatura constante, e a resistência é medida em ohms.",
        formula: {
          notation: "V = I R",
          meaning:
            "V é a diferença de potencial em volts, I é a corrente em ampères e R é a resistência em ohms.",
          example:
            "Uma fonte de 12 V que empurra 3 A por um resistor dá R = 12 ÷ 3 = 4 Ω.",
        },
        quickGo: q("Por que o gráfico corrente–tensão de uma lâmpada de filamento é curvo?", [
          c(
            "A resistência aumenta quando ela esquenta",
            true,
            "O filamento fica mais quente, então sua resistência aumenta e o gráfico não é uma reta.",
          ),
          c(
            "A resistência dela fica constante",
            false,
            "Uma resistência constante daria uma reta passando pela origem.",
          ),
          c(
            "A tensão dela é sempre zero",
            false,
            "A lâmpada tem tensão entre seus terminais; a curva vem do aquecimento.",
          ),
          c(
            "Ela deixa de obedecer à conservação da carga",
            false,
            "A carga continua se conservando; só a suposição de temperatura constante falha.",
          ),
        ]),
      },
      {
        heading: "Série e paralelo são consequências, não convenções",
        paragraphs: [
          "Em série há um único caminho. A corrente não tem outro lugar para ir, então é a mesma em todo o laço. As resistências se somam, porque a carga é empurrada por cada obstáculo por vez.",
          "Em paralelo há vários caminhos. A corrente se divide entre eles e a resistência total diminui. Um novo caminho facilita o fluxo da carga, então um circuito em paralelo puxa mais corrente da mesma fonte.",
          "As duas regras vêm dos mesmos dois fatos. A carga se conserva em um nó. A energia por coulomb se conserva ao longo de um laço.",
          "Um aluno que consegue deduzir as regras pode começar uma questão nova que nunca viu. Um aluno que decorou “série soma” não tem um princípio para recorrer. Um circuito misto precisa das duas regras ao mesmo tempo.",
        ],
        keyTerms: ["série", "paralelo", "resistência total"],
        question:
          "Dois resistores de 6 Ω estão em série em uma fonte de 12 V. Qual é a corrente?",
        choices: [
          c("1 A", true, "Resistência total = 6 + 6 = 12 Ω; I = V ÷ R = 12 ÷ 12 = 1 A."),
          c("2 A", false, "Isso usa apenas um resistor de 6 Ω em vez dos 12 Ω totais."),
          c("0,5 A", false, "Isso usa 24 Ω, mas as resistências em série somam 12 Ω."),
          c("12 A", false, "Divida 12 V por 12 Ω; não deixe a tensão como corrente."),
        ],
        why: "Em série as resistências se somam; depois use I = V ÷ R.",
        rule:
          "Em série a corrente é a mesma e as resistências se somam; em paralelo a tensão é a mesma e as correntes se somam.",
        quickGo: q(
          "Duas lâmpadas de 3 Ω estão em paralelo em uma fonte de 6 V. Qual é a corrente total da fonte?",
          [
            c(
              "4 A",
              true,
              "Cada ramo puxa 6 ÷ 3 = 2 A, então o total é 2 + 2 = 4 A.",
            ),
            c(
              "1 A",
              false,
              "Isso usa uma resistência total de 6 Ω, mas a resistência em paralelo é menor.",
            ),
            c("2 A", false, "Essa é a corrente de um ramo, não a total."),
            c(
              "12 A",
              false,
              "Divida a tensão de cada ramo por sua resistência antes de somar.",
            ),
          ],
        ),
      },
    ],
  },
  "moles-calcs": {
    hook:
      "Não dá para contar 6,02 × 10²³ partículas uma por uma, mas dá para pesar uma amostra. O mol liga essas duas ações: é uma contagem fixa de partículas, e a massa de um mol em gramas é igual à massa molar relativa da substância.",
    why:
      "Todo cálculo químico segue o mesmo caminho: primeiro obtenha a quantidade em mols, depois use uma proporção. Uma massa, um volume de solução e uma equação balanceada não podem ser comparados diretamente. O mol dá a eles uma unidade comum e mostra qual reagente limita o produto.",
    sections: [
      {
        heading: "Um mol é uma contagem que pode ser pesada",
        paragraphs: [
          "Um mol é uma quantidade de matéria. Ele contém 6,02 × 10²³ partículas. Esse número é a constante de Avogadro. Um mol não é uma massa nem um volume: é uma contagem.",
          "A massa de um mol em gramas é igual à massa molar relativa. Um mol de carbono-12 tem 12 g, um mol de água tem cerca de 18 g e um mol de hidróxido de sódio tem 40 g. Cada amostra contém o mesmo número de unidades de fórmula.",
          "A massa molar relativa, Mᵣ, é obtida somando as massas atômicas relativas de cada átomo da fórmula. Para NaOH, Mᵣ = 23 + 16 + 1 = 40. Para CO₂, Mᵣ = 12 + 2 × 16 = 44. A massa molar M é a massa de um mol em g/mol, e n = m ÷ M.",
        ],
        keyTerms: ["mol", "constante de Avogadro", "massa molar relativa", "massa molar"],
        question: "Qual é a massa molar de CO₂? (C = 12, O = 16)",
        choices: [
          c(
            "44 g/mol",
            true,
            "Mᵣ = 12 + 2 × 16 = 44. A massa molar tem o mesmo número, com a unidade g/mol.",
          ),
          c(
            "12 g/mol",
            false,
            "12 é apenas a contribuição do carbono. Some dois átomos de oxigênio: 12 + 32 = 44.",
          ),
          c(
            "32 g/mol",
            false,
            "32 são apenas os dois átomos de oxigênio. Some o carbono: 12 + 32 = 44.",
          ),
          c(
            "28 g/mol",
            false,
            "28 é a massa molar do monóxido de carbono, CO. O dióxido de carbono tem dois oxigênios: 44.",
          ),
        ],
        why:
          "Mᵣ = 12 + 2 × 16 = 44. A massa molar tem o mesmo número, com a unidade g/mol.",
        rule:
          "Um mol é 6,02 × 10²³ partículas, e sua massa em gramas é igual à massa molar relativa; n = m ÷ M.",
        formula: {
          notation: "n = m ÷ M",
          meaning:
            "n é a quantidade em mols, m é a massa em gramas e M é a massa molar em g/mol. A massa molar relativa Mᵣ não tem unidade; M tem a unidade g/mol.",
          example:
            "NaOH: 8,0 g ÷ 40 g/mol = 0,20 mol. Conferência: 0,20 mol × 40 g/mol = 8,0 g.",
        },
        quickGo: q("Quantos mols há em 10,0 g de CaCO₃? (M = 100 g/mol)", [
          c("0,100 mol", true, "n = m ÷ M = 10,0 ÷ 100 = 0,100 mol."),
          c(
            "0,0100 mol",
            false,
            "Isso divide por 1000 em vez de 100. n = 10,0 ÷ 100 = 0,100 mol.",
          ),
          c(
            "1,00 mol",
            false,
            "Um mol de CaCO₃ tem 100 g. 10,0 g é um décimo disso, 0,100 mol.",
          ),
          c(
            "10,0 mol",
            false,
            "Isso trata gramas como mols. Divida pela massa molar 100 g/mol: 0,100 mol.",
          ),
        ]),
      },
      {
        heading: "Trabalhe em mols, depois converta de volta para a unidade pedida",
        paragraphs: [
          "A maioria das questões dá uma grandeza e pede outra. Transforme primeiro a grandeza dada em mols. Depois use a ligação química. Depois transforme a resposta na unidade pedida.",
          "Considere 8,0 g de hidróxido de sódio. Mᵣ = 40, então sua massa molar M = 40 g/mol. Assim, n = 8,0 ÷ 40 = 0,20 mol. Faça o caminho inverso: m = 0,20 × 40 = 8,0 g. O passo inverso é a conferência.",
          "Uma questão de solução dá concentração e volume em vez de massa. A concentração é a quantidade de soluto em um decímetro cúbico de solução, em mol/dm³. Um decímetro cúbico é 1000 cm³, então divida primeiro um volume em cm³ por 1000. Depois use n = c × V.",
        ],
        keyTerms: ["concentração", "decímetro cúbico", "massa molar"],
        question:
          "Qual é a quantidade em 25,0 cm³ de hidróxido de sódio 0,100 mol/dm³?",
        choices: [
          c(
            "0,00250 mol",
            true,
            "V = 25,0 ÷ 1000 = 0,0250 dm³. Depois n = c × V = 0,100 × 0,0250 = 0,00250 mol.",
          ),
          c(
            "2,50 mol",
            false,
            "Isso usa 25 dm³ em vez de 0,0250 dm³. Divida cm³ por 1000 primeiro. n = 0,00250 mol.",
          ),
          c(
            "0,250 mol",
            false,
            "Isso divide por 100 em vez de 1000. 25,0 cm³ é 0,0250 dm³, então n = 0,00250 mol.",
          ),
          c(
            "0,0250 mol",
            false,
            "0,0250 é o volume em dm³, não a quantidade. Multiplique por 0,100 mol/dm³ para obter 0,00250 mol.",
          ),
        ],
        why:
          "V = 25,0 ÷ 1000 = 0,0250 dm³. Depois n = c × V = 0,100 × 0,0250 = 0,00250 mol.",
        rule:
          "Converta a grandeza dada em mols primeiro, aplique a ligação química e depois converta para a unidade pedida.",
        formula: {
          notation: "n = c × V",
          meaning:
            "n é a quantidade em mols, c é a concentração em mol/dm³ e V é o volume em dm³. Converta cm³ em dm³ dividindo por 1000.",
          example:
            "25,0 cm³ = 0,0250 dm³. 0,100 mol/dm³ × 0,0250 dm³ = 0,00250 mol.",
        },
        quickGo: q("Qual é a massa de 0,250 mol de CaCO₃? (M = 100 g/mol)", [
          c("25,0 g", true, "m = n × M = 0,250 × 100 = 25,0 g."),
          c(
            "0,00250 g",
            false,
            "Isso divide por 100 em vez de multiplicar. m = 0,250 × 100 = 25,0 g.",
          ),
          c("250 g", false, "Isso é dez vezes maior. m = 0,250 × 100 = 25,0 g."),
          c("100 g", false, "100 g é um mol. 0,250 mol é um quarto disso, 25,0 g."),
        ]),
      },
      {
        heading: "A equação balanceada dá uma proporção em mols",
        paragraphs: [
          "Os coeficientes de uma equação balanceada dão a proporção em mols em que as partículas reagem. Em 2H₂ + O₂ → 2H₂O, dois mols de hidrogênio reagem com um mol de oxigênio para formar dois mols de água.",
          "Os coeficientes não são massas. Dois mols de H₂ têm massa de cerca de 4 g, e um mol de O₂ tem massa de cerca de 32 g. Converta cada massa em mols primeiro.",
          "A queima do propano é um exemplo completo. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Considere 4,4 g de propano, com M = 44 g/mol. Então n = 4,4 ÷ 44 = 0,10 mol. A proporção dá 0,40 mol de água. Sua massa é 0,40 × 18 = 7,2 g.",
        ],
        keyTerms: ["proporção em mols", "coeficiente", "equação balanceada"],
        question:
          "Em C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, quantos mols de água se formam a partir de 0,10 mol de propano?",
        choices: [
          c(
            "0,40 mol",
            true,
            "A proporção em mols é 1 propano : 4 água. 0,10 mol × 4 = 0,40 mol de água.",
          ),
          c(
            "0,10 mol",
            false,
            "Essa é a quantidade de propano. A equação dá 4 de água para cada 1 de propano, então é 0,40 mol.",
          ),
          c(
            "0,30 mol",
            false,
            "O coeficiente da água é 4, não 3. 0,10 × 4 = 0,40 mol.",
          ),
          c(
            "0,020 mol",
            false,
            "Isso divide pela proporção em vez de multiplicar. 0,10 × 4 = 0,40 mol.",
          ),
        ],
        why:
          "A proporção em mols é 1 propano : 4 água. 0,10 mol × 4 = 0,40 mol de água.",
        rule:
          "Use os coeficientes da equação balanceada como proporção em mols, nunca como proporção de massas.",
        formula: {
          notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
          meaning:
            "Os coeficientes dão a proporção em mols: 1 mol de propano : 5 mol de oxigênio : 3 mol de dióxido de carbono : 4 mol de água.",
          example:
            "4,4 g C₃H₈ ÷ 44 g/mol = 0,10 mol. 0,10 × 4 = 0,40 mol H₂O. 0,40 × 18 = 7,2 g.",
        },
        quickGo: q(
          "Qual massa de dióxido de carbono se forma a partir de 0,30 mol? (M = 44 g/mol)",
          [
            c("13,2 g", true, "m = n × M = 0,30 × 44 = 13,2 g."),
            c(
              "0,0068 g",
              false,
              "Isso divide por 44 em vez de multiplicar. m = 0,30 × 44 = 13,2 g.",
            ),
            c(
              "1,32 g",
              false,
              "Isso multiplica por 4,4 em vez de 44. m = 0,30 × 44 = 13,2 g.",
            ),
            c(
              "44 g",
              false,
              "44 g é um mol. 0,30 mol é menos que um mol, então a massa é 13,2 g.",
            ),
          ],
        ),
      },
      {
        heading: "O reagente limitante acaba primeiro",
        paragraphs: [
          "Os reagentes muitas vezes não são fornecidos na proporção exata. Um deles é consumido primeiro. Esse reagente é o reagente limitante. Ele limita a quantidade de produto. O outro reagente está em excesso.",
          "Divida a quantidade de cada reagente pelo seu coeficiente. O menor quociente indica o reagente limitante. Para 2H₂ + O₂ → 2H₂O com 4,0 mol de H₂ e 1,0 mol de O₂, o hidrogênio dá 4,0 ÷ 2 = 2,0 e o oxigênio dá 1,0 ÷ 1 = 1,0. O oxigênio tem o menor quociente, então ele limita a reação.",
          "O produto é 2,0 mol de água, e sobram 2,0 mol de hidrogênio. Depois de encontrar o reagente limitante, use a quantidade dele com a proporção. Não use a quantidade em excesso como se toda ela tivesse reagido.",
        ],
        keyTerms: ["reagente limitante", "excesso", "quociente"],
        question:
          "Em 2H₂ + O₂ → 2H₂O com 4,0 mol de H₂ e 1,0 mol de O₂, qual reagente é limitante?",
        choices: [
          c(
            "Oxigênio",
            true,
            "Divida cada quantidade pelo seu coeficiente: H₂ dá 4,0 ÷ 2 = 2,0, O₂ dá 1,0 ÷ 1 = 1,0. O menor quociente é o do oxigênio, então o oxigênio limita a reação.",
          ),
          c(
            "Hidrogênio",
            false,
            "O hidrogênio dá 4,0 ÷ 2 = 2,0 e o oxigênio dá 1,0 ÷ 1 = 1,0. O oxigênio tem o menor quociente, então é limitante.",
          ),
          c(
            "Água",
            false,
            "A água é um produto, não um reagente. O reagente limitante é o oxigênio.",
          ),
          c(
            "Nenhum é limitante",
            false,
            "As quantidades não estão na proporção 2:1. O oxigênio acaba primeiro, então é limitante.",
          ),
        ],
        why:
          "Divida cada quantidade pelo seu coeficiente: H₂ dá 4,0 ÷ 2 = 2,0, O₂ dá 1,0 ÷ 1 = 1,0. O menor quociente é o do oxigênio, então ele limita a reação.",
        rule:
          "O reagente limitante tem o menor valor de quantidade dividida pelo coeficiente, e ele limita o produto.",
        formula: {
          notation: "limitante = menor (mols ÷ coeficiente)",
          meaning:
            "Divida os mols de cada reagente pelo seu coeficiente na equação balanceada. O menor quociente identifica o reagente limitante.",
          example: "H₂: 4,0 ÷ 2 = 2,0; O₂: 1,0 ÷ 1 = 1,0. O oxigênio é limitante.",
        },
        quickGo: q(
          "Quantos mols de água se formam a partir de 2,0 mol de H₂ e 2,0 mol de O₂?",
          [
            c(
              "2,0 mol",
              true,
              "H₂ dá 2,0 ÷ 2 = 1,0 e O₂ dá 2,0 ÷ 1 = 2,0. O hidrogênio é limitante. A proporção dá 2,0 ÷ 2 × 2 = 2,0 mol de água.",
            ),
            c(
              "4,0 mol",
              false,
              "Isso supõe que todo o oxigênio reaja. O hidrogênio é limitante: 2,0 mol de H₂ formam 2,0 mol de H₂O.",
            ),
            c(
              "1,0 mol",
              false,
              "Isso usa apenas um hidrogênio por água. A equação precisa de dois H₂ por O₂, dando 2,0 mol de água.",
            ),
            c(
              "3,0 mol",
              false,
              "Isso soma os reagentes em vez de usar o reagente limitante. 2,0 mol de H₂ dão 2,0 mol de água.",
            ),
          ],
        ),
      },
      {
        heading: "Confira a unidade, a ordem de grandeza e o cálculo inverso",
        paragraphs: [
          "Três conferências pegam a maioria dos erros com mols. Primeiro, a unidade: gramas ÷ massa molar dá mols, concentração × volume em dm³ dá mols e mols × massa molar dá gramas. Segundo, o tamanho: alguns gramas de um composto costumam ser uma fração de mol. Terceiro, o inverso: multiplique a resposta de volta e veja se o valor inicial retorna.",
          "Mantenha a conversão de volume fora da proporção. Mudar 25,0 cm³ para 0,0250 dm³ é um passo de medição. Aplicar os coeficientes é um passo químico.",
          "Arredonde só no final e dê a unidade que a questão pede. Uma resposta de concentração precisa de mol/dm³, uma resposta de massa precisa de gramas e uma resposta de quantidade precisa de mols. Por último, pergunte se a resposta faz sentido químico: uma reação não pode formar mais produto do que o reagente limitante permite.",
        ],
        keyTerms: ["massa molar", "concentração", "reagente limitante"],
        question:
          "Um aluno calcula 0,0025 para uma quantidade em mols, mas não escreve a unidade. Por que a unidade é necessária?",
        choices: [
          c(
            "Sem a unidade, o número poderia ser massa, volume ou quantidade",
            true,
            "A unidade diz o que o número mede. 0,0025 mol é uma quantidade, enquanto 0,0025 g é uma massa e 0,0025 dm³ é um volume.",
          ),
          c(
            "Unidades não importam na química",
            false,
            "As unidades importam porque mostram qual grandeza foi medida. Sem elas, o número é ambíguo.",
          ),
          c(
            "A unidade muda o número",
            false,
            "A unidade não muda o número; ela indica o que o número mede.",
          ),
          c(
            "Uma unidade transforma a resposta em proporção",
            false,
            "Uma proporção não tem unidade. Mols, gramas e dm³ são unidades de quantidade, massa e volume.",
          ),
        ],
        why:
          "A unidade diz o que o número mede. 0,0025 mol é uma quantidade, enquanto 0,0025 g é uma massa e 0,0025 dm³ é um volume.",
        rule:
          "Confira a unidade, a ordem de grandeza e o cálculo inverso, e arredonde só no final.",
        quickGo: q("Qual cálculo dá mols a partir de uma massa?", [
          c(
            "Gramas ÷ massa molar",
            true,
            "n = m ÷ M. Gramas divididos por gramas por mol deixam mols.",
          ),
          c(
            "Gramas × massa molar",
            false,
            "Multiplicar dá gramas ao quadrado por mol, não mols. Divida a massa pela massa molar.",
          ),
          c(
            "Mols × massa molar",
            false,
            "Isso dá massa em gramas. Para obter mols a partir da massa, divida pela massa molar.",
          ),
          c(
            "Concentração ÷ volume",
            false,
            "Isso dá mol/dm⁶, não mols. Mols = concentração × volume.",
          ),
        ]),
      },
    ],
  },
};
