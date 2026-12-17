import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const PORTUGUESE_TAUGHT_11: Record<string, TaughtLesson> = {
  "equations-stoich": {
    hook:
      "Um fogão a gás queima metano com uma chama azul limpa. Uma caldeira com defeito queima o mesmo metano com uma chama amarela. Essa chama produz monóxido de carbono, um gás que pode matar pessoas enquanto dormem. O combustível é o mesmo, mas o ar que chega à chama não é. A quantidade de oxigênio mudou o produto.",
    why:
      "A química tem uma afirmação central sobre os átomos: uma reação nunca os cria nem os destrói, apenas os reorganiza. Uma equação química precisa registrar essa conservação. Quando o registro está correto, a equação também diz quanto de cada substância é necessário e quanto é produzido.",
    sections: [
      {
        heading: "Uma equação química balanceada registra a conservação dos átomos",
        paragraphs: [
          "Uma equação química balanceada mostra a mesma quantidade de átomos de cada elemento antes e depois da reação. Os átomos apenas se reorganizam. Na queima do metano, CH₄ + 2O₂ → CO₂ + 2H₂O tem um carbono, quatro hidrogênios e quatro oxigênios de cada lado.",
          "Conte cada elemento separadamente nos dois lados. Se uma contagem for diferente, a equação inventou ou perdeu matéria, e nenhuma reação real faz isso. Por isso uma equação química balanceada é um registro da conservação, não uma descrição de como a reação acontece.",
          "Os coeficientes também planejam um processo real. Um fogão a gás queima metano com bastante ar e produz chama azul. Uma caldeira com defeito queima o mesmo metano com pouco ar e produz monóxido de carbono, que pode matar pessoas enquanto dormem.",
        ],
        keyTerms: ["equação química balanceada", "conservação"],
        question:
          "O metano queima segundo CH₄ + 2O₂ → CO₂ + 2H₂O. Quantos átomos de oxigênio há de cada lado?",
        choices: [
          c("Quatro de cada lado", true, "2O₂ fornece quatro átomos de oxigênio, e CO₂ + 2H₂O também fornece quatro. A equação conserva o oxigênio."),
          c("Dois de cada lado", false, "2O₂ significa duas moléculas de oxigênio, ou seja, quatro átomos de oxigênio, não dois."),
          c("Três de cada lado", false, "Conte o oxigênio em CO₂ e em 2H₂O: dois mais dois dá quatro."),
          c("Seis de cada lado", false, "Conte o oxigênio em 2O₂ à esquerda e em CO₂ + 2H₂O à direita: há quatro de cada lado, não seis."),
        ],
        why: "2O₂ fornece quatro átomos de oxigênio, e CO₂ + 2H₂O também fornece quatro. A equação conserva o oxigênio.",
        rule: "Uma equação química balanceada tem a mesma quantidade de átomos de cada elemento nos dois lados, porque uma reação apenas reorganiza os átomos.",
        quickGo: q("O propano queima segundo C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Quantos átomos de oxigênio há à direita?", [
          c("Dez", true, "3CO₂ fornece seis átomos de oxigênio e 4H₂O fornece quatro, então a direita tem dez. Os cinco O₂ à esquerda também fornecem dez."),
          c("Oito", false, "Conte o oxigênio em 3CO₂ e 4H₂O: seis mais quatro dá dez, não oito."),
          c("Cinco", false, "Cinco é o número de moléculas de O₂ à esquerda, não o número de átomos de oxigênio à direita."),
          c("Treze", false, "Conte o oxigênio em 3CO₂ e 4H₂O: seis mais quatro dá dez, não treze."),
        ]),
        formula: {
          notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
          meaning:
            "CH₄ é metano, O₂ é oxigênio, CO₂ é dióxido de carbono e H₂O é água. Os coeficientes contam moléculas, e cada elemento tem a mesma quantidade de átomos dos dois lados.",
          example: "Há um carbono, quatro hidrogênios e quatro oxigênios de cada lado.",
        },
      },
      {
        heading: "O coeficiente muda a quantidade; o subscrito muda a substância",
        paragraphs: [
          "O número na frente de uma fórmula é um coeficiente. Ele multiplica a espécie inteira: 2O₂ significa quatro átomos de oxigênio, não dois. O número pequeno dentro de uma fórmula é um subscrito e pertence à própria substância.",
          "H₂O é água, enquanto H₂O₂ é peróxido de hidrogênio, a água oxigenada. As duas são substâncias reais, então um subscrito nunca pode ser mudado para balancear uma equação. Trocar H₂O por H₂O₂ pode igualar a contagem de átomos, mas descreve outra reação.",
          "A única mudança permitida é colocar ou alterar um coeficiente na frente de uma fórmula inteira. Continue até que cada elemento tenha a mesma contagem dos dois lados. O menor conjunto de números inteiros é a resposta que uma prova espera.",
        ],
        keyTerms: ["coeficiente", "subscrito"],
        question: "Em 2H₂ + O₂ → 2H₂O, o que significa o 2 na frente de H₂?",
        choices: [
          c("Duas moléculas de hidrogênio", true, "Um coeficiente multiplica a fórmula inteira. 2H₂ significa duas moléculas de hidrogênio, o que dá quatro átomos de hidrogênio."),
          c("Dois átomos de hidrogênio em cada molécula", false, "Isso seria escrito H₂, com o 2 como subscrito. O 2 na frente conta moléculas inteiras."),
          c("O hidrogênio tem massa 2", false, "O coeficiente conta partículas. Ele não indica massa em gramas."),
          c("Há dois átomos de oxigênio", false, "O 2 está na frente de H₂, então conta moléculas de hidrogênio, não de oxigênio."),
        ],
        why: "Um coeficiente multiplica a fórmula inteira. 2H₂ significa duas moléculas de hidrogênio, o que dá quatro átomos de hidrogênio.",
        rule: "Um coeficiente muda a quantidade de partículas; um subscrito faz parte da fórmula da substância e não pode ser mudado para balancear.",
        quickGo: q("Qual mudança balanceia H₂ + O₂ → H₂O sem trocar a substância?", [
          c("2H₂ + O₂ → 2H₂O", true, "Colocar 2 na frente de H₂ e de H₂O dá quatro hidrogênios e dois oxigênios de cada lado. Trocar H₂O por H₂O₂ mudaria a substância."),
          c("H₂ + O₂ → H₂O₂", false, "H₂O₂ é peróxido de hidrogênio, não água. Um subscrito muda a substância."),
          c("H₂ + O₂ → 2H₂O", false, "Isso dá quatro átomos de hidrogênio à direita, mas apenas dois à esquerda."),
          c("H₂ + 2O₂ → H₂O", false, "Isso dá quatro átomos de oxigênio à esquerda, mas apenas um à direita."),
        ]),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning:
            "O coeficiente 2 multiplica a fórmula inteira. Duas moléculas de hidrogênio e uma molécula de oxigênio formam duas moléculas de água.",
          example: "Há quatro átomos de hidrogênio e dois átomos de oxigênio de cada lado.",
        },
      },
      {
        heading: "Uma equação balanceada dá uma razão em mols, não em massas",
        paragraphs: [
          "Os coeficientes dão a razão em que as partículas reagem. Duas moléculas de H₂ reagem com uma molécula de O₂ para formar duas moléculas de H₂O. Se você contar em mols, a razão é idêntica, porque um mol é um número fixo de partículas.",
          "Essa razão é uma razão de quantidades, nunca de massas. Um mol de moléculas de oxigênio tem massa de 32 g, enquanto um mol de moléculas de hidrogênio tem massa de 2 g. A razão em mols e a razão em massas são números diferentes.",
          "A razão supõe que os dois reagentes estejam presentes nas quantidades certas. O reagente que acaba primeiro é o reagente limitante, e ele decide quanto produto pode se formar. O outro reagente está em excesso e sobra um pouco dele.",
        ],
        keyTerms: ["mol", "reagente limitante", "excesso"],
        question:
          "Em 2H₂ + O₂ → 2H₂O, se você tem 2 mol de H₂ e 1 mol de O₂, quantos mols de H₂O se formam?",
        choices: [
          c("2 mol", true, "A equação dá dois mols de água para cada dois mols de hidrogênio, então 2 mol de H₂ formam 2 mol de H₂O."),
          c("1 mol", false, "Um mol de O₂ reage com dois mols de H₂, e a equação forma dois mols de água."),
          c("3 mol", false, "Só some os mols se a equação mandar. Aqui dois mols de H₂ formam dois mols de H₂O."),
          c("4 mol", false, "O coeficiente de H₂O é 2, não 4. A razão é 2 : 1 : 2."),
        ],
        why: "A equação dá dois mols de água para cada dois mols de hidrogênio, então 2 mol de H₂ formam 2 mol de H₂O.",
        rule: "Os coeficientes de uma equação balanceada dão a razão em mols, e o reagente limitante decide quanto produto se forma.",
        quickGo: q("Em 2H₂ + O₂ → 2H₂O, qual reagente é limitante se você misturar 2 mol de H₂ com 2 mol de O₂?", [
          c("H₂", true, "2 mol de H₂ precisam de apenas 1 mol de O₂, então o H₂ acaba primeiro. O O₂ extra está em excesso."),
          c("O₂", false, "Há mais O₂ do que o H₂ precisa, então o O₂ está em excesso, não é o limitante."),
          c("Os dois são limitantes", false, "Só um reagente acaba primeiro. Aqui o H₂ precisa de 1 mol de O₂ e há 2 mol presentes."),
          c("Nenhum é limitante", false, "Em uma razão fixa, um dos reagentes sempre acaba primeiro."),
        ]),
        formula: {
          notation: "2H₂ + O₂ → 2H₂O",
          meaning:
            "Os coeficientes 2, 1 e 2 são a razão em mols: 2 mol de H₂ reagem com 1 mol de O₂ para formar 2 mol de H₂O.",
          example: "2 mol de H₂ e 1 mol de O₂ formam 2 mol de H₂O.",
        },
      },
      {
        heading: "Massa e mols se ligam por uma divisão",
        paragraphs: [
          "Um mol contém o número de Avogadro de partículas, um número fixo e muito grande. A massa de um mol em gramas é a massa molar. A água tem massa molar 18 g/mol, então um mol de água pesa 18 g.",
          "Mols é igual à massa dividida pela massa molar. A razão da equação leva você até a outra substância, e uma multiplicação leva de volta a gramas. Para 4,4 g de propano, divida por 44 g/mol e você obtém 0,1 mol.",
          "A equação dá quatro mols de água para cada mol de propano, então 0,1 mol de propano forma 0,4 mol de água. Multiplique por 18 g/mol e obtenha 7,2 g. Escreva os três passos antes de substituir os números, para que as unidades continuem corretas.",
        ],
        keyTerms: ["número de Avogadro", "massa molar"],
        question: "Quantos mols há em 18 g de água? (M = 18 g/mol)",
        choices: [
          c("1 mol", true, "Mols = massa ÷ massa molar = 18 ÷ 18 = 1 mol."),
          c("18 mol", false, "Divida a massa pela massa molar. 18 ÷ 18 = 1, não 18."),
          c("0,5 mol", false, "0,5 mol seria 9 g de água, não 18 g."),
          c("324 mol", false, "Isso multiplica a massa pela massa molar. A regra é dividir a massa pela massa molar."),
        ],
        why: "Mols = massa ÷ massa molar = 18 ÷ 18 = 1 mol.",
        rule: "Para ir de massa a massa, transforme a massa em mols, aplique a razão em mols e transforme os mols de volta em massa.",
        quickGo: q("4,4 g de propano (M = 44 g/mol) queimam para formar água. Quantos mols de propano é isso?", [
          c("0,1 mol", true, "Mols = massa ÷ massa molar = 4,4 ÷ 44 = 0,1 mol."),
          c("4,4 mol", false, "Divida a massa pela massa molar. 4,4 ÷ 44 dá 0,1, não 4,4."),
          c("44 mol", false, "44 é a massa molar, não o número de mols."),
          c("0,01 mol", false, "4,4 ÷ 44 = 0,1. Confira a casa decimal."),
        ]),
        formula: {
          notation: "n = m / M",
          meaning:
            "n é a quantidade em mols, m é a massa em gramas e M é a massa molar em g/mol.",
          example: "4,4 g de propano com M = 44 g/mol dão n = 4,4 / 44 = 0,1 mol.",
        },
      },
    ],
    summary: [
      "Você consegue explicar por que uma equação balanceada tem os mesmos átomos dos dois lados?",
      "Você consegue distinguir um coeficiente de um subscrito?",
      "Você consegue usar uma equação balanceada para encontrar uma razão em mols entre duas substâncias?",
      "Você consegue transformar massa em mols, aplicar a razão e voltar para massa?",
    ],
  },

  "energy-changes": {
    hook:
      "Ative um aquecedor de mãos e ele fica quente. Aperte uma bolsa de gelo instantânea e ela fica fria. As duas são reações químicas e nenhuma está ligada na tomada. A diferença é a direção da energia. No aquecedor, os produtos retêm menos entalpia que os reagentes e a energia que sobra sai como calor. Na bolsa de gelo, os produtos retêm mais e essa energia extra vem da sua mão.",
    why:
      "As mudanças de energia mostram como a química acerta as contas. Um combustível é útil porque queimá-lo libera energia. Uma bolsa de gelo é útil porque dissolver um sal absorve energia. A mesma contabilidade explica um perfil de reação e por que um catalisador acelera uma reação sem mudar a energia liberada.",
    sections: [
      {
        heading: "O sinal de ΔH diz para que lado a energia foi",
        paragraphs: [
          "Entalpia é a energia que um sistema retém a pressão constante. Uma reação pode mudar essa retenção: os produtos podem ficar abaixo ou acima dos reagentes. ΔH é a diferença entre produtos e reagentes.",
          "Quando os produtos retêm menos, ΔH é negativo e a reação é exotérmica. A energia que saiu do sistema aquece o meio. Quando os produtos retêm mais, ΔH é positivo e a reação é endotérmica: ela tira energia do meio, que esfria.",
          "O termômetro lê o meio, não o sistema. Por isso o sinal pode parecer invertido. Uma reação exotérmica tem ΔH negativo, mas a solução fica mais quente. Uma reação endotérmica tem ΔH positivo e a solução fica mais fria.",
        ],
        keyTerms: ["entalpia", "exotérmica", "endotérmica", "ΔH"],
        question: "Uma reação tem ΔH = −120 kJ/mol. O que isso significa?",
        choices: [
          c("É exotérmica e libera energia para o meio", true, "ΔH é produtos menos reagentes. Um valor negativo significa que os produtos retêm menos entalpia, então a energia sai do sistema e aquece o meio."),
          c("É endotérmica e absorve energia", false, "Uma reação endotérmica tem ΔH positivo. ΔH negativo significa exotérmica."),
          c("Deixa o meio mais frio", false, "Uma reação exotérmica aquece o meio. ΔH negativo não o deixa mais frio."),
          c("Não tem mudança de energia", false, "ΔH = −120 kJ/mol não é zero. Há energia liberada."),
        ],
        why: "ΔH é produtos menos reagentes. Um valor negativo significa que os produtos retêm menos entalpia, então a energia sai do sistema e aquece o meio.",
        rule: "ΔH é produtos menos reagentes; negativo significa exotérmica e positivo significa endotérmica.",
        quickGo: q("Uma reação endotérmica tem qual sinal de ΔH?", [
          c("Positivo", true, "Em uma reação endotérmica, os produtos retêm mais entalpia que os reagentes, então ΔH é positivo."),
          c("Negativo", false, "ΔH negativo é exotérmica. Endotérmica é positiva."),
          c("Zero", false, "Zero significaria que não há mudança de entalpia. Endotérmica significa que há energia absorvida."),
          c("Não tem sinal", false, "ΔH sempre tem um sinal que mostra a direção da transferência de energia."),
        ]),
      },
      {
        heading: "Romper ligações custa energia; formar ligações devolve",
        paragraphs: [
          "Uma ligação covalente é um arranjo estável de elétrons compartilhados. Separar os átomos consome energia, então cada ligação rompida nos reagentes é um custo. Formar uma nova ligação libera energia, então cada ligação formada nos produtos é um pagamento.",
          "Uma reação é exotérmica quando os pagamentos superam os custos, e endotérmica quando os custos superam os pagamentos. Romper uma ligação não libera energia; o saldo geral apenas tem mais energia recebida do que gasta.",
          "As energias de ligação são médias medidas para ligações no estado gasoso, então o total é uma estimativa e não um valor exato. O método prevê bem o sinal e a ordem de grandeza, mas é preciso um calorímetro para obter um valor preciso.",
        ],
        keyTerms: ["energias de ligação", "exotérmica", "endotérmica"],
        question: "Por que romper uma ligação consome energia?",
        choices: [
          c("Uma ligação é um arranjo estável, então separar os átomos custa energia", true, "Uma ligação covalente é um arranjo estável de elétrons compartilhados. Separar os átomos consome energia; formar uma nova ligação libera energia."),
          c("Romper uma ligação libera energia", false, "Romper uma ligação consome energia. Formar uma nova ligação libera energia."),
          c("As ligações são fracas", false, "As ligações são arranjos estáveis. Rompê-las consome energia, sejam fortes ou não."),
          c("Romper uma ligação deixa o meio mais frio", false, "O meio só esfria se a reação geral for endotérmica. Romper uma ligação sempre consome energia."),
        ],
        why: "Uma ligação covalente é um arranjo estável de elétrons compartilhados. Separar os átomos consome energia; formar uma nova ligação libera energia.",
        rule: "Romper ligações consome energia e formar ligações libera energia; ΔH é ligações rompidas menos ligações formadas.",
        quickGo: q("Em uma reação exotérmica, o que é verdade sobre as ligações?", [
          c("Libera-se mais energia ao formar ligações do que se consome ao romper", true, "Exotérmica significa que a energia liberada ao formar novas ligações é maior que a energia necessária para romper as antigas."),
          c("Consome-se mais energia ao romper ligações do que se libera ao formar", false, "Isso seria endotérmico. Exotérmica significa que a formação de ligações libera mais do que o rompimento consome."),
          c("Nenhuma ligação é rompida", false, "Ligações são rompidas nos reagentes em qualquer reação. Exotérmica significa apenas que formar ligações libera mais energia."),
          c("Romper ligações libera energia", false, "Romper ligações consome energia. O calor vem da formação de novas ligações."),
        ]),
        formula: {
          notation: "ΔH = Σ(ligações rompidas) − Σ(ligações formadas)",
          meaning:
            "ΔH é a variação de entalpia em kJ/mol; Σ é a soma das energias de ligação. Romper ligações é um custo e formar ligações é um pagamento.",
          example: "Se romper ligações custa 2 000 kJ/mol e formar ligações libera 2 400 kJ/mol, ΔH = 2 000 − 2 400 = −400 kJ/mol.",
        },
      },
      {
        heading: "A calorimetria mede o calor; depois o mol divide",
        paragraphs: [
          "Um experimento de calorimetria deixa a reação aquecer ou resfriar uma massa conhecida de água. O calor trocado é q = m × c × ΔT. Aqui m é a massa de água em gramas, c é a capacidade térmica específica, cerca de 4,18 J/g°C para a água, e ΔT é a variação de temperatura.",
          "O resultado q é o calor para a quantidade que reagiu naquele experimento, não para um mol inteiro. Para informar ΔH por mol, divida q pelo número de mols que reagiram.",
          "Converta joules em quilojoules antes de informar quilojoules por mol. Depois escolha o sinal pela variação de temperatura. Se a água esquentou, a reação liberou calor, então ΔH é negativo.",
        ],
        keyTerms: ["calorimetria", "capacidade térmica específica", "ΔH"],
        question: "Uma reação aquece 100 g de água em 5,0 °C. Qual é q? Use c = 4,18 J/g°C.",
        choices: [
          c("2 090 J", true, "q = m × c × ΔT = 100 × 4,18 × 5,0 = 2 090 J."),
          c("418 J", false, "Isso divide por 5 em vez de multiplicar. q = 100 × 4,18 × 5,0 = 2 090 J."),
          c("20 900 J", false, "Isso é dez vezes maior. Confira a multiplicação: 100 × 4,18 × 5,0 = 2 090 J."),
          c("0,0209 J", false, "Isso divide pelos números em vez de multiplicar. q = 2 090 J."),
        ],
        why: "q = m × c × ΔT = 100 × 4,18 × 5,0 = 2 090 J.",
        rule: "A calorimetria dá q = m × c × ΔT para a quantidade que reagiu; divida pelos mols e converta para kJ/mol para obter ΔH.",
        quickGo: q("Por que é preciso dividir q pelo número de mols?", [
          c("Para encontrar a variação de entalpia por mol, e não o calor total do experimento", true, "q é o calor total da quantidade que reagiu. Dividir pelos mols dá a energia por mol, que é o que ΔH informa."),
          c("Para transformar joules em quilojoules", false, "Dividir pelos mols não converte unidades. Para converter joules em quilojoules, divida por 1 000."),
          c("Para tornar o sinal negativo", false, "O sinal vem da variação de temperatura, não da divisão pelos mols."),
          c("Para medir a variação de temperatura", false, "A variação de temperatura é medida antes do cálculo. Dividir pelos mols dá a energia por mol."),
        ]),
        formula: {
          notation: "q = m × c × ΔT",
          meaning:
            "q é o calor em joules; m é a massa de água em gramas; c é a capacidade térmica específica em J/g°C; ΔT é a variação de temperatura em °C.",
          example: "100 g × 4,18 J/g°C × 5,0 °C = 2 090 J.",
        },
      },
      {
        heading: "Um perfil mostra uma barreira e uma diferença",
        paragraphs: [
          "Um perfil de reação coloca a energia em função do progresso da reação. Os reagentes ficam em um nível e os produtos em outro, com um pico entre eles. A subida dos reagentes até o pico é a energia de ativação.",
          "A diferença entre os dois níveis é ΔH. São duas alturas diferentes, e confundi-las é o erro que o diagrama melhor mostra.",
          "Um catalisador abre outro caminho. Ele baixa o pico, então mais colisões têm energia suficiente e a velocidade aumenta. O catalisador não move os níveis dos reagentes nem dos produtos, então ΔH não muda.",
        ],
        keyTerms: ["energia de ativação", "catalisador", "ΔH"],
        question: "Em um perfil de reação, o que mostra a altura dos reagentes até o pico?",
        choices: [
          c("A energia de ativação", true, "A subida dos reagentes até o pico é a energia de ativação. ΔH é a diferença entre os níveis dos reagentes e dos produtos."),
          c("A variação de entalpia", false, "ΔH é a diferença entre os níveis dos reagentes e dos produtos. A subida até o pico é a energia de ativação."),
          c("A quantidade de produto", false, "O perfil é um esboço de energia, não da quantidade de produto."),
          c("A velocidade da reação", false, "O perfil mostra barreiras de energia, não a velocidade diretamente."),
        ],
        why: "A subida dos reagentes até o pico é a energia de ativação. ΔH é a diferença entre os níveis dos reagentes e dos produtos.",
        rule: "Em um perfil, a energia de ativação é a subida até o pico e ΔH é a diferença entre os níveis; um catalisador baixa apenas o pico.",
        quickGo: q("O que um catalisador muda em um perfil de reação?", [
          c("Baixa o pico da energia de ativação, mas mantém ΔH igual", true, "Um catalisador oferece um caminho de menor energia, então o pico fica mais baixo. Os níveis dos reagentes e dos produtos não mudam, então ΔH também não."),
          c("Muda os níveis dos reagentes e dos produtos", false, "Um catalisador não muda a energia dos reagentes nem dos produtos."),
          c("Torna ΔH mais negativo", false, "Um catalisador mantém ΔH. Ele só baixa a energia de ativação."),
          c("Elimina a energia de ativação por completo", false, "Um catalisador baixa a energia de ativação, mas não a elimina."),
        ]),
      },
    ],
    summary: [
      "Você consegue explicar o que significa um ΔH negativo?",
      "Você consegue explicar por que romper ligações consome energia?",
      "Você consegue usar q = m × c × ΔT e dividir pelos mols?",
      "Você consegue ler a energia de ativação e ΔH em um perfil de reação?",
    ],
  },
};
