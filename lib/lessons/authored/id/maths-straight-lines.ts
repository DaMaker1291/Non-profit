import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Garis lurus dan gradien
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "straight-lines",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Matematika, aljabar dan grafik: grafik garis lurus, gradien, titik potong, persamaan garis, garis sejajar dan tegak lurus, dan laju perubahan",
    "level": "Tahap Kunci 3 menuju GCSE",
    "note": "Ruang lingkup yang dikutip terhadap konten mata pelajaran matematika GCSE yang diterbitkan. Semua penjelasan, contoh, praktek, penilaian dan perbandingan tarif adalah asli. Tidak ada teks spesifikasi atau soal ujian yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Cari gradien garis dari persamaan atau dari dua titik. Katakan apa gradien mengukur.",
      "evidence": "Pelajar menemukan gradien melalui (2, 5) dan (6, 13) sebagai 2, menunjukkan pembagian perubahan di y oleh perubahan di x, dan menyatakan bahwa y meningkat dua unit untuk setiap satu unit di seberang."
    },
    {
      "statement": "Sebutkan gradien dan intercept y dengan y = mx + c. Jauhkan intercept y terpisah dari intercept x.",
      "evidence": "Untuk y = 3x − 4, siswa menyatakan bahwa gradien adalah 3 dan garis melintasi sumbu vertikal pada −4, dan memecahkan 3x − 4 = 0 untuk menemukan bahwa ia melintasi sumbar horizontal pada 4/3."
    },
    {
      "statement": "Cari persamaan garis lurus melalui dua titik. Cari dari satu titik dan gradien tertentu.",
      "evidence": "Pelajar menemukan persamaan melalui (1, 3) dan (4, 9) sebagai y = 2x + 1, dan memeriksa bahwa kedua titik memenuhi persamaan."
    },
    {
      "statement": "Menggunakan gradien paralel dan tegak lurus untuk memecahkan masalah geometri atau pemodelan sederhana.",
      "evidence": "Pelajar menyatakan bahwa garis tegak pada y = 2x + 1 memiliki gradien −1/2, dan menggunakan dua persamaan biaya untuk mencari di mana satu tarif menjadi lebih murah."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "coordinates",
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Apa artinya titik (4, −2) pada kisi koordinat?",
        "answer": "Ini adalah empat unit ke kanan dari asal. Ini adalah dua unit ke bawah. Koordinat pertama adalah seberang. Kedua adalah ke atas dan ke bawah. Tanda minus menempatkan titik di bawah sumbu datar.",
        "targets": [
          "coordinates"
        ]
      },
      {
        "id": "d2",
        "question": "Solusikan 3x − 5 = 10. Tunjukkan setiap operasi terbalik.",
        "answer": "Tambahkan 5 ke kedua sisi. Kemudian 3x = 15. Pembagi kedua sisi dengan 3. Kemudian x = 5. Setiap langkah menjaga kedua sisi sama.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Bagaimana sumbu x berbeda dari sumbu y?",
        "answer": "Setiap titik di atasnya memiliki x = 0. titik di atas sumbu x memiliki koordinat y nol. titik di sumbu y memiliki koordinat x nol.",
        "targets": [
          "coordinates"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah taksi mengenakan biaya £ 3 untuk memulai dan £ 2 untuk setiap kilometer. Tarif untuk d kilometer adalah 3 + 2d. Satu kilometer biaya £ 5. Dua biaya £ 7. Tiga biaya £ 9. Titik-titik itu duduk di garis lurus. £ 3 adalah di mana garis dimulai di d = 0. £ 2 adalah berapa banyaknya naik untuk setiap kilometer tambahan. Setiap persamaan garis lurus membawa dua fakta ini. Situasi tidak perlu menjadi taksi.",
    "why": "Sebuah grafik adalah catatan singkat dari suatu hubungan. Persamaan adalah aturan yang membuatnya. Seorang siswa yang hanya plot titik dapat menggambarkan garis. Pelajar itu tidak dapat mengatakan mengapa garis melintasi di sana. Pelajar itu tak dapat mengatakan di mana dua garis bertemu. Pertahankan gradien dan intercept terpisah. Sebuah garis kemudian memiliki dua dial. Salah satu mengubah tegangan. Yang lain mengangkat atau menurunkan garis tanpa miringnya. Gunakan pemisahan itu untuk membandingkan tingkat. Gunakan untuk memodel biaya. Gunakan untuk membaca grafik dalam ilmu."
  },
  "explanation": [
    {
      "heading": "Gradien adalah laju, bukan miring Anda menebak dengan mata",
      "paragraphs": [
        "Gradien mengukur seberapa cepat garis naik. Ini adalah perubahan y dibagi dengan perubahan x. Orang-orang juga menyebutnya naik atas lari. Ambil titik (2, 5) dan (6, 13). Perubahan y adalah 13 − 5 = 8. Perubahan x adalah 6 − 2 = 4. Jadi gradien adalah 8 ÷ 4 = 2.",
        "Peraturan pengurangan penting. Ambil titik pertama pertama pertama dalam kedua perbedaan. Kemudian jawabannya cocok dengan yang dari titik kedua pertama. Ubah hanya satu perbedaan dan tanda berbalik. Garis yang jatuh dari kiri ke kanan memiliki gradien negatif. Garis datar memiliki gradien nol. Jalan garis vertikal adalah nol. Jadi gradiennya tidak dapat ditulis. Garis vertikal bukan fungsi dari x. Anda tidak dapat menulisnya sebagai y = mx + c.",
        "Gradien adalah tingkat, jadi satuannya berasal dari sumbu. Grafik jarak waktu memiliki meter pada satu sumbu dan detik pada yang lain. Gradiennya dalam meter per detik. Grafik biaya kuantitas memiliki gradien dalam pon per item. Gradien tanpa satuannya menyembunyikan apa yang dikatakan garis tentang situasi nyata."
      ]
    },
    {
      "heading": "Intercept mengatakan di mana garis dimulai, bukan di mana ia melintasi sumbu lain",
      "paragraphs": [
        "Tambahkan x = 0 ke dalam y = mx + c. Nilai yang Anda dapatkan adalah c. Jadi garis melintasi sumbu tegak pada (0, c). Ambil y = 3x − 4. Garis melintasi sumbuah tegak pada −4. Saluran lain adalah pertanyaan yang berbeda. Di mana y = 0. Solusi 3x − 4 = 0 dan Anda mendapatkan x = 4/3. Dua intercept biasanya adalah angka yang berbeda. memanggil keduanya c adalah sumber kesalahan yang dapat diandalkan.",
        "Nilai m adalah gradien. Ini adalah angka di depan x. Tambahkan 1 ke x dan y berubah dengan m. M positif membuat garis naik. M negatif membuatnya jatuh. Perubahan c dan seluruh garis bergerak naik atau turun. Ketinggian tidak berubah. Perubahan m dan garis miring di sekitar persimpangan. Dua garis dengan m yang sama dan c yang berbeda sejajar. Mereka naik pada kecepatan yang sama dan tidak pernah bertemu. Jika m dan c sama, kedua persamaan menggambarkan satu garis. Kemudian setiap titik dibagi. Pasangan itu kebetulan, tidak sejajar.",
        "Sebuah garis datar memiliki persamaan y = c. Itu sama dengan y = 0x + c. Gradiennya nol, karena y tidak berubah. Garis tegak memiliki persamaan x = a."
      ]
    },
    {
      "heading": "Dua titik memperbaiki garis, dan begitu juga satu titik ditambah gradien",
      "paragraphs": [
        "Carilah gradien pertama. Kemudian masukkan ke dalam y = mx + c dengan kedua titik. Untuk memasukkan titik adalah untuk menggantikannya. Ambil (1, 3) dan (4, 9). gradien adalah (9 − 3) ÷ (4 − 1) = 2.",
        "Kadang-kadang Anda tahu satu titik dan gradien. Kemudian hanya intercept yang tidak diketahui. Ambil garis dengan gradien -3 melalui (2, 7). Ini memuaskan 7 = −3 × 2 + c. Jadi c = 13 dan persamaan adalah y = −3x + 13.",
        "Garis paralel memiliki gradien. Mereka naik pada kecepatan yang sama. Garis tegak memiliki gradien yang dikalikan menjadi −1. Jadi garis tegak pada y = 2x + 1 memiliki gradien −1/2. minus mengubah pendakian menjadi jatuh."
      ]
    },
    {
      "heading": "Grafik A adalah perbandingan yang bisa Anda baca",
      "paragraphs": [
        "Anda dapat membandingkan dua garis dengan persamaan mereka. Satu tarif adalah 5 + 0.2d. Yang lain adalah 2 + 0.5d. Yang pertama biaya lebih banyak untuk memulai dan kurang per kilometer. Tentukan mereka sama: 5 + 0.2 d = 2 + 0.5d . Kemudian 3 = 0.3d dan d = 10. Pada 10 km kedua tarif biaya yang sama. Di bawah 10 km kedua lebih murah. Di atas 10 km pertama lebih murah. Titik penyeberangan menjawab pertanyaan nyata. Ini bukan hanya koordinat.",
        "Anda membaca grafik sains dengan cara yang sama. Pada grafik jarak waktu gradien adalah kecepatan. Bagian datar berarti objek tetap. Pada grafik kecepatan waktu gradient adalah percepatan. Wilayah di bawahnya adalah pergeseran. Persamaan garis lurus menggabungkan gambar dengan kuantitas. Jadi baca gradien dan intercept dengan satuannya dan arti mereka.",
        "Sebuah grafik dapat membuat Anda sesat jika Anda tidak membaca poros. Garis yang terlihat curam mungkin memiliki gradien kecil. Itu terjadi ketika skala tegak ditumbuk. Garis yang tampak datar mungkin memiliki gradien besar. Itu terjadi ketika skali datar dipanjangkan. Angka-angka pada poros adalah bagian dari bukti. Persamaan tidak tergantung pada gambar. Jadi percayalah pada persamaan ketika keduanya tidak setuju."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "x adalah nilai mendatar, tanpa satuan; y adalah nilai tegak, tanpa satuan. Persamaan y = 2x + 1 menunjukkan gradien 2 dan titik potong tegak 1, sehingga garis melalui (0, 1).",
      "notation": "y = 2x + 1 · gradien 2 · perpotongan y 1 · melalui (0, 1)",
      "caption": "Gradien 2 berarti garis naik 2 satuan untuk setiap 1 satuan ke kanan. Garis memotong sumbu tegak di y = 1.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "x",
          "yLabel": "y",
          "xMin": -1,
          "xMax": 4,
          "yMin": -1,
          "yMax": 8,
          "points": [
            {
              "x": 0,
              "y": 1
            },
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 2,
              "y": 5
            },
            {
              "x": 3,
              "y": 7
            }
          ],
          "line": {
            "gradient": 2,
            "intercept": 1
          }
        },
        "caption": "Garis lurus y = 2x + 1 punya gradien 2; saat x naik 1, y naik 2."
      }
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "Segitiga kemiringan menunjukkan perubahan tegak dibagi perubahan mendatar. Dari (1, 3) ke (4, 9), naiknya 6 dan jalannya 3, sehingga gradiennya 6 ÷ 3 = 2.",
      "notation": "titik (1, 3) dan (4, 9) · naik 6 · lari 3 · kemiringan 6 − 3 = 2",
      "caption": "Sisi tegak segitiga adalah perubahan y, yaitu 6, dan sisi datar adalah perubahan x, yaitu 3. Perbandingan 6 ÷ 3 sama dengan gradien garis."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x adalah nilai mendatar, tanpa satuan; y adalah nilai tegak, tanpa satuan. Persamaan y = 2x + 1 menunjukkan gradien 2, sehingga gradien tegak lurusnya −1/2 karena 2 × (−1/2) = −1.",
      "notation": "y = 2x + 1 · gradien tegak lurus = −1/2 · 2 × (−1/2) = −1",
      "caption": "Gradien tegak lurus adalah kebalikan yang tandanya dibalik: dari 2 menjadi −1/2. Hasil kali kedua gradien adalah −1."
    },
    {
      "id": "r4",
      "kind": "maths.expression",
      "body": "d adalah jarak dalam km. Persamaan menunjukkan 5 + 0.2d = 2 + 0.5d diselesaikan menjadi 0.3d = 3, sehingga d = 10 km.",
      "notation": "5 + 0.2d = 2 + 0.5d → 3 = 0.3d → d = 10",
      "caption": "Pada jarak 10 km, kedua tarif biaya sama. Menyamakan kedua biaya menunjukkan 3 = 0.3d, jadi d = 10."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Temukan persamaan garis lurus melalui (1, 3) dan (4, 9).",
      "steps": [
        {
          "move": "Temukan gradien. kemudian (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.",
          "why": "Gradien adalah perubahan y dibagi dengan perubahan x. Gunakan titik dalam urutan yang sama dalam kedua perbedaan."
        },
        {
          "move": "Tambahkan gradien dan satu titik ke y = 2x + c. Ambil (1, 3): 3 = 2 × 1 + c, jadi c = 1.",
          "why": "Titiknya berada di garis, jadi koordinatnya harus sesuai dengan persamaan."
        },
        {
          "move": "Tulis y = 2x + 1. Periksa titik lainnya: 2 × 4 + 1 = 9.",
          "why": "Anda tidak menggunakan titik kedua untuk menemukan c. Jadi itu adalah cek independen bahwa persamaan sesuai dengan garis yang sama."
        }
      ],
      "answer": "y = 2x + 1"
    },
    {
      "id": "w2",
      "prompt": "Untuk garis y = −3x + 12, katakan gradien dan kedua intercept. Katakan di mana garis melintasi setiap sumbu.",
      "steps": [
        {
          "move": "Baca gradien dari angka di depan x. gradien adalah −3.",
          "why": "Dalam y = mx + c angka perkalian x adalah gradien. tanda minus menghitung. Ini berarti garis jatuh dari kiri ke kanan."
        },
        {
          "move": "Lalu garis melintasi sumbu lurus di (0, 12).",
          "why": "Konstan adalah nilai y ketika x adalah nol. Itu persis persimpangan pada sumbu tegak."
        },
        {
          "move": "Solusinya −3x + 12 = 0. Kemudian −3x = −12 dan x = 4. Garis melintasi sumbu datar pada (4, 0).",
          "why": "Pergeseran pada sumbu datar adalah di mana y adalah nol. Anda harus memecahkannya. Anda tidak dapat membacanya dari konstan."
        }
      ],
      "answer": "gradien −3; intercept y (0, 12); intercept x (4, 0)"
    },
    {
      "id": "w3",
      "prompt": "Kontrak telepon biaya £ 12 sebulan ditambah £ 0,10 per gigabyte. yang kedua biaya £ 20 sebulan tanpa biaya data. Tulis biaya bulanan untuk g gigabyte. Katakan kapan kontrak pertama lebih murah.",
      "steps": [
        {
          "move": "Tuliskan biaya pertama sebagai 12 + 0.10g. Tuliskan biaya kedua sebagai 20.",
          "why": "Biaya bulanan adalah intercept. biaya per gigabyte adalah gradien. kontrak kedua memiliki gradien nol. Biaya tidak berubah dengan data."
        },
        {
          "move": "Setel mereka sama: 12 + 0.10g = 20. Kemudian 0.10g = 8 dan g = 80.",
          "why": "Hal yang sama adalah penggunaan di mana kedua biaya sama."
        },
        {
          "move": "Tes 50, di bawah 80. Yang pertama biaya 17 dan yang kedua 20. Jadi yang pertama lebih murah di bawah 80 gigabytes.",
          "why": "Menguji salah satu sisi penyeberangan menunjukkan sisi mana yang lebih murah."
        }
      ],
      "answer": "Pertama: 12 + 0,10 g. Kedua: 20. Yang pertama lebih murah untuk g di bawah 80 gigabytes."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Gradien dijalankan dibagi dengan kenaikan.",
      "whyItFails": "Pembagian kebalik membalikkan setiap gradien. Sebuah garis curam kemudian dilaporkan sebagai dangkal. Sebuah garis melalui (0, 0) dan (2, 6) naik enam pada dua. Jadi gradiennya adalah 3.",
      "correction": "Tuliskan naik ke atas lari. Kemudian masukkan dua perbedaan. Periksa dengan satu langkah. Pindahkan satu unit ke kanan. y harus berubah dengan gradien. Garis yang naik enam ke atas dua naik tiga ke atas satu.",
      "contrast": {
        "wrong": "gradien melalui (0, 0) dan (2, 6) adalah 2 ÷ 6 = 1/3",
        "right": "gradien melalui (0, 0) dan (2, 6) adalah 6 ÷ 2 = 3"
      }
    },
    {
      "id": "m2",
      "belief": "Nomor c dalam y = mx + c adalah persimpangan x.",
      "whyItFails": "Konstan c adalah nilai y ketika x = 0. Jadi itu adalah penyeberangan pada sumbu tegak. Anggap y = 2x + 4. Garis menyeberang sumbu tegak pada 4, bukan sumbu datar. penyeberangan sumbu datar adalah di mana y = 0. Itu menyelesaikan untuk x = −2.",
      "correction": "Tambahkan x = 0 untuk menemukan persimpangan y. Tambahkan y = 0 untuk menemukan perpisahan x. Kedua pertanyaan memberikan persamaan yang berbeda dan biasanya angka yang berbeda.",
      "contrast": {
        "wrong": "y = 2x + 4 melintasi sumbu horizontal pada 4",
        "right": "y = 2x + 4 melintasi sumbu vertikal pada 4 dan sumbu horizontal pada −2"
      }
    },
    {
      "id": "m3",
      "belief": "Garis tegak lurus memiliki gradien yang saling berlawanan, dan tanda tetap sama.",
      "whyItFails": "Sebuah garis berlawanan hanya menjaga garis mendaki. Itu harus jatuh. Maka sudut tidak sudut lurus. gradien garis tegak dikalikan menjadi −1. Anda perlu perubahan garis tegak dan tanda.",
      "correction": "Putar gradien dan ubah tanda. Kemudian periksa produk: 3 × (−1/3) = −1. Jika produk tidak −1, garis tidak tegak.",
      "contrast": {
        "wrong": "garis tegak lurus ke y = 3x memiliki gradien 1/3",
        "right": "garis tegak pada y = 3x memiliki gradien −1/3, karena 3 × (−1/3) = −1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Temukan gradien garis melalui (2, 1) dan (5, 10).",
      "hint": "Mengurangi koordinat y dan koordinat x dalam urutan yang sama, lalu membagi perubahan di y dengan perubahan di x.",
      "answer": "3, karena (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3.",
      "feedback": {
        "correct": "Perubahan vertikal adalah 9 dan perubahan horizontal adalah 3, jadi garis naik tiga unit untuk setiap satu unit di seluruh.",
        "incorrect": "Perubahan dalam y adalah 10 − 1 = 9, bukan 5 − 2 = 3. Pembagi 9 dengan 3 untuk mendapatkan gradien 3; membalikkan pembagian akan memberikan 1/3."
      }
    },
    {
      "id": "p2",
      "prompt": "Tentukan gradien dan intercept y dari y = −4x + 7.",
      "hint": "Bandingkan persamaan dengan y = mx + c. Tanda milik koefisien x.",
      "answer": "gradien −4; interseps y 7",
      "feedback": {
        "correct": "Koefisien x adalah −4, jadi garis jatuh empat unit untuk setiap unit di seluruh, dan konstanta 7 adalah nilai di x = 0.",
        "incorrect": "Gradien adalah keseluruhan koefisien −4, bukan 4. Intercept y adalah konstanta 7, yang merupakan nilai ketika x = 0."
      }
    },
    {
      "id": "p3",
      "prompt": "Temukan persamaan garis melalui (2, 11) dengan gradien 3.",
      "hint": "Tukarkan x = 2 dan y = 11 menjadi y = 3x + c, lalu selesaikan untuk c.",
      "answer": "y = 3x + 5",
      "feedback": {
        "correct": "11 = 3 × 2 + c memberikan c = 5, dan memeriksa titik memberikan 3 × 2 + 5 = 11.",
        "incorrect": "Titik harus memenuhi persamaan: 11 = 6 + c, jadi c = 5. Persamaan adalah y = 3x + 5, bukan y = 3x+11."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Temukan gradien garis melalui (−1, 4) dan (3, 12).",
      "modelAnswer": "2",
      "marking": [
        "Mengurangi koordinat dalam urutan yang konsisten: 12 − 4 = 8 dan 3 − (−1) = 4.",
        "Pembagian perubahan dalam y dengan perubahan dalam x untuk mendapatkan 2."
      ],
      "check": {
        "accepted": [
          "2",
          "2/1"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Sebuah garis memiliki persamaan y = 4x − 8. Seorang siswa mengatakan persimpangan xnya adalah −8. Jelaskan mengapa ini salah. Temukan persimpangan x yang benar. Katakan persimpangan y.",
      "modelAnswer": "Konstan −8 adalah persimpangan y. Ini adalah nilai y ketika x = 0. Jadi garis melintasi sumbu tegak pada (0, −8). persimpangan x adalah di mana y = 0. Solusi 4x − 8 = 0. Kemudian 4x = 8 dan x = 2. garis melintasi sisi datar pada (2, 0). Pelajar membaca konstanta sebagai persimpangan yang salah. Dua persimpangan menjawab pertanyaan yang berbeda. Mereka biasanya titik yang berbeda.",
      "marking": [
        "Mengidentifikasi −8 sebagai persimpangan y dan menjelaskan bahwa itu adalah nilai pada x = 0.",
        "Solusikan 4x − 8 = 0 dengan benar untuk mendapatkan x = 2.",
        "Mengatakan kedua intercept sebagai koordinat atau jelas membedakan sumbu."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Sebuah garis sejajar dengan y = −2x + 5 dan melewati (1, 1). Cari persamaan.",
      "modelAnswer": "y = −2x + 3",
      "marking": [
        "Menggunakan gradien yang sama −2 karena garis paralel berbagi gradien.",
        "Substitusi (1, 1) untuk menemukan titik 3 dan memeriksa titik."
      ],
      "check": {
        "accepted": [
          "y = −2x + 3",
          "y=-2x+3",
          "y = -2x + 3"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Sebuah grafik menunjukkan garis y = 2x − 1. Katakan gradiennya dan intercept ynya. Cari intercept xnya. Katakan apa artinya gradiennya untuk setiap 1 unit x tambahan.",
      "modelAnswer": "Persamaan ini dalam bentuk y = mx + c. Jadi gradien adalah 2 dan persimpangan y adalah (0, −1). persimpangan x adalah di mana y = 0. Kemudian 0 = 2x − 1 memberikan x = 0.5. Garis melintasi pada (0,5, 0).",
      "marking": [
        "Membaca gradien sebagai 2 dan intercept y sebagai (0, −1).",
        "Solusinya 2x − 1 = 0 untuk menemukan intercept x 0.5.",
        "Menjelaskan gradien sebagai perubahan +2 dalam y untuk setiap +1 dalam x."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Jarak seorang pengendara sepeda dari rumah setelah t jam dimodelkan dengan d = 18t + 5. Seorang pengendara sepeda kedua memulai 20 km dari rumah dan naik ke rumah dengan kecepatan 12 km per jam, jadi jarak mereka adalah d = 20 − 12t. Cari kapan dan di mana mereka bertemu. Jelaskan apa yang berarti gradien di sini.",
      "whyItTransfers": "Siswa harus menafsirkan dua persamaan sebagai perjalanan, mengakui bahwa satu gradien positif dan yang lain negatif, memecahkan persimpangan, dan kemudian menerjemahkan koordinat kembali ke waktu dan jarak. Aljabar adalah perbandingan yang sama dari dua garis, tetapi tanda-tanda dan makna fisik membutuhkan keputusan yang tidak disediakan sketsa saja.",
      "answer": "Set 18t + 5 = 20 − 12t. Kemudian 30t = 15, jadi t = 0,5 jam, atau 30 menit. Pengganti untuk menemukan d = 18 × 0.5 + 5 = 14 km dari rumah. gradien pengendara sepeda pertama + 18 berarti jarak dari rumah meningkat 18 km setiap jam. gradien kedua - 12 berarti jarak dari rumah menurun 12 km setiap jam, karena pengendara sepeda naik ke rumah. gradien memiliki tanda-tanda yang bertentangan karena jarak berubah dalam arah yang bertentangan.",
      "marking": [
        "Membuat kedua ekspresi jarak sama dan memecahkan untuk t.",
        "Mengganti waktu kembali ke dalam kedua persamaan untuk mendapatkan jarak pertemuan.",
        "Menjelaskan gradien positif sebagai bergerak menjauh dan gradien negatif sebagai bergerak menuju rumah, dengan satuan km per jam.",
        "Menyatakan waktu pertemuan sebagai 0,5 jam atau 30 menit dan jarak sebagai 14 km."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tentukan gradien dan intercept y dari y = 5x − 2.",
      "answer": "gradien 5; intercept y −2, di titik (0, −2).",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Temukan gradien garis melalui (0, 4) dan (3, 10).",
      "answer": "2, karena (10 − 4) ÷ (3 − 0) = 6 ÷ 3 = 2.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Apa gradien garis tegak pada y = −1/2 x + 7?",
      "answer": "2. Negatif balas balas dari −1/2 adalah 2, dan hasilnya adalah −1.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Garis lurus adalah nilai awal ditambah laju konstan. itu adalah y = mx + c. di sini m adalah gradien. c adalah persimpangan y.",
    "Gradien adalah perubahan dalam y dibagi dengan perubahan dalam x. Ini adalah laju, jadi ia membawa satuan sumbu.",
    "Pinter y adalah nilai pada x = 0. Temukan intercept x dengan memecahkan y = 0. Biasanya titik yang berbeda.",
    "Dua titik memperbaiki garis, cari gradien dulu, lalu masukkan satu titik untuk menemukan intercept.",
    "Garis paralel memiliki gradien. gradien tegak lurus dikalikan menjadi −1. Dua garis melintasi di mana persamaan mereka memberikan y yang sama."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap garis digambarkan oleh persamaan, gradiennya dan keduanya terkapas dalam kata-kata, jadi grafik bukanlah satu-satunya sumber hubungan."
    },
    {
      "need": "low-vision",
      "alternative": "Peningkatan dan lari dinyatakan sebagai perbedaan numerik sebelum pembagian, dan persamaan ditetapkan dalam teks besar yang sama dengan prosa bukan sebagai gambar kecil."
    },
    {
      "need": "colour-vision",
      "alternative": "Dua garis dalam perbandingan dibedakan oleh persamaan dan label mereka serta dengan gaya visual, sehingga tarif yang lebih murah dapat diidentifikasi tanpa bergantung pada warna."
    },
    {
      "need": "motor",
      "alternative": "Siswa mengetik gradien dan persamaan; tidak diperlukan menggambar titik atau menggambar garis."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua uraian pengajaran, contoh, latihan, penilaian, dan tugas transfer dua pesepeda adalah karya asli OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten matematika GCSE yang diterbitkan untuk grafik garis lurus.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tim kurikulum OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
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
