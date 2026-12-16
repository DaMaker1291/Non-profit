import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Perubahan energi
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "energy-changes",
  "version": "1.1.0",
  "subject": "chemistry",
  "curriculum": {
    "reference": "GCSE Chemistry, energy changes: exothermic and endothermic reactions, bond energies, reaction profiles and calorimetry",
    "level": "Key Stage 3 to GCSE",
    "note": "Scope cited against the published subject content for energy changes. All explanations, examples, practice items and assessments are original; no specification text, examination question or mark scheme is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Mengurutkan reaksi sebagai eksotermik atau endotermik. Gunakan perubahan suhu dan tanda ΔH. Katakan apa yang ditampilkan.",
      "evidence": "Untuk pemanasan tangan, paket dingin dan pembakaran metana, siswa menyatakan apakah lingkungan hangat atau dingin, memberikan tanda ΔH, dan menjelaskan bahwa tanda menggambarkan sistem bukan termometer."
    },
    {
      "statement": "Cobalah ΔH dari entalpi ikatan. Katakan mengapa jawabannya hanya perkiraan.",
      "evidence": "Untuk H₂ + Cl₂ → 2HCl, siswa menambahkan ikatan yang rusak (436 + 243 = 679), menambahkan ikatan yang terbentuk (2 × 432 = 864), melaporkan ΔH = −185 kJ/mol dan mengatakan bahwa entalpi ikatan rata-rata membuat hasil mendekati."
    },
    {
      "statement": "Gunakan q = m c ΔT untuk menemukan panas yang ditukar. membagi dengan mol untuk mendapatkan ΔH per mol.",
      "evidence": "Pelajar menghitung q untuk peningkatan massa dan suhu yang dinyatakan, mengubah joule menjadi kilojoule, membagi dengan jumlah yang bereaksi, dan menetapkan tanda dari apakah air dipanaskan atau mendinginkan."
    },
    {
      "statement": "Katakan energi aktivasi terpisah dari ΔH pada profil reaksi. Katakan apa yang berubah katalis.",
      "evidence": "Pelajar menandai Ea sebagai kenaikan dari reaktan ke puncak dan ΔH sebagai perbedaan antara tingkat reaktan dan produk, kemudian menyatakan bahwa katalis menurunkan Ea tanpa bergerak kedua tingkat."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "rates-reaction",
      "energy-conservation"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Hidrogen dan oksigen tidak bereaksi pada suhu kamar. Reaksi melepaskan banyak energi. Mengapa tidak terjadi?",
        "answer": "molekul harus bertabrakan terlebih dahulu. Tabrakan harus membawa cukup energi untuk memecah ikatan. maka ikatan baru dapat terbentuk. pada suhu kamar sangat sedikit tabrakan memiliki energi itu. jadi reaksi sangat lambat. itu masih melepaskan energi secara keseluruhan. itu terlalu lambat untuk melihat.",
        "targets": [
          "rates-reaction"
        ]
      },
      {
        "id": "d2",
        "question": "Bola jatuh, menabrak lantai dan berhenti. Apakah energi itu hancur? Katakan ke mana ia pergi.",
        "answer": "Tidak, penyimpanan kinetik bola kosongkan energi pindah ke penyimpanan termal bola, lantai dan udara beberapa menjadi suara total energi sistem yang lebih luas sama",
        "targets": [
          "energy-conservation"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Buka hand warmer dan itu menjadi panas. Pecahkan pack dingin dan itu menjadi dingin. Kedua-duanya adalah reaksi kimia. Tidak ada yang tersambung. Perbedaan adalah arah energi. Di tangan hangat, produk menahan entalpi kurang dari reaktan. Energi cadangan meninggalkan sebagai panas. Dalam pack dingin, produk menahan lebih. Energi tambahan itu berasal dari tangan Anda.",
    "why": "Perubahan energi adalah bagaimana kimia membayar sendiri. Bahan bakar berguna karena membakarnya melepaskan energi. Paket dingin berguna karena membubarkan garam menyerap energi. Akuntansi yang sama menjelaskan profil reaksi. Ini menjelaskan mengapa profil memiliki bukit. Ini menjelaskan mengapa katalis membuat reaksi lebih cepat. Ini tidak membuat reaksi melepaskan lebih banyak energi. Ini juga menjelaskan hasil kalorimetri."
  },
  "explanation": [
    {
      "heading": "Tanda ΔH mengatakan ke mana energi pergi",
      "paragraphs": [
        "Enthalpy adalah energi yang disimpan sistem pada tekanan konstan. Reaksi dapat mengubah penanganan itu. Produk dapat duduk lebih rendah dari reaktan. Mereka mungkin duduk lebih tinggi. ΔH adalah perbedaan. Ini adalah produk minus reaktan. Ketika produk menahan kurang, ΔH adalah negatif. Reaksi itu adalah eksotermik. Energi yang meninggalkan sistem memanaskan lingkungan. Ketika produk menahan lebih, ΔH adalah positif. Reaksi itu endotermik.",
        "Termodinamika dapat membuat reaksi termal menjadi lebih dingin. Reaksi yang tidak terasa panas atau dingin mungkin masih mengubah energi. Perubahan mungkin kecil. Reaksi juga mungkin lambat. Panas kemudian meninggalkan secepat yang tiba."
      ]
    },
    {
      "heading": "Mencabut obligasi menghabiskan energi; membuat obligasi membayarnya kembali",
      "paragraphs": [
        "Ikatan kovalen adalah pengaturan yang stabil dari elektron yang dibagi. Membobol atom membutuhkan energi. Jadi setiap ikatan yang rusak dalam reaktan adalah biaya. Membentuk ikatan baru melepaskan energi. Jadi setiap Ikatan yang dibuat dalam produk adalah pembayaran. Reaksi eksotermik ketika pembayaran lebih besar dari biaya. Membobol ikatan tidak melepaskan energi.",
        "Entalpi obligasi adalah rata-rata. Setiap diukur untuk sebuah ikatan dalam keadaan gas. Jadi total adalah perkiraan, bukan nilai yang tepat. Ikatan OH yang sama memiliki entalpi yang sedikit berbeda dalam air dan dalam alkohol. Tabel memberikan rata-rata di berbagai senyawa. Metode ini memprediksi tanda dengan baik. Metode ini juga memprediksi ukuran kasar dengan baik."
      ]
    },
    {
      "heading": "Kalorimetry mengukur panas, lalu tahi lalat membagi itu",
      "paragraphs": [
        "Kontainer yang menyimpan air disebut kalorimeter. Sebuah eksperimen kalorimetri memungkinkan reaksi panas atau mendinginkan massa air yang diketahui. Energi yang ditukar adalah massa air, dikalikan kapasitas panas spesifiknya. Berkalikan itu dengan perubahan suhu. Kapasitas panas spesifik adalah energi yang dibutuhkan untuk menaikkan satu gram dengan satu derajat Celsius. Untuk air itu sekitar 4,18 joule per gram per derajat. Hasilnya, q, adalah panas untuk jumlah yang bereaksi dalam eksperimen itu. Bukan panas untuk seluruh mol.",
        "Untuk melaporkan ΔH per mol, membagi q dengan jumlah mol yang bereaksi. Konversi joules menjadi kilojoule sebelum Anda melaporkan kilojoule per mol. Kemudian pilih tanda dari perubahan suhu. Jika air dipanaskan, reaksi melepaskan panas. Jadi ΔH adalah negatif. Pembagian adalah di mana banyak jawaban salah. q adalah total energi."
      ]
    },
    {
      "heading": "Profil A menunjukkan hambatan dan perbedaan",
      "paragraphs": [
        "Sebuah profil reaksi menggambar energi terhadap kemajuan reaksi. Reaktan duduk di satu tingkat. Produk duduk di tingkat lain. Antara mereka ada puncak. Penekanan dari reaktan ke puncak adalah energi aktivasi. Itu adalah energi terkecil partikel yang bertabrakan perlu untuk memulai reaksi. Perbedaan antara kedua tingkat adalah ΔH. Itu adalah dua ketinggian yang berbeda. Mengelirukan mereka adalah kesalahan yang paling baik diungkapkan diagram.",
        "Katalis membuka rute lain. Ini menurunkan puncak, sehingga lebih banyak tabrakan memiliki cukup energi. Laju kemudian meningkat. Katalis tidak memindahkan reaktan atau tingkat produk. Jadi ΔH tidak berubah. Untuk reaksi eksotermik produk duduk di bawah reaktan. Untuk reaksi endotermik mereka duduk di atas. Profil adalah sketsa. Ini menunjukkan hambatan dan perbedaan."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "chemistry.equation",
      "body": "Persamaan seimbang menentukan berapa banyak ikatan yang pecah dan berapa banyak yang terbentuk. Satu molekul hidrogen dan satu molekul klorin memecahkan tiga ikatan secara total. Dua molekul klorida hidrogen kemudian membentuk dua ikatan baru.",
      "notation": "H₂ + Cl₂ → 2HCl",
      "caption": "Persamaan ini seimbang. Setiap sisi memiliki dua atom hidrogen dan dua atom klorin. Gunakan HH 436, ClCl 243 dan HCl 432 kJ/mol. Kemudian ΔH = 679 − 864 = −185 kJ/mol",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 600,
          "max": 900,
          "marks": [
            {
              "value": 864,
              "label": "Reaktan",
              "tone": "muted"
            },
            {
              "value": 679,
              "label": "Produk"
            }
          ],
          "jump": {
            "from": 864,
            "to": 679,
            "label": "ΔH = −185 kJ"
          }
        },
        "caption": "Pada reaksi eksotermik, entalpi produk turun 185 kJ dari reaktan; ΔH = −185 kJ."
      }
    },
    {
      "id": "r2",
      "kind": "chemistry.calculation",
      "body": "Kalorimetri persamaan menghitung panas yang diperoleh oleh air. massa harus dalam gram. kapasitas panas spesifik harus dalam joule per gram per derajat. Perubahan suhu harus dalam derajat Celsius. Hasilnya adalah joule.",
      "notation": "q = m × c × ΔT",
      "caption": "Air memiliki massa 100 g dan memanaskan 6,8 ° C. Kemudian q = 100 × 4,18 × 6,8 = 2842,4 J. Itu adalah panas untuk jumlah yang bereaksi."
    },
    {
      "id": "r3",
      "kind": "chemistry.particle-model",
      "body": "Pada puncak, partikel yang bertabrakan memiliki cukup energi untuk mulai memecahkan ikatan lama. puncak adalah keadaan transisi. Ini bukan produk yang stabil. Partikel yang tidak mencapai itu melompat terpisah tidak berubah. Itulah sebabnya reaksi yang menguntungkan masih bisa lambat.",
      "notation": "reactants → transition state → products",
      "caption": "Penghalang adalah energi aktivasi. Perbedaan antara tingkat reaktan dan produk adalah ΔH. Katalis menurunkan penghalang."
    },
    {
      "id": "r4",
      "kind": "chemistry.formula",
      "body": "Binding itu adalah pengurangan, dan urutan penting. Tambahkan setiap ikatan yang rusak dalam reaktan. Tambahkan setiap Ikatan yang terbentuk dalam produk. Kemudian mengurangi total kedua dari yang pertama. Hasil negatif berarti ikatan yang terbentuk dilepaskan lebih banyak daripada ikatan yang rusak diserap.",
      "notation": "ΔH = Σ(bonds broken) − Σ(bonds formed)",
      "caption": "Untuk H₂ + Cl₂ → 2HCl: 679 − 864 = −185 kJ/mol. Jawaban adalah perkiraan. Entalpi Bond adalah rata-rata, bukan nilai untuk satu reaksi ini."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cari ΔH untuk H₂ + Cl₂ → 2HCl. Gunakan HH 436, ClCl 243 dan HCl 432 kJ/mol. Katakan apakah reaksi adalah eksotermis atau endotermis.",
      "steps": [
        {
          "move": "Daftarkan ikatan yang rusak dalam reaktan: satu HH dan satu ClCl.",
          "why": "Putus ikatan adalah biaya energi. Hitung setiap ikatan reaktan yang pecah sebelum Anda melihat ikatan produk."
        },
        {
          "move": "Tambahkan entalpi ikatan: 436 + 243 = 679 kJ/mol diserap.",
          "why": "Ini adalah rata-rata untuk ikatan gas. Total memperkirakan energi yang dibutuhkan untuk memisahkan reaktan menjadi atom."
        },
        {
          "move": "Daftar dan tambahkan ikatan yang terbentuk: dua ikatan HCl. Itu adalah 2 × 432 = 864 kJ / mol yang dilepaskan.",
          "why": "Dua ikatan HCl terbentuk. persamaan seimbang membuat dua molekul hidrogen klorida, bukan satu."
        },
        {
          "move": "Mengurangi energi yang dilepaskan dari energi yang diserap. ΔH = 679 − 864 = −185 kJ/mol.",
          "why": "Hasil negatif berarti membentuk ikatan yang dilepaskan lebih banyak daripada memecah ikatan yang diserap."
        }
      ],
      "answer": "ΔH = −185 kJ/mol, jadi reaksi adalah eksotermik."
    },
    {
      "id": "w2",
      "prompt": "Reaksi meningkatkan suhu 100 g air sebesar 6,8 °C. Jumlah reaksi adalah 0,0500 mol. Ambil c = 4,18 J/g °C. Periksa ΔH per mol.",
      "steps": [
        {
          "move": "Periksa panas yang diperoleh oleh air: q = 100 × 4,18 × 6,8 = 2842,4 J.",
          "why": "Massa air, kapasitas panas spesifiknya dan kenaikan suhu adalah inputnya. Bersama-sama mereka memberikan energi yang diserap. Satuan adalah joules."
        },
        {
          "move": "Mengubah panas menjadi kilojoule: 2842.4 ÷ 1000 = 2.8424 kJ.",
          "why": "ΔH per mol biasanya dilaporkan dalam kilojoule per mol. Jadi ubah joule pertama."
        },
        {
          "move": "Pembagian dengan jumlah bereaksi: 2.8424 ÷ 0.0500 = 56.848 kJ/mol.",
          "why": "Eksperimen mengukur panasnya untuk 0.0500 mol."
        },
        {
          "move": "Pilih tanda. air memanas, jadi reaksi melepaskan panas. Itu memberikan ΔH = −56,8 kJ/mol.",
          "why": "Temperatur meningkat berarti sistem kehilangan entalpi untuk mereka."
        }
      ],
      "answer": "ΔH = −56.8 kJ/mol, jadi reaksi adalah eksotermik."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Melakukan pembetulan menghasilkan energi, itulah sebabnya bahan bakar yang terbakar menghasilkan panas.",
      "whyItFails": "Membobol ikatan apapun membutuhkan energi. Ikatan adalah pengaturan yang stabil. Membobolnya biaya. Bahan bakar terbakar eksotermik karena alasan yang berbeda. Ikatan baru dalam karbon dioksida dan air melepaskan lebih banyak energi. Ikatan yang rusak dalam bahan bakar dan oksigen menyerap lebih sedikit. Panas adalah perbedaan.",
      "correction": "Tuliskan buku besar di dua baris. obligasi rusak adalah biaya. obligasi terbentuk adalah pembayaran. tanda ΔH adalah pembayaran dikurangi biaya.",
      "contrast": {
        "wrong": "ikatan dalam bahan bakar pecah dan melepaskan panas",
        "right": "menghancurkan ikatan bahan bakar biaya energi; membentuk karbon dioksida dan air melepaskan lebih banyak, sehingga perbedaan meninggalkan sebagai panas"
      }
    },
    {
      "id": "m2",
      "belief": "Reaksi eksotermik memiliki ΔH positif, karena suhu meningkat.",
      "whyItFails": "ΔH menggambarkan sistem. Suhu menggambarkan lingkungan. Dalam reaksi eksotermik sistem kehilangan entalpi ke lingkungan. Jadi ΔH negatif, meskipun termometer naik. Reaksi endotermik memiliki ΔH positif.",
      "correction": "Pilihlah sinyal dari arah transfer energi. Jangan membacanya dari termometer. Energi eksotermis berarti energi meninggalkan sistem, jadi ΔH negatif.",
      "contrast": {
        "wrong": "campuran menjadi lebih panas, jadi ΔH harus positif",
        "right": "campuran menjadi lebih panas karena sistem melepaskan entalpi, jadi ΔH adalah negatif"
      }
    },
    {
      "id": "m3",
      "belief": "Q dari m c ΔT sudah perubahan entalpi per mol.",
      "whyItFails": "q adalah panas yang ditukarkan untuk jumlah yang bereaksi dalam eksperimen itu. Satuannya adalah joules. Enthalpy per mol membutuhkan q dibagi oleh mol. Kemudian dikonversi menjadi kilojoules per mol. Ambil tanda dari perubahan suhu. Menglaporkan q saja memberikan total energi. Total itu tergantung pada berapa banyak yang Anda gunakan.",
      "correction": "Mengambil satuan. q adalah dalam joules. n adalah dalam mol. q ÷ n adalah dalam joules per mol. Mengubah ke kilojoules per mol hanya setelah pembagian.",
      "contrast": {
        "wrong": "q = 2842.4 J, jadi ΔH = 2842.4 kJ/mol",
        "right": "q = 2842,4 J untuk 0,0500 mol, jadi ΔH = −2,8424 ÷ 0,0500 = −56,8 kJ/mol"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Gunakan entalpi ikatan untuk menghitung ΔH untuk N₂ + 3H₂ → 2NH₃. NN 945, HH 436 dan NH 391 kJ/mol.",
      "hint": "Hitung tiga ikatan HH rusak dan enam ikatan NH terbentuk; koefisien dalam persamaan seimbang menentukan kedua hitungan.",
      "answer": "Ikatan pecah = 945 + 3 × 436 = 2253 kJ/mol Ikatan terbentuk = 6 × 391 = 2346 kJ/mol ΔH = 2253 − 2346 = −93 kJ/mol, jadi reaksi adalah eksotermik.",
      "feedback": {
        "correct": "Benar. enam ikatan NH berasal dari dua molekul NH₃, masing-masing dengan tiga ikatan N H; tanda negatif berarti ikatan terbentuk dilepaskan lebih banyak daripada ikatan pecah diserap.",
        "incorrect": "Periksa jumlahnya: tiga ikatan HH pecah, dan dua molekul NH₃ membentuk enam ikatan NH. Kemudian mengurangi ikatan yang terbentuk dari ikatan yang rusak."
      }
    },
    {
      "id": "p2",
      "prompt": "25,0 cm³ dari 1,00 mol/dm³ asam klorida netralisasi oleh kelebihan natrium hidroksida. Suhu meningkat 6,5 °C. Hitung q, kemudian ΔH per mol air yang terbentuk. Anggap larutan memiliki kepadatan dan kapasitas panas spesifik air.",
      "hint": "25.0 cm³ larutan adalah sekitar 25.0 g. Mengubah volume menjadi dm³ sebelum menemukan mol: 25.0 cm³ = 0.0250 dm³.",
      "answer": "q = 25,0 × 4,18 × 6,5 = 679,25 J = 0,679 kJ. Mol asam = 1,00 × 0,0250 = 0,0250 mol, dan setiap mol asam membentuk satu mol air. ΔH = −0,679 ÷ 0,0250 = −27,2 kJ/mol.",
      "feedback": {
        "correct": "Tanda negatif karena suhu meningkat, dan pembagian dengan 0.0250 mol adalah apa yang mengubah panas diukur menjadi perubahan entalpi molar.",
        "incorrect": "Dua cek: 25,0 cm³ adalah 0,0250 dm³, bukan 25 dm³; dan q harus dibagi oleh mol sebelum disebut ΔH per mol."
      }
    },
    {
      "id": "p3",
      "prompt": "Reaksi eksotermis memiliki reaktan pada 120 kJ/mol dan produk pada 50 kJ/mol. Puncak profilnya adalah 270 kJ/mol . Katakan energi aktivasi dan ΔH. Jelaskan apa yang berubah oleh katalis, dan apa yang tidak.",
      "hint": "Ea adalah kenaikan dari reaktan ke puncak; ΔH adalah tingkat produk dikurangi tingkat reaktan.",
      "answer": "Ea = 270 − 120 = 150 kJ/mol. ΔH = 50 − 120 = −70 kJ/mol . Sebuah katalis menurunkan puncak, sehingga Ea jatuh, tetapi tidak memindahkan tingkat reaktan atau produk, sehingga ΔH tetap pada −70 kJ / mol.",
      "feedback": {
        "correct": "Hal ini benar. Penghalang diukur dari reaktan, sedangkan ΔH diukur antara dua tingkat, itulah sebabnya katalis dapat mengubah satu tanpa mengubah yang lain.",
        "incorrect": "Ea adalah kenaikan dari reaktan ke puncak (150 kJ/mol), bukan ketinggian puncak di atas nol; ΔH adalah produk dikurangi reaktan, jadi 50 − 120 = −70 kJ/mol."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Perbaiki ΔH untuk H₂ + Br₂ → 2HBr. Gunakan HH 436, BrBr 193 dan HBr 366 kJ/mol.",
      "modelAnswer": "ΔH = −103 kJ/mol",
      "marking": [
        "Tambahkan ikatan yang rusak: 436 + 193 = 629 kJ/mol.",
        "Tambahkan ikatan yang terbentuk: 2 × 366 = 732 kJ/mol, kemudian melaporkan 629 − 732 = −103 kJ/mol."
      ],
      "check": {
        "accepted": [
          "−103 kJ/mol",
          "-103 kJ/mol",
          "ΔH = −103 kJ/mol",
          "ΔH = -103 kJ/mol",
          "−103",
          "-103"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Reaksi meningkatkan suhu air 50,0 g dengan 4,0 °C. Perhitungkan panas yang diperoleh oleh air. Ambil c = 4,18 J/g °C.",
      "modelAnswer": "836 J",
      "marking": [
        "Menggunakan q = m c ΔT dengan massa dalam gram dan perubahan suhu dalam derajat.",
        "Laporan 50.0 × 4.18 × 4.0 = 836 J dengan unit."
      ],
      "check": {
        "accepted": [
          "836 J",
          "836",
          "0.836 kJ"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Katalis membuat reaksi lebih cepat. Perubahan entalpi dengan dan tanpa katalis sama. Jelaskan mengapa kedua pernyataan itu benar.",
      "modelAnswer": "Katalis membuka rute lain. rute itu memiliki energi aktivasi yang lebih rendah. Jadi lebih banyak tabrakan memiliki energi yang cukup untuk bereaksi. Laju naik. Katalis tidak mengubah energi dari reaktan atau produk. ΔH adalah perbedaan antara kedua tingkat. Jadi ΔH tidak berubah. Katalis menurunkan hambatan antara tingkat. Tidak memindahkan tingkat. Katalis juga tidak digunakan. Jadi dapat mengulangi rute yang sama berkali-kali.",
      "marking": [
        "Menjelaskan bahwa katalis menurunkan energi aktivasi dengan menyediakan rute alternatif.",
        "Menghubungkan penghalang yang lebih rendah ke sebagian besar tabrakan yang berhasil dan karenanya kecepatan yang lebih cepat.",
        "menyatakan bahwa kadar energi reaktan dan produk, dan oleh karena itu ΔH, tidak berubah."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Seorang siswa merencanakan eksperimen kalorimetri. Zink bereaksi dengan larutan tembaga ((II) sulfat. Jelaskan pengukuran yang diperlukan. Jelaskan cara menemukan panas yang ditukar. Kemudian jelaskan cara menemukan ΔH per mol. Katakan satu perubahan yang akan mengurangi kehilangan panas.",
      "modelAnswer": "Mengukur volume yang diketahui dari larutan tembaga ((II) sulfat. Anggap kepadatannya adalah kepadatan air, sehingga Anda mendapatkan massa. Catat suhu awal. Tambahkan kelebihan seng yang diketahui. Campurkan. Catat suhu tertinggi yang dicapai. Periksa panas yang diperoleh oleh larutan dengan q = m c ΔT, menggunakan c = 4.18 J / g ° C. Temukan mol tembaga ((II)) sulfat yang bereaksi. Gunakan konsentrasi dan volume. Konversi q menjadi kilojoule. Pembagi dengan mol tersebut. Reaksi adalah eksoterm, jadi larutan memanas dan ΔH negatif: ΔH = −q / n. Gunakan cangkir terisolasi atau tutup. Yang mengurangi kehilangan panas ke lingkungan. Tambahkan seng dengan cepat, sehingga suhu tertinggi tidak hilang.",
      "marking": [
        "Mengukur volume atau massa larutan, suhu awal dan suhu maksimum setelah menambahkan seng.",
        "Menggunakan q = m c ΔT dengan massa dan suhu larutan naik, dan mengubah joule menjadi kilojoule.",
        "Pembagian q oleh mol tembaga ((II) sulfat yang bereaksi dan memberikan ΔH tanda negatif karena larutan memanas.",
        "Nama perbaikan yang nyata, seperti wadah terisolasi atau tutup, yang mengurangi kehilangan panas ke lingkungan."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah kemasan dingin mengandung amonium nitrat padat yang dipisahkan dari air dengan segel. Ketika segel pecah, garam larut dan kemasan menjadi dingin. Jelaskan mengapa kemasan mendinginkan, menggunakan ΔH dan lingkungan.",
      "whyItTransfers": "Pelajaran menggunakan reaksi antara dua bahan kimia. Di sini proses terurai, dan siswa harus mentransfer sistem-versus-lingkungan yang sama ke perubahan fisik daripada reaksi, kemudian memilih tanda dari arah transfer energi.",
      "answer": "Proses ini membutuhkan lebih banyak energi daripada yang dilepaskan. Sistem ( garam dan air) mendapatkan entalpi, jadi ΔH positif. Energi itu berasal dari lingkungan, termasuk air dan paket, sehingga energi termal mereka jatuh dan paket merasa dingin. Energi belum hancur; itu telah pindah dari lingkungan ke sistem. Paket ini berguna karena sensasi dingin berlangsung sementara garam terus larut.",
      "marking": [
        "Mengidentifikasi proses sebagai endotermik dan memberikan ΔH tanda positif.",
        "Menjelaskan bahwa energi diambil dari lingkungan, menurunkan suhu mereka.",
        "Menggunakan konservasi energi daripada mengatakan dingin diciptakan atau bahwa energi menghilang."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Katakan hubungan antara pemecahan ikatan, pembuatan ikatan dan tanda ΔH.",
      "answer": "Membobol ikatan menyerap energi dan membuat ikatan melepaskan. ΔH adalah energi yang diserap dikurangi energi yang dilepaskan; ΔH negatif berarti lebih banyak yang dilepaskan daripada yang diserap, jadi reaksi adalah eksotermik.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Reaksi meningkatkan suhu 150 g air sebesar 10,0 °C. Mengambil c = 4,18 J/g °C, menghitung panas yang diperoleh oleh air.",
      "answer": "q = 150 × 4.18 × 10.0 = 6270 J, atau 6.27 kJ.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Jelaskan mengapa energi aktivasi pada profil reaksi tidak sama dengan ΔH.",
      "answer": "Energi aktivasi adalah ketinggian dari reaktan ke puncak, penghalang yang harus dilepas tabrakan. ΔH adalah perbedaan antara tingkat reaktan dan produk. Katalis dapat menurunkan penghalang tanpa mengubah ΔH.",
      "when": "month-later"
    }
  ],
  "summary": [
    "ΔH adalah entalpi produk dikurangi reaktan.",
    "Untuk membuat obligasi, energi akan dikeluarkan, sehingga ΔH = obligasi yang rusak - obligasi terbentuk.",
    "Kalorimetry memberikan q = m c ΔT untuk jumlah yang bereaksi. Pembagi dengan mol. Kemudian mengubah ke kilojoule per mol.",
    "Pada profil, Ea adalah pendakian dari reaktan ke puncak. ΔH adalah perbedaan antara kedua tingkat. Katalis hanya mengubah pendakian."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap persamaan dan perhitungan juga dinyatakan dalam kata-kata, dan profil reaksi digambarkan sebagai daftar tingkat dan ketinggian yang tertib bukan sebagai kurva berwarna."
    },
    {
      "need": "colour-vision",
      "alternative": "Ekso termal dan endotermal dilabel dengan kata-kata dan tanda, tidak dibedakan hanya oleh warna; puncak dan tingkat profil memiliki label teks."
    },
    {
      "need": "dyslexia",
      "alternative": "Setiap perhitungan mengikuti pola empat baris yang sama: hubungan, penggantian dengan satuan, hasil dalam kilojoule, dan tanda dengan alasannya."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban ditik atau dipilih; tidak ada diagram yang harus ditarik, digambar atau dimodifikasi untuk menyelesaikan pelajaran."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice items, assessments and the reaction-profile description are original to OpenMind."
    },
    {
      "sourceId": "gcse-chemistry-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE chemistry subject content for energy changes.",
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
      "lessonVersion": "1.1.0"
    }
  ]
};
