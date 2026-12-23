import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (pt). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const PORTUGUESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "standard-form",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matemática GCSE, número: notação científica, conversão entre a forma decimal e notação científica, comparação de magnitudes e cálculos com números em notação científica",
    "level": "Key Stage 3 ao GCSE",
    "note": "Escopo citado em relação ao conteúdo da disciplina de matemática do GCSE publicado. Todas as explicações, exemplos, itens de prática, avaliações e a tarefa de transferência de dados são originais. Nenhum texto de especificação, trecho de livro didático ou questão de exame é reproduzido."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Escrever um número grande ou pequeno em notação científica e explicar o sinal do expoente a partir da direção em que o ponto decimal se moveu.",
      "evidence": "O aluno escreve 3.600.000 como 3,6 × 10⁶ e 0,00042 como 4,2 × 10⁻⁴, afirmando que seis casas para a esquerda resulta em um expoente positivo e quatro casas para a direita resulta em um expoente negativo."
    },
    {
      "statement": "Converter um número da notação científica de volta para a forma decimal sem perder ou inventar zeros.",
      "evidence": "O aluno escreve 5,08 × 10³ como 5.080 e 2,7 × 10⁻² como 0,027, posicionando os dígitos do coeficiente em vez de contar zeros por tentativa e erro."
    },
    {
      "statement": "Multiplicar e dividir números em notação científica combinando os coeficientes e aplicando as leis dos expoentes às potências de dez.",
      "evidence": "O aluno calcula (3 × 10⁵) × (4 × 10⁻²) como 1,2 × 10⁴ e (6 × 10⁷) ÷ (3 × 10³) como 2 × 10⁴, ajustando o coeficiente quando ele sai da faixa de 1 a 10."
    },
    {
      "statement": "Comparar dois números em notação científica por sua ordem de grandeza e usar essa comparação para julgar uma afirmação sobre escala.",
      "evidence": "O aluno afirma que 3,4 × 10⁴ é dez vezes 3,4 × 10³ porque os expoentes diferem em um, sem expandir nenhum dos números."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro",
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "No número 4072, o que o 4 representa e o que o 7 representa?",
        "answer": "O 4 representa quatro milhares, porque está quatro posições à esquerda das unidades. O 7 representa sete dezenas, porque está uma posição à esquerda das unidades. Mover uma posição para a esquerda multiplica o valor de um dígito por dez.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Quanto é 10³ × 10² e o que acontece com os expoentes quando potências com a mesma base são multiplicadas?",
        "answer": "10³ × 10² = 10⁵. Os expoentes somam-se porque o primeiro fator contribui com três dezenas e o segundo contribui com mais duas, totalizando cinco dezenas multiplicadas juntas.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "Quanto é 10⁻² como fração e por que um expoente negativo produz uma fração em vez de um número negativo?",
        "answer": "10⁻² = 1 ÷ 10² = 1/100. Um expoente negativo registra a divisão por essa quantidade de fatores de dez, não um valor negativo; o resultado é positivo e menor que um.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "O Sol está a cerca de 150.000.000 km da Terra. Um fio de cabelo humano tem cerca de 0,00007 m de largura. Como você pode escrever ambos com um coeficiente curto e uma potência de dez?",
    "why": "A ciência usa tamanhos que diferem por muitas potências de dez, onde um zero faltando altera a resposta por um fator de dez. A notação científica mantém os dígitos em um coeficiente e registra a escala como uma potência de dez."
  },
  "explanation": [
    {
      "heading": "O coeficiente retém os dígitos; a potência retém a escala",
      "paragraphs": [
        "Um número está na notação científica quando se apresenta como A × 10ⁿ. A é maior ou igual a 1 e menor que 10. n é um número inteiro. A contém os dígitos e 10ⁿ contém o tamanho. Os dígitos de 3.600.000 são 3 e 6, portanto A é 3,6. Em 3,6 a vírgula fica após o 6. Em 3.600.000, ela está seis casas à direita. Mova-a seis casas para a esquerda e você obtém 3,6. Assim, 3.600.000 é 3,6 × 10⁶. O expoente é positivo porque o número é maior que 3,6.",
        "Um número menor que um move a vírgula para o outro lado. O primeiro dígito diferente de zero de 0,00042 é 4. A vírgula deve se mover quatro casas para a direita para ficar após ele, resultando em 4,2. O coeficiente agora é maior que o número original. A potência de dez deve torná-lo pequeno novamente: 4,2 × 10⁻⁴. Um expoente negativo não é um valor negativo. Ele registra uma divisão por quatro potências de dez. Portanto, 4,2 × 10⁻⁴ é positivo, enquanto −4,2 × 10⁴ é negativo.",
        "O intervalo 1 ≤ A < 10 torna a forma única. Sem ele, 36 × 10⁵ e 0,36 × 10⁷ seriam ambos aceitos. Uma mesma quantidade teria duas respostas com aparências diferentes. Fixar A entre 1 e 10 garante que cada número diferente de zero tenha apenas uma notação científica. O zero é a exceção. Ele não possui um dígito principal diferente de zero, por isso é escrito como 0."
      ],
      "taught": {
        "paragraphs": [
          "Um número está na notação científica quando é escrito como A × 10ⁿ, onde A é pelo menos 1 e menor que 10, e n é um número inteiro. O coeficiente A contém os dígitos e 10ⁿ contém a magnitude. Os dígitos de 3.600.000 são 3 e 6, portanto A é 3,6; a vírgula move-se seis casas para a esquerda, resultando em 3,6 × 10⁶. O expoente é positivo porque o número é maior que 3,6.",
          "Um número menor que um move a vírgula no sentido oposto. Em 0,00042, o primeiro dígito diferente de zero é 4, e a vírgula move-se quatro casas para a direita para dar 4,2, portanto o número é 4,2 × 10⁻⁴. Um expoente negativo regista a divisão por potências de dez; não torna o valor negativo. O intervalo 1 ≤ A < 10 torna a forma única, sendo zero a exceção, escrito como 0."
        ],
        "keyTerms": [
          "notação científica",
          "coeficiente",
          "expoente"
        ],
        "question": "Qual número está escrito na notação científica?",
        "choices": [
          {
            "text": "3,6 × 10⁶",
            "correct": true,
            "why": "O coeficiente 3,6 está entre 1 e 10 e o expoente 6 é um número inteiro, portanto esta é a notação científica."
          },
          {
            "text": "36 × 10⁵",
            "correct": false,
            "why": "36 não é menor que 10. Dividir o coeficiente por 10 e adicionar 1 ao expoente resulta em 3,6 × 10⁶."
          },
          {
            "text": "0,36 × 10⁷",
            "correct": false,
            "why": "0,36 não é maior ou igual a 1. Multiplicá-lo por 10 e reduzir o expoente em 1 resulta em 3,6 × 10⁶."
          },
          {
            "text": "10 × 10⁶",
            "correct": false,
            "why": "10 não é menor que 10. O coeficiente deve satisfazer 1 ≤ A < 10, portanto escreva 1 × 10⁷."
          }
        ],
        "why": "A notação científica requer um coeficiente de 1 até, mas não incluindo, 10, por isso apenas 3,6 × 10⁶ qualifica-se.",
        "rule": "Um número está na notação científica quando é escrito como A × 10ⁿ com 1 ≤ A < 10 e n um número inteiro.",
        "formula": {
          "notation": "3.600.000 = 3,6 × 10⁶\n0,00042 = 4,2 × 10⁻⁴\nintervalo: 1 ≤ A < 10\n−4,2 × 10⁴ é negativo, enquanto 4,2 × 10⁻⁴ é positivo",
          "meaning": "O coeficiente mantém os dígitos entre 1 e 10. Um expoente positivo torna o número maior; um expoente negativo torna-o menor que o coeficiente.",
          "example": "Mover a vírgula para a esquerda de 3.600.000 para 3,6 requer seis casas, portanto o expoente é +6. Mover para a direita de 0,00042 para 4,2 requer quatro casas, portanto o expoente é −4."
        },
        "quickGo": {
          "prompt": "Escreva 0,00063 na notação científica.",
          "choices": [
            {
              "text": "6,3 × 10⁻⁴",
              "correct": true,
              "why": "Coloque a vírgula após o primeiro dígito diferente de zero, 6, dando 6,3. Move-se quatro casas para a direita, portanto o expoente é −4."
            },
            {
              "text": "6,3 × 10⁻³",
              "correct": false,
              "why": "A vírgula move-se quatro casas de 0,00063 para 6,3, não três. O expoente é −4."
            },
            {
              "text": "63 × 10⁻⁵",
              "correct": false,
              "why": "63 não é menor que 10, portanto não é notação científica. É igual a 6,3 × 10⁻⁴."
            },
            {
              "text": "6,3 × 10⁴",
              "correct": false,
              "why": "O número original é menor que 1, portanto o expoente deve ser negativo: 6,3 × 10⁻⁴."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Converter de volta é posicionar os algarismos, não contar zeros",
      "paragraphs": [
        "Converta 5.08 × 10³ de volta para um número comum. Mova a vírgula três casas para a direita: 5.08, 50.8, 508, depois 5080. Os algarismos 5, 0 e 8 mantêm sua ordem. Apenas a vírgula se move. A resposta é 5.080, não 508.000 e não 5.008. Contar zeros visualmente é onde os erros surgem. O coeficiente já pode conter um zero. Em vez disso, posicione os algarismos do coeficiente.",
        "Um expoente negativo move a vírgula para a esquerda. Para 2.7 × 10⁻², mova duas casas para a esquerda: 0.27, depois 0.027. O zero antes da vírgula não é um algarismo significativo. Ele marca onde a vírgula está situada. A regra é a mesma para todo coeficiente. O expoente fornece o número de casas. Seu sinal fornece a direção. Escreva o passo intermediário uma vez para detectar uma vírgula movida longe demais.",
        "Verifique o tamanho da resposta em relação ao expoente. Um expoente positivo fornece um número pelo menos tão grande quanto o coeficiente. Um expoente negativo fornece um número menor que um. Se 2.7 × 10⁻² resultasse em 270, a direção estava errada. Os algarismos ainda podem estar corretos. A verificação leva um segundo e detecta o que uma página cheia de zeros esconde."
      ],
      "taught": {
        "paragraphs": [
          "Para converter 5.08 × 10³ num número comum, mova a vírgula decimal três casas para a direita: 5.08, 50.8, 508, e depois 5,080. Os algarismos 5, 0 e 8 mantêm a sua ordem; apenas a vírgula se desloca. O coeficiente pode conter um zero, por isso posicione os algarismos em vez de contar zeros.",
          "Um expoente negativo desloca a vírgula para a esquerda: 2.7 × 10⁻² torna-se 0.027 após duas casas para a esquerda. O zero antes da vírgula indica o valor posicional, não é um algarismo significativo. Verifique a grandeza em relação ao expoente: um expoente positivo resulta num número pelo menos tão grande quanto o coeficiente, enquanto um expoente negativo resulta num número menor do que um."
        ],
        "keyTerms": [
          "vírgula decimal",
          "número comum",
          "valor posicional"
        ],
        "question": "Escreva 5.08 × 10³ como um número comum.",
        "choices": [
          {
            "text": "5,080",
            "correct": true,
            "why": "Mova a vírgula decimal três casas para a direita: 5.08 → 50.8 → 508 → 5,080."
          },
          {
            "text": "5,008",
            "correct": false,
            "why": "Isto trata o zero em 5.08 como um lugar para deslocar. Mover três casas resulta em 5,080."
          },
          {
            "text": "508",
            "correct": false,
            "why": "Isto move a vírgula apenas duas casas. Três casas para a direita a partir de 5.08 resulta em 5,080."
          },
          {
            "text": "50,800",
            "correct": false,
            "why": "Isto move a vírgula quatro casas. O expoente é 3, por isso a resposta é 5,080."
          }
        ],
        "why": "O expoente 3 move a vírgula três casas para a direita, transformando 5.08 em 5,080.",
        "rule": "Para converter a partir da notação científica, mova a vírgula decimal o número de casas indicado pelo expoente: para a direita se for positivo e para a esquerda se for negativo.",
        "formula": {
          "notation": "5.08 × 10³: mover 3 para a direita → 5,080\n2.7 × 10⁻²: mover 2 para a esquerda → 0.027\n4.07 × 10³: mover 3 para a direita → 4,070",
          "meaning": "O expoente indica quantas casas mover a vírgula, e o seu sinal indica a direção. Mantenha os algarismos do coeficiente na mesma ordem ao mover a vírgula.",
          "example": "Em 5.08 × 10³ o zero situa-se entre o 5 e o 8, por isso a resposta é 5,080, não 5,008. A verificação consiste em mover a vírgula três casas de volta para recuperar 5.08."
        },
        "quickGo": {
          "prompt": "Escreva 3.4 × 10⁻³ como um número comum.",
          "choices": [
            {
              "text": "0.0034",
              "correct": true,
              "why": "Mova a vírgula decimal três casas para a esquerda a partir de 3.4: 0.34, 0.034, 0.0034."
            },
            {
              "text": "0.034",
              "correct": false,
              "why": "Isto move a vírgula duas casas para a esquerda. O expoente é −3, por isso mova três casas para 0.0034."
            },
            {
              "text": "3,400",
              "correct": false,
              "why": "Isto move a vírgula na direção errada. Um expoente negativo torna o número menor do que 1, resultando em 0.0034."
            },
            {
              "text": "0.00034",
              "correct": false,
              "why": "Isto move a vírgula quatro casas para a esquerda. O expoente é −3, resultando em 0.0034."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Multiplicar e dividir separa os dígitos das potências",
      "paragraphs": [
        "A multiplicação pode ser reordenada. (3 × 10⁵) × (4 × 10⁻²) é (3 × 4) × (10⁵ × 10⁻²). Os coeficientes resultam em 12. As potências resultam em 10³. O resultado é 12 × 10³, o que não está na notação científica. 12 não é menor que 10. Escreva 12 como 1.2 × 10¹ e adicione as potências: 1.2 × 10⁴. Esse ajuste não é apenas uma limpeza. Ele restaura o intervalo permitido.",
        "A divisão subtrai os expoentes. Divida o trabalho em coeficientes e potências: (6 ÷ 3) × (10⁷ ÷ 10³). Isso resulta em 2 × 10⁴. Um coeficiente abaixo de 1 precisa que um fator de dez seja movido de volta. (2 × 10³) ÷ (8 × 10⁵) resulta em 0.25 × 10⁻². Mova um dez da potência para obter 2.5 × 10⁻³. O expoente diminui em um porque o coeficiente aumentou dez vezes.",
        "A adição e a subtração precisam primeiro igualar as potências. 4.2 × 10⁵ + 3.5 × 10⁴ não é 7.7 × 10⁹. Faça a potência menor coincidir: 3.5 × 10⁴ = 0.35 × 10⁵. Então some 4.2 + 0.35 = 4.55, portanto a resposta é 4.55 × 10⁵. O expoente permanece na escala maior. O coeficiente pode precisar ser reescrito posteriormente. Mantenha os três métodos separados."
      ],
      "taught": {
        "paragraphs": [
          "Para a multiplicação em notação científica, reorganize as partes: (3 × 10⁵) × (4 × 10⁻²) = (3 × 4) × (10⁵ × 10⁻²) = 12 × 10³. O coeficiente 12 não é menor que 10, então escreva 12 = 1.2 × 10¹ e adicione à potência para obter 1.2 × 10⁴. As leis das potências combinam as potências de dez enquanto os coeficientes se multiplicam.",
          "Para a divisão, divida os coeficientes e subtraia os expoentes: (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴. Se o coeficiente ficar abaixo de 1, mova um fator de dez: (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³. Para adição ou subtração, reescreva primeiro ambos os números com a mesma potência de dez: 4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵."
        ],
        "keyTerms": [
          "leis das potências",
          "potência de dez",
          "notação científica"
        ],
        "question": "Calcule (3 × 10⁵) × (4 × 10⁻²) em notação científica.",
        "choices": [
          {
            "text": "1.2 × 10⁴",
            "correct": true,
            "why": "Multiplique os coeficientes: 3 × 4 = 12. Some os expoentes: 5 + (−2) = 3, resultando em 12 × 10³ = 1.2 × 10⁴."
          },
          {
            "text": "12 × 10³",
            "correct": false,
            "why": "Este valor é equivalente, mas não está em notação científica, pois 12 não é menor que 10. Torna-se 1.2 × 10⁴."
          },
          {
            "text": "1.2 × 10³",
            "correct": false,
            "why": "Ajustar 12 para 1.2 remove um fator de dez do coeficiente, portanto o expoente deve subir para 10⁴."
          },
          {
            "text": "1.2 × 10⁷",
            "correct": false,
            "why": "O expoente 5 + (−2) é 3, não 7. Somar 5 e 2 ignora o sinal negativo do −2."
          }
        ],
        "why": "Multiplique 3 e 4 para obter 12, some os expoentes para obter 10³, depois escreva 12 × 10³ como 1.2 × 10⁴.",
        "rule": "Para multiplicar ou dividir números em notação científica, combine os coeficientes e aplique as leis das potências às potências de dez, depois ajuste o coeficiente de volta para o intervalo de 1 a 10.",
        "formula": {
          "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴\n(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴\n(2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³\n4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵",
          "meaning": "Os coeficientes multiplicam-se ou dividem-se como números comuns. As potências de dez seguem as leis das potências, e o coeficiente é ajustado se sair do intervalo de 1 a 10.",
          "example": "Dividir 2 por 8 dá 0.25, que é menor que 1. Escrever 0.25 como 2.5 × 10⁻¹ adiciona um ao expoente, resultando em 2.5 × 10⁻³."
        },
        "quickGo": {
          "prompt": "Calcule (8 × 10⁶) ÷ (2 × 10²) em notação científica.",
          "choices": [
            {
              "text": "4 × 10⁴",
              "correct": true,
              "why": "Divida os coeficientes: 8 ÷ 2 = 4. Subtraia os expoentes: 6 − 2 = 4, logo a resposta é 4 × 10⁴."
            },
            {
              "text": "4 × 10⁸",
              "correct": false,
              "why": "Isto soma os expoentes em vez de subtraí-los. A divisão subtrai: 6 − 2 = 4."
            },
            {
              "text": "4 × 10³",
              "correct": false,
              "why": "Subtrair os expoentes dá 6 − 2 = 4, não 3. A resposta é 4 × 10⁴."
            },
            {
              "text": "16 × 10⁴",
              "correct": false,
              "why": "Isto multiplica 8 por 2 em vez de dividir. O coeficiente é 8 ÷ 2 = 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "O expoente é um rótulo de ordem de grandeza",
      "paragraphs": [
        "Compare expoentes antes de coeficientes. 3.4 × 10⁴ e 3.4 × 10³ compartilham um coeficiente. O primeiro é dez vezes o segundo porque seu expoente é um maior. 9 × 10³ é menor que 1.1 × 10⁴, embora 9 seja maior que 1.1. O expoente vence, porque multiplica por mais um dez. Expoentes iguais deixam os coeficientes decidirem.",
        "Esta é a linguagem das ordens de grandeza. Um passo no expoente é um fator de dez. Três passos são um fator de mil. Dizer que uma quantidade é duas ordens maior é uma afirmação sobre expoentes. Não diz nada sobre os coeficientes exatos. A afirmação é aproximada de propósito. Isso convém a medições com apenas um ou dois algarismos significativos.",
        "O rótulo também expõe falsa precisão. Escrever 150.000.000 km sugere que cada zero foi medido. Não foi. Escrever 1.5 × 10⁸ km declara dois algarismos significativos e uma escala. O número de dígitos no coeficiente é uma afirmação sobre precisão. A notação científica torna essa afirmação visível. Um estudante que lê o expoente vê tanto o tamanho quanto a honestidade."
      ],
      "taught": {
        "paragraphs": [
          "Compare os expoentes antes dos coeficientes. 3.4 × 10⁴ é dez vezes maior que 3.4 × 10³ porque o seu expoente é uma unidade maior. 9 × 10³ é menor que 1.1 × 10⁴, embora 9 seja maior que 1.1, porque o expoente multiplica por mais dez. Quando os expoentes coincidem, os coeficientes decidem.",
          "Um passo no expoente é um fator de dez, e três passos são um fator de mil, portanto, uma ordem de magnitude é uma comparação aproximada de escala. A notação científica também torna visíveis os algarismos significativos: escrever 150.000.000 km sugere que cada zero foi medido, enquanto 1.5 × 10⁸ km indica dois algarismos significativos e uma escala."
        ],
        "keyTerms": [
          "ordem de magnitude",
          "expoente",
          "algarismos significativos"
        ],
        "question": "Qual é o número maior: 9 × 10³ ou 1.1 × 10⁴?",
        "choices": [
          {
            "text": "1.1 × 10⁴, porque o seu expoente é maior.",
            "correct": true,
            "why": "9 × 10³ = 9.000 e 1.1 × 10⁴ = 11.000. O expoente maior supera o coeficiente menor."
          },
          {
            "text": "9 × 10³, porque 9 é maior que 1.1.",
            "correct": false,
            "why": "Os coeficientes não podem ser comparados diretamente quando os expoentes diferem. 9 × 10³ é 9.000, enquanto 1.1 × 10⁴ é 11.000."
          },
          {
            "text": "Eles são iguais.",
            "correct": false,
            "why": "9 × 10³ é 9.000 e 1.1 × 10⁴ é 11.000, portanto não são iguais."
          },
          {
            "text": "9 × 10³, porque 10³ tem três zeros.",
            "correct": false,
            "why": "1.1 × 10⁴ tem a maior potência de dez, 10.000, por isso é o número maior."
          }
        ],
        "why": "O expoente decide primeiro: 10⁴ é dez vezes 10³, portanto 1.1 × 10⁴ = 11.000 é maior que 9 × 10³ = 9.000.",
        "rule": "Compare números em notação científica primeiro pelos seus expoentes, porque um passo no expoente é um fator de dez; apenas expoentes iguais requerem a comparação dos coeficientes.",
        "formula": {
          "notation": "9 × 10³ = 9.000\n1.1 × 10⁴ = 11.000\nportanto 1.1 × 10⁴ > 9 × 10³\nexpoente uma unidade maior = ×10\n3.4 × 10⁴ = 34.000; 3.4 × 10³ = 3.400",
          "meaning": "Um expoente maior torna sempre o número maior, independentemente dos coeficientes, porque cada passo do expoente multiplica por dez. Expoentes iguais são comparados pelos seus coeficientes.",
          "example": "Um salto de 10² para 10³ é um fator de dez, tal como de 10⁰ para 10¹. É por isso que um passo no expoente na notação científica torna insignificante uma pequena alteração no coeficiente."
        },
        "quickGo": {
          "prompt": "Qual é maior: 4.8 × 10⁵ ou 8.1 × 10⁴?",
          "choices": [
            {
              "text": "4.8 × 10⁵, porque o seu expoente é maior.",
              "correct": true,
              "why": "Compare primeiro os expoentes: 10⁵ é dez vezes 10⁴, portanto 4.8 × 10⁵ = 480.000 é maior que 8.1 × 10⁴ = 81.000."
            },
            {
              "text": "8.1 × 10⁴, porque 8.1 é maior que 4.8.",
              "correct": false,
              "why": "Quando os expoentes diferem, o expoente decide primeiro. 8.1 × 10⁴ é 81.000, enquanto 4.8 × 10⁵ é 480.000."
            },
            {
              "text": "Eles são iguais.",
              "correct": false,
              "why": "480.000 e 81.000 não são iguais. O expoente maior origina o número maior."
            },
            {
              "text": "8.1 × 10⁴, porque 10⁴ é uma potência maior do que 10⁵.",
              "correct": false,
              "why": "10⁵ é maior que 10⁴, não menor. O expoente maior pertence a 4.8 × 10⁵."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "A notação científica escreve um número como um coeficiente entre 1 e 10 vezes uma potência de 10. As equações mostram 3.600.000 = 3,6 × 10⁶ e 0,00042 = 4,2 × 10⁻⁴.",
      "notation": "3.600.000 = 3,6 × 10⁶   ·   0,00042 = 4,2 × 10⁻⁴",
      "caption": "Para 3.600.000 a vírgula move-se seis casas para a esquerda, então o expoente é seis positivo. Para 0,00042 ela move-se quatro casas para a direita, então o expoente é quatro negativo. Os algarismos nunca mudam. Apenas a escala é registrada."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Para multiplicar em notação científica, multiplique os coeficientes e some as potências de 10. O cálculo mostra (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³, depois 12 = 1,2 × 10¹ resulta em 1,2 × 10⁴.",
      "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1,2 × 10⁴",
      "caption": "Os coeficientes dão 12 e as potências dão 10³. Escreva 12 como 1,2 × 10¹, o que adiciona um ao expoente. A resposta é 1,2 × 10⁴, não 12 × 10³."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Para dividir em notação científica, divida os coeficientes e subtraia as potências de 10. O cálculo mostra (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴ e (2 × 10³) ÷ (8 × 10⁵) = 2,5 × 10⁻³.",
      "notation": "(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴   ·   (2 × 10³) ÷ (8 × 10⁵) = 0,25 × 10⁻² = 2,5 × 10⁻³",
      "caption": "A primeira divisão dá um coeficiente já no intervalo correto. A segunda dá 0,25. Multiplique por dez e diminua o expoente em um. O valor não muda."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "Em uma escala logarítmica, cada potência de dez fica à mesma distância da próxima, porque distâncias iguais significam fatores iguais. A linha mostra que 10⁰ até 10¹ é um fator de dez, assim como 10² até 10³.",
      "notation": "10⁰ —— 10¹ —— 10² —— 10³   ·   cada passo é ×10",
      "caption": "Um salto de 10² para 10³ é um fator de dez. O mesmo ocorre com um salto de 10⁰ para 10¹. É por isso que comparar expoentes compara ordens de grandeza. Também explica por que um passo no expoente supera uma pequena mudança no coeficiente."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Escreva 0,000072 em notação científica e explique o sinal do expoente.",
      "steps": [
        {
          "move": "Encontre o primeiro algarismo diferente de zero, que é 7. Coloque a vírgula logo após ele para fazer 7,2.",
          "why": "O coeficiente deve estar entre 1 e 10. Então a vírgula vai após o primeiro algarismo diferente de zero, não após um zero."
        },
        {
          "move": "Conte as casas que a vírgula moveu de 0,000072 até 7,2. Ela move-se cinco casas para a direita.",
          "why": "Cada casa é um fator de dez. O número de casas torna-se o tamanho do expoente."
        },
        {
          "move": "O número original é menor que um, então o expoente é negativo: 7,2 × 10⁻⁵.",
          "why": "Mover a vírgula para a direita tornou o coeficiente maior. A potência de dez deve dividir por cinco dezenas para trazer o tamanho de volta."
        },
        {
          "move": "Verifique movendo a vírgula cinco casas para a esquerda a partir de 7,2. O resultado é 0,000072.",
          "why": "O movimento reverso deve dar o número com o qual você começou. Se não der, o expoente ou seu sinal está errado."
        }
      ],
      "answer": "7,2 × 10⁻⁵"
    },
    {
      "id": "w2",
      "prompt": "Calcule (3 × 10⁵) × (4 × 10⁻²), dando a resposta em notação científica.",
      "steps": [
        {
          "move": "Multiplique os coeficientes: 3 × 4 = 12.",
          "why": "Os coeficientes são números comuns. Eles multiplicam sozinhos, separados das potências de dez."
        },
        {
          "move": "Some os expoentes: 10⁵ × 10⁻² = 10³, porque 5 + (−2) = 3.",
          "why": "Multiplicar potências da mesma base soma os expoentes. Um expoente negativo retira fatores de dez."
        },
        {
          "move": "Combine para obter 12 × 10³, depois escreva 12 como 1,2 × 10¹.",
          "why": "12 está fora do intervalo permitido. O coeficiente deve estar entre 1 e 10. O restante é uma potência de dez."
        },
        {
          "move": "Adicione a potência extra: 1,2 × 10¹ × 10³ = 1,2 × 10⁴.",
          "why": "A dezena tirada do coeficiente volta para o expoente. O valor permanece o mesmo."
        }
      ],
      "answer": "1,2 × 10⁴"
    },
    {
      "id": "w3",
      "prompt": "Uma bactéria tem uma massa de cerca de 9,5 × 10⁻¹³ kg. Um grão de areia tem uma massa de cerca de 2,5 × 10⁻⁵ kg. Quantas vezes o grão de areia é mais pesado?",
      "steps": [
        {
          "move": "Divida as duas massas: (2,5 × 10⁻⁵) ÷ (9,5 × 10⁻¹³).",
          "why": "Uma razão entre duas massas diz quantas vezes uma contém a outra. A divisão é a operação que compara tamanhos."
        },
        {
          "move": "Divida os coeficientes: 2,5 ÷ 9,5 ≈ 0,263.",
          "why": "Os números são tratados separadamente da escala. Cada parte pode então ser verificada."
        },
        {
          "move": "Subtraia os expoentes: −5 − (−13) = 8, então a potência é 10⁸.",
          "why": "Dividir potências subtrai expoentes. Tirar um expoente negativo adiciona seu tamanho, o que dá uma grande potência positiva."
        },
        {
          "move": "A razão é cerca de 0,263 × 10⁸, o que é 2,63 × 10⁷ após um movimento.",
          "why": "O coeficiente deve ser pelo menos 1. Multiplique por dez e diminua o expoente em um. O tamanho permanece o mesmo."
        }
      ],
      "answer": "cerca de 2,6 × 10⁷ vezes mais pesado"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Um expoente negativo torna o número inteiro negativo.",
      "whyItFails": "O expoente registra a divisão por uma potência de dez. Ele não diz nada sobre o sinal do coeficiente. 4,2 × 10⁻⁴ significa 4,2 dividido por 10.000. Isso é 0,00042 e é positivo. Um sinal de menos na frente, como em −4,2 × 10⁴, é uma declaração separada. Confundir os dois transforma uma medição positiva minúscula em uma negativa.",
      "correction": "Leia o expoente como uma instrução de movimento. Positivo significa que o número comum é maior que o coeficiente. Negativo significa que é menor. O coeficiente carrega o sinal do valor, não o expoente.",
      "contrast": {
        "wrong": "4,2 × 10⁻⁴ é um número negativo porque o expoente é negativo",
        "right": "4,2 × 10⁻⁴ é positivo e igual a 0,00042; o expoente negativo registra a divisão por dez mil"
      }
    },
    {
      "id": "m2",
      "belief": "Para converter de volta, conte o número de zeros mostrados e escreva essa quantidade de algarismos.",
      "whyItFails": "O expoente conta as casas movidas. Ele não conta os zeros mostrados no coeficiente. 5,08 × 10³ contém um zero dentro de seu coeficiente. O expoente é três e a forma comum é 5.080. Contar zeros poderia dar 5.008 ou 500.800. Coloque os algarismos do coeficiente e mova a vírgula.",
      "correction": "Mova a vírgula uma casa para cada unidade do expoente. Escreva os algarismos na ordem. O expoente conta movimentos, não zeros.",
      "contrast": {
        "wrong": "5,08 × 10³ tem um zero, então é 5.008",
        "right": "5,08 × 10³ move a vírgula três casas, dando 5.080"
      }
    },
    {
      "id": "m3",
      "belief": "A multiplicação em notação científica também multiplica as potências de dez.",
      "whyItFails": "Multiplicar 10⁵ por 10⁻² dá 10³, não 10⁻¹⁰. Os expoentes somam-se. Multiplicar as potências confunde duas leis de expoentes. Uma lei soma os expoentes e a outra multiplica a potência. Os coeficientes multiplicam, mas as potências combinam-se somando.",
      "correction": "Use duas linhas. Multiplique os coeficientes, depois some os expoentes. Verifique o tamanho. Um produto de 10⁵ e 10⁻² deve ficar próximo de 10³.",
      "contrast": {
        "wrong": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10⁻¹⁰",
        "right": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1,2 × 10⁴"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Escreva 0,00063 em notação científica.",
      "hint": "Encontre o primeiro algarismo diferente de zero e coloque a vírgula após ele. Conte as casas que a vírgula moveu. O número é menor que um, então o sinal segue disso.",
      "answer": "6,3 × 10⁻⁴. A vírgula move quatro casas para a direita e o número é menor que um.",
      "feedback": {
        "correct": "O coeficiente situa-se entre 1 e 10. O expoente conta quatro casas. O sinal de menos registra que o original é menor que um.",
        "incorrect": "O primeiro algarismo diferente de zero é 6, então o coeficiente é 6,3. A vírgula move quatro casas de 0,00063 para 6,3. O original é menor que um, então o expoente é quatro negativo."
      }
    },
    {
      "id": "p2",
      "prompt": "Escreva 4,07 × 10³ como um número comum.",
      "hint": "Mova a vírgula três casas para a direita. Mantenha os algarismos 4, 0 e 7 na ordem. Não conte os zeros no coeficiente.",
      "answer": "4,070",
      "feedback": {
        "correct": "Você moveu a vírgula três casas e manteve o zero dentro do coeficiente. O número comum é 4.070, não 4.007.",
        "incorrect": "O expoente 3 significa três casas para a direita: 4,07, depois 40,7, depois 407, depois 4.070. O zero pertence entre o 4 e o 7. Ele é parte do coeficiente."
      }
    },
    {
      "id": "p3",
      "prompt": "Calcule (5 × 10⁶) ÷ (2 × 10²). Dê a resposta em notação científica.",
      "hint": "Divida os coeficientes e subtraia os expoentes. Se o coeficiente cair entre 1 e 10, pare por aí.",
      "answer": "2,5 × 10⁴",
      "feedback": {
        "correct": "A divisão dos coeficientes dá 2,5 e a subtração dos expoentes dá 10⁴. A resposta já está em notação científica.",
        "incorrect": "Divida 5 por 2 para obter 2,5. Depois subtraia os expoentes: 6 − 2 = 4. A resposta é 2,5 × 10⁴, não 2,5 × 10³ ou 2,5 × 10⁸."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Escreva 0.00000082 em notação científica.",
      "modelAnswer": "8.2 × 10⁻⁷",
      "marking": [
        "Coloca a vírgula decimal após o primeiro algarismo diferente de zero para obter um coeficiente entre 1 e 10.",
        "Conta sete casas de deslocamento e usa um expoente negativo porque o número original é menor que um."
      ],
      "check": {
        "accepted": [
          "8.2 × 10⁻⁷",
          "8.2 x 10^-7",
          "8.2*10^-7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Um aluno escreve 0.00036 como 36 × 10⁻⁵. Explique por que isso não está em notação científica. Dê a resposta correta em notação científica.",
      "modelAnswer": "O coeficiente 36 não está entre 1 e 10, portanto a representação não está em notação científica, embora seu valor esteja correto. Reescreva 36 como 3.6 × 10¹ e combine as potências: 3.6 × 10¹ × 10⁻⁵ = 3.6 × 10⁻⁴. O valor permanece inalterado, mas o coeficiente agora está no intervalo exigido. Isso também mostra por que 36 × 10⁻⁵ e 3.6 × 10⁻⁴ são o mesmo número escrito de duas maneiras.",
      "marking": [
        "Afirma que o coeficiente deve ser pelo menos 1 e menor que 10, então 36 está fora do intervalo permitido.",
        "Reescreve 36 como 3.6 × 10¹ e combina as potências corretamente.",
        "Fornece 3.6 × 10⁻⁴ e explica que o valor não foi alterado."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Calcule (2.4 × 10³) × (5 × 10⁴). Dê a resposta em notação científica.",
      "modelAnswer": "1.2 × 10⁸",
      "marking": [
        "Multiplica os coeficientes para obter 12 e soma os expoentes para obter 10⁷.",
        "Reescreve 12 × 10⁷ como 1.2 × 10⁸ para que o coeficiente fique entre 1 e 10."
      ],
      "check": {
        "accepted": [
          "1.2 × 10⁸",
          "1.2 x 10^8",
          "1.2*10^8"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Uma empresa de armazenamento anuncia um centro de dados que comporta 8.4 × 10¹⁵ bytes. Um smartphone comporta 1.28 × 10¹¹ bytes. A empresa afirma que o centro de dados comporta cerca de 10.000 vezes mais dados do que o telefone. Teste a afirmação usando notação científica. Expresse a razão com dois algarismos significativos.",
      "whyItTransfers": "O aluno deve escolher a divisão em vez da multiplicação, subtrair um par de expoentes corretamente e então interpretar o resultado como uma afirmação de ordem de magnitude. A situação é nova, mas a estrutura é a mesma comparação usada na lição: dividir os coeficientes, subtrair os expoentes e ler o fator restante de dez como escala.",
      "answer": "A razão é (8.4 × 10¹⁵) ÷ (1.28 × 10¹¹). Os coeficientes resultam em 8.4 ÷ 1.28 = 6.5625, e os expoentes resultam em 10⁴, portanto a razão é 6.5625 × 10⁴, ou cerca de 6.6 × 10⁴. Isso é cerca de 66.000 vezes, não 10.000 vezes. A afirmação da empresa está subestimada por um fator de cerca de 6.6; em ordens de magnitude, está mais próxima de cinco ordens de magnitude do que de quatro.",
      "marking": [
        "Monta uma divisão das duas quantidades em notação científica.",
        "Divide os coeficientes e subtrai os expoentes corretamente para obter 6.5625 × 10⁴.",
        "Converte o resultado para cerca de 66.000 e compara com os 10.000 alegados, observando que a afirmação está subestimada.",
        "Expressa a razão com dois algarismos significativos como 6.6 × 10⁴."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Escreva 7.200.000 em notação científica.",
      "answer": "7.2 × 10⁶, porque a vírgula decimal se move seis casas para a esquerda de 7.200.000 para 7.2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Qual é maior, 9.1 × 10³ ou 1.2 × 10⁴? Explique sem expandir nenhum dos números.",
      "answer": "1.2 × 10⁴ é maior. Seu expoente é um maior, então ele é multiplicado por um fator extra de dez; 1.2 × 10⁴ = 12.000, enquanto 9.1 × 10³ = 9.100. O expoente decide antes do coeficiente.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Calcule (8 × 10⁻³) ÷ (4 × 10⁻⁶) e dê a resposta em notação científica.",
      "answer": "Divida os coeficientes para obter 2 e subtraia os expoentes: −3 − (−6) = 3. A resposta é 2 × 10³, que é 2.000.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Você consegue escrever números grandes e pequenos em notação científica e explicar o sinal do expoente?",
    "Você consegue converter um número da notação científica de volta para a forma comum sem perder zeros?",
    "Você consegue multiplicar e dividir números em notação científica e ajustar o coeficiente?",
    "Você consegue somar ou subtrair números em notação científica igualando as potências de dez?",
    "Você consegue comparar números em notação científica pelo expoente e explicar ordens de magnitude?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cada potência de dez é lida como uma frase, como três vírgula seis vezes dez elevado à potência seis, e cada movimento é descrito como casas para a esquerda ou direita em vez de um deslocamento visual de um ponto."
    },
    {
      "need": "low-vision",
      "alternative": "A notação é definida no mesmo texto ampliado da prosa, e o expoente é falado no nome acessível, além de ser desenhado como um sobrescrito, para não depender de um tipo elevado minúsculo."
    },
    {
      "need": "dyslexia",
      "alternative": "O método de conversão é apresentado como três ações numeradas — encontre o primeiro algarismo, mova a vírgula, conte os movimentos — com uma linha por ação em vez de um parágrafo denso."
    },
    {
      "need": "motor",
      "alternative": "Todas as respostas são digitadas; não é necessário arrastar uma vírgula decimal ou usar um controle deslizante interativo."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Escrito para a OpenMind.",
      "reproduction": "none",
      "note": "Todas as explicações, exemplos, itens de prática, prompts de avaliação e a transferência sobre o centro de dados são originais da OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Escopo citado em relação ao conteúdo da disciplina de matemática do GCSE publicado para notação científica.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Equipa curricular da OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "pt",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Portuguese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const PORTUGUESE_TITLE = "Notação científica";
