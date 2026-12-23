import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (sw). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const SWAHILI_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "proportion",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Hisabati ya GCSE, uwiano, uwiano sawa na viwango vya mabadiliko: uwiano wa moja kwa moja na wa kinyume, kiwango kisichobadilika cha uwiano, na grafu za mahusiano ya uwiano",
    "level": "Kuanzia Hatua muhimu 3 hadi GCSE ya Msingi na Higher",
    "note": "Wigo umetajwa kulingana na maudhui ya somo yaliyochapishwa. Somo hupata mahusiano ya moja kwa moja na ya kinyume kutokana na viwango vyake visivyobadilika, hutumia jedwali na grafu, na halichukulii kila mstari ulionyooka kuwa uwiano. Hakuna maandishi ya mtaala au kitabu cha masomo yaliyonakiliwa."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Amua kama kiasi viwili vina uwiano wa moja kwa moja kwa kupima kama kiasi cha mgawanyo wao ni kisichobadilika, na utafute kiwango kisichobadilika cha uwiano.",
      "evidence": "Akipewa jedwali ambalo kila y ikigawanywa kwa x hutoa 3.5, mwanafunzi hutambua uwiano wa moja kwa moja, huandika y = 3.5x, na kueleza kwa nini jedwali ambalo tofauti zake ni zisizobadilika lakini kiasi cha mgawanyo si kisichobadilika haina uwiano."
    },
    {
      "statement": "Tumia uwiano wa moja kwa moja kupata kiasi kingine, ikiwa ni pamoja na kiasi ambacho hakiko kwenye jedwali, na uhakiki matokeo kwa kiwango cha kimoja.",
      "evidence": "Mwanafunzi hugundua kuwa 5 kg hugharimu £12.50, hukokotoa kiwango cha kimoja cha £2.50 kwa kilo, na kukitumia kupata gharama ya 8 kg kuwa £20 badala ya kujumlisha £12.50 na £7.50 kwa kubahatisha."
    },
    {
      "statement": "Tambua uwiano kinyume kutokana na zao lisilobadilika, tumia y = k/x, na uitofautishe na uhusiano ambao hupungua tu.",
      "evidence": "Mwanafunzi huonyesha kuwa wafanyakazi sita huchukua siku nane na wafanyakazi wanne huchukua siku kumi na mbili kwa sababu katika hali zote mbili jumla ni siku 48 za mfanyakazi, na hukataa y = 10 − x kuwa uwiano kinyume kwa sababu zao lake si lisilobadilika."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "ratio"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Kichocheo hutumia sehemu 2 za unga kwa sehemu 3 za maziwa. Unga ni sehemu gani ya mchanganyiko?",
        "answer": "2/5. Mchanganyiko wote una sehemu 2 + 3 = 5, kwa hiyo unga ni sehemu mbili kati ya hizo tano; 2/3 ingelinganisha unga na maziwa badala ya mchanganyiko wote.",
        "targets": [
          "ratio"
        ]
      },
      {
        "id": "d2",
        "question": "Rahisisha uwiano 18 : 24.",
        "answer": "3 : 4, baada ya kugawanya sehemu zote mbili kwa 6. Ulinganisho haubadiliki kwa sababu kiasi cha kwanza na cha pili viligawanywa kwa namba ile ile.",
        "targets": [
          "ratio"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Duka moja huuza viazi kwa £2.50 kwa kilo. Duka lingine hutoza £5 ya usafirishaji pamoja na £2 kwa kilo. Bei zote mbili hupanda kadiri uzito unavyoongezeka, lakini ni moja tu yenye uwiano. Ni ipi, na unawezaje kujua?",
    "why": "Uwiano ni hisabati ya kiwango kisichobadilika. Uwiano wa moja kwa moja huweka kiasi cha mgawanyo kuwa kisichobadilika, na uwiano kinyume huweka zao kuwa lisilobadilika. Pima kiwango kisichobadilika kabla ya kuandika mlinganyo wowote."
  },
  "explanation": [
    {
      "heading": "Uwiano wa moja kwa moja una kiasi cha mgawanyo kilicho thabiti",
      "paragraphs": [
        "Kiasi viwili viko katika uwiano wa moja kwa moja wakati kila kiasi ni kizidishio thabiti cha kingine. Inaandikwa kama mlinganyo, y = kx, ambapo k ni nambari thabiti ya uwiano. Gawanya y kwa x kwa kila jozi inayolingana na utapata k. Kiasi hiki cha mgawanyo ndicho kipimo na jibu kwa hatua moja. Kibanda cha soko kinatoza pauni 2.50 kwa kila kilo ya matunda ya tufaa. Kila uzito unatoa kiasi kile kile cha mgawanyo, 2.50. Zidisha uzito kwa mbili na bei nayo inaongezeka mara mbili. Kadiri kiwango kinavyokuwa kikubwa, ndivyo mstari unavyozidi kuwa wima. Pointi ziko kwenye mstari ulionyooka unaopitia (0, 0).",
        "Mstari ulionyooka kwa yenyewe hauthibitishi uwiano wa moja kwa moja. Teksi inatoza pauni 3 ya kuanzia pamoja na pauni 2 kwa kila kilomita. Gharama yake ni 2d + 3, ambayo ni ya mstari lakini si ya uwiano. Kwa d = 4 kiasi cha mgawanyo ni 2.75. Kwa d = 9 kiasi cha mgawanyo ni 2.33. Ada ya kuanzia inalipwa mara moja, kwa hivyo haikui kamwe pamoja na umbali. Ndiyo maana mstari lazima upitie kwenye asili. Ukaguzi wa kiasi cha mgawanyo unatambua malipo ya siri yaliyowekwa mara moja."
      ],
      "taught": {
        "paragraphs": [
          "Kiasi viwili viko katika uwiano wa moja kwa moja wakati kila kiasi ni zidisho lisilobadilika la kingine, linaloandikwa kama y = kx ambapo k ni kizio cha uwiano. Gawanya y kwa x kwa jozi yoyote inayolingana ili kupata k. Kwa £2.50 kwa kilo moja, kila uzito unatoa kiasi cha mgawanyo 2.50; kuongeza mara mbili kwa uzito kunaongeza mara mbili kwa gharama. Pointi ziko kwenye mstari ulionyooka kupitia asili.",
          "Mstari ulionyooka pekee hauthibiti uwiano wa moja kwa moja. Teksi inatoza £3 ya kuanzia pamoja na £2 kwa kila kilomita, kwa hivyo C = 2d + 3; kwa d = 4 kiasi cha mgawanyo ni 11/4 = 2.75, na kwa d = 9 ni 21/9 ≈ 2.33. Ada isiyobadilika ya kuanzia haikui na umbali, kwa hivyo kiasi cha mgawanyo kinabadilika na mstari unakosa kupitia asili."
        ],
        "keyTerms": [
          "uwiano wa moja kwa moja",
          "kizio cha uwiano",
          "asili"
        ],
        "question": "Jedwali linaonyesha masi ya 2 kg → £5, 4 kg → £10 na 6 kg → £15. Je, gharama iko katika uwiano wa moja kwa moja na masi?",
        "choices": [
          {
            "text": "Ndiyo, kwa sababu kila jozi inatoa 2.5 wakati gharama inagawanywa kwa masi.",
            "correct": true,
            "why": "5 ÷ 2 = 2.5, 10 ÷ 4 = 2.5 na 15 ÷ 6 = 2.5. Kiasi cha mgawanyo hakibadiliki, kwa hivyo gharama iko katika uwiano wa moja kwa moja."
          },
          {
            "text": "Hapana, kwa sababu gharama inaongezeka pamoja na masi.",
            "correct": false,
            "why": "Uwiano wa moja kwa moja huongezeka kadri kiasi kingine kinavyoongezeka. Jaribio ni kuwa na kiasi cha mgawanyo kisichobadilika, na hapa ni 2.5."
          },
          {
            "text": "Ndiyo, kwa sababu mstari wowote ulionyooka uko katika uwiano.",
            "correct": false,
            "why": "Mstari ulionyooka wenye ada isiyobadilika hauna uwiano. Mstari lazima upitie kupitia asili, na kiasi cha mgawanyo kisichobadilika kinatoa 2.5 hapa."
          },
          {
            "text": "Hapana, kwa sababu 2, 4 na 6 haviko katika uwiano.",
            "correct": false,
            "why": "Masi ziko katika uwiano wa 1 : 2 : 3, na gharama ziko katika uwiano ule ule. Kiasi cha mgawanyo ni 2.5 kila wakati."
          }
        ],
        "why": "Gawanya kila gharama kwa masi yake: 5/2 = 10/4 = 15/6 = 2.5, kwa hivyo kiasi cha mgawanyo hakibadiliki na uhusiano ni uwiano wa moja kwa moja.",
        "rule": "Kiasi viwili viko katika uwiano wa moja kwa moja wakati kiasi chao cha mgawanyo hakibadiliki, kwa hivyo y = kx na grafu hupitia asili.",
        "formula": {
          "notation": "y = kx, k = y ÷ x\n2 kg → £5: k = 5 ÷ 2 = 2.5\n4 kg → £10: k = 10 ÷ 4 = 2.5\n6 kg → £15: k = 15 ÷ 6 = 2.5\nteksi: £11 ÷ 4 = 2.75, £21 ÷ 9 ≈ 2.33   (haibadiliki)",
          "meaning": "Kiasi cha mgawanyo kisichobadilika ndicho jaribio la uwiano wa moja kwa moja. Ada isiyobadilika iliyoongezwa kwenye kiwango inabadilisha kiasi cha mgawanyo, kwa hivyo uhusiano ni wa mstari lakini sio wa uwiano.",
          "example": "Kwa £2.50 kwa kilo, 5 kg inachukua £12.50 na 8 kg inachukua £20. Viwango vyote vya mgawanyo ni 2.50, na grafu ni mstari ulionyooka kupitia (0, 0)."
        },
        "quickGo": {
          "prompt": "Kilo tano za matufaa zinagharimu £16 na kilo nane zinagharimu £25.60. Je, hii inaonyesha uwiano wa moja kwa moja, na k ni nini?",
          "choices": [
            {
              "text": "Ndiyo, k = £3.20 kwa kila kg.",
              "correct": true,
              "why": "16 ÷ 5 = 3.20 na 25.60 ÷ 8 = 3.20. Kiasi cha mgawanyo hakibadiliki, kwa hivyo gharama iko katika uwiano wa moja kwa moja na masi ambapo k = 3.20."
            },
            {
              "text": "Hapana, kwa sababu bei ya jumla inabadilika kulingana na uzito.",
              "correct": false,
              "why": "Uwiano wa moja kwa moja unaruhusu jumla kubadilika. Jaribio ni kama kiasi cha mgawanyo kinabaki sawa, na zote zinagawanyika hadi 3.20."
            },
            {
              "text": "Ndiyo, k = £16 kwa kila kg.",
              "correct": false,
              "why": "£16 ni gharama ya jumla ya 5 kg. Kizio hicho kisichobadilika ni gharama ya 1 kg: 16 ÷ 5 = £3.20."
            },
            {
              "text": "Hapana, kwa sababu kiasi cha mgawanyo kinabadilika.",
              "correct": false,
              "why": "16 ÷ 5 = 3.20 na 25.60 ÷ 8 = 3.20, kwa hivyo kiasi cha mgawanyo ni kile kile."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Tafuta namba rasmi, kisha itumie",
      "paragraphs": [
        "Namba rasmi ni thamani ya kitengo kimoja. Tuseme kalamu 3 zinagharimu £1.20. Gawanya 1.20 kwa 3 ili kupata £0.40 kwa kila kalamu. Kwa hiyo k = 0.4 na mlinganyo wa gharama ni C = 0.4n. Sasa idadi yoyote ya kalamu ina bei ya haraka. Kalamu saba zinagharimu 7 × 0.40 = £2.80. Kalamu kumi na mbili zinagharimu 12 × 0.40 = £4.80. Kichocheo cha mapishi hufanya kazi kwa njia ile ile. Gramu mia nne za unga zinalisha watu watano. Gramu themanini kwa kila mtu kisha inalisha watu saba kwa gramu 560. Njia hii inafanya kazi wakati kiasi kipya sio maradufu rahisi. Mara mbili na nusu haifanyi kazi kwenye namba kama saba.",
        "Jedwali la thamani linaonyesha wazo lile lile katika safu wima. Tafuta kiasi cha mgawanyo kwa kila mstari karibu na namba. Wakati kila kiasi cha mgawanyo kinalingana, jozi hizo ziko katika uwiano wa moja kwa moja. Thamani hiyo inayoshirikiwa ni k. Weka kitengo na namba rasmi ili maana ibaki wazi. Jumla inayozidi kupanda haimalizi swali. Nauli ya teksi ilipanda, lakini viwango vyake vya mgawanyo havikulingana. Kiwango kama vile maili kwa saa ni kiasi cha mgawanyo kinachofanana pia. Kinakuambia kasi kwa kila saa ya safari thabiti."
      ],
      "taught": {
        "paragraphs": [
          "Thamani thabiti ni thamani ya kitengo kimoja. Ikiwa kalamu 3 zinagharimu £1.20, gawanya 1.20 kwa 3 ili kupata £0.40 kwa kila kalamu, kwa hiyo k = 0.4 na C = 0.4n. Kisha kalamu 7 zinagharimu 7 × 0.40 = £2.80 na kalamu 12 zinagharimu 12 × 0.40 = £4.80. Kichocheo cha mapishi hufanya kazi kwa njia ile ile: gramu 400 za unga zinazotosha watu watano ni gramu 80 kwa kila mtu, kwa hiyo watu saba wanahitaji gramu 560.",
          "Katika jedwali, gawanya kila matokeo kwa pembejeo yake inayolingana na uandike kiasi cha mgawanyo karibu na safu hiyo. Wakati kila kiasi cha mgawanyo kinalingana, jozi hizo zinalingana moja kwa moja na thamani hiyo ya pamoja ndiyo thamani thabiti. Weka kitengo pamoja na thamani thabiti na uhakikishe jozi mpya kwa kugawanya tena. Kiwango cha kitengo thabiti, kama vile maili kwa saa, ni kiasi cha mgawanyo thabiti pia."
        ],
        "keyTerms": [
          "thamani thabiti",
          "kiwango cha kitengo",
          "kiasi cha mgawanyo"
        ],
        "question": "Kalamu tatu zinagharimu £1.20. Je, gharama ya kalamu saba kwa kiwango kile kile ni nini?",
        "choices": [
          {
            "text": "£2.80",
            "correct": true,
            "why": "Kalamu moja inagharimu £1.20 ÷ 3 = £0.40, kwa hiyo kalamu saba zinagharimu 7 × £0.40 = £2.80."
          },
          {
            "text": "£1.20",
            "correct": false,
            "why": "Hii ndiyo bei ya kalamu tatu, siyo saba. Kalamu moja inagharimu £0.40, kwa hiyo saba zinagharimu £2.80."
          },
          {
            "text": "£8.40",
            "correct": false,
            "why": "Hii inazidisha £1.20 kwa 7, ikichukulia £1.20 kama gharama ya kalamu moja. Bei ya kitengo ni £0.40."
          },
          {
            "text": "£1.60",
            "correct": false,
            "why": "£1.60 ndiyo gharama ya kalamu nne kwa £0.40 kila moja. Kalamu saba zinagharimu £2.80."
          }
        ],
        "why": "Tafuta bei ya kalamu moja: £1.20 ÷ 3 = £0.40. Kisha zidisha kwa 7 ili kupata £2.80.",
        "rule": "Tafuta thamani thabiti kwa kugawanya kiasi kimoja kwa kiasi chake kinacholingana, kisha zidisha kiasi kipya kwa thamani hiyo thabiti.",
        "formula": {
          "notation": "kalamu 3 zinagharimu £1.20\nkalamu moja = £1.20 ÷ 3 = £0.40\nC = 0.4n\nkalamu 7: 7 × 0.40 = £2.80\nkalamu 12: 12 × 0.40 = £4.80",
          "meaning": "Kugawanya kwa idadi kunatoa thamani ya kitengo kimoja, ambayo ndiyo thamani thabiti. Kuzidisha kwa idadi mpya kunatumia kiwango kile kile.",
          "example": "Ikiwa gramu 400 za unga zinatosha watu 5, mtu mmoja anahitaji gramu 80. Watu saba wanahitaji 7 × 80 = gramu 560, jambo ambalo linafanya kazi hata wakati namba mpya si mara mbili rahisi."
        },
        "quickGo": {
          "prompt": "Kalamu nne zinagharimu £6. Kwa kiwango kile kile, je, kalamu kumi zinagharimu kiasi gani?",
          "choices": [
            {
              "text": "£15",
              "correct": true,
              "why": "Kalamu moja inagharimu £6 ÷ 4 = £1.50, kwa hiyo kalamu kumi zinagharimu 10 × £1.50 = £15."
            },
            {
              "text": "£12",
              "correct": false,
              "why": "£12 ndiyo gharama ya kalamu nane kwa £1.50 kila moja. Kalamu kumi zinagharimu £15."
            },
            {
              "text": "£10",
              "correct": false,
              "why": "Hii inadhani £1 kwa kila kalamu. Kiwango cha kitengo ni £6 ÷ 4 = £1.50, ambacho kinatoa £15 kwa kalamu kumi."
            },
            {
              "text": "£24",
              "correct": false,
              "why": "Hii inazidisha £6 kwa 4 badala ya kupima hadi kalamu kumi. Kalamu kumi zinagharimu £15."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Uwiano kinyume una zao lisilobadilika",
      "paragraphs": [
        "Kiasi mbili ziko katika uwiano kinyume wakati zao lao linabaki lisilobadilika. Hivyo xy = k, ambayo hupangwa upya kuwa y = k/x. Wafanyakazi wanne wanachukua siku 6 kumaliza kazi. Jumla ya kazi ni 4 × 6 = 24 siku za kazi. Kwa wafanyakazi 3, gawanya 24 kwa 3 kupata siku 8. Ongeza wafanyakazi mara mbili na muda unapungua kwa nusu, kwa sababu kazi yote ni isiyobadilika. Hapa k = 24 na mlinganyo ni d = 24/w. Uchapishaji pia ni uwiano kinyume. Mashine sita huhitaji dakika 10, kwa hiyo mashine kumi na mbili huhitaji dakika 5.",
        "Grafu inayoteremka chini haithibitishi uwiano kinyume. Bafu hubeba lita 100 na hutoa maji kwa lita 2 kwa dakika. Maji yaliyobaki ni 100 − 2t lita. Katika t = 5 zao ni 5 × 90 = 450. Katika t = 10 zao ni 10 × 80 = 800. Mazao hayalingani, kwa hiyo jozi hiyo si ya uwiano kinyume. Chora shoka kuanzia sifuri unapoweka jozi kwenye grafu. Jaribio la zao hutofautisha jumla isiyobadilika inayogawanywa na kiasi kinachopungua. Kanuni yoyote ya aina hii hudhani kiwango kinabaki kisichobadilika katika safu yote. Hakiki dhana hiyo kabla ya kuamini fomula."
      ],
      "taught": {
        "paragraphs": [
          "Kiasi viwili hulingana kinyume (uwiano wa kinyume) wakati zao lao linabaki lilelile, kwa hiyo xy = k na y = k/x. Wafanyakazi wanne wanaotumia siku 6 hutumia 4 × 6 = 24 siku za wafanyakazi; wafanyakazi watatu huchukua 24 ÷ 3 = 8 siku. Kuongeza mara mbili idadi ya wafanyakazi kunapunguza nusu ya muda wakati kazi yote imewekwa maalum. Mashine sita zinazotumia dakika 10 hutumia dakika-mashine 60, kwa hiyo mashine kumi na mbili huchukua dakika 5.",
          "Grafu inayoteremka chini haithibitishi uhusiano wa kinyume. Bafu linashikilia lita 100 na linatoka maji kwa lita 2 kwa dakika, ikiacha lita 100 − 2t. Katika t = 5 zao ni 5 × 90 = 450, na katika t = 10 ni 10 × 80 = 800; zao linatofautiana, kwa hiyo si uhusiano wa kinyume. Zidisha jozi ili kupima zao lisilobadilika, na uhakikishe kuwa kiwango kinabaki kilekile katika kiwango chote."
        ],
        "keyTerms": [
          "uwiano wa kinyume",
          "zao lisilobadilika",
          "siku za wafanyakazi"
        ],
        "question": "Wafanyakazi wanne wanachukua siku 6 kumaliza kazi. Je, wafanyakazi watatu wanachukua muda gani kwa kiwango kile kile?",
        "choices": [
          {
            "text": "siku 8",
            "correct": true,
            "why": "Kazi iliyowekwa ni 4 × 6 = 24 siku za wafanyakazi. Wafanyakazi watatu wanachukua 24 ÷ 3 = 8 siku."
          },
          {
            "text": "siku 4.5",
            "correct": false,
            "why": "Hii inapunguza siku 6 kwa 3/4 kama uwiano wa moja kwa moja. Wafanyakazi wachache wanachukua muda mrefu zaidi, kwa hiyo jibu ni siku 8."
          },
          {
            "text": "siku 7",
            "correct": false,
            "why": "Hii inaongeza siku moja kwa mfanyakazi mmoja pungufu. Kazi iliyowekwa ni siku 24 za wafanyakazi, kwa hiyo wafanyakazi watatu wanahitaji siku 8."
          },
          {
            "text": "siku 24",
            "correct": false,
            "why": "24 ni jumla ya siku za wafanyakazi, si idadi ya siku za wafanyakazi watatu. Gawanya kwa 3 ili kupata siku 8."
          }
        ],
        "why": "Kazi ni 4 × 6 = 24 siku za wafanyakazi, kwa hiyo wafanyakazi watatu wanahitaji 24 ÷ 3 = 8 siku.",
        "rule": "Kiasi viwili hulingana kinyume wakati zao lao halibadiliki, kwa hiyo y = k/x na kuongeza kimoja kunapunguza kingine wakati jumla inabaki pale pale.",
        "formula": {
          "notation": "xy = k, y = k/x\nwafanyakazi 4 × siku 6 = 24 siku za wafanyakazi\nwafanyakazi 3: 24 ÷ 3 = 8 siku\nkagua: 3 × 8 = 24\nmashine 8 × masaa 3 = 24 masaa-mashine\nmashine 6: 24 ÷ 6 = masaa 4",
          "meaning": "Jumla ya kazi ni zao lisilobadilika. Kuigawa kwa idadi mpya ya wafanyakazi au mashine kunatoa muda mpya.",
          "example": "Bafu linalotoka maji kwa kiwango thabiti lina kiasi kinachopungua, lakini muda wa zao × kiasi unabadilika: 5 × 90 = 450 na 10 × 80 = 800. Kushuka pekee si uwiano wa kinyume."
        },
        "quickGo": {
          "prompt": "Mashine tano zinachukua masaa 12 kumaliza kazi. Je, mashine sita zinachukua muda gani kwa kiwango kile kile?",
          "choices": [
            {
              "text": "masaa 10",
              "correct": true,
              "why": "Kazi iliyowekwa ni 5 × 12 = 60 masaa-mashine. Mashine sita zinachukua 60 ÷ 6 = masaa 10."
            },
            {
              "text": "masaa 14.4",
              "correct": false,
              "why": "Hii inatumia uwiano wa moja kwa moja, 12 × 6/5 = 14.4. Mashine nyingi zinamaliza mapema zaidi, kwa hiyo zao 60 halibadiliki na muda ni masaa 10."
            },
            {
              "text": "masaa 13",
              "correct": false,
              "why": "Mashine nyingi zinapunguza muda, sio kuongeza. 60 masaa-mashine ÷ 6 = masaa 10."
            },
            {
              "text": "masaa 2",
              "correct": false,
              "why": "Hii inagawanya 12 kwa 6 moja kwa moja badala ya kutumia 60 masaa-mashine yaliyowekwa. 60 ÷ 6 = masaa 10."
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
      "body": "x na y ni viwango, na k ni kiasi kisicho na kipimo; m ni masi katika kilo; C ni gharama kwa £. Fomula zinasema y = kx na C = 2.50m: kugawanya y kwa x kunatoa k = 2.50.",
      "notation": "y = kx   ·   k = y/x   ·   C = 2.50m   ·   5 kg → £12.50, kwa hiyo k = 2.50",
      "caption": "Kiasi cha mgawanyo ni kipimo na thabiti. Kilo tano kwa £2.50 kila kilo zinatoa £12.50. Kilo nane zinatoa £20, kwa sababu kila kilo inaongeza kiasi kile kile."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x na y ni viwango vikuu viwili kwenye jedwali, bila kipimo. Jedwali na mstari vinaonyesha y = 3.5x, kwa sababu kugawanya y kwa x kunatoa 3.5 kila mara.",
      "notation": "x: 2, 4, 6   ·   y: 7, 14, 21   ·   y/x = 3.5 kila mara   ·   y = 3.5x",
      "caption": "Kiasi cha mgawanyo ni 3.5 kwa kila jozi. Huo ndio ushahidi wa uwiano wa moja kwa moja. Mstari unapanda kwa utulivu na unapitia asili. Mstari wenye malipo ya kuanzia yaliyowekwa unapanda lakini unakosa kupitia asili.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "kilo",
          "yLabel": "gharama (£)",
          "xMin": 0,
          "xMax": 7,
          "yMin": 0,
          "yMax": 24,
          "points": [
            {
              "x": 2,
              "y": 7
            },
            {
              "x": 4,
              "y": 14
            },
            {
              "x": 6,
              "y": 21
            }
          ],
          "line": {
            "gradient": 3.5,
            "intercept": 0
          }
        },
        "caption": "Jozi hizi tatu ziko kwenye mstari mmoja ulionyooka unaopitia asili. 2 kg zinagharimu £7, 4 kg zinagharimu £14 na 6 kg zinagharimu £21. Mteremko wake ni 3.5, sawa na kiasi cha mgawanyo ambacho kila safu ya jedwali inatoa. Kupitia asili ndiko kunakofanya kuwa na uwiano."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x, y na k ni viwango viwili vinavyobadilika na zao lao thabiti, vyote vikiwa havina kitengo. Milinganyo inasema xy = k na y = k/x: hapa 6 × 8 = siku za wafanyakazi 48.",
      "notation": "xy = k   ·   y = k/x   ·   wafanyakazi 6 × siku 8 = siku za wafanyakazi 48   ·   wafanyakazi 4 → 48 ÷ 4 = siku 12",
      "caption": "Wafanyakazi sita kwa siku nane na wafanyakazi wanne kwa siku kumi na mbili wote wanatoa siku za wafanyakazi 48. Jumla ya kazi imewekwa, kwa hiyo kuzidisha viwango viwili ni kigezo kisichobadilika. Zao sio idadi ya wafanyakazi pekee, wala idadi ya siku pekee."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Kilo tano za viazi zinagharimu £12.50 kwa bei maalum kwa kila kilo. Tafuta gharama ya kilo nane.",
      "steps": [
        {
          "move": "Hakikisha kwamba gharama iko katika uwiano wa moja kwa moja na masi. Tafuta gharama ya kilo moja: 12.50 ÷ 5 = £2.50.",
          "why": "Bei maalum kwa kila kilo ina maana kiasi cha mgawanyo ni thabiti. Gawanya gharama kwa masi ili kuipata. Kugawanya kwa tano kunatoa kiwango cha kitengo, ambacho ni thabiti cha uwiano."
        },
        {
          "move": "Andika uhusiano kama C = 2.50m. C ni gharama kwa paundi na m ni masi katika kilo.",
          "why": "Mlinganyo unarekodi thabiti mara moja na kuifanya iweze kutumika tena. Sio njia mpya. Ni kiwango cha kitengo kilichoandikwa kwa masi yoyote."
        },
        {
          "move": "Badilisha m = 8: C = 2.50 × 8 = 20. Kilo nane zinagharimu £20. Angalia: 20 ÷ 8 = 2.50, kiwango kile kile cha kitengo.",
          "why": "Uingizwaji unatumia thabiti kwenye masi mpya. Ukaguzi unaonyesha jozi mpya ina kiasi kile kile cha mgawanyo kama jozi ya kwanza. Jibu ni £20, sio £12.50 pamoja na makisio."
        }
      ],
      "answer": "£20"
    },
    {
      "id": "w2",
      "prompt": "Wafanyakazi sita wanaweza kukamilisha kazi kwa siku nane. Kwa kudhani wanafanya kazi kwa kiwango kile kile, wafanyakazi wanne watachukua muda gani?",
      "steps": [
        {
          "move": "Tafuta kiasi maalum cha kazi. Zidisha wafanyakazi kwa siku: 6 × 8 = siku za wafanyakazi 48.",
          "why": "Kazi ni jumla ya kiasi kile kile cha kazi. Kwa hiyo zao la wafanyakazi na siku ni thabiti. Hiki ni kigezo cha uwiano wa kinyume."
        },
        {
          "move": "Andika 4 × d = 48. Wafanyakazi wanne bado lazima wafanye siku zile zile za wafanyakazi 48.",
          "why": "Wafanyakazi wachache, lakini kila mmoja anafanya kazi kwa kiwango kile kile. Jumla ya kazi haibadiliki. Zao linakaa 48, kwa hiyo siku lazima zipande."
        },
        {
          "move": "Gawanya pande zote mbili kwa 4: d = 48 ÷ 4 = 12. Wafanyakazi wanne wanachukua siku kumi na mbili. Angalia: 4 × 12 = 48.",
          "why": "Mgawanyo unajitenga na wakati mpya. Ukaguzi unaonyesha zao linafanana na jozi ya kwanza. Jibu ni siku kumi na mbili, sio nane pamoja na mbili."
        }
      ],
      "answer": "siku 12"
    },
    {
      "id": "w3",
      "prompt": "Jedwali linaonyesha x = 2, 5, 8 na y = 7, 17.5, 28. Amua kama y iko katika uwiano wa moja kwa moja na x, na uandike uhusiano.",
      "steps": [
        {
          "move": "Gawanya kila y kwa x yake. 7 ÷ 2 = 3.5. 17.5 ÷ 5 = 3.5. 28 ÷ 8 = 3.5.",
          "why": "Uwiano wa moja kwa moja unahitaji kiasi kile kile cha mgawanyo kwa kila jozi. Kiasi tofauti cha mgawanyo kinamaanisha kiungo sio cha moja kwa moja, hata kama matokeo yanapanda."
        },
        {
          "move": "Kiasi cha mgawanyo ni 3.5 kila wakati. Kwa hiyo uhusiano uko katika uwiano wa moja kwa moja na k = 3.5.",
          "why": "Kiasi thabiti cha mgawanyo ndicho uwiano wa moja kwa moja unamaanisha. Thabiti inazidisha kila x ili kutoa y yake. Sio pengo kati ya maadili ya y yanayofuata."
        },
        {
          "move": "Andika y = 3.5x. Angalia na jozi ya tatu: 3.5 × 8 = 28, ambayo inalingana na jedwali.",
          "why": "Mlinganyo unazalisha kila jozi. Weka moja ya pembejeo za asili na upate pato lake kurudi. Huu ndio ukaguzi kwamba thabiti inatumika kwa usahihi."
        }
      ],
      "answer": "Ndiyo, y = 3.5x"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Kila uhusiano wa mstari ulionyooka ni uwiano wa moja kwa moja.",
      "whyItFails": "Uwiano wa moja kwa moja unahitaji kiasi thabiti cha mgawanyo na grafu inayopitia asili. Mstari y = 3x + 2 umenyooka, lakini kiasi chake cha mgawanyo kinabadilika. Katika x = 1 kiasi cha mgawanyo ni 5. Katika x = 2 ni 4. Hiyo +2 ni kiasi maalum ambacho hakipimiki na x. Kwa hiyo mara mbili ya x haifanyi y kuwa mara mbili.",
      "correction": "Jaribu kiasi cha mgawanyo, sio umbo. Gawanya y kwa x kwa angalau jozi mbili. Matokeo tofauti yanamaanisha uhusiano ni wa mstari lakini sio wa uwiano. Grafu pia lazima ipitie asili.",
      "contrast": {
        "wrong": "y = 3x + 2 ina uwiano kwa sababu grafu yake ni mstari ulionyooka",
        "right": "y = 3x ina uwiano. y = 3x + 2 ina malipo maalum, kwa hiyo kiasi chake cha mgawanyo kinabadilika"
      }
    },
    {
      "id": "m2",
      "belief": "Ikiwa kiasi kimoja kinapanda wakati kingine kinashuka, uhusiano ni uwiano wa kinyume.",
      "whyItFails": "Uhusiano unaopungua unaweza kufuata sheria yoyote. Kiasi y = 100 − 2x kinashuka kadiri x inavyopanda. Zao lake na x sio thabiti. Katika x = 5 zao ni 450. Katika x = 10 ni 800. Uwiano wa kinyume unahitaji zao kubaki sawa. Kisha jumla ile ile inagawanywa kati ya idadi inayobadilika.",
      "correction": "Zidisha jozi. Usihukumu kwa mwelekeo pekee. Oxy thabiti inamaanisha uwiano wa kinyume. Zao linalobadilika linamaanisha kupungua kunatoka kwa kitu kingine.",
      "contrast": {
        "wrong": "tangi linamwagika, kwa hiyo muda na kiasi viko katika uwiano wa kinyume",
        "right": "kiasi kinashuka, lakini zao thabiti pekee ndilo lingefanya uhusiano kuwa wa kinyume"
      }
    },
    {
      "id": "m3",
      "belief": "Thabiti ya uwiano ni kiasi kinachoongezwa kila wakati. Kwa hiyo jedwali lenye hatua sawa lina uwiano.",
      "whyItFails": "Hatua sawa zinamaanisha tofauti thabiti, sio kiasi thabiti cha mgawanyo. Chukua mfululizo 3, 6, 9, 12. Hatua zake ni sawa. Kiasi chake cha mgawanyo ni 3 kila wakati: 3/1 = 6/2 = 9/3 = 12/4 = 3. Kwa hiyo ina uwiano. Sasa chukua 5, 8, 11, 14. Hatua zake pia ni sawa. Lakini kiasi cha mgawanyo ni 5, 4, 3.67 na 3.5. Kwa hiyo hakina uwiano. Hatua sawa pekee haiwezi kuamua. Jaribio la kiasi cha mgawanyo linaamua.",
      "correction": "Tafuta k. kwa kugawanya pato moja kwa pembejeo yake. Kisha jaribu kiasi kile kile cha mgawanyo kwenye jozi nyingine. Tofauti thabiti sio uwiano thabiti.",
      "contrast": {
        "wrong": "5, 8, 11, 14 ina hatua thabiti ya 3, kwa hiyo ina uwiano",
        "right": "5/1, 8/2, 11/3 na 14/4 sio sawa, kwa hiyo uhusiano hauna uwiano"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Kalamu nne zinagharimu £6. Kwa kiwango kile kile, kalamu kumi zinagharimu kiasi gani?",
      "hint": "Tafuta gharama ya kalamu moja kwanza. Gawanya £6 kwa nne. Kisha zidisha kiwango hiki cha kitengo kwa kumi.",
      "answer": "£15, kwa sababu kalamu moja inagharimu £1.50 na 10 × 1.50 = 15",
      "feedback": {
        "correct": "Umepata kiwango cha kitengo na kukitumia kwa kalamu kumi. Kiasi kile kile cha mgawanyo kinatumika kwa jozi zote mbili.",
        "incorrect": "Kalamu nne zinagharimu £6, kwa hiyo kalamu moja inagharimu £1.50. Kalamu kumi zinagharimu mara kumi ya hiyo, ambayo ni £15. Kuongeza £6 na £9 kungefanya kazi kwa bahati tu."
      }
    },
    {
      "id": "p2",
      "prompt": "Mashine tano zinachukua masaa kumi na mawili kukamilisha kazi. Mashine sita zingechukua muda gani kwa kiwango kile kile?",
      "hint": "Jumla ya kazi ni thabiti. Zidisha mashine kwa masaa ili kupata masaa ya mashine. Kisha gawanya kwa sita.",
      "answer": "masaa 10, kwa sababu 5 × 12 = masaa ya mashine 60 na 60 ÷ 6 = 10",
      "feedback": {
        "correct": "Umetumia zao thabiti, sio tofauti thabiti. Kwa hiyo mashine ya ziada ilifupisha kazi kwa kiasi sahihi.",
        "incorrect": "Kazi maalum ni 5 × 12 = masaa ya mashine 60. Mashine sita zinachukua 60 ÷ 6 = masaa 10, sio kumi na mbili toa moja. Zao ndilo linalobaki thabiti."
      }
    },
    {
      "id": "p3",
      "prompt": "y iko katika uwiano wa kinyume na x. Wakati x = 5, y = 8. Tafuta y wakati x = 10.",
      "hint": "Uwiano wa kinyume una zao thabiti. Zidisha 5 kwa 8 ili kupata thabiti. Kisha gawanya kwa x mpya.",
      "answer": "4, kwa sababu 5 × 8 = 40 na 40 ÷ 10 = 4",
      "feedback": {
        "correct": "Umetumia zao thabiti na kukagua 10 × 4 = 40 pia. Uhusiano wa kinyume unashikilia.",
        "incorrect": "Thabiti ni 5 × 8 = 40. Thamani mpya ni 40 ÷ 10 = 4, sio 8 ÷ 2 kwa kukisia. Mara mbili ya x inafanya y kuwa nusu kwa sababu tu zao linakaa 40."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "y inalingana moja kwa moja na x. Wakati x = 6, y = 18. Tafuta y wakati x = 10.",
      "modelAnswer": "30",
      "marking": [
        "Inapata namba maalum kutoka kwa 18 ÷ 6 = 3.",
        "Inazidisha namba maalum kwa 10 ili kupata 30."
      ],
      "check": {
        "accepted": [
          "30"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Mwanafunzi anasema y = 3x + 2 ni sawia ya moja kwa moja kwa sababu kuongeza x mara mbili kunafanya sehemu ya 3x mara mbili. Eleza kwa nini uhusiano huo si sawia ya moja kwa moja.",
      "modelAnswer": "Uwiano wa moja kwa moja unahitaji kiasi y/x kuwa thabiti na grafu kupita kwenye asili. Kwa y = 3x + 2, wakati x = 1, y = 5 na y/x = 5; wakati x = 2, y = 8 na y/x = 4. Kiasi kimebadilika, kwa hiyo uhusiano si wa moja kwa moja. Kuongeza x mara mbili kunafanya 3x kuwa mara mbili, lakini 2 inayobadilika bado inalipwa mara moja; 2(3x + 2) = 6x + 4, wakati kuweka 2x kwenye sheria kunatoa 6x + 2, kwa hiyo matokeo hayako katika uwiano sawa. Mstari umenyooka lakini mteremko wake ni 2, si 0.",
      "marking": [
        "Inasema kuwa uwiano wa moja kwa moja unahitaji kiasi thabiti na grafu kupitia asili.",
        " Inahesabu viwango viwili, kama vile 5/1 na 8/2, na inaonyesha vinatofautiana.",
        " Inaeleza kuwa namba 2 isiyobadilika haipimiki na x, kwa hiyo kuongeza x mara mbili hakufanyi y kuwa mara mbili."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "y inalingana kinyume na x. Wakati x = 3, y = 4. Tafuta y wakati x = 6.",
      "modelAnswer": "2",
      "marking": [
        "Inapata zao thabiti 3 × 4 = 12.",
        "Inagawanya 12 kwa x mpya ili kupata 2."
      ],
      "check": {
        "accepted": [
          "2"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Muda wa safari ya mwendesha baiskeli unalingana kinyume na mwendo wa wastani kwa njia fulani. Kwa kasi ya km/h 15 safari inachukua dakika 40. Inachukua muda gani kwa kasi ya km/h 20, na ni mwendo gani wa wastani ambao ungefanya safari ichukue dakika 30?",
      "whyItTransfers": "Mwanafunzi anapaswa kuchagua uwiano wa kinyume kutoka kwa hali halisi, kupata namba maalum kutoka kwa muda na kasi badala ya idadi ya wafanyakazi, na kisha kutumia namba hiyo hiyo katika pande mbili. Vipimo ni tofauti na mifano ya somo, kwa hiyo hali isiyobadilika inapaswa kueleweka badala ya kufananishwa na jedwali lililokaririwa.",
      "answer": "Zao ni 15 × 40 = 600 kasi-dakika. Kwa kasi ya km/h 20 muda ni 600 ÷ 20 = dakika 30. Kwa safari ya dakika 30 kasi ni 600 ÷ 30 = km/h 20, ambayo inakubaliana na matokeo ya kwanza. Zao linabaki 600 kwa sababu njia ni ile ile; kuongeza kasi mara mbili kunapunguza muda nusu, lakini kwa sababu tu umbali umewekwa maalum.",
      "marking": [
        "Inazidisha 15 kwa 40 ili kupata namba maalum 600.",
        "Inagawanya 600 kwa 20 ili kupata dakika 30.",
        "Inagawanya 600 kwa 30 ili kupata km/h 20.",
        " Inaeleza kuwa umbali uliowekwa unafanya zao kuwa thabiti, kwa hiyo uhusiano ni wa kinyume."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Kama y inalingana moja kwa moja na x na y = 12 wakati x = 4, tafuta y wakati x = 7.",
      "answer": "21. Namba maalum ni 12 ÷ 4 = 3, kwa hiyo y = 3 × 7 = 21; kiasi ni 3 kwa jozi zote mbili.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Kama y inalingana kinyume na x na y = 5 wakati x = 6, tafuta y wakati x = 15.",
      "answer": "2. Zao ni 30, kwa hiyo y = 30 ÷ 15 = 2; zao ni 30 kwa jozi zote mbili.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Jedwali linatoa x = 1, 2, 3 na y = 4, 7, 10. Je, y inalingana moja kwa moja na x? Eleza kwa sentensi moja.",
      "answer": "Hapana: viwango ni 4, 3.5 na 3.33, kwa hiyo si thabiti. Tofauti sawa za 3 zinaonyesha uhusiano wa mstari, sio wa uwiano.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Je, unaweza kupima uwiano wa moja kwa moja kwa kuangalia kiasi thabiti na asili?",
    "Je, unaweza kupata namba maalum ya uwiano na kuitumia kupima wingi?",
    "Je, unaweza kutambua uwiano wa kinyume kutoka kwa zao thabiti na kutumia y = k/x?",
    "Je, unaweza kutofautisha mahusiano ya uwiano na mistari inayopanda au kushuka tu?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kila uhusiano unasomwa kama sentensi — y inalingana na k mara x, au x mara y inalingana na k — na kila jedwali linafafanuliwa na jozi zake badala ya msimamo wa safu pekee."
    },
    {
      "need": "dyslexia",
      "alternative": "Jaribio limeandikwa kwenye mstari wake kabla ya aljebra: gawanya kwa uwiano wa moja kwa moja, zidisha kwa uwiano wa kinyume, kisha uandike mlinganyo."
    },
    {
      "need": "motor",
      "alternative": "Majibu yanaandikwa kama thamani au mlinganyo mfupi; hakuna uchoraji wa grafu au buruta inayohitajika kuonyesha uhusiano."
    },
    {
      "need": "colour-vision",
      "alternative": "Grafu inafafanuliwa na mteremko wake na kiasi chake thabiti, kwa hiyo tofauti ya rangi kati ya mistari si ushahidi pekee."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Imeandikwa kwa ajili ya OpenMind.",
      "reproduction": "none",
      "note": "Maelezo yote, majedwali, mifano iliyofanyiwa kazi, vipengele vya mazoezi na uhamisho wa kuendesha baiskeli ni asili ya OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Upeo uliotajwa dhidi ya yaliyomo yaliyochapishwa ya somo la hisabati la GCSE kwa uwiano, sawia na viwango vya mabadiliko.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Timu ya mtaala wa OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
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

export const SWAHILI_TITLE = "Uwiano";
