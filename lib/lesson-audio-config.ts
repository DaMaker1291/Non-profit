// ─────────────────────────────────────────────────────────────────────────────
// THE ONE PLACE A LESSON'S VOICE IS CHOSEN, FOR EVERY SUBJECT WITH AUDIO.
//
// The audio is rendered ahead of time by scripts/render-lesson-audio.mjs and
// checked into public/. Nothing calls a voice service at runtime: a phone with
// no network and no API key can still hear a lesson.
//
// A human recording replaces this file's output, not this file's contract. The
// renderer writes one file per frame at a fixed path, so a recorded take with
// the same name is used without a code change. Change `voice` and `rate` here
// and re-run the renderer; change nothing else.
//
// `engine` is the voice the renderer prefers. `piper` is a neural text-to-speech
// model that runs offline from a file; it needs no key and no network, which is
// the same promise the checked-in audio already makes. `say` is the fallback on
// a machine without piper or without the model file, and the renderer prints
// which engine it used. A fallback is reported, never hidden.
//
// `voice` must be a voice installed on the rendering machine (`say -v '?'`).
// `preferredVoices` is the order the renderer tries: an Enhanced or Premium
// voice is used when one is installed, and the script says which one it used.
// A missing enhanced voice is reported, never hidden.
// ─────────────────────────────────────────────────────────────────────────────

export interface LessonAudioConfig {
  /** The engine the renderer prefers: a neural model, else macOS `say`. */
  readonly engine: "piper" | "say";
  /** Piper model file, relative to the repo root. Not committed: 109 MB. */
  readonly piperModel: string;
  /** Piper's pace knob: 1 is the model's own rate, 1.12 is ~12% slower. */
  readonly piperLengthScale: number;
  /** Silence piper leaves between sentences, in seconds. */
  readonly piperSentenceSilence: number;
  /** The `say` voice name. Only used when piper is not available. */
  readonly voice: string;
  /** Words per minute for `say`. The piper pace is `piperLengthScale`. */
  readonly rate: number;
  /** Tried in order when `voice` is not installed. Enhanced/Premium first. */
  readonly preferredVoices: readonly string[];
  readonly language: string;
  readonly format: "m4a";
  readonly codec: "aac";
  /** 32 kbps mono: the budget the phone and offline limits are built on. */
  readonly bitrate: string;
  readonly sampleRate: number;
  readonly channels: 1;
  /** EBU R128 loudness, so one frame is not louder than the next. */
  readonly loudness: {
    readonly integratedLufs: number;
    readonly truePeakDb: number;
    readonly rangeLu: number;
  };
  /** 2.5 MB per lesson, at 32 kbps mono. */
  readonly maxLessonBytes: number;
  /** The sentence limit a frame may show and speak. */
  readonly maxSentences: number;
  readonly maxWords: number;
}

export const LESSON_AUDIO_CONFIG: LessonAudioConfig = {
  engine: "piper",
  piperModel: ".piper-voices/en_GB-cori-high.onnx",
  // Measured, not guessed: 1.12 with 0.35 s of sentence silence gave 126 words a
  // minute on maths/circle-area-arc, which drags. The model's own pace with a
  // 0.3 s breath lands near 140, the calm end of a teaching read.
  piperLengthScale: 1.0,
  piperSentenceSilence: 0.3,
  voice: "Samantha",
  rate: 165,
  // macOS lists an installed Enhanced voice as e.g. "Samantha (Enhanced)". The
  // renderer matches on the base name, so either tier is accepted.
  preferredVoices: ["Daniel (Enhanced)", "Daniel (Premium)", "Serena (Enhanced)", "Serena", "Kate (Enhanced)", "Kate", "Samantha (Enhanced)", "Samantha", "Daniel"],
  language: "en-GB",
  format: "m4a",
  codec: "aac",
  bitrate: "32k",
  sampleRate: 22050,
  channels: 1,
  loudness: { integratedLufs: -16, truePeakDb: -1.5, rangeLu: 11 },
  maxLessonBytes: 2_621_440,
  maxSentences: 2,
  maxWords: 32,
};

/** The subjects whose authored lessons are audio-first. Maths is included: its
 *  lesson TEXT is unchanged, and the audio is derived from it. */
export type AudioSubject = "maths" | "chemistry" | "physics" | "biology" | "computing";

export const AUDIO_SUBJECTS: readonly AudioSubject[] = ["maths", "chemistry", "physics", "biology", "computing"];

export function isAudioSubject(value: string): value is AudioSubject {
  return (AUDIO_SUBJECTS as readonly string[]).includes(value);
}

/** Where a subject's audio lives. The name is a contract with the renderer and
 *  with a human recording. */
export function audioRoot(subject: AudioSubject | string): string {
  return `/audio/${subject}`;
}

/** Bengali audio lives under its own root, so it can never collide with the
 *  English take of the same lesson and a voice cannot mix languages. */
function localizedAudioRoot(subject: AudioSubject | string, language = "en"): string {
  if (language === "vi") return `/audio/vi/${subject}`;
  if (language === "id") return `/audio/id/${subject}`;
  if (language === "am") return `/audio/am/${subject}`;
  if (language === "ha") return `/audio/ha/${subject}`;
  if (language === "es") return `/audio/es/${subject}`;
  if (language === "fr") return `/audio/fr/${subject}`;
  if (language === "pt") return `/audio/pt/${subject}`;
  if (language === "sw") return `/audio/sw/${subject}`;
  if (language === "ar") return `/audio/ar/${subject}`;
  if (language === "hi") return `/audio/hi/${subject}`;
  return language === "bn" ? `/audio/bn/${subject}` : audioRoot(subject);
}

/** Languages with checked-in recorded frames. Other translated lessons only
 *  have the English audio root, so a public page must not play that as if it
 *  were the lesson's own language. */
// Amharic, Indonesian and Vietnamese recorded audio was scrapped: ffmpeg
// measurement found them outside the project's own rules (am 113 WPM /
// +3.6 dBFS peak, id 118 WPM / +0.8 dBFS peak, vi 230 WPM / -0.2 dBFS peak).
// Learners in those languages read the lesson on screen instead.
export const RECORDED_AUDIO_LANGS: readonly string[] = ["en", "ha", "bn", "es", "fr", "pt", "sw", "ar", "hi"];

export function hasRecordedAudio(language = "en"): boolean {
  return RECORDED_AUDIO_LANGS.includes(language);
}

export function lessonAudioPath(subject: AudioSubject | string, conceptId: string, frameId: string, language = "en"): string {
  return `${localizedAudioRoot(subject, language)}/${conceptId}/${frameId}.${LESSON_AUDIO_CONFIG.format}`;
}

/** The placement check is chemistry's entry point today. */
export function placementAudioPath(questionId: string): string {
  return `${audioRoot("chemistry")}/placement/${questionId}.${LESSON_AUDIO_CONFIG.format}`;
}

export function markedCheckAudio(subject: AudioSubject | string, language = "en"): string {
  return `${localizedAudioRoot(subject, language)}/instructions/marked-check.${LESSON_AUDIO_CONFIG.format}`;
}

/** Spoken before a marked check in THIS subject. It says what the check asks,
 *  how to hear it again, and that the page explains the answer. */
export function markedCheckInstructions(subject: AudioSubject | string, language = "en"): string {
  if (language === "vi") {
    const names: Record<string, string> = {
      maths: "toán", chemistry: "hóa học", physics: "vật lí", biology: "sinh học", computing: "tin học",
    };
    return `Đây là bài kiểm tra có chấm điểm cho bài học ${names[subject] ?? subject}. Hãy nghe câu hỏi, rồi chọn một đáp án. ` +
      "Bạn có thể nghe lại câu hỏi và các lựa chọn bằng nút âm thanh bên cạnh. " +
      "Câu trả lời của bạn được chấm ngay khi chọn. Sau đó trang sẽ giải thích ý nghĩa của câu trả lời.";
  }
  if (language === "id") {
    const names: Record<string, string> = {
      maths: "matematika", chemistry: "kimia", physics: "fisika", biology: "biologi", computing: "informatika",
    };
    return `Ini adalah ujian bertanda untuk pelajaran ${names[subject] ?? subject}. Dengarkan pertanyaannya, lalu pilih satu jawaban. ` +
      "Anda dapat mendengarkan pertanyaan dan pilihannya lagi dengan tombol suara di sampingnya. " +
      "Jawaban Anda langsung dinilai saat dipilih. Halaman lalu menjelaskan arti jawaban Anda.";
  }
  if (language === "am") {
    const names: Record<string, string> = {
      maths: "ሂሳብ", chemistry: "ኬሚስትሪ", physics: "ፊዚክስ", biology: "ባዮሎጂ", computing: "ኮምፒውቲንግ",
    };
    return `ይህ በነጥብ የሚገመገም የ${names[subject] ?? subject} ፈተና ነው። ጥያቄውን ያዳምጡ፣ ከዚያ አንድ መልስ ይምረጡ። ` +
      "ከጎኑ ባለው የድምጽ ቁልፍ ጥያቄውንና መልሶቹን እንደገና ማዳመጥ ይችላሉ። " +
      "መልስዎን ሲመርጡ ወዲያውኑ ይገመገማል። ከዚያ ገጹ የመልስዎን ትርጉም ይነግርዎታል።";
  }
  if (language === "ha") {
    const names: Record<string, string> = {
      maths: "lissafi", chemistry: "kimiyyar sinadari", physics: "fizik", biology: "ilmin halitta", computing: "kwamfuta",
    };
    return `Wannan gwajin ${names[subject] ?? subject} ne mai maki. Saurari tambayar, sannan ka zaɓi amsa ɗaya. ` +
      "Za ka iya sake sauraron tambayar da amsoshin da maɓallin sauti da ke gefensa. " +
      "Ana ba da makin amsarka da zarar ka zaɓe ta. Bayan haka shafin zai gaya maka ma'anar amsarka.";
  }
  if (language === "bn") {
    const names: Record<string, string> = {
      maths: "গণিত", chemistry: "রসায়ন", physics: "পদার্থবিজ্ঞান", biology: "জীববিজ্ঞান", computing: "কম্পিউটিং",
    };
    return `এটি নম্বরসহ ${names[subject] ?? subject} যাচাই। প্রশ্নটি শুনুন, তারপর একটি উত্তর বেছে নিন। ` +
      "পাশের শব্দ বোতাম দিয়ে প্রশ্ন ও উত্তরগুলো আবার শুনতে পারেন। আপনার উত্তর বেছে নেওয়া মাত্র যাচাই হয়। " +
      "এরপর পাতা বলে দেয় আপনার উত্তরটির মানে কী।";
  }
  if (language === "es") {
    const names: Record<string, string> = {
      maths: "matemáticas", chemistry: "química", physics: "física", biology: "biología", computing: "informática",
    };
    return `Esta es la comprobación calificada de ${names[subject] ?? subject}. Escucha la pregunta y elige una respuesta. ` +
      "Puedes volver a oír la pregunta y las respuestas con el botón de sonido que está al lado. " +
      "Tu respuesta se califica en cuanto la eliges. Después la página te dice qué significa tu respuesta.";
  }
  if (language === "fr") {
    const names: Record<string, string> = {
      maths: "mathématiques", chemistry: "chimie", physics: "physique", biology: "biologie", computing: "informatique",
    };
    return `Ceci est la vérification notée de ${names[subject] ?? subject}. Écoute la question, puis choisis une réponse. ` +
      "Tu peux réécouter la question et les réponses avec le bouton de son à côté. " +
      "Ta réponse est notée dès que tu la choisis. Ensuite, la page t'explique ce que signifie ta réponse.";
  }
  if (language === "pt") {
    const names: Record<string, string> = {
      maths: "matemática", chemistry: "química", physics: "física", biology: "biologia", computing: "computação",
    };
    return `Esta é a verificação avaliada de ${names[subject] ?? subject}. Ouça a pergunta e escolha uma resposta. ` +
      "Você pode ouvir a pergunta e as alternativas de novo pelo botão de som ao lado. " +
      "Sua resposta é corrigida assim que você escolhe. Depois a página explica o que sua resposta significa.";
  }
  if (language === "sw") {
    const names: Record<string, string> = {
      maths: "hisabati", chemistry: "kemia", physics: "fizikia", biology: "biolojia", computing: "kompyuta",
    };
    return `Huu ni mtihani wa alama wa ${names[subject] ?? subject}. Sikiliza swali kisha chagua jibu moja. ` +
      "Unaweza kusikiliza swali na majibu tena kwa kitufe cha sauti kando yake. " +
      "Jibu lako hupewa alama mara unapochagua. Kisha ukurasa unaeleza maana ya jibu lako.";
  }
  if (language === "ar") {
    const names: Record<string, string> = {
      maths: "الرياضيات", chemistry: "الكيمياء", physics: "الفيزياء", biology: "الأحياء", computing: "الحوسبة",
    };
    return `هذا اختبار مُصحَّح في ${names[subject] ?? subject}. اسمع السؤال ثم اختر إجابة واحدة. ` +
      "يمكنك سماع السؤال والإجابات مرة أخرى بزر الصوت بجانبه. " +
      "تُصحَّح إجابتك فور اختيارها. ثم تشرح الصفحة معنى إجابتك.";
  }
  if (language === "hi") {
    const names: Record<string, string> = {
      maths: "गणित", chemistry: "रसायन विज्ञान", physics: "भौतिक विज्ञान", biology: "जीव विज्ञान", computing: "कंप्यूटिंग",
    };
    return `यह ${names[subject] ?? subject} का अंकित मूल्यांकन है। प्रश्न सुनिए और फिर एक उत्तर चुनिए। ` +
      "आप प्रश्न और उत्तर फिर से सुन सकते हैं; उसके पास ध्वनि का बटन है। " +
      "उत्तर चुनते ही उसकी जाँच हो जाती है। फिर पृष्ठ बताता है कि आपके उत्तर का क्या अर्थ है।";
  }
  return `This is the marked ${subject} check. Listen to the question, then choose one answer. ` +
    "You can hear the question and the answers again with the sound button beside it. " +
    "Your answer is marked as soon as you choose it. The page then tells you what your answer means.";
}
