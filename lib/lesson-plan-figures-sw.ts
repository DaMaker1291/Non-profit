import type { FigureSpec } from "./types";

/** Swahili versions of the plan figure shown beside the Swahili lesson audio.
 *  Geometry and numbers match the English plan figure; only labels and the
 *  caption are translated into school Swahili. */
export const SWAHILI_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  multiplication: {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 3, label: "3" }],
      heightParts: [{ units: 4, label: "4" }],
      emphasis: ["12"],
    },
    caption:
      "Safu nne za viti vitatu, vimechorwa kama mstatili. Eneo lake ni 3 × 4 = 12, na kugeuza mstatili huo huo kwa ubavu kunatoa 4 × 3 — viti kumi na mbili vilevile, ndiyo sababu mpangilio wa vigawo haubadilishi zao.",
  },
  negatives: {
    spec: { kind: "number-line", min: -6, max: 10, from: 5, to: 8 },
    caption:
      "Anza kwenye 5. Kutoa −3 ni kuondoa mwendo wa kushoto, kwa hiyo safari inakwenda KULIA hadi 8 — mwelekeo hubadilika kwa sababu ya ishara.",
  },
  fractions: {
    spec: { kind: "pie", sectorDegrees: 270, label: "3/4", slices: 4 },
    caption:
      "Sehemu tatu za robo ya kizima kimoja. Mduara ni 1. Sehemu iliyotiwa rangi ni tatu kati ya vipande vinne sawa. Robo ni kipande kimoja. Vitatu hutengeneza 3/4. Vinne vingejaza mduara.",
  },
  "fraction-ops": {
    spec: { kind: "pie", sectorDegrees: 240, slices: 6, label: "2/3 = 4/6", showDegrees: false },
    caption:
      "2/3 zilizokatwa katika sehemu za sita: kiasi hicho hicho kilichotiwa rangi ni vipande vinne kati ya sita sawa, kwa sababu kukata kila 1/3 kwa nusu huongeza hesabu mara mbili na kupunguza ukubwa kwa nusu. Kwa hiyo 2/3 = 4/6 — na sasa 5/6 inaweza kujumlishwa moja kwa moja, kwa sababu zote zinahesabiwa kwa sita.",
  },
  "factors-primes": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 6, label: "6" }],
      heightParts: [{ units: 6, label: "6" }],
    },
    caption:
      "Mstatili wa 6 kwa 6 una eneo 36: 6 × 6 = 36, kwa hiyo 6 ni kigawo cha 36 mara mbili. Jozi nyingine za vigawo ni 1 × 36, 2 × 18, 3 × 12 na 4 × 9; kila jozi huzidisha kupata 36, na uandikaji wake kama zao la namba za kwanza ni 2² × 3².",
  },
  "order-ops": {
    spec: {
      kind: "flow",
      nodes: [
        { id: "expression", label: "3 + 4 × 2²", kind: "start" },
        { id: "indices", label: "vipeo kwanza", detail: "2² = 4" },
        { id: "multiply", label: "kisha zidisha", detail: "4 × 4 = 16" },
        { id: "add", label: "kisha jumlisha", detail: "3 + 16 = 19", kind: "end" },
      ],
      edges: [
        { from: "expression", to: "indices" },
        { from: "indices", to: "multiply" },
        { from: "multiply", to: "add" },
      ],
    },
    caption:
      "Mpangilio wa shughuli ni mpangilio, si orodha: usemi uleule hutoa 19 wakati kipeo kinahesabiwa kwanza, kisha kuzidisha, na mwisho kujumlisha. Kubadilisha mpangilio huo hutoa jibu tofauti, ndiyo sababu mfululizo umechorwa kushoto kwenda kulia kuelekea chini.",
  },
  "indices-intro": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 2, label: "x" }],
      heightParts: [{ units: 2, label: "x" }],
    },
    caption:
      "Mraba wa upande x una eneo x²: x × x = x². Kuzidisha vipeo vya msingi uleule hujumlisha vipeo, na kipeo cha kipeo huzidisha vipeo.",
  },
  "algebra-expressions": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 1, label: "x" }, { units: 4, label: "4" }],
      heightParts: [{ units: 3, label: "3" }],
    },
    caption:
      "3(x + 4) kama eneo: safu tatu, kila moja ina x na 4. Sehemu zinasomeka 3x na 12 — 12 ni muhula unaoachwa mtu anapoandika 3x + 4.",
  },
  "algebra-expand": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 2, label: "2" }],
    },
    caption:
      "(x + 3)(x + 2) imechorwa kama sehemu nne: x², 2x, 3x na 6. Muhula wa kati wa jibu ni sehemu mbili za kuvuka zilizojumlishwa, na kuacha moja wapo ndiyo hasa jinsi x² + 6 inavyoonekana badala yake.",
  },
  "linear-equations": {
    spec: { kind: "balance", left: { bags: 3, units: 5 }, right: { bags: 0, units: 20 } },
    caption:
      "3x + 5 = 20 kama mizani: mifuko mitatu na 5 upande mmoja dhidi ya 20 upande mwingine. Ondoa 5 pande zote mbili, na mifuko mitatu inabaki na 15 — kwa hiyo mfuko mmoja ni 5.",
  },
  coordinates: {
    spec: {
      kind: "axes",
      xMin: -1,
      xMax: 4,
      yMin: -1,
      yMax: 6,
      points: [{ at: [0, 1] }, { at: [1, 3] }, { at: [2, 5] }],
      lines: [{ from: [-1, -1], to: [2.5, 6] }],
    },
    caption:
      "y = 2x + 1 imechorwa: kutoka (0, 1) kila hatua ya 1 kulia husogea 2 juu, kwa hiyo pointi ziko kwenye mstari mmoja ulionyooka. Mstari uliopinda ungekuwa kosa la hesabu kwenye jedwali, si ugunduzi.",
  },
  "straight-lines": {
    spec: {
      kind: "axes",
      xMin: -1,
      xMax: 4,
      yMin: -3,
      yMax: 6,
      lines: [{ from: [-1, -3], to: [3, 5] }],
      points: [{ at: [0, -1], label: "c" }],
      gradient: { from: [1, 1], to: [3, 5] },
    },
    caption:
      "y = 2x − 1 na pembetatu ya kupanda/kwenda mbele imechorwa juu yake: 2 mbele na 4 juu, kwa hiyo mteremko ni 4 ÷ 2 = 2. Mstari hukutana na shoka la wima kwenye c, hatua moja chini ya sifuri — hiyo ni namba iliyo baada ya x, si mahali unapokutana na shoka lingine.",
  },
  quadratics: {
    spec: {
      kind: "axes",
      xMin: -6,
      xMax: 1,
      yMin: -2,
      yMax: 8,
      curve: { a: 1, b: 5, c: 6 },
      points: [{ at: [-2, 0] }, { at: [-3, 0] }],
      lines: [{ from: [-2.5, -2], to: [-2.5, 8], dashed: true }],
    },
    caption:
      "y = x² + 5x + 6 imechorwa kutoka vizidishi vyake: inavuka shoka la mlalo kwenye −2 na −3, mizizi miwili ambayo utenganishaji kwa vigawo hutoa, na hugeuka kwenye mstari wa vitone katikati kabisa. Jozi ya majibu isiyo na mkato huo ni jozi ambayo aljebra iliikosea.",
  },
  surds: {
    spec: { kind: "surd-square", total: 50, parts: 25 },
    caption:
      "Mraba wa eneo 50 uliokatwa katika miraba 25 sawa: kila mraba mdogo una eneo 2, kwa hiyo upande wake ni √2, na mraba mkubwa una vitano vyake kwenye kila ubavu. Ndiyo sababu √50 = 5√2 — mzizi ni ubavu wa mraba, umechorwa.",
  },
  "completing-square": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      emphasis: ["9"],
    },
    caption:
      "x² + 6x imechorwa kama umbo: mraba wa x kwa x pamoja na vipande viwili vya 3 kwa x (3x kila kimoja), na pengo mahali visipokutana. 9 iliyotiwa alama ni kona inayoifunga, kwa hiyo x² + 6x + 9 = (x + 3)².",
  },
  "electricity-circuits": {
    spec: {
      kind: "axes",
      xMin: 0,
      xMax: 5,
      yMin: 0,
      yMax: 12,
      lines: [{ from: [0, 0], to: [4, 8] }],
      gradient: { from: [0, 0], to: [4, 8] },
    },
    caption:
      "Grafu ya mkondo dhidi ya tofauti ya uwezo kwa kikinzanishi kisichobadilika: mstari hupita kwenye kipenyo na ni ulionyooka, kwa hiyo V ni sawia na I. Mteremko wa mstari huu ni ukinzani (8 V ÷ 4 A = 2 Ω).",
  },
  "moles-calcs": {
    spec: { kind: "chem", variant: "mole" },
    caption:
      "Moli moja ya maji ina molekuli 6.02 × 10²³ na ina uzito wa 18 g. Moli ni hesabu ya chembe, si uzito; uzito wa moli ni daraja kati ya hesabu na mizani.",
  },
  "equations-stoich": {
    spec: {
      kind: "particles",
      left: [{ atoms: ["H", "H"], count: 2 }, { atoms: ["O", "O"], count: 1 }],
      right: [{ atoms: ["O", "H", "H"], count: 2 }],
    },
    caption:
      "2H₂ + O₂ → 2H₂O kama chembe. Kushoto: molekuli mbili za hidrojeni (atomi nne za H) na molekuli moja ya oksijeni (atomi mbili za O). Kulia: molekuli mbili za maji, kila moja ina O moja na H mbili — H nne na O mbili tena. Atomi zimepangwa upya, hazijaumbwa wala kuharibiwa; kizidishi 2 huongeza hesabu ya molekuli mara mbili, ndiyo sababu hesabu ya atomi haibadiliki.",
  },
  "energy-changes": {
    spec: { kind: "energy-profile", reaction: "H₂ + Cl₂ → 2HCl", activation: 150, delta: -185 },
    caption:
      "Profaili ya mmenyuko kwa H₂ + Cl₂ → 2HCl, ya mfano na si kwa kipimo. Shoka la wima ni nishati; R ni vitu vinavyotikia na P ni bidhaa. Kilele ni hali ya mpito, na Eₐ ni nishati ya uanzishaji — kizuizi ambacho mgongano lazima upite. P iko chini ya R, kwa hiyo bidhaa zina enthalpi ndogo: ΔH ni hasi na mmenyuko ni wa kutoa joto. Kizuizi kimechorwa kuonyesha wazo, si thamani iliyopimwa.",
  },
  cells: {
    spec: { kind: "cell", variant: "plant" },
    caption:
      "Seli ya mmea, ya mfano na si kwa kipimo. 1 kiini, kinachoshikilia DNA; 2 sitoplazimu, ambako athari nyingi hufanyika; 3 vakuoli kubwa la kudumu; 4 kloroplasti, inayoshikilia klorofili; 5 mitochondria, ambapo upumuaji wa aerobiki hutoa nishati; 6 ukutaseli wa selulosi, nje ya kiwamboseli. Ukutaseli hutoa umbo na msaada; kiwamboseli kilicho ndani kidogo ni kizuizi kinachochagua kinachoingia na kutoka.",
  },
  photosynthesis: {
    spec: {
      kind: "axes",
      xMin: 0,
      xMax: 10,
      yMin: 0,
      yMax: 8,
      xLabel: "ukali wa mwanga",
      yLabel: "kasi ya usanisinuru",
      points: [{ at: [0, 0] }, { at: [2, 3] }, { at: [4, 5] }, { at: [6, 6] }, { at: [8, 6] }, { at: [10, 6] }],
    },
    caption:
      "Kasi ya usanisinuru dhidi ya ukali wa mwanga. Pointi hupanda wakati mwanga ni kikwazo, kisha hutambaa: baada ya hapo kipengele kingine, kama kaboni dioksidi au halijoto, ndicho kinachozuia.",
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "robo",
      "showDegrees": false
    },
    "caption": "Sekta ni sehemu ya duara zima. Sekta ya 90° ni robo ya eneo na robo ya mzingo: eneo = (90/360)πr², urefu wa tao = (90/360) × 2πr."
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "muda (s)",
      "yLabel": "kazi iliyofanywa (J)",
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            5,
            10
          ]
        }
      ]
    },
    "caption": "Nguvu ni kazi inayofanywa kwa sekunde moja. Mstari huu unaonyesha kwamba 10 J zilihamishwa kwa 5 s, kwa hiyo nguvu ni 2 W; mteremko ni nguvu, na mstari wenye mteremko mkubwa zaidi ungeonyesha kazi hiyo hiyo ikifanywa kwa muda mfupi."
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "umbali",
      "yLabel": "shinikizo",
      "markers": [
        {
          "at": 0.083,
          "label": "mgandamizo"
        },
        {
          "at": 0.25,
          "label": "upanuzi"
        }
      ]
    },
    "caption": "Sauti ni wimbi la shinikizo: chembe hukusanyika pamoja kwenye mgandamizo na kutawanyika kwenye upanuzi. Wimbi hupeleka nishati kupitia njia bila kubeba chembe pamoja nalo, ndiyo sababu muundo husogea lakini hewa haisogei."
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "Anza kwenye 7 na ongeza 5. Mshale unasogea sehemu tano kuelekea kulia na kutua kwenye 12. Kuongeza ni mwendo kando ya mstari, na ishara ya namba huweka mwelekeo."
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "Anza saa 12 na utoe 5. Mshale unasogea nafasi tano kushoto na kutua saa 7. Kutoa namba chanya ni msogeo wa kushoto, na kutoa namba hasi huigeuza."
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "Dira zima ni 12, imekatwa katika vipande vitatu sawa. Kipande kimoja ni 4, kwa hivyo 12 ÷ 3 = 4. Mgawanyiko unauliza ni kiasi gani kinakaa katika kundi moja wakati zima linapogawanywa kwa usawa."
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "Duru hii ndiyo nzima, iliyokatwa katika sehemu tano sawa. Sehemu mbili zimepakwa rangi na tatu hazijapakwa, kwa hivyo sehemu zilizopakwa na zisizopakwa ziko katika uwiano wa 2:3."
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "27 iko umbali wa nafasi tatu kutoka 30 na nafasi saba kutoka 20, kwa hivyo inakamilishwa hadi 30. Makumi ya karibu zaidi ni mwisho wa muda ambao uko karibu, siyo namba inayofuata tu kando ya mstari."
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"sogeza nukta nafasi 4","detail":"kipeo cha kumi huhesabu nafasi hizo"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "Namba moja, njia mbili. Kipeo cha kumi huonyesha umbali ambao nukta inasogea. Nafasi nne chanya huibadilisha 3.2 kuwa 32,000. Kipeo hasi husogeza nukta kushoto badala yake, na hiyo hutengeneza namba ndogo."
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "Mshale unaonyesha kila thamani kubwa kuliko 2. Duara lililo wazi kwenye 2 linaonyesha kuwa 2 yenyewe haimo kwenye kundi hili. Duara lililojazwa lingejumuisha."
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "Mistari miwili inayokatana katika (2, 3). Pointi hiyo ipo kwenye mistari yote miwili, kwa hivyo x = 2 na y = 3 vinatatua milinganyo yote miwili kwa wakati mmoja. Hakuna pointi nyingine iliyo kwenye mistari yote miwili. Jozi hiyo ndiyo suluhisho pekee."
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "Mkondo wa mraba y = x² − 4x + 3 na mstari y = x − 1. Zinagongana katika pointi mbili, (1, 0) na (4, 3). Pointi zote mbili zinatimiza milinganyo yote miwili, kwa hivyo jibu ni jozi ya jozi."
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "Grafu ya f(x) = 2x + 1 iliyochorwa dhidi ya x na f(x). Saa x = 2 pato ni 5. Kila pembejeo ina nukta moja haswa kwenye mstari, ambayo ndiyo inafanya sheria kuwa kazi."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Pembetatu ya kulia yenye miguu 3 na 4 na hypotenuse 5. Imesimama kwenye pembe iliyopangwa, upande wa kinyume ni 3 na upande wa karibu ni 4. Tangent ya angle hiyo ni 3/4."
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "Grafu mbili za sine na kosine ya pembe sawa. Wanavuka pale sinθ = cosθ. Hiyo hutokea kwa 45 ° katika roboduara ya kwanza. Kuvuka ni pembe ambayo maadili yote mawili ni sawa. Kuna kivuko kimoja katika kila zamu ya 360°."
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "Chord AB yenye radii mbili hadi A na B. Pembe iliyo katikati O imewekwa alama 2θ. Pembe ya C, kwenye safu sawa, imewekwa alama θ. Pembe ya kati ni pembe mara mbili kwenye ukingo."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Pande mbili fupi ni 3 na 4. Hypotenuse ni upande ulio kinyume na pembe ya kulia, na 3² + 4² = 5², hivyo urefu wake ni 5. Picha inaashiria upande usiojulikana badala ya kuchapisha jibu."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"sambamba"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"ya kuvuka"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "Mstari hukata mistari miwili inayofanana. Pembe mbili zilizo na alama hukaa katika kona sawa katika kila kivuko, kwa hivyo zote mbili ni 45°. Pembe sawa kama hii ni ushahidi kwamba mistari hukaa sambamba."
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "Mstatili 5 kwa 3 una eneo 15 vitengo vya mraba, vinavyopatikana kwa kuzidisha safu na safu wima zake; mzunguko wake ni vitengo 5 + 3 + 5 + 3 = 16. Eneo huhesabu uso, mzunguko hupima makali, na lebo za kuchora zote mbili."
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15 sentimita"},{"from":[4,0],"to":[4,3],"label":"15 sentimita"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15 sentimita"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "Mchemraba wenye kingo zake tatu zilizoandikwa 4 cm, 2 cm na 3 cm. Kuzizidisha kunatoa 4 × 2 × 3 = 24 cm³, idadi ya cubes ya cm 1 inayoijaza. Hesabu hiyo ni nafasi ndani ya sanduku."
  },
};

export function swahiliPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return SWAHILI_PLAN_FIGURES[conceptId] ?? figure;
}
