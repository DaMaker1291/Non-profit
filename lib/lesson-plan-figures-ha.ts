import type { FigureSpec } from "./types";

/** Hausa versions of the plan figure shown beside the Hausa lesson audio.
 *  Geometry and numbers match the English, Hindi and Bengali plan figure; only labels
 *  and the caption are translated into school Hausa. Labels stay short for
 *  320 px. */
export const HAUSA_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  multiplication: {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 3, label: "3" }],
      heightParts: [{ units: 4, label: "4" }],
      emphasis: ["12"],
    },
    caption:
      "Jera huɗu na kujeru uku, a matsayin murabba'i mai zurfi. Fanninsa 3 × 4 = 12, kuma kwance shi da juyawa yana ba da 4 × 3 — kujeru goma sha biyu ɗaya ne, don haka tsarin maɓalli ba ya canza samfur.",
  },
  negatives: {
    spec: { kind: "number-line", min: -6, max: 10, from: 5, to: 8 },
    caption:
      "Fara daga 5. Cire −3 na nufin kawar da tafiya ta zuwa hagu, don haka tafiyar tana zuwa dama har 8 — alamar ta canza shugabanci.",
  },
  fractions: {
    spec: { kind: "pie", sectorDegrees: 270, label: "3/4", slices: 4 },
    caption:
      "Kashi uku cikin huɗu na cikakken da'ira. Cikakkiyar da'ira 1 ce. Yankin da aka yi inuwa uku ne cikin huɗu daidai. Ɗaya cikin huɗu na nufin yanki ɗaya. Yanki uku suna yin 3/4. Yanki huɗu suna cika da'irar.",
  },
  "fraction-ops": {
    spec: { kind: "pie", sectorDegrees: 240, slices: 6, label: "2/3 = 4/6", showDegrees: false },
    caption:
      "An raba 2/3 zuwa ɓangare shida: adadin inuwa ɗaya yanzu huɗu ne cikin ɓangare shida daidai, domin raba kowane 1/3 rabi yana ninka adadi ya rage girmansa. Don haka 2/3 = 4/6 — kuma yanzu ana iya ƙara 5/6 kai tsaye, domin duka ana ƙirgawa a cikin shida.",
  },
  "factors-primes": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 6, label: "6" }],
      heightParts: [{ units: 6, label: "6" }],
    },
    caption:
      "Fannin murabba'i mai zurfi 6 × 6 shi ne 36: 6 × 6 = 36, don haka 6 ya ninka 36 sau biyu. Sauran maɓallan lamba su ne 1 × 36, 2 × 18, 3 × 12 da 4 × 9; kowace jodi tana ba da 36, kuma 36 a ɓangaren lambobin farko shi ne 2² × 3².",
  },
  "order-ops": {
    spec: {
      kind: "flow",
      nodes: [
        { id: "expression", label: "3 + 4 × 2²", kind: "start" },
        { id: "indices", label: "Maɗaukaki da farko", detail: "2² = 4" },
        { id: "multiply", label: "Sannan ninkawa", detail: "4 × 4 = 16" },
        { id: "add", label: "A ƙarshe tarawa", detail: "3 + 16 = 19", kind: "end" },
      ],
      edges: [
        { from: "expression", to: "indices" },
        { from: "indices", to: "multiply" },
        { from: "multiply", to: "add" },
      ],
    },
    caption:
      "Tsarin ayyukan lissafi tsari ne, ba jeri kawai ba: maɗaukaki da farko, sannan ninkawa, a ƙarshe tarawa suna ba da 19 daga magana ɗaya. Canza tsari yana ba da amsa dabam, don haka an zana tafiyar daga sama zuwa ƙasa.",
  },
  "indices-intro": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 2, label: "x" }],
      heightParts: [{ units: 2, label: "x" }],
    },
    caption:
      "Fannin murabba'i mai gefen x shi ne x²: x × x = x². Idan aka ninka maɗaukaki na tushe ɗaya, maɗaukakin yana ƙaruwa, kuma maɗaukin maɗauki yana ninkawa.",
  },
  "algebra-expressions": {
    spec: {
      kind: "rectangle",
      widthParts: [{ units: 1, label: "x" }, { units: 4, label: "4" }],
      heightParts: [{ units: 3, label: "3" }],
    },
    caption:
      "3(x + 4) a matsayin fanni: jera uku, kowace tana da x da 4. Sassan su ne 3x da 12 — 12 ita ce kalmar da ta ɓace idan aka rubuta 3x + 4.",
  },
  "algebra-expand": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 2, label: "2" }],
    },
    caption:
      "(x + 3)(x + 2) an zana ta sassa huɗu: x², 2x, 3x da 6. Tsakiyar kalmar amsa ita ce tarin sassan gefe biyu, kuma barin ɗaya yana nuna x² + 6 kawai.",
  },
  "linear-equations": {
    spec: { kind: "balance", left: { bags: 3, units: 5 }, right: { bags: 0, units: 20 } },
    caption:
      "3x + 5 = 20 a matsayin ma'auni: gefe ɗaya jaka uku da 5, ɗaya kuma 20. Cire 5 daga kowane gefe yana barin 15 don jaka uku — don haka darajar jaka ɗaya 5 ce.",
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
      "An zana y = 2x + 1: daga (0, 1), kowane mataki 1 zuwa dama yana hawa 2 sama, don haka wuraren suna kan layi madaidaici. Layi mai lanƙwasa yana nufin kuskure a lissafin jeri, ba sabon abu ba.",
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
      "An zana y = 2x − 1 da alwatiran gangara a kansa: 2 zuwa dama da 4 sama, don haka gangara 4 ÷ 2 = 2. Layin yana ratsa gidan tsaye a c, ƙasa da sifili ɗaya — wannan shi ne lambar bayan x, ba wurin yankewa na wani gida ba.",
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
      "An zana y = x² + 5x + 6 daga maɓallansa: yana ratsa gidan kwance a −2 da −3, waɗannan su ne tushen biyu da suka ba da maɓallan, kuma jujjuyawar tana tsakiyar su. Jodin amsa da bai ratsa wannan layin ba shi ne jodin da lissafin aljebra ya yi kuskure.",
  },
  surds: {
    spec: { kind: "surd-square", total: 50, parts: 25 },
    caption:
      "Murabba'in fanni 50 an raba shi zuwa ƙananan murabba'i 25 daidai: fannin kowane ƙaramin murabba'i 2 ne, don haka gefensa √2, kuma kowane gefen babban murabba'in yana da biyar daga cikinsu. Don haka √50 = 5√2 — tushen murabba'i shi ne gefen murabba'i, a zana.",
  },
  "completing-square": {
    spec: {
      kind: "rectangle",
      heightParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      widthParts: [{ units: 1, label: "x" }, { units: 3, label: "3" }],
      emphasis: ["9"],
    },
    caption:
      "x² + 6x a matsayin siffa: murabba'in x × x da filaye biyu na 3 × x (kowace 3x), da kuma kusurwa mara komai inda ba su haɗu ba. Alamar 9 tana cika wannan kusurwa, don haka x² + 6x + 9 = (x + 3)².",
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
      "Jadawalin halin lantarki da bambancin ƙarfin lantarki don tsayayyen turance: layin yana ratsa asali kuma madaidaici ne, don haka V yana daidai gwargwado da I. Gangar wannan layin ita ce turance (8 V ÷ 4 A = 2 Ω).",
  },
  "moles-calcs": {
    spec: { kind: "chem", variant: "mole" },
    caption:
      "Mol ɗaya na ruwa yana da 6.02 × 10²³ kwayoyin halitta kuma nauyinsa 18 g. Mol ita ce ƙidaya kwayoyin halitta, ba nauyi ba; nauyin mol shi ne gada tsakanin ƙidaya da ma'auni.",
  },
  "equations-stoich": {
    spec: {
      kind: "particles",
      left: [{ atoms: ["H", "H"], count: 2 }, { atoms: ["O", "O"], count: 1 }],
      right: [{ atoms: ["O", "H", "H"], count: 2 }],
    },
    caption:
      "2H₂ + O₂ → 2H₂O a matsayin kwayoyin halitta. A hagu: kwayoyin hydrogen biyu (atoms H huɗu) da kwayoyin oxygen ɗaya (atoms O biyu). A dama: kwayoyin ruwa biyu, kowanne yana da O ɗaya da H biyu — sake samun H huɗu da O biyu. An sake tsara atoms kawai, ba a ƙirƙira ko lalata su ba; coefficient 2 yana ninka adadin kwayoyin, don haka ƙididdigar atoms ba ta canzawa.",
  },
  "energy-changes": {
    spec: { kind: "energy-profile", reaction: "H₂ + Cl₂ → 2HCl", activation: 150, delta: -185 },
    caption:
      "Bayanan makamashi na H₂ + Cl₂ → 2HCl, misali ne kawai, ba a ma'auni ba. Gidan tsaye makamashi ne; R abubuwan da suka shiga, P kuma kayan da aka samu. Kololuwar matsayin miyagun abubuwa ne, Eₐ kuma makamashin fara aiki — shingen da karo dole ya wuce. P yana ƙasa da R, don haka enthalpy na samfur ya ragu: ΔH mara kyau ne kuma abin da ya faru yana fitar da zafi. An zana shingen don kwatanta kawai, ba a auna shi ba.",
  },
  cells: {
    spec: { kind: "cell", variant: "plant" },
    caption:
      "Ƙwayar halitta ta shuka, misali ne kawai, ba a ma'auni ba. 1 nucleus, wanda ke riƙe DNA; 2 ruwan ƙwayar halitta, inda mafi yawan abubuwa ke faruwa; 3 wurin ajiya babba na dindindin; 4 chloroplast, wanda ke da chlorophyll; 5 mitochondria, inda numfashi na oxygen yake ba da makamashi; 6 katangar ƙwayar halitta ta cellulose, a wajen fatun ƙwayar halitta. Katangar tana ba da siffa da goyan baya; fatun siriri na ciki shi ne ƙofar da ke zaɓar abin da ke shiga da fita.",
  },
  photosynthesis: {
    spec: {
      kind: "axes",
      xMin: 0,
      xMax: 10,
      yMin: 0,
      yMax: 8,
      xLabel: "Ƙarfin haske",
      yLabel: "Saurin gina abinci da haske",
      points: [{ at: [0, 0] }, { at: [2, 3] }, { at: [4, 5] }, { at: [6, 6] }, { at: [8, 6] }, { at: [10, 6] }],
    },
    caption:
      "Saurin gina abinci da haske tare da ƙarfin haske. Yayin da haske yake iyakancewa, wuraren suna hawa sama, sannan suna daidaitawa: bayan haka wani abu ne, kamar carbon dioxide ko zafin jiki, yake iyakancewa.",
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "kwata",
      "showDegrees": false
    },
    "caption": "Sashin da'ira wani kaso ne na dukan da'irar. Sashen 90° shine kwata na yanki kuma kwata na kewaye: yanki = (90/360)πr², tsawon baka = (90/360) × 2πr."
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "lokaci (s)",
      "yLabel": "aikin da aka yi (J)",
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
    "caption": "Ƙarfi shine aikin da ake yi a cikin daƙiƙa ɗaya. Wannan layin yana nuna cewa an tura 10 J cikin 5 s, don haka ƙarfi shine 2 W; gangaren layin shine ƙarfi, kuma gangare mafi girma zai nuna an yi aiki ɗaya cikin lokaci kaɗan."
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "nisa",
      "yLabel": "matsi",
      "markers": [
        {
          "at": 0.083,
          "label": "matsewa"
        },
        {
          "at": 0.25,
          "label": "faɗaɗawa"
        }
      ]
    },
    "caption": "Sauti igiyar matsi ce: barbashi suna taruwa a matsewa kuma suna watsewa a faɗaɗawa. Igiyar tana ɗaukar makamashi ta cikin matsakaici ba tare da ɗaukar barbashin ba, shi ya sa tsarin yana motsi amma iska ba ta motsawa."
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "Fara a 7 sannan ƙara 5. Kibiya tana motsawa wurare biyar zuwa dama kuma ta sauka a 12. Ƙari shine motsi tare da layi, kuma alamar lambar tana saita alkibla."
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "Fara a 12 kuma rage 5. Kibiya tana motsawa wurare biyar zuwa hagu kuma tana sauka a 7. Ragewa lamba mai kyau ita ce motsi zuwa hagu, kuma ragewa lamba marar kyau tana juya shi."
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "Dukan da'irar 12 ce, an raba ta zuwa sassa uku daidai. Sashe ɗaya 4 ne, don haka 12 ÷ 3 = 4. Rarraba yana tambayar nawa ne ke cikin rukuni ɗaya idan an raba gaba ɗaya daidai."
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "Da'irar ita ce duka, an raba ta kashi biyar daidai. Kashi biyu an yi musu rini kuma uku ba a yi musu ba, don haka rabon da aka yi wa rini da wanda ba a yi wa ba yana cikin rabon 2:3."
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "27 tana da tazara guda uku daga 30 kuma guda bakwai daga 20, don haka ana karkata ta zuwa 30. Goman da ta fi kusa ita ce gefen da ya fi kusa a wannan tazara, ba kawai lamba ta gaba ba."
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"matsar da digon wuri wurare 4","detail":"maɗaukakin goma yana ƙidaya wuraren"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "Lamba ɗaya, hanyoyi biyu. Maɗaukakin goma yana faɗin nisan da digon ke matsawa. Wurare huɗu tabbatattu suna juya 3.2 zuwa 32,000. Maɗaukaki korau yana matsar da digon zuwa hagu a maimakon haka, kuma hakan yana samar da ƙaramin lamba."
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "Kibiyar tana nuna kowanne adadi da ya fi 2 girma. Da'irar da ba ta cika ba a 2 tana nuna cewa 2 kansa baya cikin rukunin. Da'irar da ta cika za ta haɗa shi."
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "Layuka biyu da suka haɗu a (2, 3). Wannan wurin yana kan layukan duka biyu, don haka x = 2 da y = 3 suna warware duka daidaiton biyu a lokaci guda. Babu wani wurin da yake kan layukan biyu. Wannan biyun su ne mafita guda ɗaya kawai."
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "Karkatacciyar layin y = x² − 4x + 3 da kuma madaidaicin layi y = x − 1. Sun haɗu a wurare biyu, (1, 0) da (4, 3). Duk wuraren biyu suna dacewa da daidaitattun biyu, don haka amsar ita ce ma'auratan ma'aurata."
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "Hoton f(x) = 2x + 1 da aka zana akan x da f(x). A x = 2 abin da ake fitarwa shine 5. Kowane shigarwa yana da maki ɗaya daidai akan layi, wanda shine abin da ke sa ƙa'idar aiki."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Dama triangle tare da ƙafafu 3 da 4 da hypotenuse 5. Tsaye a kusurwa mai alama, gefen kishiyar shine 3 kuma gefen kusa shine 4. Tangent na wannan kusurwa shine 3/4."
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "Hotuna biyu na sine da cosine na kwana ɗaya. Suna ketare inda sinθ = cosθ. Wannan yana faruwa a 45° a cikin kwatancin farko. Ketare ita ce kwana inda duka dabi'u suke daidai. Akwai ketare guda ɗaya a kowane juyi 360°."
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "Ƙaƙwalwar AB mai radiyo guda biyu zuwa A da B. An yiwa kusurwar dake tsakiyar O alama 2θ. Kusurwar da ke C, akan baka guda, ana yiwa alama θ. Matsakaicin kusurwa sau biyu ne a gefen."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Gajerun bangarorin biyu sune 3 da 4. Jigon hypotenuse shine gefen kishiyar kusurwar dama, kuma 3² + 4² = 5², don haka tsayinsa shine 5. Hoton yana alamar gefen da ba a sani ba maimakon buga amsar."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"a layi daya"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"transversal"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "Layi yana yanke layi guda biyu. Kusurwoyi masu alama biyu suna zaune a kusurwa ɗaya a kowane mararraba, don haka duka biyu 45°. Daidaita sasanninta irin wannan shine shaidar cewa layukan sun kasance a layi daya."
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "A 5 ta 3 rectangle yana da yanki 15 murabba'in raka'a, ana samun ta ta hanyar ninka layuka da ginshiƙanta; kewayenta shine 5 + 3 + 5 + 3 = 16 raka'a. Wuri yana ƙididdige saman, kewaye yana auna gefen, kuma zanen yana auna duka."
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15 cm"},{"from":[4,0],"to":[4,3],"label":"15 cm"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15 cm"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "Cuboid mai gefuna guda uku masu lakabi 4 cm, 2 cm da 3 cm. Ƙirƙirar su yana ba da 4 × 2 × 3 = 24 cm³, adadin cubes na 1 cm wanda ya cika shi. Wannan ƙidayar ita ce sarari a cikin akwatin."
  },
};

export function hausaPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return HAUSA_PLAN_FIGURES[conceptId] ?? figure;
}
