import { lessonUi } from "@/lib/lesson-ui-i18n";

/**
 * The machine-draft notices for every translated lesson set.
 *
 * On an English page the notices used to render as a wall of eleven languages
 * and their English repeats at the top of the lesson library and every English
 * lesson. On a 360×640 phone that wall filled the whole first screen before any
 * teaching, subject link or search box. The facts are still true and still on
 * the page: one plain sentence says translated lessons are machine drafts, and
 * every per-language notice stays in the document inside the disclosure.
 *
 * A lesson in one of the translated languages renders only that language's
 * notice (its own sentence plus the English repeat); the detailed notices are
 * still available on the English lesson and library pages.
 */
export function DraftNoticeDetails({ lessonLang = "en" }: { lessonLang?: string }) {
  const en = lessonUi("en");
  const id = lessonUi("id");
  const vi = lessonUi("vi");
  const notices: { code: string; text: string; english: string }[] = [
    { code: "sw", text: en.draftNoticeSw, english: en.draftNoticeEn },
    { code: "fr", text: en.draftNoticeFr, english: en.draftNoticeFrEn },
    { code: "pt", text: en.draftNoticePt, english: en.draftNoticePtEn },
    { code: "es", text: en.draftNoticeEs, english: en.draftNoticeEsEn },
    { code: "ar", text: en.draftNoticeAr, english: en.draftNoticeArEn },
    { code: "hi", text: en.draftNoticeHi, english: en.draftNoticeHiEn },
    { code: "bn", text: en.draftNoticeBn, english: en.draftNoticeBnEn },
    { code: "ha", text: en.draftNoticeHa, english: en.draftNoticeHaEn },
    { code: "am", text: en.draftNoticeAm, english: en.draftNoticeAmEn },
    { code: "id", text: id.draftNoticeId ?? "", english: id.draftNoticeIdEn ?? "" },
    { code: "vi", text: vi.draftNoticeVi ?? "", english: vi.draftNoticeViEn ?? "" },
  ];

  const single = lessonLang === "en" ? undefined : notices.find((notice) => notice.code === lessonLang);
  if (single) {
    return (
      <p className="small muted swahili-draft-note" style={{ margin: "0 0 10px" }}>
        <span lang={single.code}>{single.text}</span>
        {single.code === "es" || single.code === "fr" || single.code === "pt" || single.code === "sw" || single.code === "ar" || single.code === "hi" || single.code === "bn" || single.code === "ha" || single.code === "am" || single.code === "id" || single.code === "vi" ? null : (
          <>
            {" "}
            <span lang="en">{single.english}</span>
          </>
        )}
      </p>
    );
  }

  return (
    <div className="small muted swahili-draft-note" style={{ margin: "0 0 10px" }}>
      <p style={{ margin: "0 0 4px" }}>
        Some translated lessons are machine drafts. No native-speaking teacher has checked them yet.
      </p>
      <details>
        <summary className="small disclosure-row">See the draft notice for each language</summary>
        <p className="small muted" style={{ margin: "6px 0 0" }}>
          {notices.map((notice, index) => (
            <span key={notice.code}>
              <span lang={notice.code}>{notice.text}</span>{" "}
              <span lang="en">{notice.english}</span>
              {index < notices.length - 1 && <br />}
            </span>
          ))}
        </p>
      </details>
    </div>
  );
}
