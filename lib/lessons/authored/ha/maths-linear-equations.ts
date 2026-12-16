import type { AuthoredLesson } from "../../../lesson-contract";

// Daidaiton layi: alamar daidai ita ce ma'auni, ba ado ba. Kowane mataki yana
// aiki a kan gefe biyu tare, saannan saka amsar a asalin daidaito yana tabbatarwa.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "linear-equations",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, algebra: solving linear equations",
    level: "Key Stage 3 to GCSE",
    note:
      "An yi nuni da iyakar abin da ake koyarwa ga abin da aka buga na GCSE mathematics. Ba a ɗauko wani rubutu na ƙayyadaddun manhaja ko littafin karatu ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Warware daidaiton da ke buƙatar matakai biyu. Juya matakan a jere na baya. Ce dalilin da yasa kowane mataki yake a kan gefe biyu na alamar daidai.",
      evidence:
        "Ga 4x − 7 = 17, ɗalibin yana ƙara 7 a gefe biyu sannan ya raba gefe biyu da 4, ya sami x = 6 kuma ya duba ta hanyar saka amsar a asalin daidaito.",
    },
    {
      statement:
        "Warware daidaiton da x yake a gefe biyu. Tattara ɓangarorin x a gefe ɗaya. Tattara lambobin a ɗayan gefen.",
      evidence:
        "Ga 5x + 3 = 2x + 18, ɗalibin yana debe 2x sannan ya debe 3, ya sami 3x = 15, kuma ya bayyana dalilin da yasa daidaiton yake nan da nan daidai.",
    },
    {
      statement:
        "Gina daidaito daga labari. Warware shi. Ce ma'anar amsar a cikin labarin.",
      evidence:
        "Ga yarjejeniyar waya mai kuɗin farawa da kuɗin kowane minti, ɗalibin yana gina daidaito, ya warware shi, kuma ya faɗi adadin mintuna tare da raka'o'insa.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["algebra-expressions"],
    check: [
      {
        id: "d1",
        question: "Sauƙaƙa 3x + 2x − 4.",
        answer:
          "5x − 4. Ɓangarorin da suke kama da juna 3x da 2x sun haɗu suka zama 5x. Lambar −4 ba ta iya haɗuwa da ɓangaren x, don haka ta tsaya. Lambar da ba ta da harafi ita ce lambar da ba a haɗa ta da wani harafi ba.",
        targets: ["algebra-expressions"],
      },
      {
        id: "d2",
        question: "Faɗaɗa 3(x + 2).",
        answer:
          "3x + 6. Lambar 3 tana ninka ɓangarori biyu da ke cikin baka. Ba ta ninka x kaɗai ba.",
        targets: ["algebra-expressions"],
      },
    ],
  },

  introduction: {
    hook:
      "Maya ta sayi littattafan rubutu guda uku da alƙalami a kan £5. Ta biya £20 gaba ɗaya. Nawa ne farashin littafi ɗaya? Kana iya gwada farashi idan kana so. Aljebra ita ce hanya mafi sauri. Bari littafin ya kasance x. Harafin x shi ne abin da ba a sani ba. Shi ne darajar da ba ka same ta ba tukuna. Sa'annan 3x + 5 = 20. Juya matakan biyu da suka gina gefen hagu. Debe 5. Raba da 3. Littafi ɗaya yana biyan £5. Irin waɗannan matakai biyu suna warware kowane daidaito mai wannan siffa.",
    why:
      "Daidaito magana ce da ke tabbatar da wani abu. Yana cewa gefen biyu suna da daraja ɗaya. Alamar daidai ita ce ma'auni. Canza gefe ɗaya kawai, sai maganar ta daina zama wadda ka fara da ita. Warwarewa shine ka bar abin da ba a sani ba shi kaɗai. A kowane mataki yi aikin nan ɗin a kan gefe biyu. Juya matakan a jere na baya. An gina maganar a cikin wani tsari. An ninka x da 3, sannan aka ƙara 5. Don haka cirewar ƙari ce ke farawa. Wannan darasi yana kuma magana da abin da ba a sani ba a gefe biyu, baka, da dubawa ta hanyar saka amsar a asalin daidaito.",
  },

  explanation: [
    {
      heading: "Daidaito ma'auni ne, kuma kowane mataki dole ne ya kiyaye shi",
      paragraphs: [
        "3x + 5 magana ce (expression). Magana ba ta da alamar daidai. An gina ta daga x a matakai biyu. Da farko a ninka x da 3. Sai a ƙara 5. Daidaiton 3x + 5 = 20 yana cewa sakamakon 20 ne. Don samun x, koma hanya ta baya. Aikin da yake warware wani aiki shine aikin juyawa (inverse). Cire 5 da aka ƙara. Sai ka juya ninkawa da 3. Kowane mataki yana aiki a kan dukan gefe ɗaya. Ba alama ce ke tsalle ta haye alamar daidai ba. Debe 5 daga gefen hagu kawai, sai darajar gefen nan ta canza. Daidaiton ya lalace.",
        "Daidaito yana cewa maganganu biyu daidai suke. Don haka aikin nan ɗin yana a kan gefe biyu. Ƙara 7 a gefe biyu na 4x − 7 = 17. Za ka sami 4x = 24. Gefe biyu har yanzu daidai suke, domin duka sun ƙaru da adadi ɗaya. Raba gefe biyu da 4. Za ka sami x = 6. Wannan ba jerin dokoki ba ne. Yana nuna yadda ma'auni yake aiki. Yana aiki ga ƙarawa da ɗebewa. Yana kuma aiki ga ninkawa da rabawa. Lambar da za ka raba da ita ba za ta zama sifili ba.",
      ],
    },
    {
      heading: "Juya ayyukan a jere na baya",
      paragraphs: [
        "Tsari yana da muhimmanci. A 2x + 9 = 21, an ninka x da 2. Sai aka ƙara 9. Ƙarin ya zo na ƙarshe, don haka shi ne zai fara cirewa. Debe 9 a gefe biyu. Za ka sami 2x = 12. Raba da 2. Za ka sami x = 6. Idan ka fara raba da 2, za ka sami x + 4.5 = 10.5. Wannan ma gaskiya ne. Amma x bai tsaya shi kaɗai ba. Sai ka debe 4.5, kuma lambobin sun fi wahala.",
        "Irin wannan tunani yana warware debe da lambar da ke gaban x da ke da alamar debe. Lambar da ke gaban x ita ce coefficient. A 5 − 2x = 11, an debe ɓangaren x. Ƙara 2x a gefe biyu. Wannan yakan zama mataki na farko mai sauƙi. Za ka sami 5 = 11 + 2x. Debe 11. Raba da 2. Za ka sami x = −3. Hanya fiye da ɗaya na iya aiki. Kowane hanya dole ta kiyaye daidaito. Kowane hanya dole ta ƙare da abin da ba a sani ba shi kaɗai. Hanyar da ta bar x a cikin amsa ba a gama ta ba.",
      ],
    },
    {
      heading: "Abin da ba a sani ba a gefe biyu: fara tattara ɓangarorin x",
      paragraphs: [
        "Idan x ya bayyana a gefe biyu, tattara ɓangarorin x a gefe ɗaya. Tattara lambobin a ɗayan gefen. Ɗauki 5x + 3 = 2x + 18. Debe 2x a gefe biyu. Za ka sami 3x + 3 = 18. Debe 3. Za ka sami 3x = 15. Raba da 3. Za ka sami x = 5. Me yasa za ka debe 2x ba 5x ba? Dukansu halal ne. Debe ɓangaren x mafi ƙanƙanta yana barin ɓangaren x mai kyau. Wannan yakan fi sauƙi. Ko wanne zaɓi daidai ne idan lissafin daidai ne.",
        "Baka yana haɗa ɓangarori a matsayin adadi ɗaya. Yana ƙara mataki, ba sabuwar doka ba. Ɗauki 3(x + 2) = 15. Kana iya fara faɗaɗawa. Wannan yana ba 3x + 6 = 15, sannan ka warware. Ko kuma ka fara raba gefe biyu da 3. Wannan yana ba x + 2 = 5. Hanyoyi biyu duk daidai ne. Faɗaɗa idan bakan yana da wahala, ko idan gefe biyu suna da baka. Fara rabawa idan lambar da ke waje tana raba ɗayan gefen daidai. Zaɓi ta kallon lambobin. Kada ka yi tsari ɗaya kullum.",
      ],
    },
    {
      heading: "Saka amsa a asali: dubawa ɓangare ne na warwarewa",
      paragraphs: [
        "Warwarewa ita ce darajar da ta sa asalin daidaito ya zama gaskiya. Ka sami x = 5 ga 3x + 5 = 20. Saka 5 a gefen hagu na asalin daidaito. Saka lamba a wurin harafi shi ake kira substitution. 3 × 5 + 5 = 15 + 5 = 20. Wannan ya yi daidai da gefen dama. Dubawa yana ɗaukar daƙiƙa. Yana kama kuskuren alama, kuskuren lissafi, da kuskuren tattara ɓangarori. Yana da muhimmanci musamman idan daidaiton ya fito daga labari. Aljebra na iya zama daidai alhali daidaiton yana bayanin abin da ba daidai ba.",
        "Dubawa yana kuma nuna dalilin da yasa 'canza gefe ka canza alama' bai isa ba. Wannan shawarar tana aiki ga ɓangaren da aka ƙara ko aka debe. Debe ɓangare daga gefe biyu yana kama da canza wuri. Amma ba ya bayanin ninkawa ko rabawa. Ba ya ba da dalilin matakin. Faɗi aikin da kake yi. Ce dalilin da yasa yake a kan gefe biyu. Sannan za ka iya warware daidaiton da gajeriyar warwarewar ba a gina ta dominta ba.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Fara da jaka uku da ma'auni biyar a matsayin ɗaya. Ma'auni ashirin suna a ɗayan matsayin. Cire ma'auni biyar daga kowane matsayi. Rarraba goma sha biyar da suka rage a kan jaka ukun.",
      notation: "3x + 5 = 20  →  3x = 15  →  x = 5",
      caption:
        "Kowace kibiya aiki ɗaya ce a kan gefe biyu. Ma'auni yana daidaita a kowane mataki. Don haka daidaiton ƙarshe yana bayanin x ɗaya da na farko.",
      figure: {
        spec: {
          kind: "bar",
          parts: [
            { label: "x = 4", units: 4 },
            { label: "x = 4", units: 4 },
            { label: "3", units: 3 },
          ],
          totalLabel: "11",
        },
        caption:
          "A 2x + 3 = 11, ɓangarori biyu na x da 3 sun haɗu suka zama 11; cire 3 ya bar 2x = 8, don haka x = 4.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "Idan x yana a gefe biyu, fara deben ɓangaren x mafi ƙanƙanta. Sai ɓangarorin x su zauna a gefe ɗaya. Lambobin kuma su zauna a ɗayan gefen.",
      notation: "5x + 3 = 2x + 18  →  3x + 3 = 18  →  3x = 15  →  x = 5",
      caption:
        "Debe 2x a gefe biyu. Ɓangaren x ya bar gefen dama, kuma daidaito yana nan. Abin da ya rage daidaito ne mai matakai biyu.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Ana iya faɗaɗa baka, ko a raba shi. Hanyoyi biyu duk suna kai wa daraja ɗaya. Dukansu suna yin aiki halal a kan dukan daidaiton.",
      notation: "3(x + 2) = 15  →  3x + 6 = 15  →  x = 3   ·   ko kuma   x + 2 = 5  →  x = 3",
      caption:
        "Hanyoyin biyu sun bambanta a kamanni, amma dukansu suna amfani da ma'auni. Hanya mafi gajarta zaɓi ne da ya shafi lambobin. Ba wata doka dabam ba ce.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Warware 4x − 7 = 17.",
      steps: [
        {
          move: "Ƙara 7 a gefe biyu: 4x = 24.",
          why:
            "An gina maganar ta ninkawa da 4, sannan debe 7. Ƙara 7 yana warware ɗebewar. Yin hakan a gefe biyu yana kiyaye ma'auni.",
        },
        {
          move: "Raba gefe biyu da 4: x = 6.",
          why:
            "Rabawa da 4 tana warware ninkawa da 4. Abin da ba a sani ba yanzu shi kaɗai ne, don haka darajarsa 6 ce.",
        },
        {
          move: "Duba ta hanyar saka amsa: 4 × 6 − 7 = 24 − 7 = 17.",
          why:
            "Wannan shi ne gefen dama na asalin daidaito. Don haka darajar ta biya ma'aunin. Dubawa da ke sake gina ɗayan gefen yana tabbatar da amsar. Yana fiye da maimaita lissafin kawai.",
        },
      ],
      answer: "x = 6",
    },
    {
      id: "w2",
      prompt: "Warware 5x + 3 = 2x + 18.",
      steps: [
        {
          move: "Debe 2x a gefe biyu: 3x + 3 = 18.",
          why:
            "Tattara ɓangarorin x a gefe ɗaya yana ba da siffar matakai biyu da ka riga ka iya warwarewa. Debe 2x aiki ɗaya ne a kan dukan kowane gefe.",
        },
        {
          move: "Debe 3 a gefe biyu: 3x = 15.",
          why:
            "Yanzu 3 ita ce kawai mataki da ya rage a kan ɓangaren x. Debenta yana barin 3x shi kaɗai.",
        },
        {
          move: "Raba gefe biyu da 3: x = 5.",
          why:
            "Coefficient shi ne lambar da ke gaban x. Rabawa da ita yana barin x shi kaɗai. Amsar ita ce 5.",
        },
        {
          move: "Duba: 5 × 5 + 3 = 28 da 2 × 5 + 18 = 28.",
          why:
            "Gefe biyu na asalin daidaito suna ba 28. Don haka x = 5 ya biya daidaiton, lissafin kuma ya yarda.",
        },
      ],
      answer: "x = 5",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "Kana iya debe lamba daga gefe ɗaya, sannan ka yi hakan nan daga baya.",
      whyItFails:
        "Alamar daidai tana cewa gefe biyu suna da daraja ɗaya a kowane mataki. Canza gefe ɗaya kawai, wannan ya zama ƙarya. Daidaiton da ka warware bayan haka wani daidaito ne dabam. Amsar na iya yin kyau. Amma ba ta biya asalin daidaiton ba.",
      correction:
        "Yi kowane aiki a kan dukan gefe biyu. Rubuta shi a gefe biyu a lissafinka. Dubawa ta saka amsa tana bayyana matakin gefe ɗaya nan take.",
      contrast: {
        wrong: "3x + 5 = 20, don haka 3x = 20 kuma x = 20/3",
        right: "3x + 5 = 20, don haka 3x = 15 kuma x = 5",
      },
    },
    {
      id: "m2",
      belief:
        "Idan ɓangare ya haye alamar daidai, kullum yana canza alama. Wannan ce doka.",
      whyItFails:
        "Canza gefe ba aiki bane. Dokar ita ce aikin nan ɗin yana a kan gefe biyu. Ɗauki ɓangaren da aka ƙara. Debensa daga gefe biyu yana kama da canza wuri tare da canza alama. Shi yasa gajeriyar hanyar take aiki. Ba ta bayanin rabawa, ninkawa ko baka. Ba ta ba da dalilin dubawa.",
      correction:
        "Faɗi aikin juyawa. Yi shi a gefe biyu. 'Debe 5 daga gefe biyu' dalili ne. 'Canza 5 zuwa wancan gefen' yana bayanin sakamako kawai.",
      contrast: {
        wrong: "canza 2x zuwa wancan gefen ka canza alamarsa, don haka 5x + 2x = 18 + 3",
        right: "debe 2x daga gefe biyu, don haka 3x + 3 = 18",
      },
    },
    {
      id: "m3",
      belief: "3(x + 2) yana nufin 3x + 2, domin 3 tana ninka x kawai.",
      whyItFails:
        "Baka yana haɗa x + 2 a matsayin adadi ɗaya. Lambar 3 tana ninka dukan wannan adadin. Faɗaɗawa yana ba 3x + 6. Idan 6 ta ɓace, daidaiton ya canza. Sai amsar ta kasa dubawa.",
      correction:
        "Ninka kowane ɓangare da ke cikin baka da lambar da ke waje. Gwada x = 1 don ganin bambancin. 3(1 + 2) = 9. Amma 3 × 1 + 2 = 5.",
      contrast: {
        wrong: "3(x + 2) = 3x + 2",
        right: "3(x + 2) = 3x + 6",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Warware 2x + 9 = 21.",
      hint:
        "An ƙara 9 na ƙarshe, don haka fara warware shi. Debe 9 a gefe biyu, sannan ka raba da 2.",
      answer: "2x = 12, don haka x = 6. Duba: 2 × 6 + 9 = 21.",
      feedback: {
        correct:
          "Ka warware ƙarin kafin ninkawa kuma ka duba darajar a asalin daidaiton.",
        incorrect:
          "Fara da debe 9 a gefe biyu. Rabawa kafin cire 9 yana barin juzu'i kuma ba ya keɓe x.",
      },
    },
    {
      id: "p2",
      prompt: "Warware 7x − 4 = 3x + 12.",
      hint:
        "Debe 3x a gefe biyu don tattara ɓangarorin x, sannan ka kula da lambar da ba ta da harafi.",
      answer:
        "Debe 3x: 4x − 4 = 12. Ƙara 4: 4x = 16. Raba da 4: x = 4. Duba: 7 × 4 − 4 = 24 da 3 × 4 + 12 = 24.",
      feedback: {
        correct:
          "Ka fara tattara ɓangarorin abin da ba a sani ba kuma ka kiyaye daidaito a dukan ayyukan biyu.",
        incorrect:
          "Fara da debe 3x a gefe biyu, ka sami 4x − 4 = 12. Sai ka ƙara 4 ka raba da 4.",
      },
    },
    {
      id: "p3",
      prompt: "Warware 2(x + 3) = 14.",
      hint:
        "Kana iya fara raba gefe biyu da 2, ko ka faɗaɗa baka. Zaɓi hanya ɗaya ka duba sakamakon.",
      answer:
        "Rabawa da 2 yana ba x + 3 = 7, don haka x = 4. Ko kuma faɗaɗawa yana ba 2x + 6 = 14, sai 2x = 8 kuma x = 4. Duba: 2(4 + 3) = 14.",
      feedback: {
        correct:
          "Ka yi amfani da hanya halal kuma ka duba darajar a cikin asalin bakan.",
        incorrect:
          "Idan ka faɗaɗa, ninka ɓangarori biyu da 2: 2x + 6, ba 2x + 3 ba. Raba gefe biyu da 2 da farko yana guje wa wannan kuskure.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Ce dalilin da yasa aka cire 5 daga gefe biyu kafin rabawa da 3. Ce dalilin da yasa dole a duba amsar ta hanyar saka ta a asalin daidaito.",
      modelAnswer:
        "An gina maganar 3x + 5 a matakai biyu. Da farko an ninka x da 3. Sai aka ƙara 5. Don warware ginin, juya matakin ƙarshe da farko. Debe 5 daga gefe biyu. Wannan yana ba 3x = 15. Sai ka raba gefe biyu da 3. Wannan yana ba x = 5. Debe daga gefen hagu kawai zai lalata ma'auni. Don haka aikin nan ɗin yana a kan gefe biyu. Saka x = 5 a asalin daidaito. 3 × 5 + 5 = 20. Wannan yana tabbatar da cewa darajar ta biya daidaiton. Yana fiye da dacewa da daidaiton da aka sake rubutawa.",
      marking: [
        "Ya bayyana cewa ana warware ayyukan a jere na baya saboda tsarin da aka gina maganar da shi.",
        "Ya faɗi cewa ana yin aikin nan ɗin a gefe biyu don kiyaye daidaito.",
        "Ya sami x = 5 kuma ya nuna daidaiton tsakiyar 3x = 15.",
        "Ya duba ta hanyar saka amsa a asalin daidaito kuma ya nuna gefe biyu suna ba 20.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "Warware 6x − 5 = 25.",
      modelAnswer: "x = 5",
      marking: [
        "Ya ƙara 5 a gefe biyu ya sami 6x = 30.",
        "Ya raba gefe biyu da 6 ya sami x = 5.",
      ],
      check: { accepted: ["x = 5", "x=5", "5"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Warware 4x + 7 = 2x + 19.",
      modelAnswer: "x = 6",
      marking: [
        "Ya debe 2x a gefe biyu ya sami 2x + 7 = 19.",
        "Ya debe 7 ya raba da 2 ya sami x = 6.",
      ],
      check: { accepted: ["x = 6", "x=6", "6"] },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Yarjejeniyar waya tana biyan £25 kowane wata da ƙarin £0.10 kowane minti na kira. Wata yarjejeniya ta biyu tana biyan £40 kowane wata da ƙarin £0.05 kowane minti. Bayan mintuna nawa yarjejeniyoyin biyu za su biya daidai, kuma nawa ne wannan kuɗin?",
      whyItTransfers:
        "Darasin yana warware daidaiton da lambobin coefficient suke a ciki. A nan dole ɗalibin ya gina maganganun biyu daga kuɗin waya, ya sa su daidaita, ya warware daidaiton da lambobin digo a gefe ɗaya, sannan ya fassara amsar a matsayin adadin mintuna da kuɗi. Tsarin ɗaya ne, amma ba a ba da daidaiton da ma'anar amsar ba.",
      answer:
        "Bari m ya zama adadin mintuna. Yarjejeniyar farko tana biyan 25 + 0.10m, ta biyu kuma 40 + 0.05m. Sa su daidaita: 25 + 0.10m = 40 + 0.05m. Debe 0.05m: 25 + 0.05m = 40. Debe 25: 0.05m = 15. Raba da 0.05: m = 300. Kuɗin shi ne 25 + 0.10 × 300 = £55, yarjejeniyar biyu kuma tana ba 40 + 0.05 × 300 = £55, don haka duka biyu suna daidai a mintuna 300 da £55.",
      marking: [
        "Ya gina maganganun biyu daidai, tare da kuɗin farawa da kuɗin kowane minti da aka ninka da adadin mintuna.",
        "Ya sa maganganun su daidaita kuma ya tattara ɓangarorin mai canji a gefe ɗaya.",
        "Ya warware daidai zuwa mintuna 300, yayin da yake kula da coefficient na digo.",
        "Ya fassara amsar da raka'o'i kuma ya duba kuɗin a yarjejeniyoyin biyu.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Warware 2x + 7 = 19.",
      answer: "2x = 12, don haka x = 6.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Warware 5x − 3 = 2x + 9.",
      answer:
        "Debe 2x: 3x − 3 = 9. Ƙara 3: 3x = 12. Raba da 3: x = 4.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Me yasa dole a yi aikin nan ɗin a gefe biyu na daidaito?",
      answer:
        "Domin daidaiton yana cewa gefe biyu daidai suke; canza gefe ɗaya kawai yana lalata wannan daidaito kuma yana haifar da wani daidaito dabam.",
      when: "month-later",
    },
  ],

  summary: [
    "Daidaito ma'auni ne. Kowane aiki yana a kan dukan gefe biyu.",
    "Juya matakan a jere na baya. Ga 3x + 5 = 20, debe 5 kafin ka raba da 3.",
    "Idan x yana a gefe biyu, tattara ɓangarorin x a gefe ɗaya. Tattara lambobin a ɗayan. Sai ka warware daidaiton matakai biyu.",
    "Saka amsar a asalin daidaito. Dubawa ɓangare ne na warwarewa, ba ƙari ba.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta kowane daidaito a matsayin aiki a cikin kalmomi da kuma alamomi, kuma ana rubuta kowane mataki a layinsa don kada jerin ya ɓace a cikin rubutu mai cunkoso.",
    },
    {
      need: "low-vision",
      alternative:
        "An bayyana ma'auni a cikin kalmomi kuma daidaiton an rubuta shi a babban rukuni mai bambancin launi; babu ma'anar da ta dogara da ƙaramin rubutu na sama ko launi.",
    },
    {
      need: "dyslexia",
      alternative:
        "Darasin yana amfani da misali ɗaya da aka warware ga kowane ra'ayi kuma yana barin aikin a gefen hagu na kowane layi, tare da dalili a rubuce daban maimakon a haɗa shi cikin daidaiton.",
    },
    {
      need: "motor",
      alternative:
        "Dukan aikin horo ana rubuta shi ko a zaɓe shi; ba a buƙatar ja ɓangarori a kan ma'auni ba.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note:
        "Dukan bayani, misalai, horo da kimantawa a wannan darasin na OpenMind ne na asali.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An yi nuni da iyakar abin da ake koyarwa ga abin da aka buga na GCSE mathematics kan algebra.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-08",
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
