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
  },
};
