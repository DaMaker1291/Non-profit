"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import CodeLab from "@/components/code-lab";
import SpeakButton from "@/components/speak-button";
import GraphPlot from "@/components/graph-plot";
import TableAnswer, { type TableView } from "@/components/table-answer";
import * as api from "@/lib/api/client";
import { loadLocalProfileId, useAccount, useProfile } from "@/lib/client";
import { publicRecordAction, publicViewerKind, storedRecordNote, type PublicRecordAction } from "@/lib/app-state";
import { ensureAnonProfile } from "@/lib/anon-practice";
import { newSubmissionId } from "@/lib/sync-queue";
import { clearStoredAttempt, readStoredAttempt, writeStoredAttempt } from "@/lib/lesson-attempt-cache";
import { PUBLIC_REVIEW_THRESHOLD, readPublicProgress, recordPublicAssessment } from "@/lib/public-progress";
import { assessmentItemMarks, isGradable } from "@/lib/lesson-assessment";
import { assessmentEyebrow, assessmentIntro, assessmentResultText, nextLessonLabel } from "@/lib/lesson-assessment-i18n";
import type { AuthoredLesson, AssessmentItem, DiagramAssessment } from "@/lib/lesson-contract";
import type { TableSpec } from "@/lib/structured-items";

// THE INDEPENDENT ASSESSMENT, ANSWERED RATHER THAN ONLY READ.
//
// Before this existed, a lesson's assessment was a prompt followed by a
// disclosure: the learner could open the model answer without ever committing to
// one of their own. That is a worked example wearing an assessment's heading.
//
// Two kinds of item, and the difference is the point:
//
//   gradable     the item carries a deterministic key, so the server marks it and
//                records the attempt as evidence on this concept. The learner is
//                told right or wrong and given the marking notes afterwards.
//   self-marked  a constructed response has no key. The page says so and offers
//                the criteria; it does NOT score the prose. lib/peer-review.ts is
//                the standing proof that scoring words by vocabulary produces a
//                number that means nothing.
//
// ANONYMOUS MARKING IS REAL MARKING. On the public lesson page there is no
// signed-in profile, but the server still needs a learner to attach a verdict
// to. `anonymous` makes the assessment create the same lazy anonymous profile
// `/try` uses on first submission; the key is never sent with the item, and the
// model answer is not rendered until the server has answered. A constructed
// response remains self-marked against criteria, with no invented score.

type AssessmentResult = { awarded: number; marks: number };
type ResultSink = (itemId: string, result: AssessmentResult | null) => void;

export function AssessmentBlock({
  lesson,
  learnerId,
  anonymous = false,
  language = "en",
  nextHref,
  nextTitle,
}: {
  lesson: AuthoredLesson;
  learnerId: string | null;
  /** Create/use this device's anonymous profile on first submission. */
  anonymous?: boolean;
  /** The lesson language. The assessment prompts come from the lesson; this
   *  keeps the section name in the same language. */
  language?: string;
  /** Shown with the pass result, when the public lesson has a next lesson. */
  nextHref?: string;
  nextTitle?: string;
}) {
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const hi = language === "hi";
  const bn = language === "bn";
  const ha = language === "ha";
  const id = language === "id";
  const vi = language === "vi";
  const am = language === "am";
  // THE PUBLIC PAGE IS ALSO A SIGNED-IN PAGE. It is served with
  // `learnerId={null}` because it is statically generated, but a learner may
  // already have an account on this device. The shared profile context is the
  // same one the rest of the app uses, so a signed-in answer is recorded on
  // their real record rather than in a second anonymous one. While that profile
  // is still loading, submission is held rather than guessed: creating an
  // anonymous profile for someone who is signed in would split their record.
  const { state: viewer, loading: viewerLoading } = useProfile();
  // The device's stored learner id is available synchronously once mounted.
  // Using it while the profile context is still answering keeps the marked
  // Check button present from the first interaction, instead of a brief gap
  // where a signed-in learner saw an unmarkable question.
  const [localLearnerId, setLocalLearnerId] = useState<string | null>(null);
  useEffect(() => {
    if (learnerId || anonymous || viewer?.profile?.id) return;
    const id = loadLocalProfileId();
    if (id) setLocalLearnerId(id);
  }, [learnerId, anonymous, viewer?.profile?.id]);
  const activeLearnerId = learnerId ?? viewer?.profile?.id ?? localLearnerId;
  // THE SESSION DECIDES WHETHER THERE IS AN ACCOUNT. A local profile can have a
  // name and a course and still be a guest; calling that an account sent the
  // learner to /progress (which redirects to course setup) and told them their
  // marked work was stored somewhere it was not.
  const { session, ready: accountReady } = useAccount();
  // Marking waits for BOTH probes: a profile that has loaded while the session
  // probe is still answering would classify as a guest and show the create-
  // account link to a signed-in learner after their answer was recorded.
  const waitingForAccount = anonymous && !learnerId && (viewerLoading || !accountReady);
  const viewerKind = publicViewerKind({ accountReady, account: session.account, profile: viewer, profileLoading: viewerLoading });
  // The action carries its own route and sentence, and no action is taken while
  // the identity probes are still answering.
  const recordAction = publicRecordAction(viewerKind);
  // A STORED MARK IS NOT A LOST ONE. The verdict below is drawn only after the
  // route wrote the answer, so a guest is told where it is instead of being
  // asked for an account "to keep" work the server already holds.
  const storedNote = storedRecordNote(viewerKind);
  // ONE QUESTION AT A TIME. Every item used to be printed on the screen at once,
  // so a phone showed four prompts above one answer box: the learner could read
  // the next question before answering this one, and the page was 4,000 px of
  // check. Each row stays MOUNTED and is hidden when it is not the current one,
  // because unmounting would throw away a typed answer when the learner goes
  // back — and a numbered row must keep its own place in the sequence.
  const [step, setStep] = useState(0);
  const total = lesson.assessment.length;
  // THE CHECK REMEMBERS ITS PLACE. A reload used to send the learner back to
  // question 1 with an empty box. Step, typed drafts and settled marks are kept
  // on this device under this concept and language only.
  const storageKey = `openmind:assessment-ui:v1:${lesson.conceptId}:${language}`;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [uiReady, setUiReady] = useState(false);
  const [results, setResults] = useState<Record<string, AssessmentResult>>({});
  const recordResult = useCallback<ResultSink>((itemId, result) => {
    setResults((prev) => {
      if (!result) {
        if (!(itemId in prev)) return prev;
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      const cur = prev[itemId];
      if (cur && cur.awarded === result.awarded && cur.marks === result.marks) return prev;
      return { ...prev, [itemId]: result };
    });
  }, []);
  useEffect(() => {
    if (total === 0) return;
    let parsed: { step?: number; results?: Record<string, AssessmentResult>; drafts?: Record<string, string> } | null = null;
    try {
      parsed = JSON.parse(localStorage.getItem(storageKey) || "null");
    } catch { /* storage blocked */ }
    if (parsed && typeof parsed === "object") {
      if (Number.isInteger(parsed.step)) setStep(Math.min(total - 1, Math.max(0, parsed.step as number)));
      if (parsed.results && typeof parsed.results === "object") setResults(parsed.results);
      const drafts = parsed.drafts;
      if (drafts && typeof drafts === "object") {
        window.setTimeout(() => {
          const root = sectionRef.current;
          if (!root) return;
          for (const [id, value] of Object.entries(drafts)) {
            const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
            if (!el || !root.contains(el) || el.disabled || typeof value !== "string" || el.value === value) continue;
            const proto = el instanceof HTMLTextAreaElement
              ? HTMLTextAreaElement.prototype
              : el instanceof HTMLSelectElement
                ? HTMLSelectElement.prototype
                : HTMLInputElement.prototype;
            const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
            if (!setter) continue;
            setter.call(el, value);
            el.dispatchEvent(new Event("input", { bubbles: true }));
            el.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }, 0);
      }
    }
    setUiReady(true);
  }, [storageKey, total]);
  useEffect(() => {
    if (!uiReady || total === 0) return;
    try {
      const prev = JSON.parse(localStorage.getItem(storageKey) || "{}") || {};
      localStorage.setItem(storageKey, JSON.stringify({ ...prev, step, results }));
    } catch { /* storage blocked */ }
  }, [uiReady, storageKey, step, results, total]);
  useEffect(() => {
    if (!uiReady || total === 0) return;
    const root = sectionRef.current;
    if (!root) return;
    let timer: number | undefined;
    const saveDrafts = () => {
      const drafts: Record<string, string> = {};
      root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input[id],textarea[id],select[id]").forEach((el) => {
        if (el.value) drafts[el.id] = el.value;
      });
      try {
        const prev = JSON.parse(localStorage.getItem(storageKey) || "{}") || {};
        localStorage.setItem(storageKey, JSON.stringify({ ...prev, drafts }));
      } catch { /* storage blocked */ }
    };
    const onInput = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(saveDrafts, 120);
    };
    root.addEventListener("input", onInput);
    root.addEventListener("change", onInput);
    return () => {
      root.removeEventListener("input", onInput);
      root.removeEventListener("change", onInput);
      if (timer) window.clearTimeout(timer);
    };
  }, [uiReady, storageKey, total]);
  const markedItems = lesson.assessment.filter(isGradable);
  const markedCount = markedItems.length;
  const writtenCount = total - markedCount;
  const totalMarks = markedItems.reduce((sum, item) => sum + assessmentItemMarks(item), 0);
  const markedDone = markedCount > 0 && totalMarks > 0 && markedItems.every((item) => (results[item.id]?.marks ?? 0) > 0);
  const awardedTotal = markedItems.reduce((sum, item) => sum + (results[item.id]?.awarded ?? 0), 0);
  const passPercent = Math.round(PUBLIC_REVIEW_THRESHOLD * 100);
  const summaryText = markedDone ? assessmentResultText(language, awardedTotal, totalMarks, passPercent) : null;
  const passed = markedDone && awardedTotal / totalMarks >= PUBLIC_REVIEW_THRESHOLD;
  if (total === 0) return null;
  const atEnd = step >= total - 1;
  const hasGradable = markedCount > 0;
  return (
    <section ref={sectionRef} className="card" style={{ marginBottom: 18 }} aria-label={language === "es" ? "Evaluación independiente" : language === "pt" ? "Avaliação independente" : language === "sw" ? "Tathmini huru" : language === "fr" ? "Évaluation autonome" : language === "ar" ? "التقييم المستقل" : language === "hi" ? "स्वतंत्र मूल्यांकन" : language === "bn" ? "স্বতন্ত্র মূল্যায়ন" : language === "id" ? "Asesmen mandiri" : vi ? "Đánh giá độc lập" : language === "am" ? "ገለልተኛ ግምገማ" : language === "ha" ? "Kimantawa mai zaman kanta" : language === "sw" ? "Tathmini ya kujitegemea" : "Marked check"}>
      <p className="eyebrow" style={{ margin: 0 }}>
        {assessmentEyebrow(language)}
      </p>
      <p className="reading small muted" style={{ marginTop: 8 }}>
        {(activeLearnerId || anonymous) ? assessmentIntro(language, { marked: markedCount, written: writtenCount, anonymous, signedIn: Boolean(activeLearnerId) }) : language === "es" ? (
          activeLearnerId ? (
            <>
              Cada pregunta se trabaja antes de que se abra nada. Cuando se puede calificar, la
              respuesta va a tu registro; cuando no, las notas de corrección indican lo que
              buscaría un profesor, y comparar tu trabajo con esas notas es la evaluación.
            </>
          ) : anonymous ? (
            <>
              No hace falta cuenta.{" "}
              {hasGradable
                ? "Las preguntas calificadas las corrige el servidor en un perfil anónimo privado de este dispositivo, y tus respuestas calificadas pueden llevarse a una cuenta al registrarte. "
                : ""}
              Las respuestas escritas se comparan con los criterios de abajo; no se califican
              automáticamente y no se inventa ninguna nota a partir de tus palabras. La respuesta
              modelo de una pregunta calificada solo aparece cuando el servidor corrige tu intento.
              Una respuesta escrita no se califica: escríbela primero y luego abre la respuesta
              modelo y los criterios para juzgar tu razonamiento.
            </>
          ) : (
            <>
              Aquí no se califica ni se registra nada. Trabaja la pregunta y luego abre la
              respuesta modelo y la corrección para comprobarla. Para una pregunta calificada,
              usa la página gratuita{" "}
              <Link href={`/try/${lesson.conceptId}`}>Probar una pregunta calificada</Link>.
            </>
          )
        ) : language === "pt" ? (
          activeLearnerId ? (
            <>
              Cada pergunta é trabalhada antes de qualquer coisa abrir. Quando pode ser
              avaliada, a resposta vai para o seu registro; quando não pode, as notas de
              correção indicam o que um professor procuraria, e comparar seu trabalho com
              essas notas é a avaliação.
            </>
          ) : anonymous ? (
            <>
              Não precisa de conta.{" "}
              {hasGradable
                ? "As perguntas avaliadas são corrigidas pelo servidor em um perfil anônimo privado deste aparelho, e suas respostas avaliadas podem ser levadas para uma conta no cadastro. "
                : ""}
              As respostas escritas são comparadas aos critérios abaixo; elas não são avaliadas
              automaticamente, e nenhuma nota de modelo é inventada a partir das suas palavras.
              A resposta modelo de uma pergunta avaliada só aparece depois que o servidor corrigir
              sua tentativa. Uma resposta escrita não é avaliada: escreva primeiro, depois abra a
              resposta modelo e os critérios para julgar seu raciocínio.
            </>
          ) : (
            <>
              Nada aqui é avaliado nem registrado. Faça a pergunta, depois abra a resposta modelo
              e a correção para verificar. Para uma pergunta avaliada, use a página gratuita{" "}
              <Link href={`/try/${lesson.conceptId}`}>Tentar uma pergunta avaliada</Link>.
            </>
          )
        ) : language === "sw" ? (
          activeLearnerId ? (
            <>
              Kila swali lazima lifanyiwe kabla ya kitu chochote kufunguka. Linapoweza kukaguliwa,
              jibu linaingia kwenye kumbukumbu yako; lisipoweza, maelezo ya kusahihisha yanaonyesha
              kile mwalimu angeangalia, na kulinganisha kazi yako na maelezo hayo ndiyo tathmini.
            </>
          ) : anonymous ? (
            <>
              Hakuna akaunti inayohitajika.{" "}
              {hasGradable
                ? "Maswali ya alama hukaguliwa na seva kwenye wasifu wa faragha usiojulikana wa kifaa hiki, na majibu yako ya alama yanaweza kuhamishiwa kwenye akaunti unapojiunga. "
                : ""}
              Majibu yaliyoandikwa hulinganishwa na vigezo vilivyo chini; hayakaguliwi kiotomatiki,
              na hakuna alama ya mfano inayobuniwa kutoka kwa maneno yako. Jibu la mfano la swali la
              alama huonekana tu baada ya seva kukagua jaribio lako. Jibu lililoandikwa halikaguliwi:
              liandike kwanza, kisha fungua jibu la mfano na vigezo ili kupima hoja zako.
            </>
          ) : (
            <>
              Hakuna kinachokaguliwa wala kuandikwa hapa. Fanya swali, kisha fungua jibu la mfano
              na mwongozo wa kusahihisha ili kulithibitisha. Kwa swali la alama, tumia ukurasa wa
              bure wa{" "}
              <Link href={`/try/${lesson.conceptId}`}>Jaribu swali la alama</Link>.
            </>
          )
        ) : language === "fr" ? (
          activeLearnerId ? (
            <>
              Chaque question se travaille avant que quoi que ce soit ne s&apos;ouvre. Quand elle peut
              être notée, la réponse va dans ton dossier ; quand elle ne peut pas, les notes de
              correction indiquent ce qu&apos;un enseignant chercherait, et comparer ton travail à ces
              notes est l&apos;évaluation.
            </>
          ) : anonymous ? (
            <>
              Aucun compte n&apos;est nécessaire.{" "}
              {hasGradable
                ? "Les questions notées sont corrigées par le serveur sur un profil anonyme privé de cet appareil, et tes réponses notées peuvent être reprises dans un compte à l'inscription. "
                : ""}
              Les réponses rédigées sont comparées aux critères ci-dessous ; elles ne sont pas notées
              automatiquement, et aucun score de modèle n&apos;est inventé à partir de tes mots. La
              réponse modèle d&apos;une question notée n&apos;apparaît qu&apos;après la correction par le
              serveur. Une réponse rédigée n&apos;est pas notée : écris-la d&apos;abord, puis ouvre la
              réponse modèle et les critères pour juger ton raisonnement.
            </>
          ) : (
            <>
              Rien ici n&apos;est noté ni enregistré. Travaille la question, puis ouvre la réponse modèle
              et la correction pour la vérifier. Pour une question notée, utilise la page gratuite{" "}
              <Link href={`/try/${lesson.conceptId}`}>Essayer une question notée</Link>.
            </>
          )
        ) : ar ? (
          activeLearnerId ? (
            <>
              يُعمل كل سؤال قبل أن يُفتح أي شيء. وحين يمكن تصحيح السؤال تذهب الإجابة إلى سجلك؛
              وحين لا يمكن، تكون ملاحظات التصحيح هي ما يبحث عنه المعلم، ومقارنة عملك بها هي التقييم.
            </>
          ) : anonymous ? (
            <>
              لا حاجة إلى حساب.{" "}
              {hasGradable
                ? "تُصحَّح الأسئلة المُصحَّحة على الخادم في ملف مجهول خاص بهذا الجهاز، ويمكن نقل إجاباتك المُصحَّحة إلى حساب عند التسجيل. "
                : ""}
              تُقارن الإجابات المكتوبة بالمعايير أدناه؛ ولا تُصحَّح آليًا، ولا تُختلق درجة من كلماتك.
              ولا تظهر الإجابة النموذجية لسؤال مُصحَّح إلا بعد أن يصحّح الخادم محاولتك. أما الإجابة
              المكتوبة فلا تُصحَّح: اكتبها أولًا ثم افتح الإجابة النموذجية والمعايير لتحكم على استدلالك.
            </>
          ) : (
            <>
              لا شيء هنا يُصحَّح أو يُسجَّل. اعمل السؤال ثم افتح الإجابة النموذجية والتصحيح لتتحقق منه.
              وللسؤال المُصحَّح استخدم الصفحة المجانية{" "}
              <Link href={`/try/${lesson.conceptId}`}>جرّب سؤالًا مُصحَّحًا</Link>.
            </>
          )
        ) : bn ? (
          activeLearnerId ? (
            <>
              প্রতিটি প্রশ্ন আগে সমাধান করতে হবে, তারপরই কিছু খোলে। যেখানে প্রশ্ন নম্বরযোগ্য, উত্তর
              আপনার রেকর্ডে যায়; যেখানে নয়, সেখানে নম্বর দেওয়ার নিয়ম দেখায় শিক্ষক কী দেখবেন,
              আর সেগুলোর সঙ্গে নিজের কাজ মিলিয়ে দেখা করাই মূল্যায়ন।
            </>
          ) : anonymous ? (
            <>
              কোনো অ্যাকাউন্ট দরকার নেই।{" "}
              {hasGradable
                ? "নম্বরযোগ্য প্রশ্ন এই ডিভাইসের একটি ব্যক্তিগত বেনামি প্রোফাইলের ভিত্তিতে সার্ভারে নম্বর দেওয়া হয়, আর সাইন-আপের সময় আপনার নম্বর দেওয়া উত্তর অ্যাকাউন্টে আনা যায়। "
                : ""}
              লেখা উত্তর নিচের নিয়মের সঙ্গে মেলানো হয়; সেগুলো স্বয়ংক্রিয়ভাবে নম্বর দেওয়া হয় না,
              আর আপনার কথার থেকে কোনো আদর্শ নম্বর বানানো হয় না। নম্বরযোগ্য প্রশ্নের আদর্শ উত্তর
              সার্ভার আপনার চেষ্টা নম্বর না দেওয়া পর্যন্ত দেখানো হয় না। লেখা উত্তরে নম্বর দেওয়া
              হয় না: আগে লিখুন, তারপর আদর্শ উত্তর ও নিয়ম খুলে নিজের যুক্তি যাচাই করুন।
            </>
          ) : (
            <>
              এখানে কিছুই নম্বর দেওয়া বা নথিভুক্ত হয় না। প্রশ্নটি সমাধান করুন, তারপর যাচাই করতে
              আদর্শ উত্তর ও নম্বরের নিয়ম খুলুন। নম্বরসহ প্রশ্নের জন্য বিনামূল্যের{" "}
              <Link href={`/try/${lesson.conceptId}`}>একটি নম্বরসহ প্রশ্ন চেষ্টা করুন</Link> পাতা ব্যবহার করুন।
            </>
          )
        ) : language === "id" ? (
          activeLearnerId ? (
            <>
              Setiap butir dikerjakan sebelum apa pun dibuka. Jika butir dapat dinilai, jawabannya
              masuk ke catatan Anda; jika tidak, catatan penilaian adalah hal yang dicari guru, dan
              membandingkan pekerjaan Anda dengannya adalah penilaiannya.
            </>
          ) : anonymous ? (
            <>
              Tidak perlu akun.{" "}
              {hasGradable
                ? "Butir bertanda dinilai server pada profil anonim pribadi di perangkat ini, dan jawaban bertanda Anda dapat dibawa ke akun saat mendaftar. "
                : ""}
              Jawaban tertulis diperiksa dengan kriteria di bawah; jawaban itu tidak dinilai otomatis,
              dan tidak ada skor model yang dibuat dari kata-kata Anda. Jawaban model untuk butir
              bertanda tidak ditampilkan sampai server menilai percobaan Anda. Jawaban tertulis tidak
              dinilai: tulis dulu, lalu buka jawaban model dan kriteria untuk menilai penalaran Anda.
            </>
          ) : (
            <>
              Tidak ada yang dinilai atau dicatat di sini. Kerjakan butirnya, lalu buka jawaban model
              dan penilaian untuk memeriksa. Untuk soal bertanda, gunakan halaman gratis{" "}
              <Link href={`/try/${lesson.conceptId}`}>Coba soal bertanda</Link>.
            </>
          )
        ) : language === "vi" ? (
          activeLearnerId ? (
            <>
              Mỗi câu phải được làm trước khi mở bất cứ thứ gì. Nếu câu chấm được, câu trả lời
              được ghi vào hồ sơ của bạn; nếu không, ghi chú chấm điểm là thứ giáo viên tìm kiếm, và
              so sánh bài làm của bạn với chúng chính là cách đánh giá.
            </>
          ) : anonymous ? (
            <>
              Không cần tài khoản.{" "}
              {hasGradable
                ? "Các câu có chấm điểm được máy chủ chấm trên hồ sơ ẩn danh riêng trên thiết bị này, và câu trả lời có chấm điểm của bạn có thể được mang theo khi tạo tài khoản. "
                : ""}
              Câu trả lời viết được kiểm tra với tiêu chí bên dưới; chúng không được chấm tự động,
              và không có điểm mô hình nào được tạo từ lời của bạn. Đáp án mẫu cho câu có chấm điểm
              không hiện ra cho đến khi máy chủ chấm lần thử của bạn. Câu trả lời viết không được chấm:
              hãy viết trước, rồi mở đáp án mẫu và tiêu chí để tự đánh giá lập luận của bạn.
            </>
          ) : (
            <>
              Không có gì được chấm hay ghi lại ở đây. Làm câu hỏi, rồi mở đáp án mẫu
              và tiêu chí chấm để tự kiểm tra. Với câu có chấm điểm, hãy dùng trang miễn phí{" "}
              <Link href={`/try/${lesson.conceptId}`}>Thử câu hỏi có chấm điểm</Link>.
            </>
          )
        ) : am ? (
          activeLearnerId ? (
            <>
              እያንዳንዱ ጥያቄ ምንም ነገር ከመከፈቱ በፊት መመለስ አለበት። ነጥብ የሚሰጥበት ቦታ መልሱ ወደ መዝገብዎ ይሄዳል፤ ነጥብ
              በማይሰጥበት ቦታ የነጥብ ማስታወሻዎቹ መምህሩ የሚመለከታቸው ናቸው፣ ሥራዎንም ከእነሱ ጋር
              ማወዳደር ግምገማው ነው።
            </>
          ) : anonymous ? (
            <>
              መለያ አያስፈልግም።{" "}
              {hasGradable
                ? "በዚህ መሣሪያ ስም-አልባ መለያ ላይ በአገልጋዩ የነጥብ ጥያቄዎች ይገመገማሉ፣ ሲመዘገቡም የነጥብ መልሶችዎ አብረው ሊመጡ ይችላሉ። "
                : ""}
              የጽሑፍ መልሶች ከታች ካሉት መስፈርቶች ጋር ይነጻጸራሉ፤ ወዲያውኑ ነጥብ አይሰጣቸውም፣ ከቃላትዎም
              ነጥብ አይፈጠርም። የአገልጋዩ ነጥብ እስኪሰጥ ድረስ የነጥብ ጥያቄ ምሳሌ መልስ አይታይም። የጽሑፍ
              መልስ ነጥብ አይኖረውም፦ መጀመሪያ ይጻፉ፣ ከዚያ ምሳሌ መልሱንና መስፈርቶቹን ይክፈቱና አስተሳሰብዎን
              ይወስኑ።
            </>
          ) : (
            <>
              እዚህ ምንም ነጥብ አይሰጥም አይመዘገብም። ጥያቄውን ይመልሱ፣ ከዚያ ለማየት ምሳሌ መልሱንና ነጥቡን
              ይክፈቱ። ለነጥብ ጥያቄ ነጻውን ገጽ ይጠቀሙ{" "}
              <Link href={`/try/${lesson.conceptId}`}>የነጥብ ጥያቄ ይሞክሩ</Link>።
            </>
          )
        ) : ha ? (
          activeLearnerId ? (
            <>
              Ana yin kowane tambaya kafin a buɗe wani abu. Inda za a iya ba da maki, amsar tana zuwa
              rikodinka; inda ba za a iya ba, bayanan maki su ne abin da malami zai duba, kuma
              kwatanta aikinka da su shi ne kimantawa.
            </>
          ) : anonymous ? (
            <>
              Ba a buƙatar asusu.{" "}
              {hasGradable
                ? "Ana ba da maki ga tambayoyin da ake ba wa maki a sabar a kan asusun ɓoye na wannan na'ura, kuma ana iya kawo amsoshinka masu maki cikin asusu lokacin rajista. "
                : ""}
              Ana kwatanta amsoshin rubutu da ka'idojin da ke ƙasa; ba a ba su maki kai tsaye,
              kuma ba a ƙirƙira maki daga kalmominka. Ba a nuna amsar misali ta tambaya mai maki
              har sai sabar ta ba da maki ga yunƙurinka. Ba a ba da maki ga amsar rubutu:
              rubuta ta da farko, sannan buɗe amsar misali da ka'idoji don yin hukunci kan tunaninka.
            </>
          ) : (
            <>
              Babu abin da ake ba wa maki ko rubutawa a nan. Yi tambayar, sannan buɗe amsar misali
              da makin don duba ta. Don tambaya mai maki, yi amfani da shafin kyauta{" "}
              <Link href={`/try/${lesson.conceptId}`}>Gwada tambaya mai maki</Link>.
            </>
          )
        ) : hi ? (
          activeLearnerId ? (
            <>
              हर प्रश्न पहले हल किया जाता है, तब कुछ खुलता है। जहाँ प्रश्न अंकन योग्य है, उत्तर
              आपके रिकॉर्ड में जाता है; जहाँ नहीं, वहाँ अंकन टिप्पणियाँ बताती हैं कि शिक्षक क्या
              देखेगा, और उनसे अपना काम मिलाना ही मूल्यांकन है।
            </>
          ) : anonymous ? (
            <>
              किसी खाते की ज़रूरत नहीं।{" "}
              {hasGradable
                ? "अंकन योग्य प्रश्न इस डिवाइस पर एक निजी गुमनाम प्रोफ़ाइल के आधार पर सर्वर द्वारा अंकित होते हैं, और आपके अंकित उत्तर साइन-अप पर खाते में लाए जा सकते हैं। "
                : ""}
              लिखित उत्तर नीचे दिए मानदंडों से जाँचे जाते हैं; उन्हें स्वतः अंकित नहीं किया जाता,
              और आपके शब्दों से कोई नमूना अंक नहीं गढ़ा जाता। अंकन योग्य प्रश्न का नमूना उत्तर
              सर्वर द्वारा आपकी कोशिश अंकित होने तक नहीं दिखाया जाता। लिखित उत्तर अंकित नहीं
              होता: पहले उसे लिखिए, फिर नमूना उत्तर और मानदंड खोलकर अपने तर्क को परखिए।
            </>
          ) : (
            <>
              यहाँ कुछ भी अंकित या दर्ज नहीं होता। प्रश्न हल कीजिए, फिर जाँचने के लिए नमूना उत्तर
              और अंकन खोलिए। अंकित प्रश्न के लिए मुफ़्त{" "}
              <Link href={`/try/${lesson.conceptId}`}>एक अंकित प्रश्न आज़माइए</Link> पृष्ठ इस्तेमाल कीजिए।
            </>
          )
        ) : activeLearnerId ? (
          <>
            Every item is worked before anything opens. Where the item can be marked, the answer
            goes to your record; where it cannot, the marking notes are what a teacher would look for,
            and checking your own work against them is the assessment.
          </>
        ) : anonymous ? (
          <>
            No account is needed. {hasGradable ? "Graded items are marked by the server against a private anonymous profile on this device, and your marked answers can be brought into an account at sign-up. " : ""}
            Constructed responses are checked against the criteria below; they are not scored
            automatically, and no model score is invented from your words. A graded item's model
            answer is not shown until the server has marked your attempt. A constructed response is
            not scored: write it first, then open the model answer and criteria to judge your
            reasoning.
          </>
        ) : (
          <>
            Nothing here is marked or recorded. Work the item, then open the model answer and
            marking to check it. For a marked question, use the free <Link href={`/try/${lesson.conceptId}`}>Try a marked question</Link> page.
          </>
        )}
      </p>
      {waitingForAccount && (
        <p className="small muted" role="status">{es ? "Comprobando la cuenta de este dispositivo antes de corregir…" : pt ? "Verificando a conta deste aparelho antes da correção…" : sw ? "Inakagua akaunti ya kifaa hiki kabla ya kusahihisha…" : fr ? "Vérification du compte de cet appareil avant la correction…" : ar ? "جارٍ التحقق من حساب هذا الجهاز قبل التصحيح…" : hi ? "अंकन से पहले इस डिवाइस का खाता जाँचा जा रहा है…" : bn ? "নম্বর দেওয়ার আগে এই ডিভাইসের অ্যাকাউন্ট দেখা হচ্ছে…" : id ? "Memeriksa akun perangkat ini sebelum menilai…" : vi ? "Đang kiểm tra tài khoản của thiết bị này trước khi chấm…" : am ? "ይህን መሣሪያ መለያ ከመመዝገቡ በፊት በመመርመር ላይ…" : ha ? "Ana duba asusun wannan na'ura kafin a ba da maki…" : "Checking this device's account before marking…"}</p>
      )}
      {total > 1 && (
        <p className="small muted assessment-progress" role="status" aria-live="polite">
          {es ? `Pregunta ${step + 1} de ${total}` : pt ? `Pergunta ${step + 1} de ${total}` : sw ? `Swali ${step + 1} kati ya ${total}` : fr ? `Question ${step + 1} sur ${total}` : ar ? `السؤال ${step + 1} من ${total}` : hi ? `प्रश्न ${step + 1} / ${total}` : bn ? `প্রশ্ন ${step + 1} / ${total}` : id ? `Pertanyaan ${step + 1} dari ${total}` : vi ? `Câu hỏi ${step + 1} / ${total}` : am ? `ጥያቄ ${step + 1} ከ${total}` : ha ? `Tambaya ${step + 1} cikin ${total}` : `Question ${step + 1} of ${total}`}
        </p>
      )}
      <div className={`assessment-result ${passed ? "is-pass" : "is-fail"}`} data-assessment-result="1" role="status" aria-live="polite" hidden={!summaryText}>
        <p className="reading" style={{ margin: 0 }} data-assessment-result-text="1"><strong>{summaryText ?? ""}</strong></p>
        {nextHref && (
          <Link className="btn" href={nextHref} data-assessment-next="1" hidden={!passed}>
            {nextLessonLabel(language)}{nextTitle ? `: ${nextTitle}` : ""} →
          </Link>
        )}
      </div>
      {lesson.assessment.map((item, index) => (
        <div key={item.id} hidden={index !== step} data-assessment-step={index + 1}>
          <AssessmentRow
            lesson={lesson}
            item={item}
            index={index}
            learnerId={activeLearnerId}
            recordAction={recordAction}
            storedNote={storedNote}
            anonymous={anonymous}
            waitingForAccount={waitingForAccount}
            language={language}
            onResult={recordResult}
          />
        </div>
      ))}
      {total > 1 && (
        <div className="assessment-step-nav">
          <p className="small muted" style={{ margin: 0 }}>
            {atEnd
              ? es ? "Esta es la última pregunta." : pt ? "Esta é a última pergunta." : sw ? "Hili ni swali la mwisho." : fr ? "C'est la dernière question." : ar ? "هذا هو السؤال الأخير." : hi ? "यह अंतिम प्रश्न है।" : bn ? "এটি শেষ প্রশ্ন।" : id ? "Ini pertanyaan terakhir." : vi ? "Đây là câu hỏi cuối cùng." : am ? "ይህ የመጨረሻው ጥያቄ ነው።" : ha ? "Wannan shi ne tambaya ta ƙarshe." : "That is the last question."
              : es ? `Pregunta ${step + 1} de ${total}` : pt ? `Pergunta ${step + 1} de ${total}` : sw ? `Swali ${step + 1} kati ya ${total}` : fr ? `Question ${step + 1} sur ${total}` : ar ? `السؤال ${step + 1} من ${total}` : hi ? `प्रश्न ${step + 1} / ${total}` : bn ? `প্রশ্ন ${step + 1} / ${total}` : id ? `Pertanyaan ${step + 1} dari ${total}` : vi ? `Câu hỏi ${step + 1} / ${total}` : am ? `ጥያቄ ${step + 1} ከ${total}` : ha ? `Tambaya ${step + 1} cikin ${total}` : `Question ${step + 1} of ${total}`}
          </p>
          <div className="actions" style={{ margin: 0 }}>
            <button
              type="button"
              className="btn ghost"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              {es ? "← Atrás" : pt ? "← Voltar" : sw ? "← Rudi" : fr ? "← Retour" : ar ? "→ السابق" : hi ? "← पीछे" : bn ? "← পেছনে" : id ? "← Kembali" : vi ? "← Quay lại" : am ? "← በስተኋላ" : ha ? "← Baya" : "← Back"}
            </button>
            <button
              type="button"
              className="btn"
              disabled={atEnd}
              onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
            >
              {es ? "Siguiente pregunta →" : pt ? "Próxima pergunta →" : sw ? "Swali linalofuata →" : fr ? "Question suivante →" : ar ? "السؤال التالي ←" : hi ? "अगला प्रश्न →" : bn ? "পরের প্রশ্ন →" : id ? "Pertanyaan berikutnya →" : vi ? "Câu hỏi tiếp theo →" : am ? "ቀጣይ ጥያቄ →" : ha ? "Tambaya ta gaba →" : "Next question →"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

type Verdict = api.LessonCheckResult | null;

/** Older builds cached a server verdict but did not copy its mark into the
 *  device readiness record. Restoring that verdict without its mark showed
 *  "Correct" above a gate that still said "not started". Backfill only when the
 *  item has no mark, so a newer local result is never overwritten. */
function restoreLocalMark(conceptId: string, itemId: string, awarded: number, marks: number): void {
  if (!Number.isFinite(awarded) || !Number.isFinite(marks) || marks <= 0) return;
  const read = readPublicProgress();
  if (read.status === "corrupt" || read.status === "unavailable") return;
  if (read.progress.lessons[conceptId]?.assessment?.items[itemId]) return;
  recordPublicAssessment(conceptId, itemId, awarded, marks);
}

/**
 * The no-account version of a marked item's notes: the model answer and the
 * criteria, behind a disclosure. The learner works the real controls above and
 * then opens this. It is the same disclosure the non-gradable branch has always
 * used, kept in one place so a new item kind cannot grow a second copy.
 */
function RecordLink({
  recordAction,
  storedNote,
}: {
  recordAction: PublicRecordAction | null;
  storedNote?: string | null;
}) {
  // CHECKING IS NOT A GUEST. Rendering the create-account link while the session
  // probe is pending is the false claim this pass removed; no action is the
  // honest answer until there is one.
  if (!recordAction) return null;
  // THE MARK IS ALREADY STORED, so there is nothing here to ask the learner to
  // do. The sentence comes from `storedRecordNote` (lib/app-state.ts), the one
  // owner of these words, and the link is dropped rather than reworded.
  if (storedNote) return <span className="small muted">{storedNote}</span>;
  return <Link className="small" href={recordAction.href}>{recordAction.label}</Link>;
}

function SelfCheck({ item, language = "en" }: { item: AssessmentItem; language?: string }) {
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const hi = language === "hi";
  const bn = language === "bn";
  const id = language === "id";
  const vi = language === "vi";
  const am = language === "am";
  const ha = language === "ha";
  const [ticks, setTicks] = useState<boolean[]>(() => item.marking.map(() => false));
  const [showModel, setShowModel] = useState(false);
  const ticked = ticks.filter(Boolean).length;
  const label = (en: string, esT: string, frT: string, ptT: string, swT: string, arT: string, hiT: string, bnT: string, idT: string, viT: string, amT: string, haT: string) =>
    es ? esT : fr ? frT : pt ? ptT : sw ? swT : ar ? arT : hi ? hiT : bn ? bnT : id ? idT : vi ? viT : am ? amT : ha ? haT : en;
  return (
    <div className="authored-answer" style={{ marginTop: 8 }} data-self-check="1">
      <p className="reading small" style={{ margin: 0 }}>
        {label(
          "Tick each criterion your answer meets, then show the model answer to compare.",
          "Marca cada criterio que cumpla tu respuesta y luego muestra la respuesta modelo para comparar.",
          "Coche chaque critère rempli par ta réponse, puis affiche la réponse modèle pour comparer.",
          "Marque cada critério que sua resposta cumpre e depois mostre a resposta modelo para comparar.",
          "Tia alama kwa kila kigezo unachokifikia, kisha onyesha jibu la mfano kulinganisha.",
          "علّم كل معيار تحققه إجابتك، ثم أظهر الإجابة النموذجية للمقارنة.",
          "हर मानदंड पर निशान लगाइए जो आपका उत्तर पूरा करता है, फिर तुलना के लिए नमूना उत्तर दिखाइए।",
          "আপনার উত্তর যে নিয়ম পূরণ করে সেটিতে টিক দিন, তারপর মেলানোর জন্য আদর্শ উত্তর দেখান।",
          "Centang setiap kriteria yang dipenuhi jawaban Anda, lalu tampilkan jawaban model untuk membandingkan.",
          "Đánh dấu mỗi tiêu chí mà câu trả lời của bạn đạt được, rồi hiện đáp án mẫu để so sánh.",
          "እያንዳንዱን መስፈርት መልስዎ የሚያሟላውን ይምረጡ፣ ከዚያ ለማወዳደር ምሳሌውን መልስ ያሳዩ።",
          "Yi alama ga kowane ma'auni da amsarka ta cika, sannan ka nuna amsar misali don kwatanta."
        )}
      </p>
      <ul className="reading small" style={{ marginTop: 6, listStyle: "none", paddingLeft: 0 }}>
        {item.marking.map((criterion, i) => (
          <li key={criterion} style={{ marginTop: 4 }}>
            <label style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <input
                type="checkbox"
                checked={Boolean(ticks[i])}
                onChange={() => setTicks((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                style={{ marginTop: 3 }}
              />
              <span>{criterion}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="reading small muted" style={{ marginTop: 6, marginBottom: 0 }} data-self-check-count="1">
        {label(
          `${ticked} of ${item.marking.length} criteria ticked`,
          `${ticked} de ${item.marking.length} criterios marcados`,
          `${ticked} critère(s) coché(s) sur ${item.marking.length}`,
          `${ticked} de ${item.marking.length} critérios marcados`,
          `${ticked} kati ya ${item.marking.length} vigezo vimetiwa alama`,
          `${ticked} من ${item.marking.length} معايير معلَّمة`,
          `${item.marking.length} में से ${ticked} मानदंड चिह्नित`,
          `${item.marking.length}টির মধ্যে ${ticked}টি নিয়মে টিক পড়েছে`,
          `${ticked} dari ${item.marking.length} kriteria dicentang`,
          `${ticked}/${item.marking.length} tiêu chí đã đánh dấu`,
          `ከ${item.marking.length} መስፈርቶች ${ticked} ተመርጠዋል`,
          `${ticked} cikin ${item.marking.length} ma'auni an yi alama`
        )}
      </p>
      {!showModel && (
        <button type="button" className="btn ghost small" style={{ marginTop: 6 }} onClick={() => setShowModel(true)} data-self-check-show="1">
          {label(
            "Show model answer",
            "Mostrar la respuesta modelo",
            "Afficher la réponse modèle",
            "Mostrar a resposta modelo",
            "Onyesha jibu la mfano",
            "أظهر الإجابة النموذجية",
            "नमूना उत्तर दिखाइए",
            "আদর্শ উত্তর দেখান",
            "Tampilkan jawaban model",
            "Hiện đáp án mẫu",
            "ምሳሌውን መልስ ያሳዩ",
            "Nuna amsar misali"
          )}
        </button>
      )}
      {showModel && (
        <div data-self-check-model="1">
          <p className="reading lesson-text small" style={{ marginTop: 6, whiteSpace: "pre-wrap" }}>
            {item.modelAnswer}
          </p>
          {item.feedback && (
            <p className="reading lesson-text small" style={{ marginTop: 6 }} data-self-check-feedback="1">
              <strong>{label("Why this is right: ", "Por qué está bien: ", "Pourquoi c'est juste : ", "Por que está certo: ", "Kwa nini ni sahihi: ", "لماذا هذا صحيح: ", "यह सही क्यों है: ", "এটি কেন সঠিক: ", "Mengapa ini benar: ", "Vì sao đúng: ", "ለምን ትክክል ነው: ", "Dalilin da yasa wannan daidai yake: ")}</strong>
              {item.feedback.correct}
            </p>
          )}
          {item.feedback && (
            <p className="reading lesson-text small" style={{ marginTop: 4 }} data-self-check-feedback="2">
              <strong>{label("Why this is not yet right: ", "Por qué todavía no está bien: ", "Pourquoi ce n'est pas encore juste : ", "Por que ainda não está certo: ", "Kwa nini bado si sahihi: ", "لماذا ليس صحيحًا بعد: ", "यह अभी सही क्यों नहीं है: ", "এটি এখনও সঠিক নয় কেন: ", "Mengapa ini belum benar: ", "Vì sao chưa đúng: ", "ለምን እስካሁን ትክክል አይደለም: ", "Dalilin da yasa wannan bai dace ba tukuna: ")}</strong>
              {item.feedback.incorrect}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/** Resolve the learner this submission belongs to. A signed-in profile wins;
 *  otherwise the public lesson creates the SAME lazy anonymous profile `/try`
 *  uses. That creation happens on the first submission, never on render, so a
 *  reader who only reads causes no writes. */
async function learnerForSubmission(learnerId: string | null, anonymous: boolean): Promise<string | null> {
  if (learnerId) return learnerId;
  if (!anonymous) return null;
  return ensureAnonProfile("en");
}

function AssessmentRow({
  lesson,
  item,
  index,
  learnerId,
  recordAction = null,
  storedNote = null,
  anonymous = false,
  waitingForAccount = false,
  language = "en",
  onResult,
}: {
  lesson: AuthoredLesson;
  item: AssessmentItem;
  index: number;
  learnerId: string | null;
  recordAction?: PublicRecordAction | null;
  /** What the table says beside a mark the server already kept (`null` when the
   *  state has its own record link instead). */
  storedNote?: string | null;
  anonymous?: boolean;
  waitingForAccount?: boolean;
  language?: string;
  onResult?: ResultSink;
}) {
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const hi = language === "hi";
  const bn = language === "bn";
  const ha = language === "ha";
  const id = language === "id";
  const vi = language === "vi";
  const am = language === "am";
  const [answer, setAnswer] = useState("");
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // ONE TOKEN PER ATTEMPT. A retry after a dropped response reuses this id, so
  // the ledger recognises the first write instead of recording the same work
  // twice. It is minted on the first submit, not on mount, so an item the
  // learner never tried leaves no id behind.
  const submission = useRef<string | null>(null);
  const recordedLearner = useRef<string | null>(null);
  const gradable = isGradable(item);
  const canMark = Boolean(learnerId) || anonymous;
  const codeLab = item.kind === "code" ? item.code : undefined;

  // Restore the settled result after a reload. The item is one recorded
  // attempt, so a blank enabled box over a recorded answer would invite a
  // second submission that the server would correctly refuse — but the learner
  // would have had to make it to find that out.
  useEffect(() => {
    if (!learnerId || !gradable) return;
    const saved = readStoredAttempt(learnerId, lesson.conceptId, item.id, language);
    if (!saved?.verdict) return;
    if (typeof saved.answer === "string") setAnswer(saved.answer);
    setVerdict(saved.verdict);
    restoreLocalMark(lesson.conceptId, item.id, saved.verdict.correct ? 1 : 0, 1);
    const marks = saved.verdict.marks ?? 1;
    onResult?.(item.id, { awarded: saved.verdict.awarded ?? (saved.verdict.correct ? marks : 0), marks });
  }, [learnerId, lesson.conceptId, item.id, gradable, language, onResult]);

  // A gap-fill, matching, ordering or diagram item has one answer per authored
  // point. Its controls are deliberately ordinary inputs and buttons: dragging
  // is never the only way to answer, and the same controls work with a keyboard.
  if (item.gaps || item.matching || item.ordering || item.diagram) {
    return (
      <InteractionAssessment
        lesson={lesson}
        item={item}
        index={index}
        learnerId={learnerId}
        recordAction={recordAction}
        storedNote={storedNote}
        anonymous={anonymous}
        waitingForAccount={waitingForAccount}
        language={language}
        onResult={onResult}
      />
    );
  }

  // A multi-mark item has one input per part and its own submit: rendering it
  // as a single answer box would collapse independent marks back into one.
  if (item.structured) {
    return (
      <StructuredAssessment
        lesson={lesson}
        item={item}
        index={index}
        learnerId={learnerId}
        recordAction={recordAction}
        storedNote={storedNote}
        anonymous={anonymous}
        waitingForAccount={waitingForAccount}
        language={language}
        structured={item.structured}
        onResult={onResult}
      />
    );
  }

  async function submit(): Promise<void> {
    if (!canMark || waitingForAccount || answer.trim() === "") return;
    setBusy(true);
    setError(null);
    try {
      const id = await learnerForSubmission(learnerId, anonymous);
      if (!id) {
        setError(ar ? "تعذّر فتح سجل تدريب خاص على هذا الجهاز الآن. لم يُسجَّل شيء. أعد المحاولة عندما تتصل بالإنترنت." : hi ? "इस डिवाइस पर अभी एक निजी अभ्यास रिकॉर्ड नहीं खुल सका। कुछ भी दर्ज नहीं हुआ। ऑनलाइन होने पर फिर कोशिश कीजिए।" : bn ? "এই মুহূর্তে এই ডিভাইসে ব্যক্তিগত অনুশীলন রেকর্ড খোলা গেল না। কিছুই নথিভুক্ত হয়নি। সংযোগ থাকলে আবার চেষ্টা করুন।" : id ? "Catatan latihan pribadi tidak dapat dibuka di perangkat ini sekarang. Tidak ada yang dicatat. Coba lagi saat terhubung ke internet." : vi ? "Không thể mở hồ sơ luyện tập riêng tư trên thiết bị này lúc này. Không có gì được ghi lại. Hãy thử lại khi có kết nối mạng." : am ? "በዚህ መሣሪያ ላይ የግል ልምምድ መዝገብ አሁን አልተከፈተም። ምንም አልተመዘገበም። ኢንተርኔት ሲኖር እንደገና ይሞክሩ።" : ha ? "Ba a iya buɗe rikod ɗin aiki na sirri a wannan na'ura a yanzu ba. Ba a rubuta komai ba. Sake ƙoƙari idan ka haɗu da intanet." : pt ? "Não foi possível abrir um registro de prática privado neste aparelho agora. Nada foi registrado. Tente de novo quando estiver conectado." : sw ? "Imeshindikana kufungua kumbukumbu ya mazoezi ya faragha kwenye kifaa hiki sasa. Hakuna kilichoandikwa. Jaribu tena ukiwa umeunganishwa." : fr ? "Un carnet d'exercice privé n'a pas pu être ouvert sur cet appareil maintenant. Rien n'a été enregistré. Réessaie quand tu seras connecté." : "A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.");
        return;
      }
      recordedLearner.current = id;
      const r = await api.lessonCheck({
        id,
        conceptId: lesson.conceptId,
        itemId: item.id,
        answer,
        language,
        submissionId: (submission.current ??= newSubmissionId()),
      });
      setVerdict(r);
      writeStoredAttempt(id, lesson.conceptId, item.id, { answer, verdict: r }, language);
      // The route's readiness check is device-local and only needs the mark.
      // It is deliberately not a second mastery score: the server remains the
      // authority for the answer, and the page says this is a review threshold.
      recordPublicAssessment(lesson.conceptId, item.id, r.correct ? 1 : 0, 1);
      const marks = r.marks ?? 1;
      onResult?.(item.id, { awarded: r.awarded ?? (r.correct ? marks : 0), marks });
    } catch {
      // A refusal is a real answer: the item may have lost its key, or the store
      // may be refusing writes. Saying "could not be marked" is the truth; a
      // fabricated verdict would be worse than no verdict.
      // On the error branch there IS no verdict block, so "check it against the
      // notes below" told the learner to look at something the page had not
      // drawn. Say what is true: nothing was recorded, and the writing is kept.
      setError(hi ? "यह उत्तर अभी अंकित नहीं हो सका। आपका उत्तर ऊपर है — कुछ भी दर्ज नहीं हुआ। फिर कोशिश कीजिए।" : bn ? "এই মুহূর্তে এই উত্তর যাচাই করা গেল না। আপনার লেখা উপরে আছে — কিছুই নথিভুক্ত হয়নি। আবার চেষ্টা করুন।" : id ? "Jawaban ini tidak dapat dinilai sekarang. Tulisan Anda masih di atas — tidak ada yang dicatat. Coba lagi." : vi ? "Không thể chấm câu trả lời này lúc này. Bài viết của bạn vẫn ở trên — không có gì được ghi lại. Hãy thử lại." : am ? "ይህ መልስ አሁን ሊመዘን አልቻለም። ጽሑፍዎ ከላይ አለ — ምንም አልተመዘገበም። እንደገና ይሞክሩ።" : ha ? "Ba a iya ba da maki ga wannan amsar a yanzu ba. Rubutunka na sama yake — ba a rubuta komai ba. Sake ƙoƙari." : pt ? "Esta resposta não pôde ser avaliada agora. Sua escrita continua acima — nada foi registrado. Tente de novo." : sw ? "Jibu hili halikuweza kukaguliwa sasa. Maandishi yako bado yako juu — hakuna kilichoandikwa. Jaribu tena." : fr ? "Cette réponse n'a pas pu être notée pour l'instant. Ton texte est toujours ci-dessus ; rien n'a été enregistré. Réessaie." : "This answer could not be marked just now. Your writing is still above — nothing has been recorded. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function retry(): void {
    const id = recordedLearner.current ?? learnerId;
    if (id) clearStoredAttempt(id, lesson.conceptId, item.id, language);
    submission.current = null;
    setVerdict(null);
    setError(null);
    onResult?.(item.id, null);
  }

  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ display: "flex", gap: 6, alignItems: "flex-start", flexWrap: "wrap" }}>
        <p className="reading" style={{ margin: 0, flex: "1 1 220px", minWidth: 0 }}>
          <strong>{index + 1}.</strong>{" "}
          <span style={{ whiteSpace: "pre-wrap" }}>{item.prompt}</span>
        </p>
        <SpeakButton text={item.prompt} lang={es ? "es" : pt ? "pt" : sw ? "sw" : fr ? "fr" : ar ? "ar" : hi ? "hi" : bn ? "bn" : id ? "id" : vi ? "vi-VN" : am ? "am" : ha ? "ha" : "en"} label={es ? "Leer pregunta" : pt ? "Ler pergunta" : sw ? "Soma swali" : fr ? "Lire la question" : ar ? "اقرأ السؤال" : hi ? "प्रश्न पढ़िए" : bn ? "প্রশ্ন পড়ুন" : id ? "Baca soal" : vi ? "Đọc câu hỏi" : am ? "ጥያቄውን ያንብቡ" : ha ? "Karanta tambaya" : "Read question"} />
      </div>

      {codeLab && (
        <div style={{ marginTop: 10 }}>
          <CodeLab
            starterCode={codeLab.starterCode}
            timeoutMs={codeLab.timeoutMs ?? 12000}
            tests={[...codeLab.tests]}
            prompt={item.prompt}
          />
        </div>
      )}

      {gradable ? (
        <div style={{ marginTop: 8 }}>
          <label className="reading small" htmlFor={`${lesson.conceptId}-${item.id}`}>
            {es ? "Tu respuesta" : pt ? "Sua resposta" : sw ? "Jibu lako" : fr ? "Ta réponse" : ar ? "إجابتك" : hi ? "आपका उत्तर" : bn ? "আপনার উত্তর" : id ? "Jawaban Anda" : vi ? "Câu trả lời của bạn" : am ? "መልስዎ" : ha ? "Amsarka" : "Your answer"}
          </label>
          <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
            <input
              id={`${lesson.conceptId}-${item.id}`}
              className="input"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void submit();
              }}
              // ONE RECORDED ATTEMPT PER ITEM. Once the server has answered,
              // editing the box would look like a second submission while the
              // first is the one in the evidence record. Practice is where a
              // learner tries again.
              inputMode={item.numericAnswer ? "decimal" : "text"}
              enterKeyHint="done"
              autoComplete="off"
              disabled={busy || !!verdict || waitingForAccount}
              style={{ flex: "1 1 220px" }}
            />
            {canMark && (
              <button
                type="button"
                className="btn"
                onClick={() => void submit()}
                disabled={busy || waitingForAccount || answer.trim() === "" || !!verdict}
              >
                {busy ? (es ? "Comprobando…" : pt ? "Conferindo…" : sw ? "Inakaguliwa…" : fr ? "Vérification…" : ar ? "جارٍ التحقق…" : hi ? "जाँच हो रही है…" : bn ? "যাচাই হচ্ছে…" : id ? "Memeriksa…" : vi ? "Đang kiểm tra…" : am ? "በመመርመር ላይ…" : ha ? "Ana dubawa…" : "Checking…") : verdict ? (es ? "Respondido" : pt ? "Respondido" : sw ? "Imejibiwa" : fr ? "Répondu" : ar ? "تمت الإجابة" : hi ? "उत्तर दिया गया" : bn ? "উত্তর দেওয়া হয়েছে" : id ? "Sudah dijawab" : vi ? "Đã trả lời" : am ? "ተመልሷል" : ha ? "An amsa" : "Answered") : (es ? "Comprobar" : pt ? "Conferir" : sw ? "Kagua" : fr ? "Vérifier" : ar ? "تحقق" : hi ? "जाँचिए" : bn ? "যাচাই করুন" : id ? "Periksa" : vi ? "Kiểm tra" : am ? "ያረጋግጡ" : ha ? "Duba" : "Check")}
              </button>
            )}
          </div>
          {!canMark && <SelfCheck item={item} language={language} />}
          {error && (
            <p className="reading small" style={{ marginTop: 6 }}>
              {error}
            </p>
          )}
          {verdict && (
            <div style={{ marginTop: 10 }} role="status" aria-live="polite" data-assessment-verdict="1">
              <p className="reading" style={{ margin: 0 }}>
                <strong className={verdict.correct ? "yes" : "no"}>
                  {verdict.correct ? (es ? "Correcto" : pt ? "Certo" : sw ? "Sahihi" : fr ? "Juste" : ar ? "صحيح" : hi ? "सही" : bn ? "সঠিক" : id ? "Benar" : vi ? "Đúng" : am ? "ትክክል" : ha ? "Daidai" : "Correct") : (es ? "Todavía no" : pt ? "Ainda não" : sw ? "Bado" : fr ? "Pas encore" : ar ? "ليس بعد" : hi ? "अभी नहीं" : bn ? "এখনও নয়" : id ? "Belum tepat" : vi ? "Chưa đúng" : am ? "እስካሁን አይደለም" : ha ? "Ba tukuna ba" : "Not yet")}
                </strong>{" — "}
                <span className="small muted">
                  {verdict.duplicate
                    ? es ? "este nuevo intento actualizó tu comprobación local; la primera respuesta registrada sigue siendo la evidencia" : pt ? "esta nova tentativa atualizou sua verificação local; a primeira resposta registrada continua sendo a evidência" : sw ? "jaribio hili jipya limesasisha ukaguzi wako wa kifaa; jibu la kwanza lililoandikwa bado ni ushahidi" : fr ? "cette nouvelle tentative a mis à jour ta vérification locale ; la première réponse enregistrée reste la preuve" : ar ? "حدّثت هذه المحاولة الجديدة تحققك المحلي؛ وتبقى أول إجابة مسجلة هي الدليل" : hi ? "इस दोहराव ने आपकी स्थानीय जाँच अपडेट की; पहला दर्ज प्रयास ही प्रमाण है" : bn ? "এই আবার চেষ্টা আপনার স্থানীয় যাচাই হালিয়েছে; প্রথম নথিভুক্ত চেষ্টাই প্রমাণ হিসেবে থাকবে" : id ? "percobaan ulang ini memperbarui pemeriksaan lokal Anda; percobaan pertama yang tercatat tetap menjadi bukti" : vi ? "lần thử lại này đã cập nhật kiểm tra cục bộ của bạn; lần thử đầu tiên được ghi vẫn là bằng chứng" : am ? "ይህ ድጋሚ ሙከራ የአካባቢዎን ማረጋገጫ አዘምኗል፤ መጀመሪያ የተመዘገበው ሙከራ ማስረጃ ሆኖ ይቀመጣል" : ha ? "wannan sake ƙoƙarin ya sabunta dubanka na gida; amsar farko da aka rubuta ita ce shaidar" : "this retry updated your local check; the first recorded attempt remains the evidence entry"
                    : verdict.correct
                      ? es ? "registrada en este concepto como respuesta autónoma" : pt ? "registrada neste conceito como resposta autônoma" : sw ? "imeandikwa kwenye dhana hii kama jibu huru" : fr ? "enregistrée sur ce concept comme réponse autonome" : ar ? "مسجلة على هذا المفهوم بوصفها إجابة مستقلة" : hi ? "इस अवधारणा पर स्वतंत्र उत्तर के रूप में दर्ज किया गया" : bn ? "এই ধারণায় স্বতন্ত্র উত্তর হিসেবে নথিভুক্ত হয়েছে" : id ? "tercatat pada konsep ini sebagai jawaban mandiri" : vi ? "được ghi cho khái niệm này như một câu trả lời tự làm" : am ? "በዚህ ሐሳብ ላይ ገለልተኛ መልስ ሆኖ ተመዝግቧል" : ha ? "an rubuta a wannan ra'ayi a matsayin amsa mai zaman kanta" : "recorded on this concept as an independent answer"
                      : es ? "registrada como primer intento incorrecto; una evidencia, no un fracaso" : pt ? "registrada como primeira tentativa errada; uma evidência, não um fracasso" : sw ? "imeandikwa kama jaribio la kwanza lisilo sahihi; ni ushahidi, si kushindwa" : fr ? "enregistrée comme première tentative fausse ; une preuve, pas un échec" : ar ? "مسجلة كمحاولة أولى خاطئة؛ دليل لا فشل" : hi ? "पहले गलत प्रयास के रूप में दर्ज; यह प्रमाण है, विफलता नहीं" : bn ? "প্রথম ভুল চেষ্টা হিসেবে নথিভুক্ত; এটি প্রমাণ, ব্যর্থতা নয়" : id ? "tercatat sebagai percobaan pertama yang salah; ini bukti, bukan kegagalan" : vi ? "được ghi là lần thử đầu tiên chưa đúng; đây là bằng chứng, không phải thất bại" : am ? "መጀመሪያ የተሳሳተ ሙከራ ሆኖ ተመዝግቧል፤ ማስረጃ ነው፣ ውድቀት አይደለም" : ha ? "an rubuta a matsayin yunƙuri na farko da ba daidai ba; shaida ce, ba gazawa ba" : "recorded as a wrong first attempt; evidence, not a failure"}
                </span>
              </p>
              <div className="actions" style={{ marginTop: 6 }}>
                <RecordLink recordAction={recordAction} storedNote={storedNote} />
                {!verdict.correct && (
                  <button type="button" className="btn ghost small" onClick={retry}>{es ? "Intentar esta pregunta otra vez" : pt ? "Tentar esta pergunta de novo" : sw ? "Jaribu swali hili tena" : fr ? "Réessayer cette question" : ar ? "أعد محاولة هذا السؤال" : hi ? "इस प्रश्न को फिर कीजिए" : bn ? "এই প্রশ্নটি আবার করুন" : id ? "Coba butir ini lagi" : vi ? "Thử lại câu này" : am ? "ይህን ጥያቄ እንደገና ይሞክሩ" : ha ? "Gwada wannan tambaya kuma" : "Try this item again"}</button>
                )}
                <Link className="small" href={`/try/${lesson.conceptId}`}>{es ? "Probar otra pregunta calificada →" : pt ? "Tentar outra pergunta avaliada →" : sw ? "Jaribu swali lingine lililo na alama →" : fr ? "Essayer une autre question notée →" : ar ? "جرّب سؤالًا مُصحَّحًا آخر ←" : hi ? "एक और अंकित प्रश्न आज़माइए →" : bn ? "আরেকটি নম্বরসহ প্রশ্ন চেষ্টা করুন →" : id ? "Coba soal bertanda lain →" : vi ? "Thử một câu hỏi có chấm điểm khác →" : am ? "ሌላ የነጥብ ጥያቄ ይሞክሩ →" : ha ? "Gwada wata tambaya mai maki →" : "Try another marked question →"}</Link>
                {!verdict.correct && <a className="small" href="#lesson-misconceptions">{es ? "Repasar el error frecuente ↑" : pt ? "Rever o erro comum ↑" : sw ? "Pitia kosa la kawaida ↑" : fr ? "Revoir l'erreur fréquente ↑" : ar ? "راجع الخطوة الخاطئة ↑" : hi ? "गलत कदम देखिए ↑" : bn ? "ভুল ধাপ দেখুন ↑" : id ? "Tinjau langkah yang salah ↑" : vi ? "Xem lại bước làm sai ↑" : am ? "የተሳሳተውን እርምጃ ይመልከቱ ↑" : ha ? "Duba matakin da ba daidai ba ↑" : "Review the wrong move ↑"}</a>}
              </div>
              {verdict.feedback && (
                <p className="reading lesson-text small" style={{ marginTop: 8 }} data-lesson-feedback="1">
                  <strong>{es ? (verdict.correct ? "Por qué está bien: " : "Por qué todavía no está bien: ") : pt ? (verdict.correct ? "Por que está certo: " : "Por que ainda não está certo: ") : sw ? (verdict.correct ? "Kwa nini ni sahihi: " : "Kwa nini bado si sahihi: ") : fr ? (verdict.correct ? "Pourquoi c'est juste : " : "Pourquoi ce n'est pas encore juste : ") : ar ? (verdict.correct ? "لماذا هذا صحيح: " : "لماذا ليس صحيحًا بعد: ") : hi ? (verdict.correct ? "यह सही क्यों है: " : "यह अभी सही क्यों नहीं है: ") : bn ? (verdict.correct ? "এটি কেন সঠিক: " : "এটি এখনও সঠিক নয় কেন: ") : id ? (verdict.correct ? "Mengapa ini benar: " : "Mengapa ini belum benar: ") : vi ? (verdict.correct ? "Vì sao đúng: " : "Vì sao chưa đúng: ") : am ? (verdict.correct ? "ለምን ትክክል ነው: " : "ለምን እስካሁን ትክክል አይደለም: ") : ha ? (verdict.correct ? "Dalilin da yasa wannan daidai yake: " : "Dalilin da yasa wannan bai dace ba tukuna: ") : (verdict.correct ? "Why this is right: " : "Why this is not yet right: ")}</strong>
                  {verdict.correct ? verdict.feedback.correct : verdict.feedback.incorrect}
                </p>
              )}
              <p className="reading lesson-text small" style={{ marginTop: 6, whiteSpace: "pre-wrap" }}>
                {verdict.modelAnswer}
              </p>
              <ul className="reading small muted" style={{ marginTop: 6 }}>
                {verdict.marking.map((criterion) => (
                  <li key={criterion}>{criterion}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <>
          {item.scored === false && (
            <p className="reading small" data-unscored-reflection="1" style={{ marginTop: 8 }}>
              {es ? (
                <><b>Reflexión no calificada.</b> No cuenta para el dominio. Escribe tu razonamiento y luego compáralo con los criterios de abajo; no se registra ninguna nota y no se inventa ninguna nota modelo a partir de tus palabras.</>
              ) : pt ? (
                <><b>Reflexão não avaliada.</b> Ela não conta para o domínio. Escreva seu raciocínio, depois compare com os critérios abaixo; nenhuma nota é registrada e nenhuma nota de modelo é inventada a partir das suas palavras.</>
              ) : sw ? (
                <><b>Tafakari isiyo na alama.</b> Haihesabiwi katika umahiri. Andika hoja zako, kisha zilinganishe na vigezo vilivyo chini; hakuna alama inayoandikwa na hakuna alama ya mfano inayobuniwa kutoka kwa maneno yako.</>
              ) : fr ? (
                <><b>Réflexion non notée.</b> Elle ne compte pas pour la maîtrise. Écris ton raisonnement, puis compare-le aux critères ci-dessous ; aucun point n'est enregistré et aucun score de modèle n'est inventé à partir de tes mots.</>
              ) : ar ? (
                <><b>تأمل غير مُصحَّح.</b> لا يُحتسب ضمن الإتقان. اكتب استدلالك ثم قيّمه وفق المعايير أدناه؛ لا تُسجَّل علامة ولا تُختلق درجة من كلماتك.</>
              ) : bn ? (
                <><b>নম্বর ছাড়া ভাবনা।</b> এটি দক্ষতায় গোনা হয় না। নিজের যুক্তি লিখুন, তারপর নিচের নিয়মে সেটি যাচাই করুন; কোনো নম্বর নথিভুক্ত হয় না এবং আপনার কথার থেকে কোনো আদর্শ নম্বর বানানো হয় না।</>
              ) : id ? (
                <><b>Refleksi tanpa nilai.</b> Ini tidak dihitung untuk penguasaan. Tulis penalaran Anda, lalu nilai dengan kriteria di bawah; tidak ada nilai yang dicatat dan tidak ada skor model yang dibuat dari kata-kata Anda.</>
              ) : vi ? (
                <><b>Suy ngẫm không chấm điểm.</b> Nội dung này không tính vào mức thông thạo. Hãy viết lập luận của bạn, rồi tự đánh giá theo tiêu chí bên dưới; không có điểm nào được ghi và không có điểm mô hình nào được tạo từ lời của bạn.</>
              ) : am ? (
                <><b>ነጥብ የሌለው አስተሳሰብ።</b> ይህ ወደ ብቃት አይቆጠርም። አስተሳሰብዎን ይጻፉ፣ ከዚያ ከታች ካሉት መስፈርቶች ጋር ይወዳድሩት፤ ምንም ነጥብ አይመዘገብም ከቃላትዎም ምሳሌ ነጥብ አይፈጠርም።</>
              ) : ha ? (
                <><b>Tunani maras maki.</b> Ba a ƙidaya shi cikin ƙwarewa. Rubuta tunaninka, sannan ka kwatanta shi da ka'idojin da ke ƙasa; ba a rubuta maki kuma ba a ƙirƙira maki daga kalmominka.</>
              ) : hi ? (
                <><b>बिना अंक वाला चिंतन।</b> यह दक्षता में नहीं गिना जाता। अपना तर्क लिखिए, फिर नीचे दिए मानदंडों से उसकी परख कीजिए; कोई अंक दर्ज नहीं होता और आपके शब्दों से कोई नमूना अंक नहीं गढ़ा जाता।</>
              ) : (
                <><b>Unscored reflection.</b> This does not count towards mastery. Write your reasoning, then judge it against the criteria below; no mark is recorded and no model score is invented from your words.</>
              )}
            </p>
          )}
          <label
            className="reading small"
            htmlFor={`${lesson.conceptId}-${item.id}-notes`}
            style={{ display: "block", marginTop: 8 }}
          >
            {es ? "Tu respuesta" : pt ? "Sua resposta" : sw ? "Jibu lako" : fr ? "Ta réponse" : ar ? "إجابتك" : hi ? "आपका उत्तर" : bn ? "আপনার উত্তর" : id ? "Jawaban Anda" : vi ? "Câu trả lời của bạn" : am ? "መልስዎ" : ha ? "Amsarka" : "Your answer"} <span className="muted">{es ? "(no calificada)" : pt ? "(não avaliada)" : sw ? "(haijakaguliwa)" : fr ? "(non notée)" : ar ? "(غير مُصحَّحة)" : hi ? "(बिना अंक)" : bn ? "(নম্বর ছাড়া)" : id ? "(tidak dinilai)" : vi ? "(không chấm điểm)" : am ? "(ነጥብ አልተሰጠውም)" : ha ? "(ba a ba da maki ba)" : "(not marked)"}</span>
          </label>
          <textarea
            id={`${lesson.conceptId}-${item.id}-notes`}
            className="input"
            rows={3}
            style={{ marginTop: 6, width: "100%" }}
          />
          <details className="authored-answer" style={{ marginTop: 8 }}>
            <summary className="reading small disclosure-row">{es ? "Comparar con la respuesta modelo y los criterios" : pt ? "Comparar com a resposta modelo e os critérios" : sw ? "Linganisha na jibu la mfano na vigezo" : fr ? "Comparer avec la réponse modèle et les critères" : language === "ar" ? "قارن بالإجابة النموذجية والمعايير" : language === "hi" ? "नमूना उत्तर और मानदंडों से तुलना कीजिए" : language === "bn" ? "আদর্শ উত্তর ও নিয়মের সঙ্গে মেলানো" : language === "id" ? "Bandingkan dengan jawaban model dan kriteria" : vi ? "So sánh với đáp án mẫu và tiêu chí chấm" : language === "am" ? "ከምሳሌ መልስና መስፈርቶች ጋር ያወዳድሩ" : language === "ha" ? "Kwatanta da amsar misali da ka'idoji" : "Compare with the model answer and criteria"}</summary>
            {codeLab && (
            <p className="reading small muted" style={{ marginTop: 6 }}>
              {language === "bn" ? (
                <>যাচাইগুলো বালুচরে বদ্ধ ব্রাউজার ল্যাবে চলে। সেগুলো পাস করা দরকারি অনুশীলনের মতামত, নথিভুক্ত নম্বর নয়; প্রোগ্রাম যে ব্যাখ্যা দেখাতে পারে না, তা যাচাই করতে নিচের আদর্শ উত্তর ও নিয়ম দেখুন।</>
              ) : language === "id" ? (
                <>Pemeriksaan berjalan di laboratorium browser ber-sandbox. Lulus pemeriksaan adalah umpan balik latihan yang berguna, bukan nilai tercatat; gunakan jawaban model dan kriteria di bawah untuk menilai penjelasan yang tidak dapat ditunjukkan program Anda.</>
              ) : language === "vi" ? (
                <>Các bước kiểm tra chạy trong phòng thí nghiệm trình duyệt được cách ly. Vượt qua chúng là phản hồi luyện tập hữu ích, không phải điểm được ghi; hãy dùng đáp án mẫu và tiêu chí bên dưới để đánh giá phần giải thích mà chương trình của bạn không thể hiển thị.</>
              ) : language === "am" ? (
                <>እነዚህ ምርመራዎች በሳንድቦክስ በተዘጋ የአሳሽ ላቦራቶሪ ይሠራሉ። ማለፋቸው ጠቃሚ የልምምድ ምላሽ ነው፣ የተመዘገበ ነጥብ አይደለም፤ ፕሮግራሙ ማሳየት የማይችለውን ማብራሪያ ለመመዘን ከታች ያለውን ምሳሌ መልስና መስፈርቶች ይጠቀሙ።</>
              ) : language === "ha" ? (
                <>Waɗannan gwaje-gwajen suna gudana a cikin dakin gwaji na browser da ke cikin sandbox. Cin nasara a kansu amsa ce mai amfani don horo, ba maki da aka rubuta ba; yi amfani da amsar misali da ka'idojin da ke ƙasa don tantance bayanin da shirinka ba zai iya nunawa ba.</>
              ) : language === "hi" ? (
                <>जाँचें सैंडबॉक्स किए ब्राउज़र लैब में चलती हैं। उनका पास होना उपयोगी अभ्यास प्रतिक्रिया है, दर्ज अंक नहीं; प्रोग्राम जो व्याख्या नहीं दिखा सकता, उसे परखने के लिए नीचे नमूना उत्तर और मानदंड देखिए।</>
              ) : language === "sw" ? (
                <>Ukaguzi huu hufanyika katika maabara ya kivinjari iliyofungwa. Kuupita ni maoni muhimu ya mazoezi, si alama iliyoandikwa; tumia jibu la mfano na vigezo vilivyo chini kupima maelezo ambayo programu yako haiwezi kuonyesha.</>
              ) : (
                <>The checks run in the sandboxed browser lab. Passing them is useful practice
              feedback, not a recorded mark; use the model answer and criteria below to judge
              the explanation your program cannot show.</>
              )}
            </p>
          )}
            <p className="reading small muted" style={{ marginTop: 6 }}>
              {language === "es"
                ? "Esta respuesta no se puede calificar automáticamente — escríbela primero y luego compárala con los criterios."
                : language === "fr"
                ? "Cette réponse ne peut pas être notée automatiquement — écris-la d'abord, puis compare-la aux critères."
                : language === "ar"
                ? "لا تُصحَّح هذه الإجابة آليًا — اكتبها أولًا ثم قيّمها وفق المعايير."
                : language === "hi"
                  ? "इसे स्वतः अंकित नहीं किया जा सकता — पहले इसे लिखिए, फिर मानदंडों से परखिए।"
                  : language === "bn"
                    ? "এটি স্বয়ংক্রিয়ভাবে নম্বর দেওয়া যায় না — আগে লিখুন, তারপর নিয়মে যাচাই করুন।"
                    : language === "id"
                      ? "Jawaban ini tidak dapat dinilai otomatis — tulis dulu, lalu nilai dengan kriteria."
                    : language === "vi"
                      ? "Câu trả lời này không thể chấm tự động — hãy viết trước, rồi tự đánh giá theo tiêu chí."
 : language === "am"
                      ? "ይህ በራስሰር አይመዘንም — መጀመሪያ ይጻፉ፣ ከዚያ በመስፈርቶቹ ይወስኑ።"
                      : language === "ha"
                      ? "Ba a iya ba wa wannan maki kai tsaye ba — rubuta shi da farko, sannan ka tantance shi da ka'idoji."
                      : language === "sw"
                      ? "Jibu hili haliwezi kukaguliwa kiotomatiki — liandike kwanza, kisha lipime kwa vigezo."
                      : "This one cannot be marked automatically — write it first, then judge it against the criteria."}
            </p>
            <p
              className="reading lesson-text small"
              style={{ marginTop: 6, whiteSpace: "pre-wrap" }}
            >
              {item.modelAnswer}
            </p>
            <ul className="reading small muted" style={{ marginTop: 6 }}>
              {item.marking.map((criterion) => (
                <li key={criterion}>{criterion}</li>
              ))}
            </ul>
          </details>
        </>
      )}
    </div>
  );
}

function InteractionAssessment({
  lesson,
  item,
  index,
  learnerId,
  recordAction = null,
  storedNote = null,
  anonymous = false,
  waitingForAccount = false,
  language = "en",
  onResult,
}: {
  lesson: AuthoredLesson;
  item: AssessmentItem;
  index: number;
  learnerId: string | null;
  recordAction?: PublicRecordAction | null;
  /** What the table says beside a mark the server already kept (`null` when the
   *  state has its own record link instead). */
  storedNote?: string | null;
  anonymous?: boolean;
  waitingForAccount?: boolean;
  language?: string;
  onResult?: ResultSink;
}) {
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const hi = language === "hi";
  const bn = language === "bn";
  const ha = language === "ha";
  const id = language === "id";
  const vi = language === "vi";
  const am = language === "am";
  const gapSpec = item.gaps;
  const matching = item.matching;
  const ordering = item.ordering;
  const diagram = item.diagram;
  const [gapAnswers, setGapAnswers] = useState<Record<string, string>>(() =>
    Object.fromEntries((gapSpec?.gaps ?? []).map((gap) => [gap.id, ""])),
  );
  const [focusedGap, setFocusedGap] = useState<string | null>(null);
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>(() =>
    Object.fromEntries((matching?.left ?? []).map((left) => [left.id, ""])),
  );
  const [order, setOrder] = useState<string[]>(() => (ordering?.items ?? []).map((entry) => entry.id));
  const [labelAnswers, setLabelAnswers] = useState<Record<string, string>>(() =>
    Object.fromEntries((diagram?.labels ?? []).map((label) => [label.id, ""])),
  );
  const [verdict, setVerdict] = useState<api.LessonCheckResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submission = useRef<string | null>(null);
  const recordedLearner = useRef<string | null>(null);
  const canMark = Boolean(learnerId) || anonymous;

  useEffect(() => {
    if (!learnerId) return;
    const saved = readStoredAttempt(learnerId, lesson.conceptId, item.id, language);
    if (!saved?.verdict || !Array.isArray(saved.answers)) return;
    if (gapSpec) {
      setGapAnswers(Object.fromEntries(gapSpec.gaps.map((gap, i) => [gap.id, saved.answers![i] ?? ""])));
    } else if (matching) {
      setMatchAnswers(Object.fromEntries(matching.left.map((left, i) => [left.id, saved.answers![i] ?? ""])));
    } else if (ordering) {
      setOrder(saved.answers);
    } else if (diagram) {
      setLabelAnswers(Object.fromEntries(diagram.labels.map((label, i) => [label.id, saved.answers![i] ?? ""])));
    }
    setVerdict(saved.verdict);
    restoreLocalMark(lesson.conceptId, item.id, saved.verdict.awarded ?? 0, saved.verdict.marks ?? 0);
    const marks = saved.verdict.marks ?? Math.max(1, saved.answers?.length ?? 1);
    onResult?.(item.id, { awarded: saved.verdict.awarded ?? (saved.verdict.correct ? marks : 0), marks });
  }, [learnerId, lesson.conceptId, item.id, gapSpec, matching, ordering, diagram, onResult]);

  const answers = gapSpec
    ? gapSpec.gaps.map((gap) => gapAnswers[gap.id] ?? "")
    : matching
      ? matching.left.map((left) => matchAnswers[left.id] ?? "")
      : ordering
        ? order
        : diagram
          ? diagram.labels.map((label) => labelAnswers[label.id] ?? "")
          : [];
  const started = answers.some((answer) => answer.trim() !== "");

  async function submit(): Promise<void> {
    if (!canMark || waitingForAccount || !started) return;
    setBusy(true);
    setError(null);
    try {
      const id = await learnerForSubmission(learnerId, anonymous);
      if (!id) {
        setError(ar ? "تعذّر فتح سجل تدريب خاص على هذا الجهاز الآن. لم يُسجَّل شيء. أعد المحاولة عندما تتصل بالإنترنت." : hi ? "इस डिवाइस पर अभी एक निजी अभ्यास रिकॉर्ड नहीं खुल सका। कुछ भी दर्ज नहीं हुआ। ऑनलाइन होने पर फिर कोशिश कीजिए।" : bn ? "এই মুহূর্তে এই ডিভাইসে ব্যক্তিগত অনুশীলন রেকর্ড খোলা গেল না। কিছুই নথিভুক্ত হয়নি। সংযোগ থাকলে আবার চেষ্টা করুন।" : id ? "Catatan latihan pribadi tidak dapat dibuka di perangkat ini sekarang. Tidak ada yang dicatat. Coba lagi saat terhubung ke internet." : vi ? "Không thể mở hồ sơ luyện tập riêng tư trên thiết bị này lúc này. Không có gì được ghi lại. Hãy thử lại khi có kết nối mạng." : am ? "በዚህ መሣሪያ ላይ የግል ልምምድ መዝገብ አሁን አልተከፈተም። ምንም አልተመዘገበም። ኢንተርኔት ሲኖር እንደገና ይሞክሩ።" : ha ? "Ba a iya buɗe rikod ɗin aiki na sirri a wannan na'ura a yanzu ba. Ba a rubuta komai ba. Sake ƙoƙari idan ka haɗu da intanet." : pt ? "Não foi possível abrir um registro de prática privado neste aparelho agora. Nada foi registrado. Tente de novo quando estiver conectado." : sw ? "Imeshindikana kufungua kumbukumbu ya mazoezi ya faragha kwenye kifaa hiki sasa. Hakuna kilichoandikwa. Jaribu tena ukiwa umeunganishwa." : fr ? "Un carnet d'exercice privé n'a pas pu être ouvert sur cet appareil maintenant. Rien n'a été enregistré. Réessaie quand tu seras connecté." : "A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.");
        return;
      }
      recordedLearner.current = id;
      const r = await api.lessonCheck({
        id,
        conceptId: lesson.conceptId,
        itemId: item.id,
        answers,
        language,
        submissionId: (submission.current ??= newSubmissionId()),
      });
      setVerdict(r);
      writeStoredAttempt(id, lesson.conceptId, item.id, { answers, verdict: r }, language);
      const marks = r.marks ?? Math.max(1, answers.length);
      const awarded = r.awarded ?? (r.correct ? marks : 0);
      recordPublicAssessment(lesson.conceptId, item.id, awarded, marks);
      onResult?.(item.id, { awarded, marks });
    } catch {
      setError(ar ? "تعذّر تصحيح هذه الإجابة الآن. إجاباتك باقية أعلاه — لم يُسجَّل شيء. أعد المحاولة." : hi ? "यह उत्तर अभी अंकित नहीं हो सका। आपके उत्तर ऊपर हैं — कुछ भी दर्ज नहीं हुआ। फिर कोशिश कीजिए।" : bn ? "এই মুহূর্তে এই উত্তর যাচাই করা গেল না। আপনার উত্তর উপরে আছে — কিছুই নথিভুক্ত হয়নি। আবার চেষ্টা করুন।" : id ? "Jawaban ini tidak dapat dinilai sekarang. Jawaban Anda masih di atas — tidak ada yang dicatat. Coba lagi." : vi ? "Không thể chấm câu trả lời này lúc này. Câu trả lời của bạn vẫn ở trên — không có gì được ghi lại. Hãy thử lại." : am ? "ይህ መልስ አሁን ሊመዘን አልቻለም። መልሶችዎ ከላይ አሉ — ምንም አልተመዘገበም። እንደገና ይሞክሩ።" : ha ? "Ba a iya ba da maki ga wannan amsar a yanzu ba. Amsoshinka na sama suke — ba a rubuta komai ba. Sake ƙoƙari." : pt ? "Não foi possível avaliar esta resposta agora. Suas respostas continuam acima — nada foi registrado. Tente de novo." : sw ? "Imeshindikana kukagua jibu hili sasa. Majibu yako bado yako juu — hakuna kilichoandikwa. Jaribu tena." : fr ? "Cette réponse n'a pas pu être notée pour l'instant. Tes réponses sont toujours ci-dessus ; rien n'a été enregistré. Réessaie." : "This response could not be marked just now. Your answers are still above — nothing has been recorded. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function retry(): void {
    const id = recordedLearner.current ?? learnerId;
    if (id) clearStoredAttempt(id, lesson.conceptId, item.id, language);
    submission.current = null;
    setVerdict(null);
    setError(null);
    onResult?.(item.id, null);
  }

  const templateParts = gapSpec ? gapSpec.template.split(/(\[\[[a-z0-9-]+\]\])/gi) : [];

  return (
    <div style={{ marginTop: 14 }} data-interaction-item={item.id} data-interaction-kind={item.kind}>
      <div style={{ display: "flex", gap: 6, alignItems: "flex-start", flexWrap: "wrap" }}>
        <p className="reading" style={{ margin: 0, flex: "1 1 220px", minWidth: 0 }}>
          <strong>{index + 1}.</strong>{" "}
          <span style={{ whiteSpace: "pre-wrap" }}>{gapSpec ? (es ? "Completa cada hueco de la frase." : pt ? "Complete cada lacuna da frase." : sw ? "Jaza kila pengo la sentensi." : fr ? "Complète chaque trou dans la phrase." : ar ? "أكمل كل فراغ في الجملة." : hi ? "वाक्य में हर रिक्त स्थान भरिए।" : bn ? "বাক্যের প্রতিটি শূন্যস্থান পূরণ করুন।" : id ? "Isi setiap celah dalam kalimat." : vi ? "Điền mọi chỗ trống trong câu." : am ? "በዓረፍተ ነገሩ ውስጥ እያንዳንዱን ክፍተት ይሙሉ።" : ha ? "Cika kowane rami a jumlar." : "Complete every gap in the sentence.") : item.prompt}</span>
        </p>
        <SpeakButton text={gapSpec ? `${es ? "Completa cada hueco. " : pt ? "Complete cada lacuna. " : sw ? "Jaza kila pengo. " : fr ? "Complète chaque trou. " : ar ? "أكمل كل فراغ. " : hi ? "हर रिक्त स्थान भरिए। " : bn ? "প্রতিটি শূন্যস্থান পূরণ করুন। " : id ? "Isi setiap celah. " : vi ? "Điền mọi chỗ trống. " : am ? "እያንዳንዱን ክፍተት ይሙሉ። " : ha ? "Cika kowane rami. " : "Complete every gap. "}${item.prompt}` : item.prompt} lang={es ? "es" : pt ? "pt" : sw ? "sw" : fr ? "fr" : ar ? "ar" : hi ? "hi" : bn ? "bn" : id ? "id" : vi ? "vi-VN" : am ? "am" : ha ? "ha" : "en"} label={es ? "Leer pregunta" : pt ? "Ler pergunta" : sw ? "Soma swali" : fr ? "Lire la question" : ar ? "اقرأ السؤال" : hi ? "प्रश्न पढ़िए" : bn ? "প্রশ্ন পড়ুন" : id ? "Baca soal" : vi ? "Đọc câu hỏi" : am ? "ጥያቄውን ያንብቡ" : ha ? "Karanta tambaya" : "Read question"} />
      </div>
      <p className="reading small muted" style={{ marginTop: 6 }}>
        {es ? "Cada punto se corrige por separado: una parte correcta conserva sus puntos. Todos los controles funcionan con el teclado; no hay que arrastrar nada." : pt ? "Cada ponto é corrigido separadamente: uma parte certa mantém seus pontos. Todos os controles funcionam pelo teclado; nada precisa ser arrastado." : sw ? "Kila hoja hukaguliwa peke yake: sehemu sahihi inatunza alama zake. Vidhibiti vyote hufanya kazi kwa kibodi; hakuna kinachohitaji kuvutwa." : fr ? "Chaque point est corrigé séparément : une partie juste garde ses points. Tous les contrôles fonctionnent au clavier ; rien ne doit être glissé." : ar ? "تُصحَّح كل نقطة على حدة، فتحتفظ الأجزاء الصحيحة بعلاماتها. كل الأدوات تعمل بلوحة المفاتيح؛ ولا يلزم سحب أي شيء." : hi ? "हर बिंदु अलग-अलग अंकित होता है, इसलिए सही भाग अपना अंक बनाए रखता है। हर नियंत्रण कीबोर्ड से चलता है; कुछ भी खींचना नहीं है।" : bn ? "প্রতিটি অংশ আলাদাভাবে নম্বর পায়, তাই সঠিক অংশ তার নম্বর রাখে। সব নিয়ন্ত্রণ কীবোর্ডে চলে; কিছু টেনে সরাতে হয় না।" : id ? "Setiap poin dinilai terpisah, jadi bagian yang benar mempertahankan nilainya. Semua kontrol bekerja dengan papan ketik; tidak ada yang perlu diseret." : vi ? "Mỗi phần được chấm riêng, nên phần làm đúng vẫn giữ điểm của nó. Mọi thao tác đều dùng được bàn phím; không cần kéo thả." : am ? "እያንዳንዱ ክፍል ለየብቻ ነጥብ ያገኛል፣ ስለዚህ ትክክለኛው ክፍል የራሱን ነጥብ ይይዛል። ሁሉም መቆጣጠሪያዎች በቁልፍ ሰሌዳ ይሠራሉ፤ መጎተት አያስፈልግም።" : ha ? "Ana ba da maki ga kowane sashe daban, don haka sashin da ya dace yana riƙe da makinsa. Duk na'urorin suna aiki da maballin rubutu; ba a buƙatar jan komai." : "Each point is marked independently, so a correct part keeps its mark. Every control works with a keyboard; nothing has to be dragged."}
      </p>

      {gapSpec && (
        <div style={{ marginTop: 10 }}>
          <p className="reading" style={{ whiteSpace: "pre-wrap", lineHeight: 2.1 }}>
            {templateParts.map((part, partIndex) => {
              const match = /^\[\[([a-z0-9-]+)\]\]$/i.exec(part);
              if (!match) return <span key={`text-${partIndex}`}>{part}</span>;
              const gap = gapSpec.gaps.find((candidate) => candidate.id === match[1]);
              if (!gap) return <span key={`missing-${partIndex}`}>{part}</span>;
              return (
                <input
                  key={`gap-${gap.id}`}
                  id={`${lesson.conceptId}-${item.id}-${gap.id}`}
                  className="input"
                  data-gap={gap.id}
                  aria-label={gap.label}
                  value={gapAnswers[gap.id] ?? ""}
                  onFocus={() => setFocusedGap(gap.id)}
                  onChange={(e) => setGapAnswers((prev) => ({ ...prev, [gap.id]: e.target.value }))}
                  disabled={busy || !!verdict || waitingForAccount}
                  inputMode={gap.numeric ? "decimal" : "text"}
                  size={gap.size ?? 14}
                  style={{ margin: "0 4px", maxWidth: "100%" }}
                />
              );
            })}
          </p>
          {gapSpec.wordBank && gapSpec.wordBank.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }} aria-label={es ? "Banco de palabras" : pt ? "Banco de palavras" : sw ? "Benki ya maneno" : fr ? "Banque de mots" : ar ? "بنك الكلمات" : hi ? "शब्द भंडार" : bn ? "শব্দের ভান্ডার" : id ? "Bank kata" : vi ? "Ngân hàng từ" : am ? "የቃላት ባንክ" : ha ? "Ajiyar kalmomi" : "Word bank"}>
              {gapSpec.wordBank.map((word) => (
                <button
                  key={word}
                  type="button"
                  className="btn ghost small"
                  onClick={() => {
                    if (!focusedGap) return;
                    setGapAnswers((prev) => ({ ...prev, [focusedGap]: word }));
                  }}
                  disabled={busy || !!verdict || waitingForAccount || !focusedGap}
                >
                  {word}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {matching && (
        <div style={{ marginTop: 10 }}>
          <div className="reading small muted" style={{ display: "flex", gap: 12 }}>
            <span style={{ flex: "1 1 50%" }}>{matching.leftHeading ?? (es ? "Término" : pt ? "Termo" : sw ? "Istilahi" : fr ? "Terme" : ar ? "المصطلح" : hi ? "पद" : bn ? "পরিভাষা" : id ? "Istilah" : vi ? "Thuật ngữ" : am ? "ቃል" : ha ? "Kalma" : "Term")}</span>
            <span style={{ flex: "1 1 50%" }}>{matching.rightHeading ?? (es ? "Correspondencia" : pt ? "Correspondência" : sw ? "Ulinganifu" : fr ? "Correspondance" : ar ? "المطابق" : hi ? "मिलान" : bn ? "মেলানো" : id ? "Pasangan" : vi ? "Cặp ghép" : am ? "ማዛመድ" : ha ? "Daidaitawa" : "Match")}</span>
          </div>
          {matching.left.map((left) => (
            <label
              key={left.id}
              className="reading small"
              htmlFor={`${lesson.conceptId}-${item.id}-${left.id}`}
              style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8, flexWrap: "wrap" }}
            >
              <span style={{ flex: "1 1 180px" }}>{left.text}</span>
              <select
                id={`${lesson.conceptId}-${item.id}-${left.id}`}
                className="input"
                data-match={left.id}
                value={matchAnswers[left.id] ?? ""}
                onChange={(e) => setMatchAnswers((prev) => ({ ...prev, [left.id]: e.target.value }))}
                disabled={busy || !!verdict || waitingForAccount}
                style={{ flex: "1 1 180px", minWidth: 0 }}
              >
                <option value="">{es ? "Elige…" : pt ? "Escolha…" : sw ? "Chagua…" : fr ? "Choisis…" : ar ? "اختر…" : hi ? "चुनिए…" : bn ? "বেছে নিন…" : id ? "Pilih…" : vi ? "Chọn…" : am ? "ይምረጡ…" : ha ? "Zaɓi…" : "Choose…"}</option>
                {matching.right.map((right) => (
                  <option key={right.id} value={right.id}>{right.text}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}

      {ordering && (
        <ol style={{ marginTop: 10, paddingLeft: 24 }}>
          {order.map((orderId, position) => {
            const entry = ordering.items.find((candidate) => candidate.id === orderId);
            return (
              <li key={orderId} className="reading small" data-order-id={orderId} style={{ marginTop: 6 }}>
                <span style={{ marginRight: 8 }}>{entry?.text ?? orderId}</span>
                <button
                  type="button"
                  className="btn ghost small"
                  data-order-move="up"
                  aria-label={es ? `Sube ${entry?.text ?? orderId}` : pt ? `Mover ${entry?.text ?? orderId} para cima` : sw ? `Sogeza ${entry?.text ?? orderId} juu` : fr ? `Monter ${entry?.text ?? orderId}` : ar ? `قدّم ${entry?.text ?? orderId}` : hi ? `${entry?.text ?? orderId} को पहले लाइजिए` : bn ? `${entry?.text ?? orderId}-কে আগে নিন` : id ? `Pindahkan ${entry?.text ?? orderId} ke atas` : vi ? `Đưa ${entry?.text ?? orderId} lên trên` : am ? `ወደ ላይ ያንቀሳቅሱ ${entry?.text ?? orderId}` : ha ? `Matsa ${entry?.text ?? orderId} sama` : `Move ${entry?.text ?? orderId} earlier`}
                  disabled={busy || !!verdict || waitingForAccount || position === 0}
                  onClick={() => setOrder((prev) => {
                    const next = [...prev];
                    [next[position - 1], next[position]] = [next[position], next[position - 1]];
                    return next;
                  })}
                >
                  {es ? "Subir" : pt ? "Subir" : sw ? "Juu" : fr ? "Monter" : ar ? "تقديم" : hi ? "ऊपर" : bn ? "উপরে" : id ? "Naik" : vi ? "Lên" : am ? "ወደ ላይ" : ha ? "Sama" : "Up"}
                </button>{" "}
                <button
                  type="button"
                  className="btn ghost small"
                  data-order-move="down"
                  aria-label={es ? `Baja ${entry?.text ?? orderId}` : pt ? `Mover ${entry?.text ?? orderId} para baixo` : sw ? `Sogeza ${entry?.text ?? orderId} chini` : fr ? `Descendre ${entry?.text ?? orderId}` : ar ? `أخّر ${entry?.text ?? orderId}` : hi ? `${entry?.text ?? orderId} को बाद में लाइजिए` : bn ? `${entry?.text ?? orderId}-কে পরে নিন` : id ? `Pindahkan ${entry?.text ?? orderId} ke bawah` : vi ? `Đưa ${entry?.text ?? orderId} xuống dưới` : am ? `ወደ ታች ያንቀሳቅሱ ${entry?.text ?? orderId}` : ha ? `Matsa ${entry?.text ?? orderId} ƙasa` : `Move ${entry?.text ?? orderId} later`}
                  disabled={busy || !!verdict || waitingForAccount || position === order.length - 1}
                  onClick={() => setOrder((prev) => {
                    const next = [...prev];
                    [next[position], next[position + 1]] = [next[position + 1], next[position]];
                    return next;
                  })}
                >
                  {es ? "Bajar" : pt ? "Descer" : sw ? "Chini" : fr ? "Descendre" : ar ? "تأخير" : hi ? "नीचे" : bn ? "নিচে" : id ? "Turun" : vi ? "Xuống" : am ? "ወደ ታች" : ha ? "Ƙasa" : "Down"}
                </button>
              </li>
            );
          })}
        </ol>
      )}

      {diagram && (
        <DiagramLabels
          lesson={lesson}
          item={item}
          diagram={diagram}
          answers={labelAnswers}
          onChange={(labelId, targetId) => setLabelAnswers((prev) => ({ ...prev, [labelId]: targetId }))}
          disabled={busy || !!verdict || waitingForAccount}
          language={language}
        />
      )}

      {canMark && (
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn"
            data-interaction-submit="1"
            onClick={() => void submit()}
            disabled={busy || waitingForAccount || !started || !!verdict}
          >
            {busy ? (es ? "Comprobando…" : pt ? "Conferindo…" : sw ? "Inakaguliwa…" : fr ? "Vérification…" : ar ? "جارٍ التحقق…" : hi ? "जाँच हो रही है…" : bn ? "যাচাই হচ্ছে…" : id ? "Memeriksa…" : vi ? "Đang kiểm tra…" : am ? "በመመርመር ላይ…" : ha ? "Ana dubawa…" : "Checking…") : verdict ? (es ? "Registrado" : pt ? "Registrado" : sw ? "Imeandikwa" : fr ? "Enregistré" : ar ? "تم التسجيل" : hi ? "दर्ज किया गया" : bn ? "নথিভুক্ত হয়েছে" : id ? "Tercatat" : vi ? "Đã ghi lại" : am ? "ተመዝግቧል" : ha ? "An rubuta" : "Recorded") : (es ? "Comprobar todas las partes" : pt ? "Conferir todas as partes" : sw ? "Kagua sehemu zote" : fr ? "Vérifier toutes les parties" : ar ? "تحقق من كل الأجزاء" : hi ? "सभी भाग जाँचिए" : bn ? "সব অংশ যাচাই করুন" : id ? "Periksa semua bagian" : vi ? "Kiểm tra tất cả các phần" : am ? "ሁሉንም ክፍሎች ያረጋግጡ" : ha ? "Duba duk sassan" : "Check all parts")}
          </button>
        </div>
      )}
      {!canMark && <SelfCheck item={item} language={language} />}
      {error && <p className="reading small" style={{ marginTop: 6 }}>{error}</p>}
      {verdict && (
        <div style={{ marginTop: 12 }} data-interaction-verdict="1" role="status" aria-live="polite">
          <p className="reading" style={{ margin: 0 }}>
            <strong
              className={verdict.correct ? "yes" : "no"}
              data-interaction-score={verdict.correct ? "full" : "partial"}
            >
              {verdict.awarded ?? 0} / {verdict.marks ?? answers.length}
            </strong>{" "}
            <span className="small muted">
              {verdict.duplicate
                ? (es ? "ya registrado — este intento no se contó dos veces" : pt ? "já registrado — esta tentativa não foi contada duas vezes" : sw ? "tayari imeandikwa — jaribio hili halikuhesabiwa mara mbili" : fr ? "déjà enregistré — cette tentative n'a pas été comptée deux fois" : ar ? "سُجّل بالفعل — لم تُحتسب هذه المحاولة مرتين" : hi ? "पहले से दर्ज — इस कोशिश को दो बार नहीं गिना गया" : bn ? "আগেই নথিভুক্ত — এই চেষ্টা দুবার গোনা হয়নি" : id ? "sudah tercatat — percobaan ini tidak dihitung dua kali" : vi ? "đã được ghi — lần thử này không bị tính hai lần" : am ? "አስቀድሞ ተመዝግቧል — ይህ ሙከራ ሁለት ጊዜ አልተቆጠረም" : ha ? "an riga an rubuta — ba a ƙidaya wannan yunƙurin sau biyu ba" : "already recorded — this attempt was not counted twice")
                : verdict.correct
                  ? (es ? "nota completa — registrada en este concepto como respuesta independiente" : pt ? "nota máxima — registrada neste conceito como resposta independente" : sw ? "alama kamili — imeandikwa kwenye dhana hii kama jibu huru" : fr ? "note complète — enregistrée sur ce concept comme réponse autonome" : ar ? "العلامة كاملة — سُجّل على هذه الفكرة كإجابة مستقلة" : hi ? "पूरे अंक — इस अवधारणा पर स्वतंत्र उत्तर के रूप में दर्ज" : bn ? "পূর্ণ নম্বর — এই ধারণায় স্বতন্ত্র উত্তর হিসেবে নথিভুক্ত" : id ? "nilai penuh — tercatat pada konsep ini sebagai jawaban mandiri" : vi ? "điểm tối đa — được ghi cho khái niệm này như một câu trả lời tự làm" : am ? "ሙሉ ነጥብ — በዚህ ሐሳብ ላይ ገለልተኛ መልስ ሆኖ ተመዝግቧል" : ha ? "cikakken maki — an rubuta a wannan ra'ayi a matsayin amsa mai zaman kanta" : "full marks — recorded on this concept as an independent answer")
                  : (es ? "crédito parcial registrado — cada punto conserva la nota que ganó" : pt ? "nota parcial registrada — cada ponto mantém a nota que ganhou" : sw ? "alama za sehemu zimeandikwa — kila hoja inatunza alama iliyoipata" : fr ? "crédit partiel enregistré — chaque point garde la note obtenue" : ar ? "سُجّل جزء من العلامة — كل نقطة تحتفظ بالعلامة التي نالتها" : hi ? "आंशिक अंक दर्ज — हर बिंदु अपना अर्जित अंक रखता है" : bn ? "আংশিক নম্বর নথিভুক্ত — প্রতিটি অংশ তার পাওয়া নম্বর রাখে" : id ? "nilai sebagian tercatat — setiap bagian menyimpan nilai yang diperolehnya" : vi ? "ghi điểm một phần — mỗi phần giữ số điểm đã đạt" : am ? "ከፊል ነጥብ ተመዝግቧል — እያንዳንዱ ክፍል ያገኘውን ነጥብ ይይዛል" : ha ? "an rubuta maki kaɗan — kowane sashe yana riƙe da makin da ya samu" : "partial credit recorded — every point keeps the mark it earned")}
            </span>
          </p>
          <div className="actions" style={{ marginTop: 6 }}>
            <RecordLink recordAction={recordAction} storedNote={storedNote} />
            {verdict.awarded !== verdict.marks && (
              <button type="button" className="btn ghost small" onClick={retry}>{es ? "Intentar este ítem de nuevo" : pt ? "Tentar este item de novo" : sw ? "Jaribu kipengele hiki tena" : fr ? "Réessayer cet item" : ar ? "أعد هذه الفقرة" : hi ? "इस प्रश्न को फिर कीजिए" : bn ? "এই প্রশ্নটি আবার করুন" : id ? "Coba butir ini lagi" : vi ? "Thử lại câu này" : am ? "ይህን ጥያቄ እንደገና ይሞክሩ" : ha ? "Gwada wannan tambaya kuma" : "Try this item again"}</button>
            )}
            <Link className="small" href={`/try/${lesson.conceptId}`}>{es ? "Probar otra pregunta calificada →" : pt ? "Tentar outra pergunta avaliada →" : sw ? "Jaribu swali lingine lililo na alama →" : fr ? "Essayer une autre question notée →" : ar ? "جرّب سؤالًا مُصحَّحًا آخر ←" : hi ? "एक और अंकित प्रश्न आज़माइए →" : bn ? "আরেকটি নম্বরসহ প্রশ্ন চেষ্টা করুন →" : id ? "Coba soal bertanda lain →" : vi ? "Thử một câu hỏi có chấm điểm khác →" : am ? "ሌላ የነጥብ ጥያቄ ይሞክሩ →" : ha ? "Gwada wata tambaya mai maki →" : "Try another marked question →"}</Link>
            {!verdict.correct && <a className="small" href="#lesson-misconceptions">{es ? "Repasar el paso equivocado ↑" : pt ? "Rever o passo errado ↑" : sw ? "Pitia hatua isiyo sahihi ↑" : fr ? "Revoir l'étape fausse ↑" : ar ? "راجع الخطوة الخاطئة ↑" : hi ? "गलत कदम देखिए ↑" : bn ? "ভুল ধাপ দেখুন ↑" : id ? "Tinjau langkah yang salah ↑" : vi ? "Xem lại bước làm sai ↑" : am ? "የተሳሳተውን እርምጃ ይመልከቱ ↑" : ha ? "Duba matakin da ba daidai ba ↑" : "Review the wrong move ↑"}</a>}
          </div>
          {verdict.parts?.map((part) => (
            <div key={part.partId} data-interaction-result={part.partId} style={{ marginTop: 8 }}>
              <ul className="reading small muted" style={{ marginTop: 4 }}>
                {part.criteria.map((criterionEntry) => (
                  <li key={criterionEntry.id}>
                    <span aria-hidden="true">{criterionEntry.met ? "✓" : "✗"}</span>{" "}
                    {criterionEntry.label} — {criterionEntry.awarded} / {criterionEntry.marks}. {criterionEntry.why}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {item.feedback && (
            <p className="reading lesson-text small" style={{ marginTop: 8 }} data-interaction-feedback="1">
              <strong>{es ? (verdict.correct ? "Por qué está bien: " : "Por qué todavía no está bien: ") : pt ? (verdict.correct ? "Por que está certo: " : "Por que ainda não está certo: ") : sw ? (verdict.correct ? "Kwa nini ni sahihi: " : "Kwa nini bado si sahihi: ") : fr ? (verdict.correct ? "Pourquoi c'est juste : " : "Pourquoi ce n'est pas encore juste : ") : ar ? (verdict.correct ? "لماذا هذا صحيح: " : "لماذا ليس صحيحًا بعد: ") : hi ? (verdict.correct ? "यह सही क्यों है: " : "यह अभी सही क्यों नहीं है: ") : bn ? (verdict.correct ? "এটি কেন সঠিক: " : "এটি এখনও সঠিক নয় কেন: ") : ha ? (verdict.correct ? "Dalilin da yasa wannan daidai yake: " : "Dalilin da yasa wannan bai dace ba tukuna: ") : (verdict.correct ? "Why this is right: " : "Why this is not yet right: ")}</strong>
              {verdict.correct ? item.feedback.correct : item.feedback.incorrect}
            </p>
          )}
          <p className="reading lesson-text small" style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
            {verdict.modelAnswer}
          </p>
          <ul className="reading small muted" style={{ marginTop: 6 }}>
            {verdict.marking.map((criterionEntry) => <li key={criterionEntry}>{criterionEntry}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

function DiagramLabels({
  lesson,
  item,
  diagram,
  answers,
  onChange,
  disabled,
  language = "en",
}: {
  lesson: AuthoredLesson;
  item: AssessmentItem;
  diagram: DiagramAssessment;
  answers: Record<string, string>;
  onChange: (labelId: string, targetId: string) => void;
  disabled: boolean;
  language?: string;
}) {
  const es = language === "es";
  const pt = language === "pt";
  const sw = language === "sw";
  const fr = language === "fr";
  const ar = language === "ar";
  const hi = language === "hi";
  const bn = language === "bn";
  const ha = language === "ha";
  const id = language === "id";
  const vi = language === "vi";
  const am = language === "am";
  const position = (id: string) => diagram.targets.findIndex((target) => target.id === id) + 1;
  return (
    <div style={{ marginTop: 10 }} data-diagram={item.id}>
      <svg
        viewBox={`0 0 ${diagram.width} ${diagram.height}`}
        role="img"
        aria-label={diagram.caption}
        style={{ width: "100%", maxWidth: "100%", height: "auto", border: "1px solid var(--line)", borderRadius: 8, background: "var(--surface)" }}
      >
        {diagram.shapes.map((shape, shapeIndex) => {
          if (shape.kind === "rect") {
            return <rect key={`s${shapeIndex}`} x={shape.x} y={shape.y} width={shape.width} height={shape.height} rx={shape.rx ?? 0} fill={shape.filled ? "var(--accent-line)" : "var(--surface-sunken)"} stroke="var(--line-strong)" strokeWidth="2" />;
          }
          if (shape.kind === "circle") {
            return <circle key={`s${shapeIndex}`} cx={shape.cx} cy={shape.cy} r={shape.r} fill={shape.filled ? "var(--accent-line)" : "var(--surface-sunken)"} stroke="var(--line-strong)" strokeWidth="2" />;
          }
          if (shape.kind === "line") {
            return <line key={`s${shapeIndex}`} x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} stroke="var(--line-strong)" strokeWidth="2" strokeDasharray={shape.dash} />;
          }
          return <text key={`s${shapeIndex}`} x={shape.x} y={shape.y} fontSize={shape.size ?? 14} fill="var(--text-muted)">{shape.text}</text>;
        })}
        {diagram.targets.map((target, targetIndex) => (
          <g key={target.id}>
            <circle cx={target.x} cy={target.y} r="13" fill="var(--accent)" />
            <text x={target.x} y={target.y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-on-strong)">{targetIndex + 1}</text>
          </g>
        ))}
      </svg>
      {/* The caption is the SVG's accessible description, not a visible answer
          key: it names which position matches each label, so printing it under
          the diagram gave the whole matching item away. */}
      {diagram.labels.map((label) => (
        <label
          key={label.id}
          className="reading small"
          htmlFor={`${lesson.conceptId}-${item.id}-${label.id}`}
          style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8, flexWrap: "wrap" }}
        >
          <span style={{ flex: "1 1 180px" }}>{label.text}</span>
          <select
            id={`${lesson.conceptId}-${item.id}-${label.id}`}
            className="input"
            data-diagram-label={label.id}
            value={answers[label.id] ?? ""}
            onChange={(e) => onChange(label.id, e.target.value)}
            disabled={disabled}
            style={{ flex: "1 1 180px", minWidth: 0 }}
          >
            <option value="">{es ? "Elige una posición…" : pt ? "Escolha uma posição…" : sw ? "Chagua nafasi…" : fr ? "Choisis une position…" : ar ? "اختر موضعًا…" : hi ? "स्थान चुनिए…" : bn ? "स्थान বেছে নিন…" : id ? "Pilih posisi…" : vi ? "Chọn vị trí…" : am ? "ቦታ ይምረጡ…" : ha ? "Zaɓi wuri…" : "Choose a position…"}</option>
            {diagram.targets.map((target) => (
              <option key={target.id} value={target.id}>{es ? `Posición ${position(target.id)}` : pt ? `Posição ${position(target.id)}` : sw ? `Nafasi ${position(target.id)}` : fr ? `Position ${position(target.id)}` : ar ? `الموضع ${position(target.id)}` : hi ? `स्थान ${position(target.id)}` : bn ? `স্থান ${position(target.id)}` : id ? `Posisi ${position(target.id)}` : vi ? `Vị trí ${position(target.id)}` : am ? `ቦታ ${position(target.id)}` : ha ? `Wuri ${position(target.id)}` : `Position ${position(target.id)}`}</option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

// The table renderer takes a VIEW: it knows which cells are blank and what unit
// each carries, never the answer. An authored part stores the key, so this is
// the one place the two shapes meet and where the key is deliberately dropped.
function tableView(table: TableSpec): TableView {
  return {
    columns: table.columns,
    rows: table.rows.map((row) => ({
      label: row.label,
      cells: row.cells.map((cell) => ({
        given: cell.given,
        editable: cell.editable ?? cell.answer !== undefined,
        unit: cell.unit,
      })),
    })),
  };
}

function StructuredAssessment({
  lesson,
  item,
  index,
  learnerId,
  recordAction = null,
  storedNote = null,
  anonymous = false,
  waitingForAccount = false,
  language = "en",
  structured,
  onResult,
}: {
  lesson: AuthoredLesson;
  item: AssessmentItem;
  index: number;
  learnerId: string | null;
  recordAction?: PublicRecordAction | null;
  /** What the table says beside a mark the server already kept (`null` when the
   *  state has its own record link instead). */
  storedNote?: string | null;
  anonymous?: boolean;
  waitingForAccount?: boolean;
  language?: string;
  structured: NonNullable<AssessmentItem["structured"]>;
  onResult?: ResultSink;
}) {
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const hi = language === "hi";
  const bn = language === "bn";
  const ha = language === "ha";
  const id = language === "id";
  const vi = language === "vi";
  const am = language === "am";
  const [given, setGiven] = useState<Record<string, string>>(() =>
    Object.fromEntries(structured.parts.map((part) => [part.id, ""])),
  );
  const [working, setWorking] = useState<Record<string, string>>(() =>
    Object.fromEntries(structured.parts.map((part) => [part.id, ""])),
  );
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submission = useRef<string | null>(null);
  const recordedLearner = useRef<string | null>(null);
  const canMark = Boolean(learnerId) || anonymous;

  useEffect(() => {
    if (!learnerId) return;
    const saved = readStoredAttempt(learnerId, lesson.conceptId, item.id, language);
    if (!saved?.verdict) return;
    if (Array.isArray(saved.answers)) {
      setGiven(Object.fromEntries(structured.parts.map((part, i) => [part.id, saved.answers![i] ?? ""])));
    }
    if (Array.isArray(saved.working)) {
      setWorking(Object.fromEntries(structured.parts.map((part, i) => [part.id, saved.working![i] ?? ""])));
    }
    setVerdict(saved.verdict);
    restoreLocalMark(lesson.conceptId, item.id, saved.verdict.awarded ?? 0, saved.verdict.marks ?? 0);
    const marks = saved.verdict.marks ?? structured.parts.reduce((sum, part) => sum + part.marks, 0);
    onResult?.(item.id, { awarded: saved.verdict.awarded ?? 0, marks });
  }, [learnerId, lesson.conceptId, item.id, structured.parts, onResult]);

  const started = structured.parts.some(
    (part) => (given[part.id] ?? "").trim() !== "" || (working[part.id] ?? "").trim() !== "",
  );

  async function submit(): Promise<void> {
    if (!canMark || waitingForAccount || !started) return;
    setBusy(true);
    setError(null);
    try {
      const id = await learnerForSubmission(learnerId, anonymous);
      if (!id) {
        setError(hi ? "इस डिवाइस पर अभी एक निजी अभ्यास रिकॉर्ड नहीं खुल सका। कुछ भी दर्ज नहीं हुआ। ऑनलाइन होने पर फिर कोशिश कीजिए।" : bn ? "এই মুহূর্তে এই ডিভাইসে ব্যক্তিগত অনুশীলন রেকর্ড খোলা গেল না। কিছুই নথিভুক্ত হয়নি। সংযোগ থাকলে আবার চেষ্টা করুন।" : id ? "Catatan latihan pribadi tidak dapat dibuka di perangkat ini sekarang. Tidak ada yang dicatat. Coba lagi saat terhubung ke internet." : vi ? "Không thể mở hồ sơ luyện tập riêng tư trên thiết bị này lúc này. Không có gì được ghi lại. Hãy thử lại khi có kết nối mạng." : am ? "በዚህ መሣሪያ ላይ የግል ልምምድ መዝገብ አሁን አልተከፈተም። ምንም አልተመዘገበም። ኢንተርኔት ሲኖር እንደገና ይሞክሩ።" : ha ? "Ba a iya buɗe rikod ɗin aiki na sirri a wannan na'ura a yanzu ba. Ba a rubuta komai ba. Sake ƙoƙari idan ka haɗu da intanet." : pt ? "Não foi possível abrir um registro de prática privado neste aparelho agora. Nada foi registrado. Tente de novo quando estiver conectado." : sw ? "Imeshindikana kufungua kumbukumbu ya mazoezi ya faragha kwenye kifaa hiki sasa. Hakuna kilichoandikwa. Jaribu tena ukiwa umeunganishwa." : fr ? "Un carnet d'exercice privé n'a pas pu être ouvert sur cet appareil maintenant. Rien n'a été enregistré. Réessaie quand tu seras connecté." : "A private practice record could not be opened on this device just now. Nothing was recorded. Try again when you are connected.");
        return;
      }
      recordedLearner.current = id;
      const r = await api.lessonCheck({
        id,
        conceptId: lesson.conceptId,
        itemId: item.id,
        answers: structured.parts.map((part) => given[part.id] ?? ""),
        working: structured.parts.map((part) => working[part.id] ?? ""),
        language,
        submissionId: (submission.current ??= newSubmissionId()),
      });
      setVerdict(r);
      writeStoredAttempt(id, lesson.conceptId, item.id, {
        answers: structured.parts.map((part) => given[part.id] ?? ""),
        working: structured.parts.map((part) => working[part.id] ?? ""),
        verdict: r,
      }, language);
      const marks = r.marks ?? structured.parts.reduce((sum, part) => sum + part.marks, 0);
      recordPublicAssessment(lesson.conceptId, item.id, r.awarded ?? 0, marks);
      onResult?.(item.id, { awarded: r.awarded ?? 0, marks });
    } catch {
      setError(ar ? "تعذّر تصحيح هذه الأجزاء الآن. إجاباتك باقية أعلاه — لم يُسجَّل شيء. أعد المحاولة." : hi ? "ये भाग अभी अंकित नहीं हो सके। आपके उत्तर ऊपर हैं — कुछ भी दर्ज नहीं हुआ। फिर कोशिश कीजिए।" : bn ? "এই মুহূর্তে এই অংশগুলি যাচাই করা গেল না। আপনার উত্তর উপরে আছে — কিছুই নথিভুক্ত হয়নি। আবার চেষ্টা করুন।" : id ? "Bagian-bagian ini tidak dapat dinilai sekarang. Jawaban Anda masih di atas — tidak ada yang dicatat. Coba lagi." : vi ? "Không thể chấm các phần này lúc này. Câu trả lời của bạn vẫn ở trên — không có gì được ghi lại. Hãy thử lại." : am ? "እነዚህ ክፍሎች አሁን ሊመዘኑ አልቻሉም። መልሶችዎ ከላይ አሉ — ምንም አልተመዘገበም። እንደገና ይሞክሩ።" : ha ? "Ba a iya ba da maki ga waɗannan sassan a yanzu ba. Amsoshinka na sama suke — ba a rubuta komai ba. Sake ƙoƙari." : pt ? "Não foi possível avaliar estas partes agora. Suas respostas continuam acima — nada foi registrado. Tente de novo." : sw ? "Imeshindikana kukagua sehemu hizi sasa. Majibu yako bado yako juu — hakuna kilichoandikwa. Jaribu tena." : fr ? "Ces parties n'ont pas pu être notées pour l'instant. Tes réponses sont toujours ci-dessus ; rien n'a été enregistré. Réessaie." : "These parts could not be marked just now. Your answers are still above — nothing has been recorded. Try again.");
    } finally {
      setBusy(false);
    }
  }

  const awarded = verdict?.awarded ?? 0;
  const marks = verdict?.marks ?? structured.parts.reduce((n, part) => n + part.marks, 0);

  function retry(): void {
    const id = recordedLearner.current ?? learnerId;
    if (id) clearStoredAttempt(id, lesson.conceptId, item.id, language);
    submission.current = null;
    setVerdict(null);
    setError(null);
    onResult?.(item.id, null);
  }

  return (
    <div style={{ marginTop: 14 }} data-structured-item={item.id}>
      <div style={{ display: "flex", gap: 6, alignItems: "flex-start", flexWrap: "wrap" }}>
        <p className="reading" style={{ margin: 0, flex: "1 1 220px", minWidth: 0 }}>
          <strong>{index + 1}.</strong>{" "}
          <span style={{ whiteSpace: "pre-wrap" }}>{item.prompt}</span>
        </p>
        <SpeakButton text={item.prompt} lang={es ? "es" : fr ? "fr" : pt ? "pt" : sw ? "sw" : ar ? "ar" : hi ? "hi" : bn ? "bn" : id ? "id" : vi ? "vi-VN" : am ? "am" : ha ? "ha" : "en"} label={es ? "Leer pregunta" : fr ? "Lire la question" : pt ? "Ler pergunta" : sw ? "Soma swali" : ar ? "اقرأ السؤال" : hi ? "प्रश्न पढ़िए" : bn ? "প্রশ্ন পড়ুন" : id ? "Baca soal" : vi ? "Đọc câu hỏi" : am ? "ጥያቄውን ያንብቡ" : ha ? "Karanta tambaya" : "Read question"} />
      </div>
      <p className="reading small muted" style={{ marginTop: 6 }}>
        {es
          ? "Cada parte se corrige por separado. Un método correcto conserva su punto aunque la respuesta final sea incorrecta, y una respuesta correcta gana su punto aunque no esté el desarrollo."
          : pt
            ? "Cada parte é corrigida separadamente. Um método certo mantém seu ponto mesmo que a resposta final esteja errada, e uma resposta certa ganha seu ponto mesmo sem o desenvolvimento."
            : sw
              ? "Kila sehemu hukaguliwa peke yake. Njia sahihi inatunza alama yake hata jibu la mwisho likiwa si sahihi, na jibu sahihi linapata alama yake hata bila kazi."
              : fr
              ? "Chaque partie est notée séparément. Une méthode juste garde son point même si la réponse finale est fausse, et une réponse juste gagne son point même sans la démarche."
              : ar
              ? "تُصحَّح كل جزء على حدة. الطريقة الصحيحة تحتفظ بعلامتها حتى لو كانت الإجابة النهائية خاطئة، والإجابة الصحيحة تنال علامتها حتى دون خطوات الحل."
              : hi
                ? "हर भाग अलग-अलग अंकित होता है। सही विधि अपना अंक बचाए रखती है, भले अंतिम उत्तर गलत हो; और सही उत्तर बिना हल के भी अपना अंक पा लेता है।"
                : bn
                  ? "প্রতিটি অংশ আলাদাভাবে নম্বর পায়। সঠিক পদ্ধতি শেষ উত্তর ভুল হলেও তার নম্বর রাখে, আর সঠিক উত্তর কাজ না দেখালেও নিজের নম্বর পায়।"
                  : id
                    ? "Setiap bagian dinilai terpisah. Metode yang benar mempertahankan nilainya meskipun jawaban akhir salah, dan jawaban benar mendapat nilainya sendiri meskipun tanpa langkah kerja."
                    : vi
                    ? "Mỗi phần được chấm riêng. Cách làm đúng vẫn giữ điểm dù đáp án cuối sai, và đáp án đúng vẫn được điểm dù không trình bày cách làm."
                    : am
                    ? "እያንዳንዱ ክፍል ለየብቻ ነጥብ ያገኛል። ትክክለኛ ዘዴ የመጨረሻው መልስ ስለቀረ እንኳ ነጥቡን ይጠብቃል፣ ትክክለኛ መልስም ሥራ ባይታየም የራሱን ነጥብ ያገኛል።"
                    : ha
                    ? "Ana ba da maki ga kowane sashe daban. Hanya madaidaiciya tana riƙe da makin ta ko da amsar ƙarshe ba daidai ba ce, kuma amsa daidai tana samun makin ta ko ba a nuna aikin ba."
                    : "Each part is marked independently. A correct method keeps its mark even when the final answer is wrong, and a correct answer earns its own mark even without the working."}
      </p>

      {structured.parts.map((part) => (
        <div
          key={part.id}
          data-structured-part={part.id}
          style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--line)" }}
        >
          <p className="reading small" style={{ margin: 0 }}>
            <strong>({part.id})</strong>{" "}
            <span style={{ whiteSpace: "pre-wrap" }}>{part.prompt}</span>{" "}
            <span className="small muted">
              {part.marks} {es ? (part.marks === 1 ? "punto" : "puntos") : pt ? (part.marks === 1 ? "ponto" : "pontos") : sw ? (part.marks === 1 ? "alama" : "alama") : fr ? (part.marks === 1 ? "point" : "points") : ar ? "علامة" : hi ? "अंक" : bn ? "নম্বর" : id ? "nilai" : vi ? "điểm" : am ? "ነጥብ" : ha ? "maki" : (part.marks === 1 ? "mark" : "marks")}
            </span>
          </p>
          <label
            className="reading small"
            htmlFor={`${lesson.conceptId}-${item.id}-${part.id}-answer`}
            style={{ display: "block", marginTop: 8 }}
          >
            {es ? "Tu respuesta" : pt ? "Sua resposta" : sw ? "Jibu lako" : fr ? "Ta réponse" : ar ? "إجابتك" : hi ? "आपका उत्तर" : bn ? "আপনার উত্তর" : id ? "Jawaban Anda" : vi ? "Câu trả lời của bạn" : am ? "መልስዎ" : ha ? "Amsarka" : "Your answer"}
          </label>
          {part.response === "graph" && (
            <p className="reading small muted" style={{ marginTop: 6 }}>
              {ar ? (
                <>
                  أدخل نقطتين على مستقيمك بالصيغة <b>x,y x,y</b>. تُقبل أي نقطتان على المستقيم الصحيح، ويقرأ المصحح المستقيم الذي تحدّدانه.
                  {part.graph ? ` الشبكة: x من ${part.graph.xMin} إلى ${part.graph.xMax}، وy من ${part.graph.yMin} إلى ${part.graph.yMax}.` : ""}
                </>
              ) : bn ? (
                <>
                  আপনার রেখার উপর দুটি বিন্দু <b>x,y x,y</b> আকারে লিখুন। সঠিক রেখার যেকোনো দুটি বিন্দু গ্রহণযোগ্য; নম্বরদাতা সেগুলো দিয়ে আঁকা রেখা পড়ে।
                  {part.graph ? ` গ্রিড: x ${part.graph.xMin} থেকে ${part.graph.xMax}, y ${part.graph.yMin} থেকে ${part.graph.yMax}।` : ""}
                </>
              ) : language === "id" ? (
                <>
                  Masukkan dua titik pada garis Anda dalam bentuk <b>x,y x,y</b>. Dua titik apa pun pada garis yang benar diterima; penilai membaca garis yang ditentukan oleh titik-titik itu.
                  {part.graph ? ` Kisi: x dari ${part.graph.xMin} sampai ${part.graph.xMax}, y dari ${part.graph.yMin} sampai ${part.graph.yMax}.` : ""}
                </>
              ) : language === "vi" ? (
                <>
                  Nhập hai điểm trên đường thẳng của bạn theo dạng <b>x,y x,y</b>. Hai điểm bất kì trên đường thẳng đúng đều được chấp nhận; người chấm đọc đường thẳng do hai điểm đó xác định.
                  {part.graph ? ` Lưới: x từ ${part.graph.xMin} đến ${part.graph.xMax}, y từ ${part.graph.yMin} đến ${part.graph.yMax}.` : ""}
                </>
              ) : am ? (
                <>
                  በመስመርዎ ላይ ሁለት ነጥቦችን በ <b>x,y x,y</b> መልክ ያስገቡ። በትክክለኛው መስመር ላይ ያሉ ማንኛቸውም ሁለት ነጥቦች ተቀባይነት አላቸው፤ አስመራሙ የሚወስነውን መስመር ያነባል።
                  {part.graph ? ` ፍርግርጥ፦ x ከ${part.graph.xMin} እስከ ${part.graph.xMax}፣ y ከ${part.graph.yMin} እስከ ${part.graph.yMax}።` : ""}
                </>
              ) : ha ? (
                <>
                  Shigar da maki biyu a kan layinka a siffar <b>x,y x,y</b>. Ana karɓar kowane maki biyu a kan layin da ya dace; mai ba da maki na karanta layin da suka ƙayyade.
                  {part.graph ? ` Grid: x daga ${part.graph.xMin} zuwa ${part.graph.xMax}, y daga ${part.graph.yMin} zuwa ${part.graph.yMax}.` : ""}
                </>
              ) : hi ? (
                <>
                  अपनी रेखा पर दो बिंदु <b>x,y x,y</b> के रूप में दर्ज कीजिए। सही रेखा पर कोई भी दो बिंदु स्वीकृत हैं; अंकन उन बिंदुओं से बनी रेखा को पढ़ता है।
                  {part.graph ? ` ग्रिड: x ${part.graph.xMin} से ${part.graph.xMax} तक, y ${part.graph.yMin} से ${part.graph.yMax} तक।` : ""}
                </>
              ) : pt ? (
                <>
                  Digite dois pontos na sua reta no formato <b>x,y x,y</b>. Dois pontos quaisquer na reta correta são aceitos; o corretor lê a reta que eles definem.
                  {part.graph ? ` Grade: x de ${part.graph.xMin} até ${part.graph.xMax}, y de ${part.graph.yMin} até ${part.graph.yMax}.` : ""}
                </>
              ) : sw ? (
                <>
                  Andika pointi mbili kwenye mstari wako kwa muundo <b>x,y x,y</b>. Pointi mbili zozote kwenye mstari sahihi zinakubaliwa; mkaguzi husoma mstari unaoundwa na pointi hizo.
                  {part.graph ? ` Gridi: x kutoka ${part.graph.xMin} hadi ${part.graph.xMax}, y kutoka ${part.graph.yMin} hadi ${part.graph.yMax}.` : ""}
                </>
              ) : fr ? (
                <>
                  Saisis deux points de ta droite sous la forme <b>x,y x,y</b>. Deux points
                  quelconques de la bonne droite sont acceptés ; le correcteur lit la droite
                  qu&apos;ils définissent.
                  {part.graph ? ` Grille : x de ${part.graph.xMin} à ${part.graph.xMax}, y de ${part.graph.yMin} à ${part.graph.yMax}.` : ""}
                </>
              ) : (
                <>
                  Enter two points on your line as <b>x,y x,y</b>. Any two points on the
                  correct line are accepted; the marker reads the line they define.
                  {part.graph ? ` Grid: x from ${part.graph.xMin} to ${part.graph.xMax}, y from ${part.graph.yMin} to ${part.graph.yMax}.` : ""}
                </>
              )}
            </p>
          )}
          {part.response === "readoff" && part.readOff && (
            <p className="reading small muted" style={{ marginTop: 6 }}>
              {ar
                ? `اقرأ من المستقيم الذي رسمته في الجزء (${part.readOff.from}) عند x = ${part.readOff.at}. تُصحَّح قراءتك وفق مستقيمك أنت، لذا تحافظ المتابعة المتسقة على العلامة.`
                : hi
                  ? `भाग (${part.readOff.from}) में खींची अपनी रेखा से x = ${part.readOff.at} पर पढ़िए। आपका पठन आपकी ही रेखा के आधार पर अंकित होता है, इसलिए लगातार सुसंगत काम अंक बचाए रखता है।`
                  : bn
                    ? `(${part.readOff.from}) অংশে আপনার আঁকা রেখা থেকে x = ${part.readOff.at}-এ পড়ুন। আপনার পড়া আপনার নিজের রেখার ভিত্তিতে নম্বর পায়, তাই ধারাবাহিক কাজ নম্বর রাখে।`
                    : id
                      ? `Bacalah dari garis yang Anda gambar di bagian (${part.readOff.from}) pada x = ${part.readOff.at}. Bacaan Anda dinilai terhadap garis Anda sendiri, jadi kerja lanjutan yang konsisten mempertahankan nilai.`
                    : am
                      ? `በክፍል (${part.readOff.from}) ከሳሉት መስመር በ x = ${part.readOff.at} ላይ ያንብቡ። ንባብዎ እርስዎ በሳሉት መስመር ላይ ይመዘናል፣ ስለዚህ ተከታታይ ተጣጣፊ ሥራ ነጥቡን ይጠብቃል።`
                      : ha
                      ? `Karanta daga layin da ka zana a sashe (${part.readOff.from}) a x = ${part.readOff.at}. Ana ba da makin karatunka bisa layinka, don haka bin daidai yana riƙe da maki.`
                      : pt
                      ? `Leia da reta que você desenhou na parte (${part.readOff.from}) em x = ${part.readOff.at}. Sua leitura é avaliada pela sua própria reta, então uma continuação coerente mantém o ponto.`
                      : sw
                      ? `Soma kutoka kwenye mstari uliouchoraka sehemu (${part.readOff.from}) kwa x = ${part.readOff.at}. Usomaji wako hupimwa kwa mstari wako mwenyewe, kwa hiyo kuendelea kwa uthabiti kunatunza alama.`
                      : fr
                      ? `Lis sur la droite que tu as tracée à la partie (${part.readOff.from}) en x = ${part.readOff.at}. Ta lecture est notée par rapport à ta propre droite : une suite cohérente garde le point.`
                      : `Read from the line you drew in part (${part.readOff.from}) at x = ${part.readOff.at}. Your reading is marked against your own line, so a consistent follow-through keeps the mark.`}
            </p>
          )}
          {part.response === "plot" && part.plot ? (
            <div style={{ marginTop: 6 }}>
              <GraphPlot
                bounds={part.plot}
                value={given[part.id] ?? ""}
                onChange={(next) => setGiven((prev) => ({ ...prev, [part.id]: next }))}
                label={`${item.prompt} (${part.id})`}
                disabled={busy || !!verdict || waitingForAccount}
              />
            </div>
          ) : part.response === "table" && part.table ? (
            <div style={{ marginTop: 6 }}>
              <TableAnswer
                table={tableView(part.table)}
                value={given[part.id] ?? ""}
                onChange={(next) => setGiven((prev) => ({ ...prev, [part.id]: next }))}
                label={`${item.prompt} (${part.id})`}
                disabled={busy || !!verdict || waitingForAccount}
              />
            </div>
          ) : (
            <input
              id={`${lesson.conceptId}-${item.id}-${part.id}-answer`}
              className="input"
              data-structured-answer={part.id}
              value={given[part.id] ?? ""}
              onChange={(e) => setGiven((prev) => ({ ...prev, [part.id]: e.target.value }))}
              disabled={busy || !!verdict || waitingForAccount}
              inputMode={part.response === "number" || part.response === undefined ? "decimal" : "text"}
              placeholder={part.response === "graph" ? "0,1 2,5" : part.response === "readoff" ? (es ? "valor de y" : pt ? "valor de y" : sw ? "thamani ya y" : fr ? "valeur de y" : hi ? "y का मान" : bn ? "y-এর মান" : id ? "nilai y" : vi ? "giá trị của y" : am ? "የy ዋጋ" : ha ? "darajar y" : "value of y") : undefined}
              style={{ marginTop: 6, width: "100%" }}
            />
          )}
          {part.method && (
            <>
              <label
                className="reading small"
                htmlFor={`${lesson.conceptId}-${item.id}-${part.id}-working`}
                style={{ display: "block", marginTop: 8 }}
              >
                {es ? "Desarrollo de" : pt ? "Desenvolvimento de" : sw ? "Kazi ya" : fr ? "Démarche de" : ar ? "خطوات الحل لـ" : hi ? "हल" : bn ? "কাজ" : id ? "Pekerjaan untuk" : vi ? "Bài làm cho" : am ? "ሥራው ለ" : ha ? "Aikin" : "Working for"} ({part.id})
              </label>
              <input
                id={`${lesson.conceptId}-${item.id}-${part.id}-working`}
                className="input"
                data-structured-working={part.id}
                value={working[part.id] ?? ""}
                onChange={(e) => setWorking((prev) => ({ ...prev, [part.id]: e.target.value }))}
                disabled={busy || !!verdict || waitingForAccount}
                style={{ marginTop: 6, width: "100%" }}
              />
            </>
          )}
        </div>
      ))}

      {canMark && (
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn"
            data-structured-submit="1"
            onClick={() => void submit()}
            disabled={busy || waitingForAccount || !started || !!verdict}
          >
            {busy ? (es ? "Comprobando…" : pt ? "Conferindo…" : sw ? "Inakaguliwa…" : fr ? "Vérification…" : ar ? "جارٍ التحقق…" : hi ? "जाँच हो रही है…" : bn ? "যাচাই হচ্ছে…" : id ? "Memeriksa…" : vi ? "Đang kiểm tra…" : am ? "በመመርመር ላይ…" : ha ? "Ana dubawa…" : "Checking…") : verdict ? (es ? "Registrado" : pt ? "Registrado" : sw ? "Imeandikwa" : fr ? "Enregistré" : ar ? "تم التسجيل" : hi ? "दर्ज किया गया" : bn ? "নথিভুক্ত হয়েছে" : id ? "Tercatat" : vi ? "Đã ghi lại" : am ? "ተመዝግቧል" : ha ? "An rubuta" : "Recorded") : (es ? "Comprobar todas las partes" : pt ? "Conferir todas as partes" : sw ? "Kagua sehemu zote" : fr ? "Vérifier toutes les parties" : ar ? "تحقق من كل الأجزاء" : hi ? "सभी भाग जाँचिए" : bn ? "সব অংশ যাচাই করুন" : id ? "Periksa semua bagian" : vi ? "Kiểm tra tất cả các phần" : am ? "ሁሉንም ክፍሎች ያረጋግጡ" : ha ? "Duba duk sassan" : "Check all parts")}
          </button>
        </div>
      )}
      {!canMark && <SelfCheck item={item} language={language} />}
      {error && (
        <p className="reading small" style={{ marginTop: 6 }}>
          {error}
        </p>
      )}

      {verdict && (
        <div style={{ marginTop: 12 }} data-structured-verdict="1" role="status" aria-live="polite">
          <p className="reading" style={{ margin: 0 }}>
            <strong
              className={awarded === marks ? "yes" : "no"}
              data-structured-score={awarded === marks ? "full" : "partial"}
            >
              {awarded} / {marks}
            </strong>{" "}
            <span className="small muted">
              {verdict.duplicate
                ? (es ? "ya registrado — este intento no se contó dos veces" : pt ? "já registrado — esta tentativa não foi contada duas vezes" : sw ? "tayari imeandikwa — jaribio hili halikuhesabiwa mara mbili" : fr ? "déjà enregistré — cette tentative n'a pas été comptée deux fois" : ar ? "سُجّل بالفعل — لم تُحتسب هذه المحاولة مرتين" : hi ? "पहले से दर्ज — इस कोशिश को दो बार नहीं गिना गया" : bn ? "আগেই নথিভুক্ত — এই চেষ্টা দুবার গোনা হয়নি" : id ? "sudah tercatat — percobaan ini tidak dihitung dua kali" : vi ? "đã được ghi — lần thử này không bị tính hai lần" : am ? "አስቀድሞ ተመዝግቧል — ይህ ሙከራ ሁለት ጊዜ አልተቆጠረም" : ha ? "an riga an rubuta — ba a ƙidaya wannan yunƙurin sau biyu ba" : "already recorded — this attempt was not counted twice")
                : awarded === marks
                  ? (es ? "nota completa — registrada en este concepto como respuesta independiente" : pt ? "nota máxima — registrada neste conceito como resposta independente" : sw ? "alama kamili — imeandikwa kwenye dhana hii kama jibu huru" : fr ? "note complète — enregistrée sur ce concept comme réponse autonome" : ar ? "العلامة كاملة — سُجّل على هذه الفكرة كإجابة مستقلة" : hi ? "पूरे अंक — इस अवधारणा पर स्वतंत्र उत्तर के रूप में दर्ज" : bn ? "পূর্ণ নম্বর — এই ধারণায় স্বতন্ত্র উত্তর হিসেবে নথিভুক্ত" : id ? "nilai penuh — tercatat pada konsep ini sebagai jawaban mandiri" : vi ? "điểm tối đa — được ghi cho khái niệm này như một câu trả lời tự làm" : am ? "ሙሉ ነጥብ — በዚህ ሐሳብ ላይ ገለልተኛ መልስ ሆኖ ተመዝግቧል" : ha ? "cikakken maki — an rubuta a wannan ra'ayi a matsayin amsa mai zaman kanta" : "full marks — recorded on this concept as an independent answer")
                  : (es ? "crédito parcial registrado — cada parte conserva las notas que ganó" : pt ? "nota parcial registrada — cada parte mantém as notas que ganhou" : sw ? "alama za sehemu zimeandikwa — kila sehemu inatunza alama zilizoipata" : fr ? "crédit partiel enregistré — chaque partie garde les notes obtenues" : ar ? "سُجّل جزء من العلامة — كل جزء يحتفظ بالعلامات التي نالها" : hi ? "आंशिक अंक दर्ज — हर भाग अपना अर्जित अंक रखता है" : bn ? "আংশিক নম্বর নথিভুক্ত — প্রতিটি অংশ তার পাওয়া নম্বর রাখে" : id ? "nilai sebagian tercatat — setiap bagian menyimpan nilai yang diperolehnya" : vi ? "ghi điểm một phần — mỗi phần giữ số điểm đã đạt" : am ? "ከፊል ነጥብ ተመዝግቧል — እያንዳንዱ ክፍል ያገኘውን ነጥብ ይይዛል" : ha ? "an rubuta maki kaɗan — kowane sashe yana riƙe da makin da ya samu" : "partial credit recorded — every part keeps the marks it earned")}
            </span>
          </p>
          <div className="actions" style={{ marginTop: 6 }}>
            <RecordLink recordAction={recordAction} storedNote={storedNote} />
            {awarded !== marks && (
              <button type="button" className="btn ghost small" onClick={retry}>{es ? "Intentar este ítem de nuevo" : pt ? "Tentar este item de novo" : sw ? "Jaribu kipengele hiki tena" : fr ? "Réessayer cet item" : ar ? "أعد هذه الفقرة" : hi ? "इस प्रश्न को फिर कीजिए" : bn ? "এই প্রশ্নটি আবার করুন" : id ? "Coba butir ini lagi" : vi ? "Thử lại câu này" : am ? "ይህን ጥያቄ እንደገና ይሞክሩ" : ha ? "Gwada wannan tambaya kuma" : "Try this item again"}</button>
            )}
            <Link className="small" href={`/try/${lesson.conceptId}`}>{es ? "Probar otra pregunta calificada →" : pt ? "Tentar outra pergunta avaliada →" : sw ? "Jaribu swali lingine lililo na alama →" : fr ? "Essayer une autre question notée →" : ar ? "جرّب سؤالًا مُصحَّحًا آخر ←" : hi ? "एक और अंकित प्रश्न आज़माइए →" : bn ? "আরেকটি নম্বরসহ প্রশ্ন চেষ্টা করুন →" : id ? "Coba soal bertanda lain →" : vi ? "Thử một câu hỏi có chấm điểm khác →" : am ? "ሌላ የነጥብ ጥያቄ ይሞክሩ →" : ha ? "Gwada wata tambaya mai maki →" : "Try another marked question →"}</Link>
            {awarded !== marks && <a className="small" href="#lesson-misconceptions">{es ? "Repasar el paso equivocado ↑" : pt ? "Rever o passo errado ↑" : sw ? "Pitia hatua isiyo sahihi ↑" : fr ? "Revoir l'étape fausse ↑" : ar ? "راجع الخطوة الخاطئة ↑" : hi ? "गलत कदम देखिए ↑" : bn ? "ভুল ধাপ দেখুন ↑" : id ? "Tinjau langkah yang salah ↑" : vi ? "Xem lại bước làm sai ↑" : am ? "የተሳሳተውን እርምጃ ይመልከቱ ↑" : ha ? "Duba matakin da ba daidai ba ↑" : "Review the wrong move ↑"}</a>}
          </div>
          {verdict.parts?.map((part) => (
            <div key={part.partId} data-structured-result={part.partId} style={{ marginTop: 8 }}>
              <p className="reading small" style={{ margin: 0 }}>
                <strong>({part.partId})</strong> {part.awarded} / {part.marks}{" "}
                <span className="muted">{es ? (part.correct ? "correcto" : "todavía no") : pt ? (part.correct ? "certo" : "ainda não") : sw ? (part.correct ? "sahihi" : "bado") : fr ? (part.correct ? "juste" : "pas encore") : ar ? (part.correct ? "صحيح" : "ليس بعد") : hi ? (part.correct ? "सही" : "अभी नहीं") : bn ? (part.correct ? "সঠিক" : "এখনও নয়") : id ? (part.correct ? "benar" : "belum tepat") : vi ? (part.correct ? "đúng" : "chưa đúng") : ha ? (part.correct ? "daidai" : "ba tukuna ba") : (part.correct ? "correct" : "not yet")}</span>
              </p>
              <ul className="reading small muted" style={{ marginTop: 4 }}>
                {part.criteria.map((criterion) => (
                  <li key={criterion.id}>
                    <span aria-hidden="true">{criterion.met ? "✓" : "✗"}</span>{" "}
                    {criterion.label} — {criterion.awarded} / {criterion.marks}. {criterion.why}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="reading lesson-text small" style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
            {verdict.modelAnswer}
          </p>
          <ul className="reading small muted" style={{ marginTop: 6 }}>
            {verdict.marking.map((criterion) => (
              <li key={criterion}>{criterion}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
