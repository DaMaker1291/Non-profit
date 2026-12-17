import Link from "next/link";
import type { ReactNode } from "react";
import type { AuthoredLesson } from "@/lib/lesson-contract";
import { AssessmentBlock } from "./authored-assessment";
import { AuthoredLessonTeaching } from "./authored-lesson-teaching";
import { LessonFigure } from "./lesson-figure";
import { FormulaPanel } from "./formula-panel";
import { lessonScope, lessonSections } from "@/lib/lesson-timing";
import { clientAssessmentView } from "@/lib/lesson-assessment";
import AttemptFirst from "./attempt-first";
import { lessonStatusLabel, lessonUi } from "@/lib/lesson-ui-i18n";

// THE AUTHORED LESSON, RENDERED.
//
// This is the read stage's second half for the concepts that have a lesson
// meeting openmind.lesson/1.0. It shows the parts an assembled plan cannot
// have: a prior-knowledge check, misconception corrections with the reasoning
// behind them, guided practice with a hint per item, an independent assessment
// with marking criteria, a transfer challenge, spaced retrieval, and the
// lesson's own provenance and review status.
//
// TWO RULES ARE BUILT INTO THE MARKUP:
//   1. An answer key is behind a disclosure a learner chooses to open, never
//      printed beside the question. A key on the screen is a key one mistaken
//      call can leak, and it is also the fastest way to stop a learner thinking.
//   2. The review status is printed, not implied. A lesson nobody has reviewed
//      says so, in the same place a learner reads what it teaches. The content
//      strategy's ladder must not be claimed silently.
//
// English-only on purpose. The contract carries per-language translation
// records, and none exists yet, so this component is rendered only when the
// learner's teaching language is English — a French heading above English
// teaching is the failure mode this avoids.
export function AuthoredLessonReading({
  lesson,
  learnerId = null,
  anonymous = false,
  complete = false,
  showObjectives = true,
  compact = false,
  only,
  language = "en",
  nextHref,
  nextTitle,
}: {
  lesson: AuthoredLesson;
  /** Present when someone is signed in on this device. Without it an assessment
   *  can be read but not recorded, and the item says so rather than pretending
   *  a measurement happened. */
  learnerId?: string | null;
  /** TRUE only on the public lesson page. The assessment lazily creates the
   *  same anonymous profile `/try` uses on the first submission, so a visitor
   *  gets a real server-marked verdict instead of a reveal-only model answer. */
  anonymous?: boolean;
  /** TRUE only on the public lesson page. The interactive page renders the
   *  introduction, explanation and worked examples beside its own live worked
   *  example and learning map, so it must not render them a second time here. A
   *  public reader has none of that scaffolding, and without this flag the page
   *  opened on objectives and closed on an assessment — a fragment, not the
   *  lesson the hub promised. */
  complete?: boolean;
  /** FALSE on the interactive lesson page, which already states the plan's
   *  objective above this component. Rendering the authored objectives there
   *  too printed "By the end you can" twice — the repetition the usability test
   *  named. The public lesson keeps them: it has no plan header. */
  showObjectives?: boolean;
  /** TRUE on the page that already carries the whole lesson. The reference
   *  sections — what the idea looks like, the transfer challenge, spaced
   *  retrieval, the summary and the provenance — then sit behind their own
   *  visible headings instead of adding several thousand pixels below the
   *  teaching. Nothing is removed: each heading names what it holds and the
   *  count, and one tap opens it. The sections the learner must MEET in order
   *  (prior knowledge, the wrong moves, guided practice, the check) stay open. */
  compact?: boolean;
  /** Shown with a passing marked-check result, when a next lesson exists. */
  nextHref?: string;
  nextTitle?: string;
  /** Render ONLY these section ids. The read is stepped (`components/lesson-steps`),
   *  so one step has to carry the prior-knowledge checks, another the picture
   *  blocks, another the wrong moves, another the check. With `only` set the
   *  overview and the print/teacher bar are not repeated on every step. */
  only?: string[];
  /** The language of the lesson text and its chrome. Defaults to English so
   *  every existing caller is unchanged. */
  language?: string;
}) {
  const ui = lessonUi(language);
  const scope = lessonScope(lesson);
  const sections = lessonSections(lesson, complete, showObjectives);
  // Arabic contents links read in Arabic while the section ids stay unchanged;
  // other lesson languages keep the existing English link labels.
  const AR_SECTION_LABELS: Record<string, string> = {
    "lesson-objectives": "ما يعلّمه هذا الدرس",
    "lesson-start": "ابدأ هنا",
    "lesson-explanation": "الفكرة خطوة بخطوة",
    "lesson-examples": "أمثلة محلولة",
    "lesson-prior": "قبل أن تبدأ",
    "lesson-representations": "كيف تبدو الفكرة",
    "lesson-misconceptions": "الخطوة الخاطئة ولماذا تفشل",
    "lesson-guided": "لنقم بهذه معًا",
    "lesson-assessment": "بنفسك",
    "lesson-transfer": "في موضع آخر",
    "lesson-retrieval": "عُد إلى هذه لاحقًا",
    "lesson-summary": "ثلاثة أشياء تحتفظ بها",
    "lesson-about": "عن هذا الدرس",
  };
  const AR_WHEN: Record<string, string> = {
    "next-day": "اليوم التالي",
    "week-later": "بعد أسبوع",
    "month-later": "بعد شهر",
  };
  const HI_SECTION_LABELS: Record<string, string> = {
    "lesson-objectives": "इस पाठ में क्या सिखाया गया है",
    "lesson-start": "यहाँ से शुरू करें",
    "lesson-explanation": "विचार, कदम दर कदम",
    "lesson-examples": "हल किए उदाहरण",
    "lesson-prior": "शुरू करने से पहले",
    "lesson-representations": "विचार कैसा दिखता है",
    "lesson-misconceptions": "गलत कदम, और वह क्यों विफल होता है",
    "lesson-guided": "आइए इन्हें साथ में करें",
    "lesson-assessment": "स्वयं करें",
    "lesson-transfer": "कहीं और",
    "lesson-retrieval": "इन पर बाद में लौटें",
    "lesson-summary": "याद रखने की तीन बातें",
    "lesson-about": "इस पाठ के बारे में",
  };
  const HI_WHEN: Record<string, string> = {
    "next-day": "अगले दिन",
    "week-later": "एक सप्ताह बाद",
    "month-later": "एक महीने बाद",
  };
  const BN_SECTION_LABELS: Record<string, string> = {
    "lesson-objectives": "এই পাঠে কী শেখানো হয়েছে",
    "lesson-start": "এখান থেকে শুরু করুন",
    "lesson-explanation": "ভাবটি, ধাপে ধাপে",
    "lesson-examples": "সমাধান করা উদাহরণ",
    "lesson-prior": "শুরুর আগে",
    "lesson-representations": "ভাবটি কেমন দেখায়",
    "lesson-misconceptions": "ভুল ধাপ, আর তা কেন ব্যর্থ হয়",
    "lesson-guided": "চলুন এগুলো একসঙ্গে করি",
    "lesson-assessment": "নিজে করুন",
    "lesson-transfer": "অন্য জায়গায়",
    "lesson-retrieval": "পরে এগুলিতে ফিরে আসুন",
    "lesson-summary": "মনে রাখার কথা",
    "lesson-about": "এই পাঠ সম্পর্কে",
  };
  const BN_WHEN: Record<string, string> = {
    "next-day": "পরের দিন",
    "week-later": "এক সপ্তাহ পরে",
    "month-later": "এক মাস পরে",
  };
  const AM_SECTION_LABELS: Record<string, string> = {
    "lesson-objectives": "ይህ ትምህርት የሚያስተምረው",
    "lesson-start": "ከዚህ ይጀምሩ",
    "lesson-explanation": "ሐሳቡ ደረጃ በደረጃ",
    "lesson-examples": "የተሰሩ ምሳሌዎች",
    "lesson-prior": "ከመጀመርዎ በፊት",
    "lesson-representations": "ሐሳቡ እንዴት እንደሚታይ",
    "lesson-misconceptions": "ትክክል ያልሆነው እርምጃና ለምን እንደሚክስ",
    "lesson-guided": "እነዚህን አብረን እናድርግ",
    "lesson-assessment": "በራስዎ ያድርጉ",
    "lesson-transfer": "በሌላ ቦታ",
    "lesson-retrieval": "ከዘገየ በኋላ ወደ እነዚህ ይመለሱ",
    "lesson-summary": "ሦስት ዋና ነጥቦች",
    "lesson-about": "ስለዚህ ትምህርት",
  };
  const AM_WHEN: Record<string, string> = {
    "next-day": "በሚቀጥለው ቀን",
    "week-later": "ከአንድ ሳምንት በኋላ",
    "month-later": "ከአንድ ወር በኋላ",
  };
  const ID_SECTION_LABELS: Record<string, string> = {
    "lesson-objectives": "Apa yang diajarkan pelajaran ini",
    "lesson-start": "Mulai di sini",
    "lesson-explanation": "Gagasan, langkah demi langkah",
    "lesson-examples": "Contoh yang dikerjakan",
    "lesson-prior": "Sebelum mulai",
    "lesson-representations": "Bentuk gagasannya",
    "lesson-misconceptions": "Langkah yang salah, dan mengapa itu gagal",
    "lesson-guided": "Mari kerjakan bersama",
    "lesson-assessment": "Kerjakan sendiri",
    "lesson-transfer": "Di tempat lain",
    "lesson-retrieval": "Kembali ke ini nanti",
    "lesson-summary": "Tiga hal yang perlu diingat",
    "lesson-about": "Tentang pelajaran ini",
  };
  const ID_WHEN: Record<string, string> = {
    "next-day": "Hari berikutnya",
    "week-later": "Seminggu kemudian",
    "month-later": "Sebulan kemudian",
  };
  const VI_SECTION_LABELS: Record<string, string> = {
    "lesson-objectives": "Bài học này dạy những gì",
    "lesson-start": "Bắt đầu tại đây",
    "lesson-explanation": "Ý tưởng, từng bước một",
    "lesson-examples": "Ví dụ đã giải",
    "lesson-prior": "Trước khi bắt đầu",
    "lesson-representations": "Hình dung ý tưởng",
    "lesson-misconceptions": "Bước làm sai, và vì sao nó thất bại",
    "lesson-guided": "Cùng làm những bài này",
    "lesson-assessment": "Tự làm một mình",
    "lesson-transfer": "Ở nơi khác",
    "lesson-retrieval": "Quay lại những bài này sau",
    "lesson-summary": "Ba điều cần nhớ",
    "lesson-about": "Về bài học này",
  };
  const VI_WHEN: Record<string, string> = {
    "next-day": "Ngày hôm sau",
    "week-later": "Một tuần sau",
    "month-later": "Một tháng sau",
  };
  const HA_SECTION_LABELS: Record<string, string> = {
    "lesson-objectives": "Abin da wannan darasi ya koyar",
    "lesson-start": "Fara a nan",
    "lesson-explanation": "Wannan ra'ayi, mataki-mataki",
    "lesson-examples": "Misalan da aka warware",
    "lesson-prior": "Kafin ka fara",
    "lesson-representations": "Yadda ra'ayin yake kama",
    "lesson-misconceptions": "Kuskuren mataki, da dalilin da ya sa yake gazawa",
    "lesson-guided": "Mu yi wadannan tare",
    "lesson-assessment": "Yi da kanka",
    "lesson-transfer": "Wani wuri",
    "lesson-retrieval": "Ka dawo wadannan daga baya",
    "lesson-summary": "Abubuwa uku da za ka rike",
    "lesson-about": "Game da wannan darasi",
  };
  const HA_WHEN: Record<string, string> = {
    "next-day": "Washegari",
    "week-later": "Bayan mako guda",
    "month-later": "Bayan wata guda",
  };
  const sectionLabel = (section: { id: string; label: string }) =>
    language === "ar"
      ? AR_SECTION_LABELS[section.id] ?? section.label
      : language === "hi"
        ? HI_SECTION_LABELS[section.id] ?? section.label
        : language === "bn"
          ? BN_SECTION_LABELS[section.id] ?? section.label
          : language === "ha"
            ? HA_SECTION_LABELS[section.id] ?? section.label
            : language === "am"
              ? AM_SECTION_LABELS[section.id] ?? section.label
            : language === "id"
              ? ID_SECTION_LABELS[section.id] ?? section.label
            : language === "vi"
              ? VI_SECTION_LABELS[section.id] ?? section.label
              : section.label;
  const retrievalWhen = (when: string) =>
    language === "ar"
      ? AR_WHEN[when] ?? when
      : language === "hi"
        ? HI_WHEN[when] ?? when
        : language === "bn"
          ? BN_WHEN[when] ?? when
          : language === "ha"
            ? HA_WHEN[when] ?? when
            : language === "am"
              ? AM_WHEN[when] ?? when
            : language === "id"
              ? ID_WHEN[when] ?? when
            : language === "vi"
              ? VI_WHEN[when] ?? when
              : when.replace("-", " ");
  const show = (id: string) => !only || only.includes(id);
  const attemptLabels = language === "es" ? {
    hintLabel: "Una pista, no la respuesta",
    yourAnswerLabel: "Tu respuesta",
    compareLabel: "Compara tu razonamiento con esto. Aquí no se califica ni se registra nada.",
    ifRightLabel: "Si tu respuesta coincide",
    ifNotLabel: "Si no coincide",
  } : language === "pt" ? {
    hintLabel: "Uma dica, não a resposta",
    yourAnswerLabel: "Sua resposta",
    compareLabel: "Compare com isto. Nada aqui é avaliado nem registrado.",
    ifRightLabel: "Se sua resposta corresponder",
    ifNotLabel: "Se ela não corresponder",
  } : language === "fr" ? {
    hintLabel: "Un indice, pas la réponse",
    yourAnswerLabel: "Ta réponse",
    compareLabel: "Compare avec ceci. Rien n'est noté ni enregistré.",
    ifRightLabel: "Si ta réponse correspond",
    ifNotLabel: "Si elle ne correspond pas",
  } : language === "ar" ? {
    hintLabel: "تلميح، ليس الإجابة",
    yourAnswerLabel: "إجابتك",
    compareLabel: "قارن حلك بهذا. لا شيء هنا يُصحَّح أو يُسجَّل.",
    ifRightLabel: "إذا طابقت إجابتك",
    ifNotLabel: "إذا لم تطابق",
  } : language === "hi" ? {
    hintLabel: "संकेत, उत्तर नहीं",
    yourAnswerLabel: "आपका उत्तर",
    compareLabel: "अपना काम इससे मिलाइए। यहाँ कुछ भी अंकित या दर्ज नहीं होता।",
    ifRightLabel: "अगर आपका उत्तर मेल खाता है",
    ifNotLabel: "अगर मेल नहीं खाता",
  } : language === "bn" ? {
    hintLabel: "সংকেত, উত্তর নয়",
    yourAnswerLabel: "আপনার উত্তর",
    compareLabel: "নিজের কাজের সঙ্গে এটি মিলিয়ে দেখুন। এখানে কিছুই নম্বর দেওয়া বা নথিভুক্ত হয় না।",
    ifRightLabel: "উত্তর মিলে গেলে",
    ifNotLabel: "না মিললে",
  } : language === "ha" ? {
    hintLabel: "Shawara, ba amsar ba",
    yourAnswerLabel: "Amsarka",
    compareLabel: "Kwatanta aikinka da wannan. Babu abin da ake yi wa alama ko rubutawa a nan.",
    ifRightLabel: "Idan amsarka ta dace",
    ifNotLabel: "Idan ba ta dace ba",
  } : language === "id" ? {
    hintLabel: "Petunjuk, bukan jawaban",
    yourAnswerLabel: "Jawaban Anda",
    compareLabel: "Bandingkan pekerjaan Anda dengan ini. Tidak ada yang dinilai atau dicatat di sini.",
    ifRightLabel: "Jika jawaban Anda cocok",
    ifNotLabel: "Jika tidak cocok",
  } : language === "vi" ? {
    hintLabel: "Gợi ý, không phải đáp án",
    yourAnswerLabel: "Câu trả lời của bạn",
    compareLabel: "So sánh bài làm của bạn với nội dung này. Không có gì được chấm hay ghi lại ở đây.",
    ifRightLabel: "Nếu câu trả lời của bạn khớp",
    ifNotLabel: "Nếu không khớp",
  } : language === "am" ? {
    hintLabel: "ጥቆማ፣ መልስ አይደለም",
    yourAnswerLabel: "መልስዎ",
    compareLabel: "ሥራዎን ከዚህ ጋር ያወዳድሩ። እዚህ ምንም አይመዘንም አይመዘገብም።",
    ifRightLabel: "መልስዎ ከተመሳሰለ",
    ifNotLabel: "ካልተመሳሰለ",
  } : {};
  const attemptDir = language === "ar" ? "auto" : undefined;
  return (
    <div className="authored-lesson" data-contract={lesson.contract} lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      {/* ONE OVERVIEW, BEFORE THE WORK. Time is measured from the lesson's own
          text and rounded to five minutes, so it is a planning aid rather than
          invented precision. Review status is one compact line here; the full
          provenance stays in About this lesson at the end. */}
      {!only && (
      <section className="card soft" aria-label={ui.overview} style={{ marginBottom: 18 }}>
        <p className="eyebrow" style={{ margin: 0 }}>{ui.overview}</p>
        <p className="small" style={{ margin: "8px 0 4px" }}>
          {/* THE READING AND THE ANSWERING ARE DIFFERENT COSTS, AND THE SECOND
              ONE IS THE REASON THE FIRST MATTERS. "About 30 minutes" was printed
              on a 5,300-word lesson, which is over twenty minutes of reading
              alone at a careful pace plus the practice — the estimate was not
              wrong so much as unreadable, because a learner could not tell what
              the number included. The word count is the measured part, so it is
              printed; the minutes stay approximate and say what they add up. */}
          <strong>{ui.aboutMinutes(scope.minutes)}</strong>{" "}
          <span className="muted">
            {ui.wordsToRead(scope.words.toLocaleString("en-GB"))}
            · {ui.sections(sections.length)})
          </span>
        </p>
        <p className="small muted" style={{ margin: 0 }}>
          {lessonStatusLabel(lesson.declaredStatus, language)} ·{" "}
          {lesson.reviews.length === 0
            ? ui.noReview
            : ui.reviewCount(lesson.reviews.length)}
        </p>
        {sections.length > 3 && (
          <details style={{ marginTop: 8 }}>
            <summary className="small disclosure-row">{ui.contents}</summary>
            <nav aria-label={ui.lessonSections}>
              <ol className="small" style={{ margin: "6px 0 0", paddingInlineStart: 18 }}>
                {sections.map((section) => (
                  <li key={section.id} style={{ marginTop: 4 }}>
                    <a href={`#${section.id}`}>{sectionLabel(section)}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>
        )}
      </section>
      )}
      {/* The same lesson in the forms a low-resource classroom can actually
          use. Print is answer-free; the teacher-led route is the one that
          carries answer notes, so it asks for a teaching account. */}
      {!only && (
      <nav className="card soft" aria-label={ui.printable} style={{ marginBottom: 18, display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Link className="btn secondary" href={`/print/${lesson.subject}/${lesson.conceptId}`}>{ui.printable}</Link>
        <Link className="btn ghost" href={`/teach/${lesson.subject}/${lesson.conceptId}`}>{ui.teacher}</Link>
      </nav>
      )}
      {showObjectives && lesson.objectives.length > 0 && (
        <section id="lesson-objectives" className="card" style={{ marginBottom: 18 }} aria-label={ui.objectives}>
          <p className="eyebrow" style={{ margin: 0 }}>{ui.objectives}</p>
          <ul className="reading" style={{ marginTop: 10, marginBottom: 0 }}>
            {lesson.objectives.map((objective) => (
              <li key={objective.statement}>{objective.statement}</li>
            ))}
          </ul>
        </section>
      )}

      {show("lesson-prior") && lesson.priorKnowledge.check.length > 0 && (
        <section id="lesson-prior" className="card" style={{ marginBottom: 18 }} aria-label={ui.before}>
          <p className="eyebrow" style={{ margin: 0 }}>{ui.before}</p>
          <p className="reading lesson-text" style={{ marginTop: 10 }}>
            {ui.priorIntro}
          </p>
          {lesson.priorKnowledge.check.map((check) => (
            <div key={check.id} style={{ marginTop: 10 }}>
              {/* AN ATTEMPT BEFORE THE ANSWER. This was a disclosure, so the
                  check could be read instead of tried. See
                  components/attempt-first.tsx for why it records nothing. */}
              <AttemptFirst
                id={check.id}
                prompt={check.question}
                answer={check.answer}
                {...attemptLabels}
                dir={attemptDir}
                checkLabel={ui.checkMyAnswer}
                answerLabel={ui.theAnswer}
              />
            </div>
          ))}
        </section>
      )}

      {complete && <AuthoredLessonTeaching lesson={lesson} language={language} />}

      {/* NOT `lesson-figure`. That class is the PLAN's drawing and the browser
          walk measures it (`figure.lesson-figure`): reusing it here made a
          lesson whose plan declares no picture report one, which is the walk
          correctly refusing a claim it could not verify. A representation block
          in the authored contract is a different thing, and says so. */}
      {show("lesson-representations") && lesson.representations.length > 0 && (
        <Section
          id="lesson-representations"
          className="card"
          compact={compact}
          label={ui.representations(lesson.representations.length)}
          heading={ui.representations(lesson.representations.length)}
        >
          {lesson.representations.map((block) => {
            const drawn = Boolean(block.notation && /^(maths|physics|chemistry)\./.test(block.kind));
            return (
              <figure key={block.id} className="authored-block" data-block={block.kind}>
                {drawn ? (
                  <FormulaPanel notation={block.notation ?? ""} meaning={block.body} example={block.caption} />
                ) : (
                  <>
                    <p className="reading" style={{ marginBottom: 8 }}>{block.body}</p>
                    {block.notation && (
                      <pre className="code-block small" style={{ whiteSpace: "pre-wrap", margin: 0 }}>{block.notation}</pre>
                    )}
                  </>
                )}
                {block.figure && (
                  <LessonFigure spec={block.figure.spec} caption={block.figure.caption} />
                )}
                {!drawn && block.caption && (
                  <figcaption className="small muted reading" style={{ marginTop: 8 }}>{block.caption}</figcaption>
                )}
              </figure>
            );
          })}
        </Section>
      )}

      {show("lesson-misconceptions") && lesson.misconceptions.length > 0 && (
        <section id="lesson-misconceptions" className="card soft" style={{ marginBottom: 18 }} aria-label={ui.wrongMove}>
          <p className="eyebrow" style={{ margin: 0 }}><span className="no">!</span> {ui.wrongMove}</p>
          {lesson.misconceptions.map((misconception) => (
            <div key={misconception.id} style={{ marginTop: 14 }}>
              <p className="reading" style={{ margin: 0 }}><strong>&ldquo;{misconception.belief}&rdquo;</strong></p>
              <p className="reading lesson-text small muted" style={{ marginTop: 6 }}>{misconception.whyItFails}</p>
              <p className="reading lesson-text" style={{ marginTop: 6 }}>{misconception.correction}</p>
              <p className="small muted reading" style={{ marginTop: 6 }}>
                {ui.wrong}: {misconception.contrast.wrong} · {ui.right}: {misconception.contrast.right}
              </p>
            </div>
          ))}
        </section>
      )}

      {show("lesson-guided") && lesson.guidedPractice.length > 0 && (
        <section id="lesson-guided" className="card" style={{ marginBottom: 18 }} aria-label={ui.guided}>
          <p className="eyebrow" style={{ margin: 0 }}>{ui.guided}</p>
          {lesson.guidedPractice.map((item, index) => (
            <div key={item.id} style={{ marginTop: 14 }}>
              {/* GUIDED PRACTICE IS DONE, NOT DISCLOSED. The hint stays opt-in
                  and the answer waits for a typed attempt. */}
              <AttemptFirst
                id={item.id}
                prompt={`${index + 1}. ${item.prompt}`}
                hint={item.hint}
                answer={item.answer}
                correct={item.feedback.correct}
                incorrect={item.feedback.incorrect}
                checkLabel={ui.checkMyAnswer}
                answerLabel={ui.theAnswer}
                {...attemptLabels}
                dir={attemptDir}
              />
            </div>
          ))}
        </section>
      )}

      {/* The assessment is ANSWERED here, not only disclosed — see
          components/authored-assessment.tsx for why a gradable item and a
          constructed response are handled differently. */}
      {show("lesson-assessment") && (
      <div id="lesson-assessment">
        {/* THE SERVER PRODUCES THE BROWSER'S VIEW. Passing the authored lesson
            itself put every deterministic key and model answer in the RSC
            payload, where a disclosure cannot hide it. */}
        <AssessmentBlock lesson={clientAssessmentView(lesson)} learnerId={learnerId} anonymous={anonymous} language={language} nextHref={nextHref} nextTitle={nextTitle} />
      </div>
      )}

      {show("lesson-transfer") && lesson.transfer.length > 0 && (
        <Section
          id="lesson-transfer"
          className="card"
          compact={compact}
          label={ui.transfer(lesson.transfer.length)}
          heading={ui.transfer(lesson.transfer.length)}
        >
          {lesson.transfer.map((item) => (
            <div key={item.id} style={{ marginTop: 10 }}>
              <p className="reading" style={{ margin: 0 }}>{item.prompt}</p>
              <p className="reading small muted" style={{ marginTop: 6 }}>{ui.why}: {item.whyItTransfers}</p>
              <details className="authored-answer" style={{ marginTop: 6 }}>
                <summary className="reading small disclosure-row">{ui.modelAnswer}</summary>
                <p className="reading lesson-text small" style={{ marginTop: 6 }}>{item.answer}</p>
                <ul className="reading small muted" style={{ marginTop: 6 }}>
                  {item.marking.map((criterion) => <li key={criterion}>{criterion}</li>)}
                </ul>
              </details>
            </div>
          ))}
        </Section>
      )}

      {show("lesson-retrieval") && lesson.retrieval.length > 0 && (
        <Section
          id="lesson-retrieval"
          className="card"
          compact={compact}
          label={ui.retrieval(lesson.retrieval.length)}
          heading={ui.retrieval(lesson.retrieval.length)}
        >
          <p className="reading small muted" style={{ marginTop: 8 }}>
            {ui.retrievalNote}
          </p>
          <ul className="reading" style={{ marginTop: 8 }}>
            {lesson.retrieval.map((item) => (
              <li key={item.id} style={{ marginTop: 6 }}>
                {item.prompt} <span className="tag">{retrievalWhen(item.when)}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {show("lesson-summary") && lesson.summary.length > 0 && (
        <Section
          id="lesson-summary"
          compact={compact}
          label={ui.summary(lesson.summary.length)}
          heading={ui.summary(lesson.summary.length)}
        >
          <ul className="reading" style={{ marginTop: 10, marginBottom: 0 }}>
            {lesson.summary.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </Section>
      )}

      {/* THE HONEST FOOTER. Status, authorship and what was not reproduced. */}
      {show("lesson-about") && (
      <Section
        id="lesson-about"
        className="card"
        compact={compact}
        label={ui.about}
        heading={ui.about}
      >
        <p className="reading small muted" style={{ marginTop: 8 }}>
          {ui.version} {lesson.version} · {lessonStatusLabel(lesson.declaredStatus, language)} ·{" "}
          {lesson.reviews.length === 0
            ? ui.noReviewVersion
            : ui.reviewCount(lesson.reviews.length)}
          {" "}·{" "}
          {lesson.learnerTesting.length === 0
            ? ui.notTested
            : ui.learnerTesting(lesson.learnerTesting.length)}
        </p>
        <details style={{ marginTop: 6 }}>
          <summary className="reading small disclosure-row">{ui.provenance}</summary>
          <p className="reading small muted" style={{ marginTop: 6 }}>
            {ui.writtenBy} {lesson.authors.map((a) => `${a.author} (${a.method.replace(/-/g, " ")})`).join(", ")}.
            {" "}
            {lesson.provenance
              .filter((entry) => entry.basis !== "openmind-authored")
              .map((entry) => `${entry.attribution} ${ui.noText}`)
              .join(" ")}
          </p>
        </details>
      </Section>
      )}
    </div>
  );
}

/** A reference section, open on the public lesson and folded on the page that
 *  already carries the teaching. The heading is always visible and names what
 *  is inside, so this is a shorter page rather than a hidden one. */
function Section({
  id,
  label,
  heading,
  compact,
  className = "card soft",
  children,
}: {
  id: string;
  label: string;
  heading: ReactNode;
  compact: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (!compact) {
    return (
      <section id={id} className={className} aria-label={label} style={{ marginBottom: 18 }}>
        <p className="eyebrow" style={{ margin: 0 }}>{heading}</p>
        {children}
      </section>
    );
  }
  return (
    <details id={id} className={`${className} lesson-reference`} style={{ marginBottom: 18 }}>
      <summary className="lesson-reference-summary">{heading}</summary>
      {children}
    </details>
  );
}

