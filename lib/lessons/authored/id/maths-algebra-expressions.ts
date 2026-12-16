import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Ekspresi aljabar
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "algebra-expressions",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra: notation, collecting like terms and expanding brackets",
    "level": "Key Stage 3 to GCSE Foundation",
    "note": "Scope cited against the published GCSE mathematics subject content. No specification or textbook text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Baca 5x sebagai hitungan dari x. Jelaskan bagaimana 5x, 5 + x dan x kali x berbeda.",
      "evidence": "Untuk x = 4, siswa mengevaluasi 5x sebagai 20, membedakan dari 5 + x = 9, dan menjelaskan bahwa x dikalikan dengan x adalah x² bukan 2x."
    },
    {
      "statement": "Sederhanakan ekspresi dengan mengumpulkan istilah dengan huruf yang sama. Katakan mengapa istilah yang berbeda tidak dapat digabungkan.",
      "evidence": "Pelajar menyederhanakan 7x + 4 − 3x + 9 menjadi 4x + 13, mengelompokkan istilah x secara terpisah dari konstanta, dan menolak 3x + 2y = 5xy dengan penggantian."
    },
    {
      "statement": "Perluas satu kurung dengan perkalian setiap istilah di dalamnya. Periksa jawaban dengan nilai.",
      "evidence": "Pelajar menjabarkan 3(x + 4) menjadi 3x + 12, menjelaskan mengapa 3x + 4 terlalu kecil, dan memeriksa kedua bentuk pada x = 2 dengan mendapatkan 18 dari masing-masing."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "order-ops"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Berlatih 3 + 4 × 2.",
        "answer": "11. Perkalian membuat satu jumlah delapan. Tiga ditambahkan kepadanya. Bekerja kiri ke kanan akan salah menghasilkan 14.",
        "targets": [
          "order-ops"
        ]
      },
      {
        "id": "d2",
        "question": "Berlatih (3 + 4) × 2.",
        "answer": "14. kurung menjadi tujuh jumlah yang dikalikan. Itu adalah kelompok yang berbeda dari cek pertama.",
        "targets": [
          "order-ops"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah sekolah menyimpan pena papan tulisnya dalam kotak yang sama. Setiap kotak berisi jumlah pena yang sama. Rak memiliki tiga kotak dan empat pena longgar. Anda dapat menulis totalnya sebagai 3x + 4. Itu lebih pendek daripada menggambar setiap kotak. Itu hanya berguna jika Anda masih bisa menjawab pertanyaan. Berapa banyak pena yang ada jika kotak berisi enam? Apa yang terjadi jika guru lain menambahkan dua kotak lagi? Ekspresi ini adalah deskripsi singkat dari jumlah. Ini bukan kode untuk belajar.",
    "why": "Aljabar dimulai ketika angka belum diketahui. Anda masih harus menghitungnya, menggabungkannya dan membandingkannya. Sebuah huruf adalah nama untuk angka itu. Angka di depan huruf menunjukkan berapa banyak salinan yang Anda miliki. Satu masalah dapat memberikan huruf nilai yang berbeda. Dalam satu ekspresi, huruf mewakili satu nilai. Tiga langkah mengikuti dari gagasan itu."
  },
  "explanation": [
    {
      "heading": "Huruf A adalah nomor dengan nama",
      "paragraphs": [
        "Dalam 5x, 5 disebut koefisien. x adalah yang tidak diketahui. Ekspresi berarti lima salinan x ditambahkan bersama. jika x adalah 4, nilai adalah 20. Ini tidak berarti lima diikuti oleh empat. Ini juga tidak berarti lima ditambah empat. Koefisien memberi tahu Anda berapa banyak salinan yang tidak diketahui yang Anda miliki. Huruf memberi tahu Anda mana yang tidak diketahui yang dihitung. Jadi 5x dan 5 + x adalah ekspresi yang berbeda. Mereka memiliki dua simbol yang sama, tetapi mereka tidak memiliki jumlah yang sama.",
        "Sebuah huruf bisa menjadi variabel. Sebuah variabel adalah angka yang berubah dari kasus ke kasus. Sebuah huruf juga bisa menjadi tidak diketahui. Tidak diketahui adalah angka yang belum Anda temukan. Buku catatan biaya £3. Biaya n buku catatan adalah 3n. Di sini n adalah variabel, karena jumlah buku catatan dapat berubah. Sekarang ambil tiga kotak dan empat pensel longgar, dengan total dua puluh dua pensel. Di sini x adalah tidak diketahui, karena ada satu nilai untuk ditemukan. Aljabar bekerja dengan cara yang sama dalam kedua kasus. Masukkan nilai, dan ekspresi menjadi angka. Teruskan arti itu dalam pikiran. Kemudian Anda tidak akan memperlakukan x sebagai objek. Anda tidak akan membaca x sebagai cara pendek untuk menulis angka 1."
      ]
    },
    {
      "heading": "Hanya istilah yang sama bisa dihitung bersama",
      "paragraphs": [
        "Istilah adalah bagian dari ekspresi. Penjumlahan dan pengurangan memisahkannya. Dalam 7x + 4 − 3x + 9 ada empat istilah. Dua adalah istilah x. Dua adalah konstanta. Istilah x seperti istilah, karena bagian huruf mereka sama persis. Konstan juga seperti istilah, karena mereka tidak memiliki bagian huruf.",
        "Istilah dengan huruf yang berbeda tidak dapat digabungkan. Anda tidak dapat menambahkan koefisien mereka. Dalam 3x + 2y, x dan y adalah tidak diketahui yang berbeda. Ekspresi menghitung tiga dari satu hal dan dua dari yang lain. Jadi tetap sebagai 3x + 2 y. Menulis 5xy menemukan produk yang tidak pernah dalam pertanyaan. Penggantian menunjukkan kesalahan dengan cepat. Ambil x = 2 dan y = 2. Ekspresi asli adalah 10. Ekspresi 5xy adalah 20. Aturan yang sama menjaga x dan x² terpisah. Satu x adalah panjang. x² adalah luas. Jadi 3x + 2x² tidak dapat menjadi 5x² atau 5x kub. Bagian huruf nama jumlah ukuran yang berbeda."
      ]
    },
    {
      "heading": "Membesarkan mengalikan seluruh kurung",
      "paragraphs": [
        "Sebuah kurung mengelompokkan istilah menjadi satu jumlah. Dalam 3 ((x + 4), seluruh jumlah x + 4 dipertiga. Jadi x dan 4 keduanya dipertiga. Itu memberikan 3x + 12. Model area menunjukkan mengapa. Lukiskan segi empat tinggi tiga unit. Pisahkan lebarnya menjadi bagian yang diberi label x dan bagian yang diberi label 4. Sel besar memiliki area 3x. Sel sempit memiliki area 12. Total area adalah dua sel yang ditambahkan. Meningkatkan menuliskan dua area sel secara terpisah. Menamakan seluruh segi empat sekaligus melakukan pekerjaan yang sama dalam satu langkah.",
        "Aturan ini juga bekerja dengan pengurangan di dalam kurung. Ini juga bekerja ketika faktor negatif. Dalam 4(2x − 3), 4 dikalikan 2x dan −3. Itu memberikan 8x − 12. Dalam −2(x + 5), tanda minus milik faktor. Kedua produk mengubah tanda, sehingga jawabannya adalah −2x − 10. Pemeriksaan yang baik adalah memasukkan angka setelah menjabarkan."
      ]
    },
    {
      "heading": "Substitusi menunjukkan ekspresi masih berarti yang sama",
      "paragraphs": [
        "Substitusi berarti menempatkan angka di tempat setiap salinan huruf. Kemudian Anda mengevaluasi hasilnya. Untuk mengevaluasi adalah untuk bekerja pada nilai. Ini adalah tes yang paling langsung dari penyederhanakan. Ekspresi asli dan yang disederhanakan harus memberikan nilai yang sama untuk setiap nomor yang diizinkan. Ambil 7x + 4 − 3x + 9 dan penyederhanakannya 4x + 13. Pada x = 2 asli memberikan 21: 14 + 4 − 6 + 9. Ekspresi disederhanakan adalah 8 + 13 = 21. Misalkan seorang siswa menulis 4x + 9. Maka nilai akan menjadi 17. Pemeriksa menemukan konstanta yang hilang sekaligus.",
        "Substitusi juga mengubah ekspresi menjadi alat. Ambil segi empat. Jaraknya x sentimeter. Panjangnya dua kali lebar ditambah lima sentimeter. Perimeternya 2x + 2x + 5). Yang menyederhanakan menjadi 6x + 10. Pada x = 8 perimeternya 58 sentimeter. Aljabar tidak mengubah segi empat. Hal ini membuat hubungan cukup pendek untuk bekerja, membandingkan dan menggunakan lagi. Substitusi terakhir tidak tambahan. Ini bergabung ekspresi kembali ke jumlah yang digambarkan."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Koefisien menghitung salinan satu yang tidak diketahui. Tiga kotak dan empat penghitung longgar adalah tiga salinan dari x ditambah empat. Mereka bukan digit tiga dan empat ditulis berdekatan.",
      "notation": "3x + 4",
      "caption": "3 mengatakan ada tiga kotak. x menyebut apa yang ada di kotak. 4 menghitung jumlah yang longgar, jadi ini adalah keluarga terpisah."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "persegi panjang 3 unit memiliki lebar x dan 4. Ini dibagi menjadi dua sel. luas sel adalah 3x dan 12.",
      "notation": "3(x + 4) = 3 × x + 3 × 4 = 3x + 12",
      "caption": "Model area menunjukkan mengapa setiap istilah dalam kurung dikalikan. 12 bukan tambahan. itu adalah area sel kedua.",
      "figure": {
        "spec": {
          "kind": "rectangle",
          "widthParts": [
            {
              "units": 1,
              "label": "x"
            },
            {
              "units": 4,
              "label": "4"
            }
          ],
          "heightParts": [
            {
              "units": 3,
              "label": "3"
            }
          ]
        },
        "caption": "Tiga baris tinggi 3 mencakup strip lebar x dan strip lebar 4. dua area sel adalah 3x dan 12. seluruh persegi panjang adalah 3x + 12."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Mengumpulkan kelompok istilah seperti dengan bagian huruf pertama. Istilah x dan konstanta dihitung dalam keluarga terpisah. Kemudian mereka ditulis bersama-sama.",
      "notation": "7x + 4 − 3x + 9 = (7x − 3x) + (4 + 9) = 4x + 13",
      "caption": "Istilah x menggabungkan menjadi empat salinan dari x. Konstan menggabungkan menjadi tiga belas. Dua hasil tetap terpisah, karena mereka menggambarkan berbagai jenis jumlah."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Sederhanakan 7x + 4 − 3x + 9.",
      "steps": [
        {
          "move": "Mengelompokkan istilah x bersama. Mengelompokkan konstanta bersama. Itu memberikan 7x − 3x dan 4 + 9.",
          "why": "Hanya istilah dengan bagian huruf yang sama yang dapat dihitung bersama. Pengelompokan pertama membuat lebih sulit untuk menggabungkan istilah x dengan konstan dengan kesalahan."
        },
        {
          "move": "Mengurangi koefisien x: 7 − 3 = 4. Istilah x membuat 4x.",
          "why": "Koefisien menghitung salinan dari yang sama yang tidak diketahui."
        },
        {
          "move": "Tambahkan konstanta: 4 + 9 = 13. Ekspresi yang disederhanakan adalah 4x + 13.",
          "why": "Konstan adalah keluarga terpisah, jadi 13 tetap konstan. Jawaban memegang 4 dari istilah x dan 13 dari konstanta."
        }
      ],
      "answer": "4x + 13"
    },
    {
      "id": "w2",
      "prompt": "Perluas dan menyederhanakan 3(2x − 5) + 4x.",
      "steps": [
        {
          "move": "Perkalikan kedua istilah dalam kurung dengan 3. 3 × 2x = 6x, dan 3 × (−5) = −15.",
          "why": "Bentuk ini adalah satu jumlah yang dikalikan tiga kali lipat. Setiap istilah di dalamnya dikalikan tiga kali ganda."
        },
        {
          "move": "Tuliskan ekstensi sebagai 6x − 15 + 4x. Kemudian kumpulkan istilah x.",
          "why": "6x dan 4x adalah istilah yang sama. -15 adalah konstanta."
        },
        {
          "move": "Ekspresi yang disederhanakan adalah 10x − 15. Periksa pada x = 2. Asal memberi 3(−1) + 8 = 5. Jawaban memberi 20 − 15 = 5.",
          "why": "Kedua bentuk memberikan nilai yang sama. Ini mengkonfirmasi ekspansi dan koleksi mempertahankan ekspresi. jawaban memegang 10 dari istilah x dan 15 dari konstan."
        }
      ],
      "answer": "10x − 15"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "3x + 2y menyederhanakan menjadi 5xy, karena Anda menambahkan koefisien dan bergabung dengan huruf.",
      "whyItFails": "Tambahkan menghitung berapa banyak salinan dari setiap jenis yang Anda miliki. Huruf x dan y adalah jenis yang berbeda, sehingga jumlah mereka tidak dapat digabungkan. Menggabungkan huruf juga mengubah jumlah menjadi produk yang tidak pernah ada. Ambil x = 2 dan y = 2. Ekspresi asli adalah 10.",
      "correction": "Tetaplah istilah dengan huruf yang berbeda terpisah. Tinggalkan 3x + 2y seperti itu. Kemudian masukkan nilai ke dalam aslinya dan ke dalam penyederhanakan yang diusulkan. Nilai akan berbeda.",
      "contrast": {
        "wrong": "3x + 2y = 5xy",
        "right": "3x + 2y tetap 3x + 2y, karena x dan y tidak sama istilah"
      }
    },
    {
      "id": "m2",
      "belief": "3(x + 4) diperluas menjadi 3x + 4, karena 3 hanya mengalikan x.",
      "whyItFails": "Berbagai kelompok berupa x + 4 sebagai satu jumlah. 3 dikalikan jumlah keseluruhan. 4 adalah bagian dari kelompok, jadi dikalikan juga. Pada x = 2 nilai sebenarnya adalah 18. Ekspresi 3x + 4 memberikan 10.",
      "correction": "Gambar dua sel dari model area. Atau tulis perkalian di kedua istilah: 3 × x ditambah 3 × 4. Kemudian masukkan nilai ke dalam kurung dan ke dalam ekstensi.",
      "contrast": {
        "wrong": "3(x + 4) = 3x + 4",
        "right": "3(x + 4) = 3x + 12"
      }
    },
    {
      "id": "m3",
      "belief": "x dikalikan dengan x adalah 2x, karena kedua istilah x menambahkan koefisien mereka.",
      "whyItFails": "Perkalian dan penjumlahan adalah operasi yang berbeda. Dua salinan dari x ditambahkan membuat 2x. Dua salinan dikalikan membuat x², karena huruf digunakan sebagai faktor dua kali. Pada x = 3, 2x adalah 6. x² adalah 9.",
      "correction": "Tanyakan apakah ekspresi menghitung salinan atau mengalikan faktor. Gunakan model luas untuk suatu produk. Sebuah kuadrat sisi x memiliki luas x², bukan dua kali x. Tuliskan koefisien dan pangkat di tempat terpisah.",
      "contrast": {
        "wrong": "x × x = 2x",
        "right": "x × x = x², sedangkan x + x = 2x"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sederhanakan 5x + 8 − 2x + 3.",
      "hint": "Pisahkan istilah x dari konstanta sebelum melakukan aritmatika. Hanya istilah dalam keluarga yang sama yang dapat digabungkan.",
      "answer": "Istilah x membuat 5x − 2x = 3x, dan konstanta membuat 8 + 3 = 11, jadi ungkapan adalah 3x + 11.",
      "feedback": {
        "correct": "Anda mengumpulkan setiap keluarga secara terpisah dan menjaga istilah x dan konstan dari bergabung.",
        "incorrect": "Kelompok 5x dan -2x bersama, kemudian kelompok 8 dan 3 bersama."
      }
    },
    {
      "id": "p2",
      "prompt": "Perluas 2(3x + 4).",
      "hint": "2 dikalikan seluruh kurung, jadi harus mencapai 3x dan 4.",
      "answer": "2 × 3x = 6x dan 2 × 4 = 8, jadi ekspansi adalah 6x + 8. Periksa di x = 1: 2(7) = 14 dan 6 + 8 = 14.",
      "feedback": {
        "correct": "Kedua istilah di dalam kurung dikalikan, dan pemeriksaan penggantian memberikan nilai yang sama dari kedua bentuk.",
        "incorrect": "Perkalikan 4 dan 3x. Kurung adalah satu kuantitas yang dikalikan, jadi 2(3x + 4) adalah 6x + 8, bukan 6x + 4."
      }
    },
    {
      "id": "p3",
      "prompt": "Evaluasi 4x − 3 ketika x = −2.",
      "hint": "Tempatkan nilai negatif dalam gelang sebelum perkalian, sehingga tanda bergerak dengan angka. Perkalian selesai sebelum pengurangan.",
      "answer": "4 × (−2) − 3 = −8 − 3 = −11. Nilai negatif membuat istilah pertama negatif, dan mengurangi tiga lebih membawa hasil ke −11.",
      "feedback": {
        "correct": "Anda menggantikan nilai negatif dengan tanda dan menyelesaikan perkalian sebelum mengurangi.",
        "incorrect": "Tulis 4 × (−2) pertama, yaitu −8, kemudian kurangi 3: −8 − 3 = −11. Menulis 4 × −2 tanpa gelang adalah bagaimana tanda hilang."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa 3x + 2y tidak bisa menjadi 5xy. Banyak siswa menjabarkan 3(x + 4) menjadi 3x + 4. Jelaskan mengapa perluasan yang tepat adalah 3x + 12. Gunakan penggantian dalam setidaknya satu jawaban.",
      "modelAnswer": "Istilah 3x dan 2y memiliki huruf yang berbeda. Mereka menggambarkan berbagai jenis jumlah, sehingga jumlah mereka tidak dapat ditambahkan. Menulis 5xy mengubah jumlah mereka menjadi produk. Pada x = 2 dan y = 2 asli adalah 10. Produk 5xy adalah 20. Jadi pembesaran yang diusulkan mengubah nilai. Pada 3(x + 4) kelompok kurung x + 4 menjadi satu jumlah. 3 kali lipat seluruh kelompok, jadi kedua istilahnya dikalikan tiga kali lipat. Itu memberi 3x + 12. Pada x = 2 kurung memberi 18. Ekspresi 3x + 12 juga memberi 18. Ekspresi3x + 4 memberi hanya 10. Model area menunjukkan hal yang sama. 12 adalah luas sel kedua, bukan tambahan.",
      "marking": [
        "menyatakan bahwa x dan y tidak sama dengan istilah, sehingga koefisien mereka tidak dapat ditambahkan.",
        "Menjelaskan bahwa 5xy adalah produk bukan jumlah, dan mendukung perbedaan dengan penggantian.",
        "Menjelaskan bahwa faktor kalikan seluruh kurung, bukan hanya istilah pertama.",
        "Meningkatkan dengan benar menjadi 3x + 12 dan menggunakan model penggantian atau area untuk mengkonfirmasi nilai."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Sederhanakan 8x + 5 − 3x + 2.",
      "modelAnswer": "5x + 7",
      "marking": [
        "Mengumpulkan istilah x: 8x − 3x = 5x.",
        "Mengumpulkan konstanta: 5 + 2 = 7, dan menjaga kedua keluarga terpisah."
      ],
      "check": {
        "accepted": [
          "5x + 7",
          "5x+7"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Perluas 4(2x − 3).",
      "modelAnswer": "8x − 12",
      "marking": [
        "Pendapatan 4 dengan 2x untuk mendapatkan 8x.",
        "Pkalikan 4 dengan −3 untuk mendapatkan −12, tetap tanda negatif."
      ],
      "check": {
        "accepted": [
          "8x - 12",
          "8x−12",
          "8x-12"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah segi empat memiliki lebar x sentimeter dan panjang 2x + 5 sentimeter. Tulislah ekspresi untuk perimeternya dan senyapkan. Kemudian carilah perimeter ketika x = 8.",
      "whyItTransfers": "Pelajaran menyederhanakan ekspresi dan menjabarkan satu kurung dalam contoh yang digunakan. Di sini siswa harus memilih struktur perimeter, membentuk dua salinan dari setiap dimensi, menjabarkan kurung, mengumpulkan istilah yang dihasilkan dan kemudian mengevaluasi ekspresi yang disederhanakan dalam situasi asli. Aljabar sudah akrab; jumlah dan urutan langkah tidak diberikan.",
      "answer": "Perimeter adalah 2x + 2(2x + 5). Perkembangan memberikan 2x + 4x + 10, yang menyederhanakan menjadi 6x + 10. Ketika x = 8, perimeter adalah 6 × 8 + 10 = 48 + 10 = 58 cm. Pemeriksaan dari dimensi memberikan lebar 8 cm dan panjang 21 cm, jadi 2(8 + 21) = 58 cm.",
      "marking": [
        "Membentuk perimeter sebagai dua kali lebar ditambah dua kali panjang, daripada hanya menambahkan satu dari masing-masing.",
        "Meningkatkan 2(2x + 5) menjadi 4x + 10 dan mengumpulkan istilah x untuk mendapatkan 6x + 10.",
        "Menggantikan x = 8 ke dalam ekspresi yang disederhanakan dan mendapatkan 58.",
        "Mengatakan satuan sebagai sentimeter dan memeriksa hasil dari dimensi sebenarnya."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Sederhanakan 4x + 3x − 2.",
      "answer": "Istilah x menggabungkan menjadi 7x, sementara konstanta tetap terpisah, jadi ungkapan adalah 7x − 2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Perluas 5(x − 2).",
      "answer": "5 dikalikan kedua istilah di dalam kurung: 5x − 10. Pada x = 3 kurung adalah 5 dan ekspansi adalah 15 − 10 = 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Mengapa 3x + 2x² tidak sama dengan 5x²?",
      "answer": "Bagian huruf berbeda: x dan x² adalah kuantitas berukuran berbeda, sehingga koefisien mereka tidak dapat ditambahkan. Pada x = 2 asli adalah 6 + 8 = 14, sedangkan 5x² adalah 20.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Koefisien menghitung salinan dari yang tidak diketahui. 3x berarti tiga salinan dari x. Ini tidak berarti tiga ditambah x.",
    "Hanya istilah dengan bagian huruf yang sama yang dapat dikumpulkan. 3x + 2y dan 3x + 2x² tetap terpisah.",
    "Perkembangan dikalikan setiap istilah dalam kurung. jadi 3 ((x + 4) = 3x + 12.",
    "Tambahkan nilai ke dalam bentuk asli dan dalam bentuk yang disederhanakan."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap ekspresi dibaca sebagai kalimat serta simbol: 3x digambarkan sebagai tiga salinan dari x, dan setiap langkah yang bekerja menamakan operasi sebelum hasil."
    },
    {
      "need": "low-vision",
      "alternative": "Model area dijelaskan dengan kata-kata, dan ekspresi ditempatkan dalam blok besar, kontras tinggi tanpa makna yang dibawa oleh warna atau superskrip kecil saja."
    },
    {
      "need": "dyslexia",
      "alternative": "Pelajaran memisahkan keluarga yang dikumpulkan dari hasil aritmatika pada garisnya sendiri, sehingga pembaca tidak perlu melacak dua jenis istilah melalui paragraf padat."
    },
    {
      "need": "motor",
      "alternative": "Semua latihan ditik atau dipilih, dan tidak diperlukan gerakan seret dan turun istilah."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "The explanations, examples, practice and assessment are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for algebra.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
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
