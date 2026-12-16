import type { AuthoredLesson } from "../../../lesson-contract";

// Batch 49 — Hausa draft of factors-primes.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "factors-primes",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, number: prime numbers, factors, multiples, common factors, common multiples, HCF, LCM and prime factorisation",
    level: "Key Stage 2 to Key Stage 3",
    note: "An tsara manufar bisa ga abin da aka wallafa a cikin kayan karatu; ba a rubuta wani yanki na ka'ida ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Ka yanke shawara ko lamba maɓallin lamba ce ko kuma ninkin lamba. Ka nemo duk jodar maɓallan lamba na cikakkiyar lamba.",
      evidence:
        "Ɗalibin ya jera 1 × 36, 2 × 18, 3 × 12, 4 × 9 da 6 × 6 domin 36, kuma ya bayyana cewa 36 ninkin lamba ne na 6 yayin da 6 maɓallin lamba ne na 36.",
    },
    {
      statement:
        "Ka rubuta cikakkiyar lamba a matsayin sakamakon ninka lambobin farko. Ka yi amfani da rubutun maɗaukaki don maimaitawa.",
      evidence:
        "Ɗalibin ya warware 36 zuwa 2 × 2 × 3 × 3 kuma ya rubuta sakamakon ninkawa ɗaya a matsayin 2² × 3², yana mai cewa kowane maɓalli da ya rage lambar farko ce.",
    },
    {
      statement:
        "Ka nemo mafi girman maɓallin lamba na kowa (HCF) da mafi ƙaramin ninkin lamba na kowa (LCM) daga lambobin farko.",
      evidence:
        "Ɗalibin ya yi amfani da 24 = 2³ × 3 da 36 = 2² × 3² don samun HCF = 2² × 3 = 12 da LCM = 2³ × 3² = 72, kuma ya bayyana waɗanne maɗaukaki ake zaɓa a kowane hali.",
    },
    {
      statement:
        "Ka bayyana dalilin da ya sa lamba da ta fi 1 tana da warwarewar lambobin farko guda ɗaya kawai. Tsari na iya canzawa, ba wani abu ba.",
      evidence:
        "Ɗalibin ya ce warware lambar haɗe zuwa ƙananan maɓallai dole ya tsaya a lambobin farko, kuma sakamakon ninka lambobin farko biyu daban don lamba ɗaya zai ci karo da gaskiyar cewa ba a iya gina lambar farko daga wasu lambobin farko.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["multiplication", "division"],
    check: [
      {
        id: "f1",
        question: "Me 7 × 8 yake nufi, kuma menene amsar?",
        answer:
          "Rukunoni bakwai na takwas, ko kuma rukunoni takwas na bakwai; dukansu suna ba da 56.",
        targets: ["multiplication"],
      },
      {
        id: "f2",
        question: "Wace tambaya ce 56 ÷ 7 yake amsawa?",
        answer:
          "Rukunoni nawa na 7 za su shiga cikin 56, wanda shi ne 8; yana kuma raba 56 zuwa sassa 7 daidai kowanne da 8.",
        targets: ["division"],
      },
    ],
  },

  introduction: {
    hook:
      "Wani mai yin fale-fale yana da fale-fale murabba'i 36. Yana son murabba'i mai tsayi ba tare da gibi ba. Zai iya yin layi 1 na 36. Zai iya yin layuka 2 na 18. Zai iya kuma yin layuka 3 na 12. Ko layuka 4 na 9. Ko layuka 6 na 6. Fale-falen 36 ɗin nan suna ba da murabba'ai masu tsayi daban-daban. Kowane ɗaya jodar maɓallan lamba ce. Adadin fale-falen ba ya canzawa.",
    why:
      "Maɓallan lamba da ninkin lamba kwatance biyu ne na gaskiyar ninkawa ɗaya. 6 × 6 = 36. Don haka 6 maɓallin lamba ne na 36. Kuma 36 ninkin lamba ne na 6. Da zarar ka ga kwatancen biyu, HCF da LCM ba sababbin ƙa'idoji ba ne. Suna tambayar waɗanne lambobin farko ne lambobin biyu suke rabawa. Da kuma waɗanne lambobin farko ake buƙata don gina duka biyun.",
  },

  explanation: [
    {
      heading: "Maɓalli yana rabawa, ninki kuma ana samun sa ta ninkawa",
      paragraphs: [
        "Maɓallin lamba na cikakkiyar lamba yana raba ta daidai. Babu saura. Maɓallan lamba na 36 su ne 1, 2, 3, 4, 6, 9, 12, 18 da 36. Suna zuwa a jodai. Gaskiyar rabawa da gaskiyar ninkawa suna bayyana alaƙa ɗaya. 4 × 9 = 36, don haka 4 da 9 duka maɓallai ne. Fara da 1 × 36. Sa'an nan 2 × 18. Sa'an nan 3 × 12, 4 × 9 da 6 × 6. Jodar 6 × 6 tana bayyana sau ɗaya kawai. Maɓallan biyu lamba ɗaya ce.",
        "Ninkin lamba na 6 shi ne sau 6 na cikakkiyar lamba. Ninkin lamba su ne 6, 12, 18, 24, 30 da sauransu, har abada. 36 ninkin lamba ne na 6, domin 6 × 6 = 36. Kuma 6 maɓallin lamba ne na 36. Kalmomin biyu ba abu ɗaya ba ne. Lamba maɓallin lamba ce na 36 ne kawai idan tana raba 36 daidai. Ninkin lamba ne na 6 ne kawai idan 6 tana raba ta daidai. Don haka 'shin 9 ninkin lamba ne na 36?' tambaya ce dabam. Amsar waccan ba gaskiya ba ce. 'Shin 9 maɓallin lamba ne na 36?' gaskiya ce.",
        "Kowace cikakkiyar lamba da ta fi 1 tana da aƙalla maɓallai biyu. Su ne 1 da ita kanta. Lambar farko tana da maɓallai biyu kawai ɗin nan. Ba ta da wasu. 2, 3, 5, 7, 11 da 13 lambobin farko ne. 1 ba lambar farko ba ce, domin tana da maɓalli guda ɗaya kawai. 4 ba lambar farko ba ce, domin 2 × 2 = 4 yana ƙara maɓalli na uku. 9 ba lambar farko ba ce, domin 3 × 3 = 9. Lambar da ke da fiye da maɓallai biyu lambar haɗe ce (composite). Lambar 2 ita ce kaɗai lambar farko da ta zama cikakkiya. Duk wata cikakkiyar lamba ta daya ana raba ta da 2.",
      ],
    },
    {
      heading: "Rarrabawar lambobin farko tana warware lamba zuwa lambobin farko",
      paragraphs: [
        "Bishiyar maɓallan lamba tana farawa da lambar. Ka raba ta zuwa kowane jodar maɓallai. Sa'an nan ka sake raba kowane maɓallin haɗe. Ka tsaya lokacin da lambobin farko ne kaɗai suka rage. Domin 36: ka raba zuwa 4 × 9. Ka raba 4 zuwa 2 × 2. Ka raba 9 zuwa 3 × 3. Ganye su ne 2, 2, 3 da 3. Don haka 36 = 2 × 2 × 3 × 3. Wata hanyar farko dabam tana ba da ganye ɗaya. Gwada 6 × 6. 6 = 2 × 3. Kwafin biyu suna ba da 2 × 3 × 2 × 3. Tsari yana canzawa. Lambobin farko ba sa canzawa.",
        "Rubutun maɗaukaki yana ƙidaya maɓallai masu maimaitawa. 2 × 2 × 3 × 3 = 2² × 3². Maɗaukaki ba ado ba ne. Ba wata lamba dabam ba ce. Hanya ce gajera ta rubuta ninkawa mai maimaitawa. Irin wannan tunani ne da 4³, wanda yake nufin 4 × 4 × 4. Rarrabawar lambobin farko tana ƙarewa ne kawai idan kowane maɓalli lambar farko ce. 2 × 2 × 9 bai ƙare ba, domin 9 lambar haɗe ce. 3 × 12 bai ƙare ba, domin 12 lambar haɗe ce.",
        "Kasancewa guda ɗaya ita ce injin ɗakin wannan batu. A ce 36 yana da jerin lambobin farko biyu daban da gaske. Ka raba lambobin farkon da suke rabawa a duka. Za ka sami sakamakon ninkawa biyu daban daidai da lamba ɗaya. Kuma babu lambar farko da ta rage a kowa. Wannan ba zai yiwu ba, domin ba a iya raba lambar farko zuwa wasu lambobin farko. Don haka bishiyar maɓallan lamba na iya farawa ta hanyoyi da yawa. Kullum tana ƙarewa da lambobin farko ɗaya. Shi ya sa kuma za ka iya karanta HCF da LCM daga rarrabawar lambobin farko sau ɗaya. Ba dole ba ka jera kowane maɓalli.",
      ],
    },
    {
      heading: "HCF yana ɗaukar lambobin farko na kowa, LCM yana ɗaukar maɗaukaki mafi girma",
      paragraphs: [
        "Ka rubuta lambobin biyu a matsayin sakamakon ninka lambobin farko. Ka jera lambobin farko a layi. Ka ɗauki 24 da 36. Domin 24: 2 × 2 × 2 × 3 = 2³ × 3. Domin 36: 2 × 2 × 3 × 3 = 2² × 3². Maɓallin lamba na kowa zai iya amfani da lambobin farko da ke cikin jerin biyu kawai. Ba zai iya amfani da kwafi fiye da lambar da ta fi ƙaranci ba. Lambobin farko na kowa su ne biyu 2 da ɗaya 3. Don haka mafi girman maɓallin lamba na kowa (HCF) shi ne 2² × 3 = 12. HCF ita ce lambar mafi girma da take raba 24 da 36 duka daidai.",
        "Ninkin lamba na kowa dole ya ƙunshi isassun lambobin farko don gina kowace lamba. Don gina 24 ana buƙatar uku 2 da ɗaya 3. Don gina 36 ana buƙatar biyu 2 da biyu 3. Ka ɗauki maɗaukaki mafi girma na kowane lambar farko. Wannan yana ba da 2³ × 3² = 8 × 9 = 72. Wannan shi ne mafi ƙaramin ninkin lamba na kowa (LCM). LCM ita ce ƙaramar lambar da 24 da 36 duka suke rabawa. Sakamakon ninkawa 24 × 36 = 864 shi ma ninkin lamba na kowa ne. Amma yana da ƙarin kwafin lambobin farko na kowa. Don haka ba shi ne mafi ƙaranci ba.",
        "Domin lambobi biyu, HCF × LCM = sakamakon ninkawar lambobin. A nan 12 × 72 = 864 = 24 × 36. Wannan daidaito dubawa ne. Ba hanya ce ta haddacewa ba. Yana aiki domin HCF yana riƙe da lambobin farko na kowa. LCM yana riƙe da kowane lambar farko a maɗaukakinsa mafi girma. Tsakaninsu, kowane lambar farko ana ƙidayarta sau nawa kamar yadda ta bayyana. Daidaiton ba ya aiki domin lambobi uku. Shi ya sa hanyar lambobin farko ita ce abin dogaro.",
      ],
    },
    {
      heading: "Yanayin yana gaya tambayar maɓalli ce ko tambayar ninki",
      paragraphs: [
        "Pakka akwatuna iri ɗaya daga adadi biyu tambayar maɓalli ce. Adadin da ke cikin kowane akwati dole ya raba duka adadin biyun. 'Mafi girma da zai yiwu' yana neman HCF. Abubuwa biyu da suke maimaitawa su sake haɗuwa tambayar ninki ce. Jira dole ya zama ninkin kowane tazara. 'Lokaci na gaba da za su haɗu' yana neman LCM. Lissafin na iya zama ɗaya. Shawarar ita ce manufar.",
        "Dubawa kullum ɗaya ce. Amsar HCF dole ta raba lambobin biyu. Kuma ba za ta fi kowane ɗaya girma ba. Amsar LCM dole ta kai aƙalla girman duka biyun. Kuma lambobin biyun dole su raba ta. Wani ɗalibi ya rubuta 864 don LCM na 24 da 36. Wannan ninkin lamba na kowa ne, ba mafi ƙaranci ba. Wani ya rubuta 6 don HCF. Wannan maɓallin lamba na kowa ne, ba mafi girma ba. Kalmomin 'mafi girma' da 'mafi ƙaranci' suna da aiki na gaske. Amsar da ta cika sharadi mai rauni kawai ba ta ƙare ba.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Jodar maɓallan lamba na 36, an rubuta su a matsayin gaskiyar ninkawa. Kowane jodi yana raba 36 ba tare da saura ba.",
      notation:
        "1 × 36 = 36\n2 × 18 = 36\n3 × 12 = 36\n4 × 9 = 36\n6 × 6 = 36",
      caption:
        "Jodai sun tsaya a 6 × 6. Maɓalli na gaba bayan 6 zai maimaita jodi. 6 ita ce tushen murabba'i na 36. Shi ya sa jodar murabba'i ta bayyana sau ɗaya.",
      figure: {
        spec: {
          kind: "number-line",
          min: 0,
          max: 12,
          marks: [
            { value: 3, label: "3" },
            { value: 6, label: "6" },
            { value: 9, label: "9" },
            { value: 12, label: "12" },
          ],
        },
        caption:
          "Ninkin lamba na 3 sune 3, 6, 9 da 12; a cikinsu 6 da 12 ma ninkin lamba ne na 2. Layin lambobi yana nuna matsayin kowane ninki a kallo ɗaya.",
      },
    },
    {
      id: "r2",
      kind: "maths.area-model",
      body:
        "Murabba'i mai tsayi fadin fale-fale 4 da tsawon fale-fale 9 yana amfani da fale-fale 36. Ka juya shi sai ya zama fadi 9 da tsawon 4. Wannan shi ne jodar maɓallan lamba ɗaya a wani tsari.",
      notation: "4 × 9 = 36",
      caption:
        "Fadin yanki shi ne sakamakon ninkawar tsayin ɓangarorin biyu. Kowane jodar maɓallan lamba na 36 murabba'i mai tsayi ne da waɗannan ɓangarori. Don haka 'jodar maɓallan lamba' magana ce game da siffa da kuma lissafi.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "Bishiyar maɓallan lamba na 36. Ka raba 36 zuwa 4 × 9. Ka raba 4 zuwa 2 × 2. Ka raba 9 zuwa 3 × 3. An kewaye ganyen lambobin farko a rubuce.",
      notation:
        "36 = 4 × 9\n4 = 2 × 2\n9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²",
      caption:
        "Bishiyar maɓallan lamba tana ƙarewa lokacin da kowane ganye lambar farko ce. Fara da 6 × 6 a maimakon haka. Ganyen lambobin farko huɗu ɗaya ne. 6 = 2 × 3.",
    },
    {
      id: "r4",
      kind: "maths.number-line",
      body:
        "Ninkin lamba na 6 da ninkin lamba na 8, an yi musu alama daga sifili. Lambar farko a jerin biyu ita ce 24. Don haka 24 ita ce mafi ƙaramin ninkin lamba na kowa.",
      notation:
        "6: 6, 12, 18, 24, 30, ...\n8: 8, 16, 24, 32, ...\nLCM(6, 8) = 24",
      caption:
        "Ninkin lamba na kowa lamba ce da jerin biyu suka isa gare ta. Mafi ƙaranci ita ce wurin haɗuwa na farko. Sakamakon ninkawa 48 ma na kowa ne, amma ba mafi ƙaranci ba ne.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Ka rubuta 36 a matsayin sakamakon ninka lambobinsa na farko, sa'an nan a siffar maɗaukaki.",
      steps: [
        {
          move: "Ka raba 36 zuwa jodar maɓallai: 4 × 9.",
          why:
            "Kowace jodar maɓallai fara ce mai inganci. Hanyar ba ta buƙatar mafi wayo a raba.",
        },
        {
          move: "Ka raba 4 zuwa 2 × 2. Ka raba 9 zuwa 3 × 3.",
          why:
            "4 da 9 lambobin haɗe ne. Dole a ƙara raba kowannensu. 2 da 3 lambobin farko ne, don haka ba za a raba su ba.",
        },
        {
          move: "Ka tara ganyen lambobin farko: 2 × 2 × 3 × 3. Don haka 36 = 2² × 3².",
          why:
            "Maɗaukaki yana ƙidaya sau nawa kowane lambar farko ya bayyana. Akwai biyu 2 da biyu 3. Don haka maɗaukakin biyu duka 2 ne.",
        },
      ],
      answer: "36 = 2 × 2 × 3 × 3 = 2² × 3²",
    },
    {
      id: "w2",
      prompt: "Ka nemo HCF da LCM na 24 da 36.",
      steps: [
        {
          move: "Ka rubuta duka biyu a matsayin sakamakon ninka lambobin farko. 24 = 2³ × 3. Kuma 36 = 2² × 3².",
          why:
            "Rarrabawar lambobin farko harshe ne na kowa. A cikinsa za a iya kwatanta lambobin biyu.",
        },
        {
          move:
            "Domin HCF, ka ɗauki lambobin farko na kowa a maɗaukaki mafi ƙaranci. Wannan yana ba da 2² × 3 = 12.",
          why:
            "Maɓallin lamba na kowa ba zai iya amfani da lambar farko da ta ɓace daga ɗayan lambar ba. Ba zai iya amfani da kwafi fiye da lambar da ta fi ƙaranci ba. Maɗaukaki mafi ƙaranci shi ne mafi girman adadi na kowa.",
        },
        {
          move:
            "Domin LCM, ka ɗauki kowane lambar farko a maɗaukakinsa mafi girma. Wannan yana ba da 2³ × 3² = 8 × 9 = 72.",
          why:
            "Ninkin lamba na kowa dole ya riƙe isassun lambobin farko don gina kowace lamba. Maɗaukaki mafi girma na kowane lambar farko shi ne ainihin abin da ake buƙata.",
        },
        {
          move: "Dubawa: 12 × 72 = 864 = 24 × 36.",
          why:
            "Domin lambobi biyu, HCF sau LCM daidai yake da sakamakon ninkawa. Duban yana kama maɗaukaki da ba daidai ba kafin ka yi amfani da amsar.",
        },
      ],
      answer: "HCF = 12; LCM = 72",
    },
    {
      id: "w3",
      prompt:
        "Da ƙarfe 09:00 kararrawa biyu suna bugawa tare. Ɗaya tana bugawa kowane minti 18, ɗayan kuma kowane minti 24. Yaushe za su sake bugawa tare?",
      steps: [
        {
          move: "Jira dole ya zama ninkin lamba na 18 da 24 duka.",
          why:
            "Kararrawa ta farko tana bugawa a ninkin minti 18 bayan tara. Ta biyu kuma a ninkin 24. Suna haɗuwa ne kawai a lambar da jerin biyu suka isa.",
        },
        {
          move: "Ka nemo LCM(18, 24). 18 = 2 × 3² da 24 = 2³ × 3. Don haka LCM shi ne 2³ × 3² = 72.",
          why:
            "Maɗaukaki mafi girma na 2 shi ne 2³. Maɗaukaki mafi girma na 3 shi ne 3². Maɗaukaki ƙanana ba za su gina ɗaya daga cikin lambobin ba.",
        },
        {
          move: "Ka ƙara minti 72 a kan 09:00. Lokaci na gaba 10:12 ne.",
          why:
            "LCM jira ne a minti. Ba lokacin agogo ba ne. Minti 60 suna kai agogo 10:00. Sauran minti 12 suna kai shi 10:12.",
        },
      ],
      answer: "10:12",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "1 lambar farko ce, domin ba ta da maɓalli sai 1 da ita kanta.",
      whyItFails:
        "Lambar farko tana da maɓallai biyu daban daidai. Su ne 1 da ita kanta. Domin 1, waɗannan maɓallin ɗaya ne. Don haka 1 tana da maɓalli ɗaya, ba biyu ba. Ɗaukar 1 a matsayin lambar farko yana kuma ɓata kasancewa guda ɗaya. 36 zai iya zama 2² × 3². Ko 1 × 2² × 3². Ko 1 × 1 × 2² × 3². Rarrabawar ba za ta kasance guda ɗaya ba kuma.",
      correction:
        "Lambobin farko suna farawa daga 2. Lambar farko tana da maɓallai biyu daban daidai, 1 da ita kanta. 1 ba lambar farko ba ce kuma ba lambar haɗe ba ce. Ita ce tantanin farko.",
      contrast: {
        wrong: "1 lambar farko ce domin babu abin da yake raba ta",
        right: "2, 3, 5, 7, 11, ... lambobin farko ne; 1 ba lambar farko ba ce",
      },
    },
    {
      id: "m2",
      belief: "9 ninkin lamba ne na 36 domin 36 ya fi 9 girma.",
      whyItFails:
        "Kasancewa ƙanƙana ba ya sa lamba ta zama ninkin lamba. Ninkin lamba na 36 shi ne sau 36 na cikakkiyar lamba. Su ne 36, 72, 108 da sauransu. Dukansu aƙalla 36 ne. 9 maɓallin lamba ne na 36, domin 9 × 4 = 36. Alaƙar tana da kwatance. Juya shi yana mai da gaskiyar maɓalli ta zama gaskiyar ninki mara kyau.",
      correction:
        "Ka tambaya wace lamba ake ninkawa. 9 × 4 = 36 yana sa 9 ta zama maɓallin lamba na 36. Kuma 36 ninkin lamba ne na 9. Ninkin lamba na 36 dole ya zama sau 36 na cikakkiyar lamba.",
      contrast: {
        wrong: "9 ninkin lamba ne na 36",
        right: "9 maɓallin lamba ne na 36; 36 ninkin lamba ne na 9",
      },
    },
    {
      id: "m3",
      belief: "HCF na 24 da 36 shi ne 6 domin 6 maɓallin lamba ne na kowa.",
      whyItFails:
        "6 yana raba lambobin biyu. Don haka maɓallin lamba ne na kowa. Amma tambayar tana neman mafi girman maɓallin lamba na kowa. 12 ma yana raba duka biyun: 24 ÷ 12 = 2 da 36 ÷ 12 = 3. Kuma 12 ya fi 6 girma. Don haka 6 ba zai iya zama mafi girma ba. Tsayawa a farkon maɓallin lamba na kowa bincike ne da bai ƙare ba.",
      correction:
        "Yi amfani da rarrabawar lambobin farko: 24 = 2³ × 3 da 36 = 2² × 3². Ka ɗauki lambobin farko na kowa a maɗaukakinsu mafi ƙaranci. Wannan yana ba da 2² × 3 = 12. Ka duba 12 yana raba duka biyun. Kuma ka duba babu wani maɓallin lamba na kowa da ya fi shi.",
      contrast: {
        wrong: "HCF(24, 36) = 6 domin duka cikakku ne kuma ana raba su da 6",
        right: "HCF(24, 36) = 12 = 2² × 3",
      },
    },
    {
      id: "m4",
      belief: "LCM na 24 da 36 shi ne 864 domin 24 × 36 = 864.",
      whyItFails:
        "864 ninkin lamba ne na kowa. 24 da 36 duka suna raba shi. Amma ba shi ne mafi ƙaranci ba. Sakamakon ninkawa koyaushe yana da ƙarin kwafin lambobin farko da lambobin suke rabawa. A nan 24 × 36 yana ƙidaya 2² × 3 na kowa sau biyu. LCM yana buƙatar kowane lambar farko a maɗaukakinsa mafi girma kawai.",
      correction:
        "Ka ɗauki mafi girman maɗaukaki na kowane lambar farko da ya kasance: 2³ × 3² = 72. Ka duba 72 ÷ 24 = 3 da 72 ÷ 36 = 2. Sakamakon ninkawa iyaka ne na sama. Ba amsar 'mafi ƙaranci' ba ne.",
      contrast: {
        wrong: "LCM(24, 36) = 24 × 36 = 864",
        right: "LCM(24, 36) = 2³ × 3² = 72",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Ka jera duk jodar maɓallan lamba na 40.",
      hint:
        "Fara da 1 × 40 ka haura. Ka tsaya lokacin da maɓallin da kake gwadawa zai maimaita jodar da ka riga ka samu.",
      answer:
        "1 × 40, 2 × 20, 4 × 10 da 5 × 8. Mai zuwa 8 ne, wanda zai maimaita 5 × 8.",
      feedback: {
        correct:
          "Jodai sun cika kuma binciken ya tsaya a iyakar tushen murabba'i, inda jodai suke fara maimaitawa.",
        incorrect:
          "Gwada kowace cikakkiyar lamba daga 1 a sama: 1 × 40, 2 × 20, 3 ba ta raba 40, 4 × 10, 5 × 8, kuma 6 da 7 ba sa raba 40. Jodar 8 × 5 tana maimaita 5 × 8, don haka jerin ya cika.",
      },
    },
    {
      id: "p2",
      prompt: "Ka rubuta 60 a matsayin sakamakon ninka lambobinsa na farko a siffar maɗaukaki.",
      hint: "Fara da 6 × 10, sa'an nan ka raba maɓallan biyu zuwa lambobin farko.",
      answer: "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5",
      feedback: {
        correct:
          "Kowane maɓalli da ya rage lambar farko ce, kuma an rubuta 2 mai maimaitawa da maɗaukaki.",
        incorrect:
          "6 × 10 = (2 × 3) × (2 × 5) = 2 × 2 × 3 × 5. Biyu 2 suna yin 2², kuma 3 da 5 kowanne ya bayyana sau ɗaya, don haka 60 = 2² × 3 × 5.",
      },
    },
    {
      id: "p3",
      prompt: "Ka nemo HCF da LCM na 18 da 30.",
      hint:
        "18 = 2 × 3² da 30 = 2 × 3 × 5. Domin HCF ka ɗauki lambobin farko na kowa a maɗaukaki mafi ƙaranci; domin LCM ka ɗauki kowane lambar farko a mafi girman maɗaukakinsa.",
      answer: "HCF = 6; LCM = 90",
      feedback: {
        correct:
          "HCF yana amfani da 2 × 3, LCM kuma yana amfani da 2 × 3² × 5; duba biyun suna rabawa daidai.",
        incorrect:
          "Lambobin farko na kowa su ne ɗaya 2 da ɗaya 3, don haka HCF = 6. LCM yana buƙatar mafi girman maɗaukaki na kowane lambar farko da ya kasance: 2 × 3² × 5 = 90. Duba 90 ÷ 18 = 5 da 90 ÷ 30 = 3.",
      },
    },
    {
      id: "p4",
      prompt:
        "Wani malami yana da rula 24 da fensila 36. An raba su cikin fakiti iri ɗaya ba tare da saura ba, kowane fakiti yana ɗauke da abu iri ɗaya kawai kuma kowane fakiti yana da adadi ɗaya na abubuwa. Menene mafi girman adadin abubuwa a kowane fakiti?",
      hint:
        "Adadin da ke cikin kowane fakiti dole ya raba 24 da 36. 'Mafi girma' yana neman HCF.",
      answer:
        "Abubuwa 12 a kowane fakiti, domin HCF(24, 36) = 12; hakan yana ba da fakiti 2 na rula da fakiti 3 na fensila.",
      feedback: {
        correct:
          "An karanta yanayin a matsayin tambayar maɓallin lamba na kowa kuma an zaɓi mafi girman maɓalli, ba kowane maɓalli na kowa ba kawai.",
        incorrect:
          "Girman fakitin dole ya raba 24 da 36, don haka maɓallin lamba ne na kowa. Mafi girman maɓallin lamba na kowa shi ne 12: 24 ÷ 12 = 2 da 36 ÷ 12 = 3, babu saura. 6 maɓallin kowa ne amma ba mafi girma ba ne, don haka ba ya amfani da mafi girman fakiti da zai yiwu.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Ka rubuta 36 a matsayin sakamakon ninka lambobinsa na farko. Kada ka yi amfani da rubutun maɗaukaki.",
      modelAnswer: "2 × 2 × 3 × 3",
      marking: [
        "Maɓallan huɗu duka lambobin farko ne; babu maɓallin haɗe da ya rage.",
        "Maɓallan huɗu suna ninkawa zuwa 36. Duba biyun ana buƙatar su domin maki ɗaya.",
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
        "Ka rubuta 36 a matsayin sakamakon ninka lambobinsa na farko. Yi amfani da siffar maɗaukaki, da maɗaukaki sama don maimaitawa.",
      modelAnswer: "2² × 3²",
      marking: [
        "Yana rubuta biyu 2 da biyu 3 masu maimaitawa ta amfani da maɗaukaki, ba a matsayin maɓallai huɗu daban ba.",
        "Rubutun daidai ne 2² × 3² kuma har yanzu daidai yake da 36. Duba biyun ana buƙatar su domin maki ɗaya.",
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
        "Ka cika jadawalin da amsa ɗaya daidai a kowace layi.",
      modelAnswer:
        "Maɓallin lamba na 36 wanda ya fi 10: 12 (18 da 36 ma daidai ne). Ninkin lamba na 7 tsakanin 20 da 30: 21 (28 ma daidai ne).",
      marking: [
        "Yana zaɓar lambar da take raba 36 daidai kuma ta fi 10 (maki 1).",
        "Yana zaɓar lambar da take sau 7 na cikakkiyar lamba kuma tana tsakanin 20 da 30 (maki 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka rubuta maɓallin lamba na 36 wanda ya fi 10.",
            marks: 1,
            answer: 0,
            response: "table",
            table: {
              columns: ["Amsarka"],
              rows: [
                {
                  label: "Maɓallin lamba na 36 wanda ya fi 10",
                  cells: [{ answer: 12, accepted: ["18", "36"] }],
                },
              ],
            },
            explanation:
              "Maɓallin lamba na 36 dole ya raba shi daidai: 12 × 3 = 36, 18 × 2 = 36 da 36 × 1 = 36, don haka 12, 18 ko 36 duk suna aiki. 9 ya fi ƙasa da 10, kuma 8 ba ya raba 36 daidai domin 36 ÷ 8 yana barin saura 4.",
          },
          {
            id: "b",
            prompt: "Ka rubuta ninkin lamba na 7 wanda yake tsakanin 20 da 30.",
            marks: 1,
            answer: 0,
            response: "table",
            table: {
              columns: ["Amsarka"],
              rows: [
                {
                  label: "Ninkin lamba na 7 tsakanin 20 da 30",
                  cells: [{ answer: 21, accepted: ["28"] }],
                },
              ],
            },
            explanation:
              "Ninkin lamba na 7 shi ne sau 7 na cikakkiyar lamba: 7, 14, 21, 28, 35, ... Tsakanin 20 da 30 ninkin lamba su ne kawai 21 (7 × 3) da 28 (7 × 4). 24 ba ninkin lamba ba ne na 7, kuma 14 ya fi ƙasa da 20.",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Ka rubuta duk maɓallan lamba na kowa na 9 da 12.",
      modelAnswer: "1 da 3",
      marking: [
        "Yana ba da duka 1 da 3.",
        "Bai ƙunshi wata lambar da ta kasa raba 9 ko 12 ba; duba biyun ana buƙatar su domin maki ɗaya.",
      ],
      check: {
        accepted: [
          "1 and 3",
          "1, 3",
          "1,3",
          "3 and 1",
          "1 and 3 only",
        ],
      },
    },
    {
      id: "a5",
      kind: "structured",
      prompt: "Domin lambobin 9 da 12, ka lissafa HCF da LCM.",
      modelAnswer:
        "HCF = 3 da LCM = 36, domin 3 ita ce maɓallin lamba na kowa mafi girma kuma 36 ita ce ninkin lamba na kowa na farko.",
      marking: [
        "HCF ita ce lambar mafi girma da take raba 9 da 12 duka (maki 1).",
        "LCM ita ce ƙaramar lambar da 9 da 12 duka suke rabawa (maki 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka lissafa mafi girman maɓallin lamba na kowa (HCF) na 9 da 12.",
            marks: 1,
            answer: 3,
            explanation:
              "Maɓallan lamba na 9 su ne 1, 3 da 9; maɓallan lamba na 12 su ne 1, 2, 3, 4, 6 da 12. Maɓallan kowa su ne 1 da 3, kuma mafi girma shi ne 3. Don haka HCF(9, 12) = 3.",
          },
          {
            id: "b",
            prompt: "Ka lissafa mafi ƙaramin ninkin lamba na kowa (LCM) na 9 da 12.",
            marks: 1,
            answer: 36,
            explanation:
              "Ninkin lamba na 9 su ne 9, 18, 27, 36, ... kuma ninkin lamba na 12 su ne 12, 24, 36, ... Lambar farko a jerin biyu ita ce 36, don haka LCM(9, 12) = 36. Sakamakon ninkawa 9 × 12 = 108 shi ma ninkin lamba ne na kowa, amma ba shi ne mafi ƙaranci ba.",
          },
        ],
      },
    },
    {
      id: "a6",
      kind: "structured",
      prompt:
        "Ka nemo HCF da LCM na 24 da 36. Yi amfani da rarrabawar lambobin farko.",
      modelAnswer:
        "24 = 2³ × 3 da 36 = 2² × 3²; HCF = 2² × 3 = 12; LCM = 2³ × 3² = 72.",
      marking: [
        "HCF shi ne sakamakon ninka lambobin farko na kowa a maɗaukaki mafi ƙaranci (maki 1).",
        "LCM shi ne sakamakon ninka kowane lambar farko a maɗaukakinsa mafi girma (maki 1).",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Ka lissafa HCF na 24 da 36.",
            marks: 1,
            answer: 12,
            explanation:
              "24 = 2 × 2 × 2 × 3 da 36 = 2 × 2 × 3 × 3. Lambobin farko na kowa su ne biyu 2 da ɗaya 3, don haka HCF shi ne 2 × 2 × 3 = 12. Duba: 24 ÷ 12 = 2 da 36 ÷ 12 = 3.",
          },
          {
            id: "b",
            prompt: "Ka lissafa LCM na 24 da 36.",
            marks: 1,
            answer: 72,
            explanation:
              "Ka ɗauki kowane lambar farko a mafi girman maɗaukakinsa: 2³ × 3² = 8 × 9 = 72. Duba: 72 ÷ 24 = 3 da 72 ÷ 36 = 2. Sakamakon ninkawa 24 × 36 = 864 ninkin lamba ne na kowa, amma ba shi ne mafi ƙaranci ba domin yana ƙidaya lambobin farko na kowa sau biyu.",
          },
        ],
      },
    },
    {
      id: "a7",
      kind: "constructed-response",
      prompt:
        "Ka bayyana dalilin da ya sa cikakkiyar lamba da ta fi 1 tana da rarrabawar lambobin farko guda ɗaya kawai. Ka faɗi dalilin da ya sa tsarin maɓallan ba ya ƙidaya. Yi amfani da 36 = 2² × 3² a matsayin misali.",
      modelAnswer:
        "Lambar haɗe tana iya rabuwa zuwa ƙananan maɓallai har sai kowane maɓalli ya zama lambar farko; aikin dole ya tsaya domin maɓallan suna ƙara ƙanƙanta kuma ba za su iya faɗi ƙasa da 2 ba. Idan 36 yana da wata rarrabawar lambobin farko dabam, raba lambobin farkon da sakamakon ninkawa biyu suka rabawa zai bar sakamakon ninkawa biyu daban na lambobin farko daidai da lamba ɗaya ba tare da lambar farko ta kowa ba. Wannan ba zai yiwu ba: ba a iya gina lambar farko ta ninka wasu lambobin farko, don haka dole sauran sakamakon ninkawar su yi daidai. Don haka lambobin farko a cikin 2² × 3² su ne kaɗai lambobin farko da suke ninkawa zuwa 36; canza tsarinsu ba ya canza komai game da sakamakon ninkawa.",
      marking: [
        "Yana bayyana cewa maimaita rarrabawa dole ya ƙare a lambobin farko (maki 1).",
        "Yana bayyana dalilin da ya sa sakamakon ninkawa biyu daban na lambobin farko ba zai iya wakiltar lamba ɗaya ba, ko kuma yana amfani da hujjar lambobin farko na kowa domin 36 (maki 1).",
      ],
    },
    {
      id: "a8",
      kind: "constructed-response",
      prompt:
        "Abubuwa biyu suna maimaitawa kowane minti 15 da kowane minti 20, suna farawa tare da ƙarfe 08:00. Wani ɗalibi ya ce haɗuwar gaba da ƙarfe 08:35 ce domin 15 + 20 = 35. Ka bayyana dalilin da ya sa 35 ba ninkin lamba na kowa ba ne. Ka ba da ninkin lamba na kowa uku na farko na 15 da 20.",
      modelAnswer:
        "Ninkin lamba na kowa dole ya bayyana a cikin jadawalin biyu. Jadawalin minti 15 yana da 15, 30, 45, 60, 75, 90; jadawalin minti 20 yana da 20, 40, 60, 80, 100. 35 ba ya bayyana a ɗayansu, don haka ba zai iya zama lokacin da abubuwan biyu ke faruwa ba. Ninkin lamba na kowa uku na farko su ne minti 60, 120 da 180, waɗanda su ne 09:00, 10:00 da 11:00.",
      marking: [
        "Yana faɗin cewa ninkin lamba na kowa dole ya zama ninkin kowace lambar biyu, kuma 35 ba haka yake ba.",
        "Yana jera jadawalin ko ninkin lamba don nuna 35 ba ya ciki.",
        "Yana ba da 60, 120 da 180 a matsayin ninkin lamba na kowa uku na farko.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Wata makaranta ta sayi alkalami ja 48 da alkalami shuɗi 60. An tattara alkalaman cikin akwatuna iri ɗaya. Kowane akwati yana ɗauke da alkalami launi ɗaya kawai, kowane akwati yana da adadi ɗaya na alkalami, kuma babu alkalami da ya rage. Menene mafi girman adadin alkalami da kowane akwati zai iya ɗauka, kuma akwatuna nawa ake buƙata?",
      whyItTransfers:
        "Ɗalibin dole ya yanke shawara cewa girman akwati maɓallin lamba ne na kowa na 48 da 60, ya zaɓi mafi girma, sa'an nan ya raba adadin biyun don samun adadin akwatuna. Shawarar tana zuwa farko; lissafin shi ne ɓangaren sauƙi.",
      answer:
        "Alkalami 12 a kowane akwati. 48 ÷ 12 = akwatuna 4 na alkalami ja da 60 ÷ 12 = akwatuna 5 na alkalami shuɗi, don haka akwatuna 9 gaba ɗaya. HCF shi ne 12; 6 maɓallin kowa ne amma ba mafi girma ba ne, don haka zai buƙaci akwatuna fiye da wajibi.",
      marking: [
        "Yana gane girman akwati a matsayin maɓallin lamba na kowa kuma yana zaɓar HCF.",
        "Yana ba da alkalami 12 a kowane akwati.",
        "Yana raba adadin biyu da 12 kuma yana ba da akwatuna 9 gaba ɗaya.",
      ],
    },
    {
      id: "t2",
      prompt:
        "Bas biyu suna tashi daga tasha kowane minti 15 da kowane minti 20. Suna tashi tare da ƙarfe 08:00. Yaushe za su saƙa tashi tare, kuma dalilin da ya sa amsar ba minti 35 da suka wuce ba ce?",
      whyItTransfers:
        "Yanayin tambayar ninkin lamba ne na kowa, amma kuskuren da yake jan hankali shi ne ƙara tazara. Dole ɗalibi ya bayyana dalilin da ya sa ƙari ba ya wakiltar jadawalin ci gaba biyu masu zaman kansu.",
      answer:
        "Da ƙarfe 09:00, domin LCM(15, 20) = minti 60. Bas na farko yana tashi da 08:15, 08:30, 08:45 da 09:00; na biyu kuma da 08:20, 08:40 da 09:00. Tashin kowa na farko bayan 08:00 shi ne 09:00. Ƙara 15 + 20 = 35 ba ya bayyana tashin bas kwata-kwata: da 08:35 babu bas da ke tashi, kuma bas ɗin sun yi tafiye-tafiye biyu da ɗaya. 35 jimillar tazara ɗaya daga kowane jadawali ne, ba lokacin da ya bayyana a jadawalin biyu ba.",
      marking: [
        "Yana ba da 09:00 ko minti 60 bayan 08:00.",
        "Yana amfani da LCM maimakon jimillar.",
        "Yana bayyana cewa 35 ba tashin kowa ba ne: da 08:35 babu bas da ke tashi, kuma jadawalin biyu ba su haɗu ba.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Ka jera jodar maɓallan lamba na 28.",
      answer: "1 × 28, 2 × 14 da 4 × 7.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Ka rubuta 45 a matsayin sakamakon ninka lambobin farko a siffar maɗaukaki.",
      answer: "45 = 3 × 3 × 5 = 3² × 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Ka nemo HCF da LCM na 16 da 24. Ka duba amsar da HCF × LCM = 16 × 24.",
      answer:
        "16 = 2⁴ da 24 = 2³ × 3, don haka HCF = 2³ = 8 da LCM = 2⁴ × 3 = 48. Duba: 8 × 48 = 384 = 16 × 24.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt:
        "Wani shago yana da littattafan rubutu 30 da manyan fayiloli 42. An tattara su cikin akwatuna iri ɗaya ba tare da saura ba kuma kowane akwati yana ɗauke da abu iri ɗaya kawai. Menene mafi girman adadin abubuwa a kowane akwati?",
      answer:
        "6, domin HCF(30, 42) = 6. 30 ÷ 6 = akwatuna 5 da 42 ÷ 6 = akwatuna 7, don haka akwatuna 12 gaba ɗaya.",
      when: "month-later",
    },
  ],

  summary: [
    "Maɓallin lamba yana raba lamba daidai. Ninkin lamba shi ne sau nawa na waccan lambar cikakkiya.",
    "Lambar farko tana da maɓallai biyu daban daidai, 1 da ita kanta. 1 ba lambar farko ba ce.",
    "Rarrabawar lambobin farko tana warware lamba har sai kowane maɓalli ya zama lambar farko. Rubutun maɗaukaki yana ƙidaya lambobin farko masu maimaitawa.",
    "HCF yana amfani da lambobin farko na kowa a maɗaukaki mafi ƙaranci. LCM yana amfani da kowane lambar farko a maɗaukakinsa mafi girma.",
    "Yanayin shi ne yake yanke shawara. Ƙungiyoyi iri ɗaya suna amfani da HCF. Abubuwa masu maimaitawa da suke sake haɗuwa suna amfani da LCM.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana rubuta bishiyar maɓallan lamba a matsayin jerin layukan ninkawa, don haka ana karanta tsarin a tsari maimakon ƙaddara shi daga zane. Ana rubuta maɗaukaki da maɗaukaki da kuma kalmomi.",
    },
    {
      need: "dyslexia",
      alternative:
        "Hanyoyin HCF da LCM an raba su zuwa gida biyu masu suna, kuma an jera lambobin farko na kowa kafin kowane ninkawa, don haka ba a haɗa hanyoyin biyu a sakin layi ɗaya.",
    },
    {
      need: "motor",
      alternative:
        "Ana iya rubuta amsar maɓalli da ninki a matsayin lambobi ko sakamakon ninkawa da sarari; siffofin da aka karɓa sun haɗa da × da * don kibod ɗin ba ya yanke maki.",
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
        "Duk bayani, misalai, ayyuka da abubuwan kimantawa a wannan darasi na OpenMind ne.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "An ambaci iyakar abin da aka wallafa na GCSE mathematics subject content na lambobi.",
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
      language: "ha",
      status: "machine",
      translator: "OpenMind research-based Hausa draft; awaiting native Hausa teacher check",
      lessonVersion: "1.0.0",
    },
  ],
};
