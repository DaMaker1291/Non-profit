import type { AuthoredLesson } from "../../../lesson-contract";

// Lambobi marasa kyau: wuri a hannun hagu na sifili a kan layin lambobi.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "negatives",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: negative numbers, ordering and the four operations",
    level: "Key Stage 3 to GCSE",
    note: "An daidaita manufar da abin da ake koyarwa a jami'a; ba a kwafi rubutun wata ka'ida ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Sanya lambobi marasa kyau a kan layin lambobi. Shanya jerin gauraye bisa tsari. Faɗi dalilin da ya sa babbar lamba a ƙasa da sifili take nufin ƙaramin adadi.",
      evidence:
        "Ɗalibin ya shanya minus tara, minus huɗu, sifili da biyu daidai kuma ya ce minus tara ya fi nisa zuwa hagu, don haka ya fi ƙanƙanta ko da yake tara ita ce babbar lamba.",
    },
    {
      statement:
        "Debe lamba mara kyau. Karanta shi a matsayin soke motsi zuwa hagu. Nuna shugabanci a kan layin lambobi.",
      evidence:
        "Ɗalibin ya lissafta 5 debe minus uku a matsayin 8 kuma ya bayyana cewa cire bashi uku yana barin mutum da uku fiye da dā, maimakon debe girman a sami 2.",
    },
    {
      statement: "Yanke shawarar alamar samfur ko rabo kafin ka lissafta. Duba rabawa da ninkawarta.",
      evidence:
        "Ɗalibin ya ce minus biyu ninki minus uku dole ya zama tabbatacce domin shugabanci ya juyo sau biyu, ya ba da 6, kuma ya duba da 6 a raba minus uku ya koma minus biyu.",
    },
    {
      statement:
        "Yi amfani da ayyuka huɗu ɗaya a kan juzu'i marasa kyau. Shanya su bisa wuri. Nemo lambar ƙasa ɗaya kafin ka haɗa ko debe.",
      evidence:
        "Ɗalibin ya lissafta minus biyu bisa uku da ɗaya bisa huɗu a matsayin minus biyar bisa goma sha biyu, kuma minus uku bisa huɗu a raba biyu bisa biyar a matsayin minus goma sha biyar bisa takwas, yana yanke shawarar alama kafin lissafta.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "fraction-ops"],
    check: [
      {
        id: "n1",
        question: "A cikin 156, menene darajar 5?",
        answer: "Hamsin, domin yana cikin gidan goma.",
        targets: ["place-value"],
      },
      {
        id: "n2",
        question: "Wace lamba ta fi nisa da sifili: 7 ko 2?",
        answer: "Bakwai, da tazara biyar.",
        targets: ["place-value"],
      },
      {
        id: "n3",
        question: "Wanne ya fi girma, uku bisa huɗu ko biyu bisa uku?",
        answer:
          "Uku bisa huɗu: a cikin goma sha biyu su ne tara bisa goma sha biyu da takwas bisa goma sha biyu. Manufofi biyu na ƙarshe suna kwatanta da kuma lissafta da juzu'i marasa kyau, don haka wannan kwatancen tabbatacce dole ya tabbata. Idan hakan bai tabbata ba, karanta darasin juzu'i kafin ka ci gaba.",
        targets: ["fractions"],
      },
      {
        id: "n4",
        question: "Lissafta biyu bisa uku da ɗaya bisa huɗu.",
        answer:
          "Goma sha ɗaya bisa goma sha biyu: takwas bisa goma sha biyu da uku bisa goma sha biyu. Manufofin juzu'i suna amfani da hanyar lambar ƙasa ɗaya ta alamu. Idan hakan bai tabbata ba, yi amfani da darasin ayyukan juzu'i don sake gina shi kafin sashe na ƙarshe.",
        targets: ["fraction-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani wurin ajiye motoci a ƙarƙashin ƙasa yana lambar da benaye minus ɗaya, minus biyu da minus uku. Minus biyu ba yana nufin ka cire motoci biyu ba. Bena ne, matakai biyu a ƙasa da titi. Lambar mara kyau wuri ce. Idan ka ga haka, duk tambayar da ke game da lambobi marasa kyau game da wuri ne da motsi.",
    why:
      "Zafin jiki a ƙasa da sifili da bashi suna amfani da hoto ɗaya. Zurfin cikin teku ma yana da shi. Haka ma aya a ƙasan layin x. Alamar tana faɗin wanne gefen sifili darajar take. Lambobin suna faɗin nisa daga sifili. Duk ka'idar da ke cikin wannan darasi ta fito ne daga wannan hoton. Ɗalibin da ya manta ka'ida zai iya sake ginata. Tsara zama biyu. Yi dukan layin lambobi, shanyawa, ɗebewa da ka'idodin alama da farko. Yi sashen juzu'i marasa kyau na biyu. Wannan sashe yana buƙatar lambar ƙasa ɗaya da ninkawa juzu'i. Tambayoyin farko na uku da na huɗu suna duba wannan tushe da farko.",
  },

  explanation: [
    {
      heading: "Ƙasa da sifili wuri ne kuma",
      paragraphs: [
        "Lamba mara kyau wuri ne a kan layin lambobi. Ba alamar debe da aka makala da adadi ba ce. Zafin jiki a ƙasa da sifili, benaye a ƙasan titi, zurfin ruwa da basussuka dukkansu hanya ɗaya suke bi. Wannan hanya ita ce ƙasa, ko hagu, ko ƙasa da layin da sifili yake. Biyu matakai biyu ne zuwa dama na sifili. Minus biyu matakai biyu ne zuwa hagu. Dukkansu matakai biyu ne daga sifili, a bangarori dabam.",
        "Nisa daga sifili da wuri abubuwa ne biyu dabam. Shi ya sa shanya lambobi marasa kyau yake ban mamaki. Bakwai ya fi biyu girma. Amma minus bakwai ya fi minus biyu nisa zuwa hagu. Don haka minus bakwai ita ce ƙaramar lamba. Lambobin suna faɗin nisa daga sifili. Alamar tana faɗin wane gefe. Karanta daga hagu zuwa dama yana ba da ƙarami zuwa babba. Don haka minus bakwai yana zuwa kafin minus biyu.",
      ],
    },
    {
      heading: "Tarawa tana motsa dama, ɗebewa tana motsa hagu",
      paragraphs: [
        "Tarawa tana motsa ka a kan layin. Ɗebewa tana motsa ka a wata hanya. Alamar lambar tana faɗin inda motsin zai bi. Ƙara huɗu yana motsa dama matakai huɗu. Ƙara minus huɗu yana motsa hagu matakai huɗu. Debe uku yana motsa hagu uku. Debe minus uku yana soke motsi zuwa hagu. Don haka yana turawa dama uku. Aikin yana faɗin motsin. Alamar tana faɗin shugabanci.",
        "Don haka biyar debe minus uku shine takwas, ba biyu ba. Bashi uku ya soke. Ba ka sauran bin uku, don haka ka fiye da dā da uku. Wurinka ya tashi daga biyar zuwa takwas. Karanta shi a matsayin tafiya. Fara a biyar. Cire motsi uku zuwa hagu. Ka sauka a takwas. Duba amsar a kan layin. Wannan yana kama kuskuren da aka saba na debe girman. Alamu su ne suke yanke amsar, ba girman ba.",
      ],
    },
    {
      heading: "Biyu marasa kyau suna ba da tabbatacce",
      paragraphs: [
        "Ninka da lamba mara kyau yana juya shugabanci. Biyu marasa kyau suna juya shi sau biyu. Wannan yana dawo da kai inda ka fara. Shida ninki minus ɗaya shine minus shida. Sanya minus ɗaya kuma za ka sami shida. Shi ya sa biyu marasa kyau suke ba da tabbatacce. Kowace maɓalli mara kyau tana juya alama sau ɗaya. Juyawa biyu suna sokewa. Rabawa tana bin wannan ka'ida ɗaya. Rabawa tana tambayar wace lamba a ninka da mai rabawa za a sami sakamakon.",
        "Tsari yana nuna ka'idar ba tare da faɗin ta ba. Riƙe maɓalli na biyu a minus uku. Uku ninki minus uku shine minus tara. Biyu ninki minus uku shine minus shida. Ɗaya ninki minus uku shine minus uku. Sifili ninki minus uku shine sifili. Duk lokacin da maɓalli na farko ya sauka da ɗaya, samfurin yana tashi da uku. Ci gaba da tsarin. Minus ɗaya ninki minus uku shine uku. Minus biyu ninki minus uku shine shida. Waɗannan matakan suna aiki ga kowane maɓalli mara kyau da aka kayyade. Don haka ka'idar alama ba wani yanayi na musamman ba ce.",
      ],
    },
    {
      heading: "Juzu'i ma yana iya zama a ƙasa da sifili",
      paragraphs: [
        "Juzu'i lamba ne, don haka yana da wuri a kan wannan layin. Minus biyu bisa uku matakai biyu bisa uku ne zuwa hagu na sifili. Minus uku bisa huɗu matakai uku bisa huɗu ne zuwa hagu. Don shanya su, yi amfani da lambar ƙasa ɗaya. Minus biyu bisa uku ita ce minus takwas bisa goma sha biyu. Minus uku bisa huɗu ita ce minus tara bisa goma sha biyu. Minus tara bisa goma sha biyu ya fi nisa zuwa hagu. Don haka minus uku bisa huɗu ita ce ƙaramar lamba. Alamar ba ta canza yadda ake kwatanta juzu'i. Tana canza wanne gefen sifili suke.",
        "Ayyuka huɗu suna amfani da ka'idodin alama ɗaya, tare da lissafin juzu'i da ka riga ka sani. Haɗa ko debe bayan lambobin ƙasa sun yi daidai kawai. Minus biyu bisa uku da ɗaya bisa huɗu ita ce minus takwas bisa goma sha biyu da uku bisa goma sha biyu. Wannan shine minus biyar bisa goma sha biyu. Ɗangaren mara kyau ya fi girma, don haka amsar ta kasance mara kyau. Don ninkawa da rabawa, yanke shawarar alama da farko. Sannan yi aiki da girman. Minus biyu bisa uku ninki minus ɗaya bisa biyu tabbatacce ɗaya bisa uku ne. Minus uku bisa huɗu a raba biyu bisa biyar shine minus uku bisa huɗu ninki biyar bisa biyu. Wannan shine minus goma sha biyar bisa takwas. Juzu'i mara kyau ba sabon nazari ba ne na lamba. Lissafi ɗaya ne da shugabanci.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.number-line",
      body:
        "Layin lamba yana nuna 5−(−3)=8. Cire motsi uku zuwa hagu yana juya kibiyar zuwa dama uku, don haka tana ƙarewa a 8.",
      notation: "5 − (−3) = 8",
      caption:
        "Kibiya tana juyawa. Ba ta gajarta ba. Cire motsi zuwa hagu, wurin yana tafiya dama. Shi ya sa amsar take ƙaruwa.",
      figure: {
        spec: {
          kind: "number-line",
          min: -2,
          max: 9,
          ticks: [
            { value: 0, label: "0" },
            { value: 2, label: "2" },
            { value: 4, label: "4" },
            { value: 6, label: "6" },
            { value: 8, label: "8" },
          ],
          marks: [
            { value: 5, label: "5" },
            { value: 8, label: "8" },
          ],
          jump: { from: 5, to: 8, label: "+3" },
        },
        caption:
          "Kibiyar tana nuna sakamakon 5 − (−3). Wurare uku zuwa dama na 5 sun sauka a 8. Debewa da mara kyau yana ba da amsar daidai da ƙara girman sa. Alamomin suna nuna wannan shugabanci. Don haka ka'idar motsi ne a kan layin. Ba alama ba ce da za a haddace.",
      },
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "Layin lamba yana nuna −9<−4<0<2 daga hagu zuwa dama. Wanda ke hagu shi ne mafi ƙanƙanta, don haka −9 ta fi −4 ƙanƙanta.",
      notation: "−9 < −4 < 0 < 2",
      caption:
        "Daga hagu zuwa dama shine ƙarami zuwa babba. Minus tara ya fi nisa zuwa hagu, don haka shi ne ƙarami. Duk da cewa tara ita ce babbar lamba a layin.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Ka'idar tana cewa (−2)×(−3)=6. Kowace alama mara kyau tana juya alamar sau ɗaya; juyawa biyu suna dawo da tabbatacce, girman 2×3 kuma 6 ne.",
      notation: "(−2) × (−3) = 6",
      caption:
        "Juyawa biyu suna dawo da alamar tabbatacce. Girman shida ne. Ya fito daga ninka girman biyu. Alamomin ba su canza girman ba.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Ka'idar tana cewa −2/3=−8/12 da −3/4=−9/12. Daidai da ƙasa 12, −9/12 yana hagu na −8/12, don haka −3/4 ta fi −2/3 ƙanƙanta.",
      notation: "−2/3 = −8/12   −3/4 = −9/12   so −3/4 < −2/3",
      caption:
        "Duk darajojin biyu suna hagu na sifili. Minus tara bisa goma sha biyu ya fi minus takwas bisa goma sha biyu nisa zuwa hagu. Don haka shi ne ƙaramar lamba.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "Ka'idar tana cewa rabon mara kyau ɗaya yana sa sakamakon ya zama mara kyau. Raba da 2/5 daidai ne da ninka da 5/2, don haka −3/4÷2/5=−15/8.",
      notation: "−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
      caption:
        "Daraja ɗaya mara kyau tana sa rabon ya zama mara kyau. Raba da biyu bisa biyar daidai ne da ninka da biyar bisa biyu. Don haka girman shine goma sha biyar bisa takwas.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Lissafta 5 − (−3).",
      steps: [
        {
          move: "Fara a 5. Kana soke motsi uku zuwa hagu.",
          why:
            "Debe lamba mara kyau yana soke motsi zuwa hagu. Tafiyar tana juyawa. Ba ta ci gaba ba.",
        },
        {
          move: "Soke uku zuwa hagu yana nufin uku zuwa dama. Motsa daga 5 zuwa 8.",
          why:
            "Girman motsin ba ya canzawa. Shugabancinsa kawai yake juyawa. Abin da alamar biyu take yi ke nan.",
        },
        {
          move: "Rubuta amsar a matsayin 8. Sannan duba ta ƙara: 8 + (−3) = 5.",
          why:
            "Ƙara mara kyau da baya yana dawo da farkon daraja. Wannan yana nuna ka juya shugabanci.",
        },
      ],
      answer: "8",
    },
    {
      id: "w2",
      prompt: "Lissafta (−2) × (−3) ta ci gaba da tsari, ka duba alamar.",
      steps: [
        {
          move:
            "Riƙe maɓalli na biyu a minus uku. Sauƙaƙa maɓalli na farko mataki ɗaya bayan ɗaya. 3 × (−3) = −9. 2 × (−3) = −6. 1 × (−3) = −3. 0 × (−3) = 0.",
          why:
            "Kowane layi kwafin adadi mara kyau ɗaya ne. Lissafin yana tilasta tsarin. Riƙe maɓalli na biyu yana mai da layin ƙarshe samfurin da kake buƙata.",
        },
        {
          move: "Samfurin yana tashi da 3 duk lokacin da maɓalli na farko ya sauka da 1.",
          why:
            "Girman matakin shine girman maɓalli na biyu. Kwafi ɗaya ya rage yana cire wannan adadin daga jimlar mara kyau.",
        },
        {
          move:
            "Ci gaba da layi biyu. (−1) × (−3) = 3. Sannan (−2) × (−3) = 6. Duba da 6 ÷ (−3) = −2.",
          why:
            "Samfurin yanzu yana bin ka'ida ɗaya a layi biyu a jere. Ba ka canza zuwa wani maɓalli na biyu ba. Rabawar tana dawo da maɓalli na farko tana tabbatar da alamar. Tabbatacce a raba da mara kyau yana zama mara kyau.",
        },
      ],
      answer: "6",
    },
    {
      id: "w3",
      prompt: "Lissafta −2/3 + 1/4.",
      steps: [
        {
          move: "Rubuta juzu'in biyu a kan lambar ƙasa ɗaya 12. −2/3 = −8/12 da 1/4 = 3/12.",
          why:
            "Goma sha biyu rukuni ne ɗaya. Yanzu za ka iya haɗa lambobin sama. Kowane juzu'i yana riƙe darajarsa. Ka ninka sama da ƙasa da lamba ɗaya.",
        },
        {
          move: "Haɗa lambobin sama masu alama. −8 + 3 = −5. Don haka jimlar ita ce −5/12.",
          why:
            "Ɗangaren mara kyau ya fi girma, don haka sakamakon ya kasance mara kyau. Ƙara uku bisa goma sha biyu a kan minus takwas bisa goma sha biyu yana motsa dama. Bai kai sifili ba.",
        },
        {
          move: "Duba a kan layin. −2/3 kusan −0.67 ne. Ƙara 0.25 za ka motsa dama zuwa kusan −0.42. Wannan shine −5/12.",
          why:
            "Amsar dole ta kasance tsakanin −2/3 da 0. Ka ƙara huɗu bisa huɗu tabbatacce kawai. Minus biyar bisa goma sha biyu kusan −0.42 ne, wanda ya dace.",
        },
      ],
      answer: "−5/12",
    },
    {
      id: "w4",
      prompt: "Lissafta −3/4 ÷ 2/5.",
      steps: [
        {
          move: "Yanke shawarar alamar da farko. Akwai daraja ɗaya mara kyau, don haka rabon yana da mara kyau.",
          why:
            "Rabawa tana bin ka'idar alama ɗaya da ninkawa. Maɓalli mara kyau ɗaya yana juya alama sau ɗaya.",
        },
        {
          move: "Sanya raba da 2/5 da ninka da juyawarsa. Juyawarsa ita ce 5/2. Don haka lissafta 3/4 × 5/2.",
          why:
            "Raba da juzu'i yana tambayar nawa ne daga cikinsa zai shiga. Ninka da juyawa yana ba da wannan adadin. Uku bisa huɗu a raba biyu bisa biyar shine uku bisa huɗu ninki biyar bisa biyu.",
        },
        {
          move: "Ninka girman. 3 × 5 = 15 da 4 × 2 = 8. Don haka girman shine 15/8. Sanya alamar za ka sami −15/8, ko −1 7/8.",
          why:
            "Amsar ta fi uku bisa huɗu girma. Raba da lamba ƙasa da ɗaya yana ƙara adadin. Duba: −15/8 × 2/5 = −30/40 = −3/4.",
        },
      ],
      answer: "−15/8 (ko −1 7/8)",
    },
    {
      id: "w5",
      prompt: "Wanne ya fi ƙanƙanta, −3/4 ko −2/3?",
      steps: [
        {
          move: "Rubuta juzu'in biyu da lambar ƙasa 12. −3/4 = −9/12 da −2/3 = −8/12.",
          why:
            "Lambar ƙasa ɗaya tana sa kowane ɓangare ya zama girman ɗaya. Lambobin sama sannan adadi ne na rukuni ɗaya. Za ka iya kwatanta su kai tsaye.",
        },
        {
          move: "Kwatanta wurare. −9/12 ya fi −8/12 nisa goma sha biyu ɗaya zuwa hagu.",
          why:
            "A kan layin lambobi, nisa zuwa hagu yana nufin ƙarami. Alamomin mara kyau ba sa juyar da hakan. Suna sanya dukkan darajojin biyu hagu na sifili.",
        },
        {
          move: "Don haka −3/4 ya fi ƙanƙanta. Duba da adadi na goma: −0.75 ya fi −0.666... ƙanƙanta.",
          why:
            "Binciken adadi na goma ya yarda da kwatancen juzu'i. Kammalawar ba ta dogara da rubutu ɗaya ba.",
        },
      ],
      answer: "−3/4",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Minus bakwai ya fi minus biyu girma, domin bakwai ya fi biyu girma.",
      whyItFails:
        "Tsari a kan layin lambobi game da wuri ne, ba nisa ba. Minus bakwai yana nesa zuwa hagu fiye da minus biyu. Nisa zuwa hagu shine ƙarami. Don haka kwatanta lambobin yana ba da amsar akasin haka. Zafin jiki na minus bakwai ya fi minus biyu sanyi. Za ka iya duba hakan.",
      correction:
        "Kwatanta wurare, ba lambobi ba. Sanya lambobin biyu a kan layin ka karanta daga hagu zuwa dama. Idan alamomin sun bambanta, mara kyau shine mafi ƙanƙanta koyaushe. Idan dukkansu marasa kyau ne, manyan lambobi suna yin ƙaramar lamba.",
      contrast: {
        wrong: "−7 > −2, domin 7 ya fi 2 girma",
        right: "−7 < −2, domin −7 ya fi nisa zuwa hagu kuma bakwai digiri ya fi sanyi",
      },
    },
    {
      id: "m2",
      belief: "5 − (−3) = 2, domin ɗebewa koyaushe yana sa lamba ta zama ƙarama.",
      whyItFails:
        "Ɗebewa yana sa lamba ta zama ƙarama ne kawai idan ka debe adadi tabbatacce. Debewa da mara kyau yana cire bashi. Don haka jimlar tana ƙaruwa da girman wannan bashi. Soke uku na bashi, mai bashi yana fiye da dā da uku. Wurin yana tashi zuwa 8, ba ya sauka zuwa 2 ba.",
      correction:
        "Sake rubuta kowace ɗebewar mara kyau a matsayin tarawa. 5 − (−3) ya zama 5 + 3. Sannan shugabancin ya bayyana. Layin lambobi ya yarda da amsar.",
      contrast: {
        wrong: "5 − (−3) = 2, domin ɗebewa yana sa ta ƙarama",
        right: "5 − (−3) = 8, domin cire bashi uku yana barin uku fiye da dā",
      },
    },
    {
      id: "m3",
      belief: "−2/3 + 1/4 = −1/7, domin kana haɗa saman da ƙasa.",
      whyItFails:
        "Lambobin ƙasa suna faɗin girman ɓangarori. Uku bisa uku da huɗu bisa huɗu girma dabam ne. Haɗa su kamar adadi ne na ɓangare ɗaya kuskure ne. Lambar ƙasan da ka samu ba rukuni ɗaya ba ce. Wannan amsar ba ta bayyana wani adadi na gaske. Sake rubuta dukkansu a kan 12 farko. −8/12 + 3/12 = −5/12.",
      correction:
        "Nemo lambar ƙasa ɗaya da farko. Sannan haɗa lambobin sama kawai. Alamar tana tafiya da kowace lambar sama. Don haka ɓangaren mara kyau yana ƙara −8 bisa goma sha biyu, ba +8 ba.",
      contrast: {
        wrong: "−2/3 + 1/4 = −1/7",
        right: "−2/3 + 1/4 = −5/12",
      },
    },
    {
      id: "m4",
      belief: "−3/4 ÷ 2/5 = −3/4 × 2/5, domin raba da juzu'i ninka kawai ne.",
      whyItFails:
        "Rabawa da biyu bisa biyar tana tambayar nawa biyu-bisa-biyar ne zai shiga cikin minus uku bisa huɗu. Wannan sakamakon ya fi ninka da biyu bisa biyar girma. Juyawa biyar bisa biyu ne, ba biyu bisa biyar ba. Ninka da wannan juzu'in yana sa amsar ta zama ƙarama. Yana kuma juya aikin.",
      correction:
        "Riƙe juzu'i na farko. Canza rabawa zuwa ninkawa. Juyar da juzu'i na biyu. −3/4 × 5/2 = −15/8. Yanke shawarar alamar da farko, sannan ninka girman.",
      contrast: {
        wrong: "−3/4 ÷ 2/5 = −6/20",
        right: "−3/4 ÷ 2/5 = −15/8",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Shanya waɗannan bisa tsari, ƙarami da farko: −4, 2, −9, 0.",
      hint: "Nemo inda kowace daraja take dangane da sifili kafin ka kwatanta biyu daga cikinsu.",
      answer: "−9, −4, 0, 2",
      feedback: {
        correct: "Shanyawa bisa wuri a kan layin maimakon girman lamba yana ba da wannan kai tsaye.",
        incorrect:
          "Minus tara ya fi nisa zuwa hagu, don haka yana farko; lambobin suna faɗin nisa daga sifili kawai.",
      },
    },
    {
      id: "p2",
      prompt: "Lissafta 3 − (−6).",
      hint: "Debe lamba mara kyau yana soke motsi zuwa hagu, don haka wurin yana tafiya dama.",
      answer: "9, domin soke motsi shida zuwa hagu daga uku yana sauka a tara",
      feedback: {
        correct: "Alamar biyu ta juya shugabanci kuma amsar ta ƙaru, wannan shi ne binciken cewa ya yi aiki.",
        incorrect:
          "Uku da an cire motsi shida zuwa hagu yana tafiya shida zuwa dama maimakon, yana isa tara.",
      },
    },
    {
      id: "p3",
      prompt: "Lissafta (−4) × 5, ka yanke shawarar alamar kafin ka ninka.",
      hint: "Maɓalli mara kyau ɗaya yana juya alama sau ɗaya; girman shine 4 ninki 5.",
      answer: "−20, domin maɓalli mara kyau ɗaya yana sa samfurin ya zama mara kyau",
      feedback: {
        correct: "An yanke shawarar alama daga adadin maɓallan marasa kyau, ba daga lambobin ba.",
        incorrect:
          "Huɗu ninki biyar shine ashirin, kuma maɓalli mara kyau ɗaya yana sa wannan samfurin ya zama mara kyau, don haka amsar minus ashirin ce.",
      },
    },
    {
      id: "p4",
      prompt: "Shanya waɗannan bisa tsari, ƙarami da farko: −3/4, −1/2, −7/8.",
      hint: "Rubuta dukkansu da lambar ƙasa 8 kafin ka kwatanta su.",
      answer: "−7/8, −3/4, −1/2, domin a cikin takwas su ne −7/8, −6/8 da −4/8",
      feedback: {
        correct: "Lambar ƙasa ɗaya ta mai da kwatancen juzu'i kwatancen wurare.",
        incorrect:
          "A cikin takwas darajojin su ne −7/8, −6/8 da −4/8. Wanda ya fi mara kyau shi ne nesa zuwa hagu, don haka yana farko.",
      },
    },
    {
      id: "p5",
      prompt: "Lissafta −1/2 + 3/4.",
      hint: "Rubuta juzu'in biyu a kan 4, sannan haɗa lambobin sama masu alama.",
      answer: "1/4, domin −2/4 + 3/4 = 1/4",
      feedback: {
        correct: "Lambar ƙasa ɗaya ta bar lambobin sama masu alama su haɗu kai tsaye.",
        incorrect:
          "Minus ɗaya bisa biyu ita ce minus biyu bisa huɗu. Ƙara uku bisa huɗu yana ba da ɗaya bisa huɗu, wanda har yanzu tabbatacce ne amma ya fi uku bisa huɗu ƙanƙanta.",
      },
    },
    {
      id: "p6",
      prompt: "Lissafta (−2/3) × (−3/5).",
      hint: "Yanke shawarar alama daga adadin maɓallan marasa kyau kafin ka ninka girman.",
      answer: "2/5, domin maɓallan marasa kyau biyu suna ba da samfur tabbatacce kuma 6/15 yana sauƙaƙawa zuwa 2/5",
      feedback: {
        correct: "Ka yanke shawarar alama da farko sannan ka sauƙaƙa girman.",
        incorrect:
          "Maɓallan marasa kyau biyu suna sa samfurin ya zama tabbatacce. Ninka girman za ka sami 6/15, sannan ka raba sama da ƙasa da 3 ka sami 2/5.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Lissafta −6 + 9.",
      modelAnswer: "3",
      marking: [
        "Ya motsa wurare tara zuwa dama daga minus shida maimakon ƙara girman ba tare da kula da alama ba.",
        "Ya ba da sakamakon a matsayin 3.",
      ],
      check: { accepted: ["3", "+3"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Wani ɗalibi ya rubuta (−2) × (−3) = −6 kuma ya ce marasa kyau biyu koyaushe suna yin mara kyau. Bayyana abin da ke kuskure ka ba da samfurin daidai.",
      modelAnswer:
        "Kowace maɓalli mara kyau tana juya shugabanci, don haka maɓallan marasa kyau biyu suna juya shi sau biyu kuma samfurin tabbatacce ne. Girman shine biyu ninki uku, wato shida, don haka samfurin 6 ne ba minus shida ba. Duba da rabawa yana tabbatar da hakan: shida a raba minus uku shine minus biyu, wanda ke dawo da maɓallin da aka ninka. Ɗalibin ya yi amfani da ka'idar maɓalli mara kyau ɗaya a kan samfurin da yake da biyu.",
      marking: [
        "Ya ce kowace maɓalli mara kyau tana juya alama, don haka juyawa biyu suna soke.",
        "Ya ba da samfurin a matsayin 6 tare da girman biyu ninki uku.",
        "Ya duba amsar da rabawa, kuma ya ambaci ka'idar da ɗalibin ya wuce gona da iri.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt: "Lissafta −2/3 + 1/4. Nuna lambar ƙasa ɗaya.",
      modelAnswer:
        "−2/3 = −8/12 da 1/4 = 3/12, don haka −2/3 + 1/4 = −8/12 + 3/12 = −5/12.",
      marking: [
        "Sashe (a): ya rubuta −2/3 a matsayin −8/12 (maki 1).",
        "Sashe (b): ya haɗa lambobin sama masu alama ya sami −5 (maki 1).",
        "Sashe (b): ya rubuta amsar a matsayin −5/12 (maki 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Menene lambar sama idan aka rubuta −2/3 da lambar ƙasa 12?",
            marks: 1,
            answer: -8,
            explanation:
              "Ninka lambar sama da lambar ƙasa na −2/3 da 4 yana ba da −8/12. Lambar sama ita ce −8; alamar mara kyau ta dukan juzu'in ne.",
          },
          {
            id: "b",
            prompt: "Daga nan lissafta −2/3 + 1/4. Ba da amsar a matsayin juzu'i.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "−5/12",
                accept: ["-5/12", "−5/12"],
              },
            ],
            explanation:
              "−8/12 + 3/12 = −5/12. Ɗangaren mara kyau ya fi girma, don haka sakamakon har yanzu mara kyau ne.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt: "Lissafta −3/4 ÷ 2/5. Ba da amsar a matsayin juzu'i ko adadi gauraye.",
      modelAnswer:
        "−3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8 = −1 7/8.",
      marking: [
        "Sashe (a): ya gane juyawar 5/2 (maki 1).",
        "Sashe (b): ya ninka 3/4 da 5/2 ya sami 15/8 (maki 1).",
        "Sashe (b): ya sanya alamar mara kyau, yana ba da −15/8 ko −1 7/8 (maki 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Menene juyawar 2/5?",
            marks: 1,
            response: "short",
            short: [
              {
                id: "a1",
                marks: 1,
                label: "5/2",
                accept: ["5/2", "5 / 2"],
              },
            ],
            explanation:
              "Juyawar juzu'i tana musanya lambar sama da ta ƙasa: juyawar 2/5 ita ce 5/2.",
          },
          {
            id: "b",
            prompt: "Daga nan lissafta −3/4 ÷ 2/5.",
            marks: 2,
            response: "short",
            short: [
              {
                id: "b1",
                marks: 2,
                label: "−15/8",
                accept: ["-15/8", "−15/8", "-1 7/8", "−1 7/8"],
              },
            ],
            explanation:
              "−3/4 × 5/2 = −15/8. Rabon yana da mara kyau domin akwai daraja ɗaya mara kyau, kuma girman sa ya fi 3/4 girma domin an raba shi da lamba ƙasa da 1.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt: "Wanne ya fi ƙanƙanta, −3/4 ko −2/3? Bayyana da lambar ƙasa ɗaya.",
      modelAnswer:
        "−3/4 = −9/12 da −2/3 = −8/12. Dukkansu suna hagu na sifili, kuma −9/12 ya fi −8/12 nisa zuwa hagu, don haka −3/4 ya fi ƙanƙanta. Rubuta dukkansu a kan 12 yana mai da kwatancen kwatancen adadin ɓangare mai girman ɗaya: −9 ya fi −8 ƙanƙanta. Adadi na goma sun yarda: −0.75 ya fi −0.666... ƙanƙanta.",
      marking: [
        "Ya rubuta juzu'in biyu da lambar ƙasa 12, ko wata lambar ƙasa ɗaya (maki 1).",
        "Ya kammala cewa −3/4 ya fi ƙanƙanta domin ya fi nisa zuwa hagu (maki 1).",
      ],
    },
    {
      id: "a6",
      kind: "short-answer",
      prompt: "Shanya −4, 2, −9 da 0 daga ƙarami zuwa babba.",
      modelAnswer: "−9, −4, 0, 2",
      marking: [
        "Ya sanya lambobin marasa kyau hagu na sifili kuma ya shanya su bisa wuri, don haka −9 ya fi −4 ƙanƙanta ko da yake 9 ya fi 4 girma.",
        "Ya ba da cikakken tsari −9, −4, 0, 2.",
      ],
      check: { accepted: ["-9, -4, 0, 2", "−9, −4, 0, 2", "-9,-4,0,2", "−9,−4,0,2"] },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt: "Lissafta 3 − (−6). Bayyana dalilin da ya sa amsar ta fi 3 girma. Duba ta ƙara.",
      modelAnswer:
        "3 − (−6) = 3 + 6 = 9. Debewa da motsi shida zuwa hagu yana cire wannan motsin hagu, wanda daidai ne da motsa shida zuwa dama. Amsar ta fi 3 girma domin farkon wurin yana motsawa zuwa shugabanci tabbatacce. Binciken shine 9 + (−6) = 3, wanda ke dawo da lambar da muka fara da ita.",
      marking: [
        "Ya sake rubuta ɗebewar a matsayin ƙara kishiyar, 3 + 6 (maki 1).",
        "Ya ba da amsar 9 (maki 1).",
        "Ya bayyana canjin shugabanci: cire motsi zuwa hagu yana motsa sakamakon dama (maki 1).",
        "Ya duba da 9 + (−6) = 3 (maki 1).",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A saman wani dutse zafin jiki −7 °C ne kuma a matakin teku 3 °C ne. Wani ɗalibi ya ce bambancin 4 °C ne, domin 7 − 3 = 4. Ba da bambancin daidai ka bayyana abin da ɗebewar take wakilta.",
      whyItTransfers:
        "Ɗalibin dole ya zaɓi bambancin mai alama ba bambancin girman ba, sannan ya fassara lambar a matsayin tazara a kan layin. Wannan zaɓin shi ne manufar, kuma babu wani lissafi kai tsaye a shafin da zai nuna ko an yi shi.",
      answer:
        "Bambancin 10 °C ne, domin 3 − (−7) = 10: daga saman dutse zuwa matakin teku zafin jiki yana ƙaruwa da digiri goma, yana ratsa sifili a hanya. Debewa 3 daga 7 yana auna tazara tsakanin lambobin biyu kawai kuma yana watsi da gefen sifili da saman yake.",
      marking: [
        "Ya ba da 10 °C.",
        "Ya rubuta ɗebewar mai alama, 3 − (−7), ba 7 − 3 ba.",
        "Ya bayyana cewa tazarar tana ratsa sifili kuma ɗalibin ya kwatanta girma maimakon wuri.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Wani jirgin ruwa a ƙarƙashin ruwa yana a −3/4 km dangane da matakin teku kuma ya sauka ƙari 2/5 km. Menene sabon wurinsa? Bayyana dalilin da ya sa amsar ta fi kowane farkon daraja mara kyau.",
      whyItTransfers:
        "Duk adadin biyu juzu'i marasa kyau ne, kuma aikin ƙara motsi biyu zuwa hagu ne. Ɗalibin dole ya nemi lambar ƙasa ɗaya ya riƙe shugabanci, maimakon debe girman domin ɗayan darajar mara kyau ce riga.",
      answer:
        "Sabon wurin −23/20 km ne, ko −1 3/20 km: −3/4 − 2/5 = −15/20 − 8/20 = −23/20. Duk motsin biyu na ƙasa ne, don haka wurin yana motsawa nisa zuwa hagu kuma sakamakon ya fi kowane farkon daraja mara kyau.",
      marking: [
        "Ya rubuta juzu'in biyu a kan 20 (ko wata lambar ƙasa ɗaya).",
        "Ya haɗa lambobin sama masu alama ya sami −23/20, ko −1 3/20 km.",
        "Ya bayyana cewa motsi biyu na ƙasa yana sa wurin ya fi mara kyau.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Lissafta 4 − (−6).",
      answer: "10, domin cire motsi shida zuwa hagu daga huɗu yana sauka a goma.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Lissafta (−3) × (−4), ka faɗi sau nawa ake juya alama.",
      answer: "12, domin maɓallan marasa kyau biyu suna juya alama sau biyu.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Zafin jiki ya tashi daga −8 °C zuwa 3 °C. Lissafta tashin ka rubuta ɗebewar da ke nuna shi.",
      answer:
        "11 °C. Canjin shine 3 − (−8) = 11: debe motsi mara kyau yana soke shi, don haka zafin jiki ya ratsa sifili ya tashi digiri goma sha ɗaya gaba ɗaya.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Lissafta −1/2 + 3/4.",
      answer: "1/4, domin −2/4 + 3/4 = 1/4.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Lissafta (−2/3) × (−3/5).",
      answer: "2/5, domin maɓallan marasa kyau biyu suna ba da samfur tabbatacce kuma 6/15 yana sauƙaƙawa zuwa 2/5.",
      when: "month-later",
    },
  ],

  summary: [
    "Lamba mara kyau wuri ne a hagu na sifili. Alamar tana faɗin wane gefe. Lambobin suna faɗin nisa.",
    "Daga hagu zuwa dama a kan layin shine ƙarami zuwa babba. Don haka minus bakwai ya fi minus biyu ƙanƙanta.",
    "Debe lamba mara kyau yana soke motsi zuwa hagu. Shi ya sa 5 − (−3) = 8.",
    "Kowace maɓalli mara kyau tana juya alama sau ɗaya. Don haka marasa kyau biyu suna ba da samfur tabbatacce.",
    "Juzu'i marasa kyau suna bin ka'idoji ɗaya. Shanya su bisa wuri bayan lambar ƙasa ɗaya. Yanke shawarar alama kafin ka ninka ko raba.",
    "Don raba da juzu'i, ninka da juyawarsa. Ana yanke shawarar alama daban daga girman.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana sanar da kowace tafiya a matsayin farko, shugabanci da ƙarshe, don a ji motsi zuwa hagu a matsayin shugabanci ba alamar debe kafin lamba ba. Ana sanar da juzu'i mara kyau a matsayin 'minus biyu bisa uku', ana riƙe alamar da dukan juzu'in.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ana yi wa alama da girman kowace lamba lakabi dabam a cikin misalan da aka warware, don kada a karanta alamar debe a matsayin layin da ke tsakanin adadi biyu.",
    },
    {
      need: "motor",
      alternative:
        "Ana rubuta amsoshi a matsayin lambobi masu alama, don shanyawa da debe lambobi marasa kyau ba sa buƙatar jan alamu a kan layi.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Duk bayanai, misalai, horo da jarrabawa a wannan darasi na OpenMind ne.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "An ambaci iyakar abin da za a koyar bisa abin da aka buga na GCSE mathematics subject content for number.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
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
