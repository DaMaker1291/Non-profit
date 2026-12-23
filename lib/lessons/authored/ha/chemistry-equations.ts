import type { AuthoredLesson } from "../../../lesson-contract";

// Hausa draft of the chemistry equations and stoichiometry lesson.
export const HAUSA_LESSON: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "equations-stoich",
  version: "1.0.0",
  subject: "chemistry",
  curriculum: {
    reference: "Chemistry GCSE, Chemistry mai ƙididdigewa: daidaiton sinadarai da tawadar Allah",
    level: "Maɓalli na 3 zuwa GCSE",
    note: "An yi la'akari da iyakar darasin da abin da aka wallafa a kan darasin; ba a rubuta wani rubutu na musamman ba.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Daidaita daidaiton lissafin sinadari ta hanyar canza lambobin da ke gaba kawai. Ka faɗi dalilin da ya sa ba a taɓa canza ƙaramin lamba da ke cikin tsari ba.",
      evidence:
        "Idan aka ba shi yanayin konewar propane, ɗalibin ya rubuta C₃H₈ + 5O₂ → 3CO₂ + 4H₂O kuma ya ce canza H₂O zuwa H₂O₂ zai ƙirƙiri wani abu dabam maimakon daidaita wannan aikin.",
    },
    {
      statement:
        "Karanta daidaitaccen lissafin sinadari a matsayin rabon adadi cikin mol. Ba girke-girken gram ba ne.",
      evidence:
        "Ɗalibin ya ce mol biyu na hydrogen suna samar da mol biyu na ruwa, kuma rabon biyu zuwa biyu ne ba tare da la'akari da gram nawa aka yi amfani da su ba.",
    },
    {
      statement:
        "Nemo nauyin samfur daga nauyin sinadarin da ya shiga. Yi amfani da nauyin tsari na dangi da rabon adadi.",
      evidence:
        "Daga 4.4 g na propane ɗalibin ya sami 0.1 mol, ya ninka zuwa 0.4 mol na ruwa bisa rabon, kuma ya amsa 7.2 g maimakon ninka 4.4 g sau biyu.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["atoms-elements", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "A cikin aikin sinadari, me ke faruwa da atom?",
        answer:
          "Ana sake tsara su cikin sabbin ƙungiyoyi. Ba a ƙirƙirar atom. Ba a lalata atom. Don haka kowane sinadari dole ya yi daidai a ɓangarorin biyu na daidaito.",
        targets: ["atoms-elements"],
      },
      {
        id: "d2",
        question: "Warware 3x = 12 don x. Ka faɗi abin da ka yi wa ɓangarorin biyu.",
        answer: "x = 4. An raba ɓangarorin biyu da uku.",
        targets: ["linear-equations"],
      },
    ],
  },

  introduction: {
    hook:
      "Murhu na iskar gas yana kona methane da shuɗin wuta mai tsabta. Wurin dumama da ba daidai ba yana kona methane ɗin nan da wuta mai rawaya. Wutar rawaya tana samar da iskar da za ta iya kashe mutane yayin barci. Man fetur ɗin ɗaya ne. Iskar da ta isa wurin ba ɗaya ce ba. Yawan oxygen da ya isa wutar shi ne ya canza samfurin.",
    why:
      "Kimiyyar sinadari tana da wata babbar magana game da atom. Aiki ba ya ƙirƙirar atom. Ba ya lalata su. Yana sake tsara su ne kawai. Dole daidaiton lissafi ya rubuta hakan. Idan rubutun ya yi daidai, lissafin yana faɗin abubuwa da yawa. Yana faɗin nawa ake buƙata daga kowane abu kuma nawa aka samu. Masana'anta, wurin dumama da huhu duk sun dogara da hakan.",
  },

  explanation: [
    {
      heading: "Daidaito yana rubuta kiyayewa. Bayani kawai ba ne.",
      paragraphs: [
        "Daidaitaccen lissafin sinadari na alama yana nuna irin atom ɗin nan kafin aikin da bayan aikin. Adadin ba ya canzawa. Sai tsarin atom ɗin ne ke canzawa. Ana rubuta konewar methane a matsayin CH₄ + 2O₂ → CO₂ + 2H₂O. Ka ƙidaya carbon: atom ɗaya a kowane ɓangare. Ka ƙidaya hydrogen: atom huɗu a kowane ɓangare. Ka ƙidaya oxygen: atom huɗu a kowane ɓangare. Don haka lissafin yana rubuta ka'ida game da kwayoyin halitta. Ba a ƙirƙirar kwayoyin halitta a cikin aiki. Ba a lalata su. Don haka za ka iya duba lissafin ba tare da sanin yadda aikin yake faruwa ba. Ka ƙidaya kowane sinadari a ɓangarorin biyu, ɗaya bayan ɗaya. Idan adadin ɗaya ya bambanta, lissafin ya ƙirƙiri ko ya rasa kwayoyin halitta. Babu wani aiki na gaske da ke yin haka. Wannan dubawa ita ma hanya ce da mai jarrabawa ke bi wajen ba da maki a amsar daidaitawa. Propane, C₃H₈, yana buƙatar O₂ biyar don bayar da CO₂ uku da H₂O huɗu. Carbon uku ne a gefe uku. Hydrogen takwas ne a gefe takwas. Oxygen goma ne a gefe goma.",
        "Lambobin da ke cikin lissafi su ma shiri ne don wani aiki na gaske. Murhun iskar gas yana kona methane cikin iska mai yawa kuma yana bayar da shuɗin wuta. Wurin dumama da ba daidai ba yana kona methane ɗin nan cikin iska kaɗan. Wutar rawaya tana samar da carbon monoxide, wanda zai iya kashe mutane yayin barci. Man fetur ɗin bai canza ba. Yawan oxygen da ya isa wutar ne ya canza. Daidaitaccen lissafin sinadari shi ne rubutun. Yana gaya maka wane samfur iskar da aka bayar za ta iya samarwa.",
      ],
    },
    {
      heading: "Lamba a gaba tana canza adadi. Lamba a ciki tana canza abin da yake.",
      paragraphs: [
        "Ana kiran lambar da ke gaban tsari coefficient. Tana ninka dukan nau'in. O₂ biyu na nufin atom oxygen huɗu, ba biyu ba. Ƙaramin lamban da ke cikin tsari shi ne subscript. Wannan lambar tana cikin abin da yake da kansa. H₂O ruwa ne. H₂O₂ hydrogen peroxide ne, wanda maganin bleach ne. Dukansu sinadari ne na gaske, don haka ba ka da izinin canza subscript. Ka canza H₂O zuwa H₂O₂ kuma ka daidaita wani aiki dabam. Adadin atom zai yi daidai amma kimiyyar sinadari za ta zama ƙarya. Don haka akwai motsi ɗaya da aka halatta, kuma ɗaya kawai. Saka coefficient a gaban cikakken tsari, ko ka canza ɗaya. Ci gaba har kowane sinadari ya yi daidai a ɓangarorin biyu. Ka yi tunaninsa kamar aljebra da atom. Kana neman lambobi cikakku da za su ninka. Ƙaramin jerin lambobi cikakku shi ne amsar da mai jarrabawa ke so. Coefficient da ya ƙi zama cikakke yakan nuna cewa lissafin yana buƙatar ninkawa sau biyu. Ka canza O₂ zuwa O₃ kuma ka sami ozone maimakon oxygen. Adadin zai iya daidaita. Amma abubuwan da ke cikin lissafin sun yi kuskure.",
      ],
    },
    {
      heading: "Daidaitaccen lissafi rabon adadi ne",
      paragraphs: [
        "Coefficients suna bayar da rabon da barbashi ke aiki da shi. H₂ biyu da O₂ ɗaya suna bayar da H₂O biyu. Kwayoyin halitta biyu sun haɗu da ɗaya, kuma an samar da kwayoyin ruwa biyu. Idan ka ƙidaya cikin mol, rabon daidai ne. Mol adadi ne na dindindin kuma mai girma ƙwarai na barbashi. Rabon rabon adadi ne. Ba rabon nauyi ba ne. Mol ɗaya na kwayoyin oxygen yana da nauyin 32 g. Mol ɗaya na kwayoyin hydrogen yana da nauyin 2 g. Don haka rabon mol da rabon nauyi lambobi ne dabam gaba ɗaya. Haɗa su shi ne kuskure da ya fi yawa a wannan babin.",
        "Rabon yana kuma ɗaukan cewa sinadaran da ke shiga suna nan daidai gwargwadon buƙata. Sinadarin da ya fara ƙarewa shi ake kira limiting reactant. Shi ne yake tabbatar da nawa samfur zai iya samuwa. Ɗayan kuma yana da yawa, kuma wani ɓangare nasa zai rage. Ka karanta tambayar don neman wannan magana kafin ka yi lissafi. Tambaya tana iya bayar da adadin sinadaran biyu da ke shiga. Ka lissafa mol ɗin kowanne. Sannan ka kwatanta kowanne da rabon da ke cikin lissafin.",
      ],
    },
    {
      heading: "Nauyi da mol suna haɗuwa ta rabo ɗaya",
      paragraphs: [
        "Mol ɗaya yana ɗauke da lambar Avogadro na barbashi. Wannan lambar dindindin ce kuma mai girma ƙwarai. Nauyin mol ɗaya, a gram, shi ne nauyin tsari na dangi. Ruwa yana da nauyin tsari na dangi 18. Don haka mol ɗaya na ruwa yana da nauyin 18 g. Rabe-rabe ɗaya yana kai ka daga nauyi zuwa adadi. Mol yana daidai da nauyi a rabawa da nauyin tsari na dangi. Sannan rabon da ke cikin lissafin yana kai ka zuwa wani abu. Ninkawa ɗaya tana mayar da kai gram. Ka ɗauki 4.4 g na propane. Ka raba da 44 kuma kana riƙe da 0.1 mol. Lissafin yana bayar da mol huɗu na ruwa ga kowane mol na propane. Don haka kana riƙe da 0.4 mol na ruwa. Ka ninka da 18 kuma amsar ita ce 7.2 g. Ninka 4.4 g sau biyu zai zama kuskure, domin rabon yana ƙidaya barbashi. Rubuta matakai uku kafin ka saka lamba. Ta haka raka'o'in suna kasancewa daidai. Idan ba ka raba ba, har yanzu kana riƙe da gram. Rabon yana buƙatar mol.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "chemistry.equation",
      figure: {
        spec: {
          kind: "bar",
          parts: [
            { label: "2 H₂", units: 2 },
            { label: "1 O₂", units: 1 },
          ],
          totalLabel: "2 : 1",
        },
        caption: "A lissafin 2H₂ + O₂ → 2H₂O, rabon mol na H₂ da O₂ shi ne 2 : 1.",
      },
      body:
        "C shi ne carbon; H shi ne hydrogen; O shi ne oxygen. Ka'idar tana nuna methane yana ƙonewa a oxygen: carbon ɗaya, hydrogen huɗu da oxygen huɗu a kowane gefe.",
      notation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
      caption:
        "Coefficients su ne adadi. Canza biyun da ke gaban O₂ kuma oxygen ba zai daidaita ba. Canza subscript a cikin H₂O kuma ka sami hydrogen peroxide, ba ruwa ba.",
    },
    {
      id: "r2",
      kind: "chemistry.equation",
      body:
        "C shi ne carbon; H shi ne hydrogen; O shi ne oxygen. Ka'idar tana nuna propane yana ƙonewa: 3CO₂ da 4H₂O suna daidaita oxygen goma, don haka ana buƙatar 5O₂ a hagu.",
      notation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      caption:
        "Carbon yana tilasta CO₂ uku. Hydrogen yana tilasta H₂O huɗu. An bar oxygen don ƙidaya. Uku sau biyu da huɗu sau ɗaya sun zama atom oxygen goma. Wannan kwayoyin O₂ biyar ne.",
    },
    {
      id: "r3",
      kind: "chemistry.particle-model",
      body:
        "C shi ne carbon; H shi ne hydrogen; O shi ne oxygen. Hoton yana nuna methane ɗaya da oxygen biyu suna zama carbon dioxide ɗaya da ruwa biyu, kuma kowane atom yana nan.",
      notation: "1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (adadin barbashi)",
      caption:
        "Ba a ƙirƙirar kome. Babu abin da ya ɓace. An sake tsara atom ɗin. Lissafin alama yana taƙaita wannan hoto cikin layi ɗaya.",
    },
    {
      id: "r4",
      kind: "chemistry.calculation",
      body: "n shi ne adadi a mol; m shi ne nauyi a g; Mᵣ shi ne jimlar adadin, babu raka'a. Ka'idar tana nuna raba m da Mᵣ yana ba da n, sai a yi amfani da rabon lissafin daidaito, sannan a ninka da Mᵣ ɗaya don samun m.",
      notation: "n = m / Mᵣ  →  rabo daga daidaitaccen lissafi  →  m = n × Mᵣ",
      caption:
        "Ka raba da nauyin tsari na dangi don kaiwa mol. Ka yi amfani da rabon lissafin. Ka ninka da wani nauyin tsari na dangi don komawa gram. Barin mataki na farko shi ne kuskuren da wannan bayanin yake hana.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Daidaita lissafin konewar propane: C₃H₈ + O₂ → CO₂ + H₂O.",
      steps: [
        {
          move: "Fara daidaita carbon. Carbon uku a hagu suna buƙatar CO₂ uku a dama.",
          why:
            "Carbon yana bayyana a samfur ɗaya kawai. Don haka coefficient ɗinsa ana iya daidaitawa nan take. Fara da wani sinadari da ke wuri da yawa yana sa kowane mataki na gaba ya zama na wucin gadi.",
        },
        {
          move: "Sannan ka daidaita hydrogen. Hydrogen takwas a hagu suna buƙatar H₂O huɗu.",
          why:
            "Kowace kwayar ruwa tana ɗauke da atom hydrogen biyu. Kwayoyin ruwa huɗu suna ɗauke da takwas. Hydrogen ma yana bayyana a samfur ɗaya kawai. Don haka wannan coefficient ɗin ma an daidaita shi.",
        },
        {
          move: "Ƙidaya oxygen a ƙarshe. CO₂ uku suna ɗauke da atom shida. H₂O huɗu suna ɗauke da huɗu kuma. Ana buƙatar goma, don haka O₂ biyar.",
          why:
            "Oxygen yana bayyana a samfuran biyu. Don haka ana iya ƙidaya shi bayan an daidaita sauran. O₂ biyar suna bayar da atom goma. Wannan ya dace da gefen dama.",
        },
      ],
      answer: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
    },
    {
      id: "w2",
      prompt:
        "Wane nauyin ruwa ake samu idan 4.4 g na propane ya kone gaba ɗaya? Nauyin tsari na dangi na propane 44 ne, na ruwa kuma 18.",
      steps: [
        {
          move: "Canza nauyin propane zuwa mol. 4.4 a raba da 44 shi ne 0.1 mol.",
          why:
            "Rabon rabon adadi ne, ba na gram ba. Don haka aikin farko koyaushe shi ne kaiwa mol. Raba da nauyin tsari na dangi shi ne hanya ɗaya daga gram.",
        },
        {
          move: "Yi amfani da rabon. Mol ɗaya na propane yana bayar da mol huɗu na ruwa. Don haka 0.1 mol yana bayar da 0.4 mol.",
          why:
            "Coefficient ɗin ruwa huɗu ne. Na propane ɗaya ne. Don haka kowane mol na propane yana samar da mol huɗu na ruwa. Rabon baya dogara da adadin da ka fara da shi.",
        },
        {
          move: "Koma zuwa nauyi. 0.4 mol sau 18 shi ne 7.2 g.",
          why:
            "Mol sau nauyin tsari na dangi yana bayar da gram. Ninka 4.4 g sau huɗu zai zama kuskure. Huɗu rabon adadi ne. Kwayoyin ruwa sun fi kwayoyin propane sauƙi.",
        },
      ],
      answer: "7.2 g na ruwa",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Kana daidaita lissafi ta hanyar canza ƙananan lambobi da ke cikin tsari.",
      whyItFails:
        "Subscript ɓangare ne na asalin abin. H₂O da aka juya zuwa H₂O₂ zai daidaita hydrogen. Amma kuma zai daina bayanin ruwa. Hydrogen peroxide wani sinadari ne dabam da halaye dabam. Lissafin zai yi daidai amma zai zama ƙarya.",
      correction:
        "Ka daidaita da coefficients a gaban cikakkun tsari. Abin yana tabbatar da tsarinsa. Kai kawai za ka zaɓi nawa kake da shi.",
      contrast: {
        wrong: "CH₄ + O₂ → CO₂ + H₂O₂ (an daidaita ta canza subscript)",
        right: "CH₄ + 2O₂ → CO₂ + 2H₂O (an daidaita da coefficients)",
      },
    },
    {
      id: "m2",
      belief: "Lissafin yana daidaitawa idan ɓangarorin biyu suna da adadin kwayoyin halitta ɗaya.",
      whyItFails:
        "Ƙidaya kwayoyin halitta ba ƙidaya atom ba ne. Propane ɗaya da kwayoyin oxygen biyar suna samar da kwayoyin samfur takwas. Adadin atom ɗin har yanzu yana daidaitawa. Kuskuren akasin haka ma daidai yake da sauƙi. Adadin kwayoyin daidai zai iya ɓoye adadin atom marasa daidai. Kwayoyin suna da girma dabam.",
      correction:
        "Ka ƙidaya kowane sinadari daban a ɓangarorin biyu. Dubawa na kowane sinadari ne, ba na kowane nau'i ba.",
      contrast: {
        wrong: "kwaya ɗaya a kowane ɓangare, don haka ya daidaita",
        right: "carbon ɗaya, hydrogen huɗu da oxygen huɗu a kowane ɓangare, don haka ya daidaita",
      },
    },
    {
      id: "m3",
      belief: "Coefficients suna nufin nauyi. Don haka 4.4 g na propane yana bayar da ruwa sau huɗu fiye da haka.",
      whyItFails:
        "Coefficients suna ƙidaya barbashi. Barbashi dabam suna da nauyi dabam. Mol huɗu na ruwa nauyinsu gram saba'in da biyu. Mol ɗaya na propane nauyinsa gram arba'in da huɗu. Don haka rabon nauyi ba huɗu zuwa ɗaya ba ne. ɗaukar rabon mol a matsayin rabon nauyi yana bayar da girman da raka'a marasa daidai.",
      correction:
        "Fara canza zuwa mol. Yi amfani da rabon. Sannan ka koma zuwa nauyi. Matakan uku ba zaɓi ba ne. Kowanne yana canza kuɗin da kake riƙe da shi.",
      contrast: {
        wrong: "4.4 g × 4 = 17.6 g na ruwa",
        right: "4.4 g → 0.1 mol → 0.4 mol → 7.2 g na ruwa",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Daidaita: H₂ + O₂ → H₂O.",
      hint:
        "Fara ƙidaya atom oxygen a hagu: akwai biyu a cikin kwayar O₂ ɗaya, don haka gefen dama ma yana buƙatar bayar da biyu.",
      answer: "2H₂ + O₂ → 2H₂O",
      feedback: {
        correct:
          "Kwayoyin ruwa biyu suna ɗauke da atom oxygen biyu, kuma atom hydrogen huɗu a dama sun dace da H₂ biyu a hagu.",
        incorrect:
          "Idan ka rubuta H₂ + O₂ → H₂O, adadin oxygen biyu ne a hagu ɗaya a dama. Coefficients ne kawai za a iya canza su.",
      },
    },
    {
      id: "p2",
      prompt: "Mol nawa na ruwa ake samu idan 4 mol na hydrogen ya kone a cikin oxygen mai yawa?",
      hint: "Yi amfani da daidaitaccen lissafin 2H₂ + O₂ → 2H₂O kuma ka kwatanta coefficients na hydrogen da ruwa.",
      answer: "4 mol na ruwa",
      feedback: {
        correct:
          "Coefficients na hydrogen da ruwa duk biyu ne, don haka rabon ɗaya zuwa ɗaya ne kuma mol huɗu suna bayar da mol huɗu.",
        incorrect:
          "Idan ka amsa takwas, ka ninka da coefficient maimakon yin amfani da rabon. Coefficient yana gaya maka rabo, ba abin da za a ninka sau biyu ba.",
      },
    },
    {
      id: "p3",
      prompt:
        "Wane nauyin carbon dioxide ake samu idan 12 g na carbon ya kone gaba ɗaya? Nauyin tsari na dangi na carbon dioxide 44 ne.",
      hint:
        "Carbon 12 g ne ga kowane mol. Nemo mol ɗin carbon, sannan ka yi amfani da C + O₂ → CO₂ don rabon.",
      answer: "44 g na carbon dioxide",
      feedback: {
        correct:
          "Gram goma sha biyu na carbon mol ɗaya ne, rabon ɗaya zuwa ɗaya ne, kuma mol ɗaya na carbon dioxide yana da nauyin gram arba'in da huɗu.",
        incorrect:
          "Duba ko ka ƙara nauyin oxygen da nauyin carbon bisa kuskure sannan ka kuma ninka. Hanyar ita ce gram zuwa mol, rabo, mol zuwa gram.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "Ɗalibi ya daidaita konewar methane a matsayin CH₄ + O₂ → CO₂ + H₂O₂. Adadin atom ɗin sun yi daidai. Ka bayyana dalilin da ya sa lissafin har yanzu yake kuskure.",
      modelAnswer:
        "Canjin subscript yana juya ruwa zuwa hydrogen peroxide. Wannan abu ne dabam. Daidaitawa ba za ta canza wane sinadari yake nan ba. Don haka tsari ya kasance H₂O. Coefficient ɗin da ke gabansa yana komawa biyu a maimakon haka. Gyaran lissafin shi ne CH₄ + 2O₂ → CO₂ + 2H₂O.",
      marking: [
        "Ya faɗi cewa subscript ɓangare ne na asalin abin kuma H₂O₂ wani sinadari ne dabam.",
        "Ya faɗi cewa coefficients ne kawai ake iya canzawa wajen daidaitawa.",
        "Ya bayar da madaidaitaccen lissafi mai coefficient biyu a gaban H₂O da O₂.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "8.8 g na propane ya kone gaba ɗaya. Wane nauyin carbon dioxide ake samu? Nauyin tsari na dangi na propane 44 ne. Na carbon dioxide kuma 44 ne.",
      modelAnswer:
        "8.8 g na propane shi ne 0.2 mol. Lissafin C₃H₈ + 5O₂ → 3CO₂ + 4H₂O yana bayar da mol uku na carbon dioxide ga kowane mol na propane, don haka ana samar da 0.6 mol na carbon dioxide. A kan 44 g ga kowane mol, wannan shi ne 26.4 g.",
      marking: [
        "Ya canza nauyin propane zuwa mol ta raba da 44.",
        "Ya yi amfani da rabon coefficient uku zuwa ɗaya daga daidaitaccen lissafi.",
        "Ya canza mol na carbon dioxide zuwa nauyi kuma ya rubuta raka'a.",
      ],
      check: {
        accepted: [
          "26.4 g", "26.4g", "26.40 g", "26.40g",
          "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.",
        ],
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Idan 32 g na methane ya kone gaba ɗaya, gram nawa na carbon dioxide za a samu? Nauyin dangi na methane 16 ne, na CO₂ kuma 44.",
      modelAnswer:
        "32 g na methane = 32 ÷ 16 = 2 mol. Lissafin CH₄ + O₂ → CO₂ + 2H₂O yana nuna rabo 1 : 1 tsakanin methane da CO₂, don haka ana samar da 2 mol na CO₂. Da 44 g ga kowane mol, nauyin shi ne 2 × 44 = 88 g.",
      marking: [
        "Ya raba nauyin methane da 16 don samun 2 mol.",
        "Ya ɗauki rabon 1 : 1 tsakanin methane da CO₂ daga daidaitaccen lissafi.",
        "Ya canza mol zuwa nauyi ya kuma rubuta 88 g.",
      ],
      check: {
        accepted: [
          "88 g", "88g", "88.0 g", "88.0g", "88",
          "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g.",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A cikin ɗaki da iska ba ta shiga sosai, injin dumama yana kona methane cikin iska kaɗan, yana samar da carbon monoxide da ruwa maimakon carbon dioxide da ruwa. Rubuta daidaitaccen lissafin konewar methane zuwa carbon monoxide. Ka bayyana dalilin da ya sa man fetur ɗaya zai iya bayar da samfuran biyu.",
      whyItTransfers:
        "Dole ɗalibin ya gina lissafi don wani aiki da ba a nuna a darasin ba, kuma ya bayyana canjin samfur ta hanyar canjin adadin abin da ke shiga. Wannan shi ne ra'ayin kiyayewa da aka yi amfani da shi a wani yanayi da ba a sani ba, wanda shi ne ainihin abin da amincin konewa yake buƙata.",
      answer:
        "2CH₄ + 3O₂ → 2CO + 4H₂O. Idan oxygen ya yi kaɗan, kowane carbon zai iya kaiwa carbon monoxide kawai maimakon carbon dioxide, don haka samfurori suna bambanta yayin da atom ɗin har yanzu ake kiyaye su.",
      marking: [
        "Ya bayar da daidaitaccen lissafi mai adadin kowane sinadari daidai a ɓangarorin biyu.",
        "Ya faɗi cewa samfuran sun dogara da nawa oxygen ya isa.",
        "Ya bayyana bambancin a kan wadatar oxygen, ba a kan canjin man fetur ba.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Daidaita: Fe + O₂ → Fe₂O₃.",
      answer: "4Fe + 3O₂ → 2Fe₂O₃",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Bayyana dalilin da ya sa ba a iya amfani da coefficients na daidaitaccen lissafi a matsayin rabon nauyi.",
      answer:
        "Suna ƙidaya barbashi ko mol, kuma barbashi dabam suna da nauyi dabam, don haka rabon nauyi ya bambanta da rabon mol sai idan abubuwan da ke cikin lissafin sun kasance daidai nauyin tsari na dangi.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "24 g na magnesium ya kone a cikin oxygen. Wane nauyin magnesium oxide zai samu? Magnesium 24 ne, magnesium oxide kuma 40.",
      answer: "Mol ɗaya na magnesium yana bayar da mol ɗaya na magnesium oxide, don haka 40 g.",
      when: "month-later",
    },
  ],

  summary: [
    "Lissafi yana daidaita atom, domin aiki yana kiyaye su.",
    "Coefficient yana canza adadi. Subscript yana canza abin da yake.",
    "Daidaitaccen lissafi rabon mol ne, ba rabon nauyi ba.",
    "Aikin lissafi yana da matakai uku: nauyi zuwa mol, rabo, mol zuwa nauyi.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Ana karanta tsari sinadari bayan sinadari tare da subscripts a matsayin kalmomi — C H huɗu — kuma ana karanta coefficients a matsayin 'kwayoyin biyu na'.",
    },
    {
      need: "low-vision",
      alternative:
        "Ana nuna lissafin manyan girma tare da coefficients da subscripts a raba su a gani, don kada a riƙa kuskuren coefficient da subscript.",
    },
    {
      need: "dyslexia",
      alternative:
        "Hanyar daidaitawa an bayar da ita cikin tsari na dindindin — carbon, sannan hydrogen, sannan oxygen — kuma ana maimaita ta a kowane misali da aka warware.",
    },
    {
      need: "colour-vision",
      alternative:
        "Tsarin barbashi yana rubuta alamar kowane atom a kan sa maimakon dogaro da launi kawai.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "An rubuta wa OpenMind.",
      reproduction: "none",
      note: "Duk bayani, misalai, ayyukan horo da jarrabawa a wannan darasi na farko ne na OpenMind.",
    },
    {
      sourceId: "gcse-chemistry-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "An ambaci iyakar darasin ne kawai a kan abin da aka wallafa na GCSE chemistry game da lissafin adadi.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "Ƙungiyar tsarin karatun OpenMind",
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
