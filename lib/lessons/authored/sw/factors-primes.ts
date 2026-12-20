import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili ya somo la factors-primes. Bado mwalimu asilia wa
// Kiswahili hajakagua. Maneno ya hisabati na namba hayajabadilishwa.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "factors-primes",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "Hisabati ya GCSE, namba: namba za kwanza, vigawo, vizidishio, vigawo vya pamoja, vizidishio vya pamoja, HCF, LCM na uandikaji wa namba kama zao la namba za kwanza (prime factorisation)",
    level: "Hatua muhimu 2 hadi Hatua muhimu 3",
    note: "Lengo limeandikwa kwa kuzingatia maudhui rasmi ya somo; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Amua kama namba ni kigawo au kizidishio. Tafuta jozi zote za vigawo vya namba kamili.",
      evidence:
        "Mwanafunzi anaorodhesha 1 × 36, 2 × 18, 3 × 12, 4 × 9 na 6 × 6 kwa 36, na anaeleza kwamba 36 ni kizidishio cha 6 ilhali 6 ni kigawo cha 36.",
    },
    {
      statement:
        "Andika namba kamili kama zao la vigawo ambavyo ni namba za kwanza (prime factors). Tumia nukuu ya vipeo (index notation) kwa namba zinazorudiwa.",
      evidence:
        "Mwanafunzi anavunja 36 kuwa 2 × 2 × 3 × 3 na anaandika zao lile lile kama 2² × 3², akisema kwamba kila kigawo kilichobaki ni namba ya kwanza.",
    },
    {
      statement:
        "Tafuta kigawo kikubwa zaidi cha pamoja (HCF) na kizidishio kidogo zaidi cha pamoja (LCM) kutoka kwa vigawo vya namba za kwanza.",
      evidence:
        "Mwanafunzi anatumia 24 = 2³ × 3 na 36 = 2² × 3² kupata HCF = 2² × 3 = 12 na LCM = 2³ × 3² = 72, na anaeleza ni vipeo vipi vinachaguliwa katika kila hali.",
    },
    {
      statement:
        "Eleza kwa nini namba kubwa kuliko 1 ina njia moja tu ya kuandikwa kama zao la namba za kwanza (prime factorisation). Mpangilio unaweza kubadilika, na hakuna kingine.",
      evidence:
        "Mwanafunzi anasema kwamba kuvunja namba iliyounganika kuwa vigawo vidogo lazima kuishie kwa namba za kwanza, na kwamba zao mbili tofauti za namba za kwanza kwa namba ile ile zingepingana na ukweli kwamba namba ya kwanza haiwezi kutengenezwa kutoka kwa namba za kwanza nyingine.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["multiplication", "division"],
    check: [
      {
        id: "f1",
        question: "7 × 8 inamaanisha nini, na jibu ni gani?",
        answer:
          "Makundi saba ya nane, au makundi manane ya saba; yote mawili hutoa 56.",
        targets: ["multiplication"],
      },
      {
        id: "f2",
        question: "56 ÷ 7 hujibu swali gani?",
        answer:
          "Ni makundi mangapi ya 7 yanaingia katika 56, ambayo ni 8; pia hushirikisha 56 katika sehemu 7 sawa za 8.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "Fundi wa vigae ana vigae 36 vya mraba. Anataka mstatili usiokuwa na nafasi tupu. Anaweza kufanya mstari 1 wa 36. Anaweza kufanya mistari 2 ya 18. Anaweza pia kufanya mistari 3 ya 12. Au mistari 4 ya 9. Au mistari 6 ya 6. Vigae hivyo hivyo 36 hutoa mistatili tofauti. Kila mmoja ni jozi ya vigawo. Idadi ya vigae haibadiliki kamwe.",
    why:
      "Vigawo na vizidishio ni mielekeo miwili ya ukweli mmoja wa kuzidisha. 6 × 6 = 36. Kwa hiyo 6 ni kigawo cha 36. Na 36 ni kizidishio cha 6. Ukiona mielekeo yote miwili, HCF na LCM si kanuni mpya. Huuliza ni vigawo vipi vya namba za kwanza namba mbili zinashiriki. Na ni namba zipi za kwanza zinahitajika kuzijenga zote mbili.",
  },

  explanation: [
    {
      heading: "Kigawo hugawanya, kizidishio hutengenezwa kwa kuzidisha",
      paragraphs: [
        "Kigawo cha namba kamili huiigawanya kikamilifu. Hakuna baki. Vigawo vya 36 ni 1, 2, 3, 4, 6, 9, 12, 18 na 36. Vinakuja kwa jozi. Ukweli wa kugawanya na ukweli wa kuzidisha huelezea uhusiano ule ule. 4 × 9 = 36, kwa hiyo 4 na 9 ni vigawo vyote viwili. Anza na 1 × 36. Kisha 2 × 18. Kisha 3 × 12, 4 × 9 na 6 × 6. Jozi 6 × 6 inaonekana mara moja. Vigawo vyote viwili ni namba moja.",
        "Kizidishio cha 6 ni 6 mara namba kamili. Vizidishio ni 6, 12, 18, 24, 30 na kuendelea, milele. 36 ni kizidishio cha 6, kwa sababu 6 × 6 = 36. Na 6 ni kigawo cha 36. Maneno mawili hayafanani. Namba ni kigawo cha 36 tu ikiwa inaigawanya 36 kikamilifu. Ni kizidishio cha 6 tu ikiwa 6 inaigawanya kikamilifu. Kwa hiyo 'je, 9 ni kizidishio cha 36?' ni swali tofauti. Jibu la swali hilo ni hapana. 'Je, 9 ni kigawo cha 36?' ni ndiyo.",
        "Kila namba kamili kubwa kuliko 1 ina vigawo viwili angalau. Ni 1 na namba yenyewe. Namba ya kwanza ina vigawo hivyo viwili tu. Haina vingine. 2, 3, 5, 7, 11 na 13 ni namba za kwanza. 1 si namba ya kwanza, kwa sababu ina kigawo kimoja tu. 4 si namba ya kwanza, kwa sababu 2 × 2 = 4 huongeza kigawo cha tatu. 9 si namba ya kwanza, kwa sababu 3 × 3 = 9. Namba yenye vigawo zaidi ya viwili ni namba iliyounganika (composite). Namba 2 ni namba ya kwanza peke yake inayoshirikisha. Kila namba nyingine inayoshirikisha inagawanyika kwa 2.",
      ],
    },
    {
      heading: "Uandikaji kama zao la namba za kwanza huvunja namba",
      paragraphs: [
        "Mti wa vigawo (factor tree) huanza na namba. Unavunja kuwa jozi yoyote ya vigawo. Kisha unavunja kila kigawo kilichounganika tena. Unasimama wakati namba za kwanza peke yake zimebaki. Kwa 36: vunja kuwa 4 × 9. Vunja 4 kuwa 2 × 2. Vunja 9 kuwa 3 × 3. Maneno ya mwisho ni 2, 2, 3 na 3. Kwa hiyo 36 = 2 × 2 × 3 × 3. Mvunjo tofauti wa kwanza hutoa majani yale yale. Jaribu 6 × 6. 6 = 2 × 3. Nakala mbili hutoa 2 × 3 × 2 × 3. Mpangilio hubadilika. Namba za kwanza hazibadiliki.",
        "Nukuu ya vipeo huhesabu vigawo vinavyorudiwa. 2 × 2 × 3 × 3 = 2² × 3². Kipeo si pambo. Si namba tofauti. Ni njia fupi ya kuandika kuzidisha kunakorudiwa. Ni wazo lile lile kama 4³, ambayo inamaanisha 4 × 4 × 4. Uandikaji kama zao la namba za kwanza umekamilika tu wakati kila kigawo ni namba ya kwanza. 2 × 2 × 9 haujakamilika, kwa sababu 9 imeunganika. 3 × 12 haujakamilika, kwa sababu 12 imeunganika.",
        "Umoja wa njia ni injini tulivu ya mada hii. Tuseme 36 ilikuwa na seti mbili tofauti kabisa za namba za kwanza. Gawanya namba za kwanza ambazo seti hizo zinashiriki. Ungebaki na zao mbili tofauti zinazolingana na namba ile ile. Na hakuna namba ya kwanza iliyoshirikiwa. Hilo haliwezekani, kwa sababu namba ya kwanza haiwezi kuvunjwa kuwa namba nyingine za kwanza. Kwa hiyo mti wa vigawo unaweza kuanza kwa njia nyingi. Huishia kila mara kwa namba zile zile za kwanza. Ndiyo sababu pia unaweza kusoma HCF na LCM kutoka kwa uandikaji wa namba za kwanza mara moja. Huhitaji kuorodhesha kila kigawo.",
      ],
    },
    {
      heading: "HCF huchukua namba za kwanza zinazoshirikiwa, LCM huchukua vipeo vya juu",
      paragraphs: [
        "Andika namba zote mbili kama zao la namba za kwanza. Panga namba za kwanza kwa mstari. Chukua 24 na 36. Kwa 24: 2 × 2 × 2 × 3 = 2³ × 3. Kwa 36: 2 × 2 × 3 × 3 = 2² × 3². Kigawo cha pamoja kinaweza kutumia namba za kwanza zilizo katika orodha zote mbili tu. Hakiwezi kutumia nakala zaidi ya namba yenye chache. Namba za kwanza zinazoshirikiwa ni mbili za 2 na moja ya 3. Kwa hiyo kigawo kikubwa zaidi cha pamoja (HCF) ni 2² × 3 = 12. HCF ni namba kubwa zaidi inayogawanya 24 na 36 kikamilifu.",
        "Kizidishio cha pamoja lazima kiwe na namba za kwanza za kutosha kujenga kila namba. Kujenga 24 unahitaji tatu za 2 na moja ya 3. Kujenga 36 unahitaji mbili za 2 na mbili za 3. Chukua kipeo cha juu cha kila namba ya kwanza. Hiyo hutoa 2³ × 3² = 8 × 9 = 72. Hicho ni kizidishio kidogo zaidi cha pamoja (LCM). LCM ni namba ndogo zaidi ambayo 24 na 36 zinaigawanya. Zao 24 × 36 = 864 pia ni kizidishio cha pamoja. Lakini kina nakala za ziada za namba za kwanza zinazoshirikiwa. Kwa hiyo si kidogo zaidi.",
        "Kwa namba mbili, HCF × LCM = zao la namba. Hapa 12 × 72 = 864 = 24 × 36. Uhusiano huo ni ukaguzi. Si njia ya kukumbuka. Unafanya kazi kwa sababu HCF huhifadhi namba za kwanza zinazoshirikiwa. LCM huhifadhi kila namba ya kwanza katika kipeo chake cha juu. Kati yao, kila namba ya kwanza huhesabiwa mara nyingi kama inavyoonekana. Uhusiano haufanyi kazi kwa namba tatu. Ndiyo sababu njia ya vigawo vya namba za kwanza ndiyo ya kuaminika.",
      ],
    },
    {
      heading: "Muktadha husema swali la kigawo au swali la kizidishio",
      paragraphs: [
        "Kupanga masanduku yanayofanana kutoka kwa kiasi mbili ni swali la kigawo. Idadi katika kila sanduku lazima igawanye kiasi zote mbili. 'Kubwa zaidi iwezekanavyo' huuliza HCF. Matukio mawili yanayorudia na kukutana tena ni swali la kizidishio. Muda wa kusubiri lazima uwe kizidishio cha vipindi vyote viwili. 'Pamoja tena ijayo' huuliza LCM. Hesabu inaweza kufanana. Uamuzi ndiyo dhana.",
        "Ukaguzi ni ule ule kila mara. Jibu la HCF lazima ligawanye namba zote mbili. Halipaswi kuwa kubwa kuliko mojawapo. Jibu la LCM lazima liwe angalau kubwa kama zote mbili. Na namba zote mbili lazima ziigawanye. Mwanafunzi mmoja anaandika 864 kwa LCM ya 24 na 36. Hicho ni kizidishio cha pamoja, si kidogo zaidi. Mwingine anaandika 6 kwa HCF. Hicho ni kigawo cha pamoja, si kikubwa zaidi. Maneno 'kikubwa zaidi' na 'kidogo zaidi' hufanya kazi halisi. Jibu linalotimiza sharti dhaifu tu halijakamilika.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Orodha inaonyesha jozi zote za vigawo vya 36, kuanzia 1 × 36 hadi 6 × 6. Inasema kwamba kila jozi huzidisha kupata 36 bila baki, na 6 × 6 ni jozi ya mraba inayoonekana mara moja.",
      notation:
        "1 × 36 = 36\n2 × 18 = 36\n3 × 12 = 36\n4 × 9 = 36\n6 × 6 = 36",
      caption:
        "Jozi huishia kwa 6 × 6. Kigawo kinachofuata baada ya 6 kingerudia jozi. 6 ni mzizi wa mraba wa 36. Ndiyo sababu jozi ya mraba inaonekana mara moja.",
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Mstatili wenye vipande 4 kwa 9 vina jumla ya vipande 36. Inaonyesha kwamba jozi ya vigawo 4 na 9 ni zao moja la 36, na kugeuza mstatili hakubadilishi eneo.",
      notation: "4 × 9 = 36",
      caption:
        "Eneo ni zao la urefu wa pande mbili. Kila jozi ya vigawo vya 36 ni mstatili wenye pande hizo. Kwa hiyo 'jozi ya vigawo' inahusu umbo pia na hesabu pia.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Mti wa vigawo unavunja 36 hatua kwa hatua hadi vipengele vyote vya mwisho ni namba za kwanza. Inaonyesha kwamba 36 = 2 × 2 × 3 × 3, ambayo inaweza kuandikwa kwa kipeo kama 2² × 3².",
      notation:
        "36 = 4 × 9\n4 = 2 × 2\n9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²",
      caption:
        "Mti wa vigawo umekamilika wakati kila jani ni namba ya kwanza. Anza na 6 × 6 badala yake. Majani manne ya namba za kwanza ni yale yale. 6 = 2 × 3.",
    },
    {
      id: "r4",
      kind: "maths.number-line",
      body:
        "LCM ni kizidishio kidogo cha pamoja, bila kipimo; 6 na 8 ni namba zinazolinganishwa. Inaonyesha kwamba vizidishio vya kwanza vinavyokutana ni 24, kwa hiyo LCM(6, 8) = 24.",
      notation:
        "6: 6, 12, 18, 24, 30, ...\n8: 8, 16, 24, 32, ...\nLCM(6, 8) = 24",
      caption:
        "Kizidishio cha pamoja ni namba ambayo orodha zote mbili zinaifikia. Kidogo zaidi ni mahali pa kwanza pa kukutana. Zao 48 pia ni la pamoja, lakini si kidogo zaidi.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Andika 36 kama zao la namba zake za kwanza, kisha kwa namna ya vipeo.",
      steps: [
        {
          move: "Vunja 36 kuwa jozi ya vigawo: 4 × 9.",
          why:
            "Jozi yoyote ya vigawo ni mwanzo halali. Njia haihitaji mvunjo wa werevu zaidi.",
        },
        {
          move: "Vunja 4 kuwa 2 × 2. Vunja 9 kuwa 3 × 3.",
          why:
            "4 na 9 zimeunganika. Kila moja lazima ivunjwe zaidi. 2 na 3 ni namba za kwanza, kwa hiyo haziwezi kuvunjwa.",
        },
        {
          move: "Kusanya majani ya namba za kwanza: 2 × 2 × 3 × 3. Kwa hiyo 36 = 2² × 3².",
          why:
            "Kipeo huhesabu ni mara ngapi kila namba ya kwanza inaonekana. Kuna mbili za 2 na mbili za 3. Kwa hiyo vipeo vyote ni 2.",
        },
      ],
      answer: "36 = 2 × 2 × 3 × 3 = 2² × 3²",
    },
    {
      id: "w2",
      prompt: "Tafuta HCF na LCM ya 24 na 36.",
      steps: [
        {
          move: "Andika zote mbili kama zao la namba za kwanza. 24 = 2³ × 3. Na 36 = 2² × 3².",
          why:
            "Uandikaji wa namba za kwanza ni lugha ya pamoja. Ndani yake, namba mbili zinaweza kulinganishwa.",
        },
        {
          move:
            "Kwa HCF, chukua namba za kwanza zinazoshirikiwa katika kipeo cha chini. Hiyo hutoa 2² × 3 = 12.",
          why:
            "Kigawo cha pamoja hakiwezi kutumia namba ya kwanza ambayo haipo katika namba moja. Hakiwezi kutumia nakala zaidi ya namba yenye chache. Kipeo cha chini ndicho kiwango kikubwa zaidi kinachoshirikiwa.",
        },
        {
          move:
            "Kwa LCM, chukua kila namba ya kwanza katika kipeo chake cha juu. Hiyo hutoa 2³ × 3² = 8 × 9 = 72.",
          why:
            "Kizidishio cha pamoja lazima kiwe na namba za kwanza za kutosha kujenga kila namba. Kipeo cha juu cha kila namba ya kwanza ndicho kinachohitajika hasa.",
        },
        {
          move: "Angalia: 12 × 72 = 864 = 24 × 36.",
          why:
            "Kwa namba mbili, HCF mara LCM ni sawa na zao. Ukaguzi hukamata kipeo kibaya kabla ya kutumia jibu.",
        },
      ],
      answer: "HCF = 12; LCM = 72",
    },
    {
      id: "w3",
      prompt:
        "Saa 09:00 kengele mbili zinalia pamoja. Moja inalia kila dakika 18 na nyingine kila dakika 24. Zitalia pamoja tena saa ngapi?",
      steps: [
        {
          move: "Muda wa kusubiri lazima uwe kizidishio cha 18 na 24.",
          why:
            "Kengele ya kwanza inalia kwa vizidishio vya dakika 18 baada ya saa tisa. Ya pili inalia kwa vizidishio vya 24. Zinakutana tu kwa namba ambayo orodha zote mbili zinaifikia.",
        },
        {
          move: "Tafuta LCM(18, 24). 18 = 2 × 3² na 24 = 2³ × 3. Kwa hiyo LCM ni 2³ × 3² = 72.",
          why:
            "Kipeo cha juu cha 2 ni 2³. Kipeo cha juu cha 3 ni 3². Vipeo vya chini havingejenga moja ya namba.",
        },
        {
          move: "Ongeza dakika 72 kwa 09:00. Muda unaofuata ni 10:12.",
          why:
            "LCM ni muda wa kusubiri kwa dakika. Si saa. Dakika 60 huipeleka saa hadi 10:00. Dakika nyingine 12 huipeleka hadi 10:12.",
        },
      ],
      answer: "10:12",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "1 ni namba ya kwanza, kwa sababu haina kigawo kingine isipokuwa 1 na yenyewe.",
      whyItFails:
        "Namba ya kwanza ina vigawo viwili tofauti. Ni 1 na namba yenyewe. Kwa 1, hivyo ni kigawo kile kile. Kwa hiyo 1 ina kigawo kimoja, si viwili. Kumchukulia 1 kama namba ya kwanza pia huvunja umoja. 36 ingeweza kuwa 2² × 3². Au 1 × 2² × 3². Au 1 × 1 × 2² × 3². Uandikaji usingekuwa wa kipekee tena.",
      correction:
        "Namba za kwanza huanza na 2. Namba ya kwanza ina vigawo viwili tofauti, 1 na yenyewe. 1 si namba ya kwanza na si iliyounganika. Ni kipimo cha msingi (unit).",
      contrast: {
        wrong: "1 ni namba ya kwanza kwa sababu hakuna kingine kinachoigawanya",
        right: "2, 3, 5, 7, 11, ... ni namba za kwanza; 1 si namba ya kwanza",
      },
    },
    {
      id: "m2",
      belief: "9 ni kizidishio cha 36 kwa sababu 36 ni kubwa kuliko 9.",
      whyItFails:
        "Kuwa mdogo hakufanyi namba kuwa kizidishio. Kizidishio cha 36 ni 36 mara namba kamili. Hivyo ni 36, 72, 108 na kuendelea. Vyote ni angalau 36. 9 ni kigawo cha 36, kwa sababu 9 × 4 = 36. Uhusiano una mwelekeo. Kuubadili kunageuza kauli sahihi ya kigawo kuwa kauli isiyo sahihi ya kizidishio.",
      correction:
        "Uliza ni namba ipi inayozidishwa. 9 × 4 = 36 humfanya 9 kuwa kigawo cha 36. Na 36 ni kizidishio cha 9. Kizidishio cha 36 lazima kiwe 36 mara namba kamili.",
      contrast: {
        wrong: "9 ni kizidishio cha 36",
        right: "9 ni kigawo cha 36; 36 ni kizidishio cha 9",
      },
    },
    {
      id: "m3",
      belief: "HCF ya 24 na 36 ni 6 kwa sababu 6 ni kigawo cha pamoja.",
      whyItFails:
        "6 inagawanya namba zote mbili. Kwa hiyo ni kigawo cha pamoja. Lakini swali huuliza kigawo kikubwa zaidi cha pamoja. 12 pia inagawanya zote mbili: 24 ÷ 12 = 2 na 36 ÷ 12 = 3. Na 12 ni kubwa kuliko 6. Kwa hiyo 6 haiwezi kuwa kubwa zaidi. Kuishia kwa kigawo cha kwanza cha pamoja ni utafutaji usiokamilika.",
      correction:
        "Tumia uandikaji wa namba za kwanza: 24 = 2³ × 3 na 36 = 2² × 3². Chukua namba za kwanza zinazoshirikiwa katika vipeo vya chini. Hiyo hutoa 2² × 3 = 12. Angalia kwamba 12 inagawanya zote mbili. Na angalia kwamba hakuna kigawo kikubwa zaidi cha pamoja.",
      contrast: {
        wrong: "HCF(24, 36) = 6 kwa sababu zote ni shufwa na zinagawanyika kwa 6",
        right: "HCF(24, 36) = 12 = 2² × 3",
      },
    },
    {
      id: "m4",
      belief: "LCM ya 24 na 36 ni 864 kwa sababu 24 × 36 = 864.",
      whyItFails:
        "864 ni kizidishio cha pamoja. 24 na 36 zinaigawanya. Lakini si kidogo zaidi. Zao huwa na nakala za ziada za namba za kwanza ambazo namba hizo zinashiriki. Hapa 24 × 36 huhesabu 2² × 3 inayoshirikiwa mara mbili. LCM inahitaji kila namba ya kwanza katika kipeo chake cha juu tu.",
      correction:
        "Chukua kipeo cha juu cha kila namba ya kwanza iliyopo: 2³ × 3² = 72. Angalia kwamba 72 ÷ 24 = 3 na 72 ÷ 36 = 2. Zao ni kikomo cha juu. Si jibu la 'kidogo zaidi'.",
      contrast: {
        wrong: "LCM(24, 36) = 24 × 36 = 864",
        right: "LCM(24, 36) = 2³ × 3² = 72",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Orodhesha jozi zote za vigawo vya 40.",
      hint:
        "Anza na 1 × 40 na uende juu. Simama wakati kigawo unachokijaribu kingerudia jozi ambayo tayari unayo.",
      answer:
        "1 × 40, 2 × 20, 4 × 10 na 5 × 8. Mgombea anayefuata ni 8, ambaye angerudia 5 × 8.",
      feedback: {
        correct:
          "Jozi zimekamilika na utafutaji ulisimama kwenye kikomo cha mzizi wa mraba, ambapo jozi huanza kurudia.",
        incorrect:
          "Jaribu kila namba kamili kuanzia 1 juu: 1 × 40, 2 × 20, 3 haigawanyi 40, 4 × 10, 5 × 8, na 6, 7 haigawanyi 40. Jozi 8 × 5 inarudia 5 × 8, kwa hiyo orodha imekamilika.",
      },
    },
    {
      id: "p2",
      prompt: "Andika 60 kama zao la namba zake za kwanza kwa namna ya vipeo.",
      hint: "Anza na 6 × 10, kisha vunja vigawo vyote viwili kuwa namba za kwanza.",
      answer: "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5",
      feedback: {
        correct:
          "Kila kigawo kilichobaki ni namba ya kwanza, na 2 inayorudiwa imeandikwa na kipeo.",
        incorrect:
          "6 × 10 = (2 × 3) × (2 × 5) = 2 × 2 × 3 × 5. Mbili za 2 hufanya 2², na 3 na 5 kila moja inaonekana mara moja, kwa hiyo 60 = 2² × 3 × 5.",
      },
    },
    {
      id: "p3",
      prompt: "Tafuta HCF na LCM ya 18 na 30.",
      hint:
        "18 = 2 × 3² na 30 = 2 × 3 × 5. Kwa HCF chukua namba za kwanza zinazoshirikiwa katika kipeo cha chini; kwa LCM chukua kila namba ya kwanza katika kipeo cha juu.",
      answer: "HCF = 6; LCM = 90",
      feedback: {
        correct:
          "HCF inatumia 2 × 3, na LCM inatumia 2 × 3² × 5; ukaguzi wote hutoa mgawanyo sahihi.",
        incorrect:
          "Namba za kwanza zinazoshirikiwa ni moja ya 2 na moja ya 3, kwa hiyo HCF = 6. LCM inahitaji kipeo cha juu cha kila namba ya kwanza iliyopo: 2 × 3² × 5 = 90. Angalia 90 ÷ 18 = 5 na 90 ÷ 30 = 3.",
      },
    },
    {
      id: "p4",
      prompt:
        "Mwalimu ana rula 24 na penseli 36. Zinagawanywa katika vifurushi vinavyofanana bila kitu kilichobaki, kila kifurushi kina aina moja ya kitu na kila kifurushi kina idadi sawa ya vitu. Ni idadi kubwa zaidi gani ya vitu katika kila kifurushi?",
      hint:
        "Idadi katika kila kifurushi lazima igawanye 24 na 36. 'Kubwa zaidi' inamaanisha HCF.",
      answer:
        "Vitu 12 kwa kifurushi, kwa sababu HCF(24, 36) = 12; hiyo hufanya vifurushi 2 vya rula na vifurushi 3 vya penseli.",
      feedback: {
        correct:
          "Muktadha ulisomwa kama swali la kigawo cha pamoja na kigawo KIKUBWA ZAIDI kilichaguliwa, si kigawo chochote cha pamoja tu.",
        incorrect:
          "Ukubwa wa kifurushi lazima ugawanye 24 na 36, kwa hiyo ni kigawo cha pamoja. Kigawo kikubwa zaidi cha pamoja ni 12: 24 ÷ 12 = 2 na 36 ÷ 12 = 3, bila baki. 6 ni kigawo cha pamoja lakini si kikubwa zaidi, kwa hiyo hakitumii kifurushi kikubwa iwezekanavyo.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Andika 36 kama zao la namba zake za kwanza. Usitumie nukuu ya vipeo.",
      modelAnswer: "2 × 2 × 3 × 3",
      marking: [
        "Vigawo vyote vinne ni namba za kwanza; hakuna kigawo kilichounganika kilichobaki.",
        "Vigawo vinne vinazidisha kupata 36. Masharti yote mawili yanahitajika kwa alama moja.",
      ],
      check: {
        accepted: [
          "2 × 2 × 3 × 3",
          "2*2*3*3",
          "2 x 2 x 3 x 3",
          "2x2x3x3",
          "2, 2, 3, 3",
        ],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Andika 36 kama zao la namba zake za kwanza. Tumia namna ya vipeo, ukiweka kipeo cha juu kwa namba zinazorudiwa.",
      modelAnswer: "2² × 3²",
      marking: [
        "Huandika mbili za 2 na mbili za 3 zinazorudiwa kwa vipeo, si kama vigawo vinne tofauti.",
        "Usemi ni 2² × 3² hasa na bado ni sawa na 36. Masharti yote mawili yanahitajika kwa alama moja.",
      ],
      check: {
        accepted: [
          "2^2 × 3^2",
          "2^2*3^2",
          "2^2 x 3^2",
          "2^2x3^2",
          "2² × 3²",
          "2²*3²",
          "2²x3²",
        ],
      },
    },
    {
      id: "a3",
      kind: "structured",
      prompt:
        "Jaza jedwali kwa jibu moja sahihi katika kila safu.",
      modelAnswer:
        "Kigawo cha 36 kinachozidi 10: 12 (18 na 36 pia ni sahihi). Kizidishio cha 7 kati ya 20 na 30: 21 (28 pia ni sahihi).",
      marking: [
        "Huchagua namba inayoigawanya 36 kikamilifu na inayozidi 10 (alama 1).",
        "Huchagua namba ambayo ni 7 mara namba kamili na iko kati ya 20 na 30 (alama 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Andika kigawo cha 36 kinachozidi 10.",
            marks: 1,
            answer: 0,
            response: "table",
            table: {
              columns: ["Jibu lako"],
              rows: [
                {
                  label: "Kigawo cha 36 kinachozidi 10",
                  cells: [{ answer: 12, accepted: ["18", "36"] }],
                },
              ],
            },
            explanation:
              "Kigawo cha 36 lazima kiigawanye kikamilifu: 12 × 3 = 36, 18 × 2 = 36 na 36 × 1 = 36, kwa hiyo 12, 18 au 36 zote zinafanya kazi. 9 iko chini ya 10, na 8 haiigawanyi 36 kikamilifu kwa sababu 36 ÷ 8 huacha baki 4.",
          },
          {
            id: "b",
            prompt: "Andika kizidishio cha 7 kilicho kati ya 20 na 30.",
            marks: 1,
            answer: 0,
            response: "table",
            table: {
              columns: ["Jibu lako"],
              rows: [
                {
                  label: "Kizidishio cha 7 kati ya 20 na 30",
                  cells: [{ answer: 21, accepted: ["28"] }],
                },
              ],
            },
            explanation:
              "Kizidishio cha 7 ni 7 mara namba kamili: 7, 14, 21, 28, 35, ... Kati ya 20 na 30 vizidishio peke yake ni 21 (7 × 3) na 28 (7 × 4). 24 si kizidishio cha 7, na 14 iko chini ya 20.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Andika vigawo vyote vya pamoja vya 9 na 12.",
      modelAnswer: "1 na 3",
      marking: [
        "Hutoa 1 na 3 zote mbili.",
        "Hajumuishi namba yoyote isiyogawanya 9 au 12; masharti yote mawili yanahitajika kwa alama moja.",
      ],
      check: {
        accepted: [
          "1 and 3",
          "1, 3",
          "1,3",
          "3 and 1",
          "1 and 3 only",
          "1 na 3",
          "1,3 tu",
        ],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt: "Kwa namba 9 na 12, hesabu HCF na LCM.",
      modelAnswer:
        "HCF = 3 na LCM = 36, kwa sababu 3 ni kigawo kikubwa zaidi cha pamoja na 36 ni kizidishio cha kwanza cha pamoja.",
      marking: [
        "HCF ni namba kubwa zaidi inayogawanya 9 na 12 (alama 1).",
        "LCM ni namba ndogo zaidi ambayo 9 na 12 zinaigawanya (alama 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Hesabu kigawo kikubwa zaidi cha pamoja (HCF) cha 9 na 12.",
            marks: 1,
            answer: 3,
            explanation:
              "Vigawo vya 9 ni 1, 3 na 9; vigawo vya 12 ni 1, 2, 3, 4, 6 na 12. Vigawo vinavyoshirikiwa ni 1 na 3, na kikubwa zaidi ni 3. Kwa hiyo HCF(9, 12) = 3.",
          },
          {
            id: "b",
            prompt: "Hesabu kizidishio kidogo zaidi cha pamoja (LCM) cha 9 na 12.",
            marks: 1,
            answer: 36,
            explanation:
              "Vizidishio vya 9 ni 9, 18, 27, 36, ... na vizidishio vya 12 ni 12, 24, 36, ... Namba ya kwanza katika orodha zote mbili ni 36, kwa hiyo LCM(9, 12) = 36. Zao 9 × 12 = 108 pia ni kizidishio cha pamoja, lakini si kidogo zaidi.",
          },
        ],
      },
    },
    {
      id: "a6",
      kind: "structured",
      prompt:
        "Tafuta HCF na LCM ya 24 na 36. Tumia uandikaji wa namba za kwanza.",
      modelAnswer:
        "24 = 2³ × 3 na 36 = 2² × 3²; HCF = 2² × 3 = 12; LCM = 2³ × 3² = 72.",
      marking: [
        "HCF ni zao la namba za kwanza zinazoshirikiwa katika vipeo vya chini (alama 1).",
        "LCM ni zao la kila namba ya kwanza katika kipeo chake cha juu (alama 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Hesabu HCF ya 24 na 36.",
            marks: 1,
            answer: 12,
            explanation:
              "24 = 2 × 2 × 2 × 3 na 36 = 2 × 2 × 3 × 3. Namba za kwanza zinazoshirikiwa ni mbili za 2 na moja ya 3, kwa hiyo HCF ni 2 × 2 × 3 = 12. Angalia: 24 ÷ 12 = 2 na 36 ÷ 12 = 3.",
          },
          {
            id: "b",
            prompt: "Hesabu LCM ya 24 na 36.",
            marks: 1,
            answer: 72,
            explanation:
              "Chukua kila namba ya kwanza katika kipeo chake cha juu: 2³ × 3² = 8 × 9 = 72. Angalia: 72 ÷ 24 = 3 na 72 ÷ 36 = 2. Zao 24 × 36 = 864 ni kizidishio cha pamoja, lakini si kidogo zaidi kwa sababu huhesabu namba za kwanza zinazoshirikiwa mara mbili.",
          },
        ],
      },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt:
        "Eleza kwa nini namba kamili kubwa kuliko 1 ina njia moja tu ya kuandikwa kama zao la namba za kwanza. Sema kwa nini mpangilio wa vigawo hauhesabiwi. Tumia 36 = 2² × 3² kama mfano.",
      modelAnswer:
        "Namba iliyounganika inaweza kuvunjwa kuwa vigawo vidogo hadi kila kigawo kiwe namba ya kwanza; mchakato lazima uishe kwa sababu vigawo vinapungua na haviwezi kushuka chini ya 2. Kama 36 ingekuwa na uandikaji mwingine wa namba za kwanza, kugawanya namba za kwanza ambazo zao hizo mbili zinashiriki kungebaki na zao mbili tofauti za namba za kwanza zinazolingana na namba ile ile bila namba ya kwanza inayoshirikiwa. Hilo haliwezekani: namba ya kwanza haiwezi kutengenezwa kwa kuzidisha namba nyingine za kwanza, kwa hiyo zao zilizobaki zingelazimika kuwa sawa. Namba za kwanza katika 2² × 3² kwa hiyo ni namba za kwanza peke yake zinazozidisha kupata 36; kubadilisha mpangilio wao hakubadilishi kitu kuhusu zao.",
      marking: [
        "Hueleza kwamba kuvunja tena na tena lazima kuishie kwa namba za kwanza (alama 1).",
        "Hueleza kwa nini zao mbili tofauti za namba za kwanza haziwezi kuwakilisha namba ile ile, au hutumia hoja ya namba za kwanza zinazoshirikiwa kwa 36 (alama 1).",
      ],
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Matukio mawili yanarudia kila dakika 15 na kila dakika 20, yakianza pamoja saa 08:00. Mwanafunzi anasema mkutano unaofuata ni saa 08:35 kwa sababu 15 + 20 = 35. Eleza kwa nini 35 si kizidishio cha pamoja. Toa vizidishio vitatu vya kwanza vya pamoja vya 15 na 20.",
      modelAnswer:
        "Kizidishio cha pamoja lazima kionekane katika ratiba zote mbili. Ratiba ya dakika 15 ina 15, 30, 45, 60, 75, 90; ratiba ya dakika 20 ina 20, 40, 60, 80, 100. 35 haionekani katika yoyote, kwa hiyo haiwezi kuwa muda ambapo matukio yote mawili yanatokea. Vizidishio vitatu vya kwanza vya pamoja ni dakika 60, 120 na 180, ambazo ni saa 09:00, 10:00 na 11:00.",
      marking: [
        "Husema kwamba kizidishio cha pamoja lazima kiwe kizidishio cha namba zote mbili, na 35 si hivyo.",
        "Huorodhesha ratiba au vizidishio kuonyesha kwamba 35 haipo.",
        "Hutoa 60, 120 na 180 kama vizidishio vitatu vya kwanza vya pamoja.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Shule inanunua kalamu 48 nyekundu na kalamu 60 za buluu. Kalamu zinapangwa katika masanduku yanayofanana. Kila sanduku lina kalamu za rangi moja tu, kila sanduku lina idadi sawa ya kalamu, na hakuna kalamu iliyobaki. Ni idadi kubwa zaidi gani ya kalamu ambayo kila sanduku linaweza kuwa nayo, na ni masanduku mangapi yanahitajika?",
      whyItTransfers:
        "Mwanafunzi anapaswa kuamua kwamba ukubwa wa sanduku ni kigawo cha pamoja cha 48 na 60, achague kikubwa zaidi, kisha agawanye kiasi zote mbili kupata idadi ya masanduku. Uamuzi huja kwanza; hesabu ni sehemu rahisi.",
      answer:
        "Kalamu 12 kwa sanduku. 48 ÷ 12 = masanduku 4 ya kalamu nyekundu na 60 ÷ 12 = masanduku 5 ya kalamu za buluu, kwa hiyo masanduku 9 kwa jumla. HCF ni 12; 6 ni kigawo cha pamoja lakini si kikubwa zaidi, kwa hiyo kingehitaji masanduku mengi zaidi kuliko lazima.",
      marking: [
        "Hutambua ukubwa wa sanduku kama kigawo cha pamoja na huchagua HCF.",
        "Hutoa kalamu 12 kwa sanduku.",
        "Hugawanya kiasi zote mbili kwa 12 na hutoa masanduku 9 kwa jumla.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Mabasi mawili yanaondoka kituoni kila dakika 15 na kila dakika 20. Yanaondoka pamoja saa 08:00. Yataondoka pamoja tena lini, na kwa nini jibu si dakika 35 baadaye?",
      whyItTransfers:
        "Hali ni swali la kizidishio cha pamoja, lakini hatua ya makosa inayovutia ni kujumlisha vipindi. Mwanafunzi anapaswa kueleza kwa nini kujumlisha hakuweki ratiba mbili huru zinazorudia.",
      answer:
        "Saa 09:00, kwa sababu LCM(15, 20) = dakika 60. Basi la kwanza linaondoka saa 08:15, 08:30, 08:45 na 09:00; la pili saa 08:20, 08:40 na 09:00. Kuondoka pamoja kwa mara ya kwanza baada ya 08:00 ni 09:00. Kujumlisha 15 + 20 = 35 hakuelezei kuondoka kabisa: saa 08:35 hakuna basi linaloondoka, na mabasi yamefanya safari mbili na moja mtawalia. 35 ni jumla ya kipindi kimoja kutoka kila ratiba, si muda unaoonekana katika ratiba zote mbili.",
      marking: [
        "Hutoa 09:00 au dakika 60 baada ya 08:00.",
        "Hutumia LCM badala ya jumla.",
        "Hueleza kwamba 35 si kuondoka kwa pamoja: saa 08:35 hakuna basi linaloondoka, na ratiba mbili hazijakutana.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Orodhesha jozi za vigawo vya 28.",
      answer: "1 × 28, 2 × 14 na 4 × 7.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Andika 45 kama zao la namba zake za kwanza kwa namna ya vipeo.",
      answer: "45 = 3 × 3 × 5 = 3² × 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Tafuta HCF na LCM ya 16 na 24. Angalia jibu lako kwa HCF × LCM = 16 × 24.",
      answer:
        "16 = 2⁴ na 24 = 2³ × 3, kwa hiyo HCF = 2³ = 8 na LCM = 2⁴ × 3 = 48. Angalia: 8 × 48 = 384 = 16 × 24.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt:
        "Duka lina vitabu 30 vya kumbukumbu na folda 42. Vinapangwa katika masanduku yanayofanana bila kitu kilichobaki na aina moja ya kitu katika kila sanduku. Ni idadi kubwa zaidi gani ya vitu kwa sanduku?",
      answer:
        "6, kwa sababu HCF(30, 42) = 6. 30 ÷ 6 = masanduku 5 na 42 ÷ 6 = masanduku 7, kwa hiyo masanduku 12 kwa jumla.",
      when: "month-later",
    },
  ],

  summary: [
    "Kigawo huigawanya namba kikamilifu. Kizidishio ni namba hiyo mara namba kamili.",
    "Namba ya kwanza ina vigawo viwili tofauti, 1 na yenyewe. 1 si namba ya kwanza.",
    "Uandikaji wa namba za kwanza huvunja namba hadi kila kigawo kiwe namba ya kwanza. Nukuu ya vipeo huhesabu namba za kwanza zinazorudiwa.",
    "HCF hutumia namba za kwanza zinazoshirikiwa katika vipeo vya chini. LCM hutumia kila namba ya kwanza katika kipeo chake cha juu.",
    "Muktadha huamua. Makundi yanayofanana hutumia HCF. Matukio yanayorudia na kukutana tena hutumia LCM.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Miti ya vigawo huandikwa kama mfululizo wa mistari ya kuzidisha, kwa hiyo muundo husomwa kwa mpangilio badala ya kukisiwa kutoka kwenye mchoro. Viweko huandikwa kwa kipeo na kwa maneno pia.",
    },
    {
      need: "dyslexia",
      alternative:
        "Njia za HCF na LCM zinatenganishwa katika vizuizi viwili vyenye lebo, na namba za kwanza zinazoshirikiwa huorodheshwa kabla ya kuzidisha kokote, kwa hiyo taratibu mbili hazichanganywi katika aya moja.",
    },
    {
      need: "motor",
      alternative:
        "Majibu ya kigawo na kizidishio yanaweza kuandikwa kama tarakimu au kama zao lenye nafasi; namna zinazokubalika zinajumuisha × na * ili kibodi isiamue alama.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Iliandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note:
        "Maelezo yote, mifano, mazoezi na vitu vya tathmini katika somo hili ni ya awali ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Wigo umetajwa kwa kuzingatia maudhui rasmi ya GCSE mathematics kwa namba.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-26",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [
    {
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
