import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (ha). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const HAUSA_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "standard-form",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Lissafin GCSE, lamba: tsarin lamba (standard form), sauya lambobi daga tsarin yau da kullum zuwa tsarin lamba, kwatanta girma, da kuma lissafi da lambobi a tsarin lamba",
    "level": "Matakin Key Stage 3 zuwa GCSE",
    "note": "An kiyasta wannan tsarin bisa ga abubuwan da aka buga na karatun lissafin GCSE. Duk bayani, misalai, ayyukan motsa jiki, jarrabawa da aikin ba da bayanai na asali ne. Babu wani ɓangare na bayanan koyarwa, littattafan karatu ko tambayoyin jarrabawa da aka sake bugawa."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Rubuta babban lamba ko ƙaramin lamba a cikin tsarin lamba kuma ka bayyana alamar maɗaukaki (exponent) daga inda digo (decimal point) ya motsa.",
      "evidence": "Dalibi ya rubuta 3,600,000 a matsayin 3.6 × 10⁶ kuma 0.00042 a matsayin 4.2 × 10⁻⁴, yana bayyana cewa motsa digo wurare shida zuwa hagu yana ba da maɗaukaki mai kyau, kuma wurare huɗu zuwa dama yana ba da maɗaukaki mara kyau."
    },
    {
      "statement": "Sauya lamba daga tsarin lamba zuwa tsarin yau da kullum ba tare da ɓata ko ƙirƙiro sifiri ba.",
      "evidence": "Dalibi ya rubuta 5.08 × 10³ a matsayin 5,080 kuma 2.7 × 10⁻² a matsayin 0.027, yana jera lambobin daga ɓangaren da ke ninka mai canji (coefficient) maimakon kiyasta sifiri da zato."
    },
    {
      "statement": "Ninka da raba lambobi a cikin tsarin lamba ta hanyar haɗa ɓangarorin da ke ninka mai canji da kuma amfani da dokokin maɗaukaki (index laws) ga ikon goma.",
      "evidence": "Dalibi ya lissafa (3 × 10⁵) × (4 × 10⁻²) a matsayin 1.2 × 10⁴ kuma (6 × 10⁷) ÷ (3 × 10³) a matsayin 2 × 10⁴, yana daidaita ɓangaren da ke ninka mai canji lokacin da ya fita daga kewayon 1 zuwa 10."
    },
    {
      "statement": "Kwatanta lambobi biyu a cikin tsarin lamba ta hanyar tsarin girmansu, da kuma amfani da wannan kwatance don yanke hukunci game da da'awar girma.",
      "evidence": "Dalibi ya bayyana cewa 3.4 × 10⁴ ya ninka 3.4 × 10³ sau goma saboda maɗaukakan sun bambanta da ɗaya, ba tare da faɗaɗa kowace lamba ba."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro",
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "A cikin lamba 4072, menene 4 yake wakilta, kuma menene 7 yake wakilta?",
        "answer": "Lamba 4 tana wakiltar dubu huɗu, saboda tana wurare huɗu zuwa hagu na rukunin ɗaya-ɗaya. Lamba 7 tana wakiltar goma bakwai, saboda tana wuri ɗaya zuwa hagu na rukunin ɗaya-ɗaya. Motsa wuri ɗaya zuwa hagu yana ninka darajar lamba sau goma.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Menene 10³ × 10², kuma me ke faruwa da maɗaukaka lokacin da aka ninka tushe guda?",
        "answer": "10³ × 10² = 10⁵. Maɗaukakan suna taruwa saboda kashi na farko yana ba da goma guda uku kuma kashi na biyu yana ba da ƙarin guda biyu, wanda ke ba da jumlar goma biyar da aka ninka tare.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "Menene 10⁻² a matsayin juzu'i, kuma me ya sa maɗaukaki mara kyau yake samar da juzu'i maimakon lamba mara kyau?",
        "answer": "10⁻² = 1 ÷ 10² = 1/100. Maɗaukaki mara kyau yana nuna raba lambar da adadin goma, ba lamba mara kyau ba; sakamakon yana da kyau kuma ya fi ɗaya ƙanƙanta.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Rana tana kusan 150,000,000 km daga Duniya. Gashin ɗan adam yana kusan 0.00007 m a faɗi. Ta yaya za ka rubuta duka biyun da ɓangare guda na ninka mai canji (coefficient) da ikon goma?",
    "why": "Kimiyya tana amfani da girmantawa da suka bambanta da ikon goma da dama, inda ɓata sifiri ɗaya kan sauya amsar sau goma. Tsarin lamba (standard form) yana ajiye lambobi a ɓangaren da ke ninka mai canji kuma yana rubuta girmanta a matsayin ikon goma."
  },
  "explanation": [
    {
      "heading": "Lambar da ke ninka mai canji tana ɗauke da lambobi; maɗaukaki yana ɗauke da girma",
      "paragraphs": [
        "Lamba tana cikin yanayin da aka tsara (standard form) idan tana kama da A × 10ⁿ. A ya zama daga 1 zuwa ƙasa da 10. n ya zama lamba cikakkiya. A yana ɗauke da lambobi, shi kuma 10ⁿ yana ɗauke da girman lambar. Lambobin 3,600,000 su ne 3 da 6, don haka A shi ne 3.6. A cikin 3.6, digo yana bayan 6. A cikin 3,600,000 yana wurare shida zuwa dama. Matsar da shi wurare shida zuwa hagu za ka samu 3.6. Don haka 3,600,000 daidai yake da 3.6 × 10⁶. Maɗaukaki tabbatacce ne (positive) saboda lambar ta fi 3.6 girma.",
        "Lamba da ta fi ɗaya ƙanƙanta tana motsi zuwa ɗaya gefen. Lamba ta farko da ba sifili ba a cikin 0.00042 ita ce 4. Dole digo ya motsa wurare huɗu zuwa dama domin ya zauna a bayansa, hakan zai ba da 4.2. Yanzu lambar da ke ninka mai canji ta fi ainihin lambar girma. Maɗaukakin goma dole ya sa ta ƙara ƙanƙanta: 4.2 × 10⁻⁴. Maɗaukaki mara tabo (negative exponent) ba lamba ba ce mara tabo (negative value). Yana nuna raba lambar da goma sau huɗu. Don haka 4.2 × 10⁻⁴ lamba ce tabbatacciya (positive), yayin da −4.2 × 10⁴ take mara tabo (negative).",
        "Zangon 1 ≤ A < 10 yana sa yanayin ya zama na musamman. In ba don shi ba, 36 × 10⁵ da 0.36 × 10⁷ duka za su dace. Yawan abu ɗaya zai iya samun amsoshi biyu da suke da bambancin kama. Sanya A tsakanin 1 da 10 yana ba kowace lamba da ba sifili ba yanayi ɗaya na musamman. Sifili shi ne keɓantacce. Ba shi da lamba ta farko da ba sifili ba, don haka ana rubuta shi a matsayin 0."
      ],
      "taught": {
        "paragraphs": [
          "Lamba tana cikin 'standard form' (tsarin lissafi na asali) idan aka rubuta ta a matsayin A × 10ⁿ, inda A yake tsakanin 1 zuwa ƙasa da 10, kuma n lamba ce cikakkiya. Lambar da ke ninka mai canji A tana ɗauke da lambobi, yayin da 10ⁿ yake nuna girman lambar. Lambobin 3,600,000 su ne 3 da 6, don haka A shi ne 3.6; digo ya motsa wurare shida zuwa hagu, wanda ya ba mu 3.6 × 10⁶. Maɗaukaki (exponent) yana da alamar ƙari (+) saboda lambar ta fi 3.6 girma.",
          "Lamba ƙarama fiye da ɗaya tana motsa digo zuwa ɗaya bangaren. A cikin 0.00042, lamba ta farko da ba sifili ba ita ce 4, kuma digo ya motsa wurare huɗu zuwa dama don ba da 4.2, don haka lambar ita ce 4.2 × 10⁻⁴. Maɗaukaki mai alamar ragi (negative exponent) yana nuna raba lambar da goma-goma; ba ya sa lambar ta zama mara ƙima (negative value). Rukunin 1 ≤ A < 10 yana sa wannan tsari ya zama na musamman, ban da sifili, wanda ake rubuta shi a matsayin 0."
        ],
        "keyTerms": [
          "tsarin lissafi na asali (standard form)",
          "lambar da ke ninka mai canji (coefficient)",
          "maɗaukaki (exponent)"
        ],
        "question": "Wace lamba ce aka rubuta cikin tsarin lissafi na asali?",
        "choices": [
          {
            "text": "3.6 × 10⁶",
            "correct": true,
            "why": "Lambar da ke ninka mai canji 3.6 tana tsakanin 1 da 10 kuma maɗaukaki 6 lamba ce cikakkiya, don haka wannan shi ne tsarin lissafi na asali."
          },
          {
            "text": "36 × 10⁵",
            "correct": false,
            "why": "36 ba ƙarami ba ne fiye da 10. Raba lambar da ke ninka mai canji da 10 da kuma ƙara 1 ga maɗaukaki zai ba da 3.6 × 10⁶."
          },
          {
            "text": "0.36 × 10⁷",
            "correct": false,
            "why": "0.36 ƙarami ne fiye da 1. Ninka shi da 10 da kuma rage maɗaukaki da 1 zai ba da 3.6 × 10⁶."
          },
          {
            "text": "10 × 10⁶",
            "correct": false,
            "why": "10 ba ƙarami ba ne fiye da 10. Dole ne lambar da ke ninka mai canji ta kasance 1 ≤ A < 10, don haka a rubuta 1 × 10⁷."
          }
        ],
        "why": "Tsarin lissafi na asali yana bukatar lamba daga 1 har zuwa amma ba tare da 10 ba, don haka 3.6 × 10⁶ ne kawai ya cika sharaɗin.",
        "rule": "Lamba tana cikin tsarin lissafi na asali idan aka rubuta ta a matsayin A × 10ⁿ tare da 1 ≤ A < 10 kuma n lamba ce cikakkiya.",
        "formula": {
          "notation": "3,600,000 = 3.6 × 10⁶\n0.00042 = 4.2 × 10⁻⁴\nrukuni: 1 ≤ A < 10\n−4.2 × 10⁴ mara ƙima ce, yayin da 4.2 × 10⁻⁴ take da ƙima",
          "meaning": "Lambar da ke ninka mai canji tana kiyaye lambobin tsakanin 1 da 10. Maɗaukaki mai alamar ƙari yana sa lambar ta fi girma; maɗaukaki mai alamar ragi yana sa ta zama ƙarama fiye da lambar da ke ninka mai canji.",
          "example": "Motsa digo zuwa hagu daga 3,600,000 zuwa 3.6 yana ɗaukar wurare shida, don haka maɗaukaki shi ne +6. Motsa shi zuwa dama daga 0.00042 zuwa 4.2 yana ɗaukar wurare huɗu, don haka maɗaukaki shi ne −4."
        },
        "quickGo": {
          "prompt": "Rubuta 0.00063 cikin tsarin lissafi na asali.",
          "choices": [
            {
              "text": "6.3 × 10⁻⁴",
              "correct": true,
              "why": "Sanya digo bayan lamba ta farko da ba sifili ba, 6, wanda zai ba da 6.3. Ya motsa wurare huɗu zuwa dama, don haka maɗaukaki shi ne −4."
            },
            {
              "text": "6.3 × 10⁻³",
              "correct": false,
              "why": "Digo ya motsa wurare huɗu daga 0.00063 zuwa 6.3, ba uku ba. Maɗaukaki shi ne −4."
            },
            {
              "text": "63 × 10⁻⁵",
              "correct": false,
              "why": "63 ba ƙarami ba ne fiye da 10, don haka wannan ba tsarin lissafi na asali ba ne. Yana daidai da 6.3 × 10⁻⁴."
            },
            {
              "text": "6.3 × 10⁴",
              "correct": false,
              "why": "Lambar asali ƙarama ce fiye da 1, don haka dole maɗaukaki ya zama mai alamar ragi: 6.3 × 10⁻⁴."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Koma wa ainihin lamba yana nufin motsa lambobi ne, ba ƙidaya sifiri ba",
      "paragraphs": [
        "A mayar da 5.08 × 10³ zuwa ainihin lambar da aka saba amfani da ita. Ka matsar da digo wurare uku zuwa dama: 5.08, 50.8, 508, sannan 5080. Lambobi 5, 0 da 8 suna nan a tsarin da suke. Digo ne kawai yake motsawa. Amsar ita ce 5,080, ba 508,000 ba kuma ba 5,008 ba. Kuskure yana faruwa ne idan aka dogara da ƙidaya sifiri da ido. Wataƙila lambar da ke ninka mai canji (coefficient) tana ɗauke da sifiri tun a farko. Madadin haka, ka sa lambobin daga lambar da ke ninka mai canji (coefficient).",
        "Idan maɗaukaki (exponent) ba shi da ƙima (negative), ana matsar da digo zuwa hagu. Don 2.7 × 10⁻², ka matsar da digo wurare biyu zuwa hagu: 0.27, sannan 0.027. Sifirin da ke gaban digo ba muhimmiyar lamba ba ce. Yana nuna inda digo yake ne kawai. Dokar iri ɗaya ce ga kowane lamba da ke ninka mai canji (coefficient). Maɗaukaki (exponent) yana nuna adadin wuraren da za a motsa. Alamar sa kuma tana nuna alkibla. Ka rubuta matakin tsakiya sau ɗaya don gudun kuskuren matsar da digo fiye da kima.",
        "Ka bincika girman amsar gwargwadon maɗaukaki (exponent). Maɗaukaki mai ƙima (positive) yana bayar da lamba wadda girmanta ya kai akalla girmanta kamar na lambar da ke ninka mai canji (coefficient). Maɗaukaki mara ƙima (negative) yana bayar da lamba wadda ta fi ɗaya ƙanƙanta. Idan 2.7 × 10⁻² ya ba da 270, to alkiblar da ka bi ba daidai ba ce. Wataƙila lambobin daidai suke. Binciken yana ɗaukar daƙiƙa ɗaya ne kuma yana gano abin da sifiroyi masu yawa suke ɓoyewa."
      ],
      "taught": {
        "paragraphs": [
          "Don canza 5.08 × 10³ zuwa lamba ta yau da kullun, a matsar da digo wurare uku zuwa dama: 5.08, 50.8, 508, sannan 5,080. Lambobi 5, 0 da 8 suna nan a jere; digo ne kawai yake motsawa. ɓangaren farko na iya ɗauke da sifili, don haka a ajiye lambobin maimakon kirga sifiloli.",
          "Idan maɗaukaki ba shi da ƙima (negative), ana matsar da digo zuwa hagu: 2.7 × 10⁻² zai zama 0.027 bayan an matsar da shi wurare biyu zuwa hagu. Sifilin da ke gaban digo yana nuna darajar wuri ne, ba muhimmiyar lamba ba. A duba girman lambar gwargwadon maɗaukaki: maɗaukaki mai ƙima (positive) yana ba da lamba babba fiye da ɓangaren farko, yayin da maɗaukaki mara ƙima yake ba da lamba ƙarama fiye da ɗaya."
        ],
        "keyTerms": [
          "digo",
          "lamba ta yau da kullun",
          "darajar wuri"
        ],
        "question": "Rubuta 5.08 × 10³ a matsayin lamba ta yau da kullun.",
        "choices": [
          {
            "text": "5,080",
            "correct": true,
            "why": "A matsar da digo wurare uku zuwa dama: 5.08 → 50.8 → 508 → 5,080."
          },
          {
            "text": "5,008",
            "correct": false,
            "why": "Wannan yana ɗaukar sifilin da ke cikin 5.08 a matsayin wurin da za a matsa. Matsar da wurare uku yana ba da 5,080."
          },
          {
            "text": "508",
            "correct": false,
            "why": "Wannan yana matsar da digo wurare biyu ne kawai. Matsar da wurare uku zuwa dama daga 5.08 yana ba da 5,080."
          },
          {
            "text": "50,800",
            "correct": false,
            "why": "Wannan yana matsar da digo wurare huɗu ne. Maɗaukaki 3 ne, don haka amsar ita ce 5,080."
          }
        ],
        "why": "Maɗaukaki 3 yana matsar da digo wurare uku zuwa dama, wanda hakan yake maida 5.08 zuwa 5,080.",
        "rule": "Don canzawa daga tsarin lissafi, a matsar da digo zuwa adadin wuraren da maɗaukaki ya nuna: dama idan maɗaukakin yana da ƙima, hagu idan ba shi da ƙima.",
        "formula": {
          "notation": "5.08 × 10³: matsa 3 dama → 5,080\n2.7 × 10⁻²: matsa 2 hagu → 0.027\n4.07 × 10³: matsa 3 dama → 4,070",
          "meaning": "Maɗaukaki yana nuna wurare nawa za a matsar da digo, kuma alamarsa tana nuna wanne bangare. A kiyaye jeren lambobin yayin da kake matsarwa.",
          "example": "A cikin 5.08 × 10³ sifilin yana tsakanin 5 da 8, don haka amsar ita ce 5,080, ba 5,008 ba. Dubawar ita ce a mayar da digo wurare uku zuwa baya don ganin 5.08."
        },
        "quickGo": {
          "prompt": "Rubuta 3.4 × 10⁻³ a matsayin lamba ta yau da kullun.",
          "choices": [
            {
              "text": "0.0034",
              "correct": true,
              "why": "A matsar da digo wurare uku zuwa hagu daga 3.4: 0.34, 0.034, 0.0034."
            },
            {
              "text": "0.034",
              "correct": false,
              "why": "Wannan yana matsar da digo wurare biyu zuwa hagu. Maɗaukaki −3 ne, don haka a matsar da wurare uku zuwa 0.0034."
            },
            {
              "text": "3,400",
              "correct": false,
              "why": "Wannan yana matsar da digo zuwa bangaren da ba daidai ba. Maɗaukaki mara ƙima yana sa lambar ta yi ƙanƙanta fiye da 1, wanda ke ba da 0.0034."
            },
            {
              "text": "0.00034",
              "correct": false,
              "why": "Wannan yana matsar da digo wurare huɗu zuwa hagu. Maɗaukaki −3 ne, wanda ke ba da 0.0034."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Ninka da rabawa sukan raba lambobi daga maɗaukaki",
      "paragraphs": [
        "Ana iya sake tsara yadda ake ninkawa. (3 × 10⁵) × (4 × 10⁻²) yana daidai da (3 × 4) × (10⁵ × 10⁻²). Lambobin da ke ninka mai canji su ne 12. Maɗaukakin su ne 10³. Sakamakon shi ne 12 × 10³, wanda ba shi ne daidaitaccen tsari ba. 12 ya fi 10 girma. Ka rubuta 12 a matsayin 1.2 × 10¹ sannan ka ƙara maɗaukakin: 1.2 × 10⁴. Wannan gyaran ba kawai tsabta ba ne. Yana dawo da shi cikin kewayon da aka ba da izini.",
        "Rabawa yana ɗebe maɗaukaki. Ka raba aikin zuwa lambobi da maɗaukaki: (6 ÷ 3) × (10⁷ ÷ 10³). Wannan shi ne 2 × 10⁴. Lamba da ke ninka mai canji da ta yi ƙasa da 1 tana buƙatar a mayar da wani ɓangaren goma baya. (2 × 10³) ÷ (8 × 10⁵) yana ba da 0.25 × 10⁻². Ka matsar da goma ɗaya daga maɗaukakin don samun 2.5 × 10⁻³. Maɗaukakin yana raguwa da ɗaya domin lambar da ke ninka mai canji ta ƙaru da goma.",
        "Tarawa da ɗebewa suna buƙatar daidaita maɗaukaki tun farko. 4.2 × 10⁵ + 3.5 × 10⁴ ba 7.7 × 10⁹ ba ne. Ka sa ƙaramin maɗaukakin ya yi daidai: 3.5 × 10⁴ = 0.35 × 10⁵. Sa'an nan ka tara 4.2 + 0.35 = 4.55, don haka amsar ita ce 4.55 × 10⁵. Maɗaukakin yana tsayawa a babban sikeli. Lambar da ke ninka mai canji za ta iya buƙatar sake rubutawa bayan haka. Ka kiyaye hanyoyin uku su kasance daban."
      ],
      "taught": {
        "paragraphs": [
          "Domin ninka lambobi a tsarin standard form, sake tsara ɓangarorin: (3 × 10⁵) × (4 × 10⁻²) = (3 × 4) × (10⁵ × 10⁻²) = 12 × 10³. ɓangaren 12 ba ƙarami ba ne daga 10, don haka rubuta 12 = 1.2 × 10¹ kuma ƙara maɗaukakin don samun 1.2 × 10⁴. Dokokin maɗaukaki suna haɗa maɗaukakan goma yayin da ake ninka lambobin da ke ninka mai canji.",
          "Domin rabawa, raba lambobin da ke ninka mai canji kuma cire maɗaukakan: (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴. Idan lambar da ke ninka mai canji ta koma ƙasa da 1, matsar da wani kashi na goma: (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³. Domin tarawa ko ɗebewa, sake rubuta dukkan lambobin da maɗaukaki na goma ɗaya da farko: 4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵."
        ],
        "keyTerms": [
          "dokokin maɗaukaki (index laws)",
          "maɗaukakin goma (power of ten)",
          "tsarin standard form"
        ],
        "question": "Lissafa (3 × 10⁵) × (4 × 10⁻²) a tsarin standard form.",
        "choices": [
          {
            "text": "1.2 × 10⁴",
            "correct": true,
            "why": "Ninka lambobin da ke ninka mai canji: 3 × 4 = 12. Ƙara maɗaukakan: 5 + (−2) = 3, wanda ke ba da 12 × 10³ = 1.2 × 10⁴."
          },
          {
            "text": "12 × 10³",
            "correct": false,
            "why": "Wannan daidai yake da ƙima amma ba a tsarin standard form ba, saboda 12 ba ƙarami ba ne daga 10. Yana zama 1.2 × 10⁴."
          },
          {
            "text": "1.2 × 10³",
            "correct": false,
            "why": "Daidaita 12 zuwa 1.2 yana kawar da kashi na goma daga lambar da ke ninka mai canji, don haka dole ne maɗaukakin ya haura zuwa 10⁴."
          },
          {
            "text": "1.2 × 10⁷",
            "correct": false,
            "why": "Maɗaukakin 5 + (−2) shi ne 3, ba 7 ba. Ƙara 5 da 2 yana watsi da alamar rage da ke kan −2."
          }
        ],
        "why": "Ninka 3 da 4 don samun 12, ƙara maɗaukakan don samun 10³, sannan rubuta 12 × 10³ a matsayin 1.2 × 10⁴.",
        "rule": "Domin ninka ko raba lambobi a tsarin standard form, haɗa lambobin da ke ninka mai canji kuma amfani da dokokin maɗaukaki ga maɗaukakan goma, sannan daidaita lambar da ke ninka mai canji ta koma cikin kewayon 1 zuwa 10.",
        "formula": {
          "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴\n(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴\n(2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³\n4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵",
          "meaning": "Lambobin da ke ninka mai canji ana ninka su ko rabawa kamar lambobi na yau da kullun. Maɗaukakan goma suna bin dokokin maɗaukaki, kuma lambar da ke ninka mai canji ana daidaita ta idan ta fita daga kewayon 1 zuwa 10.",
          "example": "Raba 2 da 8 yana ba da 0.25, wanda ke ƙasa da 1. Rubuta 0.25 a matsayin 2.5 × 10⁻¹ yana ƙara ɗaya ga maɗaukakin, wanda ke ba da 2.5 × 10⁻³."
        },
        "quickGo": {
          "prompt": "Lissafa (8 × 10⁶) ÷ (2 × 10²) a tsarin standard form.",
          "choices": [
            {
              "text": "4 × 10⁴",
              "correct": true,
              "why": "Raba lambobin da ke ninka mai canji: 8 ÷ 2 = 4. Cire maɗaukakan: 6 − 2 = 4, don haka amsar ita ce 4 × 10⁴."
            },
            {
              "text": "4 × 10⁸",
              "correct": false,
              "why": "Wannan yana ƙara maɗaukakan maimakon cire su. Rabawa yana cirewa: 6 − 2 = 4."
            },
            {
              "text": "4 × 10³",
              "correct": false,
              "why": "Cire maɗaukakan yana ba da 6 − 2 = 4, ba 3 ba. Amsar ita ce 4 × 10⁴."
            },
            {
              "text": "16 × 10⁴",
              "correct": false,
              "why": "Wannan yana ninka 8 da 2 maimakon rabawa. Lambar da ke ninka mai canji ita ce 8 ÷ 2 = 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Maɗaukaki alama ce ta girman lissafi (order-of-magnitude)",
      "paragraphs": [
        "Ka kwatanta maɗaukaki (exponent) kafin lambobin da ke ninka mai canji (coefficients). 3.4 × 10⁴ da 3.4 × 10³ suna da lamba ɗaya a matsayin mai ninka mai canji. Na farkon ya ninka na biyu sau goma domin maɗaukakinsa ya fi na biyu girma da ɗaya. 9 × 10³ ya fi 1.1 × 10⁴ ƙanƙanta, ko da yake 9 ya fi 1.1 girma. Maɗaukaki ne yake cin nasara, domin yana ƙara ninkawa da wani goma. Idan maɗaukaki suka daidaita, to lambobin da ke ninka mai canji ne za su bayar da hukunci.",
        "Wannan ita ce harshen girman lissafi (orders of magnitude). Takawa ɗaya a cikin maɗaukaki tana nufin ninka sau goma. Takawa uku tana nufin ninka sau dubu. Idan aka ce wani adadi ya fi wani girma da matakai biyu, to ana magana ne a kan maɗaukaki. Hakan ba ya faɗin komai a kan ainihin lambobin da ke ninka mai canji. Wannan da'awar ta kasance kusan haka ne da gangan. Hakan ya dace da ma'auni masu lamba ɗaya ko biyu masu mahimmanci (significant figures).",
        "Wannan alamar kuma tana nuna ƙarya a cikin ƙididdiga. Rubuta 150,000,000 km yana nuna cewa an auna kowane sifili. Ba haka ba ne. Rubuta 1.5 × 10⁸ km yana nuna lamba biyu masu mahimmanci da kuma sikeli. Adadin lambobi a cikin mai ninka mai canji da'awa ce a kan ƙimantawa. Standard form yana sanya wannan da'awar ta kasance a fili. Dalibi wanda ya karanta maɗaukaki zai ga duka girma da kuma gaskiya."
      ],
      "taught": {
        "paragraphs": [
          "Kwanta maɗaukaki kafin lambobin da ke ninka su. 3.4 × 10⁴ ya ninka 3.4 × 10³ sau goma domin maɗaukakinsa ya fi girma da ɗaya. 9 × 10³ ya fi 1.1 × 10⁴ ƙanƙanta ko da yake 9 ya fi 1.1 girma, domin maɗaukaki yana ninka sau goma. Idan maɗaukaki suka yi daidai, lambobin da ke ninka su ne ke yanke hukunci.",
          "Mataki ɗaya a maɗaukaki ninki sau goma ne, matakai uku kuma ninki sau dubu ne, don haka ma'aunin girma kwatance ne na kusan girman adadi. Siffar ma'auni kuma tana sa lambobin masu muhimmanci a bayyane: rubuta 150,000,000 km yana nuna cewa an auna kowane sifili, yayin da 1.5 × 10⁸ km ke nuna lambobi masu muhimmanci guda biyu da kuma girman ma'auni."
        ],
        "keyTerms": [
          "ma'aunin girma",
          "maɗaukaki",
          "lambobi masu muhimmanci"
        ],
        "question": "Wanne lamba ne ya fi girma: 9 × 10³ ko 1.1 × 10⁴?",
        "choices": [
          {
            "text": "1.1 × 10⁴, saboda maɗaukakinsa ya fi girma.",
            "correct": true,
            "why": "9 × 10³ = 9,000 kuma 1.1 × 10⁴ = 11,000. Maɗaukaki mafi girma ya fi ƙarfin ƙaramin lambar da ke ninka shi."
          },
          {
            "text": "9 × 10³, saboda 9 ya fi 1.1 girma.",
            "correct": false,
            "why": "Ba za a iya kwatanta lambobin da ke ninka maɗaukaki kai tsaye ba idan maɗaukaki sun bambanta. 9 × 10³ = 9,000, yayin da 1.1 × 10⁴ = 11,000."
          },
          {
            "text": "Suna daidai.",
            "correct": false,
            "why": "9 × 10³ = 9,000 kuma 1.1 × 10⁴ = 11,000, don haka ba su daidai ba."
          },
          {
            "text": "9 × 10³, saboda 10³ yana da sifili uku.",
            "correct": false,
            "why": "1.1 × 10⁴ yana da ƙarfin goma mafi girma, wato 10,000, don haka shi ne lambar da ta fi girma."
          }
        ],
        "why": "Maɗaukaki ne yake yanke hukunci da farko: 10⁴ ya ninka 10³ sau goma, don haka 1.1 × 10⁴ = 11,000 ya fi 9 × 10³ = 9,000 girma.",
        "rule": "Kwanta lambobi a siffar ma'auni ta hanyar maɗaukakinsu da farko, domin mataki ɗaya a maɗaukaki yana nufin sau goma; sai lokacin da maɗaukaki suka daidaita ake kwatanta lambobin da ke ninka su.",
        "formula": {
          "notation": "9 × 10³ = 9,000\n1.1 × 10⁴ = 11,000\ndon haka 1.1 × 10⁴ > 9 × 10³\nmaɗaukaki ya fi girma da ɗaya = ×10\n3.4 × 10⁴ = 34,000; 3.4 × 10³ = 3,400",
          "meaning": "Maɗaukaki mafi girma koyaushe yana sa lambar ta fi girma, ko da menene lambobin da ke ninka shi, domin kowane mataki a maɗaukaki yana ninka sau goma. Idan maɗaukaki sun daidaita, ana kwatanta su ta hanyar lambobin da ke ninka su.",
          "example": "Tsalle daga 10² zuwa 10³ ninki sau goma ne, kamar yadda yake daga 10⁰ zuwa 10¹. Shi ya sa mataki ɗaya a maɗaukaki a siffar ma'auni yake sa ɗan ƙaramin canji a lambar da ke ninka shi ya zama maras muhimmanci."
        },
        "quickGo": {
          "prompt": "Wanne ne ya fi girma: 4.8 × 10⁵ ko 8.1 × 10⁴?",
          "choices": [
            {
              "text": "4.8 × 10⁵, saboda maɗaukakinsa ya fi girma.",
              "correct": true,
              "why": "Kwanta maɗaukaki da farko: 10⁵ ya ninka 10⁴ sau goma, don haka 4.8 × 10⁵ = 480,000 ya fi 8.1 × 10⁴ = 81,000 girma."
            },
            {
              "text": "8.1 × 10⁴, saboda 8.1 ya fi 4.8 girma.",
              "correct": false,
              "why": "Idan maɗaukaki sun bambanta, maɗaukaki ne yake yanke hukunci da farko. 8.1 × 10⁴ = 81,000, yayin da 4.8 × 10⁵ = 480,000."
            },
            {
              "text": "Suna daidai.",
              "correct": false,
              "why": "480,000 da 81,000 ba su daidai ba. Maɗaukaki mafi girma yana ba da lambar mafi girma."
            },
            {
              "text": "8.1 × 10⁴, saboda 10⁴ ya fi 10⁵ girma a matsayin maɗaukaki.",
              "correct": false,
              "why": "10⁵ ya fi 10⁴ girma, ba ƙarami ba. Maɗaukaki mafi girma yana cikin 4.8 × 10⁵."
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
      "body": "Siffar daidaitawa tana rubuta lamba a matsayin lambar ninka tsakanin 1 da 10 da aka ninka da maɗaukarin goma. Daidaiton suna nuna 3,600,000 = 3.6 × 10⁶ da 0.00042 = 4.2 × 10⁻⁴.",
      "notation": "3,600,000 = 3.6 × 10⁶   ·   0.00042 = 4.2 × 10⁻⁴",
      "caption": "A wajen 3,600,000, digon yana motsawa wurare shida zuwa hagu, don haka maɗaukakin tabbatacce ne, kuma darajarsa shida. A wajen 0.00042, yana motsawa wurare huɗu zuwa dama, don haka maɗaukakin korau ne, kuma darajarsa huɗu. Lambobin ba sa canzawa. Girman ma'auni ne kawai ake rubutawa."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Don ninka a siffar daidaitawa, ninka lambobin ninka, sannan ƙara maɗaukarin goma. Lissafin yana nuna (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³, sa'annan 12 = 1.2 × 10¹ yana bayar da 1.2 × 10⁴.",
      "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴",
      "caption": "Lambobin ninka suna bayar da 12, maɗaukarin kuma suna bayar da 10³. Rubuta 12 a matsayin 1.2 × 10¹, wanda ke ƙara ɗaya a maɗaukaki. Amsar ita ce 1.2 × 10⁴, ba 12 × 10³ ba."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Don raba a siffar daidaitawa, raba lambobin ninka, sannan debe maɗaukarin goma. Lissafin yana nuna (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴ da (2 × 10³) ÷ (8 × 10⁵) = 2.5 × 10⁻³.",
      "notation": "(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴   ·   (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³",
      "caption": "Rabin farko yana bayar da lambar ninka da ta riga ta kasance cikin kewayon. Na biyu yana bayar da 0.25. Ninka ta da goma sannan rage maɗaukaki da ɗaya. Darajar ba ta canzawa."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "A kan ma'aunin logarithm, kowane maɗaukarin goma yana da nisa ɗaya da na gaba, saboda nisa daidai yana nufin sau daidai. Layin yana nuna daga 10⁰ zuwa 10¹ sau goma ne, kamar daga 10² zuwa 10³.",
      "notation": "10⁰ —— 10¹ —— 10² —— 10³   ·   kowane mataki ×10 ne",
      "caption": "Tsalle daga 10² zuwa 10³ sau goma ne. Haka ma tsalle daga 10⁰ zuwa 10¹. Shi ya sa kwatanta maɗaukaki yake kwatanta matakan girma. Yana kuma bayyana dalilin da ya sa mataki ɗaya na maɗaukaki yake mamaye ƙaramin canji a lambar ninka."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Rubuta 0.000072 a siffar daidaitawa sannan ka bayyana alamar maɗaukaki.",
      "steps": [
        {
          "move": "Nemo lambar farko da ba sifili ba, ita ce 7. Sanya digon nan da nan bayanta don samun 7.2.",
          "why": "Lambar ninka dole ta kasance tsakanin 1 da 10. Don haka digon yana bayan lambar farko da ba sifili ba, ba bayan sifili ba."
        },
        {
          "move": "Ƙidaya wuraren da digon ya motsa daga 0.000072 zuwa 7.2. Yana motsawa wurare biyar zuwa dama.",
          "why": "Kowane wuri sau goma ne. Adadin wuraren zai zama girman maɗaukaki."
        },
        {
          "move": "Lambar ta farko tana ƙasa da ɗaya, don haka maɗaukakin korau ne: 7.2 × 10⁻⁵.",
          "why": "Motsa digon zuwa dama ya ƙara girman lambar ninka. Maɗaukarin goma dole ya raba da 10⁵ don maido da girman."
        },
        {
          "move": "Duba ta hanyar motsa digon wurare biyar zuwa hagu daga 7.2. Zai dawo 0.000072.",
          "why": "Motsawar juyawa dole ta bayar da lambar da ka fara da ita. Idan ba haka ba, maɗaukakin ko alamar sa ba daidai ba ne."
        }
      ],
      "answer": "7.2 × 10⁻⁵"
    },
    {
      "id": "w2",
      "prompt": "Lissafa (3 × 10⁵) × (4 × 10⁻²), ka bayar da amsar a siffar daidaitawa.",
      "steps": [
        {
          "move": "Ninka lambobin ninka: 3 × 4 = 12.",
          "why": "Lambobin ninka lambobi ne na yau da kullum. Suna ninkawa da kansu, banda maɗaukarin goma."
        },
        {
          "move": "Ƙara maɗaukaki: 10⁵ × 10⁻² = 10³, domin 5 + (−2) = 3.",
          "why": "Ninka maɗaukarin tushe ɗaya yana ƙara maɗaukaki. Maɗaukakin korau yana rage sau goma."
        },
        {
          "move": "Haɗa su don samun 12 × 10³, sannan rubuta 12 a matsayin 1.2 × 10¹.",
          "why": "12 yana waje da kewayon da aka yarda. Lambar ninka dole ta kasance daga 1 zuwa 10. Sauran maɗaukarin goma ne."
        },
        {
          "move": "Ƙara ƙarin maɗaukarin goma: 1.2 × 10¹ × 10³ = 1.2 × 10⁴.",
          "why": "Goman da aka ɗauka daga lambar ninka yana komawa cikin maɗaukaki. Darajar ba ta canzawa."
        }
      ],
      "answer": "1.2 × 10⁴"
    },
    {
      "id": "w3",
      "prompt": "Wata bakteriya tana da nauyin kusan 9.5 × 10⁻¹³ kg. Ƙwayar yashi tana da nauyin kusan 2.5 × 10⁻⁵ kg. Sau nawa ƙwayar yashi ta fi nauyi?",
      "steps": [
        {
          "move": "Raba nauyin biyu: (2.5 × 10⁻⁵) ÷ (9.5 × 10⁻¹³).",
          "why": "Rabon nauyin biyu yana faɗin sau nawa ɗaya ya ƙunshi ɗayan. Rabawa ita ce aikin da ke kwatanta girma."
        },
        {
          "move": "Raba lambobin ninka: 2.5 ÷ 9.5 ≈ 0.263.",
          "why": "Ana sarrafa lambobin daban da ma'auni. Sannan ana iya duba kowane ɓangare."
        },
        {
          "move": "Debe maɗaukaki: −5 − (−13) = 8, don haka maɗaukarin goma 10⁸ ne.",
          "why": "Raba maɗaukarin yana debe maɗaukaki. Cire maɗaukakin korau yana ƙara girmansa, wanda ke bayar da babban maɗaukarin goma tabbatacce."
        },
        {
          "move": "Rabon ya kai kusan 0.263 × 10⁸, wanda ya zama 2.63 × 10⁷ bayan motsi ɗaya.",
          "why": "Lambar ninka dole ta fi 1 ko ta kai 1. Ninka ta da goma sannan rage maɗaukaki da ɗaya. Girman ba ya canzawa."
        }
      ],
      "answer": "kusan sau 2.6 × 10⁷ ya fi nauyi"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Maɗaukakin korau yana sa dukan lambar ta zama korau.",
      "whyItFails": "Maɗaukakin yana rubuta rabawa da maɗaukarin goma. Ba ya faɗin komai game da alamar lambar ninka. 4.2 × 10⁻⁴ yana nufin 4.2 a rabe da 10,000. Wannan shi ne 0.00042 kuma tabbatacce ne. Alamar debe a gaba, kamar a −4.2 × 10⁴, magana ce daban. Ruɗa waɗannan biyun yana mai da ƙaramin ma'auni tabbatacce ya zama korau.",
      "correction": "Karanta maɗaukakin a matsayin umarnin motsi. Tabbatacce yana nufin lambar ta yau da kullum ta fi lambar ninka girma. Korau yana nufin ta fi ƙarami. Lambar ninka ce ke ɗauke da alamar darajar, ba maɗaukakin ba.",
      "contrast": {
        "wrong": "4.2 × 10⁻⁴ lamba ce korau saboda maɗaukakin korau ne",
        "right": "4.2 × 10⁻⁴ tabbatacce ne kuma daidai yake da 0.00042; maɗaukakin korau yana rubuta rabawa da dubu goma"
      }
    },
    {
      "id": "m2",
      "belief": "Don mayar da shi baya, ƙidaya adadin sifilin da aka nuna sannan ka rubuta lambobi gwargwadon yawan.",
      "whyItFails": "Maɗaukakin yana ƙidaya wuraren da aka motsa. Ba ya ƙidaya sifilin da aka nuna a cikin lambar ninka. 5.08 × 10³ yana ɗauke da sifili ɗaya a cikin lambar ninkarsa. Maɗaukakin uku ne kuma siffar yau da kullum ita ce 5,080. Ƙidaya sifili zai iya bayar da 5,008 ko 500,800. Sanya lambobin daga lambar ninka sannan motsa digon.",
      "correction": "Motsa digon adadi na goma wuri ɗaya don kowane raka'a na maɗaukaki. Rubuta lambobin a jeri. Maɗaukakin yana ƙidaya motsi, ba sifili ba.",
      "contrast": {
        "wrong": "5.08 × 10³ yana da sifili ɗaya, don haka shi ne 5,008",
        "right": "5.08 × 10³ yana motsa digon wurare uku, yana bayar da 5,080"
      }
    },
    {
      "id": "m3",
      "belief": "Ninkawa a siffar daidaitawa tana kuma ninka maɗaukarin goma.",
      "whyItFails": "Ninka 10⁵ da 10⁻² yana bayar da 10³, ba 10⁻¹⁰ ba. Maɗaukakin suna ƙarawa. Ninka maɗaukarin yana ruɗa dokoki biyu na maɗaukaki. Ɗaya yana ƙara maɗaukaki, ɗayan kuma yana ninka maɗaukarin goma. Lambobin ninka suna ninkawa, amma maɗaukarin suna haɗuwa ta ƙarawa.",
      "correction": "Yi amfani da layi biyu. Ninka lambobin ninka, sannan ƙara maɗaukaki. Duba girman. Samfurin 10⁵ da 10⁻² ya kamata ya kasance kusa da 10³.",
      "contrast": {
        "wrong": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10⁻¹⁰",
        "right": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Rubuta 0.00063 a siffar daidaitawa.",
      "hint": "Nemo lambar farko da ba sifili ba sannan sanya digon bayanta. Ƙidaya wuraren da digon ya motsa. Lambar tana ƙasa da ɗaya, don haka alamar ta biyo daga nan.",
      "answer": "6.3 × 10⁻⁴. Digon yana motsawa wurare huɗu zuwa dama kuma lambar tana ƙasa da ɗaya.",
      "feedback": {
        "correct": "Lambar ninka tana tsakanin 1 da 10. Maɗaukakin yana ƙidaya wurare huɗu. Alamar debe tana rubuta cewa ta farko tana ƙasa da ɗaya.",
        "incorrect": "Lambar farko da ba sifili ba ita ce 6, don haka lambar ninka ita ce 6.3. Digon yana motsawa wurare huɗu daga 0.00063 zuwa 6.3. Ta farko tana ƙasa da ɗaya, don haka maɗaukakin korau ne huɗu."
      }
    },
    {
      "id": "p2",
      "prompt": "Rubuta 4.07 × 10³ a matsayin lamba ta yau da kullum.",
      "hint": "Motsa digon wurare uku zuwa dama. Ka riƙe lambobin 4, 0 da 7 a jeri. Kada ka ƙidaya sifilin da ke cikin lambar ninka.",
      "answer": "4,070",
      "feedback": {
        "correct": "Ka motsa digon wurare uku kuma ka riƙe sifilin da ke cikin lambar ninka. Lambar ta yau da kullum ita ce 4,070, ba 4,007 ba.",
        "incorrect": "Maɗaukakin 3 yana nufin wurare uku zuwa dama: 4.07, sannan 40.7, sannan 407, sannan 4,070. Sifilin na cikin tsakanin 4 da 7. Yana cikin lambar ninka."
      }
    },
    {
      "id": "p3",
      "prompt": "Lissafa (5 × 10⁶) ÷ (2 × 10²). Bayar da amsar a siffar daidaitawa.",
      "hint": "Raba lambobin ninka sannan debe maɗaukaki. Idan lambar ninka ta sauka tsakanin 1 da 10, ka tsaya a nan.",
      "answer": "2.5 × 10⁴",
      "feedback": {
        "correct": "Raba lambar ninka yana bayar da 2.5, debe maɗaukaki kuma yana bayar da 10⁴. Amsar ta riga ta kasance a siffar daidaitawa.",
        "incorrect": "Raba 5 da 2 don samun 2.5. Sannan debe maɗaukaki: 6 − 2 = 4. Amsar ita ce 2.5 × 10⁴, ba 2.5 × 10³ ko 2.5 × 10⁸ ba."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Rubuta 0.00000082 a sigar daidaitacciya.",
      "modelAnswer": "8.2 × 10⁻⁷",
      "marking": [
        "Yana sanya digo bayan lamba ta farko da ba sifili ba domin samun lambar gaba tsakanin 1 da 10.",
        "Yana ƙidaya wurare bakwai na motsi kuma yana amfani da maɗaukakin korau saboda lambar asali ba ta kai ɗaya ba."
      ],
      "check": {
        "accepted": [
          "8.2 × 10⁻⁷",
          "8.2 x 10^-7",
          "8.2*10^-7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Wani ɗalibi ya rubuta 0.00036 a matsayin 36 × 10⁻⁵. Bayyana dalilin da ya sa wannan ba sigar daidaitacciya ba ce. Ba da amsar daidai a sigar daidaitacciya.",
      "modelAnswer": "Lambar gaba 36 ba ta tsakanin 1 da 10 ba, don haka wannan rubutu ba sigar daidaitacciya ba ce ko da darajarta daidai ce. Sake rubuta 36 a matsayin 3.6 × 10¹ sannan ka haɗa maɗaukaki: 3.6 × 10¹ × 10⁻⁵ = 3.6 × 10⁻⁴. Darajar ba ta canja ba, amma lambar gaba a yanzu tana cikin iyakar da ake buƙata. Wannan kuma yana nuna dalilin da ya sa 36 × 10⁻⁵ da 3.6 × 10⁻⁴ lamba ɗaya ce da aka rubuta ta hanyoyi biyu.",
      "marking": [
        "Ya bayyana cewa lambar gaba dole ta kasance aƙalla 1 kuma ƙasa da 10, don haka 36 tana wajen iyakar da aka yarda.",
        "Ya sake rubuta 36 a matsayin 3.6 × 10¹ kuma ya haɗa maɗaukaki daidai.",
        "Ya ba da 3.6 × 10⁻⁴ kuma ya bayyana cewa darajar ba ta canja ba."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Yi lissafin (2.4 × 10³) × (5 × 10⁴). Ba da amsar a sigar daidaitacciya.",
      "modelAnswer": "1.2 × 10⁸",
      "marking": [
        "Yana ninka lambobin gaba don samun 12 kuma yana ƙara maɗaukaki don samun 10⁷.",
        "Yana sake rubuta 12 × 10⁷ a matsayin 1.2 × 10⁸ domin lambar gaba ta kasance tsakanin 1 da 10."
      ],
      "check": {
        "accepted": [
          "1.2 × 10⁸",
          "1.2 x 10^8",
          "1.2*10^8"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Wani kamfanin ajiya yana tallata cibiyar bayanai da ke ɗauke da 8.4 × 10¹⁵ bytes. Wayar hannu tana ɗauke da 1.28 × 10¹¹ bytes. Kamfanin ya yi iƙirarin cewa cibiyar bayanan tana ɗauke da kusan ninki 10,000 na bayanan wayar. Gwada wannan iƙirari ta amfani da sigar daidaitacciya. Bayyana rabon zuwa lambobi biyu masu muhimmanci.",
      "whyItTransfers": "Ɗalibin dole ya zaɓi rabawa maimakon ninkawa, ya debe maɗaukaki biyu da suke tabbatacce daidai, sannan ya fassara sakamakon a matsayin iƙirarin matakin girma. Yanayin sabo ne, amma tsarin iri ɗaya ne da kwatancen da aka yi amfani da shi a darasin: raba lambobin gaba, debe maɗaukaki, sannan ka karanta sauran ninki na goma a matsayin ma'auni.",
      "answer": "Rabon shi ne (8.4 × 10¹⁵) ÷ (1.28 × 10¹¹). Lambobin gaba suna ba da 8.4 ÷ 1.28 = 6.5625, kuma maɗaukaki suna ba da 10⁴, don haka rabon shi ne 6.5625 × 10⁴, ko kusan 6.6 × 10⁴. Wannan kusan ninki 66,000 ne, ba ninki 10,000 ba. Iƙirarin kamfanin ya yi ƙasa da ainihin adadin da kusan ninki 6.6; a fannin matakan girma, yana kusa da matakin girma biyar fiye da na huɗu.",
      "marking": [
        "Ya tsara rabawar adadi biyu a sigar daidaitacciya.",
        "Ya raba lambobin gaba kuma ya debe maɗaukaki daidai don samun 6.5625 × 10⁴.",
        "Ya juya sakamakon zuwa kusan 66,000 kuma ya kwatanta shi da iƙirarin 10,000, yana lura cewa iƙirarin ya yi ƙasa da ainihin adadin.",
        "Ya bayyana rabon a lambobi biyu masu muhimmanci a matsayin 6.6 × 10⁴."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Rubuta 7,200,000 a sigar daidaitacciya.",
      "answer": "7.2 × 10⁶, saboda digon yana motsawa wurare shida zuwa hagu daga 7,200,000 zuwa 7.2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Wanne ne ya fi girma, 9.1 × 10³ ko 1.2 × 10⁴? Bayyana ba tare da faɗaɗa kowane lamba ba.",
      "answer": "1.2 × 10⁴ ne ya fi girma. Maɗaukakinsa ya wuce ta da ɗaya, don haka ana ninka shi da ƙarin ninki na goma; 1.2 × 10⁴ = 12,000, yayin da 9.1 × 10³ = 9,100. Maɗaukaki ne ke yanke hukunci kafin lambar gaba.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Yi lissafin (8 × 10⁻³) ÷ (4 × 10⁻⁶) kuma ba da amsar a sigar daidaitacciya.",
      "answer": "Raba lambobin gaba don samun 2 sannan ka debe maɗaukaki: −3 − (−6) = 3. Amsar ita ce 2 × 10³, wadda take 2,000.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Za ka iya rubuta manyan lambobi da ƙananan lambobi a sigar daidaitacciya kuma ka bayyana alamar maɗaukaki?",
    "Za ka iya juya lamba daga sigar daidaitacciya zuwa sigar talakawa ba tare da rasa sifili ba?",
    "Za ka iya ninka da raba lambobi a sigar daidaitacciya kuma ka daidaita lambar gaba?",
    "Za ka iya ƙara ko debe lambobi a sigar daidaitacciya ta hanyar daidaita maɗaukakin goma?",
    "Za ka iya kwatanta lambobi a sigar daidaitacciya ta maɗaukaki kuma ka bayyana matakan girma?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kowane maɗaukakin goma ana karanta shi a matsayin jimla, kamar uku digo shida sau goma a maɗaukaki shida, kuma kowane motsi ana bayyana shi a matsayin wurare zuwa hagu ko dama maimakon motsin gani na digo."
    },
    {
      "need": "low-vision",
      "alternative": "Ana rubuta alamar lissafi a cikin babban rubutu ɗaya da na bayanin, kuma ana furta maɗaukaki a cikin sunan da na'urar karanta allo ke karanta, sannan kuma ana zana shi a matsayin rubutu na sama domin kada ya dogara da ƙaramin rubutu da aka ɗaga."
    },
    {
      "need": "dyslexia",
      "alternative": "Ana gabatar da hanyar juya a matsayin ayyuka uku masu lamba — nemo lamba ta farko, motsa digo, ƙidaya motsin — tare da layi ɗaya ga kowane aiki maimakon sakin jumloli mai cunkuso."
    },
    {
      "need": "motor",
      "alternative": "Dukkan amsoshi ana rubuta su da madannai; ba a buƙatar jan digo ko amfani da maɓallin motsi mai mu'amala."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "An rubuta shi don OpenMind.",
      "reproduction": "none",
      "note": "Dukkan bayani, misalai, abubuwan horo, tambayoyin tantancewa da kuma canjin cibiyar bayanai na asali ne ga OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "An ambaci iyakar abin da aka tsara bisa ga abin da aka buga na darasin lissafin GCSE kan sigar daidaitacciya.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Ƙungiyar manhajar OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "ha",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Hausa teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const HAUSA_TITLE = "Tsarin lamba";
