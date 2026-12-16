import type { AuthoredLesson } from "../../../lesson-contract";

// Expanding and factorising — Hausa draft. Figure geometry, formulas and
// accepted answers stay as in the English lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "algebra-expand",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra: expanding single and double brackets, collecting like terms, factorising quadratic expressions and the difference of two squares",
    level: "Key Stage 3 to GCSE",
    note:
      "An ambaci iyakar karatun bisa ga abin da aka buga na GCSE a fannin lissafi. Darasin yana fitar da faɗaɗawa daga hoton fage kuma yana rubuta dukan misalai, ayyuka, jarrabawa da ayyukan canjin hali da kansa. Ba a buga nassin ka'ida, littafin karatu ko nassin jarrabawa ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka faɗaɗa baka ɗaya. Ka ninka kowane ɓangare da ke cikinta. Ka faɗi dalilin da yasa mai ninka na waje ba zai iya tsallake ɓangare ɗaya ba.",
      evidence:
        "Ɗalibi ya faɗaɗa 4(2x − 5) zuwa 8x − 20, ya faɗi cewa duka 2x da −5 ana ninka su da 4, kuma ya gwada sakamakon a x = 3 ta warware siffofin biyu.",
    },
    {
      statement:
        "Ka faɗaɗa baka biyu. Ka gina dukan ninkin huɗu. Ka tara ninkin giciye. Ka nuna inda coefficient na tsakiya ya fito.",
      evidence:
        "Ɗalibi ya faɗaɗa (x + 3)(x + 2) zuwa x² + 5x + 6, ya gano x², 2x, 3x da 6 a matsayin ninkin huɗu dabam, kuma ya bayyana cewa 5 jimlar coefficient ɗin giciye biyu ne.",
    },
    {
      statement:
        "Ka saka magana ta murabba'i a cikin baka, wato factorise, idan coefficient na farko 1 ne. Ka nemo lambobi biyu. Dole su ninka zuwa lamba maras canji. Dole su tara zuwa coefficient na tsakiya.",
      evidence:
        "Ɗalibi ya saka x² + 7x + 12 a cikin baka a matsayin (x + 3)(x + 4), ya nuna cewa 3 × 4 = 12 da 3 + 4 = 7, kuma ya ƙi (x + 2)(x + 6) saboda ɓangaren tsakiyarsa zai zama 8x.",
    },
    {
      statement:
        "Ka gane bambancin murabba'i biyu. Ka yi amfani da shi idan ɓangaren murabba'i yana da coefficient.",
      evidence:
        "Ɗalibi ya saka x² − 25 a cikin baka a matsayin (x + 5)(x − 5) da 9x² − 16 a matsayin (3x + 4)(3x − 4), yana bayyana cewa ninkin giciye sun soke saboda daidai suke da kuma akasin alama.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Ka sauƙaƙa 5x + 3 − 2x + 8. Ka ambaci ɓangarorin masu kama da ka haɗa.",
        answer:
          "5x da −2x ɓangarori masu kama ne. Sun haɗa zuwa 3x. Lambobin da ba su canzawa 3 da 8 sun haɗa zuwa 11. Don haka maganar ita ce 3x + 11. Ɓangarori masu ɓangaren harafi ɗaya ne kawai ake iya tarawa.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Kafin wani faɗaɗawa, me 3(x + 4) take nufi?",
        answer:
          "Tana nufin kwafi uku na dukan adadin x + 4. Kowane ɓangare na wancan adadin ana ninka shi sau uku. Don haka sakamakon shi ne 3x + 12. 4 yana cikin baka. Ba za a bar shi ba tare da an ninka shi ba.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d3",
        question: "Idan x = 4, nawa ne x²? Me yasa ba 2x ba ne?",
        answer:
          "x² na nufin x a ninka da x. A x = 4 shi ne 16. 2x na nufin kwafi biyu na x, wanda shi ne 8. Maɗaukaki na ƙidaya abubuwan ninkawa na x da aka maimaita. Coefficient na ƙidaya kwafin ɓangaren.",
        targets: ["algebra-expressions"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani gona yana da tsawon x + 3 mita da fadin x + 2 mita. An yi wa ɓangaren x alama a wuri ɗaya a kowace gefe. Layukan sun haɗa wuraren, don haka gonar ta rabu zuwa kananan murabba'i-to-hudu. Ɗaya murabba'i ne mai fage x². Biyu zarra ne masu fage 2x da 3x. Ɗaya kusurwa ce mai fage 6. Jimlar fagen ita ce x² + 5x + 6. 5x ba ka'ida ba ce da wani ya ƙirƙira. Zarar biyu ne a tsaye gefe da gefe.",
    why:
      "Ana koyar da faɗaɗa baka a matsayin waƙa. Farko, waje, ciki, ƙarshe. Waƙar na iya ba da alamomi daidai. Amma ɗalibi shi ka iya zama bai san dalilin da yasa ɓangaren tsakiya yake nan ba. Wannan shi ne dalilin da yasa x² + 6 ya zama amsar kuskure da aka fi yawan samu. Hoton fage na nuna ɓangarorin da suka ɓace. Saka a cikin baka (factorise) sai ya zama neman tsayin ɓangarorin da suka gina waɗannan fage huɗu. Wannan hoton yana taimakawa da maganganun murabba'i. Yana taimakawa da cika murabba'i. Yana taimakawa da bambancin murabba'i biyu. Don haka ƙoƙarin yana biya sau da yawa.",
  },

  explanation: [
    {
      heading: "Baka adadi ɗaya ne. Ana ninka kowane ɓangare.",
      paragraphs: [
        "Magana kamar 4(2x − 5) tana nufin kwafi huɗu na dukan bakan. Baka tana ɗauke da ɓangarori biyu. Ninka bakan da huɗu na ninka kowane ɓangare. Kwafi huɗu na 2x suna ba da 8x. Kwafi huɗu na −5 suna ba da −20. Don haka faɗaɗawar ita ce 8x − 20. Rubuta 8x − 5 maimakon haka, 4 ɗin ya kai ɓangaren farko kawai. Wannan na canza darajar maganar.",
        "Ka'idar rarrabawa ita ce sunan hukuma na wannan ka'ida. Hoton fage shi ne dalilin da yasa take gaskiya. Ka ɗauki murabba'i mai tsawo mai fadi 4 da tsawon 2x − 5. Ka raba shi zuwa ɓangare mai fage 8x da ɓangare mai fage −20. Wannan rabuwar tana aiki ne kawai idan an ɗauki ɓangaren maras kyau a matsayin ɓangaren tsawon. Alamar debe ba ado ba ce. Na ɓangaren ne. Ana ninka ta tare da girman wancan ɓangaren.",
        "Gwajin saka lamba na sa ka'idar ta tabbatar da kanta. A x = 3, asalin 4(2x − 5) shi ne 4 × 1 = 4. Faɗaɗawar da ta dace 8x − 20 tana ba da 24 − 20 = 4. Kuskuren 8x − 5 yana ba da 24 − 5 = 19. Daraja ɗaya ta x ta isa ta nuna kuskuren. Gwajin ba ya neman ka amince da faɗaɗawar da kake gwadawa.",
      ],
    },
    {
      heading: "Baka biyu suna ba da ninki huɗu. Biyu ninkin giciye ne.",
      paragraphs: [
        "(x + 3)(x + 2) fagen murabba'i mai tsawo ne. An raba tsawonsa da fadinsa kowanne zuwa ɓangarori biyu. Kananan murabba'i huɗu suna da fage x², 2x, 3x da 6. Na farko ya zo daga x sau x. Biyun da ke gaba ninkin giciye ne: x sau 2, da 3 sau x. Na ƙarshe shi ne 3 sau 2. Faɗaɗawa na nufin rubuta dukan fagen huɗu. Sa'an nan a tara biyun da suke ɓangarori masu kama. 2x + 3x = 5x.",
        "Don haka coefficient 5 ba 3 + 2 da aka zaɓa sharaɗi ba ne. Jimlar lambobin biyu ne, kowanne yana ninka x sau ɗaya. A cikin (x + 3)(x + 2) waɗannan lambobin sune 3 da 2. A cikin (x + 7)(x + 1) sune 7 da 1. Ɓangaren tsakiya shi ne 8x. Lamba maras canji koyaushe ninkin lambobin biyu ne. Coefficient na tsakiya koyaushe jimlar su ne. Ganin ayyukan biyu a lokaci ɗaya na sa saka a cikin baka ya yiwu daga baya.",
        "Alama na cikin ɓangaren da ke biye da ita. Ka ɗauki (x − 3)(x + 2). Baka ta biyu tana ba da +2x. Ta farko tana ba da −3x da −6. Ninkin giciye sune +2x da −3x, waɗanda suke haɗawa zuwa −x. Lamba maras canji ita ce −6. Don haka faɗaɗawar ita ce x² − x − 6. Deben da ke gaban 3 ba ya ɓacewa idan ɓangaren ya haɗu da x. Yana canza alamar dukan wancan ninkin.",
      ],
    },
    {
      heading: "Saka a cikin baka na karanta wancan murabba'in daga fagensa",
      paragraphs: [
        "Saka x² + 5x + 6 a cikin baka (factorise) na tambaya: waɗanne lambobi biyu ne suka iya gina lamba maras canji da coefficient na tsakiya? Lamba maras canji 6 ninkin lambobin biyu ne. Coefficient na tsakiya 5 jimlar su ne. Ma'auratan 2 da 3 sun dace da duka biyu. 2 × 3 = 6 da 2 + 3 = 5. Don haka maganar ita ce (x + 2)(x + 3). Tsarin bakan ba shi da muhimmanci. Ninkawa tana musanyawa. Amma dole lambobin biyun su cika sharuɗɗan biyu.",
        "Ma'auratan da suka cika sharadi ɗaya kawai ba su zama factorisation ba. Ma'auratan 1 da 6 suna ninka zuwa 6. Suna tarawa zuwa 7, ba 5 ba. Don haka (x + 1)(x + 6) na faɗaɗa zuwa x² + 7x + 6. Ba wannan maganar da muka fara da ita ba ce. Coefficient na tsakiya shi ne gwaji na biyu. Shi kuma shi ne gwajin da aka fi yawan tsallakewa. Faɗaɗa waɗanda ake zato baya shi ne gwajin da ake dogaro da shi. Idan asalin maganar ta dawo, ɓangarorin sun yi daidai.",
        "Alamomi na rage binciken. Lamba maras canji mai kyau na nufin lambobin biyu suna da alama ɗaya. Jimlar su ko kuma tana ɗaukar wannan alamar. Lamba maras canji maras kyau na nufin lambobin biyu suna da akasin alama. Coefficient na tsakiya sai ya faɗi wace alama ta fi girma a girmanta. Ka ɗauki x² − x − 6. Ninkin maras kyau ne kuma jimlar maras kyau ce. Don haka lambar maras kyau ta fi girma. −3 da +2 suna ba da −6 da −1. Saboda haka (x − 3)(x + 2).",
      ],
    },
    {
      heading: "Idan ninkin giciye sun soke, ɓangaren tsakiya na tafiya",
      paragraphs: [
        "(x + 5)(x − 5) yana da ninkin giciye +5x da −5x. Girma ɗaya suke da akasin alama. Suna haɗawa zuwa sifili. Abin da ya rage shi ne x² − 25. Wannan shi ne bambancin murabba'i biyu. Yana nufin adadi ɗaya da aka yi murabba'i a ɗebe adadi wani da aka yi murabba'i. Tsarin ba keɓantawa ba ne ga faɗaɗawa. Shi ne abin da faɗaɗawa koyaushe take yi idan bakan sun bambanta da alama ɗaya kawai.",
        "Tsarin yana kuma aiki idan ɓangarorin da aka yi murabba'i suna ɗauke da coefficient. 9x² − 16 shi ne (3x)² − 4². Don haka ana saka shi a cikin baka a matsayin (3x + 4)(3x − 4). Tushen murabba'i na ɓangare na farko na ba da ɓangaren x na kowace baka. Tushen murabba'i na na biyu na ba da lambar. Kuskure da aka yawan yi shi ne rubuta (3x + 4)(3x + 4). Wannan na yin murabba'in bakan kuma ya bar ɓangaren tsakiya. Ba ya kawar da shi.",
        "Tsarin na ɓata lokaci. Gwajin faɗaɗawa har yanzu yana aiki. Ka ninka waɗanda ake zato baya. Ka tabbatar ninkin giciye sun soke. Idan ɓangaren tsakiya ya tsira, ɗaya daga cikin abubuwa biyu gaskiya ne. Asalin ba bambancin murabba'i biyu ba ne. Ko kuma an zaɓi ɓangarori kuskure. Gwajin na hana gajeriyar hanya ta zama zato.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Baka ɗaya tana ninka kowane ɓangare da ke cikinta. Lambar da ke waje tana ninka dukan adadin. Ba alama ba ce a kan ɓangaren farko kawai.",
      notation: "4(2x − 5) = 8x − 20   ·   3(x + 4) = 3x + 12",
      caption:
        "4 na ninka duka 2x da −5. Ka gwada a x = 3. Baka tana ba da 4 × 1 = 4. Faɗaɗawar tana ba da 24 − 20 = 4. Don haka siffofin biyu sun yi daidai a wannan darajar, wanda shi ne abin da gwajin yake nema.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Ninkin baka biyu murabba'i mai tsawo ne. Yana rabu zuwa kananan murabba'i huɗu. Kowane ɓangare na baka ta farko yana haɗuwa da kowane ɓangare na baka ta biyu. Zarar giciye biyu suna haɗuwa zuwa ɓangaren tsakiya.",
      notation: "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6",
      caption:
        "Fagen huɗu sune x², 2x, 3x da 6. Coefficient na tsakiya 5 jimlar coefficient ɗin giciye biyu ne. Ba lamba ce da aka zaɓa don amsar ta yi kyau ba.",
      figure: {
        spec: {
          kind: "rectangle",
          widthParts: [
            { units: 1, label: "x" },
            { units: 3, label: "3" },
          ],
          heightParts: [
            { units: 1, label: "x" },
            { units: 2, label: "2" },
          ],
        },
        caption:
          "Fadi x + 3 da tsawo x + 2. Ɗakunan huɗu sune x², 3x, 2x da 6. Ɓangarorin giciye biyu girman dabam ne a nan. Haɗa su na ba da ɓangaren tsakiya 5x.",
      },
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Saka a cikin baka yana tafiyar da hoton fage a baya. Lamba maras canji tana ba da ninkin lambobin biyu. Coefficient na tsakiya yana ba da jimlar su. Dole alamomin biyu su aiki a lokaci ɗaya.",
      notation: "x² + 7x + 12 = (x + 3)(x + 4)   domin 3 × 4 = 12 da 3 + 4 = 7",
      caption:
        "Ma'auratan 2 da 6 ma suna ninka zuwa 12. Suna tarawa zuwa 8, don haka an ƙi (x + 2)(x + 6). Faɗaɗa waɗanda ake zato baya shi ne gwajin da ke tabbatar an cika sharuɗɗan biyu.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "Bambancin murabba'i biyu shi ne halin da ninkin giciye suke daidai. Suna kuma akasin alama. Sokewarsu ta zo daga faɗaɗawa. Ba ka'ida dabam ba ce.",
      notation: "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25",
      caption:
        "+5x da −5x sun soke. Girma ɗaya suke da akasin alama. Abin da ya tsira shi ne murabba'in ɓangaren farko, a ɗebe murabba'in na biyu.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka faɗaɗa kuma ka sauƙaƙa (2x + 3)(x − 4).",
      steps: [
        {
          move: "Ka ninka 2x da x da −4. Wannan na ba da 2x² da −8x.",
          why:
            "Ɓangaren farko na baka ta farko dole ya haɗu da ɓangarorin biyu na baka ta biyu. Don haka yana yin ninki biyu, ba ɗaya ba.",
        },
        {
          move: "Ka ninka 3 da x da −4. Wannan na ba da 3x da −12.",
          why:
            "Ɓangare na biyu ma yana haɗuwa da ɓangarorin biyu na baka ta biyu. Wannan na kammala murabba'i huɗu na hoton fage.",
        },
        {
          move: "Ka tara ɓangarori masu kama: −8x + 3x = −5x.",
          why:
            "Ɓangarorin x biyu zarar giciye ne. Suna da ɓangaren harafi ɗaya, don haka coefficient ɗinsu na tarawa. x² da lamba maras canji iri dabam ne. Suna tsaya dabam.",
        },
        {
          move: "Faɗaɗawar ita ce 2x² − 5x − 12. Ka gwada a x = 1. Bakan suna ba da 5 × (−3) = −15. Faɗaɗawar tana ba da 2 − 5 − 12 = −15.",
          why:
            "Saka lamba ɗaya na gwada dukan faɗaɗawar, har da alamomi. Ba ya dogara da matakan da suka samu ta.",
        },
      ],
      answer: "2x² − 5x − 12",
    },
    {
      id: "w2",
      prompt: "Ka saka x² + 9x + 20 a cikin baka.",
      steps: [
        {
          move: "Ka lissafa ma'auratan ninkin 20: 1 da 20, 2 da 10, 4 da 5.",
          why:
            "Lamba maras canji ninkin lambobin biyu ne da ke cikin bakan. Don haka ma'auratan da suke ninka zuwa 20 ne kawai za su iya zama 'yan takara.",
        },
        {
          move: "Ka tara kowane ma'auri. 1 + 20 = 21, 2 + 10 = 12, 4 + 5 = 9.",
          why:
            "Coefficient na tsakiya jimlar lambobin biyu ɗin ne. Dole ma'auratan su kuma samar da 9.",
        },
        {
          move: "Ka zaɓi 4 da 5, suna ba da (x + 4)(x + 5).",
          why:
            "Su ne kawai ma'auratan da suka cika duka ninki da jimla. Don haka su ne factorisation, ba kusan daidai ba.",
        },
        {
          move: "Ka faɗaɗa (x + 4)(x + 5) don gwadawa. Ninkin sune x², 5x, 4x da 20. Suna haɗuwa zuwa x² + 9x + 20.",
          why:
            "Faɗaɗa waɗanda ake zato baya na dawo da asalin maganar. Wannan shi ne dalilin da yasa ɓangarorin suka dace ga kowane daraja na x.",
        },
      ],
      answer: "(x + 4)(x + 5)",
    },
    {
      id: "w3",
      prompt: "Ka saka 16x² − 25 a cikin baka.",
      steps: [
        {
          move: "Ka ga 16x² a matsayin murabba'in 4x. Ka ga 25 a matsayin murabba'in 5.",
          why:
            "Tsarin bambancin murabba'i biyu yana buƙatar duka ɓangarorin sun zama cikakken murabba'i. Bayan haka ne kawai za a iya rubuta ɓangarorin.",
        },
        {
          move: "Ka rubuta ɓangarorin da ɓangarori biyu ɗaya. Baka ɗaya tana ɗaukar ƙari, ɗayan ɗebewa: (4x + 5)(4x − 5).",
          why:
            "Akasin alamomi na sa ninkin giciye +20x da −20x. Suna soke, don haka babu ɓangaren tsakiya da ya rage.",
        },
        {
          move: "Ka faɗaɗa (4x + 5)(4x − 5) don gwadawa. 16x² − 20x + 20x − 25 = 16x² − 25.",
          why:
            "Soke ninkin giciye shi ne ainihin manufar tsarin. Ganin sun soke na tabbatar da ɓangarorin. Daidaita ɓangaren farko kawai ba zai yi ba.",
        },
      ],
      answer: "(4x + 5)(4x − 5)",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "(x + 3)(x + 2) na faɗaɗa zuwa x² + 6. Lambobin biyu su ne ninkin da ke da muhimmanci.",
      whyItFails:
        "Bakan biyu suna ɗauke da ninki huɗu, ba ɗaya ba. Ninki biyu sune x sau x da 3 sau 2. Sauran biyu ninkin giciye ne: x sau 2 da 3 sau x. Suna tarawa zuwa 5x. Idan ka bar su, darajar tana canzawa. A x = 10 bakan suna ba da 13 × 12 = 156. Amsar kuskure tana ba da 106 kawai. Ruɓɓen 50 shi ne ainihin zarar giciye biyu.",
      correction:
        "Ka rubuta dukan ninki huɗu kafin ka tara komai: x², 2x, 3x da 6. Sa'an nan ka haɗa ɓangarorin x biyu. Hoton fage shi ne tunatarwa. Zarar giciye murabba'i-to-hudu ne na gaske, ba ƙari na zaɓi ba.",
      contrast: {
        wrong: "(x + 3)(x + 2) = x² + 6",
        right: "(x + 3)(x + 2) = x² + 5x + 6",
      },
    },
    {
      id: "m2",
      belief: "Alamar debe a gaban baka na canza ɓangaren farko kawai da ke cikinta.",
      whyItFails:
        "Deben na dukan ɓangaren da ke bayansa a cikin baka. A cikin (x − 3)(x + 2), −3 na ninka duka x da +2. Wannan na ba da −3x da −6. Idan an yi amfani da debe a ninkin farko kawai, lamba maras canji ta tsaya da kyau. Darajar faɗaɗawar tana canzawa. Saka lamba a x = 4 na nuna bambancin nan take.",
      correction:
        "Ka ɗauki alamar a matsayin ɓangaren ɓangarenta. Ka rubuta ninki huɗu tare da alamominsu. Sa'an nan ka tara. Idan yana taimakawa, ka sake rubuta ɗebewar a matsayin ƙara lamba maras kyau kafin faɗaɗawa.",
      contrast: {
        wrong: "(x − 3)(x + 2) = x² + 5x + 6",
        right: "(x − 3)(x + 2) = x² − x − 6",
      },
    },
    {
      id: "m3",
      belief: "Duk ma'auratan lambobi da suka ninka zuwa lamba maras canji sun zama factorisation mai inganci.",
      whyItFails:
        "Lamba maras canji da coefficient na tsakiya alamomi ne biyu dabam. Ka ɗauki x² + 5x + 6. Ma'auratan 1 da 6 suna ninka zuwa 6 amma suna tarawa zuwa 7. Don haka (x + 1)(x + 6) na faɗaɗa zuwa x² + 7x + 6. Wanda ake zato yana da lamba maras canji daidai amma ɓangaren tsakiya kuskure ne. Wannan na sa ya zama magana dabam. Dole sharuɗɗan biyu su aiki.",
      correction:
        "Ka duba jimla kamar yadda ka duba ninki. Sa'an nan ka faɗaɗa wanda ake zato baya. Factorisation tana daidai ne kawai idan faɗaɗawar ta ba da asalin maganar daidai.",
      contrast: {
        wrong: "x² + 5x + 6 = (x + 1)(x + 6) saboda 1 × 6 = 6",
        right: "x² + 5x + 6 = (x + 2)(x + 3) saboda 2 × 3 = 6 da 2 + 3 = 5",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka faɗaɗa 3(2x + 7).",
      hint:
        "Ka ninka ɓangarorin biyu da ke cikin baka da 3. Ka gwada a x = 1 idan ka sami amsa.",
      answer: "6x + 21",
      feedback: {
        correct:
          "An ninka ɓangarorin biyu: 3 × 2x = 6x da 3 × 7 = 21. Gwajin a x = 1 na ba da 3 × 9 = 27 da 6 + 21 = 27.",
        incorrect:
          "Dole 3 ya ninka dukan baka, ba 2x kawai ba. Faɗaɗawar da ta dace ita ce 6x + 21; 6x + 7 zai ba da 13 a x = 1 yayin da baka tana ba da 27.",
      },
    },
    {
      id: "p2",
      prompt: "Ka faɗaɗa (x + 6)(x − 2).",
      hint:
        "Ka rubuta dukan ninki huɗu, yana kiyaye alamar debe tare da 2. Sa'an nan ka tara ɓangarorin x biyu.",
      answer: "x² + 4x − 12",
      feedback: {
        correct:
          "Ninkin huɗu sune x², −2x, 6x da −12. Ninkin giciye sun haɗa zuwa +4x, don haka faɗaɗawar ita ce x² + 4x − 12.",
        incorrect:
          "Ninkin giciye sune −2x da +6x, waɗanda suke haɗawa zuwa +4x, ba +8x ko −8x ba. Lamba maras canji ita ce −12 saboda +6 sau −2 maras kyau ne.",
      },
    },
    {
      id: "p3",
      prompt: "Ka saka x² − 2x − 15 a cikin baka.",
      hint:
        "Lamba maras canji maras kyau ce, don haka lambobin biyu suna da akasin alama. Jimlar su −2 ce, don haka lambar maras kyau dole ta fi girma.",
      answer: "(x − 5)(x + 3)",
      feedback: {
        correct:
          "−5 × 3 = −15 da −5 + 3 = −2, don haka dukan alamomin biyu sun cika. Faɗaɗawa na ba da x² + 3x − 5x − 15 = x² − 2x − 15.",
        incorrect:
          "Dole ma'auratan su ninka zuwa −15 kuma su tara zuwa −2. Ma'auratan −5 da +3 suna yin duka biyu, suna ba da (x − 5)(x + 3); ma'auratan −3 da +5 suna tarawa zuwa +2 maimakon.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Ka faɗaɗa kuma ka sauƙaƙa (x + 7)(x − 3).",
      modelAnswer: "x² + 4x − 21",
      marking: [
        "Ya gina dukan ninki huɗu, har da ninkin giciye −3x da 7x.",
        "Ya tara ninkin giciye zuwa 4x kuma ya bar lamba maras canji cikin maras kyau.",
      ],
      check: { accepted: ["x² + 4x − 21", "x^2+4x-21", "x²+4x−21"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya ce x² + 10x + 16 na iya zama (x + 2)(x + 8) a cikin baka. Dalilinsa: 2 × 8 = 16. Shin ɗalibin yana da gaskiya? Ka faɗaɗa don tabbatar da amsarka.",
      modelAnswer:
        "Ɗalibin yana da gaskiya. Ninki 2 × 8 = 16 na ba da lamba maras canji, kuma jimlar 2 + 8 = 10 na ba da coefficient na tsakiya. Faɗaɗa (x + 2)(x + 8) na ba da x² + 8x + 2x + 16 = x² + 10x + 16, wadda ita ce asalin maganar. Duka alamomin sun aiki, don haka factorisation tana da inganci. Ma'auratan da suka ninka zuwa 16 amma suka tara zuwa wani abu da ba 10 ba, kamar 1 da 16, ba za su yi aiki ba.",
      marking: [
        "Ya duba duka ninki 16 da jimlar 10.",
        "Ya faɗaɗa wanda ake zato don ya dawo da asalin maganar.",
        "Ya kammala cewa factorisation ta yi daidai kuma ya bayyana dalilin da yasa gwajin ninki kawai bai isa ba.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Ka saka 25x² − 49 a cikin baka.",
      modelAnswer: "(5x + 7)(5x − 7)",
      marking: [
        "Ya gane duka ɓangarorin a matsayin murabba'i kuma ya yi amfani da akasin alama a bakan biyu.",
        "Ya gwada cewa ninkin giciye sun soke, ya bar babu ɓangaren x.",
      ],
      check: { accepted: ["(5x + 7)(5x − 7)", "(5x-7)(5x+7)", "(5x+7)(5x-7)"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wani firam na murabba'i mai tsawo yana da tsayon waje x + 8 mita da fadin waje x + 3 mita. Firam ɗin yana da kauri mita 2 a kowane gefe, don haka murabba'in ciki yana da tsawon x + 4 da fadin x − 1. Ka rubuta maganganu don fage na waje da na ciki. Ka ɗebe na ciki daga na waje don sami fagen firam. Ka faɗaɗa sakamakon. Ka gwada maganar a x = 5.",
      whyItTransfers:
        "Ɗalibi dole ya gina ninki biyu daga wani abu da aka kwatanta, ya ɗebe fage ɗaya daga wani, kuma ya faɗaɗa bambancin ninkin baka biyu. Aljebran faɗaɗawa ɗaya ne, amma halin yana buƙatar yanke shawara game da wane girma za a ninka da fassara fadin ciki maras kyau a matsayin sharadi a kan x. Wannan yanke shawara shi ne canjin hali, ba aikin faɗaɗawa da aka sake rubuta ba.",
      answer:
        "Fagen waje = (x + 8)(x + 3) = x² + 11x + 24. Fagen ciki = (x + 4)(x − 1) = x² + 3x − 4. Fagen firam = (x² + 11x + 24) − (x² + 3x − 4) = 8x + 28. A x = 5, murabba'in waje 13 ne da 8, fagen 104; na ciki 9 ne da 4, fagen 36; firam ɗin kuma 68. Maganar tana ba da 8 × 5 + 28 = 68. Fadin ciki x − 1 yana da kyau ne kawai idan x > 1, don haka samfurin yana aiki ne kawai ga firam ɗin da x ya fi 1.",
      marking: [
        "Ya faɗaɗa fage na waje da na ciki daidai, har da alamomi a ninkin ciki.",
        "Ya ɗebe fagen ciki daga fagen waje ya sauƙaƙa zuwa 8x + 28.",
        "Ya gwada maganar a x = 5 da girman.",
        "Ya faɗi sharadin x > 1 don fadin ciki ya zama mai kyau.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka faɗaɗa 5(3x − 4).",
      answer: "15x − 20, saboda ana ninka ɓangarorin biyu da ke cikin baka da 5.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka saka x² + 8x + 15 a cikin baka.",
      answer:
        "(x + 3)(x + 5). Ma'auratan 3 da 5 suna ninka zuwa 15 kuma suna tarawa zuwa 8, kuma faɗaɗa ɓangarorin yana dawo da asalin maganar.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Ka faɗaɗa (x − 6)(x + 6) kuma ka bayyana dalilin da yasa babu ɓangaren x.",
      answer:
        "x² − 36. Ninkin giciye sune −6x da +6x, daidai suke da akasin alama, don haka sun soke. Wannan shi ne bambancin murabba'i biyu.",
      when: "month-later",
    },
  ],

  summary: [
    "Mai ninka a wajen baka na ninka kowane ɓangare da ke cikinta.",
    "Baka biyu suna ba da ninki huɗu. Coefficient na tsakiya jimlar coefficient ɗin giciye biyu ne.",
    "Don saka magana ta murabba'i da coefficient na farko 1 a cikin baka, ka nemo lambobi biyu. Suna ninka zuwa lamba maras canji. Suna tarawa zuwa coefficient na tsakiya.",
    "Alamar debe na cikin ɓangarenta. Tana shiga cikin kowane ninki da wancan ɓangaren ya shiga.",
    "Bambancin murabba'i biyu shi ne halin da ninkin giciye suke soke. Ka gwada kowane factorisation ta faɗaɗa shi baya.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta faɗaɗawar ninki huɗu a matsayin jerin fage huɗu tare da alamominsu, kuma ana kiran ɓangarorin murabba'i a matsayin x murabba'i maimakon alamar rubutun sama.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana sanya kowace faɗaɗawa a matsayin ninki ɗaya a kowane layi kafin amsar da aka tara, don haka ɗalibi ba dole ya bi ɓangarori da yawa a cikin layi ɗaya mai cike da alamomi ba.",
    },
    {
      need: "colour-vision",
      alternative:
        "Babu wani ɓangare na hoton fage da ke dogara da launi don bambanta yankuna huɗu; kowane yanki yana ɗauke da rubutun suna kuma bayanin na ambaci fagen a tsari.",
    },
    {
      need: "motor",
      alternative:
        "Dukan factorisation da faɗaɗawa ana rubuta su; babu ja da ɓangarori don daidaitawa.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta don OpenMind.",
      reproduction: "none",
      note:
        "Dukan rubutun koyarwa, misalai, ayyuka, jarrabawa da aikin firam na OpenMind ne na asali.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar karatun bisa ga abin da aka buga na GCSE a fannin lissafi na faɗaɗawa da factorisation.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "ha",
      status: "machine",
      translator: "OpenMind research-based Hausa draft; awaiting native Hausa teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
