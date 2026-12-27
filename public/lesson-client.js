/* OpenMind plain-lesson client.
 *
 * One small deferred script for /concepts/<id>. It loads NO framework code:
 * the lesson text, headings and drawings are already plain server HTML.
 * This wires up only the interactive parts:
 *   · the lesson studio (walkthrough, flashcards, quick check);
 *   · read-aloud buttons (browser speech synthesis);
 *   · attempt-first prompts and the marked assessment (on first use);
 *   · the interface language chooser with its cached dictionary chunk;
 *   · the theme toggle.
 * Nothing is written to storage or sent to the server until a learner acts.
 */
(function () {
  "use strict";

  var dataEl = document.getElementById("lesson-data");
  if (!dataEl) return;
  var data;
  try {
    data = JSON.parse(dataEl.textContent || "");
  } catch (e) {
    return;
  }
  if (!data || !data.conceptId) return;
  var conceptId = data.conceptId;
  var C = data.chrome || {};
  var lessonLang = data.language || "en";
  var hasSwahili = Boolean(data.hasSwahili);
  var hasFrench = Boolean(data.hasFrench);
  var hasPortuguese = Boolean(data.hasPortuguese);
  var hasSpanish = Boolean(data.hasSpanish);
  var hasArabic = Boolean(data.hasArabic);
  var hasHindi = Boolean(data.hasHindi);
  var hasBengali = Boolean(data.hasBengali);
  var hasHausa = Boolean(data.hasHausa);
  var hasAmharic = Boolean(data.hasAmharic);
  var hasIndonesian = Boolean(data.hasIndonesian);
  var hasVietnamese = Boolean(data.hasVietnamese);
  var switchingLesson = false;
  var lessonAr = lessonLang === "ar";
  var lessonHi = lessonLang === "hi";
  var lessonBn = lessonLang === "bn";
  var lessonHa = lessonLang === "ha";
  var lessonAm = lessonLang === "am";
  var lessonId = lessonLang === "id";
  var lessonVi = lessonLang === "vi";
  var lessonEs = lessonLang === "es";
  var lessonFr = lessonLang === "fr";
  var lessonPt = lessonLang === "pt";
  var lessonSw = lessonLang === "sw";
  // The four older draft lessons (es/fr/pt/sw) use the same marked-check UI.
  // They were missing from tr(), so after hydration their progress line and
  // verdict buttons fell back to English. Keyed by the English source string so
  // every existing call site gets the translation without changing its tuple.
  var EXTRA_TR = {
    es: {
      "If your answer matches": "Si tu respuesta coincide",
      "If it doesn't": "Si no coincide",
      "The answer": "La respuesta",
      "Compare your working with this. Nothing here is marked or recorded.": "Compara tu razonamiento con esto. Aquí no se califica ni se registra nada.",
      "questionOf": "Pregunta {n} de {total}",
      "That is the last question.": "Esa es la última pregunta.",
      "Check": "Comprobar",
      "Checking…": "Comprobando…",
      "this retry updated your local check; the first recorded attempt remains the evidence entry": "este nuevo intento actualizó tu comprobación local; el primer intento registrado sigue siendo la entrada de evidencia",
      "recorded on this concept as an independent answer": "registrado en este concepto como una respuesta independiente",
      "recorded as a wrong first attempt; evidence, not a failure": "registrado como un primer intento incorrecto; es evidencia, no un fallo",
      "Correct": "Correcto",
      "Not yet": "Todavía no",
      "Why this is right: ": "Por qué está bien: ",
      "Why this is not yet right: ": "Por qué todavía no está bien: ",
      "Try this item again": "Intentar esta pregunta otra vez",
      "Try another marked question →": "Probar otra pregunta calificada →",
      "Review the wrong move ↑": "Repasar el error frecuente ↑",
      "Answered": "Respondido",
      "A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.": "No se pudo abrir ahora un registro de práctica privado en este dispositivo. No se registró nada. Inténtalo de nuevo cuando tengas conexión.",
      "This answer could not be marked just now. Your writing is still above — nothing has been recorded. Try again.": "Esta respuesta no se pudo calificar ahora. Tu texto sigue arriba; no se ha registrado nada. Inténtalo de nuevo.",
      "Check all parts": "Comprobar todas las partes",
      "already recorded — this attempt was not counted twice": "ya registrado; este intento no se contó dos veces",
      "full marks — recorded on this concept as an independent answer": "puntuación completa: registrado en este concepto como una respuesta independiente",
      "partial credit recorded — every point keeps the mark it earned": "crédito parcial registrado: cada punto conserva la nota que ganó",
      "Recorded": "Registrado",
      "This response could not be marked just now. Your answers are still above — nothing has been recorded. Try again.": "Esta respuesta no se pudo calificar ahora. Tus respuestas siguen arriba; no se ha registrado nada. Inténtalo de nuevo.",
      "partial credit recorded — every part keeps the marks it earned": "crédito parcial registrado: cada parte conserva los puntos que ganó",
      "correct": "correcto",
      "not yet": "todavía no",
      "These parts could not be marked just now. Your answers are still above — nothing has been recorded. Try again.": "Estas partes no se pudieron calificar ahora. Tus respuestas siguen arriba; no se ha registrado nada. Inténtalo de nuevo.",
      "Read-aloud is not available for this language on this device. The text is still readable.": "La lectura en voz alta no está disponible para este idioma en este dispositivo. El texto se sigue leyendo.",
      "On this device": "En este dispositivo",
      "This lesson is saved as opened on this device. Mark it read when you finish.": "Esta lección se guarda como abierta en este dispositivo. Márcala como leída cuando termines.",
      "You marked this lesson as read. That is a reading checkpoint, not a mastery score.": "Marcaste esta lección como leída. Es un punto de control de lectura, no una nota de dominio.",
      "Mark lesson read": "Marcar lección como leída",
      "Clear reading checkpoint": "Quitar marca de lectura",

    },
    fr: {
      "If your answer matches": "Si ta réponse correspond",
      "If it doesn't": "Si elle ne correspond pas",
      "The answer": "La réponse",
      "Compare your working with this. Nothing here is marked or recorded.": "Compare ton travail avec ceci. Rien n'est noté ni enregistré.",
      "questionOf": "Question {n} sur {total}",
      "That is the last question.": "C'est la dernière question.",
      "Check": "Vérifier",
      "Checking…": "Vérification…",
      "this retry updated your local check; the first recorded attempt remains the evidence entry": "cette nouvelle tentative a mis à jour ta vérification locale ; la première tentative enregistrée reste la preuve",
      "recorded on this concept as an independent answer": "enregistré sur ce concept comme une réponse autonome",
      "recorded as a wrong first attempt; evidence, not a failure": "enregistré comme une première tentative fausse ; une preuve, pas un échec",
      "Correct": "Juste",
      "Not yet": "Pas encore",
      "Why this is right: ": "Pourquoi c'est juste : ",
      "Why this is not yet right: ": "Pourquoi ce n'est pas encore juste : ",
      "Try this item again": "Réessayer cette question",
      "Try another marked question →": "Essayer une autre question notée →",
      "Review the wrong move ↑": "Revoir l'erreur fréquente ↑",
      "Answered": "Répondu",
      "A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.": "Un carnet d'exercice privé n'a pas pu être ouvert sur cet appareil maintenant. Rien n'a été enregistré. Réessaie quand tu seras connecté.",
      "This answer could not be marked just now. Your writing is still above — nothing has been recorded. Try again.": "Cette réponse n'a pas pu être notée pour l'instant. Ton texte est toujours ci-dessus ; rien n'a été enregistré. Réessaie.",
      "Check all parts": "Vérifier toutes les parties",
      "already recorded — this attempt was not counted twice": "déjà enregistré — cette tentative n'a pas été comptée deux fois",
      "full marks — recorded on this concept as an independent answer": "note maximale — enregistré sur ce concept comme une réponse autonome",
      "partial credit recorded — every point keeps the mark it earned": "note partielle enregistrée — chaque point garde la note obtenue",
      "Recorded": "Enregistré",
      "This response could not be marked just now. Your answers are still above — nothing has been recorded. Try again.": "Cette réponse n'a pas pu être notée pour l'instant. Tes réponses sont toujours ci-dessus ; rien n'a été enregistré. Réessaie.",
      "partial credit recorded — every part keeps the marks it earned": "note partielle enregistrée — chaque partie garde les points obtenus",
      "correct": "juste",
      "not yet": "pas encore",
      "These parts could not be marked just now. Your answers are still above — nothing has been recorded. Try again.": "Ces parties n'ont pas pu être notées pour l'instant. Tes réponses sont toujours ci-dessus ; rien n'a été enregistré. Réessaie.",
      "Read-aloud is not available for this language on this device. The text is still readable.": "La lecture à voix haute n'est pas disponible pour cette langue sur cet appareil. Le texte reste lisible.",
      "On this device": "Sur cet appareil",
      "This lesson is saved as opened on this device. Mark it read when you finish.": "Cette leçon est enregistrée comme ouverte sur cet appareil. Marque-la comme lue quand tu as terminé.",
      "You marked this lesson as read. That is a reading checkpoint, not a mastery score.": "Tu as marqué cette leçon comme lue. C'est un repère de lecture, pas une note de maîtrise.",
      "Mark lesson read": "Marquer la leçon comme lue",
      "Clear reading checkpoint": "Effacer le repère de lecture",

    },
    pt: {
      "If your answer matches": "Se sua resposta corresponder",
      "If it doesn't": "Se ela não corresponder",
      "The answer": "A resposta",
      "Compare your working with this. Nothing here is marked or recorded.": "Compare seu trabalho com isto. Nada aqui é avaliado nem registrado.",
      "questionOf": "Pergunta {n} de {total}",
      "That is the last question.": "Essa é a última pergunta.",
      "Check": "Conferir",
      "Checking…": "Conferindo…",
      "this retry updated your local check; the first recorded attempt remains the evidence entry": "esta nova tentativa atualizou sua verificação local; a primeira tentativa registrada continua sendo a evidência",
      "recorded on this concept as an independent answer": "registrado neste conceito como uma resposta independente",
      "recorded as a wrong first attempt; evidence, not a failure": "registrado como uma primeira tentativa errada; é evidência, não falha",
      "Correct": "Certo",
      "Not yet": "Ainda não",
      "Why this is right: ": "Por que está certo: ",
      "Why this is not yet right: ": "Por que ainda não está certo: ",
      "Try this item again": "Tentar esta pergunta de novo",
      "Try another marked question →": "Tentar outra pergunta avaliada →",
      "Review the wrong move ↑": "Rever o erro comum ↑",
      "Answered": "Respondido",
      "A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.": "Não foi possível abrir agora um registro de prática privado neste dispositivo. Nada foi registrado. Tente novamente quando estiver conectado.",
      "This answer could not be marked just now. Your writing is still above — nothing has been recorded. Try again.": "Esta resposta não pôde ser avaliada agora. Sua escrita continua acima; nada foi registrado. Tente novamente.",
      "Check all parts": "Conferir todas as partes",
      "already recorded — this attempt was not counted twice": "já registrado — esta tentativa não foi contada duas vezes",
      "full marks — recorded on this concept as an independent answer": "nota máxima — registrado neste conceito como uma resposta independente",
      "partial credit recorded — every point keeps the mark it earned": "crédito parcial registrado — cada ponto mantém a nota que ganhou",
      "Recorded": "Registrado",
      "This response could not be marked just now. Your answers are still above — nothing has been recorded. Try again.": "Esta resposta não pôde ser avaliada agora. Suas respostas continuam acima; nada foi registrado. Tente novamente.",
      "partial credit recorded — every part keeps the marks it earned": "crédito parcial registrado — cada parte mantém os pontos que ganhou",
      "correct": "correto",
      "not yet": "ainda não",
      "These parts could not be marked just now. Your answers are still above — nothing has been recorded. Try again.": "Estas partes não puderam ser avaliadas agora. Suas respostas continuam acima; nada foi registrado. Tente novamente.",
      "Read-aloud is not available for this language on this device. The text is still readable.": "A leitura em voz alta não está disponível para este idioma neste dispositivo. O texto continua legível.",
      "On this device": "Neste dispositivo",
      "This lesson is saved as opened on this device. Mark it read when you finish.": "Esta lição é salva como aberta neste dispositivo. Marque-a como lida quando terminar.",
      "You marked this lesson as read. That is a reading checkpoint, not a mastery score.": "Você marcou esta lição como lida. É um marco de leitura, não uma nota de domínio.",
      "Mark lesson read": "Marcar lição como lida",
      "Clear reading checkpoint": "Limpar marco de leitura",

    },
    sw: {
      "If your answer matches": "Ikiwa jibu lako linalingana",
      "If it doesn't": "Kama hayalingani",
      "The answer": "Jibu",
      "Compare your working with this. Nothing here is marked or recorded.": "Linganisha kazi yako na hii. Hakuna kinachopimwa au kurekodiwa hapa.",
      "questionOf": "Swali {n} kati ya {total}",
      "That is the last question.": "Hilo ndilo swali la mwisho.",
      "Check": "Angalia",
      "Checking…": "Inaangaliwa…",
      "this retry updated your local check; the first recorded attempt remains the evidence entry": "jaribio hili jipya limesasisha ukaguzi wako wa ndani; jaribio la kwanza lililorekodiwa linaendelea kuwa ushahidi",
      "recorded on this concept as an independent answer": "limerekodiwa kwenye dhana hii kama jibu huru",
      "recorded as a wrong first attempt; evidence, not a failure": "limerekodiwa kama jaribio la kwanza lisilo sahihi; ni ushahidi, si kushindwa",
      "Correct": "Sahihi",
      "Not yet": "Bado",
      "Why this is right: ": "Kwa nini ni sahihi: ",
      "Why this is not yet right: ": "Kwa nini bado si sahihi: ",
      "Try this item again": "Jaribu swali hili tena",
      "Try another marked question →": "Jaribu swali lingine lenye alama →",
      "Review the wrong move ↑": "Pitia hatua isiyo sahihi ↑",
      "Answered": "Imejibiwa",
      "A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.": "Rekodi ya faragha ya mazoezi haikuweza kufunguliwa kwenye kifaa hiki sasa. Hakuna kilichorekodiwa. Jaribu tena ukiwa umeunganishwa.",
      "This answer could not be marked just now. Your writing is still above — nothing has been recorded. Try again.": "Jibu hili halikuweza kupewa alama sasa. Maandishi yako bado yapo juu — hakuna kilichorekodiwa. Jaribu tena.",
      "Check all parts": "Angalia sehemu zote",
      "already recorded — this attempt was not counted twice": "tayari limerekodiwa — jaribio hili halikuhesabiwa mara mbili",
      "full marks — recorded on this concept as an independent answer": "alama kamili — limerekodiwa kwenye dhana hii kama jibu huru",
      "partial credit recorded — every point keeps the mark it earned": "alama za sehemu zimerekodiwa — kila hoja inabaki na alama iliyoipata",
      "Recorded": "Limerekodiwa",
      "This response could not be marked just now. Your answers are still above — nothing has been recorded. Try again.": "Jibu hili halikuweza kupewa alama sasa. Majibu yako bado yapo juu — hakuna kilichorekodiwa. Jaribu tena.",
      "partial credit recorded — every part keeps the marks it earned": "alama za sehemu zimerekodiwa — kila sehemu inabaki na alama iliyoipata",
      "correct": "sahihi",
      "not yet": "bado",
      "These parts could not be marked just now. Your answers are still above — nothing has been recorded. Try again.": "Sehemu hizi hazikuweza kupewa alama sasa. Majibu yako bado yapo juu — hakuna kilichorekodiwa. Jaribu tena.",
      "Read-aloud is not available for this language on this device. The text is still readable.": "Kusoma kwa sauti hakupatikani kwa lugha hii kwenye kifaa hiki. Maandishi bado yanaweza kusomwa.",
      "On this device": "Kwenye kifaa hiki",
      "This lesson is saved as opened on this device. Mark it read when you finish.": "Somo hili limehifadhiwa kama lililofunguliwa kwenye kifaa hiki. Liweke kama lililosomwa ukimaliza.",
      "You marked this lesson as read. That is a reading checkpoint, not a mastery score.": "Umeiweka somo hili kama lililosomwa. Hii ni alama ya kusoma, si alama ya umahiri.",
      "Mark lesson read": "Weka somo kama lililosomwa",
      "Clear reading checkpoint": "Ondoa alama ya kusoma",
    }
  };
  function extraTr(en) {
    var T = lessonEs ? EXTRA_TR.es : lessonFr ? EXTRA_TR.fr : lessonPt ? EXTRA_TR.pt : lessonSw ? EXTRA_TR.sw : null;
    if (!T) return "";
    if (Object.prototype.hasOwnProperty.call(T, en)) return T[en];
    var m = /^Question (\d+) of (\d+)$/.exec(en);
    return m ? T.questionOf.replace("{n}", m[1]).replace("{total}", m[2]) : "";
  }
  function tr(en, ar, hi, bn, ha, am, id, vi) {
    if (lessonEs || lessonFr || lessonPt || lessonSw) return extraTr(en) || en;
    return lessonVi ? (vi || en) : lessonId ? (id || en) : lessonAm ? (am || en) : lessonHa ? ha : lessonBn ? bn : lessonHi ? hi : lessonAr ? ar : en;
  }

  // ── Draft lessons, after first paint ─────────────────────────────────────
  // The English document never contains the Swahili or French lesson. When the
  // learner chooses one (or already chose it), fetch that document only after
  // the current page has painted, then replace the document. The fetch is a
  // whole plain lesson, not a framework payload.
  function loadLessonLanguage(code) {
    if (switchingLesson) return;
    var want = code === "sw" || code === "fr" || code === "pt" || code === "es" || code === "ar" || code === "hi" || code === "bn" || code === "ha" || code === "am" || code === "id" || code === "vi" ? code : "en";
    if (want === lessonLang) return;
    switchingLesson = true;
    // Keep the plain lesson URL when the learner started on /lesson-html/; a
    // /concepts/ URL is rewritten by the proxy to the same plain route.
    var basePath = location.pathname.indexOf("/lesson-html/") === 0 ? "/lesson-html/" : "/concepts/";
    var url = basePath + encodeURIComponent(conceptId) + "?lang=" + want;
    fetch(url, { headers: { "x-openmind-lesson-switch": "1" } })
      .then(function (res) { return res.ok ? res.text() : null; })
      .then(function (html) {
        if (!html) { switchingLesson = false; return; }
        // Keep the URL honest about which lesson is on screen. The new document
        // reads ?lang= on load; without this it would see the old language and
        // switch straight back.
        try { history.replaceState(null, "", url); } catch (e) { /* history blocked */ }
        document.open();
        document.write(html);
        document.close();
      })
      .catch(function () { switchingLesson = false; });
  }
  function scheduleLessonLanguage(code) {
    var want = code === "sw" || code === "fr" || code === "pt" || code === "es" || code === "ar" || code === "hi" || code === "bn" || code === "ha" || code === "am" || code === "id" || code === "vi" ? code : "en";
    if (want === lessonLang) return;
    if (want === "sw" && !hasSwahili) return;
    if (want === "fr" && !hasFrench) return;
    if (want === "pt" && !hasPortuguese) return;
    if (want === "es" && !hasSpanish) return;
    if (want === "ar" && !hasArabic) return;
    if (want === "hi" && !hasHindi) return;
    if (want === "bn" && !hasBengali) return;
    if (want === "ha" && !hasHausa) return;
    if (want === "am" && !hasAmharic) return;
    if (want === "id" && !hasIndonesian) return;
    if (want === "vi" && !hasVietnamese) return;
    // Two frames: the current document has painted before the draft request
    // starts. A learner on a slow connection keeps reading English meanwhile.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        setTimeout(function () { loadLessonLanguage(want); }, 0);
      });
    });
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fromHtml(html) {
    var t = document.createElement("template");
    t.innerHTML = String(html).trim();
    return t.content.firstElementChild;
  }
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  // ── Read aloud ────────────────────────────────────────────────────────────
  function speakText(text, lang) {
    if (!text) return false;
    if (typeof window.speechSynthesis === "undefined" || typeof window.SpeechSynthesisUtterance === "undefined") return false;
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang === "en" || !lang ? "en-GB" : lang === "es" ? "es-ES" : lang === "fr" ? "fr-FR" : lang === "pt" ? "pt-BR" : lang === "sw" ? "sw-KE" : lang === "ar" ? "ar-SA" : lang === "hi" ? "hi-IN" : lang === "bn" ? "bn-BD" : lang === "ha" ? "ha-NG" : lang === "am" ? "am-ET" : lang === "id" ? "id-ID" : lang === "vi" ? "vi-VN" : lang;
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      if (voices && voices.length) {
        var want = u.lang.toLowerCase();
        var base = want.split("-")[0];
        var v = voices.find(function (voice) {
          return String(voice.lang || "").toLowerCase() === want;
        }) || voices.find(function (voice) {
          return String(voice.lang || "").toLowerCase().indexOf(base + "-") === 0 || String(voice.lang || "").toLowerCase() === base;
        });
        // NEVER hand a non-English sentence to an English voice. If no voice
        // speaks this language, say so instead of reading gibberish.
        if (!v && base !== "en") return false;
        if (v) u.voice = v;
      }
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      /* No speech engine: the lesson text stays fully readable. */
      return false;
    }
  }
  function showSpeechFallback(btn) {
    if (!btn || !btn.parentElement) return;
    var host = btn.parentElement;
    var note = host.querySelector('[data-speech-fallback="1"]');
    if (!note) {
      note = document.createElement("span");
      note.className = "small muted";
      note.style.marginInlineStart = "6px";
      note.setAttribute("role", "note");
      note.setAttribute("data-speech-fallback", "1");
      host.appendChild(note);
    }
    note.textContent = tr(
      "Read-aloud is not available for this language on this device. The text is still readable.",
      "القراءة بصوت عالٍ غير متاحة لهذه اللغة على هذا الجهاز. النص يبقى مقروءًا.",
      "इस डिवाइस पर इस भाषा के लिए पढ़कर सुनाना उपलब्ध नहीं है। पाठ पढ़ा जा सकता है।",
      "এই ডিভাইসে এই ভাষার জন্য পড়ে শোনানো নেই। পাঠ পড়া যায়।",
      "Karatu da murya baya samuwa ga wannan harshe a wannan na'ura. Rubutun yana nan.",
      "በዚህ መሣሪያ ላይ ለዚህ ቋንቋ ጮክ አንባቢ የለም። ጽሑፉ ይነበባል።",
      "Pembaca suara untuk bahasa ini tidak tersedia di perangkat ini. Teks tetap dapat dibaca.",
      "Đọc thành tiếng cho ngôn ngữ này không có trên thiết bị. Văn bản vẫn đọc được."
    );
  }

  // ── Attempt comparison (same rules as lib/attempt-feedback.ts) ────────────
  var WORD_NUMBERS = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
    nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
    sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30,
    forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  };
  function foldDigits(value) {
    return String(value || "")
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/[\u0966-\u096F]/g, function (d) { return String(d.charCodeAt(0) - 0x0966); })
      .replace(/[\u09E6-\u09EF]/g, function (d) { return String(d.charCodeAt(0) - 0x09E6); })
      .replace(/\u066B/g, ".")
      .replace(/\u066C/g, ",")
      .replace(/\u066A/g, "%");
  }
  // Mirrors lib/answer.ts#normaliseNotation: superscript runs become caret
  // exponents before NFKC (NFKC would turn 10⁻⁷ into 10−7 and lose the caret),
  // ×, x and X between numbers become *, and spaces around ^, * and an exponent
  // sign are removed. "8.2 × 10^-7" and "8.2 × 10⁻⁷" become the same text;
  // "8.2 × 10^7" keeps exponent 7 and stays a different value.
  var SUPERSCRIPT_DIGITS = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  function normaliseNotation(raw) {
    var s = foldDigits(String(raw || ""));
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, function (run) {
      var out = "^";
      for (var i = 0; i < run.length; i++) {
        var ch = run.charAt(i);
        out += ch === "⁻" ? "-" : ch === "⁺" ? "+" : (SUPERSCRIPT_DIGITS[ch] || ch);
      }
      return out;
    });
    s = s.normalize("NFKC");
    s = s.replace(/[\u2212\u2013\u2014\u2010\u2011\uFE63\uFF0D]/g, "-");
    s = s.replace(/[×✕✖·⋅∙∗]/g, "*");
    s = s.replace(/(\d)\s*[xX]\s*(?=10\b|\d)/g, "$1*");
    s = s.replace(/\s*\*\s*/g, "*");
    s = s.replace(/\^\(\s*([+-]?\d+)\s*\)/g, "^$1");
    s = s.replace(/\s*\^\s*([+-]?)\s*(\d+)/g, function (_, sign, digits) {
      return "^" + (sign === "+" ? "" : sign) + digits.replace(/^0+(?=\d)/, "");
    });
    return s.replace(/[ \t\u00a0\u202f]+/g, " ").trim();
  }
  function normalized(value) {
    return normaliseNotation(value)
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[.!?。！？]+$/g, "")
      .trim();
  }
  function numeric(value) {
    var cleaned = normaliseNotation(value).replace(/(\d),(?=\d{3}\b)/g, "$1");
    if (!cleaned) return null;
    var sci = /^(-?\d+(?:\.\d+)?)\*10\^([+-]?\d+)$/.exec(cleaned);
    if (sci) {
      var exp = Number(sci[1] + "e" + sci[2]);
      return isFinite(exp) ? exp : null;
    }
    return /^-?\d+(?:\.\d+)?$/.test(cleaned) ? Number(cleaned) : null;
  }
  function pureNumber(value) {
    var direct = numeric(value);
    if (direct !== null) return direct;
    var words = String(value || "").toLowerCase().replace(/-/g, " ").trim().split(/\s+/);
    if (words.length === 0 || words.some(function (w) { return !/^[a-z]+$/.test(w); })) return null;
    if (words.length === 1) {
      return Object.prototype.hasOwnProperty.call(WORD_NUMBERS, words[0]) ? WORD_NUMBERS[words[0]] : null;
    }
    if (words.length === 2) {
      var tens = WORD_NUMBERS[words[0]];
      var ones = WORD_NUMBERS[words[1]];
      if (tens !== undefined && tens >= 20 && tens % 10 === 0 && ones !== undefined && ones < 10) return tens + ones;
    }
    return null;
  }
  function compareAttempt(draft, answer) {
    var a = normalized(answer);
    var d = normalized(draft);
    if (!a || !d) return "unknowable";
    if (a === d) return "match";
    var answerNumber = numeric(answer);
    if (answerNumber === null) return "unknowable";
    var draftNumber = pureNumber(draft);
    if (draftNumber === null) return "unknowable";
    var tolerance = Math.max(1e-9, Math.abs(answerNumber) * 1e-9);
    return Math.abs(answerNumber - draftNumber) <= tolerance ? "match" : "mismatch";
  }

  // ── Speech button click (delegated; works for rebuilt studio buttons) ─────
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-speak]") : null;
    if (!btn) return;
    if (btn.closest(".lesson-frame-audio")) {
      var studio = document.getElementById("lesson-studio");
      if (studio && studio._setPlaying) studio._setPlaying(false);
    }
    var spoke = speakText(btn.getAttribute("data-speak") || "", btn.getAttribute("data-speak-lang") || "en");
    if (!spoke) showSpeechFallback(btn);
  });

  // ── Studio ────────────────────────────────────────────────────────────────
  function initStudioAt(host, initialTab, keepSsr) {
    if (!host) return;
    var framesHtml = data.framesHtml || [];
    var framesMeta = data.framesMeta || [];
    var cards = data.cards || [];
    var quickItems = data.quickItems || [];
    var state = {
      tab: initialTab || "walk", frame: 0, playing: false, timer: null,
      cardIndex: 0, flipped: false, known: 0, again: 0,
      quickIndex: 0, checkAttempt: 0,
      answered: {}, taughtFeedback: {},
    };
    var last = Math.max(0, framesHtml.length - 1);

    host.setAttribute("lang", data.language || "en");
    if (keepSsr) {
      // The lesson's ensureMeasure on the plain page already has the walkthrough
      // headless and first frame server-rendered; keep that markup (and the
      // one-tap marked-check link) instead of replacing it with the old tabs.
      var ssrTabs = $(".lesson-studio-tabs", host);
      if (ssrTabs) ssrTabs.remove();
    } else {
      host.innerHTML =
        '<div class="lesson-studio-head"><div>' +
          '<p class="eyebrow" style="margin:0">' + esc(C.title) + "</p>" +
          '<p class="lesson-studio-lead">' + esc(C.lead) + "</p>" +
        "</div>" + (data.headHtml || "") + "</div>";
    }

    function playLabel() {
      var meta = framesMeta[state.frame] || {};
      if (meta.taught && !state.answered[state.frame]) return C.play;
      if (state.playing) return C.pause;
      return state.frame >= last ? C.playAgain : C.play;
    }
    function clearTimer() {
      if (state.timer) {
        clearTimeout(state.timer);
        state.timer = null;
      }
    }
    function applyWalkState() {
      var walk = $(".lesson-walk", host);
      if (!walk) return;
      var meta = framesMeta[state.frame] || {};
      var frameEl = $(".lesson-frame", walk);
      if (frameEl) {
        frameEl.className = "lesson-frame kind-" + (meta.kind || "hook");
        frameEl.setAttribute("aria-live", state.playing ? "off" : "polite");
        var step = $(".lesson-frame-step", frameEl);
        if (step) step.textContent = (state.frame + 1) + " / " + framesHtml.length;
      }
      $$(".lesson-dot", walk).forEach(function (dot, index) {
        dot.className = "lesson-dot" + (index === state.frame ? " on" : "");
      });
      var back = $('[data-walk="back"]', walk);
      var play = $('[data-walk="play"]', walk);
      var next = $('[data-walk="next"]', walk);
      if (back) back.disabled = state.frame === 0;
      if (next) next.disabled = state.frame >= last;
      if (play) play.textContent = playLabel();
    }
    function setFrameContent() {
      var walk = $(".lesson-walk", host);
      if (!walk) return;
      var frameEl = $(".lesson-frame", walk);
      if (!frameEl) return;
      var meta = framesMeta[state.frame] || {};
      frameEl.className = "lesson-frame kind-" + (meta.kind || "hook");
      frameEl.innerHTML = framesHtml[state.frame] || "";
      applyWalkState();
      restoreTaught(frameEl, state.frame);
    }
    function normalizeTaught(value) {
      return normaliseNotation(value)
        .toLowerCase()
        .replace(/\s+/g, " ")
        .replace(/\.$/, "");
    }
    function taughtMatches(input, acceptedJson, answer) {
      var accepted = [];
      try { accepted = JSON.parse(acceptedJson || "[]"); } catch (e) { accepted = []; }
      if (answer) accepted.push(answer);
      var got = normalizeTaught(input);
      return accepted.some(function (item) { return normalizeTaught(item) === got; });
    }
    function taughtFeedbackHtml(correct, why) {
      return "<strong>" + (correct ? (C.taughtYes || "Yes.") : (C.taughtNo || "Not quite.")) + "</strong> " + esc(why || "");
    }
    function addQuickSpeech(frameEl, correct, why) {
      var audio = $(".lesson-frame-audio", frameEl);
      var btn = audio && $(".speak-btn", audio);
      if (!btn) return;
      var spoken = (correct ? ((C.taughtYes || "Yes.") + " ") : ((C.taughtNo || "Not quite.") + " ")) + (why || "");
      btn.setAttribute("data-speak", ((btn.getAttribute("data-speak") || "") + " " + spoken).trim());
    }
    function revealTaught(frameEl, frameIndex, feedback) {
      var reveal = $("[data-taught-reveal]", frameEl);
      if (reveal) reveal.hidden = false;
      var title = $("[data-taught-title]", frameEl);
      if (title) title.textContent = title.getAttribute("data-title-after") || title.textContent;
      var audio = $(".lesson-frame-audio", frameEl);
      if (audio) {
        var after = audio.getAttribute("data-speak-after");
        var btn = $(".speak-btn", audio);
        if (after && btn) btn.setAttribute("data-speak", after);
      }
      state.answered[frameIndex] = true;
      if (feedback) state.taughtFeedback[frameIndex] = feedback;
      if (state.playing) schedule();
      applyWalkState();
    }
    function restoreTaught(frameEl, frameIndex) {
      if (!state.answered[frameIndex]) return;
      var reveal = $("[data-taught-reveal]", frameEl);
      if (reveal) reveal.hidden = false;
      var title = $("[data-taught-title]", frameEl);
      if (title) title.textContent = title.getAttribute("data-title-after") || title.textContent;
      var saved = state.taughtFeedback[frameIndex];
      var chosen = saved && typeof saved === "object" ? saved.selected : null;
      $$("[data-taught-choice]", frameEl).forEach(function (btn, index) {
        btn.disabled = true;
        if (btn.getAttribute("data-correct") === "true") btn.classList.add("correct");
        if (chosen !== null && index === chosen && btn.getAttribute("data-correct") !== "true") btn.classList.add("wrong");
      });
      var check = $("[data-taught-check]", frameEl);
      if (check) check.disabled = true;
      var input = $("[data-taught-input]", frameEl);
      if (input) input.disabled = true;
      var feedback = $("[data-taught-feedback]", frameEl);
      if (feedback && saved) {
        feedback.hidden = false;
        feedback.className = (saved && typeof saved === "object" && saved.cls)
          ? saved.cls
          : "taught-feedback " + (((saved && typeof saved === "object" ? saved.correct : false)) ? "correct" : "wrong");
        feedback.innerHTML = (saved && typeof saved === "object" && saved.html) ? saved.html : String(saved);
      }
      var audio = $(".lesson-frame-audio", frameEl);
      if (audio) {
        var after = audio.getAttribute("data-speak-after");
        var btn = $(".speak-btn", audio);
        if (after && btn) btn.setAttribute("data-speak", after);
      }
    }
    function answerTaughtChoice(btn, frameEl, frameIndex) {
      if (state.answered[frameIndex]) return;
      var group = btn.closest(".taught-choices");
      var correct = btn.getAttribute("data-correct") === "true";
      var why = btn.getAttribute("data-why") || "";
      $$(".taught-choice", group || frameEl).forEach(function (choice) {
        choice.disabled = true;
        if (choice === btn) choice.classList.add(correct ? "correct" : "wrong");
        else if (choice.getAttribute("data-correct") === "true") choice.classList.add("correct");
      });
      var feedbackHtml = taughtFeedbackHtml(correct, why);
      var feedback = $("[data-taught-feedback]", frameEl);
      if (feedback) {
        feedback.hidden = false;
        feedback.className = "taught-feedback " + (correct ? "correct" : "wrong");
        feedback.innerHTML = feedbackHtml;
      }
      revealTaught(frameEl, frameIndex, {
        html: feedbackHtml,
        cls: "taught-feedback " + (correct ? "correct" : "wrong"),
        selected: Array.prototype.indexOf.call(group ? group.children : [], btn),
        correct: correct,
      });
    }
    function answerTaughtTyped(btn, frameEl, frameIndex) {
      if (state.answered[frameIndex]) return;
      var input = $("[data-taught-input]", frameEl);
      if (!input || !input.value.trim()) return;
      var correct = taughtMatches(input.value, input.getAttribute("data-accepted"), input.getAttribute("data-answer"));
      var why = input.getAttribute("data-why") || "";
      if (!correct) {
        var answer = input.getAttribute("data-answer");
        if (answer) why = (C.taughtAnswerPrefix || "The answer is ") + answer + ". " + why;
      }
      input.disabled = true;
      btn.disabled = true;
      var feedbackHtml = taughtFeedbackHtml(correct, why);
      var feedback = $("[data-taught-feedback]", frameEl);
      if (feedback) {
        feedback.hidden = false;
        feedback.className = "taught-feedback " + (correct ? "correct" : "wrong");
        feedback.innerHTML = feedbackHtml;
      }
      revealTaught(frameEl, frameIndex, {
        html: feedbackHtml,
        cls: "taught-feedback " + (correct ? "correct" : "wrong"),
        selected: null,
        correct: correct,
      });
    }
    function answerQuickChoice(btn, frameEl) {
      var group = btn.closest(".taught-choices");
      var correct = btn.getAttribute("data-correct") === "true";
      var why = btn.getAttribute("data-why") || "";
      $$(".taught-choice", group || frameEl).forEach(function (choice) {
        choice.disabled = true;
        if (choice === btn) choice.classList.add(correct ? "correct" : "wrong");
        else if (choice.getAttribute("data-correct") === "true") choice.classList.add("correct");
      });
      var feedback = $("[data-taught-quick-feedback]", frameEl);
      if (feedback) {
        feedback.hidden = false;
        feedback.className = "taught-feedback " + (correct ? "correct" : "wrong");
        feedback.innerHTML = taughtFeedbackHtml(correct, why);
      }
      addQuickSpeech(frameEl, correct, why);
    }
    function answerQuickTyped(btn, frameEl) {
      var input = $("[data-taught-quick-input]", frameEl);
      if (!input || !input.value.trim()) return;
      var correct = taughtMatches(input.value, input.getAttribute("data-accepted"), input.getAttribute("data-answer"));
      var why = input.getAttribute("data-why") || "";
      if (!correct) {
        var answer = input.getAttribute("data-answer");
        if (answer) why = (C.taughtAnswerPrefix || "The answer is ") + answer + ". " + why;
      }
      input.disabled = true;
      btn.disabled = true;
      var feedback = $("[data-taught-quick-feedback]", frameEl);
      if (feedback) {
        feedback.hidden = false;
        feedback.className = "taught-feedback " + (correct ? "correct" : "wrong");
        feedback.innerHTML = taughtFeedbackHtml(correct, why);
      }
      addQuickSpeech(frameEl, correct, why);
    }
    function schedule() {
      clearTimer();
      if (!state.playing || state.tab !== "walk") return;
      if (framesHtml.length < 2 || state.frame >= last) {
        state.playing = false;
        applyWalkState();
        return;
      }
      var meta = framesMeta[state.frame] || {};
      if (meta.taught && !state.answered[state.frame]) return;
      var delay = meta.delay || 7000;
      state.timer = setTimeout(function () {
        state.timer = null;
        if (!state.playing || state.tab !== "walk") return;
        if (state.frame >= last) {
          state.playing = false;
          applyWalkState();
          return;
        }
        state.frame += 1;
        setFrameContent();
        schedule();
      }, delay);
    }
    function setPlaying(next) {
      state.playing = !!next;
      if (state.playing && (state.tab !== "walk" || framesHtml.length < 2 || state.frame >= last)) {
        state.playing = false;
      }
      clearTimer();
      applyWalkState();
      schedule();
    }
    host._setPlaying = setPlaying;

    function walkHtml() {
      var meta = framesMeta[state.frame] || {};
      var dots = framesHtml.map(function (_, index) {
        return '<span class="lesson-dot' + (index === state.frame ? " on" : "") + '"></span>';
      }).join("");
      return (
        '<div class="lesson-walk" role="region" aria-label="' + esc(C.walkRegion) + '">' +
          '<div class="lesson-frame kind-' + esc(meta.kind || "hook") + '" aria-live="' + (state.playing ? "off" : "polite") + '">' +
            (framesHtml[state.frame] || "") +
          "</div>" +
          '<div class="lesson-frame-dots" aria-hidden="true">' + dots + "</div>" +
          '<div class="lesson-frame-controls">' +
            '<button type="button" class="btn ghost small" data-walk="back"' + (state.frame === 0 ? " disabled" : "") + ">" + esc(C.back) + "</button>" +
            '<button type="button" class="btn small" data-walk="play">' + esc(playLabel()) + "</button>" +
            '<button type="button" class="btn ghost small" data-walk="next"' + (state.frame >= last ? " disabled" : "") + ">" + esc(C.next) + "</button>" +
          "</div>" +
          '<p class="lesson-studio-note">' + esc(C.walkNote) + "</p>" +
        "</div>"
      );
    }
    function cardsHtml() {
      if (!cards.length) return '<div class="lesson-cards" role="region" aria-label="' + esc(C.cardsRegion) + '"></div>';
      var card = cards[Math.min(state.cardIndex, cards.length - 1)];
      var note = lessonVi
        ? (state.known + state.again) + " đã trả lời · " + state.known + " đã nhớ · " + state.again + " cần xem lại. Không có gì được ghi lại."
        : lessonId
        ? (state.known + state.again) + " dijawab · " + state.known + " diingat · " + state.again + " untuk diulang. Tidak ada yang dicatat."
        : lessonAm
        ? (state.known + state.again) + " ተመልሷል · " + state.known + " ታውቋል · " + state.again + " እንደገና ይታያል። ምንም አይመዘገብም።"
        : lessonHa
        ? (state.known + state.again) + " an amsa · " + state.known + " an tuna · " + state.again + " don sake dubawa. Ba a rubuta komai ba."
        : lessonBn
        ? (state.known + state.again) + "টির উত্তর দেওয়া হয়েছে · " + state.known + "টি মনে আছে · " + state.again + "টি আরেকবার দেখা দরকার। কিছুই নথিভুক্ত হয় না।"
        : lessonHi
        ? (state.known + state.again) + " का उत्तर दिया गया · " + state.known + " याद · " + state.again + " दोहराने के लिए। कुछ भी दर्ज नहीं होता।"
        : lessonAr
        ? (state.known + state.again) + " إجابة · " + state.known + " متذكَّرة · " + state.again + " للمراجعة. لا يُسجَّل شيء."
        : lessonEs
        ? (state.known + state.again) + " respondidas · " + state.known + " recordadas · " + state.again + " para repasar. Nada se registra."
        : lessonFr
        ? (state.known + state.again) + " répondues · " + state.known + " retenues · " + state.again + " à revoir. Rien n'est enregistré."
        : lessonPt
        ? (state.known + state.again) + " respondidas · " + state.known + " lembradas · " + state.again + " para rever. Nada é registrado."
        : lessonSw
        ? (state.known + state.again) + " zimejibiwa · " + state.known + " zimekumbukwa · " + state.again + " za kurudia. Hakuna kinachorekodiwa."
        : (state.known + state.again) + " answered · " + state.known + " remembered · " + state.again + " to revisit. Nothing is recorded.";
      var cardLang = lessonLang || "en";
      return (
        '<div class="lesson-cards" role="region" aria-label="' + esc(C.cardsRegion) + '">' +
          '<p class="lesson-studio-note" style="margin-top:0">' + esc(note) + "</p>" +
          '<button type="button" class="lesson-flashcard' + (state.flipped ? " flipped" : "") + '" aria-expanded="' + (state.flipped ? "true" : "false") + '" aria-label="' + esc(state.flipped ? card.hideLabel : card.showLabel) + '" data-card-toggle="1">' +
            '<span class="lesson-flashcard-kind">' + esc(card.kindLabel) + "</span>" +
            '<span class="lesson-flashcard-front" lang="' + cardLang + '">' + card.frontHtml + "</span>" +
            (state.flipped
              ? '<span class="lesson-flashcard-back" lang="' + cardLang + '"><span class="lesson-flashcard-label">' + esc(C.answer) + "</span>" + card.backHtml + "</span>"
              : '<span class="lesson-flashcard-prompt">' + esc(C.tapReveal) + "</span>") +
          "</button>" +
          (card.hint ? '<details class="authored-hint" style="margin-top:8px"><summary class="reading small disclosure-row">' + esc(C.hintTitle) + '</summary><p class="reading small" style="margin:6px 0 0">' + esc(card.hint) + "</p></details>" : "") +
          '<div class="lesson-card-controls">' +
            '<button type="button" class="btn ghost small" data-card-move="-1">' + esc(C.previous) + "</button>" +
            '<button type="button" class="btn ghost small" data-card-move="1">' + esc(C.nextCard) + "</button>" +
          "</div>" +
          (state.flipped
            ? '<div class="lesson-card-controls">' +
                '<button type="button" class="btn secondary small" data-card-mark="again">' + esc(C.again) + "</button>" +
                '<button type="button" class="btn small" data-card-mark="known">' + esc(C.gotIt) + "</button>" +
              "</div>"
            : "") +
          '<p class="lesson-studio-note">' + esc(C.cardsNote) + "</p>" +
        "</div>"
      );
    }
    function quickMeta(q, id) {
      return {
        answer: q.answer,
        hint: q.hint || "",
        incorrect: q.incorrect || "",
        incorrectLabel: C.incorrectLabel,
        answerLabel: C.answerLabel,
        yourAnswerLabel: C.yourAnswerLabel,
        compareLabel: C.compareLabel,
        hintLabel: C.hintTitle,
        checkLabel: C.checkLabel,
        ifRightLabel: tr("If your answer matches", "إذا طابقت إجابتك", "अगर आपका उत्तर मेल खाता है", "আপনার উত্তর মিলে গেলে", "Idan amsarka ta dace", "መልስዎ ከተመሳሰለ", "Jika jawaban Anda cocok", "Nếu câu trả lời của bạn khớp"),
        ifNotLabel: tr("If it doesn't", "إذا لم تطابق", "अगर मेल नहीं खाता", "না মিললে", "Idan ba ta dace ba", "ካልተመሳሰለ", "Jika tidak cocok", "Nếu không khớp"),
      };
    }
    function attemptFirstQuickHtml(q, id) {
      var meta = quickMeta(q, id);
      return (
        '<div class="attempt-first" data-attempt-first="' + esc(id) + '" data-attempt-meta="' + esc(encodeURIComponent(JSON.stringify(meta))) + '" data-attempted="false">' +
          '<p class="reading" style="margin:0;white-space:pre-wrap">' + esc(q.prompt) + "</p>" +
          (q.hint ? '<details class="authored-hint" style="margin-top:8px"><summary class="reading small disclosure-row">' + esc(C.hintTitle) + '</summary><p class="reading lesson-text small" style="margin-top:6px">' + esc(q.hint) + "</p></details>" : "") +
          '<label class="reading small" for="' + esc(id) + '-input" style="display:block;margin-top:10px">' + esc(C.yourAnswerLabel) + "</label>" +
          '<div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap">' +
            '<input id="' + esc(id) + '-input" class="input" value="" style="max-width:320px"/>' +
            '<button type="button" class="btn small" data-attempt-check="1" disabled>' + esc(C.checkLabel) + "</button>" +
          "</div>" +
        "</div>"
      );
    }
    function quickHtml() {
      var q = quickItems[Math.min(state.quickIndex, quickItems.length - 1)];
      if (!q) {
        return '<div class="lesson-quickcheck" role="region" aria-label="' + esc(C.checkRegion) + '"><p class="small muted">' + esc(C.noCheck) + "</p></div>";
      }
      var id = "studio-" + q.id + "-" + (data.language || "en") + "-" + state.checkAttempt;
      return (
        '<div class="lesson-quickcheck" role="region" aria-label="' + esc(C.checkRegion) + '">' +
          '<p class="lesson-studio-note" style="margin-top:0">' + esc(C.checkLead) + "</p>" +
          attemptFirstQuickHtml(q, id) +
          '<button type="button" class="btn ghost small" style="margin-top:10px" data-quick-next="1">' + esc(quickItems.length > 1 ? C.anotherQuestion : C.tryAgain) + "</button>" +
          '<p class="lesson-studio-note">' + esc(C.checkNote) + "</p>" +
        "</div>"
      );
    }
    function renderStage(focusSelector) {
      var old = $(".lesson-walk, .lesson-cards, .lesson-quickcheck", host);
      if (old) old.remove();
      var html = state.tab === "walk" ? walkHtml() : state.tab === "cards" ? cardsHtml() : quickHtml();
      var node = fromHtml(html);
      if (!node) return;
      host.appendChild(node);
      if (state.tab === "walk") {
        applyWalkState();
        var frameEl = $(".lesson-frame", host);
        if (frameEl) restoreTaught(frameEl, state.frame);
      }
      if (focusSelector) {
        var target = $(focusSelector, host);
        if (target && target.focus) target.focus();
      }
    }
    function chooseTab(tab) {
      state.tab = tab;
      if (tab !== "walk") {
        state.playing = false;
        clearTimer();
      }
      $$("[data-tab]", host).forEach(function (chip) {
        var on = chip.getAttribute("data-tab") === tab;
        chip.className = "chip" + (on ? " on" : "");
        chip.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderStage();
    }
    function moveCard(delta) {
      state.flipped = false;
      if (!cards.length) {
        state.cardIndex = 0;
      } else {
        var next = state.cardIndex + delta;
        if (next < 0) next = cards.length - 1;
        if (next >= cards.length) next = 0;
        state.cardIndex = next;
      }
    }

    host.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || !target.closest) return;
      var tabBtn = target.closest("[data-tab]");
      if (tabBtn) {
        chooseTab(tabBtn.getAttribute("data-tab"));
        return;
      }
      var frameEl = target.closest(".lesson-frame");
      if (frameEl) {
        var taughtChoice = target.closest("[data-taught-choice]");
        if (taughtChoice) { answerTaughtChoice(taughtChoice, frameEl, state.frame); return; }
        var taughtCheck = target.closest("[data-taught-check]");
        if (taughtCheck) { answerTaughtTyped(taughtCheck, frameEl, state.frame); return; }
        var quickChoice = target.closest("[data-taught-quick-choice]");
        if (quickChoice) { answerQuickChoice(quickChoice, frameEl); return; }
        var quickCheck = target.closest("[data-taught-quick-check]");
        if (quickCheck) { answerQuickTyped(quickCheck, frameEl); return; }
      }
      var walkBtn = target.closest("[data-walk]");
      if (walkBtn) {
        var action = walkBtn.getAttribute("data-walk");
        if (action === "back") {
          if (state.frame > 0) {
            state.playing = false;
            clearTimer();
            state.frame -= 1;
            setFrameContent();
            applyWalkState();
          }
        } else if (action === "next") {
          if (state.frame < last) {
            state.playing = false;
            clearTimer();
            state.frame += 1;
            setFrameContent();
            applyWalkState();
          }
        } else if (action === "play") {
          if (state.frame >= last && !state.playing) {
            state.frame = 0;
            setFrameContent();
          }
          setPlaying(!state.playing);
        }
        return;
      }
      if (target.closest("[data-card-toggle]")) {
        state.flipped = !state.flipped;
        renderStage("[data-card-toggle]");
        return;
      }
      var moveBtn = target.closest("[data-card-move]");
      if (moveBtn) {
        moveCard(Number(moveBtn.getAttribute("data-card-move")) || 0);
        renderStage("[data-card-toggle]");
        return;
      }
      var markBtn = target.closest("[data-card-mark]");
      if (markBtn) {
        if (markBtn.getAttribute("data-card-mark") === "known") state.known += 1;
        else state.again += 1;
        moveCard(1);
        renderStage("[data-card-toggle]");
        return;
      }
      if (target.closest("[data-quick-next]")) {
        if (quickItems.length) state.quickIndex = (state.quickIndex + 1) % quickItems.length;
        state.checkAttempt += 1;
        renderStage("[data-quick-next]");
        return;
      }
    });

    host.addEventListener("input", function (e) {
      var target = e.target;
      if (!target || !target.closest) return;
      if (target.matches("[data-taught-input]")) {
        var check = $("[data-taught-check]", target.closest(".lesson-frame") || host);
        if (check) check.disabled = !target.value.trim();
      }
      if (target.matches("[data-taught-quick-input]")) {
        var quickCheck = $("[data-taught-quick-check]", target.closest(".lesson-frame") || host);
        if (quickCheck) quickCheck.disabled = !target.value.trim();
      }
    });
    host.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var target = e.target;
      if (!target || !target.closest) return;
      var frameEl = target.closest(".lesson-frame");
      if (!frameEl) return;
      if (target.matches("[data-taught-input]")) {
        e.preventDefault();
        var check = $("[data-taught-check]", frameEl);
        if (check && !check.disabled) answerTaughtTyped(check, frameEl, state.frame);
      }
      if (target.matches("[data-taught-quick-input]")) {
        e.preventDefault();
        var quickCheck = $("[data-taught-quick-check]", frameEl);
        if (quickCheck && !quickCheck.disabled) answerQuickTyped(quickCheck, frameEl);
      }
    });

    if (keepSsr) {
      applyWalkState();
      var ssrFrame = $(".lesson-frame", host);
      if (ssrFrame) restoreTaught(ssrFrame, 0);
    } else {
      renderStage();
    }
  }

  function initStudio() {
    initStudioAt(document.getElementById("lesson-studio"), "walk", true);
    initStudioAt(document.getElementById("lesson-study-cards"), "cards", false);
    initStudioAt(document.getElementById("lesson-study-check"), "check", false);
  }

  // ── Attempt-first (prior knowledge, guided practice, studio quick check) ──
  function attemptMeta(el) {
    var encoded = el.getAttribute("data-attempt-meta");
    if (encoded) {
      try {
        return JSON.parse(decodeURIComponent(encoded));
      } catch (e) { /* fall through */ }
    }
    var id = el.getAttribute("data-attempt-first") || "";
    var found = (data.attempts && data.attempts[id]) || { answer: "" };
    var es = lessonLang === "es";
    var fr = lessonLang === "fr";
    var pt = lessonLang === "pt";
    var ar = lessonLang === "ar";
    var hi = lessonLang === "hi";
    var bn = lessonLang === "bn";
    var ha = lessonLang === "ha";
    var am = lessonLang === "am";
    var id = lessonLang === "id";
    var vi = lessonLang === "vi";
    return {
      answer: found.answer || "",
      correct: found.correct,
      incorrect: found.incorrect,
      incorrectLabel: found.incorrectLabel,
      answerLabel: es ? "La respuesta" : pt ? "A resposta" : fr ? "La réponse" : ar ? "الإجابة" : hi ? "उत्तर" : bn ? "উত্তর" : id ? "Jawabannya" : vi ? "Đáp án" : am ? "መልሱ" : ha ? "Amsar" : "The answer",
      yourAnswerLabel: es ? "Tu respuesta" : pt ? "Sua resposta" : fr ? "Ta réponse" : ar ? "إجابتك" : hi ? "आपका उत्तर" : bn ? "আপনার উত্তর" : id ? "Jawaban Anda" : vi ? "Câu trả lời của bạn" : am ? "መልስዎ" : ha ? "Amsarka" : "Your answer",
      checkLabel: es ? "Comprobar mi respuesta" : pt ? "Conferir minha resposta" : fr ? "Vérifier ma réponse" : ar ? "تحقق من إجابتي" : hi ? "मेरा उत्तर जाँचिए" : bn ? "আমার উত্তর যাচাই করুন" : id ? "Periksa jawaban saya" : vi ? "Kiểm tra câu trả lời của tôi" : am ? "መልሴን ያረጋግጡ" : ha ? "Duba amsarka" : "Check my answer",
      compareLabel: es ? "Compara tu razonamiento con esto. Aquí no se califica ni se registra nada." : pt ? "Compare seu trabalho com isto. Nada aqui é avaliado nem registrado." : fr ? "Compare ton travail avec ceci. Rien n'est noté ni enregistré." : ar ? "قارن حلك بهذا. لا شيء هنا يُصحَّح أو يُسجَّل." : hi ? "अपना काम इससे मिलाइए। यहाँ कुछ भी अंकित या दर्ज नहीं होता।" : bn ? "নিজের কাজের সঙ্গে এটি মিলিয়ে দেখুন। এখানে কিছুই নম্বর দেওয়া বা নথিভুক্ত হয় না।" : id ? "Bandingkan pekerjaan Anda dengan ini. Tidak ada yang dinilai atau dicatat di sini." : vi ? "So sánh bài làm của bạn với nội dung này. Không có gì được chấm hay ghi lại ở đây." : am ? "ሥራዎን ከዚህ ጋር ያወዳድሩ። እዚህ ምንም አይመዘንም አይመዘገብም።" : ha ? "Kwatanta aikinka da wannan. Babu abin da ake ba wa maki ko rubutawa a nan." : "Compare your working with this. Nothing here is marked or recorded.",
      ifRightLabel: es ? "Si tu respuesta coincide" : pt ? "Se sua resposta corresponder" : fr ? "Si ta réponse correspond" : ar ? "إذا طابقت إجابتك" : hi ? "अगर आपका उत्तर मेल खाता है" : bn ? "আপনার উত্তর মিলে গেলে" : id ? "Jika jawaban Anda cocok" : vi ? "Nếu câu trả lời của bạn khớp" : am ? "መልስዎ ከተመሳሰለ" : ha ? "Idan amsarka ta dace" : "If your answer matches",
      ifNotLabel: es ? "Si no coincide" : pt ? "Se ela não corresponder" : fr ? "Si elle ne correspond pas" : ar ? "إذا لم تطابق" : hi ? "अगर मेल नहीं खाता" : bn ? "না মিললে" : id ? "Jika tidak cocok" : vi ? "Nếu không khớp" : am ? "ካልተመሳሰለ" : ha ? "Idan ba ta dace ba" : "If it doesn't",
      hintLabel: es ? "Una pista, no la respuesta" : pt ? "Uma dica, não a resposta" : fr ? "Un indice, pas la réponse" : ar ? "تلميح، ليس الإجابة" : hi ? "संकेत, उत्तर नहीं" : bn ? "সংকেত, উত্তর নয়" : id ? "Petunjuk, bukan jawaban" : vi ? "Gợi ý, không phải đáp án" : am ? "ጥቆማ፣ መልስ አይደለም" : ha ? "Alamu, ba amsa ba" : "A hint, not the answer",
    };
  }
  function updateAttemptButton(el) {
    var input = $("input", el);
    var btn = $("[data-attempt-check]", el);
    if (!input || !btn) return;
    btn.disabled = el.getAttribute("data-attempted") === "true" || input.value.trim() === "";
  }
  function checkAttemptFirst(el) {
    if (el.getAttribute("data-attempted") === "true") return;
    var input = $("input", el);
    if (!input || input.value.trim() === "") return;
    var meta = attemptMeta(el);
    var comparison = compareAttempt(input.value, meta.answer);
    el.setAttribute("data-attempted", "true");
    input.disabled = true;
    var btn = $("[data-attempt-check]", el);
    if (btn) btn.disabled = true;
    var hint = $(".authored-hint", el);
    if (hint) hint.remove();
    var html =
      "<strong>" + esc(meta.answerLabel || tr("The answer", "الإجابة", "उत्तर", "উত্তর", "Amsar", "መልሱ", "Jawabannya", "Đáp án")) + "</strong> " +
      '<span class="reading" data-attempt-answer="1" style="white-space:pre-wrap">' + esc(meta.answer) + "</span>";
    if (comparison === "unknowable") {
      if (meta.correct) {
        html += '<p class="reading small muted" style="margin:6px 0 0"><strong>' + esc(meta.ifRightLabel || tr("If your answer matches", "إذا طابقت إجابتك", "अगर आपका उत्तर मेल खाता है", "আপনার উত্তর মিলে গেলে", "Idan amsarka ta dace", "መልስዎ ከተመሳሰለ", "Jika jawaban Anda cocok", "Nếu câu trả lời của bạn khớp")) + ": </strong>" + esc(meta.correct) + "</p>";
      }
      if (meta.incorrect) {
        html += '<p class="reading small muted" style="margin:4px 0 0"><strong>' + esc(meta.incorrectLabel || meta.ifNotLabel || tr("If it doesn't", "إذا لم تطابق", "अगर मेल नहीं खाता", "না মিললে", "Idan ba ta dace ba", "ካልተመሳሰለ", "Jika tidak cocok", "Nếu không khớp")) + ": </strong>" + esc(meta.incorrect) + "</p>";
      }
    } else if (comparison === "match" && meta.correct) {
      html += '<p class="reading small muted" style="margin:6px 0 0">' + esc(meta.correct) + "</p>";
    } else if (comparison === "mismatch" && meta.incorrect) {
      html += '<p class="reading small muted" style="margin:4px 0 0">' + (meta.incorrectLabel ? "<strong>" + esc(meta.incorrectLabel) + ": </strong>" : "") + esc(meta.incorrect) + "</p>";
    }
    html += '<p class="reading small muted" style="margin:8px 0 0">' + esc(meta.compareLabel || tr("Compare your working with this. Nothing here is marked or recorded.", "قارن حلك بهذا. لا شيء هنا يُصحَّح أو يُسجَّل.", "अपना काम इससे मिलाइए। यहाँ कुछ भी अंकित या दर्ज नहीं होता।", "নিজের কাজের সঙ্গে এটি মিলিয়ে দেখুন। এখানে কিছুই নম্বর দেওয়া বা নথিভুক্ত হয় না।", "Kwatanta aikinka da wannan. Babu abin da ake ba wa maki ko rubutawa a nan.", "ሥራዎን ከዚህ ጋር ያወዳድሩ። እዚህ ምንም አይመዘንም አይመዘገብም።", "Bandingkan pekerjaan Anda dengan ini. Tidak ada yang dinilai atau dicatat di sini.", "So sánh bài làm của bạn với nội dung này. Không có gì được chấm hay ghi lại ở đây.")) + "</p>";
    var note = document.createElement("div");
    note.className = "note";
    note.style.marginTop = "10px";
    note.setAttribute("role", "status");
    note.setAttribute("data-attempt-feedback", comparison);
    note.innerHTML = html;
    el.appendChild(note);
  }
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest(".attempt-first");
    if (el) updateAttemptButton(el);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest(".attempt-first");
    if (!el) return;
    e.preventDefault();
    checkAttemptFirst(el);
  });
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var btn = t.closest("[data-attempt-check]");
    if (!btn) return;
    var el = btn.closest(".attempt-first");
    if (el) checkAttemptFirst(el);
  });

  // ── Marked assessment ─────────────────────────────────────────────────────
  function ensureSecret() {
    try {
      var existing = localStorage.getItem("openmind:profileSecret");
      if (existing) return existing;
      var minted = null;
      if (window.crypto && typeof window.crypto.randomUUID === "function") {
        minted = window.crypto.randomUUID().replace(/-/g, "");
      }
      if (!minted) {
        minted = "";
        for (var i = 0; i < 32; i += 1) minted += Math.floor(Math.random() * 16).toString(16);
      }
      localStorage.setItem("openmind:profileSecret", minted);
      return minted;
    } catch (e) {
      return "00000000000000000000000000000000";
    }
  }
  function newSubmissionId() {
    var rnd = null;
    if (window.crypto && typeof window.crypto.randomUUID === "function") rnd = window.crypto.randomUUID().replace(/-/g, "");
    if (!rnd) rnd = Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    return "sub_" + rnd.replace(/[^A-Za-z0-9_-]/g, "");
  }
  async function createAnonProfile() {
    try {
      var secret = ensureSecret();
      var res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle: "anon", country: "XX", language: "en", secret: secret }),
      });
      if (!res.ok) return null;
      var json = await res.json().catch(function () { return null; });
      var id = json && json.profile && json.profile.id;
      if (!id) return null;
      localStorage.setItem("openmind:profileId", id);
      if (json.secret) localStorage.setItem("openmind:profileSecret", json.secret);
      return id;
    } catch (e) {
      return null;
    }
  }
  async function sendLessonCheck(payload) {
    var existing = null;
    try { existing = localStorage.getItem("openmind:profileId"); } catch (e) { /* storage blocked */ }
    var id = existing || (await createAnonProfile());
    if (!id) throw new Error("no_profile");
    for (var tries = 0; tries < 2; tries += 1) {
      var secret = ensureSecret();
      var body = Object.assign({}, payload, { id: id, secret: secret, language: lessonLang });
      var res;
      try {
        res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      } catch (e) {
        throw new Error("unreachable");
      }
      if ((res.status === 401 || res.status === 404) && tries === 0) {
        // The stored learner is gone on this deployment: mint a fresh anonymous
        // profile once, as the React page's ensureAnonProfile does.
        try {
          localStorage.removeItem("openmind:profileId");
          localStorage.removeItem("openmind:profileSecret");
        } catch (e) { /* storage blocked */ }
        id = await createAnonProfile();
        if (!id) throw new Error("no_profile");
        continue;
      }
      if (!res.ok) throw new Error("http_" + res.status);
      var json = await res.json().catch(function () { return null; });
      if (!json || typeof json.correct !== "boolean") throw new Error("bad_json");
      return { verdict: json, learnerId: id };
    }
    throw new Error("retry_failed");
  }
  function attemptKey(learnerId, itemId) {
    var suffix = lessonLang && lessonLang !== "en" ? ":" + lessonLang : "";
    return "openmind:lesson-attempt:" + learnerId + ":" + conceptId + ":" + itemId + suffix;
  }
  function readStoredAttempt(learnerId, itemId) {
    if (!learnerId) return null;
    try {
      var raw = localStorage.getItem(attemptKey(learnerId, itemId));
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.verdict || typeof parsed.verdict.correct !== "boolean") return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }
  function clearStoredAttempt(learnerId, itemId) {
    if (!learnerId) return;
    try { localStorage.removeItem(attemptKey(learnerId, itemId)); } catch (e) { /* blocked */ }
  }
  function writeStoredAttempt(learnerId, itemId, value) {
    try { localStorage.setItem(attemptKey(learnerId, itemId), JSON.stringify(value)); } catch (e) { /* quota */ }
  }
  function recordPublicAssessment(itemId, awarded, marks) {
    try {
      var key = "openmind:public-progress:v1";
      var now = Date.now();
      var rec = null;
      try { rec = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { rec = null; }
      if (!rec || rec.version !== 1 || !rec.lessons || typeof rec.lessons !== "object") {
        rec = { version: 1, updatedAt: now, lessons: {}, lastConceptId: null };
      }
      var previous = rec.lessons[conceptId] || { visitedAt: now, completedAt: null };
      var items = Object.assign({}, (previous.assessment && previous.assessment.items) || {});
      items[itemId] = { awarded: Math.max(0, Math.min(marks, awarded)), marks: marks, at: now };
      rec.lessons[conceptId] = {
        visitedAt: previous.visitedAt == null ? now : previous.visitedAt,
        completedAt: previous.completedAt == null ? null : previous.completedAt,
        assessment: { items: items, updatedAt: now },
      };
      rec.lastConceptId = conceptId;
      rec.updatedAt = now;
      localStorage.setItem(key, JSON.stringify(rec));
      window.dispatchEvent(new Event("openmind:public-progress"));
    } catch (e) { /* storage blocked */ }
  }
  function markingList(verdict) {
    return (verdict.marking || []).map(function (line) {
      return "<li>" + esc(line) + "</li>";
    }).join("");
  }
  function feedbackHtml(verdict) {
    if (!verdict || !verdict.feedback) return "";
    var label = verdict.correct
      ? tr("Why this is right: ", "لماذا هذا صحيح: ", "यह सही क्यों है: ", "এটি কেন সঠিক: ", "Dalilin da yasa wannan daidai yake: ", "ለምን ትክክል ነው: ", "Mengapa ini benar: ", "Vì sao đúng: ")
      : tr("Why this is not yet right: ", "لماذا ليس صحيحًا بعد: ", "यह अभी सही क्यों नहीं है: ", "এটি এখনও সঠিক নয় কেন: ", "Dalilin da yasa wannan bai dace ba tukuna: ", "ለምን እስካሁን ትክክል አይደለም: ", "Mengapa ini belum benar: ", "Vì sao chưa đúng: ");
    return '<p class="reading lesson-text small" style="margin-top:8px" data-lesson-feedback="1"><strong>' + esc(label) + '</strong>' + esc(verdict.correct ? verdict.feedback.correct : verdict.feedback.incorrect) + '</p>';
  }
  function errorLine(text) {
    var p = document.createElement("p");
    p.className = "reading small";
    p.style.marginTop = "6px";
    p.setAttribute("data-assessment-error", "1");
    p.textContent = text;
    return p;
  }
  function initAssessment() {
    var steps = $$("[data-assessment-step]");
    if (!steps.length) return;
    var progressEl = $(".assessment-progress");
    var nav = $(".assessment-step-nav");
    var navBack = nav ? $$("button", nav)[0] : null;
    var navNext = nav ? $$("button", nav)[1] : null;
    var navNote = nav ? $("p", nav) : null;
    // THE CHECK REMEMBERS ITS PLACE, TYPED ANSWERS AND MARKS ON THIS DEVICE.
    // A reload used to drop the child back at question 1 with an empty box.
    var aRoot = steps[0].closest("section") || document;
    var uiKey = "openmind:assessment-ui:v1:" + conceptId + ":" + lessonLang;
    var savedUi = {};
    try { savedUi = JSON.parse(localStorage.getItem(uiKey) || "{}") || {}; } catch (e) { savedUi = {}; }
    var drafts = savedUi.drafts && typeof savedUi.drafts === "object" ? savedUi.drafts : {};
    var results = savedUi.results && typeof savedUi.results === "object" ? savedUi.results : {};
    var summary = data.assessmentSummary || null;
    var resultEl = $("[data-assessment-result]", aRoot);
    var resultTextEl = resultEl ? $("[data-assessment-result-text]", resultEl) : null;
    var nextEl = resultEl ? $("[data-assessment-next]", resultEl) : null;
    var currentStep = 0;
    var booting = true;
    function saveUi() {
      try { localStorage.setItem(uiKey, JSON.stringify({ step: currentStep, drafts: drafts, results: results })); } catch (e) { /* blocked */ }
    }
    function recordResult(itemId, awarded, marks) {
      if (!itemId || !isFinite(awarded) || !isFinite(marks) || marks <= 0) return;
      results[itemId] = { awarded: Number(awarded), marks: Number(marks) };
      saveUi();
      updateSummary();
    }
    function clearResult(itemId) {
      if (itemId && Object.prototype.hasOwnProperty.call(results, itemId)) {
        delete results[itemId];
        saveUi();
        updateSummary();
      }
    }
    function updateSummary() {
      if (!resultEl || !summary) return;
      var assessed = (data.assessment || []).filter(function (m) { return m && m.gradable; });
      var totalMarks = 0;
      var awarded = 0;
      var done = assessed.length > 0;
      assessed.forEach(function (m) {
        var entry = results[m.id];
        var marks = entry && typeof entry.marks === "number" && entry.marks > 0 ? entry.marks : Number(m.marks || 0);
        totalMarks += marks;
        if (entry && typeof entry.marks === "number" && entry.marks > 0) {
          awarded += Math.max(0, Math.min(marks, Number(entry.awarded) || 0));
        } else {
          done = false;
        }
      });
      if (!done || totalMarks <= 0) {
        resultEl.hidden = true;
        if (nextEl) nextEl.hidden = true;
        return;
      }
      var percent = Number(summary.passPercent || 70);
      var passed = awarded / totalMarks >= percent / 100;
      var template = String(passed ? summary.passTemplate : summary.failTemplate || "");
      var text = template
        .replace(/\{awarded\}/g, String(awarded))
        .replace(/\{marks\}/g, String(totalMarks))
        .replace(/\{percent\}/g, String(percent));
      if (resultTextEl) resultTextEl.innerHTML = "<strong>" + esc(text) + "</strong>";
      else resultEl.textContent = text;
      resultEl.className = "assessment-result " + (passed ? "is-pass" : "is-fail");
      resultEl.hidden = false;
      if (nextEl) nextEl.hidden = !passed;
    }
    function collectDrafts() {
      $$("input[id],textarea[id],select[id]", aRoot).forEach(function (el) {
        if (el.value) drafts[el.id] = el.value;
        else delete drafts[el.id];
      });
      (data.assessment || []).forEach(function (meta) {
        if (!meta || !meta.interaction || meta.interaction.kind !== "ordering") return;
        var stepEl = steps[meta.step - 1];
        if (!stepEl) return;
        var container = $('[data-interaction-item="' + meta.id + '"]', stepEl);
        var ol = container ? $("ol", container) : null;
        if (!ol) return;
        drafts["order:" + meta.id] = $$("li[data-order-id]", ol).map(function (li) { return li.getAttribute("data-order-id"); }).join(",");
      });
      saveUi();
    }
    function applyDrafts() {
      Object.keys(drafts).forEach(function (key) {
        var value = drafts[key];
        if (value == null) return;
        if (key.indexOf("order:") === 0) {
          var metaId = key.slice(6);
          var meta = (data.assessment || []).find(function (m) { return m && m.id === metaId; });
          if (!meta) return;
          var stepEl = steps[meta.step - 1];
          if (!stepEl) return;
          var container = $('[data-interaction-item="' + metaId + '"]', stepEl);
          var ol = container ? $("ol", container) : null;
          if (!ol) return;
          String(value).split(",").forEach(function (id) {
            if (!id) return;
            var li = ol.querySelector('li[data-order-id="' + id + '"]');
            if (li) ol.appendChild(li);
          });
        } else {
          var el = document.getElementById(key);
          if (el && el.value !== value) el.value = value;
        }
      });
    }
    function setStep(index) {
      currentStep = index;
      steps.forEach(function (stepEl, i) { stepEl.hidden = i !== index; });
      if (progressEl) progressEl.textContent = tr("Question " + (index + 1) + " of " + steps.length, "السؤال " + (index + 1) + " من " + steps.length, "प्रश्न " + (index + 1) + " / " + steps.length, "প্রশ্ন " + (index + 1) + " / " + steps.length, "Tambaya " + (index + 1) + " cikin " + steps.length, "ጥያቄ " + (index + 1) + " ከ" + steps.length, "Pertanyaan " + (index + 1) + " dari " + steps.length, "Câu hỏi " + (index + 1) + " / " + steps.length);
      if (navNote) navNote.textContent = index === steps.length - 1 ? tr("That is the last question.", "هذا هو السؤال الأخير.", "यह अंतिम प्रश्न है।", "এটি শেষ প্রশ্ন।", "Wannan shi ne tambaya ta ƙarshe.", "ይህ የመጨረሻው ጥያቄ ነው።", "Ini pertanyaan terakhir.", "Đây là câu hỏi cuối cùng.") : tr("Question " + (index + 1) + " of " + steps.length, "السؤال " + (index + 1) + " من " + steps.length, "प्रश्न " + (index + 1) + " / " + steps.length, "প্রশ্ন " + (index + 1) + " / " + steps.length, "Tambaya " + (index + 1) + " cikin " + steps.length, "ጥያቄ " + (index + 1) + " ከ" + steps.length, "Pertanyaan " + (index + 1) + " dari " + steps.length, "Câu hỏi " + (index + 1) + " / " + steps.length);
      if (navBack) navBack.disabled = index === 0;
      if (navNext) navNext.disabled = index === steps.length - 1;
      if (!booting) saveUi();
    }
    if (navBack) navBack.addEventListener("click", function () {
      var current = steps.findIndex(function (s) { return !s.hidden; });
      setStep(Math.max(0, current - 1));
    });
    if (navNext) navNext.addEventListener("click", function () {
      var current = steps.findIndex(function (s) { return !s.hidden; });
      setStep(Math.min(steps.length - 1, current + 1));
    });
    setStep(0);
    applyDrafts();

    var learnerAtLoad = null;
    try { learnerAtLoad = localStorage.getItem("openmind:profileId"); } catch (e) { /* blocked */ }

    (data.assessment || []).forEach(function (meta) {
      if (!meta) return;
      var stepEl = steps[meta.step - 1];
      if (!stepEl) return;
      if (meta.codeLab) initCodeLab(meta, stepEl);
      if (!meta.gradable) return;
      if (meta.interaction) {
        initInteraction(meta, stepEl, learnerAtLoad);
        return;
      }
      if (meta.structured) {
        initStructured(meta, stepEl, learnerAtLoad);
        return;
      }
      initShortAnswer(meta, stepEl, learnerAtLoad);
    });

    booting = false;
    setStep(Math.min(steps.length - 1, Math.max(0, Number(savedUi.step) || 0)));
    updateSummary();
    var draftTimer = null;
    function scheduleDrafts() {
      if (draftTimer) clearTimeout(draftTimer);
      draftTimer = setTimeout(collectDrafts, 120);
    }
    aRoot.addEventListener("input", scheduleDrafts);
    aRoot.addEventListener("change", scheduleDrafts);
    aRoot.addEventListener("click", function () { setTimeout(collectDrafts, 0); });

    function initShortAnswer(meta, stepEl, learnerAtLoad) {
      var input = document.getElementById(conceptId + "-" + meta.id);
      if (!input) input = $("input.input", stepEl);
      if (!input) return;
      var row = input.parentElement;
      var button = row ? $("button", row) : null;
      if (!button) return;
      var host = row.parentElement || row;
      var settled = false;
      var busy = false;
      var submissionId = null;
      var usedLearnerId = null;
      var verdictEl = null;

      input.disabled = false;
      input.removeAttribute("disabled");
      button.disabled = true;
      button.textContent = tr("Check", "تحقق", "जाँचिए", "যাচাই করুন", "Duba", "ያረጋግጡ", "Periksa", "Kiểm tra");

      function removeVerdict() {
        if (verdictEl && verdictEl.parentNode) verdictEl.parentNode.removeChild(verdictEl);
        verdictEl = null;
        var err = $('[data-assessment-error="1"]', host);
        if (err) err.remove();
      }
      function refresh() {
        if (settled) return;
        button.disabled = busy || input.value.trim() === "";
        button.textContent = busy ? tr("Checking…", "جارٍ التحقق…", "जाँच हो रही है…", "যাচাই হচ্ছে…", "Ana dubawa…", "በመመርመር ላይ…", "Memeriksa…", "Đang kiểm tra…") : tr("Check", "تحقق", "जाँचिए", "যাচাই করুন", "Duba", "ያረጋግጡ", "Periksa", "Kiểm tra");
      }
      function retry() {
        clearStoredAttempt(usedLearnerId || learnerAtLoad, meta.id);
        submissionId = null;
        settled = false;
        busy = false;
        removeVerdict();
        input.disabled = false;
        input.removeAttribute("disabled");
        button.textContent = tr("Check", "تحقق", "जाँचिए", "যাচাই করুন", "Duba", "ያረጋግጡ", "Periksa", "Kiểm tra");
        clearResult(meta.id);
        refresh();
      }
      function showVerdict(verdict) {
        removeVerdict();
        verdictEl = document.createElement("div");
        verdictEl.setAttribute("data-assessment-verdict", "1");
        verdictEl.setAttribute("role", "status");
        verdictEl.setAttribute("aria-live", "polite");
        verdictEl.style.marginTop = "10px";
        var note = verdict.duplicate
          ? tr("this retry updated your local check; the first recorded attempt remains the evidence entry", "حدّثت هذه المحاولة فحصك المحلي؛ وتبقى المحاولة الأولى المسجلة هي الدليل", "इस दोबारा प्रयास ने आपकी स्थानीय जाँच अद्यतन की; पहला दर्ज प्रयास ही प्रमाण है", "এই আবার চেষ্টা আপনার স্থানীয় যাচাই হালিয়েছে; প্রথম নথিভুক্ত চেষ্টাই প্রমাণ হিসেবে থাকবে", "wannan sake ƙoƙarin ya sabunta dubanka na gida; amsar farko da aka rubuta ita ce shaidar", "ይህ ድጋሚ ሙከራ የአካባቢዎን ማረጋገጫ አዘምኗል፤ መጀመሪያ የተመዘገበው ሙከራ ማስረጃ ሆኖ ይቀመጣል", "percobaan ulang ini memperbarui pemeriksaan lokal Anda; percobaan pertama yang tercatat tetap menjadi bukti", "lần thử lại này đã cập nhật kiểm tra cục bộ của bạn; lần thử đầu tiên được ghi vẫn là bằng chứng")
          : verdict.correct
            ? tr("recorded on this concept as an independent answer", "سُجّل على هذه الفكرة كإجابة مستقلة", "इस अवधारणा पर स्वतंत्र उत्तर के रूप में दर्ज किया गया", "এই ধারণায় স্বতন্ত্র উত্তর হিসেবে নথিভুক্ত হয়েছে", "an rubuta a wannan ra'ayi a matsayin amsa mai zaman kanta", "በዚህ ሐሳብ ላይ ገለልተኛ መልስ ሆኖ ተመዝግቧል", "tercatat pada konsep ini sebagai jawaban mandiri", "được ghi cho khái niệm này như một câu trả lời tự làm")
            : tr("recorded as a wrong first attempt; evidence, not a failure", "سُجّل كمحاولة أولى خاطئة؛ دليل لا فشل", "पहले गलत प्रयास के रूप में दर्ज; यह प्रमाण है, विफलता नहीं", "প্রথম ভুল চেষ্টা হিসেবে নথিভুক্ত; এটি প্রমাণ, ব্যর্থতা নয়", "an rubuta a matsayin yunƙuri na farko da ba daidai ba; shaida ce, ba gazawa ba", "መጀመሪያ የተሳሳተ ሙከራ ሆኖ ተመዝግቧል፤ ማስረጃ ነው፣ ውድቀት አይደለም", "tercatat sebagai percobaan pertama yang salah; ini bukti, bukan kegagalan", "được ghi là lần thử đầu tiên chưa đúng; đây là bằng chứng, không phải thất bại");
        verdictEl.innerHTML =
          '<p class="reading" style="margin:0"><strong class="' + (verdict.correct ? "yes" : "no") + '">' +
            (verdict.correct ? tr("Correct", "صحيح", "सही", "সঠিক", "Daidai", "ትክክል", "Benar", "Đúng") : tr("Not yet", "ليس بعد", "अभी नहीं", "এখনও নয়", "Ba tukuna ba", "እስካሁን አይደለም", "Belum tepat", "Chưa đúng")) + "</strong> — " +
            '<span class="small muted">' + esc(note) + "</span></p>" +
          '<div class="actions" style="margin-top:6px">' +
            (!verdict.correct ? '<button type="button" class="btn ghost small" data-retry-short="1">' + esc(tr("Try this item again", "أعد هذه الفقرة", "इस प्रश्न को फिर कीजिए", "এই প্রশ্নটি আবার করুন", "Gwada wannan tambaya kuma", "ይህን ጥያቄ እንደገና ይሞክሩ", "Coba butir ini lagi", "Thử lại câu này")) + "</button>" : "") +
            '<a class="small" href="/try/' + encodeURIComponent(conceptId) + '">' + esc(tr("Try another marked question →", "جرّب سؤالًا مُصحَّحًا آخر ←", "एक और अंकित प्रश्न आज़माइए →", "আরেকটি নম্বরসহ প্রশ্ন চেষ্টা করুন →", "Gwada wata tambaya mai maki →", "ሌላ የነጥብ ጥያቄ ይሞክሩ →", "Coba soal bertanda lain →", "Thử một câu hỏi có chấm điểm khác →")) + "</a>" +
            (!verdict.correct ? '<a class="small" href="#lesson-misconceptions">' + esc(tr("Review the wrong move ↑", "راجع الخطوة الخاطئة ↑", "गलत कदम देखिए ↑", "ভুল ধাপ দেখুন ↑", "Duba matakin da ba daidai ba ↑", "የተሳሳተውን እርምጃ ይመልከቱ ↑", "Tinjau langkah yang salah ↑", "Xem lại bước làm sai ↑")) + "</a>" : "") +
          "</div>" +
          feedbackHtml(verdict) +
          '<p class="reading lesson-text small" style="margin-top:6px;white-space:pre-wrap">' + esc(verdict.modelAnswer || "") + "</p>" +
          '<ul class="reading small muted" style="margin-top:6px">' + markingList(verdict) + "</ul>";
        host.appendChild(verdictEl);
        var retryBtn = $("[data-retry-short]", verdictEl);
        if (retryBtn) retryBtn.addEventListener("click", retry);
      }
      function settle(verdict, learnerId, opts) {
        settled = true;
        busy = false;
        usedLearnerId = learnerId;
        input.disabled = true;
        button.disabled = true;
        button.textContent = tr("Answered", "تمت الإجابة", "उत्तर दिया गया", "উত্তর দেওয়া হয়েছে", "An amsa", "ተመልሷል", "Sudah dijawab", "Đã trả lời");
        if (opts && opts.write) {
          writeStoredAttempt(learnerId, meta.id, { answer: opts.answer, verdict: verdict });
          recordPublicAssessment(meta.id, verdict.correct ? 1 : 0, 1);
        }
        var marks = verdict.marks != null ? verdict.marks : 1;
        var awarded = verdict.awarded != null ? verdict.awarded : (verdict.correct ? marks : 0);
        recordResult(meta.id, awarded, marks);
        showVerdict(verdict);
      }
      async function submit() {
        if (settled || busy || input.value.trim() === "") return;
        busy = true;
        refresh();
        var error = $('[data-assessment-error="1"]', host);
        if (error) error.remove();
        var answer = input.value;
        var sid = submissionId || (submissionId = newSubmissionId());
        try {
          var result = await sendLessonCheck({
            action: "lessonCheck",
            conceptId: conceptId,
            itemId: meta.id,
            answer: answer,
            submissionId: sid,
          });
          settle(result.verdict, result.learnerId, { write: true, answer: answer });
        } catch (e) {
          busy = false;
          input.disabled = false;
          refresh();
          var msg = e && e.message === "no_profile"
            ? tr("A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.", "تعذّر فتح سجل تدريب خاص على هذا الجهاز الآن. لم يُسجَّل شيء. أعد المحاولة عندما تتصل بالإنترنت.", "इस समय इस डिवाइस पर निजी अभ्यास रिकॉर्ड नहीं खुल सका। कुछ भी दर्ज नहीं हुआ। कनेक्ट होने पर फिर प्रयास कीजिए।", "এই মুহূর্তে এই ডিভাইসে ব্যক্তিগত অনুশীলন রেকর্ড খোলা গেল না। কিছুই নথিভুক্ত হয়নি। সংযোগ থাকলে আবার চেষ্টা করুন।", "Ba a iya buɗe rikod ɗin aiki na sirri a wannan na'ura a yanzu ba. Ba a rubuta komai ba. Sake ƙoƙari idan ka haɗu da intanet.", "በዚህ መሣሪያ ላይ የግል ልምምድ መዝገብ አሁን አልተከፈተም። ምንም አልተመዘገበም። ኢንተርኔት ሲኖር እንደገና ይሞክሩ።", "Catatan latihan pribadi tidak dapat dibuka di perangkat ini sekarang. Tidak ada yang dicatat. Coba lagi saat terhubung ke internet.", "Không thể mở hồ sơ luyện tập riêng tư trên thiết bị này lúc này. Không có gì được ghi lại. Hãy thử lại khi có kết nối mạng.")
            : tr("This answer could not be marked just now. Your writing is still above — nothing has been recorded. Try again.", "تعذّر تصحيح هذه الإجابة الآن. كتابتك باقية أعلاه — لم يُسجَّل شيء. أعد المحاولة.", "इस समय यह उत्तर अंकित नहीं हो सका। आपका लिखा ऊपर है — कुछ भी दर्ज नहीं हुआ। फिर प्रयास कीजिए।", "এই মুহূর্তে এই উত্তর যাচাই করা গেল না। আপনার লেখা উপরে আছে — কিছুই নথিভুক্ত হয়নি। আবার চেষ্টা করুন।", "Ba a iya ba da maki ga wannan amsar a yanzu ba. Rubutunka na sama yake — ba a rubuta komai ba. Sake ƙoƙari.", "ይህ መልስ አሁን ሊመዘን አልቻለም። ጽሑፍዎ ከላይ አለ — ምንም አልተመዘገበም። እንደገና ይሞክሩ።", "Jawaban ini tidak dapat dinilai sekarang. Tulisan Anda masih di atas — tidak ada yang dicatat. Coba lagi.", "Không thể chấm câu trả lời này lúc này. Bài viết của bạn vẫn ở trên — không có gì được ghi lại. Hãy thử lại.");
          var err = errorLine(msg);
          host.appendChild(err);
          button.disabled = false;
          refresh();
        }
      }
      input.addEventListener("input", refresh);
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !button.disabled) {
          e.preventDefault();
          submit();
        }
      });
      button.addEventListener("click", submit);

      var saved = readStoredAttempt(learnerAtLoad, meta.id);
      if (saved && typeof saved.answer === "string") {
        input.value = saved.answer;
        settle(saved.verdict, learnerAtLoad, { write: false });
      } else {
        refresh();
      }
    }

    function initInteraction(meta, stepEl, learnerAtLoad) {
      var container = $('[data-interaction-item="' + meta.id + '"]', stepEl);
      if (!container) return;
      var submitBtn = $("[data-interaction-submit]", container);
      if (!submitBtn) return;
      var kind = meta.interaction.kind;
      var order = meta.interaction.order || [];
      var host = container;
      var settled = false;
      var busy = false;
      var submissionId = null;
      var usedLearnerId = null;
      var verdictEl = null;
      var focusedGap = null;

      $$("input, select", container).forEach(function (control) {
        control.disabled = false;
        control.removeAttribute("disabled");
      });
      var varControls = kind === "diagram"
        ? order.map(function (id) { return $('[data-diagram-label="' + id + '"]', container); })
        : kind === "matching"
          ? order.map(function (id) { return $('[data-match="' + id + '"]', container); })
          : kind === "gaps"
            ? order.map(function (id) { return $('[data-gap="' + id + '"]', container); })
            : [];
      function readAnswers() {
        if (kind === "ordering") {
          return $$("li[data-order-id]", container).map(function (li) { return li.getAttribute("data-order-id"); });
        }
        return varControls.map(function (control) {
          return control && control.value ? control.value : "";
        });
      }
      function started() {
        if (kind === "ordering") return true;
        return readAnswers().some(function (answer) { return String(answer).trim() !== ""; });
      }
      function refreshControls() {
        if (settled || busy) {
          submitBtn.disabled = true;
          return;
        }
        submitBtn.disabled = !started();
        submitBtn.textContent = tr("Check all parts", "تحقق من كل الأجزاء", "सभी भाग जाँचिए", "সব অংশ যাচাই করুন", "Duba duk sassan", "ሁሉንም ክፍሎች ያረጋግጡ", "Periksa semua bagian", "Kiểm tra tất cả các phần");
      }
      function updateOrderButtons() {
        if (kind !== "ordering") return;
        var items = $$("li[data-order-id]", container);
        items.forEach(function (li, index) {
          var buttons = $$("button", li);
          if (buttons[0]) buttons[0].disabled = index === 0;
          if (buttons[1]) buttons[1].disabled = index === items.length - 1;
        });
      }
      function removeVerdict() {
        if (verdictEl && verdictEl.parentNode) verdictEl.parentNode.removeChild(verdictEl);
        verdictEl = null;
        var err = $('[data-assessment-error="1"]', host);
        if (err) err.remove();
      }
      function retry() {
        clearStoredAttempt(usedLearnerId || learnerAtLoad, meta.id);
        submissionId = null;
        settled = false;
        busy = false;
        removeVerdict();
        $$("input, select", container).forEach(function (control) { control.disabled = false; });
        if (kind === "ordering") updateOrderButtons();
        clearResult(meta.id);
        refreshControls();
      }
      function showVerdict(verdict, answers) {
        removeVerdict();
        verdictEl = document.createElement("div");
        verdictEl.style.marginTop = "12px";
        verdictEl.setAttribute("data-interaction-verdict", "1");
        verdictEl.setAttribute("role", "status");
        verdictEl.setAttribute("aria-live", "polite");
        var marks = verdict.marks != null ? verdict.marks : Math.max(1, answers.length);
        var awarded = verdict.awarded != null ? verdict.awarded : (verdict.correct ? marks : 0);
        var note = verdict.duplicate
          ? tr("already recorded — this attempt was not counted twice", "سُجّل بالفعل — لم تُحتسب هذه المحاولة مرتين", "पहले ही दर्ज — इस प्रयास को दो बार नहीं गिना गया", "আগেই নথিভুক্ত — এই চেষ্টা দুবার গোনা হয়নি", "an riga an rubuta — ba a ƙidaya wannan yunƙurin sau biyu ba", "አስቀድሞ ተመዝግቧል — ይህ ሙከራ ሁለት ጊዜ አልተቆጠረም", "sudah tercatat — percobaan ini tidak dihitung dua kali", "đã được ghi — lần thử này không bị tính hai lần")
          : verdict.correct
            ? tr("full marks — recorded on this concept as an independent answer", "العلامة كاملة — سُجّل على هذه الفكرة كإجابة مستقلة", "पूरे अंक — इस अवधारणा पर स्वतंत्र उत्तर के रूप में दर्ज", "পূর্ণ নম্বর — এই ধারণায় স্বতন্ত্র উত্তর হিসেবে নথিভুক্ত", "cikakken maki — an rubuta a wannan ra'ayi a matsayin amsa mai zaman kanta", "ሙሉ ነጥብ — በዚህ ሐሳብ ላይ ገለልተኛ መልስ ሆኖ ተመዝግቧል", "nilai penuh — tercatat pada konsep ini sebagai jawaban mandiri", "điểm tối đa — được ghi cho khái niệm này như một câu trả lời tự làm")
            : tr("partial credit recorded — every point keeps the mark it earned", "سُجّل جزء من العلامة — كل نقطة تحتفظ بالعلامة التي نالتها", "आंशिक अंक दर्ज — हर बिंदु को उसके मिले अंक बने रहते हैं", "আংশিক নম্বর নথিভুক্ত — প্রতিটি অংশ তার পাওয়া নম্বর রাখে", "an rubuta maki kaɗan — kowane sashe yana riƙe da makin da ya samu", "ከፊል ነጥብ ተመዝግቧል — እያንዳንዱ ክፍል ያገኘውን ነጥብ ይይዛል", "nilai sebagian tercatat — setiap bagian menyimpan nilai yang diperolehnya", "ghi điểm một phần — mỗi phần giữ số điểm đã đạt");
        verdictEl.innerHTML =
          '<p class="reading" style="margin:0"><strong class="' + (verdict.correct ? "yes" : "no") + '" data-interaction-score="' + (verdict.correct ? "full" : "partial") + '">' + awarded + " / " + marks + "</strong> " +
            '<span class="small muted">' + esc(note) + "</span></p>" +
          '<div class="actions" style="margin-top:6px">' +
            (awarded !== marks ? '<button type="button" class="btn ghost small" data-retry-interaction="1">' + esc(tr("Try this item again", "أعد هذه الفقرة", "इस प्रश्न को फिर कीजिए", "এই প্রশ্নটি আবার করুন", "Gwada wannan tambaya kuma", "ይህን ጥያቄ እንደገና ይሞክሩ", "Coba butir ini lagi", "Thử lại câu này")) + "</button>" : "") +
            '<a class="small" href="/try/' + encodeURIComponent(conceptId) + '">' + esc(tr("Try another marked question →", "جرّب سؤالًا مُصحَّحًا آخر ←", "एक और अंकित प्रश्न आज़माइए →", "আরেকটি নম্বরসহ প্রশ্ন চেষ্টা করুন →", "Gwada wata tambaya mai maki →", "ሌላ የነጥብ ጥያቄ ይሞክሩ →", "Coba soal bertanda lain →", "Thử một câu hỏi có chấm điểm khác →")) + "</a>" +
            (!verdict.correct ? '<a class="small" href="#lesson-misconceptions">' + esc(tr("Review the wrong move ↑", "راجع الخطوة الخاطئة ↑", "गलत कदम देखिए ↑", "ভুল ধাপ দেখুন ↑", "Duba matakin da ba daidai ba ↑", "የተሳሳተውን እርምጃ ይመልከቱ ↑", "Tinjau langkah yang salah ↑", "Xem lại bước làm sai ↑")) + "</a>" : "") +
          "</div>" +
          (verdict.parts ? verdict.parts.map(function (part) {
            var rows = (part.criteria || []).map(function (crit) {
              return "<li>" + (crit.met ? "✓" : "✗") + " " + esc(crit.label) + " — " + crit.awarded + " / " + crit.marks + ". " + esc(crit.why) + "</li>";
            }).join("");
            return '<div data-interaction-result="' + esc(part.partId) + '" style="margin-top:8px"><ul class="reading small muted" style="margin-top:4px">' + rows + "</ul></div>";
          }).join("") : "") +
          feedbackHtml(verdict) +
          '<p class="reading lesson-text small" style="margin-top:8px;white-space:pre-wrap">' + esc(verdict.modelAnswer || "") + "</p>" +
          '<ul class="reading small muted" style="margin-top:6px">' + markingList(verdict) + "</ul>";
        host.appendChild(verdictEl);
        var retryBtn = $("[data-retry-interaction]", verdictEl);
        if (retryBtn) retryBtn.addEventListener("click", retry);
      }
      function settle(verdict, answers, learnerId, opts) {
        settled = true;
        busy = false;
        usedLearnerId = learnerId;
        $$("input, select", container).forEach(function (control) { control.disabled = true; });
        submitBtn.disabled = true;
        submitBtn.textContent = tr("Recorded", "تم التسجيل", "दर्ज किया गया", "নথিভুক্ত হয়েছে", "An rubuta", "ተመዝግቧል", "Tercatat", "Đã ghi lại");
        var marks = verdict.marks != null ? verdict.marks : Math.max(1, answers.length);
        var awarded = verdict.awarded != null ? verdict.awarded : (verdict.correct ? marks : 0);
        if (opts && opts.write) {
          writeStoredAttempt(learnerId, meta.id, { answers: answers, verdict: verdict });
          recordPublicAssessment(meta.id, awarded, marks);
        }
        recordResult(meta.id, awarded, marks);
        showVerdict(verdict, answers);
      }
      async function submit() {
        if (settled || busy || !started()) return;
        busy = true;
        submitBtn.disabled = true;
        submitBtn.textContent = tr("Checking…", "جارٍ التحقق…", "जाँच हो रही है…", "যাচাই হচ্ছে…", "Ana dubawa…", "በመመርመር ላይ…", "Memeriksa…", "Đang kiểm tra…");
        var answers = readAnswers();
        var sid = submissionId || (submissionId = newSubmissionId());
        var err = $('[data-assessment-error="1"]', host);
        if (err) err.remove();
        try {
          var result = await sendLessonCheck({
            action: "lessonCheck",
            conceptId: conceptId,
            itemId: meta.id,
            answers: answers,
            submissionId: sid,
          });
          settle(result.verdict, answers, result.learnerId, { write: true });
        } catch (e) {
          busy = false;
          var msg = e && e.message === "no_profile"
            ? tr("A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.", "تعذّر فتح سجل تدريب خاص على هذا الجهاز الآن. لم يُسجَّل شيء. أعد المحاولة عندما تتصل بالإنترنت.", "इस समय इस डिवाइस पर निजी अभ्यास रिकॉर्ड नहीं खुल सका। कुछ भी दर्ज नहीं हुआ। कनेक्ट होने पर फिर प्रयास कीजिए।", "এই মুহূর্তে এই ডিভাইসে ব্যক্তিগত অনুশীলন রেকর্ড খোলা গেল না। কিছুই নথিভুক্ত হয়নি। সংযোগ থাকলে আবার চেষ্টা করুন।", "Ba a iya buɗe rikod ɗin aiki na sirri a wannan na'ura a yanzu ba. Ba a rubuta komai ba. Sake ƙoƙari idan ka haɗu da intanet.", "በዚህ መሣሪያ ላይ የግል ልምምድ መዝገብ አሁን አልተከፈተም። ምንም አልተመዘገበም። ኢንተርኔት ሲኖር እንደገና ይሞክሩ።", "Catatan latihan pribadi tidak dapat dibuka di perangkat ini sekarang. Tidak ada yang dicatat. Coba lagi saat terhubung ke internet.", "Không thể mở hồ sơ luyện tập riêng tư trên thiết bị này lúc này. Không có gì được ghi lại. Hãy thử lại khi có kết nối mạng.")
            : tr("This response could not be marked just now. Your answers are still above — nothing has been recorded. Try again.", "تعذّر تصحيح هذه الإجابة الآن. إجاباتك باقية أعلاه — لم يُسجَّل شيء. أعد المحاولة.", "इस समय इस उत्तर को अंकित नहीं किया जा सका। आपके उत्तर ऊपर हैं — कुछ भी दर्ज नहीं हुआ। फिर प्रयास कीजिए।", "এই মুহূর্তে এই উত্তর যাচাই করা গেল না। আপনার উত্তর উপরে আছে — কিছুই নথিভুক্ত হয়নি। আবার চেষ্টা করুন।", "Ba a iya ba da maki ga wannan amsar a yanzu ba. Amsoshinka na sama suke — ba a rubuta komai ba. Sake ƙoƙari.", "ይህ መልስ አሁን ሊመዘን አልቻለም። መልሶችዎ ከላይ አሉ — ምንም አልተመዘገበም። እንደገና ይሞክሩ።", "Jawaban ini tidak dapat dinilai sekarang. Jawaban Anda masih di atas — tidak ada yang dicatat. Coba lagi.", "Không thể chấm câu trả lời này lúc này. Câu trả lời của bạn vẫn ở trên — không có gì được ghi lại. Hãy thử lại.");
          host.appendChild(errorLine(msg));
          refreshControls();
        }
      }
      container.addEventListener("input", function (e) {
        if (kind === "gaps" && e.target && e.target.getAttribute) focusedGap = e.target.getAttribute("data-gap");
        refreshControls();
      });
      container.addEventListener("focusin", function (e) {
        if (kind === "gaps" && e.target && e.target.getAttribute && e.target.getAttribute("data-gap")) {
          focusedGap = e.target.getAttribute("data-gap");
        }
      });
      container.addEventListener("change", refreshControls);
      if (kind === "gaps") {
        $$('div[aria-label="Word bank"] button, div[aria-label="Banco de palabras"] button, div[aria-label="Banco de palavras"] button, div[aria-label="Banque de mots"] button, div[aria-label="بنك الكلمات"] button, div[aria-label="शब्द भंडार"] button, div[aria-label="শব্দের ভান্ডার"] button, div[aria-label="Bank kata"] button, div[aria-label="Ngân hàng từ"] button, div[aria-label="የቃላት ባንክ"] button, div[aria-label="Ajiyar kalmomi"] button', container).forEach(function (wordBtn) {
          wordBtn.disabled = false;
          wordBtn.removeAttribute("disabled");
          wordBtn.addEventListener("click", function () {
            var targetId = focusedGap;
            var inputs = $$("input[data-gap]", container);
            var target = targetId ? $('input[data-gap="' + targetId + '"]', container) : null;
            if (!target) target = inputs.find(function (input) { return input.value.trim() === ""; }) || inputs[0];
            if (!target) return;
            target.value = wordBtn.textContent.trim();
            target.focus();
            refreshControls();
          });
        });
      }
      if (kind === "ordering") {
        container.addEventListener("click", function (e) {
          var t = e.target;
          if (!t || !t.closest) return;
          var btn = t.closest("button");
          if (!btn || !btn.closest("li[data-order-id]")) return;
          if (btn === submitBtn) return;
          var li = btn.closest("li[data-order-id]");
          var ol = li.parentElement;
          var text = (btn.textContent || "").trim();
          var label = btn.getAttribute("aria-label") || "";
          var move = btn.getAttribute("data-order-move") || "";
          var moveUp = move === "up" || /^(Up|Sama|Subir|Juu|Monter|Naik|Lên|ወደ ላይ|ऊपर|উপরে)$/i.test(text) || /earlier|(^|\s)sama|^sube|mueve .* (arriba|cima)|^sogeza .* juu|^monter|^قدّم|^ऊपर|पहले|আগে|naik|ke atas|^đưa .* lên|^ወደ ላይ/i.test(label);
          var moveDown = move === "down" || /^(Down|Ƙasa|Bajar|Descer|Chini|Descendre|Turun|Xuống|ወደ ታች|नीचे|নিচে)$/i.test(text) || /later|(^|\s)ƙasa|^baja|mueve .* (abajo|final)|^sogeza .* chini|^descendre|^أخّر|^नीचे|बाद|পরে|turun|ke bawah|^đưa .* xuống|^ወደ ታች/i.test(label);
          if (moveUp) {
            if (li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
          } else if (moveDown) {
            if (li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
          }
          updateOrderButtons();
          refreshControls();
        });
        updateOrderButtons();
      }
      submitBtn.textContent = tr("Check all parts", "تحقق من كل الأجزاء", "सभी भाग जाँचिए", "সব অংশ যাচাই করুন", "Duba duk sassan", "ሁሉንም ክፍሎች ያረጋግጡ", "Periksa semua bagian", "Kiểm tra tất cả các phần");
      submitBtn.addEventListener("click", submit);
      refreshControls();

      var saved = readStoredAttempt(learnerAtLoad, meta.id);
      if (saved && Array.isArray(saved.answers)) {
        if (kind === "ordering") {
          var ol = $("ol", container);
          if (ol) {
            saved.answers.forEach(function (id) {
              var li = ol.querySelector('li[data-order-id="' + id + '"]');
              if (li) ol.appendChild(li);
            });
            updateOrderButtons();
          }
        } else {
          varControls.forEach(function (control, index) {
            if (control) control.value = saved.answers[index] || "";
          });
        }
        settle(saved.verdict, saved.answers, learnerAtLoad, { write: false });
      }
    }

    function initStructured(meta, stepEl, learnerAtLoad) {
      var container = $('[data-structured-item="' + meta.id + '"]', stepEl);
      if (!container) return;
      var submitBtn = $("[data-structured-submit]", container);
      if (!submitBtn) return;
      var partIds = meta.structured || [];
      var host = container;
      var settled = false;
      var busy = false;
      var submissionId = null;
      var usedLearnerId = null;
      var verdictEl = null;

      $$("input, select, textarea", container).forEach(function (control) {
        control.disabled = false;
        control.removeAttribute("disabled");
      });
      function partInputs(partId) {
        var part = $('[data-structured-part="' + partId + '"]', container);
        return part;
      }
      function readPartAnswer(partId) {
        var part = partInputs(partId);
        if (!part) return "";
        var table = $("table[data-answer-table]", part);
        if (table) {
          return JSON.stringify($$("input", table).map(function (input) { return input.value; }));
        }
        var input = $('[data-structured-answer="' + partId + '"]', part);
        if (input) return input.value;
        var controls = $$("input, select, textarea", part);
        return controls.length ? controls[0].value : "";
      }
      function readWorking(partId) {
        var input = $('[data-structured-working="' + partId + '"]', container);
        return input ? input.value : "";
      }
      function readAnswers() {
        return partIds.map(readPartAnswer);
      }
      function readWorkings() {
        return partIds.map(readWorking);
      }
      function started() {
        return partIds.some(function (id, index) {
          return readAnswers()[index].trim() !== "" || readWorkings()[index].trim() !== "";
        });
      }
      function refresh() {
        if (settled || busy) {
          submitBtn.disabled = true;
          return;
        }
        submitBtn.disabled = !started();
        submitBtn.textContent = tr("Check all parts", "تحقق من كل الأجزاء", "सभी भाग जाँचिए", "সব অংশ যাচাই করুন", "Duba duk sassan", "ሁሉንም ክፍሎች ያረጋግጡ", "Periksa semua bagian", "Kiểm tra tất cả các phần");
      }
      function removeVerdict() {
        if (verdictEl && verdictEl.parentNode) verdictEl.parentNode.removeChild(verdictEl);
        verdictEl = null;
        var err = $('[data-assessment-error="1"]', host);
        if (err) err.remove();
      }
      function retry() {
        clearStoredAttempt(usedLearnerId || learnerAtLoad, meta.id);
        submissionId = null;
        settled = false;
        busy = false;
        removeVerdict();
        $$("input, select, textarea", container).forEach(function (control) { control.disabled = false; });
        clearResult(meta.id);
        refresh();
      }
      function showVerdict(verdict) {
        removeVerdict();
        verdictEl = document.createElement("div");
        verdictEl.style.marginTop = "12px";
        verdictEl.setAttribute("data-structured-verdict", "1");
        verdictEl.setAttribute("role", "status");
        verdictEl.setAttribute("aria-live", "polite");
        var parts = verdict.parts || [];
        var marks = verdict.marks != null ? verdict.marks : parts.reduce(function (n, p) { return n + (p.marks || 0); }, 0);
        var awarded = verdict.awarded != null ? verdict.awarded : 0;
        var note = verdict.duplicate
          ? tr("already recorded — this attempt was not counted twice", "سُجّل بالفعل — لم تُحتسب هذه المحاولة مرتين", "पहले ही दर्ज — इस प्रयास को दो बार नहीं गिना गया", "আগেই নথিভুক্ত — এই চেষ্টা দুবার গোনা হয়নি", "an riga an rubuta — ba a ƙidaya wannan yunƙurin sau biyu ba", "አስቀድሞ ተመዝግቧል — ይህ ሙከራ ሁለት ጊዜ አልተቆጠረም", "sudah tercatat — percobaan ini tidak dihitung dua kali", "đã được ghi — lần thử này không bị tính hai lần")
          : awarded === marks
            ? tr("full marks — recorded on this concept as an independent answer", "العلامة كاملة — سُجّل على هذه الفكرة كإجابة مستقلة", "पूरे अंक — इस अवधारणा पर स्वतंत्र उत्तर के रूप में दर्ज", "পূর্ণ নম্বর — এই ধারণায় স্বতন্ত্র উত্তর হিসেবে নথিভুক্ত", "cikakken maki — an rubuta a wannan ra'ayi a matsayin amsa mai zaman kanta", "ሙሉ ነጥብ — በዚህ ሐሳብ ላይ ገለልተኛ መልስ ሆኖ ተመዝግቧል", "nilai penuh — tercatat pada konsep ini sebagai jawaban mandiri", "điểm tối đa — được ghi cho khái niệm này như một câu trả lời tự làm")
            : tr("partial credit recorded — every part keeps the marks it earned", "سُجّل جزء من العلامة — كل جزء يحتفظ بالعلامات التي نالها", "आंशिक अंक दर्ज — हर भाग को उसके मिले अंक बने रहते हैं", "আংশিক নম্বর নথিভুক্ত — প্রতিটি অংশ তার পাওয়া নম্বর রাখে", "an rubuta maki kaɗan — kowane sashe yana riƙe da makin da ya samu", "ከፊል ነጥብ ተመዝግቧል — እያንዳንዱ ክፍል ያገኘውን ነጥብ ይይዛል", "nilai sebagian tercatat — setiap bagian menyimpan nilai yang diperolehnya", "ghi điểm một phần — mỗi phần giữ số điểm đã đạt");
        verdictEl.innerHTML =
          '<p class="reading" style="margin:0"><strong class="' + (awarded === marks ? "yes" : "no") + '" data-structured-score="' + (awarded === marks ? "full" : "partial") + '">' + awarded + " / " + marks + "</strong> " +
            '<span class="small muted">' + esc(note) + "</span></p>" +
          '<div class="actions" style="margin-top:6px">' +
            (awarded !== marks ? '<button type="button" class="btn ghost small" data-retry-structured="1">' + esc(tr("Try this item again", "أعد هذه الفقرة", "इस प्रश्न को फिर कीजिए", "এই প্রশ্নটি আবার করুন", "Gwada wannan tambaya kuma", "ይህን ጥያቄ እንደገና ይሞክሩ", "Coba butir ini lagi", "Thử lại câu này")) + "</button>" : "") +
            '<a class="small" href="/try/' + encodeURIComponent(conceptId) + '">' + esc(tr("Try another marked question →", "جرّب سؤالًا مُصحَّحًا آخر ←", "एक और अंकित प्रश्न आज़माइए →", "আরেকটি নম্বরসহ প্রশ্ন চেষ্টা করুন →", "Gwada wata tambaya mai maki →", "ሌላ የነጥብ ጥያቄ ይሞክሩ →", "Coba soal bertanda lain →", "Thử một câu hỏi có chấm điểm khác →")) + "</a>" +
            (awarded !== marks ? '<a class="small" href="#lesson-misconceptions">' + esc(tr("Review the wrong move ↑", "راجع الخطوة الخاطئة ↑", "गलत कदम देखिए ↑", "ভুল ধাপ দেখুন ↑", "Duba matakin da ba daidai ba ↑", "የተሳሳተውን እርምጃ ይመልከቱ ↑", "Tinjau langkah yang salah ↑", "Xem lại bước làm sai ↑")) + "</a>" : "") +
          "</div>" +
          parts.map(function (part) {
            var criteria = (part.criteria || []).map(function (c) {
              return "<li>" + (c.met ? "✓" : "✗") + " " + esc(c.label) + " — " + c.awarded + " / " + c.marks + ". " + esc(c.why) + "</li>";
            }).join("");
            return '<div data-structured-result="' + esc(part.partId) + '" style="margin-top:8px"><p class="reading small" style="margin:0"><strong>(' + esc(part.partId) + ") " + part.awarded + " / " + part.marks + '</strong> <span class="muted">' + (part.correct ? esc(tr("correct", "صحيح", "सही", "সঠিক", "daidai", "ትክክል", "benar", "đúng")) : esc(tr("not yet", "ليس بعد", "अभी नहीं", "এখনও নয়", "ba tukuna ba", "እስካሁን አይደለም", "belum tepat", "chưa đúng"))) + '</span></p><ul class="reading small muted" style="margin-top:4px">' + criteria + "</ul></div>";
          }).join("") +
          feedbackHtml(verdict) +
          '<p class="reading lesson-text small" style="margin-top:8px;white-space:pre-wrap">' + esc(verdict.modelAnswer || "") + "</p>" +
          '<ul class="reading small muted" style="margin-top:6px">' + markingList(verdict) + "</ul>";
        host.appendChild(verdictEl);
        var retryBtn = $("[data-retry-structured]", verdictEl);
        if (retryBtn) retryBtn.addEventListener("click", retry);
      }
      function settle(verdict, answers, workings, learnerId, opts) {
        settled = true;
        busy = false;
        usedLearnerId = learnerId;
        $$("input, select, textarea", container).forEach(function (control) { control.disabled = true; });
        submitBtn.disabled = true;
        submitBtn.textContent = tr("Recorded", "تم التسجيل", "दर्ज किया गया", "নথিভুক্ত হয়েছে", "An rubuta", "ተመዝግቧል", "Tercatat", "Đã ghi lại");
        var parts = verdict.parts || [];
        var marks = verdict.marks != null ? verdict.marks : parts.reduce(function (n, p) { return n + (p.marks || 0); }, 0);
        var awarded = verdict.awarded != null ? verdict.awarded : 0;
        if (opts && opts.write) {
          writeStoredAttempt(learnerId, meta.id, { answers: answers, working: workings, verdict: verdict });
          recordPublicAssessment(meta.id, awarded, marks);
        }
        recordResult(meta.id, awarded, marks);
        showVerdict(verdict);
      }
      async function submit() {
        if (settled || busy || !started()) return;
        busy = true;
        submitBtn.disabled = true;
        submitBtn.textContent = tr("Checking…", "جارٍ التحقق…", "जाँच हो रही है…", "যাচাই হচ্ছে…", "Ana dubawa…", "በመመርመር ላይ…", "Memeriksa…", "Đang kiểm tra…");
        var answers = readAnswers();
        var workings = readWorkings();
        var sid = submissionId || (submissionId = newSubmissionId());
        var err = $('[data-assessment-error="1"]', host);
        if (err) err.remove();
        try {
          var result = await sendLessonCheck({
            action: "lessonCheck",
            conceptId: conceptId,
            itemId: meta.id,
            answers: answers,
            working: workings,
            submissionId: sid,
          });
          settle(result.verdict, answers, workings, result.learnerId, { write: true });
        } catch (e) {
          busy = false;
          var msg = e && e.message === "no_profile"
            ? tr("A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.", "تعذّر فتح سجل تدريب خاص على هذا الجهاز الآن. لم يُسجَّل شيء. أعد المحاولة عندما تتصل بالإنترنت.", "इस समय इस डिवाइस पर निजी अभ्यास रिकॉर्ड नहीं खुल सका। कुछ भी दर्ज नहीं हुआ। कनेक्ट होने पर फिर प्रयास कीजिए।", "এই মুহূর্তে এই ডিভাইসে ব্যক্তিগত অনুশীলন রেকর্ড খোলা গেল না। কিছুই নথিভুক্ত হয়নি। সংযোগ থাকলে আবার চেষ্টা করুন।", "Ba a iya buɗe rikod ɗin aiki na sirri a wannan na'ura a yanzu ba. Ba a rubuta komai ba. Sake ƙoƙari idan ka haɗu da intanet.", "በዚህ መሣሪያ ላይ የግል ልምምድ መዝገብ አሁን አልተከፈተም። ምንም አልተመዘገበም። ኢንተርኔት ሲኖር እንደገና ይሞክሩ።", "Catatan latihan pribadi tidak dapat dibuka di perangkat ini sekarang. Tidak ada yang dicatat. Coba lagi saat terhubung ke internet.", "Không thể mở hồ sơ luyện tập riêng tư trên thiết bị này lúc này. Không có gì được ghi lại. Hãy thử lại khi có kết nối mạng.")
            : tr("These parts could not be marked just now. Your answers are still above — nothing has been recorded. Try again.", "تعذّر تصحيح هذه الأجزاء الآن. إجاباتك باقية أعلاه — لم يُسجَّل شيء. أعد المحاولة.", "इस समय इन भागों को अंकित नहीं किया जा सका। आपके उत्तर ऊपर हैं — कुछ भी दर्ज नहीं हुआ। फिर प्रयास कीजिए।", "এই মুহূর্তে এই অংশগুলি যাচাই করা গেল না। আপনার উত্তর উপরে আছে — কিছুই নথিভুক্ত হয়নি। আবার চেষ্টা করুন।", "Ba a iya ba da maki ga waɗannan sassan a yanzu ba. Amsoshinka na sama suke — ba a rubuta komai ba. Sake ƙoƙari.", "እነዚህ ክፍሎች አሁን ሊመዘኑ አልቻሉም። መልሶችዎ ከላይ አሉ — ምንም አልተመዘገበም። እንደገና ይሞክሩ።", "Bagian-bagian ini tidak dapat dinilai sekarang. Jawaban Anda masih di atas — tidak ada yang dicatat. Coba lagi.", "Không thể chấm các phần này lúc này. Câu trả lời của bạn vẫn ở trên — không có gì được ghi lại. Hãy thử lại.");
          host.appendChild(errorLine(msg));
          refresh();
        }
      }
      container.addEventListener("input", refresh);
      container.addEventListener("change", refresh);
      submitBtn.textContent = tr("Check all parts", "تحقق من كل الأجزاء", "सभी भाग जाँचिए", "সব অংশ যাচাই করুন", "Duba duk sassan", "ሁሉንም ክፍሎች ያረጋግጡ", "Periksa semua bagian", "Kiểm tra tất cả các phần");
      submitBtn.addEventListener("click", submit);
      refresh();
      var saved = readStoredAttempt(learnerAtLoad, meta.id);
      if (saved && Array.isArray(saved.answers)) {
        partIds.forEach(function (partId, index) {
          var part = partInputs(partId);
          if (!part) return;
          var table = $("table[data-answer-table]", part);
          if (table) {
            var values = [];
            try { values = JSON.parse(saved.answers[index] || "[]"); } catch (e) { values = []; }
            $$("input", table).forEach(function (input, i) { input.value = values[i] || ""; });
          } else {
            var input = $('[data-structured-answer="' + partId + '"]', part);
            if (input) input.value = saved.answers[index] || "";
          }
          if (Array.isArray(saved.working)) {
            var workInput = $('[data-structured-working="' + partId + '"]', container);
            if (workInput) workInput.value = saved.working[index] || "";
          }
        });
        settle(saved.verdict, saved.answers, saved.working || [], learnerAtLoad, { write: false });
      }
    }

    function initCodeLab(meta, stepEl) {
      var lab = $('[data-code-lab="true"]', stepEl);
      if (!lab || !meta.codeLab) return;
      var info = meta.codeLab;
      var editor = $("textarea", lab);
      var runBtn = $("button.btn", lab);
      var resetBtn = $("button.btn.ghost", lab);
      var statusEl = $('[role="status"]', lab);
      var actions = runBtn ? runBtn.parentElement : null;
      var frame = null;
      var ready = false;
      var busy = false;
      var timer = null;
      var outHost = null;
      var checksHost = null;
      var generation = 0;
      var pendingRun = false;

      if (statusEl) statusEl.textContent = "Run to load the sandboxed Python runtime.";
      function normalizeOutput(value) {
        return String(value == null ? "" : value).replace(/\r\n/g, "\n").trimEnd();
      }
      function clearOutput() {
        if (outHost && outHost.parentNode) outHost.parentNode.removeChild(outHost);
        if (checksHost && checksHost.parentNode) checksHost.parentNode.removeChild(checksHost);
        outHost = null;
        checksHost = null;
      }
      function makeFrame() {
        if (frame && frame.parentNode) frame.parentNode.removeChild(frame);
        ready = false;
        generation += 1;
        var iframe = document.createElement("iframe");
        iframe.title = "Sandboxed Python runner";
        iframe.src = "/code-runner.html";
        iframe.setAttribute("sandbox", "allow-scripts");
        iframe.setAttribute("referrerpolicy", "no-referrer");
        iframe.style.display = "none";
        iframe.addEventListener("load", function () {
          try { iframe.contentWindow.postMessage({ type: "ping" }, "*"); } catch (e) { /* frame gone */ }
        });
        lab.appendChild(iframe);
        frame = iframe;
        return iframe;
      }
      window.addEventListener("message", function (event) {
        if (!frame || event.source !== frame.contentWindow || event.origin !== "null") return;
        var data = event.data;
        if (!data || typeof data !== "object") return;
        if (data.type === "ready") {
          ready = true;
          if (statusEl && !busy) statusEl.textContent = "Ready";
          if (pendingRun) {
            pendingRun = false;
            if (runBtn) runBtn.disabled = false;
            startRun();
          }
          return;
        }
        if (data.type === "error") {
          ready = false;
          busy = false;
          pendingRun = false;
          if (statusEl) statusEl.textContent = "The sandboxed runtime failed.";
          showOutput("", "", String(data.error || "The sandboxed runtime failed.").slice(0, 2000), []);
          if (runBtn) runBtn.disabled = false;
          return;
        }
        if (data.type === "result") {
          if (timer) { clearTimeout(timer); timer = null; }
          busy = false;
          if (runBtn) { runBtn.disabled = false; runBtn.textContent = "Run program"; }
          var stdout = String(data.stdout || "").slice(0, 30000);
          var stderr = String(data.stderr || "").slice(0, 30000);
          var error = String(data.error || "").slice(0, 2000);
          var actual = normalizeOutput(stdout);
          var checks = info.tests.map(function (test) {
            return { name: test.name, pass: !data.error && actual === normalizeOutput(test.expectedStdout) };
          });
          if (statusEl) statusEl.textContent = "Ready";
          showOutput(stdout, stderr, error, checks);
        }
      });
      function showOutput(stdout, stderr, error, checks) {
        clearOutput();
        if (stdout || stderr || error) {
          outHost = document.createElement("div");
          outHost.style.marginTop = "12px";
          var label = document.createElement("p");
          label.className = "small muted";
          label.style.margin = "0 0 4px";
          label.textContent = "Output";
          var pre = document.createElement("pre");
          pre.setAttribute("aria-live", "polite");
          pre.style.margin = "0";
          pre.style.padding = "12px";
          pre.style.borderRadius = "8px";
          pre.style.background = "var(--surface-sunken, #f4f6f4)";
          pre.style.color = "var(--text, #1d2a2e)";
          pre.style.whiteSpace = "pre-wrap";
          pre.style.overflowX = "auto";
          pre.style.fontFamily = "var(--mono, monospace)";
          pre.style.fontSize = "13px";
          pre.textContent = (stdout || "(no output)") + (stderr ? "\n" + stderr : "") + (error ? "\n" + error : "");
          outHost.appendChild(label);
          outHost.appendChild(pre);
          actions.parentNode.insertBefore(outHost, actions.nextSibling);
        }
        if (checks && checks.length) {
          checksHost = document.createElement("div");
          checksHost.style.marginTop = "10px";
          checksHost.setAttribute("role", "status");
          var allPassed = checks.every(function (c) { return c.pass; });
          var head = document.createElement("p");
          head.style.margin = "0";
          head.style.fontWeight = "700";
          head.textContent = allPassed ? "All checks passed." : "Not there yet.";
          checksHost.appendChild(head);
          var ul = document.createElement("ul");
          ul.className = "small";
          ul.style.margin = "6px 0 0 18px";
          checks.forEach(function (c) {
            var li = document.createElement("li");
            li.textContent = (c.pass ? "✓ " : "✗ ") + c.name;
            ul.appendChild(li);
          });
          checksHost.appendChild(ul);
          actions.parentNode.insertBefore(checksHost, (outHost || actions).nextSibling);
        }
      }
      function startRun() {
        if (busy || !frame || !ready) return;
        busy = true;
        if (runBtn) { runBtn.disabled = true; runBtn.textContent = "Running…"; }
        clearOutput();
        if (statusEl) statusEl.textContent = "Running in the sandbox…";
        frame.contentWindow.postMessage({ type: "run", code: editor ? editor.value : "" }, "*");
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          timer = null;
          busy = false;
          ready = false;
          if (runBtn) { runBtn.disabled = false; runBtn.textContent = "Run program"; }
          if (statusEl) statusEl.textContent = "The sandboxed runtime failed.";
          if (frame) { frame.remove(); frame = null; }
          showOutput("", "", "The program ran for more than " + Math.round((info.timeoutMs || 12000) / 1000) + " seconds and was stopped.", []);
        }, info.timeoutMs || 12000);
      }
      if (runBtn) {
        runBtn.addEventListener("click", function () {
          if (busy) return;
          if (!frame || !ready) {
            pendingRun = true;
            if (!frame) makeFrame();
            if (runBtn) runBtn.disabled = true;
            if (statusEl) statusEl.textContent = "Loading the sandboxed Python runtime…";
            return;
          }
          startRun();
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          if (editor) editor.value = info.starterCode || "";
          busy = false;
          pendingRun = false;
          clearOutput();
          if (runBtn) { runBtn.disabled = false; runBtn.textContent = "Run program"; }
          if (statusEl) statusEl.textContent = ready ? "Ready" : "Run to load the sandboxed Python runtime.";
        });
      }
    }
  }

  // ── Language chooser with the cached per-language dictionary chunk ─────────
  var RTL = { ar: true, ur: true, fa: true };
  // Languages with translated lesson text (English is the reference set).
  // Mirrors TRANSLATED_LESSON_LANGS in lib/i18n-core.ts; verify-engines holds
  // the two lists equal. The plain lesson page has no claims module, so it
  // fills the footer's published counts from this list and the picker's draft
  // group.
  var FOOTER_TRANSLATED_LANGS = ["sw", "fr", "pt", "es", "ar", "hi", "bn", "ha", "am", "id", "vi"];
  var NAV_KEYS = {
    "/concepts": "pack.lessonsTitle",
    "/curriculum": "nav.currTitle",
    "/teacher": "nav.teach",
    "/access": "nav.accessTitle",
    "/help": "nav.help",
    "/offline": "nav.offlineTitle",
    "/about": "nav.about",
    "/solve": "nav.solve",
    "/dashboard": "nav.home",
    "/learn": "nav.learn",
    "/papers": "nav.papers",
    "/progress": "prog.nav",
    "/mind": "mm.yourKnowledge",
    "/projects": "proj.eyebrow",
    "/account": "acct.title",
  };
  function translateUi(dict) {
    if (!dict) return;
    $$(".sidebar a, .bottomnav a").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var key = NAV_KEYS[href];
      if (!key || !dict[key]) return;
      var svg = $("svg", a);
      if (svg) {
        var spans = $$("span", a).filter(function (span) { return !$("svg", span); });
        var target = spans.length ? spans[spans.length - 1] : null;
        if (target) {
          target.textContent = dict[key];
        } else {
          var textNodes = [];
          for (var i = 0; i < a.childNodes.length; i++) {
            var n = a.childNodes[i];
            if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) textNodes.push(n);
          }
          if (textNodes.length) textNodes[textNodes.length - 1].nodeValue = dict[key];
        }
      } else {
        a.textContent = dict[key];
      }
    });
    var select = $("select.lang-compact");
    if (select && dict["common.language"]) select.setAttribute("aria-label", dict["common.language"]);
    var search = $(".topbar-search input");
    if (search && dict["nav.search"]) {
      search.setAttribute("placeholder", dict["nav.search"]);
      search.setAttribute("aria-label", dict["nav.search"]);
    }
    var form = $(".topbar-search");
    if (form && dict["nav.search"]) form.setAttribute("aria-label", dict["nav.search"]);
    var theme = $(".theme-btn");
    if (theme && dict["theme.toggle"]) {
      theme.setAttribute("aria-label", dict["theme.toggle"]);
      theme.setAttribute("title", dict["theme.toggle"]);
    }
    if (dict["nav.more"]) {
      $$(".nav-overflow summary").forEach(function (sum) {
        var textNodes = [];
        for (var i = 0; i < sum.childNodes.length; i++) {
          var n = sum.childNodes[i];
          if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) textNodes.push(n);
        }
        if (textNodes.length) textNodes[textNodes.length - 1].nodeValue = dict["nav.more"];
        if (dict["nav.moreAria"]) sum.setAttribute("aria-label", dict["nav.moreAria"]);
      });
    }
    // Shared header and footer strings. The server renders the shell in English
    // and this script is the only thing that localises it on the plain lesson
    // page, so every visible or spoken label in that shell must be set here.
    var skip = $(".skip-link");
    if (skip && dict["a11y.skip"]) skip.textContent = dict["a11y.skip"];
    var stamp = $(".sidebar-logo .stamp");
    if (stamp && dict["common.free"]) stamp.textContent = dict["common.free"];
    var sidebar = $(".sidebar-nav");
    if (sidebar && dict["nav.mainAria"]) sidebar.setAttribute("aria-label", dict["nav.mainAria"]);
    var bottom = $(".bottomnav");
    if (bottom && dict["nav.bottomAria"]) bottom.setAttribute("aria-label", dict["nav.bottomAria"]);
    var access = $(".access-btn");
    if (access && dict["access.open"]) {
      access.setAttribute("aria-label", dict["access.open"]);
      access.setAttribute("title", dict["access.open"]);
    }
    var footSpans = $$(".footer .container > span");
    if (footSpans.length) {
      if (dict["footer.brand"]) footSpans[0].textContent = "OpenMind — " + dict["footer.brand"];
      if (footSpans[1]) {
        var langCount = $$("select.lang-compact > option").length || 15;
        var draftCount = $$("select.lang-compact optgroup option").length;
        var parts = [
          dict["footer.noAccounts"],
          dict["home.offline"],
          dict["home.languages"] ? dict["home.languages"]
            .replace(/\{languages\}/g, String(langCount))
            .replace(/\{translated\}/g, String(FOOTER_TRANSLATED_LANGS.length))
            .replace(/\{draft\}/g, String(draftCount)) : null
        ].filter(Boolean);
        if (parts.length === 3) footSpans[1].textContent = parts.join(" · ");
      }
    }
  }
  // The language menu's "Draft lessons" group (Hausa, Amharic, Vietnamese) is
  // server-rendered in English and the plain lesson page never hydrates React,
  // so on a Spanish or Arabic lesson it stayed English. These are the same
  // words lib/lesson-ui-i18n.ts uses (draftLessonsLabel / lessonStatusLabel).
  var DRAFT_GROUP = {
    en: "Draft lessons", es: "Lecciones en borrador", fr: "Leçons en brouillon", pt: "Lições em rascunho",
    sw: "Masomo ya rasimu", ar: "دروس مسودة", hi: "मसौदा पाठ", bn: "খসড়া পাঠ", am: "ረቂቅ ትምህርቶች",
    ha: "Darussan farko", id: "Pelajaran draf", vi: "Bài học nháp"
  };
  var DRAFT_WORD = {
    en: "draft lesson", es: "borrador", fr: "brouillon", pt: "rascunho", sw: "rasimu", ar: "مسودة",
    hi: "मसौदा", bn: "খসড়া", am: "ረቂቅ", ha: "rubutu ne na farko", id: "draf", vi: "bản nháp"
  };
  function localizeDraftGroup(code) {
    var group = DRAFT_GROUP[code] ? code : "en";
    var select = $("select.lang-compact");
    if (!select) return;
    var optgroup = select.querySelector("optgroup");
    if (!optgroup) return;
    optgroup.label = DRAFT_GROUP[group];
    $$("option", optgroup).forEach(function (opt) {
      var native = (opt.textContent || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
      opt.textContent = native + " (" + DRAFT_WORD[group] + ")";
    });
  }
  function applyLanguage(code, dir, dict) {
    document.documentElement.lang = code;
    document.documentElement.dir = dir;
    var select = $("select.lang-compact");
    if (select) select.value = code;
    localizeDraftGroup(code);
    if (dict) translateUi(dict);
  }
  async function setLanguage(code) {
    code = String(code || "en");
    if (code === "en" || !/^[a-z]{2}$/.test(code)) {
      applyLanguage("en", "ltr", null);
      scheduleLessonLanguage("en");
      return;
    }
    var dir = RTL[code] ? "rtl" : "ltr";
    var dict = null;
    try {
      var raw = localStorage.getItem("openmind:dict:" + code);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed.at === "number" && parsed.dict && typeof parsed.dict === "object") {
          var stale = navigator.onLine && Date.now() - parsed.at > 30 * 24 * 60 * 60 * 1000;
          if (!stale) dict = parsed.dict;
        }
      }
    } catch (e) { /* corrupt cache: refetch */ }
    if (!dict) {
      try {
        var res = await fetch("/api/lesson-dict/" + encodeURIComponent(code));
        if (res.ok) {
          var json = await res.json();
          if (json && json.dict && typeof json.dict === "object") {
            dict = json.dict;
            try {
              localStorage.setItem("openmind:dict:" + code, JSON.stringify({ at: Date.now(), dict: dict }));
            } catch (e) { /* quota: in-memory dictionary still applies */ }
          }
        }
      } catch (e) { /* offline with no cache: fall back to English */ }
    }
    if (dict) applyLanguage(code, dir, dict);
    else applyLanguage(code === lessonLang ? code : "en", "ltr", null);
    scheduleLessonLanguage(code);
  }
  // ── Recorded audio player (public /concepts pages) ────────────────────────
  // The React player is stripped from the plain lesson page, so the same
  // controls are wired here from data.audioFrames / data.audioLabels. Nothing
  // starts until the learner taps Play.
  function initAudio() {
    var root = $("[data-audio-player]");
    var frames = data.audioFrames || [];
    var labels = data.audioLabels || {};
    if (!root || !frames.length) return;
    var audio = $("[data-audio-el]", root);
    if (!audio) return;
    var lang = root.getAttribute("lang") || lessonLang || "en";
    var eyebrow = $("[data-audio-eyebrow]", root);
    var count = $("[data-audio-count]", root);
    var toggle = $('[data-audio-action="toggle"]', root);
    var back = $('[data-audio-action="back"]', root);
    var all = $('[data-audio-action="all"]', root);
    var next = $('[data-audio-action="next"]', root);
    var finish = $("[data-audio-finish]", root);
    var progress = $("[data-audio-progress]", root);
    var progressFill = $("[data-audio-progress-fill]", root);
    var time = $("[data-audio-time]", root);
    var fallback = $("[data-audio-fallback]", root);
    var caption = $("[data-audio-caption]", root);
    var notation = $("[data-audio-notation]", root);
    var hint = $("[data-audio-hint]", root);
    var icon = $("[data-audio-icon]", root);
    var toggleLabel = $("[data-audio-label]", root);
    var index = 0;
    var playing = false;
    var playAll = false;
    var failed = {};
    var token = 0;
    function fillLabel(template, values) {
      return String(template || "").replace(/\{(\w+)\}/g, function (match, key) {
        return Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match;
      });
    }
    function clock(seconds) {
      if (!isFinite(seconds) || seconds <= 0) return "0:00";
      var whole = Math.floor(seconds);
      return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
    }
    function isFailed() {
      return Boolean(frames[index] && failed[frames[index].id]);
    }
    function updatePlayButton() {
      if (toggle) {
        var playFrame = toggle.getAttribute("data-audio-play-label") || labels.playFrame || "Play this frame";
        var pauseFrame = toggle.getAttribute("data-audio-pause-label") || labels.pauseFrame || "Pause this frame";
        toggle.setAttribute("aria-label", playing ? pauseFrame : playFrame);
      }
      if (icon) icon.textContent = playing ? "❚❚" : "▶";
      if (toggleLabel) toggleLabel.textContent = playing ? (labels.pause || "Pause") : (labels.play || "Play");
      root.setAttribute("data-audio-playing", playing ? "1" : "0");
    }
    function updateSpeakButton() {
      var holder = $("[data-audio-speak]", root);
      if (!holder) return;
      var frame = frames[index] || {};
      var label = labels.readFrame || "Read this frame aloud";
      var btn = $("button", holder);
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "speak-btn with-label";
        btn.innerHTML = '<span aria-hidden="true">🔈</span> <span></span>';
        holder.appendChild(btn);
      }
      btn.setAttribute("data-speak", frame.speech || "");
      btn.setAttribute("data-speak-lang", lang);
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      var span = btn.querySelector("span:last-child");
      if (span) span.textContent = label;
    }
    function updateTime() {
      if (!time) return;
      var dur = isFinite(audio.duration) ? audio.duration : 0;
      var elapsed = isFinite(audio.currentTime) ? audio.currentTime : 0;
      var pct = Math.round(((index + 1) / Math.max(1, frames.length)) * 100);
      time.textContent = fillLabel(labels.timeOf || "{elapsed} of {duration} · {percent}% of the lesson", {
        elapsed: clock(elapsed), duration: clock(dur), percent: pct,
      });
    }
    function applyFrame(autoplay) {
      var frame = frames[index] || {};
      root.setAttribute("data-audio-frame", String(index));
      root.setAttribute("data-audio-total", String(frames.length));
      if (eyebrow) eyebrow.textContent = frame.eyebrow || "";
      var countText = fillLabel(labels.frameOf || "Frame {n} of {total}", { n: index + 1, total: frames.length });
      if (count) count.textContent = countText;
      if (caption) caption.innerHTML = frame.captionHtml || esc(frame.caption || "");
      if (notation) {
        notation.innerHTML = frame.notationHtml || "";
        notation.hidden = !frame.hasNotation;
      }
      if (progress) {
        progress.setAttribute("aria-valuenow", String(index + 1));
        progress.setAttribute("aria-label", countText);
      }
      if (progressFill) progressFill.style.width = Math.round(((index + 1) / Math.max(1, frames.length)) * 100) + "%";
      if (back) back.disabled = index === 0;
      if (next) next.disabled = index >= frames.length - 1;
      if (finish) finish.hidden = index !== frames.length - 1;
      if (hint) hint.textContent = index < frames.length - 1 ? (labels.hintNext || "") : (labels.hintEnd || "");
      if (fallback) fallback.hidden = !isFailed();
      updateSpeakButton();
      audio.src = frame.audio || "";
      try { audio.load(); } catch (e) { /* no media support */ }
      updateTime();
      if (autoplay) {
        var myToken = ++token;
        var p = audio.play();
        if (p && p.catch) p.catch(function () {
          if (myToken !== token) return;
          if (frame.id) failed[frame.id] = true;
          playing = false;
          playAll = false;
          updatePlayButton();
          if (fallback) fallback.hidden = false;
        });
      }
    }
    function speakCurrent() {
      var frame = frames[index];
      var holder = $("[data-audio-speak] button", root);
      if (!frame || !holder) return;
      var spoke = speakText(frame.speech || "", lang);
      if (!spoke) showSpeechFallback(holder);
    }
    if (toggle) toggle.addEventListener("click", function () {
      if (isFailed()) { speakCurrent(); return; }
      if (playing) {
        audio.pause();
        playing = false;
        playAll = false;
        updatePlayButton();
        return;
      }
      playAll = false;
      playing = true;
      updatePlayButton();
      var p = audio.play();
      if (p && p.catch) p.catch(function () {
        if (frames[index]) failed[frames[index].id] = true;
        playing = false;
        playAll = false;
        updatePlayButton();
        if (fallback) fallback.hidden = false;
      });
    });
    if (back) back.addEventListener("click", function () {
      if (index <= 0) return;
      playAll = false; playing = false; updatePlayButton();
      try { audio.pause(); } catch (e) { /* ignore */ }
      index -= 1;
      applyFrame(false);
    });
    if (next) next.addEventListener("click", function () {
      if (index >= frames.length - 1) return;
      playAll = false; playing = false; updatePlayButton();
      try { audio.pause(); } catch (e) { /* ignore */ }
      index += 1;
      applyFrame(false);
    });
    if (all) all.addEventListener("click", function () {
      if (isFailed()) { speakCurrent(); return; }
      if (index >= frames.length - 1) index = 0;
      playAll = true;
      playing = true;
      applyFrame(true);
      updatePlayButton();
    });
    audio.addEventListener("play", function () { playing = true; updatePlayButton(); });
    audio.addEventListener("pause", function () {
      if (!audio.ended) { playing = false; updatePlayButton(); }
    });
    audio.addEventListener("ended", function () {
      if (playAll && index < frames.length - 1) {
        index += 1;
        applyFrame(true);
        return;
      }
      playAll = false; playing = false; updatePlayButton();
    });
    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateTime);
    audio.addEventListener("durationchange", updateTime);
    audio.addEventListener("error", function () {
      if (frames[index]) failed[frames[index].id] = true;
      playing = false; playAll = false;
      updatePlayButton();
      if (fallback) fallback.hidden = false;
    });
    updatePlayButton();
    updateSpeakButton();
    updateTime();
  }

  function initInstructionsAudio() {
    var btn = $("[data-audio-instructions]");
    if (!btn) return;
    var host = btn.closest(".audio-marked") || btn.parentElement;
    var audio = host ? $("[data-audio-instructions-el]", host) : null;
    var fallback = host ? $("[data-audio-instructions-fallback]", host) : null;
    var text = btn.getAttribute("data-instructions-text") || "";
    var pausedLabel = btn.getAttribute("data-label-paused") || "▶ Play the check instructions";
    var playingLabel = btn.getAttribute("data-label-playing") || "❚❚ Pause the instructions";
    var failed = false;
    function setPlaying(on) {
      btn.textContent = on ? playingLabel : pausedLabel;
      btn.setAttribute("data-playing", on ? "1" : "0");
    }
    btn.addEventListener("click", function () {
      if (!audio || failed) {
        var spoke = speakText(text, lessonLang || "en");
        if (!spoke) {
          if (fallback) fallback.hidden = false;
          else showSpeechFallback(btn);
        }
        return;
      }
      if (audio.paused) {
        var p = audio.play();
        if (p && p.then) {
          p.then(function () { setPlaying(true); }).catch(function () {
            failed = true;
            if (fallback) fallback.hidden = false;
            setPlaying(false);
          });
        } else {
          setPlaying(true);
        }
      } else {
        audio.pause();
        setPlaying(false);
      }
    });
    if (audio) {
      audio.addEventListener("ended", function () { setPlaying(false); });
      audio.addEventListener("pause", function () { setPlaying(false); });
      audio.addEventListener("error", function () {
        failed = true;
        if (fallback) fallback.hidden = false;
        setPlaying(false);
      });
    }
  }

  // ── Device reading checkpoint (public /concepts pages) ────────────────────
  // The React card (#device-progress, components/public-lesson-progress.tsx)
  // returns null until its effect has read localStorage, and the plain lesson
  // page is a static render with no React runtime — so that card never reached
  // a learner on /concepts: opening a lesson was not recorded in
  // "openmind:public-progress:v1" and there was no "Mark lesson read" control,
  // which left the home page's "continue where you left off" with nothing to
  // show for reading alone. This wires the same storage contract in the plain
  // client: record the visit, offer the reading checkpoint (the learner's own
  // tick, never a mastery score), and leave a damaged or unavailable record
  // untouched — exactly as lib/public-progress.ts does.
  function initProgress() {
    if (!conceptId) return;
    var KEY = "openmind:public-progress:v1";
    function readRecord() {
      var raw;
      try { raw = localStorage.getItem(KEY); } catch (e) { return { status: "unavailable" }; }
      if (raw == null) return { status: "empty", rec: { version: 1, updatedAt: Date.now(), lessons: {}, lastConceptId: null } };
      var rec = null;
      try { rec = JSON.parse(raw); } catch (e) { rec = null; }
      if (!rec || typeof rec !== "object" || rec.version !== 1 || !rec.lessons || typeof rec.lessons !== "object" || Array.isArray(rec.lessons)) {
        return { status: "corrupt" };
      }
      return { status: "ok", rec: rec };
    }
    function save(rec) {
      try { localStorage.setItem(KEY, JSON.stringify(rec)); return true; } catch (e) { return false; }
    }
    function stampVisit() {
      var read = readRecord();
      if (read.status !== "ok" && read.status !== "empty") return read;
      var rec = read.rec;
      var now = Date.now();
      var prev = rec.lessons[conceptId] && typeof rec.lessons[conceptId] === "object" ? rec.lessons[conceptId] : null;
      rec.lessons[conceptId] = Object.assign({}, prev || {}, {
        visitedAt: prev && typeof prev.visitedAt === "number" ? prev.visitedAt : now,
        completedAt: prev && typeof prev.completedAt === "number" ? prev.completedAt : null
      });
      rec.lastConceptId = conceptId;
      rec.updatedAt = now;
      if (!save(rec)) return { status: "unavailable" };
      window.dispatchEvent(new Event("openmind:public-progress"));
      return { status: "ok", rec: rec };
    }
    function setComplete(done) {
      var read = readRecord();
      if (read.status !== "ok") return read;
      var rec = read.rec;
      var now = Date.now();
      var prev = rec.lessons[conceptId] && typeof rec.lessons[conceptId] === "object" ? rec.lessons[conceptId] : { visitedAt: now, completedAt: null };
      rec.lessons[conceptId] = Object.assign({}, prev, {
        visitedAt: prev.visitedAt == null ? now : prev.visitedAt,
        completedAt: done ? now : null
      });
      rec.lastConceptId = conceptId;
      rec.updatedAt = now;
      if (!save(rec)) return { status: "unavailable" };
      window.dispatchEvent(new Event("openmind:public-progress"));
      return { status: "ok", rec: rec };
    }
    var first = stampVisit();
    // Corrupt or blocked storage: render nothing and change nothing. The home
    // and catalogue cards own the damaged-record explanation and reset.
    if (first.status !== "ok") return;
    var eyebrowText = tr("On this device",
      "على هذا الجهاز", "इस डिवाइस पर", "এই ডিভাইসে", "A wannan na'urar", "በዚህ መሣሪያ ላይ", "Di perangkat ini", "Trên thiết bị này");
    var savedText = tr("This lesson is saved as opened on this device. Mark it read when you finish.",
      "يُحفظ هذا الدرس كمفتوح على هذا الجهاز. علّمه كمقروء عند الانتهاء.",
      "यह पाठ इस डिवाइस पर खोला गया के रूप में सहेजा जाता है। समाप्त होने पर इसे पढ़ा हुआ चिह्नित करें।",
      "এই পাঠটি এই ডিভাইসে খোলা হিসেবে সংরক্ষিত হয়। শেষ হলে এটিকে পঠিত হিসেবে চিহ্নিত করুন।",
      "Ana ajiye wannan darasi a matsayin wanda aka buɗe a wannan na'urar. Ka yi masa alama a matsayin wanda aka karanta idan ka gama.",
      "ይህ ትምህርት በዚህ መሣሪያ ላይ እንደተከፈተ ይቀመጣል። ሲጨርሱ እንደተነበበ ምልክት ያድርጉበት።",
      "Pelajaran ini disimpan sebagai sudah dibuka di perangkat ini. Tandai sudah dibaca setelah selesai.",
      "Bài học này được lưu là đã mở trên thiết bị này. Đánh dấu đã đọc khi bạn hoàn tất.");
    var doneText = tr("You marked this lesson as read. That is a reading checkpoint, not a mastery score.",
      "علّمت هذا الدرس كمقروء. هذه علامة قراءة، وليست درجة إتقان.",
      "आपने इस पाठ को पढ़ा हुआ चिह्नित किया है। यह पढ़ने का निशान है, महारत का अंक नहीं।",
      "আপনি এই পাঠটিকে পঠিত হিসেবে চিহ্নিত করেছেন। এটি পড়ার একটি চিহ্ন, দক্ষতার নম্বর নয়।",
      "Ka yi wa wannan darasi alama a matsayin wanda aka karanta. Wannan alamar karatu ce, ba maki na ƙwarewa ba.",
      "ይህን ትምህርት እንደተነበበ ምልክት አድርገዋል። ይህ የንባብ ምልክት ነው፣ የብቃት ነጥብ አይደለም።",
      "Anda menandai pelajaran ini sudah dibaca. Ini penanda bacaan, bukan nilai penguasaan.",
      "Bạn đã đánh dấu bài học này là đã đọc. Đây là mốc đọc, không phải điểm thành thạo.");
    var markText = tr("Mark lesson read",
      "علّم الدرس كمقروء", "पाठ को पढ़ा हुआ चिह्नित करें", "পাঠটিকে পঠিত হিসেবে চিহ্নিত করুন", "Yi darasi alama a matsayin an karanta",
      "ትምህርቱን እንደተነበበ ምልክት ያድርጉ", "Tandai pelajaran sudah dibaca", "Đánh dấu bài học đã đọc");
    var clearText = tr("Clear reading checkpoint",
      "إزالة علامة القراءة", "पढ़ने का निशान हटाएँ", "পড়ার চিহ্ন মুছুন", "Cire alamar karatu",
      "የንባብ ምልክቱን ያጥፉ", "Hapus penanda bacaan", "Xóa mốc đã đọc");
    var section = document.createElement("section");
    section.id = "device-progress";
    section.className = "card soft public-device-progress";
    section.setAttribute("aria-label", eyebrowText);
    var row = document.createElement("div");
    row.className = "public-device-progress-row";
    var copy = document.createElement("div");
    var eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.style.margin = "0";
    eyebrow.textContent = eyebrowText;
    var statusLine = document.createElement("p");
    statusLine.className = "small";
    statusLine.setAttribute("role", "status");
    statusLine.setAttribute("aria-live", "polite");
    statusLine.style.margin = "6px 0 0";
    var actions = document.createElement("div");
    actions.className = "public-device-progress-actions";
    var button = document.createElement("button");
    button.type = "button";
    copy.appendChild(eyebrow);
    copy.appendChild(statusLine);
    actions.appendChild(button);
    row.appendChild(copy);
    row.appendChild(actions);
    section.appendChild(row);
    function paint(rec) {
      var entry = rec.lessons[conceptId] || {};
      var done = typeof entry.completedAt === "number";
      statusLine.textContent = done ? doneText : savedText;
      button.className = done ? "btn ghost small" : "btn small";
      button.textContent = done ? clearText : markText;
      button.setAttribute("data-progress-action", done ? "clear" : "mark-read");
    }
    button.addEventListener("click", function () {
      var done = button.getAttribute("data-progress-action") === "clear";
      var next = setComplete(!done);
      if (next.status === "ok") paint(next.rec);
    });
    paint(first.rec);
    var main = document.querySelector("main") || document.body;
    var sections = main.querySelectorAll(":scope > section");
    var last = sections.length ? sections[sections.length - 1] : null;
    // Before the closing "keep learning" card when there is one (the order the
    // React page uses); otherwise at the end of the lesson.
    if (last && /margin-top/.test(last.getAttribute("style") || "")) main.insertBefore(section, last);
    else main.appendChild(section);
  }

  function initLanguage() {
    var select = $("select.lang-compact");
    if (!select) return;
    // A concept with a Hausa draft gets a lesson-only Hausa choice. Hausa is
    // not one of the 15 interface dictionaries, so it is added here rather
    // than to the global interface language list.
    if (hasHausa && !select.querySelector('option[value="ha"]')) {
      var haOption = document.createElement("option");
      haOption.value = "ha";
      haOption.textContent = "Hausa";
      select.appendChild(haOption);
    }
    // An Amharic draft gets the same lesson-only choice. The 15 interface
    // dictionaries are not changed.
    if (hasAmharic && !select.querySelector('option[value="am"]')) {
      var amOption = document.createElement("option");
      amOption.value = "am";
      amOption.textContent = "አማርኛ";
      select.appendChild(amOption);
    }
    // An Indonesian draft gets the same lesson-only choice. The 15 interface
    // dictionaries are not changed.
    if (hasIndonesian && !select.querySelector('option[value="id"]')) {
      var idOption = document.createElement("option");
      idOption.value = "id";
      idOption.textContent = "Bahasa Indonesia";
      select.appendChild(idOption);
    }
    // A Vietnamese draft gets the same lesson-only choice. The 15 interface
    // dictionaries are not changed.
    if (hasVietnamese && !select.querySelector('option[value="vi"]')) {
      var viOption = document.createElement("option");
      viOption.value = "vi";
      viOption.textContent = "Tiếng Việt";
      select.appendChild(viOption);
    }
    select.addEventListener("change", function () {
      var code = select.value || "en";
      try { localStorage.setItem("openmind:lang", code); } catch (e) { /* blocked */ }
      setLanguage(code);
    });
    var stored = null;
    try { stored = localStorage.getItem("openmind:lang"); } catch (e) { /* blocked */ }
    var urlLang = null;
    try { urlLang = new URLSearchParams(window.location.search).get("lang"); } catch (e) { /* no URL */ }
    // An explicit ?lang= wins over the stored preference; otherwise the stored
    // preference wins. A draft document must also declare its own lang even when
    // the learner has never opened the language menu.
    var initial = urlLang === "sw" || urlLang === "fr" || urlLang === "pt" || urlLang === "es" || urlLang === "ar" || urlLang === "hi" || urlLang === "bn" || urlLang === "ha" || urlLang === "am" || urlLang === "id" || urlLang === "vi" || urlLang === "en" ? urlLang : (stored || "en");
    if (initial !== "en") setLanguage(initial);
    else applyLanguage("en", "ltr", null);
  }

  // ── Theme toggle (same storage key as the rest of the app) ─────────────────
  // The plain lesson page strips the React shell, so the floating access
  // button ("How should OpenMind teach you?") had no handler and did nothing.
  // Send it to the reading settings page, which is where its options live.
  function initAccess() {
    var btn = $(".access-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      window.location.href = "/access";
    });
  }

  function initTheme() {
    var btn = $(".theme-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      var next = isDark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("openmind:theme", next); } catch (e) { /* blocked */ }
    });
  }

  // The server-rendered attempt-first controls do not carry the marker attribute
  // the delegated handler listens for; add it before wiring input events.
  $$(".attempt-first").forEach(function (el) {
    var btn = $("button", el);
    if (btn && !btn.hasAttribute("data-attempt-check")) btn.setAttribute("data-attempt-check", "1");
  });

  // ── Self-check checklist (constructed-response) ───────────────────────────
  // The server renders the checklist, count and hidden model answer; this
  // wires the tick count and the reveal button on the plain public lesson.
  function initSelfCheck() {
    function refresh(sc) {
      var boxes = $$('[data-self-check] input[type="checkbox"]', sc);
      var count = $("[data-self-check-count]", sc);
      if (!count) return;
      var n = 0;
      boxes.forEach(function (b) { if (b.checked) n += 1; });
      var tpl = count.getAttribute("data-count-template") || "{n} of " + boxes.length + " criteria ticked";
      count.textContent = tpl.replace("{n}", String(n));
    }
    document.addEventListener("change", function (e) {
      var t = e.target;
      if (!t || !t.closest || !t.matches || !t.matches('[data-self-check] input[type="checkbox"]')) return;
      var sc = t.closest("[data-self-check]");
      if (sc) refresh(sc);
    });
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var btn = t.closest("[data-self-check-show]");
      if (!btn) return;
      var sc = btn.closest("[data-self-check]");
      if (!sc) return;
      var model = $("[data-self-check-model]", sc);
      if (model) model.style.display = "";
      btn.style.display = "none";
    });
  }

  initSelfCheck();
  initStudio();
  initAssessment();
  initAudio();
  initInstructionsAudio();
  initProgress();
  initLanguage();
  initAccess();
  initTheme();
})();
