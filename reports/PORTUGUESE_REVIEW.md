# Portuguese draft review

**Status: DRAFT taught edition. Not reviewed by a native Portuguese-speaking teacher yet.**

This file records what the machine draft is unsure about. It is not a review. A native Portuguese-speaking teacher must read every lesson and decide each item below. The Portuguese pages carry the same warning in Portuguese. The English repeat is hidden on Portuguese pages.

## Variant chosen

The draft uses **Brazilian Portuguese (pt-BR)**. The app's Portuguese interface and voice settings use Brazilian Portuguese. Portugal, Angola, Mozambique and Cabo Verde use European Portuguese school wording in several places. Where a difference is a known school term, the lesson uses the Brazilian term and puts the other in brackets once. The table below records those places.

Expect the other variant to differ most in:

- **coeficiente angular** (Brazil) vs **declive** (Portugal, Cabo Verde).
- **fórmula resolutiva / fórmula de Bhaskara** (Brazil school) vs **fórmula resolvente** (Portugal).
- **organelas** (Brazil) vs **organelos** (Portugal, Mozambique, Cabo Verde).
- **porcentagem** (Brazil) vs **percentagem** (Portugal).
- **ordem das operações** (Brazil school) vs **prioridade das operações** (Portugal curriculum).
- **cálculo estequiométrico / estequiometria** (Brazil) vs **cálculos estequiométricos / relações estequiométricas** (Portugal).
- **quantidade de matéria** (modern official term) vs older **quantidade de substância**; school shorthand **cálculo de mols**.
- Spelling in some Mozambique INDE/IEDA material keeps pre-AO forms (**fracções, eléctrico, factores, reacções, electrões**). Cabo Verde current material uses post-AO forms.

## What was checked, and what was not

- The 24 lessons are complete translations of the 24 English authored lessons, in app order.
- Structure, IDs, maths, figures, answer keys and code are unchanged; only words were translated.
- `translationProblems` reports 0 structural problems for all 24, and the untranslated share is below the project allowance.
- No lesson claims a human review. Every record says `status: "machine"` and `declaredStatus: "draft"`.
- Every lesson now carries the full question-first taught path: a try-it before each rule, worked steps, a quick check, re-teach notes, examples and a recap. A machine pass fixed wrong facts, thin explanations and awkward Portuguese; no human reviewed it.
- Each lesson has Brazilian Portuguese audio frames generated on this machine with the piper voice `pt_BR-faber-medium` (530 frames, 20-23 per lesson, plus subject instruction clips). The audio is computer-generated and no native teacher has checked it.
- **Not checked:** native fluency, local school usage, currency, curriculum level, or whether a Portuguese teacher would teach the idea this way. Those are the rows below.

## Sources

See `reports/PORTUGUESE_SOURCES.md` for the BNCC, Portugal Aprendizagens Essenciais, Mozambique/Cabo Verde/Angola material, standards and dictionaries used for term choices.

## One row per lesson

| Concept | Portuguese title | Sentences and terms I am unsure about | What to check |
|---|---|---|---|
| `place-value` | Valor posicional | « valor posicional » é o termo da BNCC e de Portugal; « valor de posição » e « ordens e classes » também aparecem em materiais escolares. Confirmar a formulação do livro local.<br>« forma decomposta » para *expanded form*. Em alguns livros brasileiros aparece « forma expandida » ou « decomposição ». Confirmar.<br>« marcador de posição » para *placeholder*. É uma descrição; verificar o termo usado em sala de aula.<br>« transporte » para *carry*. No Brasil também se diz « vai um » e « reserva ». Confirmar o termo do manual.<br>« quadro » para *array* (fileiras e colunas). Alguns manuais dizem « arranjo retangular ». Confirmar.<br>« Quatorze » é a forma usada no Brasil; em Portugal também se escreve « catorze ». A lição usa « quatorze ».<br>Números como 3.040 e 3.400 usam o ponto como separador de milhar brasileiro. A resposta aceita mantém « 3,040 » do inglês. Um professor deve confirmar se o aluno pode escrever com ponto ou vírgula.<br>Frase: « Nada no próprio algarismo decide isso. » Verificar se soa natural para alunos dos anos finais.<br>Frase: « Ler por coluna corrige esse hábito. » Verificar registro e clareza.<br>Frase: « O zero é um marcador de posição e faz trabalho de verdade. » Verificar se « faz trabalho de verdade » é adequado para a sala de aula.<br>Frase: « Novecentos e noventa e nove tem três algarismos. » Verificar a concordância em português brasileiro falado e escrito (« têm » / « tem »).<br>Todos os números, figuras e chaves numéricas foram mantidos. | ler a lição inteira com um professor de matemática; confirmar « valor posicional », « forma decomposta », « marcador de posição », « transporte », « quadro » e o separador de milhar (ponto ou vírgula), e verificar que 452, 3.040, 3.400 e as figuras não mudaram. |
| `multiplication` | Multiplicação | « fatores » e « produto » são usados; « multiplicando » e « multiplicador » não aparecem. Confirmar se o livro local os introduz.<br>« método da grade » para *grid method*. Não há termo oficial único; alguns manuais dizem « método da malha », « algoritmo da decomposição » ou « método das áreas ». Confirmar.<br>« produtos parciais » é usado. Confirmar a forma local.<br>« transporte » para *carry*; no Brasil também se diz « vai um » / « reserva ». Confirmar.<br>« lei comutativa » e « lei distributiva »; muitos manuais dizem « propriedade comutativa » e « propriedade distributiva ». Confirmar o termo do currículo local.<br>« modelo de área » é usado; verificar se o manual local usa « modelo de área » ou « representação retangular ».<br>« tabuada » é usado; confirmar que é o termo esperado.<br>Frase: « Sete responderia quatro mais três. » Verificar se a frase é clara para alunos pequenos.<br>Frase: « Um quadro é outra imagem da mesma coisa. » Verificar se « quadro » comunica *array*.<br>Frase: « Vinte e três não é um fato que a tabuada guarda. » Verificar o registro.<br>Frase: « O posicionamento é a matemática. » Verificar se é natural em português escolar.<br>Exemplo do piso: « assentador » para *tiler*, « pisos » para *tiles* e « van » para *van*. Confirmar os termos locais (« azulejador », « lajotas/azulejos », « furgão »).<br>O formato decimal usa vírgula (0,5; 0,4), como no português brasileiro; os valores e as respostas aceitas numéricas não mudaram.<br>Todos os números, figuras e chaves numéricas foram mantidos. | ler os exemplos resolvidos e os comentários de erro com um professor de matemática; confirmar « método da grade », « produtos parciais », « transporte/vai um », « lei/propriedade », « modelo de área », « quadro » e os termos do exemplo do piso, e verificar que 23, 14, 0,5 e as figuras não mudaram. |
| `negatives` | Números inteiros | « números inteiros » é o termo da BNCC para o conjunto; a lição usa também « números negativos » ao longo do texto. Portugal e Moçambique usam « números inteiros relativos ». Confirmar qual termo o manual local usa como título.<br>« reta numérica » é o termo brasileiro; Portugal e Moçambique usam « reta graduada » / « reta numérica ». Confirmar.<br>« inverso » para *reciprocal*. No Brasil também se diz « inverso multiplicativo » ou « recíproco ». Confirmar o termo do manual.<br>« virada de sinal » para *sign flip*. É uma descrição; verificar se o professor prefere « troca de sinal ».<br>« menos sete » para « negative seven ». Confirmar se o manual local escreve « −7 » e lê « menos sete ».<br>« fração negativa » e « frações negativas ». Confirmar se o livro local introduz esse conteúdo nesta ordem.<br>Frase: « Sete é maior que dois. Mas menos sete está mais à esquerda que menos dois. » Verificar clareza e ritmo.<br>Frase: « Uma dívida de três é cancelada. Você não deve mais três, então está três melhor. » Verificar registro e clareza.<br>Frase: « A operação nomeia o movimento. O sinal nomeia a direção. » Verificar se é natural em sala de aula.<br>Frase: « Um padrão mostra a regra sem declará-la. » Verificar o termo « padrão » em matemática escolar.<br>Frase: « O sinal viaja com cada numerador. » Verificar a metáfora.<br>Frase: « Os dois valores estão à esquerda de zero. » Verificar se a referência a uma reta numérica fica clara sem a figura.<br>As notações « −1 7/8 » e « 5 − (−3) » foram mantidas. As chaves numéricas e as respostas aceitas não mudaram.<br>Nos itens estruturados, os rótulos simbólicos e os valores aceitos foram mantidos; os enunciados e as explicações foram traduzidos. | ler a lição inteira com um professor de matemática; confirmar « números inteiros/negativos », « reta numérica », « inverso/recíproco », « virada/troca de sinal » e a leitura de « menos sete », e verificar que os sinais, as frações, as figuras e as chaves dos itens estruturados não mudaram. |
| `fractions` | Frações | « fração unitária » para *unit fraction*. Confirmar o termo local; alguns materiais dizem « fração de numerador 1 ».<br>« fração imprópria » para *improper fraction*. Portugal e Brasil usam o termo; confirmar a definição do manual local.<br>« número misto » é o termo brasileiro. Em Portugal e em Moçambique aparece « número fracionário ». A lição usa « número misto ».<br>« fração equivalente » é usado; Portugal também usa « frações equivalentes ». Confirmar a forma do manual.<br>« denominador comum » e « simplificar » / « cancelar ». Confirmar a ordem e o termo « cancelar » no livro local.<br>« reta numérica » é o termo brasileiro; Portugal e Moçambique usam « reta numérica » / « reta graduada ». Confirmar.<br>« porcentagem » é o termo brasileiro; Portugal e a África lusófona usam « percentagem ». A lição usa « porcentagem » uma vez e « por cento » em outros pontos.<br>« zero vírgula setenta e cinco » usa a vírgula decimal brasileira. A notação matemática foi escrita como « 0,75 »; as chaves numéricas e os valores não mudaram.<br>Frase: « Um inteiro e três quartos » para *one and three quarters*. Verificar se o manual local usa « um inteiro e três quartos » ou « um e três quartos ».<br>Frase: « A linha significa sobre, não subtração. » Verificar a clareza para alunos do ensino fundamental.<br>Frase: « Um quarto é uma fração unitária, e um oitavo também. » Verificar o ritmo e a concordância.<br>Frase: « A comparação é a mesma que o exemplo resolvido fez. » Verificar o registro.<br>Nome próprio « Sam » foi mantido.<br>Todos os números, figuras, rótulos de seção e chaves numéricas foram mantidos; a resposta aceita mantém as formas em inglês e acrescenta « oito doze avos ». | ler a lição inteira com um professor de matemática; confirmar « fração unitária », « fração imprópria », « número misto », « fração equivalente », « denominador comum », « reta numérica », « porcentagem » e « um inteiro e três quartos », e verificar que 3/4, 6/8, 0,75 e as figuras não mudaram. |
| `fraction-ops` | Operações com frações | «número misto (em Portugal, número fracionário)»: o Brasil usa «número misto»; Portugal e a África lusófona podem usar «número fracionário». Verificar a forma do manual local.<br>«fração própria» e «fração imprópria»: termos usados no Brasil e em Portugal; Moçambique escreve «fracções próprias, impróprias e aparentes». Verificar a ortografia local.<br>«denominador comum», «numerador», «recíproco»: termos escolares correntes. Verificar se o manual local diz «inverso» em vez de «recíproco».<br>«2/3 × 3/5 = 2/5» e todos os números, frações e figuras foram mantidos iguais ao original em inglês.<br>A imagem da reta numérica usa «quatro sextos» como rótulo do salto; verificar se o manual local usaria «4/6».<br>Frase: «uma cópia e meia» para «one and a half copies» pode soar estranha; verificar uma forma mais natural. | reler com um professor de matemática; confirmar «número misto»/«número fracionário», «fração própria/imprópria», «recíproco» e a naturalidade das frases sobre «parte de uma parte». |
| `factors-primes` | Divisores, múltiplos e números primos | «MDC» e «MMC»: siglas brasileiras de máximo divisor comum e mínimo múltiplo comum. Portugal escreve «m.d.c.» e «m.m.c.»; a lição usa as siglas brasileiras e registra as formas portuguesas uma vez.<br>«fatoração em primos»: Brasil; Portugal diz «decomposição em fatores primos». A lição usa «fatoração em primos» e mantém «fatores primos».<br>«notação de potência» e «expoente»: termos correntes; verificar se o manual local diz «forma de potência» ou «notação exponencial».<br>«árvore de fatores» e «folhas primas»: termos de sala de aula. Verificar se o manual local fala em «árvore de decomposição».<br>Os exemplos usam «£»? Não: esta lição não usa moeda. Os relógios usam 09:00 e 10:12, como no original.<br>«1 é a unidade»: frase pode ser substituída por «1 não é primo nem composto» em alguns manuais.<br>A tabela da avaliação foi traduzida, mas as chaves numéricas e os números ficaram iguais. | confirmar com um professor de matemática se «MDC/MMC» ou «m.d.c./m.m.c.» devem aparecer como forma principal; confirmar «fatoração em primos»/«decomposição em fatores primos» e «árvore de fatores». |
| `decimals` | Números decimais | Variante: português do Brasil. Em Portugal e nos países africanos de língua portuguesa, muitos materiais escolares usam a vírgula como separador decimal (`0,45`). A lição mantém os números com ponto decimal (`0.45`) porque a regra do lote manda não mudar os números nem os símbolos. Vérificar se o aluno lê `0.45` sem confusão.<br>« valor posicional »: termo usado pela BNCC e pelos materiais portugueses. Em Portugal também se fala de « valor de posição » e de « ordens e classes ». Vérificar a formulação local.<br>« dízima finita » / « dízima periódica »: o Brasil usa « dízima periódica »; Portugal usa « dízima finita ou infinita periódica ». A lição usa « dízima finita » e « dízima periódica ».<br>« fração geratriz »: aparece no programa brasileiro para converter dízima periódica em fração. A lição não usa esse nome; usa o método da subtração. Vérificar se o professor quer o termo « fração geratriz ».<br>« ponto decimal »: escolha para acompanhar o ponto de `0.45`. No Brasil o nome escolar costuma ser « vírgula decimal ». Confirmar se o texto deve dizer « vírgula » mesmo com o ponto escrito.<br>« número racional »: definição « um inteiro sobre outro » é uma simplificação escolar. Vérificar se convém ao nível.<br>« 0.999... = 1 »: o argumento é intuitivo e algébrico, não uma demonstração por limites. Vérificar se um professor de ensino médio quer a justificativa por sequências.<br>« R$ »: os exemplos de dinheiro foram mantidos em libras (`£1`, `£0.33`) porque os símbolos originais não podem mudar. Vérificar se a turma deve converter para reais.<br>Frases a rever: « Quarenta e cinco centésimos é menos que nove décimos. »; « O zero interno mantém uma coluna aberta. »; « Um decimal que repete continua sendo um número racional. »; « O ponto decimal só marca onde a coluna das unidades termina. ». | ler as cinco seções, os quatro exemplos resolvidos e as avaliações com um professor de matemática; confirmar « valor posicional », « dízima finita», « dízima periódica », « fração geratriz » e o uso de ponto contra vírgula; conferir se os números, as figuras e as respostas aceitas continuam iguais aos da lição em inglês. |
| `percentages` | Porcentagens | Variante: português do Brasil. A lição usa « porcentagem ». Portugal e os países africanos de língua portuguesa usam « percentagem ». A lição registra « percentagem » nas notas e na revisão, mas não a coloca entre parênteses em cada frase.<br>« multiplicador »: termo usado no Brasil e em Portugal para o fator de variação. Vérificar se o manual local o usa antes desta lição.<br>« desconto », « aumento », « redução »: termos padrão. Em Portugal « descida » ou « redução » podem aparecer para uma queda percentual. Confirmar.<br>« porcentagem inversa »: expressão brasileira para « reverse percentage ». Em Portugal fala-se « percentagem inversa » ou « cálculo da percentagem inicial ». Vérificar o nome local.<br>« valor original » / « preço original »: escolha clara. Confirmar se o manual local diz « preço inicial ».<br>« por cento »: a lição usa « por cento » separado, como no Brasil. Em Portugal também se escreve « por cento »; a forma « porcento » é brasileira informal. Vérificar.<br>Moeda: os exemplos mantêm libras (`£40`, `£48`, `£60`, `£36`, `£68`, `£80`) porque os símbolos originais não podem mudar. Vérificar se a turma deve converter para reais.<br>Frases a rever: « Uma porcentagem não é uma quantidade. É uma parte de um todo, contada em centésimos. »; « Uma parte de dez por cento dá uma conferência rápida de tamanho. »; « A porcentagem foi aplicada ao todo errado. »; « Só um par cujo produto é 1 devolve o início. »; « O segundo desconto é tirado do preço já reduzido. ».<br>Resposta aceita: `80 libras` foi acrescentada à lista original (`80`, `£80`, `80 pounds`). Confirmar se a variante local de « pounds » deve ficar. | ler a introdução, as três seções, os três exemplos resolvidos, as práticas e as avaliações com um professor de matemática; confirmar « porcentagem » contra « percentagem », « porcentagem inversa », « preço original » e « multiplicador »; verificar os exemplos com libras e se os números, figuras e respostas aceitas continuam iguais aos do inglês. |
| `order-ops` | Ordem das operações | Variante: português do Brasil. O Brasil diz comumente « ordem das operações »; o programa português fixa « prioridade das operações ». A lição usa « ordem das operações » e registra « prioridade » uma vez no texto e na revisão.<br>« parênteses »: forma brasileira. Em Portugal usa-se « parêntesis ». Vérificar se a turma local reconhece « parênteses ».<br>« potências » / « expoente »: termos usados no Brasil e em Portugal. O texto em inglês diz « indices »; a tradução usa « potências » e « expoente », nunca « índice » para expoente.<br>« expressão numérica »: o Brasil usa essa expressão para o objeto; Portugal também. Vérificar o nível em que o termo aparece.<br>« da esquerda para a direita »: fórmula escolar padrão. Confirmar se o manual local usa « da esquerda para a direita » ou « pela ordem ».<br>Exemplo do táxi: a lição mantém libras (`£3`, `£2`, `£17`) porque os símbolos originais não podem mudar. Vérificar se a turma deve converter para reais.<br>Frases a rever: « A multiplicação tem prioridade por uma razão. »; « A convenção protege o agrupamento que a multiplicação já significa. »; « Você pode acrescentar parênteses, não só obedecê-los. »; « Trabalhar de trás para frente a partir do alvo é o raciocínio que uma questão de parênteses pede. »; « Um sinal de divisão nunca agarra uma multiplicação seguinte. ». | ler a introdução, as três seções, os exemplos e as avaliações com um professor de matemática; confirmar « ordem das operações » contra « prioridade das operações », « parênteses » contra « parêntesis » e o uso de « potência » e « expoente »; conferir os símbolos, os números e as respostas aceitas. |
| `indices-intro` | Potências: introdução | Variante: português do Brasil. O título e o texto usam « potências » e « expoente ». A palavra inglesa « index » foi traduzida por « expoente »; « índice » costuma designar o índice da raiz em português escolar, não o expoente. Vérificar se o manual local usa « expoente » em todo o percurso.<br>« propriedades das potências »: expressão escolar usual no Brasil. Em Portugal também se fala « regras das potências » ou « leis das potências ». Confirmar a formulação local.<br>« raiz cúbica », « raiz quarta », « raiz quadrada »: termos padrão. Em Portugal e em África usa-se a mesma família.<br>« recíproco »: no Brasil também se diz « inverso multiplicativo ». Vérificar se o manual local prefere « inverso ».<br>« potência de potência »: expressão brasileira comum. Em Portugal diz-se « potência de uma potência » ou « potência de potência ». Confirmar.<br>« índice »: aparece uma vez no texto como sinônimo possível de « expoente », mas a lição logo adota « expoente ». Vérificar se essa menção deve ficar.<br>Frases a rever: « O expoente conta cópias. Ele não multiplica. »; « Essa condição não é enfeite. »; « A subtração cancela cópias. »; « Um expoente negativo move a potência para baixo do traço da fração. »; « Uma regra que falha em a = 2 não é regra. »; « A potência pertence só ao número sobre o qual está escrita. ».<br>Notação: todos os expoentes, raízes, sinais e números foram mantidos como no inglês. Confirmar que a leitura em voz alta de `aᵐ⁄ⁿ` e `27²⁄³` não depende da posição do sobrescrito. | ler a introdução, as quatro seções, os três exemplos resolvidos e as avaliações com um professor de matemática; confirmar « expoente » em vez de « índice », « propriedades das potências », « recíproco » contra « inverso » e a leitura das notações; conferir se todos os números, símbolos e respostas aceitas continuam iguais. |
| `algebra-expressions` | Expressões algébricas | «desenvolver» para «expand»: escolha brasileira corrente; Portugal também usa «desenvolver» e «levantar parênteses». Verificar o termo do manual local.<br>«termos semelhantes», «coeficiente», «parte literal», «incógnita» e «variável»: termos usados no Brasil. Portugal pode dizer «termos com a mesma parte literal» e «incógnita»; verificar.<br>«modelo de área»: termo corrente; alguns manuais dizem «modelo geométrico» ou «representação em área».<br>A lição mantém «£3» no exemplo do caderno, como no original inglês. Verificar se o manual local usa «R$» ou outra moeda.<br>«x²» e todos os símbolos, expressões e números foram mantidos iguais.<br>Frase: «três caixas e quatro fichas soltas» — verificar se «fichas» é natural para o contexto escolar local. | reler com um professor de matemática; confirmar «desenvolver parênteses», «termos semelhantes», «parte literal» e «modelo de área», e decidir se a moeda do exemplo deve mudar. |
| `algebra-expand` | Desenvolver expressões | Termo: «desenvolver» para *expand*. No Brasil, «expandir parênteses» também aparece, mas não é o rótulo escolar mais estável. Confirmar com o livro didático local.<br>Termo: «coeficiente do termo médio» para *middle coefficient*. Confirmar se o manual diz «coeficiente do termo central» ou «coeficiente de x».<br>Termo: «propriedade distributiva» para *distributive law*. Padrão no Brasil; confirmar «lei distributiva» em Portugal.<br>Termo: «diferença de dois quadrados» para *difference of two squares*. Padrão; confirmar a ordem usada no manual local.<br>Termo: «produtos cruzados» para *cross products*. Em alguns livros: «termos cruzados» ou «produtos cruzados». Confirmar.<br>Termo: «parênteses» para *brackets*. No Brasil é o termo usual; em Portugal também se diz «parênteses».<br>Frase: «A lengalenga pode dar os símbolos certos.» Verificar se «lengalenga» é natural para alunos brasileiros ou se «macete» é mais claro.<br>Frase: «Se você os descarta, o valor muda.» Verificar o registro e a clareza.<br>Frase: «As peças cruzadas são retângulos de verdade, não extras opcionais.» Verificar a metáfora.<br>Portugal/África: em Portugal usa-se mais «levantar parênteses» e «caso notável» para produtos notáveis; a aula usa «produtos notáveis» e «desenvolver». | ler a aula inteira com um professor de matemática; confirmar «desenvolver», «coeficiente do termo médio», «propriedade distributiva», «diferença de dois quadrados», «parênteses» e «produtos cruzados», e verificar que os números, os sinais e as figuras não mudaram. |
| `linear-equations` | Equações do 1.º grau | «equação do 1.º grau»: termo brasileiro corrente; a BNCC usa «equações polinomiais do 1º grau». Portugal usa «equações do 1.º grau a uma incógnita». Verificar a forma do manual local.<br>«membro» (lado da equação), «incógnita», «coeficiente» e «substituição»: termos escolares. Verificar se o manual local usa «membro» ou «lado».<br>«equilíbrio» e «balança»: a metáfora está no original; verificar se o manual local a usa.<br>«inversa» para a operação que desfaz outra: termo corrente; alguns manuais dizem «operação inversa».<br>A lição mantém «£25», «£40», «£0,10» e «£0,05» do original inglês. Verificar a moeda local.<br>A frase «Passe o 5 para o outro lado» é apresentada como atalho errado; verificar se soa natural em português do Brasil. | confirmar com um professor de matemática «equação do 1.º grau», «membro», «operação inversa» e a moeda dos exemplos; verificar que todos os números e equações continuam iguais ao inglês. |
| `coordinates` | Coordenadas cartesianas | Termo: «par ordenado» para *ordered pair*. Padrão no Brasil; confirmar se o manual local usa «par coordenado».<br>Termo: «plano cartesiano» para *coordinate plane/grid*. Padrão no Brasil; em Portugal também se diz «referencial cartesiano».<br>Termo: «quadrante» para *quadrant*. Padrão.<br>Frase: «Um gráfico lido a olho pode errar por um quadrado.» Verificar se «errar por um quadrado» é claro; talvez «errar por uma unidade da grade».<br>Frase: «Ela guarda todo par que obedece a uma regra.» Verificar o registro e a clareza para o ensino fundamental.<br>Frase: «Isso protége de um eixo mal rotulado.» Verificar a concordância e o uso de «proteger» com «de».<br>Portugal/África: em Portugal e em Cabo Verde, «referencial cartesiano» é comum; no Brasil, «plano cartesiano». Em Moçambique, «recta graduada» pode aparecer para reta numérica, mas nesta aula se usa «reta numérica». | ler a aula inteira com um professor de matemática; confirmar «par ordenado», «plano cartesiano», «quadrante», «origem» e «interseção», e verificar que os pontos, os sinais e as figuras não mudaram. |
| `straight-lines` | Reta e coeficiente angular | Termo: «coeficiente angular» para *gradient*. Escolha brasileira. Em Portugal, Angola, Moçambique e Cabo Verde usa-se «declive». A aula não repete «declive» em todas as frases; a revisão deve decidir se o parêntese aparece uma vez.<br>Termo: «interseção com o eixo y» e «interseção com o eixo x» para *y-intercept/x-intercept*. No Brasil também se diz «coeficiente linear» para a interseção y. Confirmar o termo do livro local.<br>Termo: «reta perpendicular» e «retas paralelas». Padrão.<br>Termo: «recíproco negativo» para *negative reciprocal*. Confirmar se o manual diz «inverso negativo» ou «oposto do inverso».<br>Frase: «Um táxi cobra £3 para começar e £2 por quilômetro.» A moeda ficou em libras (£), como no original. Verificar se a aula deve usar reais (R$) no Brasil ou outra moeda local.<br>Frase: «O coeficiente angular é uma taxa, não uma inclinação adivinhada a olho.» Verificar se «a olho» é adequado ao registro escolar.<br>Frase: «Um gráfico pode enganar se você não lê os eixos.» Verificar a clareza para o ensino fundamental.<br>Frase: «A reta não fica apenas menos inclinada.» Verificar a construção.<br>Portugal/África: o termo «declive» é obrigatório em Portugal; a aula diz «coeficiente angular» em todo o texto. Uma revisão europeia deve trocar o termo ou acrescentar «(declive)» na primeira ocorrência. | ler a aula inteira com um professor de matemática; confirmar «coeficiente angular», «interseção com o eixo y/x», «recíproco negativo», «paralelas», «perpendiculares» e a moeda dos exemplos, e verificar que as equações, os números e os gráficos não mudaram. |
| `quadratics` | Equações do 2.º grau | « equação do 2.º grau » é o termo escolar brasileiro e português. A BNCC usa também « equações polinomiais do 2º grau ». Verificar a forma do manual local.<br>« fórmula resolutiva » (Brasil) contra « fórmula resolvente » (Portugal). A lição não usa o nome da fórmula no corpo; se usar, confirmar a variante local.<br>« discriminante » e « Δ » são usados no Brasil e em Portugal. Confirmar se o manual local usa « delta » na fala da aula.<br>« raiz » e « raízes reais » são termos padrão. « solução » também é aceito. Verificar a preferência do manual.<br>« interseções com o eixo x » (Brasil) contra « interseções com o eixo dos xx » (Portugal). A lição usa a forma brasileira.<br>« vértice », « eixo de simetria », « ponto de virada » e « máximo/mínimo »: « ponto de virada » é uma explicação; o termo escolar usual é « vértice ». Verificar se o texto deve trocar « ponto de virada » por « vértice » em todos os lugares.<br>« parênteses » é o termo brasileiro. Em Portugal também se diz « parênteses curvos » em alguns manuais. Verificar.<br>« propriedade do produto nulo » é claro, mas alguns manuais dizem « lei do anulamento do produto » (Mozambique) ou « propriedade do zero ». A lição usa « produto nulo » e cita a ideia; confirmar o nome local.<br>« desenvolver » é usado para expandir; em Portugal também se diz « levantar os parênteses ». A lição usa « desenvolver » e « expandir » conforme o contexto. Confirmar se é preciso fixar um só termo.<br>« função quadrática » não aparece; a lição fala de « equação do 2.º grau » e « parábola ». Verificar se o manual local diferencia os dois nomes.<br>« rectângulo » contra « retângulo »: a lição usa a grafia brasileira pós-AO « retângulo ». Mozambique pode usar « rectângulo ». Confirmar a ortografia do manual.<br>« 2,4 segundos » e « 2,5 » usam vírgula decimal brasileira. Verificar se o professor local prefere ponto decimal ou se a vírgula é a regra.<br>Frase: « Zero é especial. » Verificar se a abertura é natural para a turma.<br>Frase: « Um aluno que conhece as três formas pode escolher a que a pergunta precisa. » Verificar a regência e o ritmo. | ler as quatro seções, os três exemplos resolvidos e a avaliação com um professor de matemática; confirmar « equação do 2.º grau », « discriminante », « fórmula resolutiva/resolvente », « vértice » e « interseções com o eixo x », e verificar que números, sinais e respostas numéricas não mudaram. |
| `surds` | Radicais e raízes quadradas | Termo: «radical» para *surd*. Não existe um equivalente escolar único em português para *surd*. A aula usa «radical» e «raiz exata». Confirmar se o livro local usa «radical irracional», «número irracional» ou «raiz irracional».<br>Termo: «radicando» para *radicand*. Padrão; confirmar se o manual local usa «radicando» ou «número sob a raiz».<br>Termo: «racionalizar o denominador» para *rationalise the denominator*. Padrão.<br>Termo: «conjugado» para *conjugate*. Padrão; confirmar «binómio conjugado» em Portugal.<br>Termo: «regra do produto para raízes» para *product rule for roots*. Confirmar se o manual local diz «propriedade dos radicais» ou «produto de radicais».<br>Frase: «Nenhuma fração ao quadrado dá exatamente 2.» Verificar a construção; talvez «Nenhuma fração elevada ao quadrado dá exatamente 2».<br>Frase: «Um número assim é chamado irracional.» Confirmar «número irracional» em vez de «irracional» sozinho.<br>Frase: «O decimal 1,414 guarda só quatro casas.» Verificar se «casas decimais» deve ser dito por extenso.<br>Frase: «Uma soma exata não combinada é uma resposta final.» Verificar a clareza.<br>Portugal/África: a grafia «radical» é usada no Brasil, em Portugal e em Cabo Verde; em Moçambique aparece «radical» e «radicais». O termo «surd» não deve ser traduzido como «surdo». | ler a aula inteira com um professor de matemática; confirmar «radical», «radicando», «racionalizar o denominador», «conjugado» e «regra do produto», e verificar que os índices, os sinais, os radicais e as respostas aceitas não mudaram. |
| `completing-square` | Completar o quadrado | « completar o quadrado » é usado no Brasil e em Portugal. Portugal também usa « método de completar o quadrado » (DGE). A lição usa a forma curta e cita o método.<br>« quadrado perfeito », « termo constante », « coeficiente » e « termo do meio » são termos escolares. Confirmar a ordem em que o manual local os introduz.<br>« ponto de virada » é uma explicação; o termo escolar usual é « vértice ». Verificar se o texto deve usar « vértice » em todos os lugares.<br>« mínimo » e « máximo » são usados no Brasil e em Portugal. Confirmar se o manual local fala de « valor mínimo » ou « mínimo da função ».<br>« eixo de simetria » é padrão. Confirmar a grafia e o uso local.<br>« parêntese » e « fator » são usados. Em Portugal, « parêntesis » (com i) é a forma usual. Verificar qual forma o manual local adota.<br>« produtos cruzados » e « termos cruzados » podem variar. A lição usa os dois. Confirmar qual é o termo do manual.<br>« diferença de dois quadrados » é o termo escolar. Confirmar se o manual diz « diferença de quadrados ».<br>« x² » e « (x + 3)² » são mantidos. A lição usa « ao quadrado » na leitura em palavras. Confirmar a leitura oral para leitor de tela.<br>« pátio » é uma tradução de « patio ». No Brasil, « quintal » ou « área externa » pode ser mais claro. Verificar o contexto do modelo de área.<br>« libras » e « £ » aparecem no problema de transferência. A lição mantém a libra porque o currículo citado é o GCSE. Verificar se a turma local prefere outra moeda.<br>Frase: « Some o canto e depois tire-o de volta » — verificar se « tire-o de volta » soa natural ou se « subtraia-o de novo » é melhor.<br>Frase: « O 9 somado sai, e o 5 entra. » Verificar o registro e a clareza. | ler as quatro seções, os três exemplos resolvidos e a avaliação com um professor de matemática; confirmar « completar o quadrado », « quadrado perfeito », « vértice », « mínimo/máximo » e « eixo de simetria », e verificar que as figuras, os números e os sinais não mudaram. |
| `electricity-circuits` | Circuitos elétricos | « circuito elétrico », « corrente elétrica », « tensão » e « resistência » são usados no Brasil. Portugal usa « diferença de potencial » e « corrente elétrica » e « resistência ». A lição usa « diferença de potencial » e « tensão » como equivalentes; confirmar se o manual local prefere um só termo.<br>« tensão » contra « voltagem »: « voltagem » é comum no Brasil, mas « tensão » é o termo escolar mais formal. Confirmar a preferência local.<br>« em série » e « em paralelo » são padrão no Brasil, Portugal, Angola, Mozambique e Cabo Verde. Confirmar se o manual local usa « associação em série » e « associação em paralelo ».<br>« amperímetro », « voltímetro », « resistor » e « ohm » são padrão. Em Portugal e na África, « resistência » e « condutor óhmico » podem aparecer; a lição usa « resistor ».<br>« Lei de Ohm » é padrão. A lição escreve « V = I R » e não usa o nome no corpo. Confirmar se o manual local usa « U = R I » (notação europeia) em vez de « V = I R ».<br>« lâmpada de filamento » contra « lâmpada incandescente ». A lição usa « lâmpada de filamento ». Confirmar o termo do manual local.<br>« termistor » e « diodo » são termos padrão. Confirmar a grafia local.<br>« diferença de potencial » é mais comum em Portugal; no Brasil usa-se « tensão » ou « ddp ». A lição alterna « diferença de potencial » e « tensão ». Verificar se a turma entende as duas formas.<br>« carga » e « coulomb » são mantidos. Confirmar a leitura de « C » e « Ω ».<br>« ampère » tem acento em português. A lição usa « ampère » e « ampères ». Confirmar a grafia do manual local.<br>« nó » para « junction » é usado. Em Portugal, « nó » também é usado. Confirmar se « junção » é mais claro.<br>« gráfico corrente-tensão » e « inclinação » são usados. Portugal pode dizer « declive » em vez de « inclinação » para a inclinação de uma reta. A lição usa « inclinação » para o gráfico. Confirmar.<br>« 12 V » e « 3 A » mantêm as unidades. Verificar se o manual local usa espaço antes da unidade.<br>Frase: « As duas regras são imagens espelhadas uma da outra. » Verificar a clareza da metáfora.<br>Frase: « O rótulo de tensão é escrito em cada ramo. » Verificar se « rótulo » é natural para a turma. | ler as quatro seções, os dois exemplos resolvidos e a avaliação com um professor de física; confirmar « tensão/diferença de potencial », « resistor/condutor óhmico », « em série/em paralelo », « ampère » e « lâmpada de filamento », e verificar que os valores, unidades e o diagrama não mudaram. |
| `moles-calcs` | Cálculos com quantidade de matéria | « quantidade de matéria » é o termo oficial moderno no Brasil e em Portugal. A lição também usa « quantidade em mols » e « número de mols » como explicação. Confirmar se o manual local usa « quantidade de substância » (termo mais antigo em Portugal).<br>« mol » é a unidade. A lição distingue « mol » (unidade) de « mols » (plural). Confirmar a grafia local.<br>« massa molar » e « massa molar relativa » são padrão. Em Portugal, « massa molar relativa » é « massa molecular relativa » em alguns manuais. Confirmar.<br>« constante de Avogadro » é padrão. Confirmar se o manual local usa « número de Avogadro ».<br>« concentração em quantidade de matéria » é o termo formal; a lição usa « concentração » e « concentração em mol/dm³ ». No Brasil, « concentração molar » e « molaridade » são comuns. Confirmar.<br>« mol/dm³ » é a unidade usada. No Brasil, « mol/L » é muito comum. A lição mantém « mol/dm³ » porque o currículo citado é o GCSE. Verificar se a turma local usa « mol/L ».<br>« dm³ » e « cm³ » são mantidos. Confirmar se o manual local usa « L » e « mL».<br>« coeficiente estequiométrico » e « proporção em mols » são usados. Confirmar se o manual local diz « proporção estequiométrica ».<br>« reagente limitante » e « reagente em excesso » são padrão no Brasil, Portugal e Cabo Verde. Confirmar a ordem dos termos no manual local.<br>« equação balanceada » (Brasil) contra « equação acertada » (Portugal). A lição usa « balanceada ». Confirmar.<br>« carbonato de cálcio », « hidróxido de sódio », « ácido clorídrico », « propano » e « magnésio » são mantidos. Confirmar a nomenclatura local.<br>« 6,02 × 10²³ » usa vírgula decimal brasileira. Em Portugal também se usa vírgula. Confirmar a notação do manual.<br>« Mᵣ » e « Mr » aparecem. Confirmar se o manual local usa « M » ou « Mr » para a massa molar relativa.<br>Frase: « Um mol é uma contagem que pode ser pesada. » Verificar se a abertura é natural.<br>Frase: « O reagente que acaba primeiro limita o produto. » Verificar o registro e a clareza. | ler as cinco seções, os três exemplos resolvidos e a avaliação com um professor de química; confirmar « quantidade de matéria », « massa molar », « concentração em mol/dm³ », « reagente limitante » e « equação balanceada », e verificar que as fórmulas, os números e as unidades não mudaram. |
| `equations-stoich` | Equações químicas e estequiometria | « massa molar » foi usado para *relative formula mass* (massa molar, g/mol). Em Portugal e em parte da África lusófona, « massa molar » e « massa molecular relativa » podem ser distinguidas de outro modo. Verificar o termo do manual local.<br>« índice » foi usado para *subscript*. Em alguns manuais brasileiros aparece « índice » ou « subscrito ». Confirmar.<br>« equação química » e « balanceamento » são usados; em Portugal também se diz « acerto de equações ». Confirmar a forma local.<br>« reagente limitante » é o termo usado; em Portugal e em Cabo Verde, « reagente limitante » também aparece. Confirmar.<br>« propano », « metano », « monóxido de carbono » e « peróxido de hidrogénio/peróxido de hidrogênio »: a grafia portuguesa europeia usa « hidrogénio »; o texto usa « hidrogênio » (pt-BR).<br>« líquido » em « no líquido » para *net*: em português escolar, « efeito líquido » ou « saldo líquido » pode ser mais claro.<br>Frase: « A química tem uma afirmação central sobre os átomos. » Verificar o registro para o ensino médio.<br>Frase: « A equação ficaria balanceada e falsa. » Verificar se soa natural.<br>Frase: « O trabalho quantitativo tem três passos » — « trabalho quantitativo » é uma tradução literal; verificar se « cálculo quantitativo » é melhor. | ler as quatro seções, os dois exemplos resolvidos e as avaliações com um professor de química; confirmar « massa molar », « índice », « balanceamento » e « reagente limitante »; verificar que as equações, os números e as respostas aceitas originais não mudaram. |
| `energy-changes` | Mudanças de energia | « entalpia », « variação de entalpia » e « ΔH » são usados. Em Portugal, « entalpia padrão de reação » é comum; confirmar o nível.<br>« energia de ligação » foi usado para *bond enthalpy*. Em Portugal e no Brasil, « entalpia de ligação » também aparece. O texto menciona a forma uma vez e mantém « energia de ligação »; confirmar a preferência local.<br>« energia de ativação » é padrão. Confirmar se o manual local usa « energia de ativação » ou « energia de ativação aparente ».<br>« perfil de reação » foi usado; alguns manuais dizem « diagrama de energia » ou « diagrama entálpico ». Confirmar.<br>« calorimetria » e « capacidade térmica específica » são usados. Em Portugal e em parte da África lusófona, « calor específico » ou « capacidade térmica mássica » também aparecem. Confirmar.<br>« estado de transição » é padrão; alguns manuais de ensino médio preferem « complexo ativado ». Confirmar o nível.<br>« catalisador » e « reação exotérmica/endotérmica » são padrões.<br>Frase: « A química paga suas contas » foi traduzida como « a química se paga »; verificar se a metáfora é clara para os alunos.<br>Frase: « uma colina » para o pico do perfil; verificar se « uma barreira » é mais natural.<br>Frase: « O termômetro lê o ambiente »; verificar a clareza de « ambiente » para *surroundings*. | ler as quatro seções, os exemplos e as avaliações com um professor de química; confirmar « energia de ligação » / « entalpia de ligação », « perfil de reação », « capacidade térmica específica » e « estado de transição »; verificar que ΔH, Eₐ, q = m c ΔT e todos os números e respostas aceitas originais estão intactos. |
| `cells` | Células | « organela » é o termo brasileiro; « organelo » é usado em Portugal, Moçambique e Cabo Verde. O texto usa « organela » e menciona « organelo » uma vez.<br>« célula com pelo absorvente » foi usado para *root hair cell*. Em Portugal e na África lusófona, « célula de pelo radicular » ou « célula radicular » pode ser o termo do manual. Confirmar.<br>« hemácia » é o termo brasileiro para *red blood cell*; « glóbulo vermelho » é comum em Portugal e na África. O texto usa « hemácia »; confirmar a preferência local.<br>« mitocôndrias », « citoplasma », « membrana plasmática », « núcleo » e « ribossomos » são usados. Em Portugal, « ribossomas » é a grafia europeia.<br>« cloroplastos », « clorofila », « parede celular », « celulose », « vacúolo permanente » e « turgescência » são usados. Em Portugal, « vacúolo » tem a mesma forma; confirmar.<br>« célula-tronco » é o termo brasileiro; em Portugal, « célula estaminal » é comum.<br>« procariontes/eucariontes » não aparecem no texto, mas o tema de células especializadas pode exigir a distinção em outro nível.<br>Frase: « Uma célula é uma fronteira em torno de uma oficina química » — verificar se a metáfora de oficina é adequada.<br>Frase: « O corte se fecha em alguns dias » — verificar se « corte » é natural para *cut*.<br>Frase: « Uma célula que perdesse esse controle se encheria com o que está ao redor » — verificar a clareza. | ler as quatro seções, os exemplos e as avaliações com um professor de biologia; confirmar « célula com pelo absorvente », « hemácia » / « glóbulo vermelho », « organela » / « organelo », « célula-tronco » / « célula estaminal » e « ribossomos » / « ribossomas »; verificar que os diagramas, medidas e respostas aceitas originais não mudaram. |
| `photosynthesis` | Fotossíntese | « fatores limitantes » é usado no Brasil; em Moçambique e em parte da África lusófona, a grafia pré-AO « factores » pode aparecer.<br>« cloroplasto », « clorofila », « estômatos », « xilema » e « floema » são usados. Confirmar a grafia e o termo local.<br>« células paliçádicas » e « mesofilo esponjoso » foram usados para *palisade cells* e *spongy cells*. Em Portugal e na África, « células do parênquima paliçádico » ou « mesófilo » podem ser os termos do manual. Confirmar.<br>« elódea » foi usado para *pondweed*; alguns manuais usam « planta aquática » ou « Cabomba ». Confirmar a espécie disponível na escola.<br>« ponto de compensação » é usado; confirmar se o manual local usa « ponto de compensação fótica » ou « ponto de compensação luminosa ».<br>« taxa » foi usado para *rate*; em português escolar, « velocidade » também é comum. O texto alterna « velocidade » e « taxa »; confirmar a consistência.<br>« gás carbônico » aparece como resposta aceita alternativa; em Portugal, « dióxido de carbono » é mais comum.<br>Frase: « A química paga suas contas » não está nesta lição; aqui, « A planta não é um painel solar » — verificar se a metáfora é adequada.<br>Frase: « O fator mais lento define a velocidade » — verificar se « limita a velocidade » é mais natural.<br>Frase: « O oxigênio sai da planta como gás » — verificar a clareza. | ler as quatro seções, os exemplos e as avaliações com um professor de biologia; confirmar « células paliçádicas », « mesofilo esponjoso », « elódea », « ponto de compensação », « fatores limitantes » e « taxa » / « velocidade »; verificar a equação 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, o banco de palavras e as respostas aceitas originais. |

## The terms that need a decision first

| Term used | Competing term | Where | Decision needed |
|---|---|---|---|
| coeficiente angular | declive | straight-lines | Which term does the local manual use? |
| fórmula resolutiva / fórmula de Bhaskara | fórmula resolvente | quadratics | Which name does the local manual use? |
| organelas | organelos | cells | Which term is printed in the local book? |
| porcentagem | percentagem | percentages, fractions | Which term is printed in the local book? |
| ordem das operações | prioridade das operações | order-ops | Which heading does the local manual use? |
| número misto | número fracionário | fractions, negatives | Which term is printed in the local book? |
| números inteiros | números inteiros relativos | negatives | Which term is used at this level? |
| radicais / raiz quadrada | número irracional | surds | Is `radical` used for the number, or only for the sign? |
| desenvolver | expandir / levantar parênteses | algebra-expand | Which verb does the local textbook use? |
| completar o quadrado | método de completar o quadrado | completing-square | Which method name is used? |
| quantidade de matéria | quantidade de substância; cálculo de mols | moles-calcs | Which phrase is used in the local course? |
| concentração em quantidade de matéria | concentração molar | moles-calcs | Which phrase is used in the local course? |
| equação química / balanceamento | equação balanceada / acertada | equations-stoich | Which phrase is used in the local course? |
| variação de entalpia | entalpia de reação | energy-changes | Which phrase is used in the local course? |
| energia de ligação | entalpia de ligação | energy-changes | Which term is used for bond enthalpy? |
| capacidade térmica específica | calor específico | energy-changes | Which term is used? |
| células procarióticas/eucarióticas | procariontes/eucariontes | cells | Which pair does the local manual use? |
| fatores limitantes | factores limitantes | photosynthesis | Pre-AO spelling in some Mozambique material; which spelling is required locally? |

## What a native Portuguese-speaking teacher must still do

1. Read all 24 lessons, not only the terms above.
2. Correct any sentence that is grammatical but not how a teacher would say it to a class.
3. Confirm the local currency in the money examples (the draft keeps the English pound sign where the source did).
4. Confirm the level: some lessons mix lower- and upper-secondary vocabulary.
5. Check that every figure, number, symbol and accepted answer still matches the English lesson.
6. Decide whether the Brazilian variant is right for the target class, or whether the Portugal/Africa wording in brackets should become the main term.
7. Only after that should anyone change `declaredStatus` or add a review record. This draft does not do so.

## Taught key terms across the 24 lessons

The taught path names these terms in the explanations. A native teacher should confirm each term and its local variant.

- MDC
- MMC
- agrupamento
- algarismo
- amperímetro
- ampère
- base
- bicôncava
- calcular
- calorimetria
- capacidade térmica específica
- carga
- casas decimais
- catalisador
- celulose
- centésimos
- citoplasma
- clorofila
- cloroplasto
- coeficiente
- coeficiente angular
- coluna
- completar o quadrado
- composto
- comutativa
- concentração
- conjugado
- conservação
- constante
- constante de Avogadro
- controle
- coordenada
- corrente
- da esquerda para a direita
- decimal
- decompor
- decímetro cúbico
- denominador
- denominador comum
- desenvolver
- deslocamento
- desnaturação
- diferença de dois quadrados
- diferença de potencial
- diodo
- direção
- discriminante
- dividendo
- divisor comum
- décimos
- dízima finita
- dízima periódica
- eixo
- eixo de simetria
- eixos
- endotérmica
- energia de ativação
- energias de ligação
- entalpia
- equação
- equação balanceada
- equação do 1.º grau
- equação do 2.º grau
- equação química balanceada
- equações simultâneas
- equilíbrio
- especializada
- estimativa
- excesso
- exotérmica
- expoente
- expoente fracionário
- expoente negativo
- expressão
- fator
- fator comum
- fator limitante
- fator primo
- fatorar
- fatoração
- fatoração em primos
- fotossíntese
- fração equivalente
- fração imprópria
- fração unitária
- frações próprias
- fórmula resolutiva
- glicose
- hemoglobina
- incógnita
- indefinido
- interseção
- interseção com o eixo x
- interseção com o eixo y
- inverso
- irracional
- marcador de posição
- massa molar
- massa molar relativa
- medida indireta
- membrana
- mesma base
- mitocôndrias
- modelo de área
- mol
- multiplicador
- máximo
- máximo divisor comum
- método da grade
- mínimo
- mínimo múltiplo comum
- múltiplo
- múltiplo comum
- negativo
- notação de potência
- numerador
- núcleo
- número de Avogadro
- número misto
- número negativo
- número primo
- ohm
- operação
- operação inversa
- ordem das operações
- ordem inversa
- organela
- origem
- paralelas
- paralelo
- parede celular
- parábola
- parêntese
- parênteses
- perpendicular
- perímetro
- ponto de compensação
- ponto de virada
- ponto decimal
- ponto ótimo
- por cento
- porcentagem
- porcentagem inversa
- posição
- potência
- produto
- produto parcial
- proporção em mols
- propriedade da multiplicação
- propriedade distributiva
- propriedade do produto nulo
- quadrado completado
- quadrado perfeito
- quadrante
- quadro
- quociente
- racional
- racionalizar
- radicais semelhantes
- radical
- raiz
- raiz quadrada
- reagente limitante
- recíproco
- regra do produto
- resistência
- resistência total
- respiração
- reta
- reta horizontal
- reta numérica
- reta vertical
- reunir
- simplificar
- solução
- soma
- subida sobre avanço
- subscrito
- substituir
- substituição
- subtrair
- série
- tabela de valores
- taxa
- termistor
- termo
- termos cruzados
- termos semelhantes
- teste justo
- todo
- transporte
- troca
- troca líquida
- vacúolo
- valor posicional
- variações sucessivas
- variável
- volt
- voltímetro
- volume
- vértice
- vírgula decimal
- zero final
- área de superfície
- árvore de fatores
- ΔH

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- onda longitudinal
- compressões
- rarefações
- frequência
- altura
- amplitude
- intensidade sonora
- decibéis
- onda estacionária
- ventre
- setor
- raios
- arco
- circunferência
- comprimento do arco
- semicírculo
- diâmetro
- unidades quadradas
- raio
- joule
- watt
- potência média
- rendimento
- saída útil
- entrada total
- dígito
- associativa
- partilha
- resto
- método escrito
- razão equivalente
- forma mais simples
- repartir
- modelo de barras
- proporção direta
- constante de proporção
- taxa unitária
- proporção inversa
- produto constante
- dias-trabalho
- precisão
- mais próximo
- meio do caminho
- empate
