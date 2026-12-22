import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "rounding",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, namba: kukadiria, kukadiria kwa jicho na kuweka makadirio",
    "level": "Hatua ya 2 hadi Hatua ya 3",
    "note": "Lengo limeelezwa kulingana na maudhui yaliyochapishwa ya somo; hakuna maandishi ya maelezo mahususi yaliyonakiliwa."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Kukadiria namba nzima hadi makumi, mamia au maelfu ya karibu, na desimali hadi nafasi iliyotolewa.",
      "evidence": "Mwanafunzi anakadiria 47 hadi 50 na 43 hadi 40, anakadiria 396 hadi 400 kwa mamia ya karibu, na anakadiria 0.649 hadi 0.65 kwa nafasi mbili za desimali, kila wakati akitaja safu iliyoamua hilo."
    },
    {
      "statement": "Kuchagua usahihi unaofanya kadirio kuwa muhimu kwa swali linaloulizwa.",
      "evidence": "Akiulizwa ikiwa 198 ikizidishwa kwa 41 inaweza kuwa 81,180, mwanafunzi anakadiria kwa 200 na 40 kupata 8,000 na kukataa jibu hilo kwa kuzingatia ukubwa badala ya kuhesabu upya."
    },
    {
      "statement": "Kueleza kwa nini kukadiria kunaweza kubadilisha thamani ya hesabu ya baadaye na pia namba moja.",
      "evidence": "Mwanafunzi anasema kuwa kukadiria vigawo vyote viwili kabla ya kuzidisha kunaweza kuondoa kadirio mbali na zao kamili, kwa hiyo kadirio huangalia ukubwa na siyo kuchukua nafasi ya hesabu."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Katika 4,782, namba 7 iko katika safu ipi, na ina thamani gani?",
        "answer": "Safu ya mamia, kwa hiyo 7 ina thamani ya mia saba.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Ni safu ipi ina thamani zaidi, makumi au mamia?",
        "answer": "Mamia, kwa sababu kila safu ni mara kumi ya ile iliyo upande wake wa kulia.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Uwanja wa michezo unatangaza watu wapatao elfu arobaini na nane. Mlango wa kugeuka ulihesabu 47,832. Hakuna anayesema uongo na hakuna aliyeongeza watu 168. Namba kamili ilibadilishwa na namba ya karibu ya kukadiria ya ukubwa uliotunziwa tangazo.",
    "why": "Kukadiria kunachukua nafasi ya namba kwa namba ya karibu zaidi ya usahihi uliochaguliwa. Usahihi huo ni thamani ya nafasi unayokadiria kwenda, kwa hiyo inakuja kabla ya tarakimu yoyote kusomwa. Tarakimu moja kwenda kulia kwa nafasi hiyo inaripoti umbali, na katikati kabisa ni kanuni ambayo ni lazima ikubalike."
  },
  "explanation": [
    {
      "heading": "Nafasi unayokokotoa huamua ni tarakimu ipi inayoonyesha umbali",
      "paragraphs": [
        "Kokotoa hadi makumi ya karibu inamaanisha jibu lazima liwe kizidishio cha kumi. Kwa hivyo tarakimu ya mamoja huondoka. Namba inakaa katikati ya makumi mawili yaliyo pande zote zake. Arobaini na tatu iko umbali wa tatu kutoka arobaini na saba kutoka hamsini. Arobaini ndiyo iliyo karibu zaidi, kwa hivyo 43 inakuwa 40. Tarakimu ya mamoja, 3, iko chini ya sehemu ya katikati iliyo 5.",
        "Hoja hii inajirudia katika kila usahihi. Kokotoa hadi mamia ya karibu huhifadhi safu ya mamia na kufuta yaliyobaki. Sasa tarakimu ya makumi inasema namba ilivyo mbali kutoka kila mia inayopakana nayo. Kokotoa hadi nafasi mbili za desimali huhifadhi sehemu za mia na kufuta safu zilizo baada yake. Nafasi ya tatu ya desimali basi hupima umbali huo. Tarakimu moja kamili huamua jibu. Tarakimu zote zilizo chini yake hutupiliwa mbali bila kusomwa.",
        "Kanuni inayofahamika ya 'tano au zaidi hukokotolewa juu' inategemea dhana. Inadhani kuwa namba iko katikati kamili wakati tarakimu ya uamuzi ni 5. Hamsini na tano iko umbali sawa kutoka hamsini na sitini. Kanuni inadhani kuwa tunapanda juu katika hali ya sare kama hii. Angalia pia kile kinachofuata tarakimu ya uamuzi. Katika 4,749 tarakimu ya uamuzi ni 4, kwa hivyo jibu ni 4,700. Katika 4,751 tarakimu ya uamuzi ni 5, kwa hivyo jibu ni 4,800.",
        "Kuchagua usahihi hutangulia kabla ya tarakimu yoyote kusomwa. Swali huamua usahihi upi unaofaa. Umati wa watu uwanjani ni sawa kwa kukokotolewa hadi maelfu ya karibu. Taarifa ya benki inahitaji senti kamili. Mara tu usahihi unapochaguliwa, tarakimu moja huripoti umbali. Hivyo ndivyo usahihi unavyodhibiti jibu."
      ],
      "taught": {
        "paragraphs": [
          "Usahihi ni thamani ya nafasi unayozungushia namba. Kuzungushia 4,782 kwenye mamia ya karibu kunamaanisha jibu lazima liwe kizidishio cha 100, kwa hivyo safu ya mamia ndiyo safu ya mwisho inayobaki. Namba hiyo iko kati ya 4,700 na 4,800. Tarakimu iliyo kulia mara moja ya usahihi ndiyo inayopima jirani aliye karibu: hapa tarakimu ya makumi ni 8.",
          "Tarakimu ya maamuzi ya 5 au zaidi huzungusha tarakimu inayobaki juu; 0 hadi 4 huiacha kama ilivyo. Tarakimu zote zilizo mbali zaidi upande wa kulia hutupwa bila kuathiri chaguo. Hii inafanya kazi kwa kila usahihi: kwa nafasi mbili za desimali, soma nafasi ya tatu ya desimali; kwa kumi ya karibu, soma tarakimu ya mamoja."
        ],
        "keyTerms": [
          "usahihi",
          "ya karibu",
          "thamani ya nafasi"
        ],
        "question": "Zungushia 4,782 kwenye mamia ya karibu.",
        "choices": [
          {
            "text": "4,800",
            "correct": true,
            "why": "Tarakimu ya mamia ni 7 na tarakimu ya makumi ni 8. Kwa kuwa 8 ni 5 au zaidi, zungushia juu hadi 4,800."
          },
          {
            "text": "4,700",
            "correct": false,
            "why": "Hii inasoma tarakimu isiyo sahihi. Tarakimu ya makumi 8 ndiyo inayoamua, si tarakimu ya mamoja 2."
          },
          {
            "text": "5,000",
            "correct": false,
            "why": "Hii inazungushia kwenye maelfu ya karibu, si mamia ya karibu. Tarakimu ya makumi 8 inazungushia juu mamia pekee."
          },
          {
            "text": "4,780",
            "correct": false,
            "why": "Hii inazungushia kwenye kumi ya karibu. Kwenye mamia ya karibu, jibu huishia na sufuri mbili."
          }
        ],
        "why": "Tarakimu ya makumi hukaa kulia mara moja ya nafasi ya mamia, na 8 huzungusha tarakimu ya mamia juu.",
        "rule": "Taja safu unayozungushia, soma tarakimu moja kulia kwake, na zungushia juu wakati tarakimu hiyo ni 5 au zaidi.",
        "formula": {
          "notation": "4,782 kwenye 100 ya karibu:\nhifadhi mamia: 7, soma tarakimu inayofuata: 8\n8 ≥ 5 → zungushia juu\n4,782 → 4,800\n4,749 kwenye 100 ya karibu → 4,700",
          "meaning": "Usahihi hutaja safu ya mwisho inayobaki. Tarakimu inayofuata hupima thamani jirani iliyo karibu zaidi.",
          "example": "4,782 iko umbali wa 18 kutoka 4,800 na 82 kutoka 4,700, kwa hivyo 4,800 iko karibu zaidi. Tarakimu ya makumi 8 ndiyo ripoti ya umbali huo."
        },
        "quickGo": {
          "prompt": "Zungushia 3,951 kwenye mamia ya karibu.",
          "choices": [
            {
              "text": "4,000",
              "correct": true,
              "why": "Tarakimu ya makumi ni 5, kwa hivyo tarakimu ya mamia 9 inazungushia juu. Mamia kumi hufanya elfu moja, ikiongeza na kutoa 4,000."
            },
            {
              "text": "3,900",
              "correct": false,
              "why": "Hii inapuuza tarakimu ya makumi 5 na kukata namba. Kwa kuwa 5 inazungushia juu, tarakimu ya mamia huongezeka."
            },
            {
              "text": "3,950",
              "correct": false,
              "why": "Hii inazungushia kwenye kumi ya karibu, si mamia ya karibu."
            },
            {
              "text": "3,000",
              "correct": false,
              "why": "Hii inazungushia chini kwenye maelfu ya karibu badala ya kuzungushia juu kwenye safu ya mamia."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Nusu ni chaguo, hivyo lazima likubaliwe",
      "paragraphs": [
        "Baadhi ya namba hukaa katikati kamili ya wagombea wawili. Hakuna mgombea aliye karibu zaidi, kwa hiyo jaribio la umbali haliwezi kutoa uamuzi. Watu wanakubaliana kanuni. Katika hisabati ya shule, nusu inarushwa kwenda juu. Arobaini na tano (45) ikikadiriwa hadi makumi ya karibu inakuwa hamsini (50). Kama mfano mwingine, 0.65 ikikadiriwa hadi desimali moja inakuwa 0.7. Hii ni makubaliano badala ya ukweli kuhusu namba. Makubaliano mengine yapo, na vikokotozi vinaweza kutumia mojawapo.",
        "Nusu iliamuliwa kwa makubaliano, kwa hiyo jibu lolote lazima lioneshe ni kanuni ipi iliyotumika. Hiyo pia inafafanua kwa nini kukadiria orodha kabla ya kujumlisha kunaweza kutoa jumla tofauti. Kila uamuzi wa nusu unasukuma jumla inayoendelea upande mmoja. Misukumo mingi katika mwelekeo uleule inaonekana. Jibu makini huainisha kanuni iliyotumika, na kisha msomaji anaweza kufuata matokeo."
      ],
      "taught": {
        "paragraphs": [
          "Namba iliyo katikati kabisa kati ya namba mbili inayolengwa iko karibu na zote mbili kwa umbali sawa, kwa hiyo umbali pekee hauwezi kutoa uamuzi. 0.65 iko katikati ya 0.6 na 0.7. Katika hisabati ya shule, kanuni ni kwamba namba inayotofautiana kwa usawa huzungushwa kwenda juu, kwa hiyo 0.65 katika nafasi moja ya desimali huwa 0.7. Arobaini na tano katika makumi ya karibu huwa 50.",
          "Hii ni kanuni tu, si ukweli kuhusu namba, na mifumo mingine wakati mwingine hutumia kanuni tofauti za usawa. Eleza kanuni uliyotumia. Kuzungusha namba kwenye orodha kabla ya kujumlisha pia kunaweza kubadilisha jumla, kwa sababu kila namba inayotofautiana kwa usawa husukuma jumla inayopatikana kuelekea upande uliokubaliwa."
        ],
        "keyTerms": [
          "katikati",
          "kanuni",
          "usawa"
        ],
        "question": "Ni nini 0.65 ikizungushwa katika nafasi moja ya desimali kwa mujibu wa kanuni ya kawaida ya shule?",
        "choices": [
          {
            "text": "0.7",
            "correct": true,
            "why": "0.65 iko katikati ya 0.6 na 0.7, na kanuni ya shule huzungusha usawa kwenda juu."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Hii huzungusha usawa kwenda chini. Kanuni ya shule huzungusha namba zilizoko katikati kwenda juu."
          },
          {
            "text": "0.65",
            "correct": false,
            "why": "Swali linahitaji nafasi moja ya desimali, kwa hiyo tarakimu moja pekee inaweza kubaki baada ya nukta."
          },
          {
            "text": "1.0",
            "correct": false,
            "why": "Hii siyo ya karibu zaidi na 0.65. Iko mbali zaidi kuliko 0.6 au 0.7."
          }
        ],
        "why": "Thamani iliyo katikati inahitaji kanuni ya usawa, na kanuni ya shule huizungusha kwenda juu.",
        "rule": "Namba iliyo katikati kabisa kati ya thamani mbili zilizozungushwa huzungushwa kwenda juu kwa mujibu wa kanuni ya shule, na kanuni iliyotumika inapaswa kuelezwa.",
        "formula": {
          "notation": "0.65 iko katikati ya 0.6 na 0.7\nkanuni ya shule: usawa huzungushwa kwenda juu\n0.65 → 0.7\n45 kwa makumi ya karibu → 50\n2.34 → 2.3; 2.35 → 2.4",
          "meaning": "Umbali mbili zinapokuwa sawa, kanuni ya usawa iliyokubaliwa hutoa uamuzi. Usawa huzungushwa kwenda juu kwa kanuni.",
          "example": "2.35 katika nafasi moja ya desimali iko katikati kabisa, kwa hiyo inazungushwa kwenda juu kuwa 2.4. Namba 2.34 iko chini ya katikati, kwa hiyo inabaki 2.3."
        },
        "quickGo": {
          "prompt": "Ni nini 3.45 ikizungushwa katika nafasi moja ya desimali kwa kutumia kanuni ya usawa kwenda juu?",
          "choices": [
            {
              "text": "3.5",
              "correct": true,
              "why": "3.45 iko katikati ya 3.4 na 3.5, kwa hiyo kanuni ya usawa huizungusha kwenda juu kuwa 3.5."
            },
            {
              "text": "3.4",
              "correct": false,
              "why": "Hii huzungusha usawa kwenda chini. Kwa mujibu wa kanuni ya shule thamani iliyo katikati huzungushwa kwenda juu."
            },
            {
              "text": "3.46",
              "correct": false,
              "why": "Hii ina nafasi mbili za desimali, si moja, na haijazungushwa."
            },
            {
              "text": "4.0",
              "correct": false,
              "why": "Hii inazungushwa kwenye namba nzima ya karibu, siyo kwenye nafasi moja ya desimali."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kukokotoa (rounding) ni msururu, na makadirio si majibu",
      "paragraphs": [
        "Tarakimu moja iliyokokotolewa inaweza kulazimisha kila tarakimu iliyo juu yake kubadilika. Chukua 9.96 iliyokokotolewa hadi nafasi moja ya desimali. Tarakimu ya mia, 6, inasukuma safu ya kumi kutoka tisa hadi kumi. Kumi katika safu ya kumi inapeleka thamani kwenye safu ya mamoja. Kwa hivyo jibu ni 10.0, si 9.10. Upelekaji huu unafanya kazi kama vile kujumlisha kwa safu. Hiyo ndiyo sababu jibu linaweza kupata tarakimu moja zaidi.",
        "Makadirio yaliyofanywa kutoka kwa thamani zilizokokotolewa yanatoa ukubwa tu. Hayachukui nafasi ya thamani kamili kamwe. Mia mbili mara arobaini ni elfu nane. Matokeo kama 81,180 ni ya ukubwa usio sahihi, kwa hivyo kuna kosa limetokea mahali fulani. Hata hivyo, matokeo kama 8,118 pia yanafuata ukubwa uleule. Kuzidisha kamili ndiko pekee kunakoweza kuamua kati yao. Makadirio yanaweza kukataa jibu. Hayawezi kuthibitisha moja.",
        "Ukaguzi huohuo unafanya kazi kwa tofauti au kiasi cha mgawanyo. Kokotoa namba zote mbili hadi ukubwa rahisi, kisha fanya hesabu hiyo rahisi. Duka hutumia hii kubaini jumla isiyo sahihi ya pesa haraka. Kumbuka kuwa makadirio yanaripoti ukubwa tu. Andika matokeo kamili kama jibu."
      ],
      "taught": {
        "paragraphs": [
          "Kukokotoa tarakimu moja kwenda juu kunaweza kuhamisha thamani kwenye safu ya kushoto kwake. Katika 9.96 kwa nafasi moja ya desimali, tarakimu ya 6 katika sehemu ya mia inaupandisha tarakimu 9 ya sehemu ya kumi hadi kuwa 10. Sehemu kumi hizo huhamia kwenye safu ya mamoja, kwa hiyo jibu ni 10.0, si 9.10. Weka nafasi za desimali zilizotajwa kwa sababu sufuri hiyo inaonyesha usahihi uliotakiwa.",
          "Kadirio hubadilisha namba na kuweka zile zilizokotolewa, kwa hiyo linaonyesha ukubwa pekee. Linaweza kukataa jibu lenye ukubwa usio sahihi, lakini haliwezi kuthibitisha tarakimu sahihi. Kwa 412 × 19, 400 × 20 = 8,000 inakataa 81,200, ingawa 7,940 pia ina ukubwa sahihi. Hesabu kamili pekee ndiyo huamua kati ya majibu yanayowezekana."
        ],
        "keyTerms": [
          "hamisha",
          "kadiria"
        ],
        "question": "Ni nini 9.96 ikikokotolewa hadi nafasi moja ya desimali?",
        "choices": [
          {
            "text": "10.0",
            "correct": true,
            "why": "Tarakimu 6 katika sehemu ya mia inaupandisha tarakimu 9 ya sehemu ya kumi. Hii inahamisha moja nzima, kwa hiyo 9.96 inakuwa 10.0."
          },
          {
            "text": "9.10",
            "correct": false,
            "why": "Safu moja ya desimali haiwezi kubeba 10. Sehemu kumi hizo huhamia kwenye safu ya mamoja na kufanya 10.0."
          },
          {
            "text": "9.9",
            "correct": false,
            "why": "Hii inakokotolewa kwenda chini. Tarakimu ya 6 katika sehemu ya mia ni 5 au zaidi, kwa hiyo tarakimu ya sehemu ya kumi inakokotolewa kwenda juu."
          },
          {
            "text": "10.96",
            "correct": false,
            "why": "Hii inakokotolewa hadi namba nzima lakini inaacha tarakimu za zamani za desimali. Nafasi moja ya desimali huacha safu ya sehemu ya kumi pekee."
          }
        ],
        "why": "Sehemu kumi huhamia kwenye safu ya mamoja, na nafasi ya sehemu ya kumi huonyeshwa kama 0 ili kudumisha nafasi moja ya desimali.",
        "rule": "Wakati kukokotoa kwenda juu kunafanya tarakimu kuwa 10, hamisha thamani kwenye safu inayofuata kushoto na uweke sufuri katika nafasi iliyokotolewa.",
        "formula": {
          "notation": "9.96 hadi nafasi 1 ya desimali\ntarakimu 6 ya sehemu ya mia inaupandisha 9\n9.9 + 0.1 = 10.0\nkadirio: 412 × 19 ≈ 400 × 20 = 8,000",
          "meaning": "Tarakimu iliyokotolewa inafikia kumi na kuhamisha thamani kwenda kushoto. Kadirio linaonyesha ukubwa lakini si tarakimu sahihi.",
          "example": "Zao kamili la 412 × 19 ni 7,828, ambalo linaendana na kadirio la 8,000. Jibu la 78,280 ni kubwa mara kumi na linakataliwa."
        },
        "quickGo": {
          "prompt": "Kadirio linatoa 298 × 41 ≈ 300 × 40 = 12,000. Ni matokeo yapi hayawezekani?",
          "choices": [
            {
              "text": "121,770",
              "correct": true,
              "why": "Hii ni takriban mara kumi ya 12,000, kwa hiyo ukubwa wake ni mkubwa zaidi kuliko unavyoruhusiwa na kadirio."
            },
            {
              "text": "12,177",
              "correct": false,
              "why": "Hii inakaribiana na 12,000, kwa hiyo ina ukubwa unaokubalika. Kadirio haliwezi kuikataa."
            },
            {
              "text": "11,800",
              "correct": false,
              "why": "Hii inakaribiana na 12,000 na ina ukubwa sahihi. Kadirio haliwezi kuthibitisha au kukataa kwa kutumia ukubwa pekee."
            },
            {
              "text": "12,500",
              "correct": false,
              "why": "Hii ni kidogo juu ya 12,000, ambayo ni ukubwa unaokubalika kwa zao hilo."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Orodha inaonyesha 47 ikiwa imerushwa hadi 50, 396 ikiwa imerushwa hadi 400, na 0.649 ikiwa imerushwa hadi 0.65 katika nafasi mbili za desimali, kila moja hadi nafasi ya karibu iliyotajwa.",
      "notation": "47 → 50 (makumi ya karibu) · 396 → 400 (mamia ya karibu) · 0.649 → 0.65 (nafasi 2 za desimali)",
      "caption": "Usahihi huchaguliwa kwanza. Huamua ni tarakimu ipi inayopima umbali hadi thamani mbili za karibu. Rusha 47 hadi makumi ya karibu na tarakimu ya mamoja huamua. Rusha 0.649 hadi nafasi mbili za desimali na nafasi ya tatu huamua."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "Mstari wa namba unaonyesha 47 kati ya 40 na 50. Iko karibu na 50, kwa hivyo kurusha hadi makumi ya karibu kunatoa 50.",
      "notation": "40 — 45 — 47 — 50",
      "caption": "Arobaini na saba iko umbali wa tatu kutoka hamsini na saba kutoka arobaini. Makumi ya karibu ni hamsini, kwa hivyo inarushwa juu. Alama ya nusu njia katika arobaini na tano ndiyo mpaka unaotajwa na kanuni ya 5. Namba iliyo upande wa kushoto wa alama hiyo inarushwa chini badala yake.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 40,
          "max": 50,
          "ticks": [
            {
              "value": 45,
              "label": "45 nusu njia"
            }
          ],
          "marks": [
            {
              "value": 40,
              "label": "40",
              "tone": "muted"
            },
            {
              "value": 47,
              "label": "47"
            },
            {
              "value": 50,
              "label": "50",
              "tone": "muted"
            }
          ]
        },
        "caption": "47 ikaa hatua tatu kutoka 50 na saba kutoka 40, na alama katika 45 huashiria mpaka wa nusu njia unaotajwa na kanuni. Kwa sababu 47 iko kulia kwa mpaka huo inarushwa juu hadi 50, si chini hadi 40; umbali hadi kila mwisho ndio unaofanya chaguo."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "Picha inaonyesha makumi 4 na kaunta 7 huru. Saba iko karibu na safu kamili ya kumi, kwa hivyo kurusha hadi makumi ya karibu kunatoa makumi 5.",
      "notation": "makumi 4 + 7 huru → makumi 5",
      "caption": "Kaunta 7 huru ikaa karibu na safu kamili ya kumi. Ziko mbali zaidi na safu tupu. Huo ndio mtihani wa umbali uliopigwa kama picha. Kaunta huru za 5 au zaidi hukamilisha safu inayofuata, na 4 au chini hubaki nyuma."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Rusha 4,782 hadi mamia ya karibu.",
      "steps": [
        {
          "move": "Taja safu inayorushwa. Hiyo ni safu ya mamia, ambapo 7 ikaa.",
          "why": "Usahihi hutaja safu ya mwisho inayobaki. Kila safu iliyo kulia kwake huondolewa. Kwa hivyo taja safu kabla hujaamua."
        },
        {
          "move": "Soma tarakimu iliyo kulia kwake. Hiyo ni tarakimu ya makumi, ambayo ni 8.",
          "why": "Tarakimu hiyo huripoti umbali hadi mamia jirani. Ndiyo tarakimu pekee inayoweza kubadilisha jibu."
        },
        {
          "move": "8 ni tano au zaidi, kwa hivyo mamia huongezeka na mengine huondolewa. Jibu ni 4,800.",
          "why": "4,782 iko umbali wa kumi na nane kutoka 4,800 na themanini na mbili kutoka 4,700. 8 ndiyo inayokwambia 4,800 iko karibu."
        }
      ],
      "answer": "4,800"
    },
    {
      "id": "w2",
      "prompt": "Rusha 0.649 hadi nafasi mbili za desimali, na sema kwa nini jibu linahitaji nafasi ya tatu.",
      "steps": [
        {
          "move": "Weka safu mbili baada ya nukta. Tarakimu ya sehemu ya mia ni ya mwisho kubaki.",
          "why": "Nafasi mbili za desimali inamaanisha sehemu ya kumi na sehemu ya mia. Kutaja safu inayobaki husimamisha kurusha kusikotua kwenye tarakimu sahihi."
        },
        {
          "move": "Soma nafasi ya tatu ya desimali, ambayo ni 9. Hiyo ni tano au zaidi, kwa hivyo sehemu ya mia huongezeka kwa moja.",
          "why": "9 hupima umbali hadi sehemu ya mia jirani. Namba iko karibu na 0.65 kuliko 0.64."
        },
        {
          "move": "Andika 0.65, ikiwa na nafasi mbili za desimali na bila tarakimu za ziada.",
          "why": "Nafasi ya tatu ingedai usahihi ambao kurusha kumeuondoa. Jibu hutoa usahihi ulioombwa tu."
        }
      ],
      "answer": "0.65"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tarakimu ya mwisho ya namba huamua kama utarusha juu.",
      "whyItFails": "Tarakimu ya mwisho hupima umbali kwa safu iliyo kushoto kwake pekee. Rusha 4,782 hadi mamia ya karibu kwa kusoma 2 na utapata 4,700. Hiyo iko umbali wa themanini na mbili. 4,800 iko umbali wa kumi na nane tu. Tarakimu inayojali ikaa kulia tu kwa usahihi. Tarakimu ya mwisho haifanyi hivyo kamwe.",
      "correction": "Taja safu unayorusha kwanza. Kisha soma tarakimu moja iliyo kulia kwake. Kila tarakimu iliyo mbali zaidi kulia huondolewa bila kutazamwa. Hakuna yoyote inayoweza kubadilisha jirani aliye karibu.",
      "contrast": {
        "wrong": "4,782 hadi mamia ya karibu ni 4,700, ikiamuliwa na 2 ya mwisho",
        "right": "4,782 hadi mamia ya karibu ni 4,800, ikiamuliwa na 8 katika safu ya makumi"
      }
    },
    {
      "id": "m2",
      "belief": "Kadirio lililo karibu na jibu lako linathibitisha jibu ni sahihi.",
      "whyItFails": "Kurusha hubadilisha namba kabla ya hesabu. Kwa hivyo kadirio husema ukubwa, si ukaguzi wa tarakimu. Mia mbili mara arobaini ni elfu nane. Zote 8,118 na 7,940 hulingana na ukubwa huo, na angalau moja ndiyo zao. Kadirio linaweza kukataa ukubwa usio sahihi. Haliwezi kuthibitisha ulio sahihi.",
      "correction": "Tumia kadirio kukataa majibu ya ukubwa usio sahihi. Kisha fanya hesabu kamili. Ikague kwa njia nyingine, kwa njia ya pili au kwa kufanya kazi nyuma. Makubaliano katika ukubwa yanahitajika, na hayatoshi.",
      "contrast": {
        "wrong": "198 × 41 ≈ 8,000, kwa hivyo 8,118 lazima iwe sahihi",
        "right": "198 × 41 ≈ 8,000, ambayo huondoa 81,180 lakini huacha tarakimu kwa hesabu kamili"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Rusha 3,951 hadi mamia ya karibu.",
      "hint": "Tafuta tarakimu ya mamia kwanza. Kisha soma tarakimu iliyo kulia kwake pekee.",
      "answer": "4,000, kwa sababu tarakimu ya makumi 5 hurusha mamia juu na ongezeko hufika maelfu",
      "feedback": {
        "correct": "Ulifuata ongezeko. Hapo ndipo aina hii ya swali inapokosewa mara nyingi.",
        "incorrect": "Tarakimu ya mamia ni 9. Kurusha juu kunafanya mamia kumi, na hiyo huongezeka hadi maelfu."
      }
    },
    {
      "id": "p2",
      "prompt": "Rusha 6.487 hadi nafasi mbili za desimali.",
      "hint": "Taja safu inayobaki. Kisha soma tarakimu iliyo moja kwa moja baada yake.",
      "answer": "6.49, kwa sababu nafasi ya tatu ya desimali ni 7",
      "feedback": {
        "correct": "Nafasi mbili zimebaki, na ya tatu imeamua jibu.",
        "incorrect": "Tarakimu ya sehemu ya mia ni 8 na tarakimu inayofuata ni 7. Kwa hivyo sehemu ya mia huongezeka hadi 9."
      }
    },
    {
      "id": "p3",
      "prompt": "Kadiria 397 × 21. Sema kama 8,337 inawezekana.",
      "hint": "Rusha 397 hadi 400 na 21 hadi 20. Zidisha hizo badala yake.",
      "answer": "Takriban 8,000, kwa hivyo 8,337 inawezekana lakini kadirio haliwezi kulithibitisha",
      "feedback": {
        "correct": "Ulitumia kadirio kwa kile kinachoweza kufanya, na si zaidi.",
        "incorrect": "Mia nne mara ishirini ni elfu nane. Jibu karibu na elfu nane linawezekana, na halijathibitishwa."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Kadiria 0.649 kwenye nafasi mbili za desimali.",
      "modelAnswer": "0.65",
      "marking": [
        "Inaweka nafasi mbili kamili za desimali katika jibu.",
        "Inakadiria tarakimu ya mia juu kwa sababu tarakimu ya tatu ya desimali ni 9.",
        "Inakataa 0.650 kama jibu la nafasi tatu za desimali, hata kama lina thamani sawa na 0.65, kwa sababu halionyeshi usahihi ulioulizwa."
      ],
      "check": {
        "accepted": [
          "0.65",
          ".65"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anakadiria 4,782 kufikia mamia ya karibu na anaandika 4,700, akielezea kuwa tarakimu ya mwisho ni 2 kwa hivyo namba inakadiria kwenda chini. Elezea nini kimeenda vibaya.",
      "modelAnswer": "Waliangalia tarakimu ya mwisho badala ya tarakimu iliyo mara moja kulia kwa safu ya mamia. Kukadiria kufikia mamia ya karibu kunahifadhi mamia na kufuta makumi na mamoja, kwa hivyo tarakimu ya makumi, ambayo ni 8, ndiyo inaamua: 4,782 ni kumi na nane kutoka 4,800 na themanini na mbili kutoka 4,700, kwa hivyo 4,800 iko karibu zaidi. 2 inapuuzwa na haishauriwi kamwe.",
      "marking": [
        "Inatambua kuwa tarakimu isiyo sahihi ilitumika kuamua.",
        "Inataja tarakimu ya makumi kama ile inayoripoti umbali.",
        "Inatoa 4,800 na kuiunga mkono kwa umbali wa kila mia jirani."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anataka makadirio ya haraka ya 48 × 21. Je, mwanafunzi anapaswa kukadiria namba zote mbili kufikia makumi ya karibu au kufikia mamia ya karibu? Elezea ni chaguo gani linalotoa makadirio muhimu zaidi na kwa nini.",
      "modelAnswer": "Kadiria zote mbili kufikia makumi ya karibu: 48 inakuwa 50 na 21 inakuwa 20, ikitoa 50 × 20 = 1,000. Hii iko karibu na jibu kamili la 1,008 na inahifadhi ukubwa wa vigawo vyote viwili. Kukadiria kufikia mamia ya karibu kungetoa 0 × 0 = 0 kwa 48 na 21, jambo ambalo linaharibu makadirio. Usahihi lazima ulingane na ukubwa wa namba na madhumuni ya makadirio.",
      "marking": [
        "Inachagua makumi ya karibu badala ya mamia ya karibu.",
        "Inatoa makadirio ya 50 × 20 = 1,000 (au thamani sawa sahihi).",
        "Inaelezea kuwa kukadiria namba hizi kufikia mamia kunapoteza ukubwa wake na kufanya makadirio kutokuwa na manufaa."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anakadiria 2.49 hadi 2.5 na kisha kuzidisha kwa 4, akipata 10. Zao kamili ni 9.96. Elezea kwa nini hesabu iliyokadiriwa ni kubwa zaidi. Eleza ikiwa makadirio bado yana manufaa.",
      "modelAnswer": "2.49 ilikadiriwa kwenda juu hadi 2.5, kwa hivyo kigawo kilichokadiriwa ni kikubwa kuliko kigawo kamili. Kuzidisha kwa 4 kunahifadhi ongezeko hilo, ikitoa 10 badala ya 9.96. Tofauti ni 0.04, ambayo ni ndogo, kwa hivyo makadirio yana manufaa kwa kuangalia ukubwa wa jibu, lakini hayapaswi kuripotiwa kama zao kamili. Kukadiria kunabadilisha thamani ya hesabu ya baadaye, sio tu muonekano wa namba.",
      "marking": [
        "Inatambua kuwa 2.49 ilikadiriwa kwenda juu, kwa hivyo kigawo kilichokadiriwa ni kikubwa zaidi.",
        "Inaelezea kuwa ongezeko hilo linaingizwa katika zao, ikitoa 10 badala ya 9.96.",
        "Inasema kuwa makadirio yana manufaa kwa kuangalia ukubwa lakini si jibu kamili."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Shirika la kutoa misaada linaripoti kuwa watu 12,847 walihudhuria hafla, na gazeti linachapisha 'kama 13,000'. Gazeti la pili linachapisha 'kama 12,800'. Zote zimekadiriwa kutoka hesabu ile ile. Elezea usahihi ambao kila gazeti lilichagua. Sema ni lipi lenye manufaa zaidi kwa msomaji anayeangalia uwanja wa viti 13,000.",
      "whyItTransfers": "Mwanafunzi anapaswa kuchagua usahihi kwa madhumuni badala ya kwa namba, na kuhalalisha ukadiriaji mmoja kuwa na manufaa zaidi kuliko mwingine. Hukumu hiyo ndiyo ujuzi, na haionekani katika zoezi la kukadiria.",
      "answer": "Gazeti la kwanza lilidiri kufikia maelfu ya karibu na la pili kufikia mamia ya karibu. Kwa swali la uwanja, maelfu ya karibu yana manufaa zaidi, kwa sababu ulinganisho ni dhidi ya uwezo wa kama elfu kumi na tatu na 13,000 inajibu hilo moja kwa moja.",
      "marking": [
        "Inataja usahihi ambao kila gazeti lilitumia.",
        "Inaunganisha chaguo la usahihi na swali ambalo msomaji anauliza.",
        "Inahalalisha chaguo moja badala ya kutangaza zote kuwa nzuri sawa."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Kadiria 47 kufikia makumi ya karibu.",
      "answer": "50, kwa sababu iko tatu kutoka hamsini na saba kutoka arobaini.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Kadiria 9.96 kufikia nafasi moja ya desimali.",
      "answer": "10.0, kwa sababu kukadiria desimali kwenda juu kunaongeza kwenye mamoja.",
      "when": "month-later"
    },
    {
      "id": "x3",
      "prompt": "Kadiria 3,847 kufikia mamia ya karibu na kufikia makumi ya karibu. Elezea kwa nini majibu yanatofautiana.",
      "answer": "Kufikia mamia ya karibu ni 3,800, kwa sababu tarakimu ya makumi ni 4. Kufikia makumi ya karibu ni 3,850, kwa sababu tarakimu ya mamoja ni 7. Usahihi unabadilisha tarakimu inayoamua.",
      "when": "week-later"
    }
  ],
  "summary": [
    "Je, unaweza kuchagua usahihi na kusoma tu tarakimu inayoamua?",
    "Je, unaweza kuelezea kwa nini thamani za katikati zinahitaji makubaliano?",
    "Je, unaweza kushughulikia kubeba kwa makadirio na kutumia makadirio kukataa ukubwa usio sahihi?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Safu iliyokadiriwa na tarakimu inayoamua zinatangazwa kwa jina, kwa hivyo uamuzi unapatikana bila kuona ni tarakimu ipi iko karibu."
    },
    {
      "need": "dyslexia",
      "alternative": "Namba zinaonyeshwa na vichwa vya safu na tarakimu inayoamua imewekwa kwenye kisanduku, kwa hivyo nafasi inayosomwa inaonekana badala ya kuhitimishwa."
    },
    {
      "need": "colour-vision",
      "alternative": "Tarakimu inayoamua imewekwa alama kwa kisanduku na lebo, kamwe si kwa rangi pekee."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Imeandikwa kwa ajili ya OpenMind.",
      "reproduction": "none",
      "note": "Maelezo yote, mifano, mazoezi na tathmini katika somo hili ni asilia kwa OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Upeo uliotajwa dhidi ya maudhui ya somo la hisabati la GCSE yaliyochapishwa kwa namba.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Timu ya mtaala ya OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "sw",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Swahili teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const SWAHILI_TITLE = "Kukadiria na kuweka makadirio";
