import type { AuthoredLesson } from "../../../lesson-contract";

// Rasimu ya Kiswahili — Batch 42. Bado haijakaguliwa na mwalimu asilia wa
// Kiswahili. Kwa Kiingereza angalia lib/lessons/authored/negatives.ts.
export const SWAHILI_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "negatives",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "Hisabati ya GCSE, namba: namba hasi, kupanga na operesheni nne",
    level: "Hatua muhimu 3 hadi GCSE",
    note: "Lengo limeandikwa kutoka maudhui ya somo yaliyochapishwa; hakuna maandishi ya muhtasari yaliyonakiliwa.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Weka namba hasi kwenye mstari wa namba. Panga mkusanyiko mchanganyiko. Sema kwa nini tarakimu kubwa chini ya sifuri hufanya namba kuwa ndogo zaidi.",
      evidence:
        "Mwanafunzi anapanga hasi tisa, hasi nne, sifuri na mbili kwa usahihi na anasema kwamba hasi tisa iko mbali zaidi kushoto, kwa hiyo ni ndogo zaidi ingawa tisa ni tarakimu kubwa zaidi.",
    },
    {
      statement:
        "Toa namba hasi. Isome kama kufuta mwendo wa kushoto. Onyesha mwelekeo kwenye mstari wa namba.",
      evidence:
        "Mwanafunzi anafanya 5 toa hasi tatu kuwa 8 na anaeleza kwamba kuondoa deni la tatu kunamwacha akiwa bora kwa tatu, badala ya kutoa ukubwa kupata 2.",
    },
    {
      statement:
        "Amua ishara ya zao au jibu la mgawanyo kabla ya kukokotoa. Hakiki mgawanyo kwa kuzidisha kwake.",
      evidence:
        "Mwanafunzi anasema hasi mbili mara hasi tatu lazima iwe chanya kwa sababu mwelekeo hubadilika mara mbili, anatoa 6, na anahakiki kwa 6 gawanywa kwa hasi tatu ni sawa na hasi mbili.",
    },
    {
      statement:
        "Tumia operesheni nne zile zile kwa sehemu hasi. Zipange kwa nafasi. Tafuta asili ya pamoja kabla ya kujumlisha au kutoa.",
      evidence:
        "Mwanafunzi anafanya hasi mbili juu ya tatu jumlisha moja juu ya nne kuwa hasi tano juu ya kumi na mbili, na hasi tatu juu ya nne gawanywa kwa mbili juu ya tano kuwa hasi kumi na tano juu ya nane, akiamua ishara kabla ya kukokotoa.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "fractions", "fraction-ops"],
    check: [
      {
        id: "n1",
        question: "Katika 156, 5 ina thamani gani?",
        answer: "Hamsini, kwa sababu iko katika safu ya makumi.",
        targets: ["place-value"],
      },
      {
        id: "n2",
        question: "Namba ipi iko mbali zaidi na sifuri: 7 au 2?",
        answer: "Saba, kwa hatua tano.",
        targets: ["place-value"],
      },
      {
        id: "n3",
        question: "Ni ipi iliyo kubwa zaidi, tatu juu ya nne au mbili juu ya tatu?",
        answer:
          "Tatu juu ya nne: katika kumi na mbili ni tisa juu ya kumi na mbili na nane juu ya kumi na mbili. Malengo mawili ya mwisho yanalinganisha na kukokotoa kwa sehemu hasi, kwa hiyo kulinganisha huku kwa chanya lazima kuwe na uhakika. Kama hakuna, soma somo la sehemu kabla ya kuendelea.",
        targets: ["fractions"],
      },
      {
        id: "n4",
        question: "Fanya mbili juu ya tatu jumlisha moja juu ya nne.",
        answer:
          "Kumi na moja juu ya kumi na mbili: nane juu ya kumi na mbili jumlisha tatu juu ya kumi na mbili. Malengo ya sehemu yanatumia mbinu ile ile ya asili ya pamoja wakiwa na ishara. Kama hili hakuna uhakika, tumia somo la operesheni za sehemu kulijenga tena kabla ya sehemu ya mwisho.",
        targets: ["fraction-ops"],
      },
    ],
  },

  introduction: {
    hook:
      "Maegesho ya chini ya ardhi yanaonyesha ghorofa hasi moja, hasi mbili na hasi tatu. Hasi mbili haimaanishi unachukua magari mawili. Ni ghorofa, ngazi mbili chini ya barabara. Namba hasi ni nafasi. Ukiona hilo, kila swali kuhusu namba hasi linahusu nafasi na mwendo.",
    why:
      "Joto chini ya sifuri na deni hutumia picha moja. Kina chini ya bahari pia. Nukta chini ya mhimili wa x pia. Ishara inasema thamani iko upande upi wa sifuri. Tarakimu zinasema inafikia umbali gani kutoka sifuri. Kila sheria katika somo hili inatoka kwenye picha hiyo. Mwanafunzi anayesahau sheria anaweza kuijenga tena. Panga vikao viwili. Fanya mstari wa namba wa namba kamili, kupanga, kutoa na sheria za ishara kwanza. Fanya sehemu ya sehemu hasi pili. Sehemu hiyo inahitaji asili ya pamoja na kuzidisha sehemu. Maswali ya tatu na ya nne ya kwanza yanahakiki msingi huo kwanza.",
  },

  explanation: [
    {
      heading: "Chini ya sifuri bado ni nafasi",
      paragraphs: [
        "Namba hasi ni nafasi kwenye mstari wa namba. Si alama ya kutoa iliyobandikwa kwenye kiasi. Joto chini ya sifuri, ghorofa chini ya ardhi, kina chini ya maji na madeni yote yanaenda upande mmoja. Upande huo ni chini, au kushoto, au chini ya mstari ambapo sifuri iko. Mbili ni hatua mbili kulia ya sifuri. Hasi mbili ni hatua mbili kushoto. Zote ziko hatua mbili kutoka sifuri, upande unaopingana.",
        "Umbali kutoka sifuri na nafasi ni vitu viwili tofauti. Ndiyo sababu kupanga namba hasi huwashangaza watu. Saba ni kubwa kuliko mbili. Lakini hasi saba iko mbali zaidi kushoto kuliko hasi mbili. Kwa hiyo hasi saba ni namba ndogo zaidi. Tarakimu zinasema thamani iko umbali gani kutoka sifuri. Ishara inasema upande upi. Kusoma kutoka kushoto kwenda kulia kunatoa ndogo hadi kubwa. Kwa hiyo hasi saba inakuja kabla ya hasi mbili.",
      ],
    },
    {
      heading: "Kujumlisha husogea kulia, kutoa husogea kushoto",
      paragraphs: [
        "Kujumlisha hukusogeza kwenye mstari. Kutoa hukusogeza upande mwingine. Ishara ya namba inasema mwendo unaenda upande upi. Kujumlisha nne husogea hatua nne kulia. Kujumlisha hasi nne husogea hatua nne kushoto. Kutoa tatu husogea hatua tatu kushoto. Kutoa hasi tatu hufuta mwendo wa kushoto. Kwa hiyo hukusogeza hatua tatu kulia. Operesheni inataja mwendo. Ishara inataja mwelekeo.",
        "Kwa hiyo tano toa hasi tatu ni nane, si mbili. Deni la tatu limefutwa. Huna tena deni la tatu, kwa hiyo uko bora kwa tatu. Nafasi yako inapanda kutoka tano hadi nane. Isome kama safari. Anza tano. Ondoa mwendo wa hatua tatu kushoto. Unatua nane. Hakiki jibu kwenye mstari. Hiyo inashika kosa la kawaida la kutoa ukubwa. Ishara ndizo zinazoamua jibu, si ukubwa.",
      ],
    },
    {
      heading: "Hasi mbili hutoa chanya",
      paragraphs: [
        "Kuzidisha kwa namba hasi hubadilisha mwelekeo. Hasi mbili hubadilisha mwelekeo mara mbili. Hiyo inakurudisha mahali ulipoanzia. Sita mara hasi moja ni hasi sita. Tumia hasi moja tena na unapata sita. Ndiyo sababu hasi mbili hutoa chanya. Kila kigawo hasi hupeleka ishara upande mwingine. Kubadilika mara mbili kunafuta. Mgawanyo unafuata sheria ile ile. Swali la mgawanyo huuliza namba ipi mara kigawanyo inatoa jibu.",
        "Mchoro wa mfululizo unaonyesha sheria bila kuiweka kama kanuni. Shikilia kigawo cha pili kwenye hasi tatu. Tatu mara hasi tatu ni hasi tisa. Mbili mara hasi tatu ni hasi sita. Moja mara hasi tatu ni hasi tatu. Sifuri mara hasi tatu ni sifuri. Kila mara kigawo cha kwanza kinapungua kwa moja, zao huongezeka kwa tatu. Endelea na mfululizo. Hasi moja mara hasi tatu ni tatu. Hasi mbili mara hasi tatu ni sita. Hatua zile zile hufanya kazi kwa kigawo chochote hasi kisichobadilika. Kwa hiyo sheria ya ishara si kesi maalum.",
      ],
    },
    {
      heading: "Sehemu inaweza kuwa chini ya sifuri pia",
      paragraphs: [
        "Sehemu ni namba, kwa hiyo ina mahali kwenye mstari ule ule. Hasi mbili juu ya tatu ni mbili juu ya tatu ya hatua kushoto ya sifuri. Hasi tatu juu ya nne ni tatu juu ya nne ya hatua kushoto. Kuzipanga, tumia asili ya pamoja. Hasi mbili juu ya tatu ni hasi nane juu ya kumi na mbili. Hasi tatu juu ya nne ni hasi tisa juu ya kumi na mbili. Hasi tisa juu ya kumi na mbili iko mbali zaidi kushoto. Kwa hiyo hasi tatu juu ya nne ni namba ndogo zaidi. Ishara haibadilishi jinsi sehemu zinalinganishwa. Inabadilisha upande wa sifuri zilipo.",
        "Operesheni nne zinatumia sheria zile zile za ishara, pamoja na hesabu ya sehemu unayoijua tayari. Jumlisha au toa tu baada ya asili kufanana. Hasi mbili juu ya tatu jumlisha moja juu ya nne ni hasi nane juu ya kumi na mbili jumlisha tatu juu ya kumi na mbili. Hiyo ni hasi tano juu ya kumi na mbili. Sehemu hasi ni kubwa kwa ukubwa, kwa hiyo jibu linabaki hasi. Kwa kuzidisha na kugawanya, amua ishara kwanza. Kisha fanya kazi na ukubwa. Hasi mbili juu ya tatu mara hasi moja juu ya mbili ni chanya moja juu ya tatu. Hasi tatu juu ya nne gawanywa kwa mbili juu ya tano ni hasi tatu juu ya nne mara tano juu ya mbili. Hiyo ni hasi kumi na tano juu ya nane. Sehemu hasi si aina mpya ya namba. Ni hesabu ile ile yenye mwelekeo.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.number-line",
      body:
        "Kutoa hasi tatu kutoka tano ni kama kuondoa mwendo wa hatua tatu kwenda kushoto. Inasema kwamba kuondoa mwendo huo wa kushoto ni sawa na kuongeza hatua tatu kwenda kulia, kwa hiyo 5 − (−3) = 8.",
      notation: "5 − (−3) = 8",
      caption:
        "Mshale unageuka. Haufupiki. Ondoa mwendo wa kushoto na nafasi inaenda kulia. Ndiyo sababu jibu linakua.",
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
          "Mshale unaonyesha matokeo ya 5 − (−3). Nafasi tatu kulia ya 5 zinatua 8. Kutoa hasi kunatoa jibu lile lile kama kujumlisha ukubwa wake. Alama za mstari zinaonyesha mwelekeo huo. Kwa hiyo sheria ni mwendo kwenye mstari. Si ishara ya kukariri.",
      },
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body:
        "Alama < inamaanisha 'ni ndogo kuliko' na hivyo vipengele vinaonyeshwa kwa mpangilio kutoka ndogo hadi kubwa. Inaonyesha kwamba −9 ni ndogo kuliko −4, ambayo ni ndogo kuliko 0, na 0 ni ndogo kuliko 2.",
      notation: "−9 < −4 < 0 < 2",
      caption:
        "Kutoka kushoto kwenda kulia ni ndogo hadi kubwa. Hasi tisa iko mbali zaidi kushoto, kwa hiyo ni ndogo zaidi. Lakini tisa ni tarakimu kubwa zaidi kwenye mstari.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Kuzidisha namba mbili hasi huzalisha jibu chanya. Inasema kwamba (−2) × (−3) = 6, kwa sababu ishara mbili hasi hufutana.",
      notation: "(−2) × (−3) = 6",
      caption:
        "Kubadilika mara mbili kunarejesha ishara chanya. Ukubwa ni sita. Unatoka kwa kuzidisha ukubwa wote viwili. Ishara hazibadilishi ukubwa.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body: "Sehemu zenye asili tofauti hubadilishwa kuwa sehemu zenye asili moja kabla ya kulinganisha. Inaonyesha kwamba −3/4 = −9/12 na −2/3 = −8/12, kwa hiyo −3/4 ni ndogo kuliko −2/3.",
      notation: "−2/3 = −8/12   −3/4 = −9/12   kwa hiyo −3/4 < −2/3",
      caption:
        "Thamani zote ziko kushoto ya sifuri. Hasi tisa juu ya kumi na mbili iko mbali zaidi kushoto kuliko hasi nane juu ya kumi na mbili. Kwa hiyo ni namba ndogo zaidi.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body: "Kugawanya kwa sehemu ni kuzidisha kwa sehemu ile iliyopinduliwa, na ishara hasi hubaki. Inasema kwamba −3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8.",
      notation: "−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
      caption:
        "Thamani moja hasi hufanya jibu la mgawanyo kuwa hasi. Kugawanya kwa mbili juu ya tano ni sawa na kuzidisha kwa tano juu ya mbili. Kwa hiyo ukubwa ni kumi na tano juu ya nane.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Fanya 5 − (−3).",
      steps: [
        {
          move: "Anza 5. Unafuta mwendo wa hatua tatu kushoto.",
          why:
            "Kutoa hasi hufuta mwendo wa kushoto. Safari inageuka. Haiendelei mbele.",
        },
        {
          move: "Kufuta hatua tatu kushoto ni hatua tatu kulia. Sogea kutoka 5 hadi 8.",
          why:
            "Ukubwa wa mwendo haubadiliki. Mwelekeo wake tu unabadilika. Ndiyo inafanya ishara mbili.",
        },
        {
          move: "Andika jibu kama 8. Kisha lihakiki kwa kujumlisha: 8 + (−3) = 5.",
          why:
            "Kujumlisha hasi tena hurudisha thamani ya kuanzia. Hiyo inaonyesha ulibadilisha mwelekeo.",
        },
      ],
      answer: "8",
    },
    {
      id: "w2",
      prompt: "Fanya (−2) × (−3) kwa kuendelea na mfululizo, na uhakiki ishara.",
      steps: [
        {
          move:
            "Shikilia kigawo cha pili kwenye hasi tatu. Punguza kigawo cha kwanza hatua moja kwa wakati. 3 × (−3) = −9. 2 × (−3) = −6. 1 × (−3) = −3. 0 × (−3) = 0.",
          why:
            "Kila mstari ni nakala moja chini ya kiasi kile kile hasi. Hesabu inalazimisha mfululizo. Kuweka kigawo cha pili kisichobadilika hufanya mstari wa mwisho kuwa zao unalotaka.",
        },
        {
          move: "Zao huongezeka kwa 3 kila mara kigawo cha kwanza kinapopungua kwa 1.",
          why:
            "Ukubwa wa hatua ni ukubwa wa kigawo cha pili. Nakala moja chini huondoa kiasi hicho kutoka jumla hasi.",
        },
        {
          move:
            "Endelea mistari miwili zaidi. (−1) × (−3) = 3. Kisha (−2) × (−3) = 6. Hakiki kwa 6 ÷ (−3) = −2.",
          why:
            "Zao sasa linafuata sheria ile ile kwa mistari miwili mfululizo. Hukubadilisha kigawo cha pili. Mgawanyo hurudisha kigawo cha kwanza na unathibitisha ishara. Chanya gawanywa kwa hasi ni hasi.",
        },
      ],
      answer: "6",
    },
    {
      id: "w3",
      prompt: "Fanya −2/3 + 1/4.",
      steps: [
        {
          move: "Andika sehemu zote mbili juu ya asili ya pamoja 12. −2/3 = −8/12 na 1/4 = 3/12.",
          why:
            "Kumi na mbili ni kipande cha pamoja. Sasa unaweza kujumlisha kiasi cha juu. Kila sehemu inaweka thamani yake. Ulizidisha juu na chini kwa namba ile ile.",
        },
        {
          move: "Jumlisha kiasi cha juu chenye ishara. −8 + 3 = −5. Kwa hiyo jumla ni −5/12.",
          why:
            "Sehemu hasi ni kubwa kwa ukubwa, kwa hiyo jibu linabaki hasi. Kujumlisha tatu juu ya kumi na mbili kwenye hasi nane juu ya kumi na mbili husogea kulia. Hakufikii sifuri.",
        },
        {
          move: "Hakiki kwenye mstari. −2/3 ni karibu −0.67. Jumlisha 0.25 na unasogea kulia hadi karibu −0.42. Hiyo ni −5/12.",
          why:
            "Jibu lazima liwe kati ya −2/3 na 0. Ulijumlisha robo chanya tu. Hasi tano juu ya kumi na mbili ni karibu −0.42, inayolingana.",
        },
      ],
      answer: "−5/12",
    },
    {
      id: "w4",
      prompt: "Fanya −3/4 ÷ 2/5.",
      steps: [
        {
          move: "Amua ishara kwanza. Kuna thamani moja hasi, kwa hiyo jibu la mgawanyo ni hasi.",
          why:
            "Mgawanyo unafuata sheria ya ishara ile ile kama kuzidisha. Kigawo kimoja hasi hubadilisha ishara mara moja.",
        },
        {
          move:
            "Badilisha kugawanya kwa 2/5 kuwa kuzidisha kwa sehemu iliyopinduliwa (reciprocal). Sehemu iliyopinduliwa ni 5/2. Kwa hiyo fanya 3/4 × 5/2.",
          why:
            "Kugawanya kwa sehemu huuliza ni ngapi zake zinaingia. Kuzidisha kwa sehemu iliyopinduliwa kunatoa hesabu ile ile. Tatu juu ya nne gawanywa kwa mbili juu ya tano ni tatu juu ya nne mara tano juu ya mbili.",
        },
        {
          move: "Zidisha ukubwa. 3 × 5 = 15 na 4 × 2 = 8. Kwa hiyo ukubwa ni 15/8. Weka ishara na unapata −15/8, au −1 7/8.",
          why:
            "Jibu ni kubwa kwa ukubwa kuliko tatu juu ya nne. Kugawanya kwa namba chini ya moja huongeza hesabu. Hakiki: −15/8 × 2/5 = −30/40 = −3/4.",
        },
      ],
      answer: "−15/8 (au −1 7/8)",
    },
    {
      id: "w5",
      prompt: "Ni ipi iliyo ndogo zaidi, −3/4 au −2/3?",
      steps: [
        {
          move: "Andika sehemu zote mbili na asili 12. −3/4 = −9/12 na −2/3 = −8/12.",
          why:
            "Asili ya pamoja hufanya kila kipande kuwa ukubwa sawa. Kiasi cha juu basi ni hesabu za kipande kimoja. Unaweza kuzilinganisha moja kwa moja.",
        },
        {
          move: "Linganisha nafasi. −9/12 iko moja juu ya kumi na mbili mbali zaidi kushoto kuliko −8/12.",
          why:
            "Kwenye mstari wa namba, mbali zaidi kushoto inamaanisha ndogo zaidi. Ishara hasi hazibadilishi hilo. Zinaweka thamani zote kushoto ya sifuri.",
        },
        {
          move: "Kwa hiyo −3/4 ni ndogo zaidi. Hakiki kwa desimali: −0.75 ni chini ya −0.666... .",
          why:
            "Ukaguzi wa desimali unakubaliana na kulinganisha sehemu. Hitimisho halitegemei maandishi moja.",
        },
      ],
      answer: "−3/4",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Hasi saba ni kubwa kuliko hasi mbili, kwa sababu saba ni kubwa kuliko mbili.",
      whyItFails:
        "Mpangilio kwenye mstari wa namba unahusu nafasi, si umbali. Hasi saba iko mbali zaidi kushoto kuliko hasi mbili. Mbali zaidi kushoto ni ndogo zaidi. Kwa hiyo kulinganisha tarakimu kunatoa jibu kinyume. Joto la hasi saba ni baridi zaidi kuliko hasi mbili. Unaweza kulihakiki.",
      correction:
        "Linganisha nafasi, si tarakimu. Weka namba zote mbili kwenye mstari na usome kutoka kushoto kwenda kulia. Ishara zikiwa tofauti, hasi ni ndogo zaidi kila mara. Zote zikiwa hasi, tarakimu kubwa hufanya namba kuwa ndogo zaidi.",
      contrast: {
        wrong: "−7 > −2, kwa sababu 7 ni kubwa kuliko 2",
        right: "−7 < −2, kwa sababu −7 iko mbali zaidi kushoto na ni baridi zaidi kwa digrii saba",
      },
    },
    {
      id: "m2",
      belief: "5 − (−3) = 2, kwa sababu kutoa hufanya namba kuwa ndogo kila mara.",
      whyItFails:
        "Kutoa hufanya namba kuwa ndogo tu unapotoa kiasi chanya. Kutoa hasi huondoa deni. Kwa hiyo jumla inapanda kwa ukubwa wa deni hilo. Futa tatu za deni na mkopaji anakuwa bora kwa tatu. Nafasi inasogea juu hadi 8, si chini hadi 2.",
      correction:
        "Andika tena kila kutoa hasi kama kujumlisha. 5 − (−3) inakuwa 5 + 3. Ndipo mwelekeo uko wazi. Mstari wa namba unakubaliana na jibu.",
      contrast: {
        wrong: "5 − (−3) = 2, kwa sababu kutoa hufanya kuwa ndogo",
        right: "5 − (−3) = 8, kwa sababu kuondoa deni la 3 kunabakiza 3 zaidi ya awali",
      },
    },
    {
      id: "m3",
      belief: "−2/3 + 1/4 = −1/7, kwa sababu unajumlisha juu na chini.",
      whyItFails:
        "Asili hutaja ukubwa wa vipande. Tatu na nne ni ukubwa tofauti. Kuzijumlisha kana kwamba ni hesabu za kipande kimoja ni kosa. Chini unayopata si kitengo cha pamoja. Jibu hilo halielezi kiasi halisi. Andika zote mbili juu ya 12 kwanza. −8/12 + 3/12 = −5/12.",
      correction:
        "Tafuta asili ya pamoja kwanza. Kisha jumlisha kiasi cha juu tu. Ishara husafiri na kila kiasi cha juu. Kwa hiyo sehemu hasi inaongeza −8 za kumi na mbili, si +8 za kumi na mbili.",
      contrast: {
        wrong: "−2/3 + 1/4 = −1/7",
        right: "−2/3 + 1/4 = −5/12",
      },
    },
    {
      id: "m4",
      belief: "−3/4 ÷ 2/5 = −3/4 × 2/5, kwa sababu kugawanya kwa sehemu kunamaanisha kuzidisha tu.",
      whyItFails:
        "Kugawanya kwa mbili juu ya tano huuliza ni mbili juu ya tano ngapi zinaingia katika hasi tatu juu ya nne. Jibu hilo ni kubwa kuliko kuzidisha kwa mbili juu ya tano. Sehemu iliyopinduliwa ni tano juu ya mbili, si mbili juu ya tano. Kuzidisha kwa sehemu ile ile hufanya jibu kuwa dogo. Pia hubadilisha operesheni.",
      correction:
        "Shikilia sehemu ya kwanza. Badilisha kugawanya kuwa kuzidisha. Pindua sehemu ya pili. −3/4 × 5/2 = −15/8. Amua ishara kwanza, kisha zidisha ukubwa.",
      contrast: {
        wrong: "−3/4 ÷ 2/5 = −6/20",
        right: "−3/4 ÷ 2/5 = −15/8",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Panga hizi kwa mpangilio, ndogo kwanza: −4, 2, −9, 0.",
      hint: "Tafuta kila thamani iko wapi kuhusiana na sifuri kabla ya kulinganisha yoyote.",
      answer: "−9, −4, 0, 2",
      feedback: {
        correct: "Kupanga kwa nafasi kwenye mstari badala ya ukubwa wa tarakimu kunatoa jibu hili mara moja.",
        incorrect:
          "Hasi tisa iko mbali zaidi kushoto, kwa hiyo inakuja kwanza; tarakimu zinaonyesha tu umbali wa kila thamani kutoka sifuri.",
      },
    },
    {
      id: "p2",
      prompt: "Fanya 3 − (−6).",
      hint: "Kutoa hasi hufuta mwendo wa kushoto, kwa hiyo nafasi inasafiri kulia.",
      answer: "9, kwa sababu kufuta mwendo wa kushoto wa 6 kutoka 3 kunatua 9",
      feedback: {
        correct: "Ishara mbili zilibadilisha mwelekeo na jibu likakua, na hilo ni ukaguzi kwamba limefanya kazi.",
        incorrect:
          "Tatu ikiwa na mwendo wa hatua sita kushoto ulioondolewa inasafiri hatua sita kulia badala yake, ikifika tisa.",
      },
    },
    {
      id: "p3",
      prompt: "Fanya (−4) × 5, na amua ishara kabla ya kuzidisha.",
      hint: "Kigawo kimoja hasi hubadilisha ishara mara moja; ukubwa ni 4 mara 5.",
      answer: "−20, kwa sababu kigawo kimoja hasi hufanya zao kuwa hasi",
      feedback: {
        correct: "Ishara iliamuliwa kutoka idadi ya vigawo hasi, si kutoka tarakimu.",
        incorrect:
          "Nne mara tano ni ishirini, na kigawo kimoja hasi hufanya zao hilo kuwa hasi, kwa hiyo jibu ni hasi ishirini.",
      },
    },
    {
      id: "p4",
      prompt: "Panga hizi kwa mpangilio, ndogo kwanza: −3/4, −1/2, −7/8.",
      hint: "Andika zote tatu na asili 8 kabla ya kuzilinganisha.",
      answer: "−7/8, −3/4, −1/2, kwa sababu katika nane ni −7/8, −6/8 na −4/8",
      feedback: {
        correct: "Asili ya pamoja ilibadilisha kulinganisha sehemu kuwa kulinganisha nafasi.",
        incorrect:
          "Katika nane thamani ni −7/8, −6/8 na −4/8. Iliyo hasi zaidi iko mbali zaidi kushoto, kwa hiyo inakuja kwanza.",
      },
    },
    {
      id: "p5",
      prompt: "Fanya −1/2 + 3/4.",
      hint: "Andika sehemu zote mbili juu ya 4, kisha jumlisha kiasi cha juu chenye ishara.",
      answer: "1/4, kwa sababu −2/4 + 3/4 = 1/4",
      feedback: {
        correct: "Asili ya pamoja iliruhusu kiasi cha juu chenye ishara kuunganishwa moja kwa moja.",
        incorrect:
          "Hasi moja juu ya mbili ni hasi mbili juu ya nne. Kujumlisha tatu juu ya nne kunatoa moja juu ya nne, ambayo bado ni chanya lakini ni ndogo kuliko tatu juu ya nne.",
      },
    },
    {
      id: "p6",
      prompt: "Fanya (−2/3) × (−3/5).",
      hint: "Amua ishara kutoka idadi ya vigawo hasi kabla ya kuzidisha ukubwa.",
      answer: "2/5, kwa sababu vigawo viwili hasi vinatoa zao chanya na 6/15 hurahisika kuwa 2/5",
      feedback: {
        correct: "Uliamua ishara kwanza kisha ukahurahisisha ukubwa.",
        incorrect:
          "Vigawo viwili hasi hufanya zao kuwa chanya. Zidisha ukubwa kupata 6/15, kisha ugawanye juu na chini kwa 3 kupata 2/5.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Fanya −6 + 9.",
      modelAnswer: "3",
      marking: [
        "Anasogea nafasi tisa kulia kutoka hasi sita badala ya kujumlisha ukubwa bila kujali ishara.",
        "Anatoa jibu kama 3.",
      ],
      check: { accepted: ["3", "+3"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Mwanafunzi anaandika (−2) × (−3) = −6 na kusema kwamba hasi mbili hutoa hasi kila mara. Eleza kosa na utoe zao sahihi.",
      modelAnswer:
        "Kila kigawo hasi hubadilisha mwelekeo, kwa hiyo vigawo viwili hasi hubadilisha mwelekeo mara mbili na zao ni chanya. Ukubwa ni mbili mara tatu, yaani sita, kwa hiyo zao ni 6 na si hasi sita. Kuhakiki kwa mgawanyo kunathibitisha: sita gawanywa kwa hasi tatu ni hasi mbili, inayorudisha kigawo kilichozidishwa. Mwanafunzi ametumia sheria ya kigawo kimoja hasi kwenye zao lenye viwili.",
      marking: [
        "Anasema kwamba kila kigawo hasi hubadilisha ishara, kwa hiyo kubadilika mara mbili kunafuta.",
        "Anatoa zao kama 6 na ukubwa mbili mara tatu.",
        "Anahakiki jibu kwa mgawanyo, na anataja sheria ambayo mwanafunzi aliitumia kupita kiasi.",
      ],
    },
    {
      id: "a3",
      kind: "structured",
      prompt: "Fanya −2/3 + 1/4. Onyesha asili ya pamoja.",
      modelAnswer:
        "−2/3 = −8/12 na 1/4 = 3/12, kwa hiyo −2/3 + 1/4 = −8/12 + 3/12 = −5/12.",
      marking: [
        "Sehemu (a): anaandika −2/3 kama −8/12 (alama 1).",
        "Sehemu (b): anajumlisha kiasi cha juu chenye ishara kupata −5 (alama 1).",
        "Sehemu (b): anaandika jibu kama −5/12 (alama 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Kiasi cha juu ni nini wakati −2/3 imeandikwa na asili 12?",
            marks: 1,
            answer: -8,
            explanation:
              "Kuzidisha kiasi cha juu na asili ya −2/3 kwa 4 kunatoa −8/12. Kiasi cha juu ni −8; ishara hasi ni ya sehemu nzima.",
          },
          {
            id: "b",
            prompt: "Kwa hiyo fanya −2/3 + 1/4. Toa jibu lako kama sehemu.",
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
              "−8/12 + 3/12 = −5/12. Sehemu hasi ni kubwa kwa ukubwa, kwa hiyo jibu bado ni hasi.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "structured",
      prompt: "Fanya −3/4 ÷ 2/5. Toa jibu lako kama sehemu au namba mchanganyiko.",
      modelAnswer:
        "−3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8 = −1 7/8.",
      marking: [
        "Sehemu (a): anatambua sehemu iliyopinduliwa 5/2 (alama 1).",
        "Sehemu (b): anazidisha 3/4 kwa 5/2 kupata 15/8 (alama 1).",
        "Sehemu (b): anaweka ishara hasi, akitoa −15/8 au −1 7/8 (alama 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Sehemu iliyopinduliwa (reciprocal) ya 2/5 ni nini?",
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
              "Sehemu iliyopinduliwa ya sehemu hubadilisha kiasi cha juu na asili: iliyopinduliwa ya 2/5 ni 5/2.",
          },
          {
            id: "b",
            prompt: "Kwa hiyo fanya −3/4 ÷ 2/5.",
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
              "−3/4 × 5/2 = −15/8. Jibu la mgawanyo ni hasi kwa sababu kuna thamani moja hasi, na ukubwa wake ni mkubwa kuliko 3/4 kwa sababu uligawanywa kwa namba chini ya 1.",
          },
        ],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt: "Ni ipi iliyo ndogo zaidi, −3/4 au −2/3? Eleza kwa kutumia asili ya pamoja.",
      modelAnswer:
        "−3/4 = −9/12 na −2/3 = −8/12. Zote ziko kushoto ya sifuri, na −9/12 iko mbali zaidi kushoto kuliko −8/12, kwa hiyo −3/4 ni ndogo zaidi. Kuandika zote juu ya 12 hufanya kulinganisha kuwa kulinganisha hesabu za kipande cha ukubwa sawa: −9 ni chini ya −8. Desimali zinakubaliana: −0.75 ni chini ya −0.666... .",
      marking: [
        "Anaandika sehemu zote mbili na asili 12, au asili nyingine ya pamoja (alama 1).",
        "Anahitimisha kwamba −3/4 ni ndogo zaidi kwa sababu iko mbali zaidi kushoto (alama 1).",
      ],
    },
    {
      id: "a6",
      kind: "short-answer",
      prompt: "Panga −4, 2, −9 na 0 kutoka ndogo hadi kubwa.",
      modelAnswer: "−9, −4, 0, 2",
      marking: [
        "Anaweka namba hasi kushoto ya sifuri na kuzipanga kwa nafasi, kwa hiyo −9 ni ndogo kuliko −4 ingawa 9 ni kubwa kuliko 4.",
        "Anatoa mpangilio kamili −9, −4, 0, 2.",
      ],
      check: { accepted: ["-9, -4, 0, 2", "−9, −4, 0, 2", "-9,-4,0,2", "−9,−4,0,2"] },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt: "Fanya 3 − (−6). Eleza kwa nini jibu ni kubwa kuliko 3. Hakiki kwa kujumlisha.",
      modelAnswer:
        "3 − (−6) = 3 + 6 = 9. Kutoa mwendo wa hatua sita kushoto huondoa mwendo huo wa kushoto, sawa na kusogea hatua sita kulia. Jibu ni kubwa kuliko 3 kwa sababu mahali pa kuanzia panasogea upande chanya. Ukaguzi ni 9 + (−6) = 3, ambao unarudisha namba tuliyoanzia nayo.",
      marking: [
        "Anaandika tena kutoa kama kujumlisha kinyume, 3 + 6 (alama 1).",
        "Anatoa jibu 9 (alama 1).",
        "Anaeleza mabadiliko ya mwelekeo: kuondoa mwendo wa kushoto husogeza jibu kulia (alama 1).",
        "Anahakiki kwa 9 + (−6) = 3 (alama 1).",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Kwenye kilele cha mlima joto ni −7 °C na usawa wa bahari ni 3 °C. Mwanafunzi anasema tofauti ni 4 °C, kwa sababu 7 − 3 = 4. Toa tofauti sahihi na ueleze kutoa huko kunawakilisha nini.",
      whyItTransfers:
        "Mwanafunzi lazima achague tofauti yenye ishara badala ya tofauti ya ukubwa, kisha atafsiri namba kama sehemu ya mstari. Uchaguzi huo ndio dhana, na hesabu tupu kwenye ukurasa haiwezi kuonyesha kama ulifanywa.",
      answer:
        "Tofauti ni 10 °C, kwa sababu 3 − (−7) = 10: kutoka kilele hadi usawa wa bahari joto hupanda kwa digrii kumi, likivuka sifuri njiani. Kutoa 3 kutoka 7 hupima pengo kati ya tarakimu mbili na hupuuza upande wa sifuri ambao kilele kiko.",
      marking: [
        "Anatoa 10 °C.",
        "Anaandika kutoa chenye ishara, 3 − (−7), badala ya 7 − 3.",
        "Anaeleza kwamba sehemu hiyo inavuka sifuri na kwamba mwanafunzi alilinganisha ukubwa badala ya nafasi.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Manowari iko −3/4 km kuhusiana na usawa wa bahari na inashuka km 2/5 nyingine. Nafasi yake mpya ni ipi? Eleza kwa nini jibu ni hasi zaidi kuliko thamani zote mbili za kuanzia.",
      whyItTransfers:
        "Kiasi vyote viwili ni sehemu hasi, na operesheni ni kujumlisha mwendo miwili wa kushoto. Mwanafunzi lazima atafute asili ya pamoja na kuweka mwelekeo, badala ya kutoa ukubwa kwa sababu thamani moja tayari ni hasi.",
      answer:
        "Nafasi mpya ni −23/20 km, au −1 3/20 km: −3/4 − 2/5 = −15/20 − 8/20 = −23/20. Mwendo wote miwili ni wa kushuka, kwa hiyo nafasi inasogea mbali zaidi kushoto na jibu ni hasi zaidi kuliko thamani zote mbili za kuanzia.",
      marking: [
        "Anaandika sehemu zote mbili juu ya 20 (au asili nyingine ya pamoja).",
        "Anajumlisha kiasi cha juu chenye ishara kupata −23/20, au −1 3/20 km.",
        "Anaeleza kwamba mwendo miwili ya kushuka hufanya nafasi kuwa hasi zaidi.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Fanya 4 − (−6).",
      answer: "10, kwa sababu kuondoa mwendo wa hatua sita kushoto kutoka nne kunatua kumi.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Fanya (−3) × (−4), na useme kuna kubadilika kwa ishara ngapi.",
      answer: "12, kwa sababu vigawo viwili hasi hubadilisha ishara mara mbili.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Joto linapanda kutoka −8 °C hadi 3 °C. Fanya kupanda huko na uandike kutoa kunakoonyesha.",
      answer:
        "11 °C. Mabadiliko ni 3 − (−8) = 11: kutoa mwendo hasi kunaufuta, kwa hiyo joto linavuka sifuri na kupanda digrii kumi na moja kwa jumla.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt: "Fanya −1/2 + 3/4.",
      answer: "1/4, kwa sababu −2/4 + 3/4 = 1/4.",
      when: "week-later",
    },
    {
      id: "x5",
      prompt: "Fanya (−2/3) × (−3/5).",
      answer: "2/5, kwa sababu vigawo viwili hasi vinatoa zao chanya na 6/15 hurahisika kuwa 2/5.",
      when: "month-later",
    },
  ],

  summary: [
    "Namba hasi ni nafasi kushoto ya sifuri. Ishara inasema upande upi. Tarakimu zinasema umbali gani.",
    "Kutoka kushoto kwenda kulia kwenye mstari ni ndogo hadi kubwa. Kwa hiyo hasi saba ni ndogo kuliko hasi mbili.",
    "Kutoa hasi hufuta mwendo wa kushoto. Ndiyo sababu 5 − (−3) = 8.",
    "Kila kigawo hasi hubadilisha ishara mara moja. Kwa hiyo hasi mbili hutoa zao chanya.",
    "Sehemu hasi zinafuata sheria zile zile. Zipange kwa nafasi baada ya asili ya pamoja. Amua ishara kabla ya kuzidisha au kugawanya.",
    "Kugawanya kwa sehemu, zidisha kwa sehemu iliyopinduliwa (reciprocal). Ishara huamuliwa tofauti na ukubwa.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Kila safari hutangazwa kama kuanzia, mwelekeo na kuishia, kwa hiyo mwendo wa kushoto husikika kama mwelekeo badala ya alama ya kutoa mbele ya namba. Sehemu hasi hutangazwa kama 'hasi mbili juu ya tatu', ishara ikibaki kwenye sehemu nzima.",
    },
    {
      need: "dyslexia",
      alternative:
        "Ishara na ukubwa wa kila namba huandikwa tofauti katika mifano ya kazi, kwa hiyo alama ya kutoa haisomwi kama kistari kati ya kiasi viwili.",
    },
    {
      need: "motor",
      alternative:
        "Majibu yanaandikwa kama namba zenye ishara, kwa hiyo kupanga na kutoa namba hasi hakuhitaji kukokota alama kwenye mstari.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Imeandikwa kwa ajili ya OpenMind.",
      reproduction: "none",
      note: "Maelezo yote, mifano, mazoezi na tathmini katika somo hili ni ya awali ya OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Wigo umetajwa dhidi ya maudhui ya somo la GCSE mathematics kwa namba yaliyochapishwa.",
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
      language: "sw",
      status: "machine",
      translator: "OpenMind research-based Swahili draft; awaiting native Swahili teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
