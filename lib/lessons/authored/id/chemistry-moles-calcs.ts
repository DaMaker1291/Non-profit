import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Perhitungan mol
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "moles-calcs",
  "version": "1.0.0",
  "subject": "chemistry",
  "curriculum": {
    "reference": "GCSE Chemistry, quantitative chemistry: the mole, relative formula mass, concentration, reacting masses and limiting reactants",
    "level": "Key Stage 4 / GCSE",
    "note": "Scope cited against published GCSE subject content for quantitative chemistry. Every explanation, example, practice item and assessment is original; no specification text, examination question or mark scheme is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Jelaskan mole sebagai jumlah partikel yang tetap. Gunakan rumus massa relatif untuk mengubah massa menjadi jumlah dalam mol.",
      "evidence": "Pelajar menghitung massa rumus relatif NaOH sebagai 40, mengubah 8,0 g menjadi 0,20 mol, dan membalikkan perhitungan untuk memulihkan 8,0 g dari 0,20 mol."
    },
    {
      "statement": "Periksa jumlah larutan dalam larutan, gunakan konsentrasi dan volume, ubah dari cm kubik menjadi decimeter kubik.",
      "evidence": "Pelajar menghitung bahwa 25,0 cm³ dari 0,100 mol/dm³ larutan mengandung 0,00250 mol, dan menjelaskan mengapa menggunakan 25 bukan 0,0250 akan menjadi faktor kesalahan 1000."
    },
    {
      "statement": "Gunakan koefisien dari persamaan seimbang sebagai rasio mol.",
      "evidence": "Untuk C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, siswa mengubah 4,4 g propane menjadi 0,10 mol, menerapkan rasio 1:4 pada air, dan mendapatkan 0,40 mol atau 7,2 g air."
    },
    {
      "statement": "Cari reaktan penghambat, bagi setiap jumlah dengan koefisien dan bandingkan. Gunakan untuk menghitung hasil maksimum.",
      "evidence": "Diberi 4,0 mol H₂ dan 1,0 mol O₂ untuk 2H₂ + O₂ → 2H₂O, siswa mengidentifikasi oksigen sebagai membatasi dan menghitung 2,0 mol air, meninggalkan 2,0 mol hidrogen dalam kelebihan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "atoms-elements",
      "compounds-mixtures",
      "proportion"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Apa yang dikatakan rumus CO₂ tentang atom dalam satu molekul?",
        "answer": "Satu molekul CO₂ memiliki satu atom karbon dan dua atom oksigen. Subskrip milik simbol tepat di depannya. Jadi 2 hanya menggandakan oksigen.",
        "targets": [
          "atoms-elements"
        ]
      },
      {
        "id": "d2",
        "question": "Sebuah senyawa memiliki rumus tetap. Campuran dapat bervariasi. Mengapa itu penting ketika Anda menghitung partikel?",
        "answer": "Rumus senyawa menetapkan rasio atomnya. Satu satuan formula selalu memiliki jumlah yang sama dari setiap jenis atom. Campuran dapat memiliki proporsi yang berbeda dari bagian-bagiannya. Jadi satu rumus partikel tetap tidak dapat menggambarkan campuran.",
        "targets": [
          "compounds-mixtures"
        ]
      },
      {
        "id": "d3",
        "question": "Resep menggunakan 2 telur untuk setiap 200 g tepung. Apa artinya menyebut telur sebagai bahan pembatasan?",
        "answer": "Jumlah telur menentukan berapa banyak resep lengkap yang bisa Anda buat. tepung mungkin tersisa. Lebih banyak tepung tidak dapat membuat resep lain setelah telur habis. Jumlah terbatas digunakan terlebih dahulu, dalam rasio yang dibutuhkan resep.",
        "targets": [
          "proportion"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Anda tidak dapat menghitung 6,02 × 10²³ partikel satu per satu. Anda dapat menimbang sampel. Mole bergabung dengan kedua tindakan itu. Ini adalah jumlah partikel yang tetap. massa satu mole dalam gram sama dengan massa rumus relatif zat. massa itu adalah massa molar, dalam gram per mol. Jadi seorang ahli kimia dapat mengubah bacaan pada keseimbangan menjadi jumlah partikel. Kemudian jumlahnya berubah kembali menjadi massa produk.",
    "why": "Setiap perhitungan kimia melakukan gerakan yang sama. Dapatkan jumlah dalam mol pertama. Kemudian gunakan rasio. Massa, volume larutan dan persamaan seimbang tidak dapat dibandingkan seperti yang mereka. mol memberi mereka satu unit umum. Ia juga memutuskan apa reaksi dapat membuat. Reaktan yang habis pertama kali mengetuk produk. Itu benar tidak peduli berapa banyak dari reaktan lain yang Anda tambahkan."
  },
  "explanation": [
    {
      "heading": "Mol A adalah hitungan yang dapat ditimbang",
      "paragraphs": [
        "Mol adalah jumlah zat. Hal ini berisi 6,02 × 10²³ partikel. Jumlah itu adalah konstanta Avogadro. Mol bukan massa atau volume. Ini adalah hitungan. Satuan besar karena atom sangat kecil.",
        "Satu mol karbon-12 adalah 12 g. Satu mol air adalah sekitar 18 g. Satu mol natrium hidroksida adalah 40 g. Setiap sampel memiliki jumlah satuan formula yang sama.",
        "Untuk NaOH, Mr = 23 + 16 + 1 = 40. Untuk CO₂, Mr = 12 + 2 × 16 = 44. Subskrip milik atom tepat di depannya. Jadi 2 dalam CO₂ hanya menggandakan oksigen.",
        "M adalah rasio. Tidak memiliki satuan. massa molar adalah massa satu mol. Satuannya adalah g/mol. Bilangnya sama dengan Mr. Tautan adalah n = m ÷ M. Di sini n adalah mol, m adalah massa dalam gram dan M adalah massa molar. Periksa satuan: gram ÷ gram per mol meninggalkan mol. Menulis Mr dengan satuan mencampur rasio dengan massa."
      ]
    },
    {
      "heading": "Bekerja di mol, kemudian mengubah kembali ke unit yang diminta",
      "paragraphs": [
        "Kebanyakan pertanyaan memberikan satu kuantitas dan meminta yang lain. ubah kuantitas yang diberikan menjadi mol pertama. kemudian gunakan hubungan kimia. kemudian ubah jawaban menjadi satuan yang diminta. urutan ini menjaga aritmatika dan rasio terpisah.",
        "Ambil 8,0 g natrium hidroksida. Mr = 40, jadi M = 40 g/mol. Kemudian n = 8,0 ÷ 40 = 0,20 mol. Kembali ke arah lain: m = 0,20 × 40 = 8,0 g. Langkah terbalik adalah pemeriksaan.",
        "Pertanyaan solusi memberikan konsentrasi dan volume bukan massa. Konsentrasi adalah jumlah larutan dalam satu desimeter kubik larutan. Satuannya adalah mol/dm³. Satu desimeter kubis adalah 1000 cm³. Jadi membagi volume dalam cm³ dengan 1000 pertama. Kemudian gunakan n = c × V, dengan V dalam dm³.",
        "Mengambil 25,0 cm³ dari 0,100 mol/dm³ natrium hidroksida. V = 25,0 ÷ 1000 = 0,0250 dm³. Kemudian n = 0,100 × 0,0250 = 0,00250 mol. Menggunakan 25 bukan 0,0250 menghasilkan 2,5 mol. Itu adalah seribu kali terlalu besar untuk volume kecil seperti itu.",
        "Untuk menemukan konsentrasi, gunakan c = n ÷ V. Untuk menemukan volume, gunakan V = n ÷ c. Tuliskan satuan pada setiap penggantian."
      ]
    },
    {
      "heading": "Persamaan seimbang memberikan rasio mol",
      "paragraphs": [
        "Koefisien persamaan seimbang memberikan rasio di mana partikel bereaksi. Ambil 2H₂ + O₂ → 2H₂O. Dua molekul hidrogen bertemu satu molekul oksigen. Mereka membuat dua molekul air. Skala dan rasio adalah sama. Dua mol hidrogen bereaksi dengan satu mol oksigen. Mereka membuat kedua mol air.",
        "Koefisien ini bukan massa. Dua mol H₂ memiliki massa sekitar 4 g. Satu mol O₂ memiliki massa sekitar 32 g. Perbandingan 4 ke 32 adalah rasio massa. Ini bukan rasio reaksi.",
        "Propane terbakar adalah contoh lengkap. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Rasio adalah 1 mol propane ke 5 mol oksigen. Ini memberikan 3 mol karbon dioksida dan 4 mol air. Ambil 4,4 g propane.",
        "Rasio ini termasuk dalam persamaan seimbang. Rasio ini tidak termasuk dalam sampel. Massa propan yang berbeda mengubah molekul yang bereaksi. Rasio ini bukan mengubah rasio 1: 4. Imbalankan persamaan terlebih dahulu. Rasio yang tidak seimbang tidak memberikan rasio yang dapat diandalkan."
      ]
    },
    {
      "heading": "Reaktan pembatas habis pertama",
      "paragraphs": [
        "Reaktan seringkali tidak disuplai dalam rasio yang tepat. Salah satu dari mereka digunakan terlebih dahulu. Reaktan itu adalah reaktan yang membatasi. Ini membatasi jumlah produk. Reaktan lain adalah berlebihan. Beberapa dari itu tersisa. Reaktan yang membatasi tidak selalu yang memiliki massa yang lebih kecil.",
        "Pembagi jumlah masing-masing reaktan dengan koefisiennya. Kuisien terkecil menandai reaktan penghambat. Ambil 2H₂ + O₂ → 2H₂O dengan 4,0 mol H₂ dan 1,0 mol O₂. Hidrogen memberikan 4,0 ÷ 2 = 2,0. Oksigen memberikan 1,0 ÷ 1 = 1,0. Oksigen memiliki kuisien yang lebih kecil. Jadi oksigen membatasi reaksi. Produknya adalah 2,0 mol air. Kemudian 2,0 mol hidrogen tersisa.",
        "Jika kita memeriksa kata-kata dengan cepat, kita bisa menjawabnya dengan cara yang sama. Dua mol hidrogen membutuhkan satu mol oksigen. Empat mol hidrogen membutuhkan dua mol oksigen. Hanya satu. Jadi oksigen habis terlebih dahulu.",
        "Setelah Anda memiliki reaktan yang membatasi, gunakan jumlahnya dengan rasio. Jangan menambahkan produk dari kedua reaktan. Jangan gunakan jumlah yang berlebihan seolah-olah semua reaktan bereaksi. Reaktan yang habis memperbaiki produk yang paling banyak."
      ]
    },
    {
      "heading": "Periksa unit, magnitudo dan perhitungan terbalik",
      "paragraphs": [
        "Tiga cek menangkap sebagian besar kesalahan mol. Pertama, satuan. Gram ÷ massa molar memberikan mol. Konsentrasi × volume dalam dm³ memberikan mol. Mol × massa molar memberikan gram. Kedua, ukuran. Beberapa gram senyawa biasanya merupakan pecahan dari mol. Ketiga, kebalikan.",
        "Perhatikan bahwa volume konversi tidak sesuai dengan rasio. Mengubah 25,0 cm³ menjadi 0,0250 dm³ adalah langkah pengukuran. Menggunakan koefisien adalah langkah kimia. Satu garis yang tidak diberi label menyembunyikan langkah yang salah.",
        "Hanya di ujung. Beri satuan yang diminta. 0.0025 mol jelas. 0.0025 saja bisa menjadi massa, volume atau hitungan. Sebuah jawaban konsentrasi membutuhkan mol/dm³. Sebuah jawaban massa membutuhkan gram. Sebuah jawaban jumlah membutuhkan mol.",
        "Akhirnya, tanyakan apakah jawaban itu masuk akal secara kimia. Reaksi tidak dapat menghasilkan lebih banyak produk daripada yang diizinkan oleh reaktan penghambat. Solusi tidak dapat menahan lebih banyak larutan daripada yang Anda masukkan. Massa tidak dapat muncul dari mana-mana. Angka dan kimia harus sepakat."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "chemistry.formula",
      "body": "n adalah jumlah zat dalam mol; m adalah massa dalam gram (g); M adalah massa molar dalam g/mol; Mᵣ adalah massa rumus relatif, tanpa satuan. Persamaan menunjukkan n = m ÷ M, sehingga massa dibagi massa molar memberi jumlah zat.",
      "notation": "n = m ÷ M m = n × M M in g/mol Mᵣ is dimensionless",
      "caption": "Untuk natrium hidroksida, Mᵣ = 23 + 16 + 1 = 40, jadi M = 40 g/mol. Massa 8.0 g dibagi 40 g/mol memberi n = 0.20 mol.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "2 mol H₂",
              "units": 2,
              "shade": true
            },
            {
              "label": "1 mol O₂",
              "units": 1
            }
          ],
          "totalLabel": "3 mol"
        },
        "caption": "Perbandingan 2 mol H₂ dan 1 mol O₂ adalah 2 : 1; total gasnya 3 mol."
      }
    },
    {
      "id": "r2",
      "kind": "chemistry.formula",
      "body": "c adalah konsentrasi dalam mol/dm³; n adalah jumlah zat dalam mol; V adalah volume dalam dm³ (desimeter kubik). Persamaan c = n ÷ V menunjukkan konsentrasi sama dengan jumlah zat dibagi volume, dan 1 dm³ = 1000 cm³ (sentimeter kubik).",
      "notation": "c = n ÷ V n = c × V V in dm³ cm³ ÷ 1000 = dm³",
      "caption": "25.0 cm³ = 0.0250 dm³. Konsentrasi 0.100 mol/dm³ dikali volume 0.0250 dm³ menghasilkan n = 0.00250 mol."
    },
    {
      "id": "r3",
      "kind": "chemistry.equation",
      "body": "C adalah karbon, H adalah hidrogen, dan O adalah oksigen, semuanya tanpa satuan. Persamaan menunjukkan C₃H₈ + 5O₂ → 3CO₂ + 4H₂O dengan koefisien 1 : 5 : 3 : 4 yang merupakan perbandingan mol.",
      "notation": "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O 1 mol : 5 mol : 3 mol : 4 mol",
      "caption": "Koefisien 1 : 5 : 3 : 4 adalah perbandingan mol, bukan perbandingan massa. Ubah setiap massa menjadi mol sebelum memakai perbandingan ini."
    },
    {
      "id": "r4",
      "kind": "chemistry.particle-model",
      "body": "C adalah karbon, H adalah hidrogen, dan O adalah oksigen, semuanya tanpa satuan. Persamaan menunjukkan 1 mol H₂O dan 1 mol CO₂ sama-sama memuat 6.02 × 10²³ satuan rumus (sepuluh pangkat dua puluh tiga), tetapi massanya berbeda karena massa rumus relatifnya berbeda.",
      "notation": "1 mol H₂O = 6.02 × 10²³ formula units ≈ 18 g · 1 mol CO₂ = 6.02 × 10²³ formula units ≈ 44 g",
      "caption": "Satu mol zat apa pun memuat jumlah partikel yang sama. Massa 1 mol H₂O sekitar 18 g dan 1 mol CO₂ sekitar 44 g karena massa rumus relatifnya berbeda."
    },
    {
      "id": "r5",
      "kind": "chemistry.calculation",
      "body": "H adalah hidrogen dan O adalah oksigen, keduanya tanpa satuan. Persamaan menunjukkan 2H₂ + O₂ → 2H₂O; jika 4.0 mol H₂ bereaksi dengan 1.0 mol O₂, O₂ habis lebih dulu dan 2.0 mol H₂O terbentuk.",
      "notation": "2H₂ + O₂ → 2H₂O · 4.0 mol H₂ ÷ 2 = 2.0 · 1.0 mol O₂ ÷ 1 = 1.0 · O₂ is limiting · 2.0 mol H₂O forms",
      "caption": "Oksigen habis lebih dulu, jadi reaksi berhenti setelah 2.0 mol H₂O terbentuk. Masih ada 2.0 mol H₂ yang tersisa sebagai reaktan berlebih."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Carilah jumlah mol dalam 8,0 g natrium hidroksida, NaOH. Gunakan Na = 23, O = 16 dan H = 1. Kemudian carilah massa 0,20 mol NaOH.",
      "steps": [
        {
          "move": "Tambahkan setiap atom dalam rumus untuk mendapatkan massa formula relatif.",
          "why": "NaOH memiliki satu natrium, satu oksigen dan satu hidrogen. jadi 23 + 16 + 1 = 40. rumus massa relatif adalah 40, tanpa satuan. massa molar adalah 40 g/mol. itu adalah massa satu mol."
        },
        {
          "move": "Pembagi massa dengan massa molar. di sini n = m ÷ M = 8.0 ÷ 40.",
          "why": "Periksa satuan: gram ÷ gram per mol = mol. Pembagian dengan massa molar mengubah massa menjadi jumlah partikel. Anda dapat menimbang massa itu pada keseimbangan."
        },
        {
          "move": "Anda mendapatkan n = 0,20 mol. Kemudian membalikkan langkah untuk bagian kedua.",
          "why": "0,20 × 40 = 8,0 g. Mendapatkan kembali massa awal menunjukkan pembagian dan massa molar setuju."
        }
      ],
      "answer": "M = 40 g/mol. 8,0 g ÷ 40 g/mol = 0,20 mol."
    },
    {
      "id": "w2",
      "prompt": "larutan A memiliki konsentrasi 0.100 mol/dm³. Temukan jumlah larutan dalam 25.0 cm³ larutan.",
      "steps": [
        {
          "move": "Mengubah volume dari cm kubik ke decimeter kubik.",
          "why": "Konsentrasi adalah di mol/dm³. Jadi volume harus di dm³. Satu dm³ adalah 1000 cm³. Jadi 25.0 cm³ = 0.0250 dm³."
        },
        {
          "move": "Koncentrasi perkalian dengan volume: n = c × V.",
          "why": "0.100 mol/dm³ × 0.0250 dm³ memberikan 0.00250 mol. Unit dm³ membatalkan. Mol tersisa."
        },
        {
          "move": "Periksa ukuran dan perhitungan terbalik.",
          "why": "Volume kecil larutan lemah seharusnya memuat jumlah yang kecil. Bagi 0.00250 dengan 0.0250 untuk mendapatkan 0.100 mol/dm³. Itu konsentrasi awal yang Anda pakai."
        }
      ],
      "answer": "25.0 cm³ = 0.0250 dm³ n = 0.100 × 0.0250 = 0.00250 mol"
    },
    {
      "id": "w3",
      "prompt": "Persamaan adalah 2H₂ + O₂ → 2H₂O. Anda mencampur 4,0 mol hidrogen dengan 1,0 mol oksigen. Temukan reaktan yang membatasi. Carilah air terbentuk terbanyak. Berapa banyak hidrogen yang tersisa?",
      "steps": [
        {
          "move": "Pembagi jumlah masing-masing reaktan dengan koefisiennya.",
          "why": "Hidrogen: 4,0 ÷ 2 = 2,0. Oksigen: 1,0 ÷ 1 = 1,0. Kuisien terkecil menandai reaktan yang habis pertama. Itu adalah oksigen."
        },
        {
          "move": "Gunakan jumlah pembatasan dengan rasio produk.",
          "why": "Satu mol O₂ membuat dua mol H₂O. Jadi 1.0 mol dari O₂ membuat 2.0 mol dari H₂O. Oksigen menutup produk, bukan jumlah hidrogen yang lebih besar."
        },
        {
          "move": "Mengurangi hidrogen yang bereaksi dari hidrogen yang disediakan.",
          "why": "Dua mol H₂ bereaksi dengan satu mol O₂. Jadi 2,0 mol H₂ digunakan. Dari 4,0 mol, itu meninggalkan 2,0 mol hidrogen yang berlebihan."
        }
      ],
      "answer": "Oksigen membatasi, karena 1.0 ÷ 1 lebih kecil dari 4.0 ÷ 2. Reaksi membuat 2.0 mol air."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Mol adalah massa, jadi satu mole dari setiap zat memiliki massa yang sama.",
      "whyItFails": "Mol adalah jumlah partikel 6,02 × 10²³ . Ini bukan massa tetap. Satu mole karbon-12 adalah 12 g. Satu mole air adalah sekitar 18 g. Partikel mereka memiliki massa yang berbeda. Jumlahnya sama. Massa setiap partikel tidak.",
      "correction": "Pertahankan jumlah dan massa terpisah. Satu mol selalu memegang jumlah partikel Avogadro. massa dalam gram sama dengan massa rumus relatif zat itu.",
      "contrast": {
        "wrong": "satu mol dari zat apapun beratnya sama karena sebuah mol adalah massa",
        "right": "satu mol mengandung jumlah partikel yang sama, tetapi massa sama dengan massa formula relatif zat itu dalam gram"
      }
    },
    {
      "id": "m2",
      "belief": "Koefisien dalam persamaan seimbang dapat digunakan secara langsung sebagai rasio massa.",
      "whyItFails": "Koefisien menghitung partikel, bukan gram. Dua mol hidrogen adalah sekitar 4 g. Satu mol oksigen adalah sekitar 32 g. Jadi rasio massa tidak 2 ke 1. Menggunakan massa sebagai koefisien memberikan hasil yang salah.",
      "correction": "Perbaiki setiap massa menjadi mol pertama. Gunakan rasio koefisien terhadap jumlahnya. Kemudian ubah produk kembali ke unit yang diminta.",
      "contrast": {
        "wrong": "2H₂ + O₂ → 2H₂O berarti 2 g reaksi hidrogen dengan 1 g oksigen",
        "right": "persamaan berarti 2 mol hidrogen bereaksi dengan 1 mol oksigen; mengubah gram menjadi mol sebelum menggunakan rasio itu"
      }
    },
    {
      "id": "m3",
      "belief": "Reaktan pembatasan adalah yang memiliki massa yang lebih kecil atau yang memiliki lebih sedikit mol.",
      "whyItFails": "Reaktan pembatasan habis pertama. Rasio yang dibutuhkan persamaan. Reaktan dengan jumlah yang lebih kecil masih bisa berlebihan. Itu terjadi ketika persamaan membutuhkan lebih sedikit dari itu. Membandingkan jumlah mentah dapat menamakan reaktan yang salah.",
      "correction": "Pembagi setiap jumlah dengan koefisiennya. Bandingkan kuotenya. Kuotenya terkecil adalah reaktan penghambat. Gunakan jumlahnya untuk menghitung produk.",
      "contrast": {
        "wrong": "oksigen terbatas karena 1 mol adalah jumlah yang lebih kecil dari 4 mol hidrogen",
        "right": "oksigen terbatas karena 1.0 ÷ 1 lebih kecil dari 4.0 ÷ 2 ketika koefisien dimasukkan"
      }
    },
    {
      "id": "m4",
      "belief": "Volume dalam sentimeter kubik dapat digantikan langsung ke n = c × V.",
      "whyItFails": "Koncentrasi adalah jumlah per desimeter kubik. Ini bukan per sentimeter kubik. Menempatkan 25,0 cm³ sebagai 25 dm³ membuat jawaban 1000 kali terlalu besar. Aritmatika hanya berlaku ketika satuan cocok.",
      "correction": "Perbaiki volume menjadi dm³ dulu. Pembagi cubic centimeter dengan 1000. Kemudian perkalikan dengan konsentrasi dalam mol/dm³.",
      "contrast": {
        "wrong": "25.0 cm³ dari 0.100 mol/dm³ mengandung 0.100 × 25 = 2.5 mol",
        "right": "25.0 cm³ = 0.0250 dm³, jadi jumlahnya adalah 0.100 × 0.0250 = 0.00250 mol"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Perhitungkan massa rumus relatif kalsium karbonat, CaCO₃. Gunakan Ca = 40, C = 12 dan O = 16. Kemudian hitung jumlahnya dalam mol dalam 10,0 g CaCO₃.",
      "hint": "Tambahkan satu kalsium, satu karbon dan tiga oksigen lalu bagi massa dengan total.",
      "answer": "Mᵣ(CaCO₃ Mᵣ(CaCO₃ = 40 + 12 + 3 × 16 = 100 M = 100 g/mol n = 10.0 ÷ 100 = 0.10 mol",
      "feedback": {
        "correct": "Telah ada 3 oksigen yang berkontribusi 48, jadi massa molarnya 100 g/mol dan 10,0 g adalah 0,10 mol.",
        "incorrect": "Periksa subskripsi oksigen: CaCO₃ memiliki tiga atom oksigen, berkontribusi 3 × 16 = 48."
      }
    },
    {
      "id": "p2",
      "prompt": "Suatu larutan mengandung 0.0500 mol zat terlarut dalam 250 cm³ larutan. Hitung konsentrasinya dalam mol/dm³.",
      "hint": "Mengubah 250 cm³ menjadi dm³ sebelum membagi jumlah dengan volume.",
      "answer": "cm³ = 0.250 dm³ c = n ÷ V = 0.0500 ÷ 0.250 = 0.200 mol/dm³",
      "feedback": {
        "correct": "Benar. Volume adalah 0.250 dm³, dan membagi 0.0500 mol dengan itu menghasilkan 0.200 mol/dm³.",
        "incorrect": "Jangan membagi dengan 250. Mengubah volume pertama: 250 cm³ = 0.250 dm³, kemudian membagi 0.0500 dengan 0.250."
      }
    },
    {
      "id": "p3",
      "prompt": "Untuk C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, 0,10 mol propane terbakar sepenuhnya. Hitung jumlah karbon dioksida yang terbentuk dan massa. Gunakan M(CO₂) = 44 g/mol.",
      "hint": "Koefisien CO₂ adalah 3, sedangkan koefisien propana adalah 1.",
      "answer": "Rasio propan terhadap karbon dioksida adalah 1:3, jadi 0,10 mol propan menghasilkan 0,30 mol CO₂.",
      "feedback": {
        "correct": "Perkalikan dengan 3 untuk rasio mole, lalu dengan 44 untuk massa.",
        "incorrect": "Persamaan menghasilkan tiga mol CO₂ untuk setiap satu mol propane. Gunakan 0,10 × 3 = 0,30 mol, lalu perkalikan dengan 44 g/mol."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Temukan jumlah mol dalam 5.0 g kalsium karbonat, CaCO₃. Gunakan M = 100 g/mol.",
      "modelAnswer": "0,050 mol",
      "marking": [
        "Menggunakan massa n = massa molar ÷.",
        "Substitusi 5,0 g dan 100 g/mol; satuan g/mol termasuk dalam massa molar M.",
        "Berikan 0.050 mol dengan unit."
      ],
      "check": {
        "accepted": [
          "0,050 mol",
          "0.05 mol",
          "0.050",
          "0.05",
          "0.050 mol"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Carilah jumlah larutan dalam 40,0 cm³ dari larutan 0,250 mol/dm³. Beri jawaban dalam mol dan tunjukkan perubahan volume.",
      "modelAnswer": "0,0100 mol",
      "marking": [
        "Mengubah 40.0 cm³ menjadi 0.0400 dm³ dengan membagi dengan 1,000.",
        "Menggunakan n = c × V = 0.250 × 0.0400.",
        "Berikan 0.0100 mol dengan unit."
      ],
      "check": {
        "accepted": [
          "0,0100 mol",
          "0.01 mol",
          "0.0100",
          "0.01",
          "0.0100 mol"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Persamaan adalah 2H₂ + O₂ → 2H₂O. Anda mencampur 4,0 mol hidrogen dengan 1,0 mol oksigen. Temukan reaktan yang membatasi. Carilah air terbentuk terbanyak. Katakan mengapa reaktan lain berlebihan.",
      "modelAnswer": "Bentuknya adalah dua mol hidrogen yang bereaksi dengan satu mol oksigen. sehingga sisa hidrogen yang tersisa adalah 2,0 mol hidrogen yang tidak digunakan. Hidrogen adalah kelebihan.",
      "marking": [
        "Pembagi setiap jumlah reaktan dengan koefisiennya.",
        "Mengidentifikasi oksigen sebagai reaktan membatasi.",
        "Menggunakan rasio oksigen-air 1:2 untuk mendapatkan 2,0 mol air.",
        "Menjelaskan bahwa 2,0 mol hidrogen tersisa karena hanya jumlah itu bereaksi."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "12,0 g magnesium bereaksi sepenuhnya dengan asam klorida berlebihan: Mg + 2HCl → MgCl₂ + H₂. Carilah massa hidrogen yang terbentuk. Gunakan M(Mg) = 24 g/mol dan M(H₂) = 2 g/mol.",
      "modelAnswer": "Jumlah magnesium adalah n = m ÷ M = 12,0 g ÷ 24 g/mol = 0,50 mol. Persamaan memberikan satu mol H₂ untuk setiap mol Mg. Jadi 0,50 mol H₂ membentuk.",
      "marking": [
        "Mengubah 12.0 g dari Mg menjadi 0.50 mol menggunakan massa molarnya.",
        "Menggunakan rasio mole 1:1 Mg-to-H₂ untuk mendapatkan 0.50 mol dari H₂.",
        "Mengubah 0.50 mol dari H₂ menjadi 1.0 g menggunakan M(H₂) = 2 g/mol.",
        "Mengidentifikasi magnesium sebagai membatasi karena asamnya berlebihan."
      ]
    },
    {
      "id": "a5",
      "kind": "short-answer",
      "prompt": "Berapa massa 0,25 mol karbon dioksida, CO₂? Gunakan M(CO₂) = 44 g/mol.",
      "modelAnswer": "11 g",
      "marking": [
        "Menggunakan m = n × M.",
        "Mengganti 0.25 mol dan 44 g/mol untuk mendapatkan 11 g dengan unit."
      ],
      "check": {
        "accepted": [
          "11 g",
          "11g",
          "11",
          "eleven grams"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Seorang siswa memiliki 10,0 g kalsium karbonat, CaCO₃, dan kelebihan asam klorida. Reaksi adalah CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Hitung massa karbon dioksida yang dapat diproduksi. Gunakan M(CaCO₃) = 100 g/mol dan M(CO₂) = 44 g/mol.",
      "whyItTransfers": "Pelajaran menggunakan pembakaran propan untuk menggabungkan massa, mol dan rasio persamaan seimbang. Di sini siswa harus menerapkan rantai yang sama pada reaksi yang berbeda dengan rasio gas 1: 1 dan reaksi yang berlebihan, daripada mengulangi jumlah propan.",
      "answer": "10,0 g CaCO₃ adalah 10,0 ÷ 100 = 0,10 mol. Persamaan memberikan satu mol CO₂ untuk setiap mol CaCO₃, sehingga 0,10 mol CO₂ terbentuk.",
      "marking": [
        "Menghitung jumlah CaCO₃ sebagai 0.10 mol.",
        "Menggunakan rasio mole 1:1 untuk mendapatkan 0.10 mol dari CO₂.",
        "Mengubah 0.10 mol dari CO₂ menjadi 4.4 g.",
        "Mengidentifikasi CaCO₃ sebagai membatasi karena asamnya berlebihan."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Katakan apa itu dan jelaskan mengapa satu mol air dan satu mol karbon dioksida memiliki massa yang berbeda.",
      "answer": "Sebuah mol adalah 6,02 × 10²³ partikel. Satu mol air memiliki massa sekitar 18 g dan satu mol karbon dioksida memiliki massa 44 g karena partikel mereka memiliki massa formula relatif yang berbeda, meskipun jumlah partikel sama.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Menghitung jumlah larutan dalam larutan 50.0 cm³ 0.200 mol/dm³.",
      "answer": "50.0 cm³ = 0.0500 dm³ n = c × V = 0.200 × 0.0500 = 0.0100 mol",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Untuk N₂ + 3H₂ → 2NH₃, 2,0 mol nitrogen dicampur dengan 3,0 mol hidrogen.",
      "answer": "Nitrogena: 2,0 ÷ 1 = 2,0. Hidrogen: 3,0 ÷ 3 = 1,0. Hidrogen adalah membatasi. persamaan memberikan dua mol amonia untuk setiap tiga mol hidrogen, sehingga 3,0 mol hidrogen menghasilkan 2,0 mol amonia.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Sebuah mol adalah 6,02 × 10²³ partikel. Satu mol memiliki massa dalam gram sama dengan massa formula relatif.",
    "Mengubah massa menjadi mol dengan n = m ÷ M. Mengubah volume menjadi dm³ sebelum menggunakan n = c × V.",
    "Koefisien persamaan seimbang memberikan rasio mol. Mereka tidak memberikan rasio massa.",
    "Reaktan penghambat memiliki jumlah terkecil dibagi oleh koefisiennya."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap rumus dibaca dengan satuannya, dan setiap penggantian diikuti dengan pemeriksaan satuannya dalam kata-kata: gram dibagi dengan gram per mol memberi mol."
    },
    {
      "need": "colour-vision",
      "alternative": "Reaktan penghambat diidentifikasi dengan kuos numerik dan kata penghambat, bukan dengan warna. Reaktan berlebihan dilabel dalam teks dan jumlah yang tersisa dinyatakan."
    },
    {
      "need": "dyslexia",
      "alternative": "Perhitungan mengikuti tata letak empat baris tetap: rumus, penggantian, aritmatika, jawaban dengan satuan. Tata letak yang sama digunakan dalam semua contoh dan penilaian yang digarap."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban ditik. Tidak ada persamaan yang harus ditarik atau seimbang dengan ubin bergerak, dan jawaban mol dapat dimasukkan dengan digit biasa seperti 0.0025."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, calculations, practice items, assessments and the calcium carbonate transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-chemistry-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against published GCSE chemistry subject content for quantitative chemistry and the mole.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-10",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "id",
      "status": "machine",
      "translator": "OpenMind research-based Indonesian draft; machine-translated draft awaiting native Indonesian teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
