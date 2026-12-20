// Short player labels in the lesson's own language. Used by the React player
// on /learn and the public /concepts page, and embedded in lesson-data so the
// plain-HTML lesson client can update the same controls without React.

export interface AudioPlayerLabels {
  frameOf: string;
  play: string;
  pause: string;
  playAll: string;
  back: string;
  next: string;
  playFrame: string;
  pauseFrame: string;
  finish: string;
  timeOf: string;
  fallback: string;
  readFrame: string;
  hintNext: string;
  hintEnd: string;
  /** Shown with every player: the voice is synthetic and no person has heard it yet. */
  unverified: string;
}

const EN: AudioPlayerLabels = {
  frameOf: "Frame {n} of {total}",
  play: "Play",
  pause: "Pause",
  playAll: "▶ Play all",
  back: "← Back",
  next: "Next →",
  playFrame: "Play this frame",
  pauseFrame: "Pause this frame",
  finish: "Next: try the check ↓",
  timeOf: "{elapsed} of {duration} · {percent}% of the lesson",
  fallback: "This frame's audio did not load. The words are below, and you can hear them with this device's read-aloud. The rest of the lesson still works.",
  readFrame: "Read this frame aloud",
  hintNext: "Tap Next when you are ready, or Play all to hear the whole lesson.",
  hintEnd: "That is the end of the spoken lesson.",
  unverified: "Computer voice. No person has listened to this recording yet.",
};

const LABELS: Record<string, AudioPlayerLabels> = {
  en: EN,
  es: {
    frameOf: "Cuadro {n} de {total}",
    play: "Reproducir",
    pause: "Pausa",
    playAll: "▶ Reproducir todo",
    back: "← Atrás",
    next: "Siguiente →",
    playFrame: "Reproducir este cuadro",
    pauseFrame: "Pausar este cuadro",
    finish: "Siguiente: haz la comprobación ↓",
    timeOf: "{elapsed} de {duration} · {percent}% de la lección",
    fallback: "El audio de este cuadro no cargó. Las palabras están abajo y puedes oírlas con la lectura en voz alta del dispositivo. El resto de la lección sigue funcionando.",
    readFrame: "Leer este cuadro en voz alta",
    hintNext: "Toca Siguiente cuando quieras, o Reproducir todo para oír toda la lección.",
    hintEnd: "Fin de la lección hablada.",
    unverified: "Voz generada por ordenador. Ninguna persona ha escuchado aún esta grabación.",
  },
  fr: {
    frameOf: "Vignette {n} sur {total}",
    play: "Lire",
    pause: "Pause",
    playAll: "▶ Tout lire",
    back: "← Retour",
    next: "Suivant →",
    playFrame: "Lire cette vignette",
    pauseFrame: "Mettre cette vignette en pause",
    finish: "Suivant : fais la vérification ↓",
    timeOf: "{elapsed} sur {duration} · {percent}% de la leçon",
    fallback: "L'audio de cette vignette n'a pas chargé. Les mots sont en dessous et tu peux les entendre avec la lecture du téléphone. Le reste de la leçon fonctionne.",
    readFrame: "Lire cette vignette à voix haute",
    hintNext: "Touche Suivant quand tu veux, ou Tout lire pour entendre toute la leçon.",
    hintEnd: "C'est la fin de la leçon lue.",
    unverified: "Voix générée par ordinateur. Aucune personne n'a encore écouté cet enregistrement.",
  },
  pt: {
    frameOf: "Quadro {n} de {total}",
    play: "Tocar",
    pause: "Pausar",
    playAll: "▶ Tocar tudo",
    back: "← Voltar",
    next: "Próximo →",
    playFrame: "Tocar este quadro",
    pauseFrame: "Pausar este quadro",
    finish: "Próximo: faça a verificação ↓",
    timeOf: "{elapsed} de {duration} · {percent}% da lição",
    fallback: "O áudio deste quadro não carregou. As palavras estão abaixo e você pode ouvi-las com a leitura em voz alta do aparelho. O resto da lição continua funcionando.",
    readFrame: "Ler este quadro em voz alta",
    hintNext: "Toque em Próximo quando quiser, ou Tocar tudo para ouvir a lição inteira.",
    hintEnd: "Fim da lição falada.",
    unverified: "Voz gerada por computador. Nenhuma pessoa ouviu esta gravação ainda.",
  },
  ar: {
    frameOf: "اللقطة {n} من {total}",
    play: "تشغيل",
    pause: "إيقاف مؤقت",
    playAll: "▶ تشغيل الكل",
    back: "→ السابق",
    next: "التالي ←",
    playFrame: "تشغيل هذه اللقطة",
    pauseFrame: "إيقاف هذه اللقطة مؤقتًا",
    finish: "التالي: جرّب الاختبار ↓",
    timeOf: "{elapsed} من {duration} · {percent}% من الدرس",
    fallback: "لم يُحمَّل صوت هذه اللقطة. الكلمات أدناه ويمكنك سماعها بقارئ الجهاز. بقية الدرس تعمل.",
    readFrame: "اقرأ هذه اللقطة بصوت عالٍ",
    hintNext: "اضغط التالي عندما تكون جاهزًا، أو تشغيل الكل لتسمع الدرس كله.",
    hintEnd: "هذه نهاية الدرس المنطوق.",
    unverified: "صوت مولَّد بالحاسوب. لم يستمع أي شخص إلى هذا التسجيل بعد.",
  },
  hi: {
    frameOf: "दृश्य {n} / {total}",
    play: "चलाइए",
    pause: "रोकिए",
    playAll: "▶ सब चलाइए",
    back: "← पीछे",
    next: "आगे →",
    playFrame: "यह दृश्य चलाइए",
    pauseFrame: "यह दृश्य रोकिए",
    finish: "आगे: जाँच कीजिए ↓",
    timeOf: "{elapsed} / {duration} · पाठ का {percent}%",
    fallback: "इस दृश्य का ऑडियो नहीं आया। शब्द नीचे हैं और आप इन्हें डिवाइस के पाठ-वाचन से सुन सकते हैं। बाकी पाठ चलता रहेगा।",
    readFrame: "यह दृश्य पढ़कर सुनाइए",
    hintNext: "तैयार हों तो आगे दबाइए, या सब चलाइए से पूरा पाठ सुनिए।",
    hintEnd: "बोला गया पाठ यहीं खत्म होता है।",
    unverified: "कंप्यूटर की आवाज़। किसी व्यक्ति ने अभी यह रिकॉर्डिंग नहीं सुनी है।",
  },
  bn: {
    frameOf: "দৃশ্য {n} / {total}",
    play: "চালান",
    pause: "থামান",
    playAll: "▶ সব চালান",
    back: "← পেছনে",
    next: "পরের →",
    playFrame: "এই দৃশ্য চালান",
    pauseFrame: "এই দৃশ্য থামান",
    finish: "পরের: যাচাই করুন ↓",
    timeOf: "{elapsed} / {duration} · পাঠের {percent}%",
    fallback: "এই দৃশ্যের শব্দ আসেনি। কথা নিচে লেখা আছে এবং ডিভাইসের পাঠ-পাঠক দিয়ে শুনতে পারেন। বাকি পাঠ চলবে।",
    readFrame: "এই দৃশ্য পড়ে শোনান",
    hintNext: "প্রস্তুত হলে পরের চাপুন, বা সব চালান দিয়ে পুরো পাঠ শুনুন।",
    hintEnd: "বলা পাঠ এখানেই শেষ।",
    unverified: "কম্পিউটারের কণ্ঠ। কোনো মানুষ এখনও এই রেকর্ডিং শোনেননি।",
  },
  sw: {
    frameOf: "Picha {n} kati ya {total}",
    play: "Cheza",
    pause: "Simamisha",
    playAll: "▶ Cheza zote",
    back: "← Nyuma",
    next: "Mbele →",
    playFrame: "Cheza picha hii",
    pauseFrame: "Simamisha picha hii",
    finish: "Mbele: jaribu ukaguzi ↓",
    timeOf: "{elapsed} kati ya {duration} · {percent}% ya somo",
    fallback: "Sauti ya picha hii haikupatikana. Maneno yapo chini na unaweza kuyasikia kwa sauti ya kifaa. Sehemu nyingine ya somo inafanya kazi.",
    readFrame: "Soma picha hii kwa sauti",
    hintNext: "Bonyeza Mbele ukiwa tayari, au Cheza zote kusikia somo lote.",
    hintEnd: "Huu ni mwisho wa somo la kusikiliza.",
    unverified: "Sauti ya kompyuta. Hakuna mtu aliyeisikiliza rekodi hii bado.",
  },
  id: {
    frameOf: "Bingkai {n} dari {total}",
    play: "Putar",
    pause: "Jeda",
    playAll: "▶ Putar semua",
    back: "← Kembali",
    next: "Berikutnya →",
    playFrame: "Putar bingkai ini",
    pauseFrame: "Jeda bingkai ini",
    finish: "Berikutnya: coba pemeriksaan ↓",
    timeOf: "{elapsed} dari {duration} · {percent}% pelajaran",
    fallback: "Audio bingkai ini tidak termuat. Kata-katanya ada di bawah dan dapat Anda dengar dengan pembaca perangkat. Bagian lain pelajaran tetap berfungsi.",
    readFrame: "Bacakan bingkai ini",
    hintNext: "Tekan Berikutnya saat siap, atau Putar semua untuk mendengar seluruh pelajaran.",
    hintEnd: "Itulah akhir pelajaran lisan.",
    unverified: "Suara komputer. Belum ada orang yang mendengarkan rekaman ini.",
  },
  vi: {
    frameOf: "Khung {n} / {total}",
    play: "Phát",
    pause: "Tạm dừng",
    playAll: "▶ Phát tất cả",
    back: "← Quay lại",
    next: "Tiếp theo →",
    playFrame: "Phát khung này",
    pauseFrame: "Tạm dừng khung này",
    finish: "Tiếp theo: làm phần kiểm tra ↓",
    timeOf: "{elapsed} / {duration} · {percent}% bài học",
    fallback: "Âm thanh của khung này không tải được. Lời ở bên dưới và bạn có thể nghe bằng tính năng đọc trên thiết bị. Phần còn lại của bài vẫn hoạt động.",
    readFrame: "Đọc khung này thành tiếng",
    hintNext: "Bấm Tiếp theo khi sẵn sàng, hoặc Phát tất cả để nghe cả bài.",
    hintEnd: "Đây là cuối bài học nói.",
    unverified: "Giọng do máy tạo. Chưa có người nào nghe bản thu này.",
  },
  am: {
    frameOf: "ማዕቀፍ {n} ከ{total}",
    play: "አጫውት",
    pause: "አቁም",
    playAll: "▶ ሁሉንም አጫውት",
    back: "← በስተኋላ",
    next: "ቀጣይ →",
    playFrame: "ይህን ማዕቀፍ አጫውት",
    pauseFrame: "ይህን ማዕቀፍ አቁም",
    finish: "ቀጣይ፦ ማረጋገጫውን ይሞክሩ ↓",
    timeOf: "{elapsed} ከ{duration} · {percent}% የትምህርቱ",
    fallback: "የዚህ ማዕቀፍ ድምጽ አልመጣም። ቃላቱ ከታች አሉ፤ በመሣሪያው አንባቢም ሊሰሟቸው ይችላሉ። ሌላው ትምህርት ይሠራል።",
    readFrame: "ይህን ማዕቀፍ ጮክ ብለው ያንብቡ",
    hintNext: "ሲዘጋጁ ቀጣይን ይጫኑ፣ ወይም ሁሉንም አጫውት ብለው ሙሉውን ትምህርት ያዳምጡ።",
    hintEnd: "የተነገረው ትምህርት መጨረሻ ይህ ነው።",
    unverified: "የኮምፒውተር ድምጽ። እስካሁን ማንም ሰው ይህን ቅጂ አልሰማውም።",
  },
  ha: {
    frameOf: "Firam {n} cikin {total}",
    play: "Kunna",
    pause: "Tsayar",
    playAll: "▶ Kunna duka",
    back: "← Baya",
    next: "Gaba →",
    playFrame: "Kunna wannan firam ɗin",
    pauseFrame: "Tsayar da wannan firam ɗin",
    finish: "Gaba: gwada gwajin ↓",
    timeOf: "{elapsed} cikin {duration} · {percent}% na darasin",
    fallback: "Sautin wannan firam ɗin bai shigo ba. Kalmomin suna ƙasa kuma za ka iya jin su da mai karanta na'ura. Sauran darasin yana aiki.",
    readFrame: "Karanta wannan firam ɗin da babbar murya",
    hintNext: "Danna Gaba idan ka shirya, ko Kunna duka don jin dukkan darasin.",
    hintEnd: "Ƙarshen darasin magana ke nan.",
    unverified: "Muryar na'ura. Babu wanda ya saurari wannan rikodin tukuna.",
  },
};

export function audioPlayerLabels(language?: string): AudioPlayerLabels {
  const c = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return LABELS[c] ?? EN;
}

export function fillAudioLabel(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
