// ────────────────────────────────────────────────────────────────────────────
// LESSON-PAGE CHROME FOR THE THREE DRAFT TEACHING LANGUAGES (Hausa, Amharic,
// Vietnamese).
//
// They are teaching languages, not interface languages: they are deliberately
// NOT in LANGS and NOT registered in DICTS, so the site-wide language picker,
// the 15 complete dictionaries and the scripts that check them are unchanged.
//
// A learner who opens `/concepts/place-value?lang=ha` still sees the shared
// site chrome — sidebar/bottom navigation, the search box, the language select
// and the theme button — around the Hausa lesson. `public/lesson-client.js`
// asks `/api/lesson-dict/ha` for the dictionary to translate that chrome.
// Before this file existed the route answered 404 for ha/am/vi, so those pages
// kept English navigation labels inside an otherwise Hausa/Amharic/Vietnamese
// document.
//
// Only the keys the plain lesson client actually reads are provided here
// (see NAV_KEYS and translateUi in public/lesson-client.js). Missing keys fall
// back to English on the client. These strings are drafts awaiting a
// native-speaker check, like the draft lessons themselves.
//
// The print-label keys below are also DRAFT MACHINE TRANSLATIONS for the
// printable worksheet, teacher guide and answer key. They use the same status
// and translator record as the draft lessons (`status: "machine"`, no teacher
// review recorded). A native Vietnamese, Amharic or Hausa teacher still has to
// check them before they can be called reviewed.
// ────────────────────────────────────────────────────────────────────────────

export const DRAFT_TEACHING_CHROME: Record<string, Record<string, string>> = {
  ha: {
    "pack.lessonsTitle": "Darussa",
    "nav.currTitle": "Tsarin karatunka",
    "nav.teach": "Malamai",
    "nav.accessTitle": "Shiga da harshe",
    "nav.help": "Taimako",
    "nav.offlineTitle": "Tsarin aiki babu yanar gizo",
    "nav.about": "Game da mu",
    "nav.solve": "Yi tambaya",
    "nav.home": "Gida",
    "nav.learn": "Koyi",
    "nav.papers": "Takardun jarrabawa",
    "prog.nav": "Shaiduna",
    "mm.yourKnowledge": "Iliminka",
    "proj.eyebrow": "Ayyuka",
    "common.language": "Harshe",
    "nav.search": "Nemo darussa",
    "theme.toggle": "Juya yanayin duhu",
    "nav.more": "Ƙari",
    "acct.title": "Asusu",
    "subj.maths": "Lissafi",
    "subj.physics": "Kimiyyar lissafi",
    "subj.chemistry": "Kimiyyar sinadarai",
    "subj.biology": "Nazarin halittu",
    "subj.computing": "Kwamfuta",
    "onb.name": "Sunanka",
    "teach.name": "Sunan aji",
    "work.label": "Aiki",
    "pack.keyTitle": "Maɓallin amsoshi",
    "teach.pinsPrint": "Bugawa",
    "pp.marks": "maki",
    "goal.step": "Mataki",
    "pp.min": "Minti",
    "plan.group": "Ƙungiya",
    "teach.focus": "Hankali",
    "pp.shapeSource": "Tushe",
    "print.dateLabel": "Kwanan wata:",
    "print.evidencePrefix": "Za ka nuna wannan ta:",
    "print.savePdf": "Bugawa / ajiye a matsayin PDF",
    "print.teacherGuide": "Jagorar malami",
    "print.teacherAnswerKey": "Maɓallin amsoshi na malami",
    "print.openAnswerKey": "buɗe maɓallin amsoshi na daban",
    "print.saveGuidePdf": "Bugawa / ajiye jagora a matsayin PDF",
    "print.saveKeyPdf": "Bugawa / ajiye maɓalli a matsayin PDF",
    "print.markLabel": "{n} maki",
    "print.markSuffix": "[{n} maki]",
    "print.assessmentRule": "Amsa kowace tambaya. Nuna aikin da yake samun maki. Jimillar: {n} maki.",
    "print.markingGuidance": "Jagorar malami don ba da maki:",
    "print.teacherSignIn": "(ana buƙatar shiga malami).",
    "print.provenanceNote": "Darsin da OpenMind ya rubuta. An buga shi daga ma'anar da aka rubuta kamar darasin dijital; babu maɓallin amsoshi a wannan takarda.",
  },
  am: {
    "pack.lessonsTitle": "ትምህርቶች",
    "nav.currTitle": "ሥርዓተ ትምህርትዎ",
    "nav.teach": "መምህራን",
    "nav.accessTitle": "መዳረሻና ቋንቋ",
    "nav.help": "እገዛ",
    "nav.offlineTitle": "የከመስመር ውጭ ዕቅድ",
    "nav.about": "ስለ እኛ",
    "nav.solve": "ጥያቄ ይጠይቁ",
    "nav.home": "መነሻ",
    "nav.learn": "ይማሩ",
    "nav.papers": "የፈተና ወረቀቶች",
    "prog.nav": "ማስረጃዬ",
    "mm.yourKnowledge": "ዕውቀትዎ",
    "proj.eyebrow": "ፕሮጀክቶች",
    "common.language": "ቋንቋ",
    "nav.search": "ትምህርቶችን ይፈልጉ",
    "theme.toggle": "የጨለማ ሁነታን ይቀያይሩ",
    "nav.more": "ተጨማሪ",
    "acct.title": "መለያ",
    "subj.maths": "ሂሳብ",
    "subj.physics": "ፊዚክስ",
    "subj.chemistry": "ኬሚስትሪ",
    "subj.biology": "ባዮሎጂ",
    "subj.computing": "ኮምፒውተር",
    "onb.name": "ስምዎ",
    "teach.name": "የክፍል ስም",
    "work.label": "አሠራር",
    "pack.keyTitle": "የመልስ ቁልፍ",
    "teach.pinsPrint": "አትም",
    "pp.marks": "ነጥቦች",
    "goal.step": "ደረጃ",
    "pp.min": "ደቂቃ",
    "plan.group": "ቡድን",
    "teach.focus": "ትኩረት",
    "pp.shapeSource": "ምንጭ",
    "print.dateLabel": "ቀን:",
    "print.evidencePrefix": "ይህን በዚህ ያሳያሉ፦",
    "print.savePdf": "አትም / እንደ PDF ያስቀምጡ",
    "print.teacherGuide": "የመምህር መመሪያ",
    "print.teacherAnswerKey": "የመምህር መልስ ቁልፍ",
    "print.openAnswerKey": "የተለየውን የመልስ ቁልፍ ይክፈቱ",
    "print.saveGuidePdf": "አትም / መመሪያውን እንደ PDF ያስቀምጡ",
    "print.saveKeyPdf": "አትም / ቁልፉን እንደ PDF ያስቀምጡ",
    "print.markLabel": "{n} ነጥብ",
    "print.markSuffix": "[{n} ነጥብ]",
    "print.assessmentRule": "ሁሉንም ጥያቄዎች ይመልሱ። ነጥብ የሚሰጥበትን ሂደት ያሳዩ። ጠቅላላ፦ {n} ነጥብ።",
    "print.markingGuidance": "የመምህር ምዘና መመሪያ፦",
    "print.teacherSignIn": "(የመምህር መግቢያ ያስፈልጋል)።",
    "print.provenanceNote": "በOpenMind የተዘጋጀ ትምህርት። ከዲጂታል ትምህርቱ ጋር ከተዘጋጀው ተመሳሳይ ትርጓሜ ታትሟል፤ በዚህ ገጽ ላይ ምንም የመልስ ቁልፍ አይታይም።",
  },
  vi: {
    "pack.lessonsTitle": "Bài học",
    "nav.currTitle": "Chương trình của bạn",
    "nav.teach": "Giáo viên",
    "nav.accessTitle": "Truy cập và ngôn ngữ",
    "nav.help": "Trợ giúp",
    "nav.more": "Thêm",
    "acct.title": "Tài khoản",
    "nav.offlineTitle": "Kế hoạch ngoại tuyến",
    "nav.about": "Giới thiệu",
    "nav.solve": "Đặt câu hỏi",
    "nav.home": "Trang chủ",
    "nav.learn": "Học",
    "nav.papers": "Đề thi",
    "prog.nav": "Minh chứng của tôi",
    "mm.yourKnowledge": "Kiến thức của bạn",
    "proj.eyebrow": "Dự án",
    "common.language": "Ngôn ngữ",
    "nav.search": "Tìm bài học",
    "theme.toggle": "Bật/tắt chế độ tối",
    "onb.name": "Tên của bạn",
    "teach.name": "Tên lớp",
    "work.label": "Bài làm",
    "pack.keyTitle": "Đáp án",
    "teach.pinsPrint": "In",
    "pp.marks": "điểm",
    "goal.step": "Bước",
    "pp.min": "Phút",
    "plan.group": "Nhóm",
    "teach.focus": "Trọng tâm",
    "pp.shapeSource": "Nguồn",
    "print.dateLabel": "Ngày:",
    "print.evidencePrefix": "Bạn sẽ thể hiện điều này bằng cách:",
    "print.savePdf": "In / lưu thành PDF",
    "print.teacherGuide": "Hướng dẫn của giáo viên",
    "print.teacherAnswerKey": "Đáp án của giáo viên",
    "print.openAnswerKey": "mở đáp án riêng",
    "print.saveGuidePdf": "In / lưu hướng dẫn thành PDF",
    "print.saveKeyPdf": "In / lưu đáp án thành PDF",
    "print.markLabel": "{n} điểm",
    "print.markSuffix": "[{n} điểm]",
    "print.assessmentRule": "Trả lời mọi câu hỏi. Trình bày cách làm ở câu được tính điểm. Tổng cộng: {n} điểm.",
    "print.markingGuidance": "Hướng dẫn chấm của giáo viên:",
    "print.teacherSignIn": "(cần đăng nhập giáo viên).",
    "print.provenanceNote": "Bài học do OpenMind biên soạn. In từ cùng định nghĩa đã biên soạn như bài học số; không có đáp án nào xuất hiện trên tờ này.",
  },
};

/** Review record for these draft strings. Same convention as the draft lessons:
 *  machine status, no teacher review, awaiting a native-speaker teacher check. */
export const DRAFT_TEACHING_STATUS: Record<string, { status: "machine"; reviewed: false; translator: string }> = {
  ha: {
    status: "machine",
    reviewed: false,
    translator: "OpenMind research-based Hausa draft; awaiting native Hausa teacher check",
  },
  am: {
    status: "machine",
    reviewed: false,
    translator: "OpenMind research-based Amharic draft; machine-translated draft awaiting native Amharic teacher check",
  },
  vi: {
    status: "machine",
    reviewed: false,
    translator: "OpenMind research-based Vietnamese draft; machine-translated draft awaiting native Vietnamese teacher check",
  },
};
