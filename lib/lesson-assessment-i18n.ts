// ─────────────────────────────────────────────────────────────────────────────
// THE MARKED CHECK, IN SHORT WORDS A CHILD CAN READ.
//
// One owner for the heading, the two-sentence rule above the first question,
// and the total/pass-fail result at the end. It is small on purpose: the old
// paragraph used assessment jargon (graded items, constructed responses,
// criteria, anonymous profile) before question 1.
// ─────────────────────────────────────────────────────────────────────────────

export type AssessmentLanguage =
  | "en" | "es" | "fr" | "pt" | "ar" | "hi" | "bn" | "sw" | "id" | "vi" | "am" | "ha";

function code(language: string | undefined): AssessmentLanguage {
  const c = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return (["en", "es", "fr", "pt", "ar", "hi", "bn", "sw", "id", "vi", "am", "ha"] as const).includes(c as AssessmentLanguage)
    ? (c as AssessmentLanguage)
    : "en";
}

const EYEBROW: Record<AssessmentLanguage, string> = {
  en: "Marked check",
  es: "Por tu cuenta",
  fr: "Tout seul",
  pt: "Sozinho",
  ar: "بنفسك",
  hi: "स्वयं करें",
  bn: "নিজে করুন",
  sw: "Peke yako",
  id: "Kerjakan sendiri",
  vi: "Tự làm một mình",
  am: "በራስዎ",
  ha: "Da kanka",
};

export function assessmentEyebrow(language?: string): string {
  return EYEBROW[code(language)];
}

interface IntroInput {
  marked: number;
  written: number;
  anonymous: boolean;
  signedIn: boolean;
}

export function assessmentIntro(language: string | undefined, input: IntroInput): string {
  const { marked, written, anonymous, signedIn } = input;
  const c = code(language);
  if (c === "en") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`${marked} ${marked === 1 ? "question is" : "questions are"} marked by the computer.`);
    if (written > 0) parts.push(`${written} written ${written === 1 ? "answer is" : "answers are"} not marked: write your ${written === 1 ? "answer" : "answers"}, then compare with the model ${written === 1 ? "answer" : "answers"}.`);
    if (signedIn) parts.push("Marked answers are saved to your record.");
    else if (anonymous) parts.push("No account is needed.");
    return parts.join(" ");
  }
  if (c === "es") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`El ordenador corrige ${marked} ${marked === 1 ? "pregunta" : "preguntas"}.`);
    if (written > 0) parts.push(`${written} ${written === 1 ? "respuesta escrita no se corrige" : "respuestas escritas no se corrigen"}: escribe y compara con la respuesta modelo.`);
    if (signedIn) parts.push("Las respuestas corregidas se guardan en tu registro.");
    else if (anonymous) parts.push("No hace falta cuenta.");
    return parts.join(" ");
  }
  if (c === "fr") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`L'ordinateur note ${marked} ${marked === 1 ? "question" : "questions"}.`);
    if (written > 0) parts.push(`${written} ${written === 1 ? "réponse écrite n'est pas notée" : "réponses écrites ne sont pas notées"} : écris, puis compare avec la réponse modèle.`);
    if (signedIn) parts.push("Les réponses notées sont gardées dans ton dossier.");
    else if (anonymous) parts.push("Aucun compte n'est nécessaire.");
    return parts.join(" ");
  }
  if (c === "pt") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`O computador corrige ${marked} ${marked === 1 ? "pergunta" : "perguntas"}.`);
    if (written > 0) parts.push(`${written} ${written === 1 ? "resposta escrita não é corrigida" : "respostas escritas não são corrigidas"}: escreva e compare com a resposta modelo.`);
    if (signedIn) parts.push("As respostas corrigidas ficam no seu registro.");
    else if (anonymous) parts.push("Não precisa de conta.");
    return parts.join(" ");
  }
  if (c === "ar") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`يصصح الحاسوب ${marked} ${marked === 1 ? "سؤال" : "أسئلة"}.`);
    if (written > 0) parts.push(`${written} ${written === 1 ? "إجابة مكتوبة لا تُصحَّح" : "إجابات مكتوبة لا تُصحَّح"}: اكتب ثم قارن بالإجابة النموذجية.`);
    if (signedIn) parts.push("تُحفظ الإجابات المُصحَّحة في سجلك.");
    else if (anonymous) parts.push("لا حاجة إلى حساب.");
    return parts.join(" ");
  }
  if (c === "hi") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`कंप्यूटर ${marked} ${marked === 1 ? "प्रश्न" : "प्रश्नों"} को अंकित करता है।`);
    if (written > 0) parts.push(`${written} ${written === 1 ? "लिखित उत्तर अंकित नहीं होता" : "लिखित उत्तर अंकित नहीं होते"}: लिखिए और नमूना उत्तर से मिलाइए।`);
    if (signedIn) parts.push("अंकित उत्तर आपके रिकॉर्ड में सहेजे जाते हैं।");
    else if (anonymous) parts.push("खाते की ज़रूरत नहीं।");
    return parts.join(" ");
  }
  if (c === "bn") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`কম্পিউটার ${marked}টি ${marked === 1 ? "প্রশ্ন" : "প্রশ্ন"} নম্বর দেয়।`);
    if (written > 0) parts.push(`${written}টি ${written === 1 ? "লেখা উত্তর নম্বর পায় না" : "লেখা উত্তর নম্বর পায় না"}: লিখে আদর্শ উত্তরের সঙ্গে মেলাও।`);
    if (signedIn) parts.push("নম্বর পাওয়া উত্তর আপনার রেকর্ডে থাকে।");
    else if (anonymous) parts.push("অ্যাকাউন্ট লাগে না।");
    return parts.join(" ");
  }
  if (c === "sw") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`Kompyuta husahihisha ${marked} ${marked === 1 ? "swali" : "maswali"}.`);
    if (written > 0) parts.push(`${written} ${written === 1 ? "jibu la maandishi halipimwi" : "majibu ya maandishi hayapimwi"}: andika kisha ulinganishe na jibu la mfano.`);
    if (signedIn) parts.push("Majibu yaliyosahihishwa huhifadhiwa kwenye rekodi yako.");
    else if (anonymous) parts.push("Akaunti haihitajiki.");
    return parts.join(" ");
  }
  if (c === "id") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`Komputer menilai ${marked} ${marked === 1 ? "soal" : "soal"}.`);
    if (written > 0) parts.push(`${written} ${written === 1 ? "jawaban tertulis tidak dinilai" : "jawaban tertulis tidak dinilai"}: tulis dulu, lalu bandingkan dengan jawaban model.`);
    if (signedIn) parts.push("Jawaban bertanda disimpan di catatan Anda.");
    else if (anonymous) parts.push("Tidak perlu akun.");
    return parts.join(" ");
  }
  if (c === "vi") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`Máy chấm ${marked} ${marked === 1 ? "câu" : "câu"}.`);
    if (written > 0) parts.push(`${written} ${written === 1 ? "câu trả lời viết không được chấm" : "câu trả lời viết không được chấm"}: hãy viết rồi so với đáp án mẫu.`);
    if (signedIn) parts.push("Câu trả lời có chấm được lưu vào hồ sơ của bạn.");
    else if (anonymous) parts.push("Không cần tài khoản.");
    return parts.join(" ");
  }
  if (c === "am") {
    const parts: string[] = [];
    if (marked > 0) parts.push(`ኮምፒውተሩ ${marked} ጥያቄዎችን ይመዘናል።`);
    if (written > 0) parts.push(`${written} የጽሑፍ መልሶች አይመዘኑም፦ ይጻፉ ከዚያ ከምሳሌ መልስ ጋር ያወዳድሩ።`);
    if (signedIn) parts.push("የተመዘኑ መልሶች በመዝገብዎ ይቀመጣሉ።");
    else if (anonymous) parts.push("መለያ አያስፈልግም።");
    return parts.join(" ");
  }
  // ha
  const parts: string[] = [];
  if (marked > 0) parts.push(`Kwamfuta tana ba da maki ga tambayoyi ${marked}.`);
  if (written > 0) parts.push(`Ba a ba da maki ga amsoshin rubutu ${written}: rubuta su, sannan ka kwatanta da amsar misali.`);
  if (signedIn) parts.push("Ana ajiye amsoshin da aka ba wa maki a rikodinka.");
  else if (anonymous) parts.push("Ba a buƙatar asusu.");
  return parts.join(" ");
}

const RESULT_TEMPLATES: Record<AssessmentLanguage, { pass: string; fail: string }> = {
  en: { pass: "Marked check: {awarded} of {marks} marks. You passed.", fail: "Marked check: {awarded} of {marks} marks. Not yet passed: you need {percent}%." },
  es: { pass: "Comprobación calificada: {awarded} de {marks} puntos. Has aprobado.", fail: "Comprobación calificada: {awarded} de {marks} puntos. Aún no: necesitas {percent}%." },
  fr: { pass: "Vérification notée : {awarded} sur {marks} points. Tu as réussi.", fail: "Vérification notée : {awarded} sur {marks} points. Pas encore : il faut {percent} %." },
  pt: { pass: "Verificação avaliada: {awarded} de {marks} pontos. Você passou.", fail: "Verificação avaliada: {awarded} de {marks} pontos. Ainda não: precisa de {percent}%." },
  ar: { pass: "التحقق المُصحَّح: {awarded} من {marks} علامات. لقد نجحت.", fail: "التحقق المُصحَّح: {awarded} من {marks} علامات. ليس بعد: تحتاج إلى {percent}%." },
  hi: { pass: "अंकित जाँच: {marks} में से {awarded} अंक। आप उत्तीर्ण हुए।", fail: "अंकित जाँच: {marks} में से {awarded} अंक। अभी नहीं: आपको {percent}% चाहिए।" },
  bn: { pass: "নম্বরসহ যাচাই: {marks}টির মধ্যে {awarded} নম্বর। আপনি উত্তীর্ণ।", fail: "নম্বরসহ যাচাই: {marks}টির মধ্যে {awarded} নম্বর। এখনও নয়: {percent}% দরকার।" },
  sw: { pass: "Ukaguzi wa alama: {awarded} kati ya {marks} alama. Umepita.", fail: "Ukaguzi wa alama: {awarded} kati ya {marks} alama. Bado: unahitaji {percent}%." },
  id: { pass: "Pemeriksaan bertanda: {awarded} dari {marks} nilai. Anda lulus.", fail: "Pemeriksaan bertanda: {awarded} dari {marks} nilai. Belum: Anda perlu {percent}%." },
  vi: { pass: "Kiểm tra có chấm điểm: {awarded}/{marks} điểm. Bạn đã đạt.", fail: "Kiểm tra có chấm điểm: {awarded}/{marks} điểm. Chưa đạt: bạn cần {percent}%." },
  am: { pass: "የነጥብ ማረጋገጫ፦ ከ{marks} {awarded} ነጥብ። አልፈዋል።", fail: "የነጥብ ማረጋገጫ፦ ከ{marks} {awarded} ነጥብ። እስካሁን አልፈውም፦ {percent}% ያስፈልጋል።" },
  ha: { pass: "Gwajin maki: {awarded} cikin {marks} maki. Kun ci nasara.", fail: "Gwajin maki: {awarded} cikin {marks} maki. Ba tukuna ba: kuna buƙatar {percent}%." },
};

export function assessmentResultTemplates(language?: string): { pass: string; fail: string } {
  return RESULT_TEMPLATES[code(language)];
}

/** The total and pass/fail sentence shown when every marked item is settled. */
export function assessmentResultText(
  language: string | undefined,
  awarded: number,
  marks: number,
  passPercent: number,
): string {
  const passed = marks > 0 && awarded / marks >= passPercent / 100;
  const template = RESULT_TEMPLATES[code(language)][passed ? "pass" : "fail"];
  return template
    .replace(/\{awarded\}/g, String(awarded))
    .replace(/\{marks\}/g, String(marks))
    .replace(/\{percent\}/g, String(passPercent));
}

const NEXT_LESSON: Record<AssessmentLanguage, string> = {
  en: "Next lesson",
  es: "Siguiente lección",
  fr: "Leçon suivante",
  pt: "Próxima lição",
  ar: "الدرس التالي",
  hi: "अगला पाठ",
  bn: "পরের পাঠ",
  sw: "Somo linalofuata",
  id: "Pelajaran berikutnya",
  vi: "Bài học tiếp theo",
  am: "ቀጣዩ ትምህርት",
  ha: "Darasi na gaba",
};

export function nextLessonLabel(language?: string): string {
  return NEXT_LESSON[code(language)];
}
