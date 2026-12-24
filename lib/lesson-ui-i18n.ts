import type { AccessibilityNeed, AuthoredLesson } from "./lesson-contract";

// The words AROUND an authored lesson: section names, buttons and status lines.
// The lesson text itself is translated in lib/lessons/authored/sw/. Keeping the
// chrome here means a Swahili page does not show a Swahili lesson under English
// headings, and an English page is unchanged.
export interface LessonUi {
  readonly overview: string;
  readonly aboutMinutes: (n: number) => string;
  readonly wordsToRead: (n: string) => string;
  readonly sections: (n: number) => string;
  readonly noReview: string;
  readonly reviewCount: (n: number) => string;
  readonly contents: string;
  readonly lessonSections: string;
  readonly printable: string;
  readonly teacher: string;
  readonly objectives: string;
  readonly before: string;
  readonly priorIntro: string;
  readonly representations: (n: number) => string;
  readonly wrongMove: string;
  readonly guided: string;
  readonly transfer: (n: number) => string;
  readonly modelAnswer: string;
  readonly retrieval: (n: number) => string;
  readonly retrievalNote: string;
  readonly summary: (n: number) => string;
  readonly about: string;
  readonly version: string;
  readonly noReviewVersion: string;
  readonly notTested: string;
  readonly learnerTesting: (n: number) => string;
  readonly provenance: string;
  readonly writtenBy: string;
  readonly noText: string;
  readonly start: string;
  readonly explanation: string;
  readonly worked: string;
  readonly accessibility: string;
  readonly scope: string;
  readonly why: string;
  readonly answer: string;
  readonly step: (n: number) => string;
  readonly listenIntro: string;
  readonly listenSection: string;
  readonly listenExample: string;
  readonly checkMyAnswer: string;
  readonly theAnswer: string;
  readonly wrong: string;
  readonly right: string;
  readonly draftNoticeSw: string;
  readonly draftNoticeEn: string;
  readonly draftNoticeFr: string;
  readonly draftNoticeFrEn: string;
  readonly draftNoticePt: string;
  readonly draftNoticePtEn: string;
  readonly draftNoticeEs: string;
  readonly draftNoticeEsEn: string;
  readonly draftNoticeAr: string;
  readonly draftNoticeArEn: string;
  readonly draftNoticeHi: string;
  readonly draftNoticeHiEn: string;
  readonly draftNoticeBn: string;
  readonly draftNoticeBnEn: string;
  readonly draftNoticeHa: string;
  readonly draftNoticeHaEn: string;
  readonly draftNoticeAm: string;
  readonly draftNoticeAmEn: string;
  readonly draftNoticeId?: string;
  readonly draftNoticeIdEn?: string;
  readonly draftNoticeVi?: string;
  readonly draftNoticeViEn?: string;
}

const EN: LessonUi = {
  overview: "Lesson overview",
  aboutMinutes: (n) => `About ${n} minutes`,
  wordsToRead: (n) => `(${n} words to read, plus the worked examples and the check`,
  sections: (n) => `${n} sections`,
  noReview: "no subject-teacher review yet",
  reviewCount: (n) => `${n} subject-teacher review${n === 1 ? "" : "s"}`,
  contents: "Contents",
  lessonSections: "Lesson sections",
  printable: "Printable worksheet",
  teacher: "Teacher-led / group mode",
  objectives: "By the end you can",
  before: "Before you start",
  priorIntro:
    "These are the ideas this lesson builds on. If an answer feels uncertain, that is the idea to look at first — it is not this lesson failing you.",
  representations: (n) => `What the idea looks like · ${n}`,
  wrongMove: "The wrong move, and why it fails",
  guided: "Let’s do these together",
  transfer: (n) => `Somewhere else · ${n} challenge${n === 1 ? "" : "s"}`,
  modelAnswer: "Model answer and marking",
  retrieval: (n) => `Come back to these · ${n}`,
  retrievalNote:
    "Retrieval works because it is spaced. These are worth answering again later, not now.",
  summary: (n) => `Three things to keep · ${n}`,
  about: "About this lesson",
  version: "Version",
  noReviewVersion: "no subject teacher has reviewed this version yet",
  notTested: "not yet tested with learners",
  learnerTesting: (n) => `${n} learner-testing record${n === 1 ? "" : "s"}`,
  provenance: "Provenance and authorship",
  writtenBy: "Written by",
  noText: "No text reproduced.",
  start: "Start here",
  explanation: "The idea, step by step",
  worked: "Worked examples",
  accessibility: "Ways this lesson adapts",
  scope: "Scope",
  why: "Why",
  answer: "Answer",
  step: (n) => `Step ${n}:`,
  listenIntro: "Listen to the introduction",
  listenSection: "Listen to this section",
  listenExample: "Listen to this example",
  checkMyAnswer: "Check my answer",
  theAnswer: "The answer",
  wrong: "Wrong",
  right: "Right",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};

const SW: LessonUi = {
  overview: "Muhtasari wa somo",
  aboutMinutes: (n) => `Takriban dakika ${n}`,
  wordsToRead: (n) => `(maneno ${n} ya kusoma, pamoja na mifano iliyofanyiwa kazi na ukaguzi`,
  sections: (n) => `sehemu ${n}`,
  noReview: "bado hakuna ukaguzi wa mwalimu wa somo",
  reviewCount: (n) => `ukaguzi ${n} wa mwalimu wa somo`,
  contents: "Yaliyomo",
  lessonSections: "Sehemu za somo",
  printable: "Karatasi ya kuchapisha",
  teacher: "Somo la mwalimu / kikundi",
  objectives: "Mwishoni utaweza",
  before: "Kabla ya kuanza",
  priorIntro:
    "Haya ni mawazo ambayo somo hili linajengwa juu yao. Kama jibu linaonekana gumu, wazo hilo ndilo la kwanza la kuangalia — si kushindwa kwako katika somo hili.",
  representations: (n) => `Wazo linaonekanaje · ${n}`,
  wrongMove: "Hatua isiyo sahihi, na kwa nini inashindikana",
  guided: "Tufanye haya pamoja",
  transfer: (n) => `Mahali pengine · changamoto ${n}`,
  modelAnswer: "Jibu la mfano na vigezo vya alama",
  retrieval: (n) => `Rudi kwenye haya · ${n}`,
  retrievalNote:
    "Kukumbuka hufanya kazi kwa sababu kunapangwa kwa vipindi. Haya yanafaa kujibiwa tena baadaye, si sasa.",
  summary: (n) => `Mambo matatu ya kukumbuka · ${n}`,
  about: "Kuhusu somo hili",
  version: "Toleo",
  noReviewVersion: "bado hakuna mwalimu wa somo aliyekagua toleo hili",
  notTested: "bado halijajaribiwa na wanafunzi",
  learnerTesting: (n) => `kumbukumbu ${n} za majaribio ya wanafunzi`,
  provenance: "Chanzo na uandishi",
  writtenBy: "Imeandikwa na",
  noText: "Hakuna maandishi yaliyonakiliwa.",
  start: "Anza hapa",
  explanation: "Wazo, hatua kwa hatua",
  worked: "Mifano iliyofanyiwa kazi",
  accessibility: "Njia somo hili linajirekebisha",
  scope: "Wigo",
  why: "Kwa nini",
  answer: "Jibu",
  step: (n) => `Hatua ${n}:`,
  listenIntro: "Sikiliza utangulizi",
  listenSection: "Sikiliza sehemu hii",
  listenExample: "Sikiliza mfano huu",
  checkMyAnswer: "Kagua jibu langu",
  theAnswer: "Jibu",
  wrong: "Si sahihi",
  right: "Sahihi",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};

const FR: LessonUi = {
  overview: "Aperçu de la leçon",
  aboutMinutes: (n) => `Environ ${n} minutes`,
  wordsToRead: (n) => `(${n} mots à lire, plus les exemples résolus et la vérification`,
  sections: (n) => `${n} sections`,
  noReview: "aucune relecture par un enseignant de la matière pour l'instant",
  reviewCount: (n) => `${n} relecture${n === 1 ? "" : "s"} par un enseignant de la matière`,
  contents: "Sommaire",
  lessonSections: "Sections de la leçon",
  printable: "Fiche à imprimer",
  teacher: "Mode enseignant / groupe",
  objectives: "À la fin, tu sauras",
  before: "Avant de commencer",
  priorIntro:
    "Ces idées sont les bases de cette leçon. Si une réponse te semble incertaine, commence par cette idée : ce n'est pas un échec dans cette leçon.",
  representations: (n) => `À quoi ressemble l'idée · ${n}`,
  wrongMove: "Le geste faux, et pourquoi il échoue",
  guided: "Faisons-les ensemble",
  transfer: (n) => `Ailleurs · ${n} défi${n === 1 ? "" : "s"}`,
  modelAnswer: "Réponse modèle et barème",
  retrieval: (n) => `Reviens sur ces points · ${n}`,
  retrievalNote:
    "La récupération fonctionne parce qu'elle est espacée. Ces questions méritent d'être reprises plus tard, pas maintenant.",
  summary: (n) => `Trois points à retenir · ${n}`,
  about: "À propos de cette leçon",
  version: "Version",
  noReviewVersion: "aucun enseignant de la matière n'a encore relu cette version",
  notTested: "pas encore testée avec des élèves",
  learnerTesting: (n) => `${n} compte rendu${n === 1 ? "" : "s"} de test avec des élèves`,
  provenance: "Provenance et rédaction",
  writtenBy: "Écrite par",
  noText: "Aucun texte reproduit.",
  start: "Commence ici",
  explanation: "L'idée, étape par étape",
  worked: "Exemples résolus",
  accessibility: "Adaptations de cette leçon",
  scope: "Programme",
  why: "Pourquoi",
  answer: "Réponse",
  step: (n) => `Étape ${n} :`,
  listenIntro: "Écouter l'introduction",
  listenSection: "Écouter cette section",
  listenExample: "Écouter cet exemple",
  checkMyAnswer: "Vérifier ma réponse",
  theAnswer: "La réponse",
  wrong: "Faux",
  right: "Juste",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};

const PT: LessonUi = {
  overview: "Visão geral da lição",
  aboutMinutes: (n) => `Cerca de ${n} minutos`,
  wordsToRead: (n) => `(${n} palavras para ler, mais os exemplos resolvidos e a verificação`,
  sections: (n) => `${n} seções`,
  noReview: "ainda sem revisão de um professor da matéria",
  reviewCount: (n) => `${n} revisão${n === 1 ? "" : "ões"} de um professor da matéria`,
  contents: "Sumário",
  lessonSections: "Seções da lição",
  printable: "Folha para imprimir",
  teacher: "Modo professor / grupo",
  objectives: "Ao final, você saberá",
  before: "Antes de começar",
  priorIntro:
    "Estas são as ideias em que esta lição se apoia. Se uma resposta parecer incerta, olhe primeiro para essa ideia — isso não é um fracasso nesta lição.",
  representations: (n) => `Como a ideia aparece · ${n}`,
  wrongMove: "O erro comum e por que ele falha",
  guided: "Vamos fazer juntos",
  transfer: (n) => `Em outro lugar · ${n} desafio${n === 1 ? "" : "s"}`,
  modelAnswer: "Resposta modelo e critérios",
  retrieval: (n) => `Volte a estes pontos · ${n}`,
  retrievalNote:
    "A recordação funciona porque é espaçada. Vale responder a estas perguntas mais tarde, não agora.",
  summary: (n) => `Três pontos para guardar · ${n}`,
  about: "Sobre esta lição",
  version: "Versão",
  noReviewVersion: "nenhum professor da matéria revisou esta versão ainda",
  notTested: "ainda não testada com estudantes",
  learnerTesting: (n) => `${n} registro${n === 1 ? "" : "s"} de teste com estudantes`,
  provenance: "Origem e autoria",
  writtenBy: "Escrita por",
  noText: "Nenhum texto reproduzido.",
  start: "Comece aqui",
  explanation: "A ideia, passo a passo",
  worked: "Exemplos resolvidos",
  accessibility: "Adaptações desta lição",
  scope: "Currículo",
  why: "Por quê",
  answer: "Resposta",
  step: (n) => `Passo ${n}:`,
  listenIntro: "Ouvir a introdução",
  listenSection: "Ouvir esta seção",
  listenExample: "Ouvir este exemplo",
  checkMyAnswer: "Conferir minha resposta",
  theAnswer: "A resposta",
  wrong: "Errado",
  right: "Certo",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};

const ES: LessonUi = {
  overview: "Resumen de la lección",
  aboutMinutes: (n) => `Unos ${n} minutos`,
  wordsToRead: (n) => `(${n} palabras para leer, más los ejemplos resueltos y la comprobación`,
  sections: (n) => `${n} secciones`,
  noReview: "aún sin revisión de un profesor de la materia",
  reviewCount: (n) => `${n} revisión${n === 1 ? "" : "es"} de un profesor de la materia`,
  contents: "Contenido",
  lessonSections: "Secciones de la lección",
  printable: "Ficha para imprimir",
  teacher: "Modo profesor / grupo",
  objectives: "Al terminar podrás",
  before: "Antes de empezar",
  priorIntro:
    "Estas son las ideas sobre las que se construye esta lección. Si una respuesta parece insegura, mira primero esa idea: no es un fallo en esta lección.",
  representations: (n) => `Cómo se ve la idea · ${n}`,
  wrongMove: "El paso equivocado y por qué falla",
  guided: "Vamos a hacerlos juntos",
  transfer: (n) => `En otro lugar · ${n} reto${n === 1 ? "" : "s"}`,
  modelAnswer: "Respuesta modelo y criterios",
  retrieval: (n) => `Vuelve a estos puntos · ${n}`,
  retrievalNote:
    "Recordar funciona porque se repasa con espacio. Merece la pena responder estas preguntas más tarde, no ahora.",
  summary: (n) => `Tres ideas para guardar · ${n}`,
  about: "Sobre esta lección",
  version: "Versión",
  noReviewVersion: "ningún profesor de la materia ha revisado aún esta versión",
  notTested: "aún no probada con estudiantes",
  learnerTesting: (n) => `${n} registro${n === 1 ? "" : "s"} de prueba con estudiantes`,
  provenance: "Origen y autoría",
  writtenBy: "Escrita por",
  noText: "No se reproduce ningún texto.",
  start: "Empieza aquí",
  explanation: "La idea, paso a paso",
  worked: "Ejemplos resueltos",
  accessibility: "Cómo se adapta esta lección",
  scope: "Alcance",
  why: "Por qué",
  answer: "Respuesta",
  step: (n) => `Paso ${n}:`,
  listenIntro: "Escuchar la introducción",
  listenSection: "Escuchar esta sección",
  listenExample: "Escuchar este ejemplo",
  checkMyAnswer: "Comprobar mi respuesta",
  theAnswer: "La respuesta",
  wrong: "Incorrecto",
  right: "Correcto",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};

// The authorship method is printed beside the author in "About this lesson".
// It used to be the raw English enum ("ai assisted then edited") on every
// translated page, which is an English leak in learner-visible content.
const AUTHOR_METHODS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  en: { human: "human-written", "ai-assisted-drafted": "AI-assisted draft", "ai-assisted-then-edited": "AI-assisted, then edited" },
  sw: { human: "imeandikwa na mtu", "ai-assisted-drafted": "rasimu iliyosaidiwa na AI", "ai-assisted-then-edited": "ilisaidiwa na AI kisha ikahaririwa" },
  fr: { human: "rédigé par un humain", "ai-assisted-drafted": "brouillon assisté par IA", "ai-assisted-then-edited": "assisté par IA puis édité" },
  pt: { human: "escrito por humano", "ai-assisted-drafted": "rascunho assistido por IA", "ai-assisted-then-edited": "assistido por IA e depois editado" },
  es: { human: "escrito por una persona", "ai-assisted-drafted": "borrador asistido por IA", "ai-assisted-then-edited": "asistido por IA y luego editado" },
  ar: { human: "من تأليف بشري", "ai-assisted-drafted": "مسودة بمساعدة الذكاء الاصطناعي", "ai-assisted-then-edited": "بمساعدة الذكاء الاصطناعي ثم تحريره" },
  hi: { human: "मानव द्वारा लिखित", "ai-assisted-drafted": "AI-सहायित प्रारूप", "ai-assisted-then-edited": "AI-सहायता के बाद संपादित" },
  bn: { human: "মানুষ কর্তৃক লিখিত", "ai-assisted-drafted": "AI-সহায়ক খসড়া", "ai-assisted-then-edited": "AI-সহায়তার পর সম্পাদিত" },
  ha: { human: "an rubuta ta mutum", "ai-assisted-drafted": "daftarin taimakon AI", "ai-assisted-then-edited": "taimakon AI sannan an gyara" },
  am: { human: "በሰው የተጻፈ", "ai-assisted-drafted": "በ AI የታገዘ ረቂቅ", "ai-assisted-then-edited": "በ AI ታግዞ ከዚያ የተስተካከለ" },
  id: { human: "ditulis manusia", "ai-assisted-drafted": "draf berbantuan AI", "ai-assisted-then-edited": "dibantu AI lalu disunting" },
  vi: { human: "do người viết", "ai-assisted-drafted": "bản nháp có AI hỗ trợ", "ai-assisted-then-edited": "được AI hỗ trợ rồi biên tập" },
};

export function authorMethodLabel(language: string | undefined, method: string): string {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return AUTHOR_METHODS[code]?.[method] ?? AUTHOR_METHODS.en[method] ?? method.replace(/-/g, " ");
}

export function lessonUi(language: string | undefined): LessonUi {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  if (code === "sw") return SW;
  if (code === "fr") return FR;
  if (code === "pt") return PT;
  if (code === "es") return ES;
  if (code === "ar") return AR;
  if (code === "hi") return HI;
  if (code === "bn") return BN;
  if (code === "ha") return HA;
  if (code === "am") return AM;
  if (code === "id") return ID;
  if (code === "vi") return VI;
  return EN;
}

const HA: LessonUi = {
  overview: "Bayanin darasin",
  aboutMinutes: (n) => `Kusan minti ${n}`,
  wordsToRead: (n) => `(kalmomi ${n} da za a karanta, tare da misalan da aka warware da kuma dubawa)`,
  sections: (n) => `Sassan ${n}`,
  noReview: "wani malamin fannin bai duba shi ba tukuna",
  reviewCount: (n) => `dubawa ${n} ta malamin fannin`,
  contents: "Abin da ke ciki",
  lessonSections: "Sassan darasin",
  printable: "Takardar aiki da za a buga",
  teacher: "Yanayin malanta / rukuni",
  objectives: "A ƙarshen za ka iya",
  before: "Kafin ka fara",
  priorIntro:
    "Waɗannan su ne ra'ayoyin da wannan darasi ya dogara a kai. Idan amsa ta yi maka da wuya, fara duba wannan ra'ayin — ba gazawarka ba ne a wannan darasin.",
  representations: (n) => `Yadda ra'ayin yake kama · ${n}`,
  wrongMove: "Matakin da ba daidai ba, da dalilin da ya sa yake kasa",
  guided: "Mu yi waɗannan tare",
  transfer: (n) => `Wani wuri · ƙalubale ${n}`,
  modelAnswer: "Amsar misali da tsarin ba da maki",
  retrieval: (n) => `Ka dawo kan waɗannan · ${n}`,
  retrievalNote:
    "Tunawa tana aiki ne domin ana yin ta da tazara. Ya kamata a sake amsa waɗannan daga baya, ba yanzu ba.",
  summary: (n) => `Abubuwa uku da za a riƙe · ${n}`,
  about: "Game da wannan darasin",
  version: "Sigar",
  noReviewVersion: "babu malamin fannin da ya duba wannan sigar tukuna",
  notTested: "ba a gwada shi da ɗalibai ba tukuna",
  learnerTesting: (n) => `rikodin gwada ɗalibai ${n}`,
  provenance: "Asali da marubuci",
  writtenBy: "An rubuta ta",
  noText: "Babu wani rubutu da aka kwafa.",
  start: "Fara a nan",
  explanation: "Ra'ayin, mataki-mataki",
  worked: "Misalan da aka warware",
  accessibility: "Yadda wannan darasin yake daidaitawa",
  scope: "Iyakokin karatu",
  why: "Dalili",
  answer: "Amsa",
  step: (n) => `Mataki na ${n}:`,
  listenIntro: "Saurari gabatarwa",
  listenSection: "Saurari wannan sashe",
  listenExample: "Saurari wannan misali",
  checkMyAnswer: "Duba amsata",
  theAnswer: "Amsar",
  wrong: "Ba daidai ba",
  right: "Daidai",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};

const AM: LessonUi = {
  overview: "የትምህርቱ አጠቃላይ እይታ",
  aboutMinutes: (n) => `ወደ ${n} ደቂቃ`,
  wordsToRead: (n) => `(${n} ቃላት ለማንበብ፣ ከተሰሩ ምሳሌዎችና ፈተናው ጋር)`,
  sections: (n) => `${n} ክፍሎች`,
  noReview: "እስካሁን የባለሙያ መምህር ግምገማ የለም",
  reviewCount: (n) => `${n} የመምህር ግምገማ`,
  contents: "ይዘት",
  lessonSections: "የትምህርቱ ክፍሎች",
  printable: "ሊታተም የሚችል የሥራ ወረቀት",
  teacher: "በመምህር የሚመራ / የቡድን ሁኔታ",
  objectives: "እስከመጨረሻው ማድረግ የሚችሉት",
  before: "ከመጀመርዎ በፊት",
  priorIntro:
    "እነዚህ ይህ ትምህርት የሚመሠረትባቸው ሐሳቦች ናቸው። መልስ እርግጠኛ ካልሆነ፣ መጀመሪያ ይህን ሐሳብ ይመልከቱ — ይህ በዚህ ትምህርት ውስጥ መክሸፍዎ አይደለም።",
  representations: (n) => `ሐሳቡ እንዴት እንደሚታይ · ${n}`,
  wrongMove: "ትክክል ያልሆነው እርምጃና ለምን እንደሚክስ",
  guided: "እነዚህን አብረን እናድርግ",
  transfer: (n) => `በሌላ ቦታ · ተግባር ${n}`,
  modelAnswer: "ምሳሌ መልስና የነጥብ አሰጣጥ",
  retrieval: (n) => `ወደ እነዚህ ይመለሱ · ${n}`,
  retrievalNote:
    "ማስታወስ በጊዜ ልዩነት ሲለማመድ ይሠራል። እነዚህን አሁን ሳይሆን በኋላ እንደገና መመለስ ጠቃሚ ነው።",
  summary: (n) => `ሦስት ዋና ነጥቦች · ${n}`,
  about: "ስለዚህ ትምህርት",
  version: "ስሪት",
  noReviewVersion: "የባለሙያ መምህር ይህን ስሪት እስካሁን አልገመገመውም",
  notTested: "እስካሁን ከተማሪዎች ጋር አልተፈተነም",
  learnerTesting: (n) => `${n} የተማሪ ሙከራ መዝገብ`,
  provenance: "ምንጭና ደራሲ",
  writtenBy: "የተጻፈው በ",
  noText: "ምንም ጽሑፍ አልተቀዳም።",
  start: "እዚህ ይጀምሩ",
  explanation: "ሐሳቡ ደረጃ በደረጃ",
  worked: "የተሰሩ ምሳሌዎች",
  accessibility: "ይህ ትምህርት የሚስማማባቸው መንገዶች",
  scope: "ወሰን",
  why: "ለምን",
  answer: "መልስ",
  step: (n) => `ደረጃ ${n}፦`,
  listenIntro: "መግቢያውን ያዳምጡ",
  listenSection: "ይህን ክፍል ያዳምጡ",
  listenExample: "ይህን ምሳሌ ያዳምጡ",
  checkMyAnswer: "መልሴን ያረጋግጡ",
  theAnswer: "መልሱ",
  wrong: "ስህተት",
  right: "ትክክል",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};

const BN: LessonUi = {
  overview: "পাঠের সংক্ষিপ্ত রূপ",
  aboutMinutes: (n) => `প্রায় ${n} মিনিট`,
  wordsToRead: (n) => `(${n} শব্দ পড়তে হবে, তার সঙ্গে সমাধান করা উদাহরণ ও যাচাই)`,
  sections: (n) => `${n}টি ভাগ`,
  noReview: "কোনো বিষয়-শিক্ষক এখনও যাচাই করেননি",
  reviewCount: (n) => `${n}টি বিষয়-শিক্ষক যাচাই`,
  contents: "সূচিপত্র",
  lessonSections: "পাঠের ভাগগুলো",
  printable: "মুদ্রণযোগ্য কাজের পাতা",
  teacher: "শিক্ষক-পরিচালিত / দলগত মোড",
  objectives: "শেষে আপনি যা করতে পারবেন",
  before: "শুরুর আগে",
  priorIntro:
    "এই ভাবগুলোর উপরেই এই পাঠ দাঁড়িয়ে আছে। কোনো উত্তর নিয়ে দ্বিধা হলে আগে সেই ভাবটি দেখুন — এটি এই পাঠে আপনার ব্যর্থতা নয়।",
  representations: (n) => `ভাবটি কেমন দেখায় · ${n}`,
  wrongMove: "ভুল ধাপ, আর সেটি কেন ব্যর্থ হয়",
  guided: "চলুন এগুলো একসঙ্গে করি",
  transfer: (n) => `অন্য জায়গায় · ${n}টি চ্যালেঞ্জ`,
  modelAnswer: "আদর্শ উত্তর ও নম্বর দেওয়ার নিয়ম",
  retrieval: (n) => `পরে এগুলিতে ফিরে আসুন · ${n}`,
  retrievalNote:
    "বিরতি দিয়ে ফিরে এলে মনে রাখা ভালো হয়। এগুলোর উত্তর এখন নয়, পরে দেওয়া লাভজনক।",
  summary: (n) => `মনে রাখার কথা · ${n}`,
  about: "এই পাঠটি সম্পর্কে",
  version: "সংস্করণ",
  noReviewVersion: "এই সংস্করণ কোনো বিষয়-শিক্ষক এখনও যাচাই করেননি",
  notTested: "শিক্ষার্থীদের সঙ্গে এখনও পরীক্ষা হয়নি",
  learnerTesting: (n) => `${n}টি শিক্ষার্থী-পরীক্ষার রেকর্ড`,
  provenance: "সূত্র ও লেখকত্ব",
  writtenBy: "লিখেছেন",
  noText: "কোনো লেখা হুবহু তুলে দেওয়া হয়নি।",
  start: "এখান থেকে শুরু করুন",
  explanation: "ভাবটি, ধাপে ধাপে",
  worked: "সমাধান করা উদাহরণ",
  accessibility: "এই পাঠ কীভাবে সহজ করা হয়েছে",
  scope: "পরিসর",
  why: "কেন",
  answer: "উত্তর",
  step: (n) => `ধাপ ${n}:`,
  listenIntro: "ভূমিকা শুনুন",
  listenSection: "এই ভাগটি শুনুন",
  listenExample: "এই উদাহরণটি শুনুন",
  checkMyAnswer: "আমার উত্তর যাচাই করুন",
  theAnswer: "উত্তর",
  wrong: "ভুল",
  right: "ঠিক",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};


const HI: LessonUi = {
  overview: "पाठ का अवलोकन",
  aboutMinutes: (n) => `लगभग ${n} मिनट`,
  wordsToRead: (n) => `(${n} शब्द पढ़ने के लिए, इसके अलावा हल किए उदाहरण और जाँच`,
  sections: (n) => `${n} भाग`,
  noReview: "अभी किसी विषय-शिक्षक ने समीक्षा नहीं की है",
  reviewCount: (n) => `${n} विषय-शिक्षक समीक्षा`,
  contents: "विषय-सूची",
  lessonSections: "पाठ के भाग",
  printable: "प्रिंट करने योग्य कार्यपत्रक",
  teacher: "शिक्षक-नेतृत्व / समूह मोड",
  objectives: "अंत में आप यह कर सकेंगे",
  before: "शुरू करने से पहले",
  priorIntro:
    "ये वे विचार हैं जिन पर यह पाठ बना है। अगर कोई उत्तर अनिश्चित लगे, तो सबसे पहले उसी विचार को देखिए — यह इस पाठ में आपकी विफलता नहीं है।",
  representations: (n) => `विचार कैसा दिखता है · ${n}`,
  wrongMove: "गलत कदम, और वह क्यों विफल होता है",
  guided: "आइए इन्हें साथ में करें",
  transfer: (n) => `कहीं और · ${n} चुनौती`,
  modelAnswer: "नमूना उत्तर और अंकन",
  retrieval: (n) => `इन पर बाद में लौटें · ${n}`,
  retrievalNote:
    "दोहराना अंतराल से काम करता है। इनके उत्तर अभी नहीं, बाद में देना लाभदायक है।",
  summary: (n) => `याद रखने की तीन बातें · ${n}`,
  about: "इस पाठ के बारे में",
  version: "संस्करण",
  noReviewVersion: "इस संस्करण की किसी विषय-शिक्षक ने समीक्षा नहीं की है",
  notTested: "अभी शिक्षार्थियों के साथ परीक्षण नहीं हुआ",
  learnerTesting: (n) => `${n} शिक्षार्थी-परीक्षण रिकॉर्ड`,
  provenance: "स्रोत और लेखकत्व",
  writtenBy: "लेखक",
  noText: "कोई पाठ पुनः प्रस्तुत नहीं किया गया।",
  start: "यहाँ से शुरू करें",
  explanation: "विचार, कदम दर कदम",
  worked: "हल किए उदाहरण",
  accessibility: "इस पाठ के अनुकूलन के तरीके",
  scope: "दायरा",
  why: "क्यों",
  answer: "उत्तर",
  step: (n) => `कदम ${n}:`,
  listenIntro: "प्रस्तावना सुनिए",
  listenSection: "यह भाग सुनिए",
  listenExample: "यह उदाहरण सुनिए",
  checkMyAnswer: "मेरा उत्तर जाँचिए",
  theAnswer: "उत्तर",
  wrong: "गलत",
  right: "सही",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};

const AR: LessonUi = {
  overview: "نظرة عامة على الدرس",
  aboutMinutes: (n) => `نحو ${n} دقيقة`,
  wordsToRead: (n) => `(${n} كلمة للقراءة، إضافة إلى الأمثلة المحلولة والاختبار`,
  sections: (n) => `${n} أقسام`,
  noReview: "لم يراجعه معلم المادة بعد",
  reviewCount: (n) => `${n} مراجعة من معلم المادة`,
  contents: "المحتويات",
  lessonSections: "أقسام الدرس",
  printable: "ورقة عمل للطباعة",
  teacher: "وضع المعلم / المجموعة",
  objectives: "في النهاية ستستطيع",
  before: "قبل أن تبدأ",
  priorIntro:
    "هذه هي الأفكار التي يبني عليها هذا الدرس. إذا بدا جوابك غير مؤكد فابدأ بالنظر في تلك الفكرة — هذا ليس فشلًا منك في هذا الدرس.",
  representations: (n) => `كيف تبدو الفكرة · ${n}`,
  wrongMove: "الخطوة الخاطئة ولماذا تفشل",
  guided: "لنقم بهذه معًا",
  transfer: (n) => `في موضع آخر · ${n} تحدٍ`,
  modelAnswer: "الإجابة النموذجية ومعايير التصحيح",
  retrieval: (n) => `عُد إلى هذه لاحقًا · ${n}`,
  retrievalNote:
    "يعمل الاسترجاع لأنه موزع على فترات. يستحق أن تجيب عن هذه الأسئلة لاحقًا، لا الآن.",
  summary: (n) => `ثلاثة أشياء تحتفظ بها · ${n}`,
  about: "عن هذا الدرس",
  version: "الإصدار",
  noReviewVersion: "لم يراجع أي معلم مادة هذا الإصدار بعد",
  notTested: "لم يُختبر مع المتعلمين بعد",
  learnerTesting: (n) => `${n} سجل اختبار مع المتعلمين`,
  provenance: "المصدر والتأليف",
  writtenBy: "كتبه",
  noText: "لم يُنقل أي نص.",
  start: "ابدأ هنا",
  explanation: "الفكرة خطوة بخطوة",
  worked: "أمثلة محلولة",
  accessibility: "طرق تكيّف هذا الدرس",
  scope: "النطاق",
  why: "لماذا",
  answer: "الإجابة",
  step: (n) => `الخطوة ${n}:`,
  listenIntro: "استمع إلى المقدمة",
  listenSection: "استمع إلى هذا القسم",
  listenExample: "استمع إلى هذا المثال",
  checkMyAnswer: "تحقق من إجابتي",
  theAnswer: "الإجابة",
  wrong: "خطأ",
  right: "صحيح",
  draftNoticeSw: "Rasimu ya Kiswahili: bado mwalimu asilia wa Kiswahili hajakagua.",
  draftNoticeEn: "The Swahili is a draft awaiting a native Swahili teacher check.",
  draftNoticeFr: "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
  draftNoticeFrEn: "The French is a draft awaiting a native French teacher check.",
  draftNoticePt: "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
  draftNoticePtEn: "The Portuguese is a draft awaiting a native Portuguese teacher check.",
  draftNoticeEs: "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
  draftNoticeEsEn: "The Spanish is a draft awaiting a native Spanish teacher check.",
  draftNoticeAr: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
  draftNoticeArEn: "The Arabic is a draft awaiting a native Arabic teacher check.",
  draftNoticeHi: "हिंदी एक मसौदा है; किसी मातृभाषी हिंदी शिक्षक ने अभी इसकी समीक्षा नहीं की है।",
  draftNoticeHiEn: "The Hindi is a draft awaiting a native Hindi teacher check.",
  draftNoticeBn: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
  draftNoticeBnEn: "The Bengali is a draft awaiting a native Bengali teacher check.",
  draftNoticeHa: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
  draftNoticeHaEn: "The Hausa is a draft awaiting a native Hausa teacher check.",
  draftNoticeAm: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
  draftNoticeAmEn: "The Amharic is a draft awaiting a native Amharic teacher check.",
};


const ID: LessonUi = {
  ...EN,
  overview: "Ringkasan pelajaran",
  aboutMinutes: (n) => `Sekitar ${n} menit`,
  wordsToRead: (n) => `(${n} kata untuk dibaca, ditambah contoh yang dikerjakan dan pemeriksaan`,
  sections: (n) => `${n} bagian`,
  noReview: "belum ditinjau guru mata pelajaran",
  reviewCount: (n) => `${n} tinjauan guru mata pelajaran`,
  contents: "Isi",
  lessonSections: "Bagian pelajaran",
  printable: "Lembar kerja yang dapat dicetak",
  teacher: "Mode guru / kelompok",
  objectives: "Setelah selesai, Anda dapat",
  before: "Sebelum mulai",
  priorIntro:
    "Inilah gagasan yang menjadi dasar pelajaran ini. Jika ada jawaban yang terasa belum yakin, gagasan itulah yang perlu dilihat lebih dulu — ini bukan tanda Anda gagal di pelajaran ini.",
  representations: (n) => `Bentuk gagasannya · ${n}`,
  wrongMove: "Langkah yang salah, dan mengapa itu gagal",
  guided: "Mari kerjakan bersama",
  transfer: (n) => `Di tempat lain · ${n} tantangan`,
  modelAnswer: "Jawaban model dan penilaian",
  retrieval: (n) => `Kembali ke ini nanti · ${n}`,
  retrievalNote:
    "Mengulang bekerja karena berjarak waktu. Ini layak dijawab lagi nanti, bukan sekarang.",
  summary: (n) => `Tiga hal yang perlu diingat · ${n}`,
  about: "Tentang pelajaran ini",
  version: "Versi",
  noReviewVersion: "belum ada guru mata pelajaran yang meninjau versi ini",
  notTested: "belum diuji dengan pelajar",
  learnerTesting: (n) => `${n} catatan uji pelajar`,
  provenance: "Sumber dan kepenulisan",
  writtenBy: "Ditulis oleh",
  noText: "Tidak ada teks yang direproduksi.",
  start: "Mulai di sini",
  explanation: "Gagasan, langkah demi langkah",
  worked: "Contoh yang dikerjakan",
  accessibility: "Cara pelajaran ini menyesuaikan diri",
  scope: "Cakupan",
  why: "Mengapa",
  answer: "Jawaban",
  step: (n) => `Langkah ${n}:`,
  listenIntro: "Dengarkan pengantar",
  listenSection: "Dengarkan bagian ini",
  listenExample: "Dengarkan contoh ini",
  checkMyAnswer: "Periksa jawaban saya",
  theAnswer: "Jawabannya",
  wrong: "Salah",
  right: "Benar",
  draftNoticeId: "Pelajaran bahasa Indonesia ini adalah draf mesin; belum ada guru penutur asli bahasa Indonesia yang meninjaunya.",
  draftNoticeIdEn: "The Indonesian is a draft awaiting a native Indonesian teacher check.",
};

const VI: LessonUi = {
  ...EN,
  overview: "Tổng quan bài học",
  aboutMinutes: (n) => `Khoảng ${n} phút`,
  wordsToRead: (n) => `(${n} từ để đọc, cộng với các ví dụ đã giải và phần kiểm tra`,
  sections: (n) => `${n} phần`,
  noReview: "chưa có giáo viên bộ môn nào kiểm tra",
  reviewCount: (n) => `${n} lượt giáo viên bộ môn kiểm tra`,
  contents: "Nội dung",
  lessonSections: "Các phần của bài học",
  printable: "Phiếu bài tập có thể in",
  teacher: "Chế độ giáo viên / nhóm",
  objectives: "Sau bài học, bạn có thể",
  before: "Trước khi bắt đầu",
  priorIntro:
    "Đây là những ý tưởng làm nền cho bài học này. Nếu câu trả lời nào còn chưa chắc, hãy xem ý tưởng đó trước — đây không phải là bạn học kém bài này.",
  representations: (n) => `Hình dung ý tưởng · ${n}`,
  wrongMove: "Bước làm sai, và vì sao nó thất bại",
  guided: "Cùng làm những bài này",
  transfer: (n) => `Ở nơi khác · ${n} thử thách`,
  modelAnswer: "Đáp án mẫu và tiêu chí chấm",
  retrieval: (n) => `Quay lại những bài này sau · ${n}`,
  retrievalNote:
    "Việc nhớ lại có hiệu quả vì được giãn cách theo thời gian. Nên trả lời lại những câu này sau, không phải ngay bây giờ.",
  summary: (n) => `Ba điều cần nhớ · ${n}`,
  about: "Về bài học này",
  version: "Phiên bản",
  noReviewVersion: "chưa có giáo viên bộ môn nào kiểm tra phiên bản này",
  notTested: "chưa được thử với người học",
  learnerTesting: (n) => `${n} bản ghi thử với người học`,
  provenance: "Nguồn gốc và tác giả",
  writtenBy: "Tác giả",
  noText: "Không sao chép văn bản nào.",
  start: "Bắt đầu tại đây",
  explanation: "Ý tưởng, từng bước một",
  worked: "Ví dụ đã giải",
  accessibility: "Cách bài học này thích ứng",
  scope: "Phạm vi",
  why: "Vì sao",
  answer: "Đáp án",
  step: (n) => `Bước ${n}:`,
  listenIntro: "Nghe phần giới thiệu",
  listenSection: "Nghe phần này",
  listenExample: "Nghe ví dụ này",
  checkMyAnswer: "Kiểm tra câu trả lời của tôi",
  theAnswer: "Đáp án",
  wrong: "Sai",
  right: "Đúng",
  draftNoticeVi: "Bài học tiếng Việt này là bản nháp của máy; chưa có giáo viên người Việt bản ngữ nào kiểm tra.",
  draftNoticeViEn: "The Vietnamese is a draft awaiting a native Vietnamese teacher check.",
};

export function lessonStatusLabel(status: AuthoredLesson["declaredStatus"], language: string | undefined): string {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  const sw = code === "sw";
  const fr = code === "fr";
  const pt = code === "pt";
  const es = code === "es";
  const ar = code === "ar";
  const hi = code === "hi";
  const bn = code === "bn";
  const ha = code === "ha";
  const am = code === "am";
  const id = code === "id";
  const vi = code === "vi";
  switch (status) {
    case "metadata_only":
      return vi ? "chỉ siêu dữ liệu" : id ? "hanya metadata" : sw ? "maelezo pekee" : fr ? "métadonnées seules" : pt ? "apenas metadados" : es ? "solo metadatos" : ar ? "بيانات وصفية فقط" : hi ? "केवल मेटाडेटा" : am ? "ሜታዳታ ብቻ" : ha ? "bayanai kawai" : bn ? "শুধু তথ্য" : "metadata only";
    case "outline":
      return vi ? "đề cương" : id ? "garis besar" : sw ? "muhtasari" : fr ? "plan" : pt ? "esboço" : es ? "esquema" : ar ? "مخطط" : hi ? "रूपरेखा" : am ? "ዝርዝር" : ha ? "bayani" : bn ? "রূপরেখা" : "outline";
    case "draft":
      return vi ? "bản nháp" : id ? "draf" : sw ? "rasimu" : fr ? "brouillon" : pt ? "rascunho" : es ? "borrador" : ar ? "مسودة" : hi ? "मसौदा" : am ? "ረቂቅ" : ha ? "rubutu ne na farko" : bn ? "খসড়া" : "draft";
    case "machine_checked":
      return vi ? "máy đã kiểm tra, chưa có giáo viên duyệt" : id ? "diperiksa mesin, belum ditinjau guru" : sw ? "imekaguliwa kwa mashine, bado mwalimu hajakagua" : fr ? "vérifiée automatiquement, pas encore relue par un enseignant" : pt ? "verificada automaticamente, ainda sem revisão de um professor" : es ? "comprobada automáticamente, aún sin revisión de un profesor" : ar ? "مفحوص آليًا، ولم يراجعه معلم بعد" : hi ? "स्वतः जाँचा, शिक्षक ने अभी समीक्षा नहीं की" : am ? "በማሽን ተመርምሯል፣ በመምህር አልተገመገመምም" : ha ? "an duba shi da inji, malanta bai duba ba tukuna" : bn ? "স্বয়ংক্রিয়ভাবে যাচাই করা, শিক্ষক এখনও দেখেননি" : "automatically checked, not yet reviewed by a teacher";
    case "educator_reviewed":
      return vi ? "giáo viên bộ môn đã kiểm tra" : id ? "ditinjau guru mata pelajaran" : sw ? "imekaguliwa na mwalimu wa somo" : fr ? "relue par un enseignant de la matière" : pt ? "revisada por um professor da matéria" : es ? "revisada por un profesor de la materia" : ar ? "راجعه معلم المادة" : hi ? "विषय-शिक्षक द्वारा समीक्षित" : am ? "በባለሙያ መምህር ተገምግሟል" : ha ? "malamin fannin ya duba shi" : bn ? "বিষয়-শিক্ষক যাচাই করেছেন" : "reviewed by a subject teacher";
    case "learner_tested":
      return vi ? "đã thử với người học" : id ? "diuji dengan pelajar" : sw ? "imejaribiwa na wanafunzi" : fr ? "testée avec des élèves" : pt ? "testada com estudantes" : es ? "probada con estudiantes" : ar ? "جُرّب مع المتعلمين" : hi ? "शिक्षार्थियों के साथ परीक्षित" : am ? "ከተማሪዎች ጋር ተፈትኗል" : ha ? "an gwada shi da ɗalibai" : bn ? "শিক্ষার্থীদের সঙ্গে পরীক্ষিত" : "tested with learners";
    case "published":
      return vi ? "đã xuất bản" : id ? "diterbitkan" : sw ? "imechapishwa" : fr ? "publiée" : pt ? "publicada" : es ? "publicada" : ar ? "منشور" : hi ? "प्रकाशित" : am ? "ታትሟል" : ha ? "an buga shi" : bn ? "প্রকাশিত" : "published";
    case "needs_revision":
      return vi ? "cần chỉnh sửa" : id ? "perlu revisi" : sw ? "inahitaji marekebisho" : fr ? "à réviser" : pt ? "precisa de revisão" : es ? "necesita revisión" : ar ? "يحتاج إلى مراجعة" : hi ? "सुधार आवश्यक" : am ? "ማሻሻያ ይፈልጋል" : ha ? "yana buƙatar gyara" : bn ? "সংশোধন দরকার" : "needs revision";
  }
}

export function accessibilityNeedLabel(need: AccessibilityNeed, language: string | undefined): string {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  if (code === "fr") {
    return {
      "low-vision": "Basse vision",
      "screen-reader": "Lecteur d'écran",
      dyslexia: "Dyslexie",
      cognitive: "Accès cognitif",
      motor: "Accès moteur",
      "no-audio": "Sans audio",
      "colour-vision": "Vision des couleurs",
    }[need];
  }
  if (code === "pt") {
    return {
      "low-vision": "Baixa visão",
      "screen-reader": "Leitor de tela",
      dyslexia: "Dislexia",
      cognitive: "Acesso cognitivo",
      motor: "Acesso motor",
      "no-audio": "Sem áudio",
      "colour-vision": "Visão de cores",
    }[need];
  }
  if (code === "es") {
    return {
      "low-vision": "Baja visión",
      "screen-reader": "Lector de pantalla",
      dyslexia: "Dislexia",
      cognitive: "Acceso cognitivo",
      motor: "Acceso motor",
      "no-audio": "Sin audio",
      "colour-vision": "Visión del color",
    }[need];
  }
  if (code === "ar") {
    return {
      "low-vision": "ضعف البصر",
      "screen-reader": "قارئ الشاشة",
      dyslexia: "عسر القراءة",
      cognitive: "وصول معرفي",
      motor: "وصول حركي",
      "no-audio": "بلا صوت",
      "colour-vision": "رؤية الألوان",
    }[need];
  }
  if (code === "hi") {
    return {
      "low-vision": "कम दृष्टि",
      "screen-reader": "स्क्रीन रीडर",
      dyslexia: "डिस्लेक्सिया",
      cognitive: "संज्ञानात्मक पहुँच",
      motor: "चालन पहुँच",
      "no-audio": "बिना ऑडियो",
      "colour-vision": "वर्ण दृष्टि",
    }[need];
  }
  if (code === "id") {
    return {
      "low-vision": "Penglihatan rendah",
      "screen-reader": "Pembaca layar",
      dyslexia: "Disleksia",
      cognitive: "Akses kognitif",
      motor: "Akses motorik",
      "no-audio": "Tanpa audio",
      "colour-vision": "Penglihatan warna",
    }[need];
  }
  if (code === "vi") {
    return {
      "low-vision": "Thị lực thấp",
      "screen-reader": "Trình đọc màn hình",
      dyslexia: "Chứng khó đọc",
      cognitive: "Hỗ trợ nhận thức",
      motor: "Hỗ trợ vận động",
      "no-audio": "Không có âm thanh",
      "colour-vision": "Thị lực màu",
    }[need];
  }
  if (code === "am") {
    return {
      "low-vision": "አነስተኛ የማየት ችሎታ",
      "screen-reader": "የማያ ገጽ አንባቢ",
      dyslexia: "ዲስሌክሲያ",
      cognitive: "የእውቀት ተደራሽነት",
      motor: "የእንቅስቃሴ ተደራሽነት",
      "no-audio": "ያለ ድምጽ",
      "colour-vision": "የቀለም እይታ",
    }[need];
  }
  if (code === "ha") {
    return {
      "low-vision": "Rashin gani sosai",
      "screen-reader": "Mai karanta allo",
      dyslexia: "Dyslexia",
      cognitive: "Saukin fahimta",
      motor: "Saukin motsi",
      "no-audio": "Babu sauti",
      "colour-vision": "Hangen launuka",
    }[need];
  }
  if (code === "bn") {
    return {
      "low-vision": "কম দৃষ্টি",
      "screen-reader": "স্ক্রিন রিডার",
      dyslexia: "ডিসলেক্সিয়া",
      cognitive: "বোধগম্যতার সহায়তা",
      motor: "নড়াচড়ার সহায়তা",
      "no-audio": "শব্দ ছাড়া",
      "colour-vision": "রং দেখার সহায়তা",
    }[need];
  }
  if (code !== "sw") {
    return {
      "low-vision": "Low vision",
      "screen-reader": "Screen reader",
      dyslexia: "Dyslexia",
      cognitive: "Cognitive access",
      motor: "Motor access",
      "no-audio": "No audio",
      "colour-vision": "Colour vision",
    }[need];
  }
  return {
    "low-vision": "Uoni hafifu",
    "screen-reader": "Kisomaji cha skrini",
    dyslexia: "Dyslexia",
    cognitive: "Ufikivu wa akili",
    motor: "Ufikivu wa mwendo",
    "no-audio": "Bila sauti",
    "colour-vision": "Uoni wa rangi",
  }[need];
}

// ── Retrieval spacing labels ────────────────────────────────────────────────
// "Come back to this: next day / week later / month later". These tags used to
// live in two separate private maps (authored-lesson.tsx for seven languages,
// taught-lesson.tsx for Vietnamese and Indonesian only), so the retrieval list
// on a taught lesson showed English tags on Spanish, French, Portuguese,
// Swahili, Arabic, Hindi, Bengali, Hausa and Amharic pages, and the authored
// lessons showed English tags on Spanish, French, Portuguese and Swahili. One
// table now serves both renderers. The non-English tags below are drafts that
// still await a native-speaker check, like the rest of the draft lessons.
const RETRIEVAL_WHEN: Record<string, Record<string, string>> = {
  en: { "next-day": "next day", "week-later": "week later", "month-later": "month later" },
  es: { "next-day": "día siguiente", "week-later": "una semana después", "month-later": "un mes después" },
  fr: { "next-day": "le lendemain", "week-later": "une semaine plus tard", "month-later": "un mois plus tard" },
  pt: { "next-day": "no dia seguinte", "week-later": "uma semana depois", "month-later": "um mês depois" },
  sw: { "next-day": "siku inayofuata", "week-later": "wiki moja baadaye", "month-later": "mwezi mmoja baadaye" },
  ar: { "next-day": "اليوم التالي", "week-later": "بعد أسبوع", "month-later": "بعد شهر" },
  hi: { "next-day": "अगले दिन", "week-later": "एक सप्ताह बाद", "month-later": "एक महीने बाद" },
  bn: { "next-day": "পরের দিন", "week-later": "এক সপ্তাহ পরে", "month-later": "এক মাস পরে" },
  ha: { "next-day": "Washegari", "week-later": "Bayan mako guda", "month-later": "Bayan wata guda" },
  am: { "next-day": "በሚቀጥለው ቀን", "week-later": "ከአንድ ሳምንት በኋላ", "month-later": "ከአንድ ወር በኋላ" },
  id: { "next-day": "Hari berikutnya", "week-later": "Seminggu kemudian", "month-later": "Sebulan kemudian" },
  vi: { "next-day": "Ngày hôm sau", "week-later": "Một tuần sau", "month-later": "Một tháng sau" },
};

export function retrievalWhenLabel(language: string | undefined, when: string): string {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return RETRIEVAL_WHEN[code]?.[when] ?? RETRIEVAL_WHEN.en[when] ?? when.replace("-", " ");
}

/** The "Draft lessons" group name in the language picker. The three draft
 *  teaching languages (Hausa, Amharic, Vietnamese) are listed there with their
 *  own status word from `lessonStatusLabel("draft", …)`. */
export function draftLessonsLabel(language: string | undefined): string {
  const code = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  switch (code) {
    case "es": return "Lecciones en borrador";
    case "fr": return "Leçons en brouillon";
    case "pt": return "Lições em rascunho";
    case "sw": return "Masomo ya rasimu";
    case "ar": return "دروس مسودة";
    case "hi": return "मसौदा पाठ";
    case "bn": return "খসড়া পাঠ";
    case "am": return "ረቂቅ ትምህርቶች";
    case "ha": return "Darussan farko";
    case "id": return "Pelajaran draf";
    case "vi": return "Bài học nháp";
    default: return "Draft lessons";
  }
}
