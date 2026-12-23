import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Bentuk akar
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "surds",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: surds, menyederhanakan akar kuadrat, menjumlahkan dan mengalikan surds, dan merasionalisasi penyebut",
    "level": "Tahap Kunci 4 menuju GCSE Lebih Tinggi",
    "note": "Ruang lingkup yang dikutip terhadap konten mata pelajaran matematika GCSE yang diterbitkan. Semua penjelasan, contoh, praktek, penilaian dan pemindahan luasan eksak adalah asli. Tidak ada spesifikasi, buku teks atau teks ujian yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Katakan apa surd itu. Katakan mengapa akar yang tepat bisa lebih berguna daripada perkiraan desimal.",
      "evidence": "Siswa menyatakan bahwa √2 adalah irasional, bahwa 1.414 hanya merupakan perkiraan, dan bahwa persegi 1.414 tidak mengembalikan persis 2."
    },
    {
      "statement": "Sederhanakan akar kuadrat. Hapus faktor kuadrat terbesar, menggunakan aturan produk untuk akar.",
      "evidence": "Pelajar menyederhanakan √72 menjadi 6√2 dengan menulis 72 sebagai 36 × 2 dan menggunakan √36 = 6, dan menyederhanakan"
    },
    {
      "statement": "Tambahkan atau perkalian surds hanya jika aturan mengizinkan.",
      "evidence": "Siswa menyederhanakan √18 + √8 menjadi 5√2, sementara menolak √2 + √3 = √5 dan menjelaskan mengapa jumlahnya tidak dapat digabungkan."
    },
    {
      "statement": "Rasionalkan sebutan dengan akar di dalamnya. Gunakan konjugasi ketika bagian bawah memiliki dua istilah.",
      "evidence": "Pelajar rasionalkan 6/√3 ke 2√3 dan 1/(3 + √2) ke (3 − √2)/7, menunjukkan perkalian yang membuat penyebut rasional."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Apa artinya menggandakan angka? Apa akar persegi dari 49?",
        "answer": "Perkalian berarti perkalian bilangan sendiri. 7 kuadrat adalah 49. Akar kuadrat dari 49 adalah 7, karena 7 × 7 = 49. Akar kuadrat bertanya nomor mana yang telah kuadrat untuk memberikan nilai ini.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d2",
        "question": "Apa yang 36 × 2 ? Mengapa berguna untuk membagi 72 menjadi dua faktor ini?",
        "answer": "36 × 2 = 72. Faktor 36 adalah kuadrat sempurna. Akar kuadratnya adalah bilangan bulat. Pembagian bilangan menjadi faktor kuadrat dan sisa membuat akar lebih sederhana.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "Apa perbedaan antara 2√5 dan √10?",
        "answer": "2√5 berarti dua salinan akar kuadrat dari lima. √10 adalah akar kuadrat dari sepuluh. Mereka adalah angka yang berbeda. 2√5 adalah sekitar 4,47 dan √10 adalah sekitar 3,16.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah persegi memiliki luas 2 meter persegi. Sisi-nya adalah akar persegi 2 meter. Tidak ada pecahan yang menuliskan panjang itu persis. Desimal 1.414 terus selamanya dan tidak pernah mengulangi. Misalkan pembangun mengelilingi sisi ke 1.4. Daerah menjadi 1,96 meter persegi. Kesalahan tumbuh ketika beberapa panjang seperti itu dikalikan. Tetapkan sisi sebagai √2 dan tautan tetap akurat. Surd adalah angka itu sendiri, ditulis sehingga tetap akurat.",
    "why": "Surds muncul setiap kali perhitungan membatalkan persegi. Hal itu terjadi di Pythagoras, rumus kuadrat, trigonometri dan area yang tepat. Menggulingkan awal mengubah pembatalan yang tepat menjadi kesalahan kecil. Ini juga menyembunyikan struktur jawaban. Sederhanakan membuat surds dapat dibandingkan. √50 dan 5√2 adalah angka yang sama."
  },
  "explanation": [
    {
      "heading": "Akar yang tepat adalah angka, bukan desimal",
      "paragraphs": [
        "Akar persegi dari suatu angka adalah nilai yang diberikan ketika kuadrat. Sembilan adalah tiga kuadrat, jadi akar persegi dari 9 adalah 3. Akar persegi dari 2 adalah bilangan positif yang kuadrat ke 2. Tidak ada pecahan kuadrat ke tepat 2. Sebuah angka seperti itu disebut irasional. Desimalnya tidak pernah berhenti dan tidak pernah mengulangi. Jadi √2 menyimpan nilai yang tepat. Nilai yang tepat adalah angka itu sendiri, bukan salinan bulat. Desimal 1.414 menyimpan hanya empat tempat. Itu adalah perkiraan.",
        "Peringkat sisi untuk melihat mengapa ini penting. sisi dari √2 memberikan luas persis 2. Lingkar sisi menjadi 1.414 dan luas menjadi 1.999396. jawaban harus menjadi bilangan bulat. Sekarang itu sedikit kecil. Satu celah kecil dapat tumbuh. Perkalikan beberapa panjang bulat dan celah-celah pun perkalian. Pertahankan bentuk yang tepat sebagai gantinya. Lingkar sekali, di akhir. Kemudian Anda memilih di mana lingkaran terjadi.",
        "Sebuah surd dapat disederhanakan tanpa diperkira. 72 adalah 36 × 2, dan √36 adalah 6. Jadi √72 = 6√2. Nilai tidak berubah. Hanya cara menulisnya yang berubah. Bentuk yang lebih sederhana menunjukkan strukturnya."
      ]
    },
    {
      "heading": "Aturan produk mengambil faktor persegi",
      "paragraphs": [
        "Aturan produk mengatakan √(a × b) = √a × √b. Ini bekerja ketika a dan b adalah nol atau lebih. Aturan ini bukan tebakan. Persamaan sisi kanan untuk melihatnya. √a × b × a × b memberi a × b. Kedua sisi adalah nol atau lebih . Persamaan kuadrat berarti angka yang sama. Jadi aturan ini benar. Beginilah cara faktor persegi meninggalkan akar.",
        "Untuk √72, carilah faktor persegi terbesar. Faktor dari suatu bilangan adalah bilangan bulat yang dikalikan untuk memberikannya. 36 dan 2 adalah faktor, dan 36 adalah kuadrat. Jadi √72 = √36 × √2 = 6√2. Memilih 9 × 8 memberi 3√8. Itu benar tetapi belum selesai, karena 8 masih memegang kuadrat 4. Faktor persegi terbesar memberikan bentuk yang paling sederhana. Selalu periksa bahwa tidak ada faktor persegi yang tersisa.",
        "Aturan ini juga berjalan ke arah lain, untuk perkalian. √3 × √12 = √36 = 6. √5 × √5 = 5, karena dua akar yang sama membuat bilangan itu sendiri. Sebuah bilangan di depan perkalian sendiri."
      ]
    },
    {
      "heading": "Hanya seperti surds bisa ditambahkan",
      "paragraphs": [
        "Penjumlahan bekerja seperti mengumpulkan istilah-istilah. 3√2 + 4√2 = 7√2, karena ada tujuh salinan satu surd. √2 + √3 berbeda. Dua akarnya adalah angka yang berbeda. Jumlahnya bukan akar dari jumlah. Periksa dengan desimal. √2+ √3 adalah sekitar 3.146. √5 adalah sekitar 2.236. Kedua-duanya jauh berbeda, jadi aturan gagal. Surd dengan nomor yang sama di bawah akarnya seperti surd.",
        "Dua surd yang terlihat berbeda bisa menjadi seperti surd. √18 = 3√2 dan √8 = 2√2. Jadi √18 + √8 = 5√2. Sederhanakan setiap akar pertama, setiap kali. Surd yang dibagi mungkin tersembunyi di dalam bilangan yang lebih besar. Perubahan koefisien tidak mengubah surd. Hanya angka di bawah akar yang melakukannya.",
        "√2 + √8 dapat disederhanakan, karena istilah kedua memegang √2. √2 +√3 tidak dapat. Tes adalah bagian di bawah akar, setelah setiap faktor persegi keluar. Jika bagian-bagian tersebut cocok, kumpulkan koefisien. Jika tidak, biarkan jumlahnya seperti itu. Jumlah yang tidak dikombinasikan pasti adalah jawaban yang selesai. Ini bukan kesalahan."
      ]
    },
    {
      "heading": "Rasionalisasi menjaga nilai",
      "paragraphs": [
        "Pada bagian bawah dari pecahan, ada akar yang diizinkan. Jumlah bawah pecahan disebut penyebut. Fraksi semacam itu sulit dibandingkan atau ditambahkan. Untuk merasionalisasi penyebut adalah menulis ulang dengan bilangan bulat di bagian bawah. Perkalikan bagian atas dan bawah dengan hal yang sama. Itu adalah perkalian dengan 1, jadi nilai tetap sama. Untuk 6/√3, perkalikan keduanya dengan √3.",
        "Sebuah dasar seperti 3 + √2 membutuhkan perkalian yang berbeda. √2 sendiri tidak akan membersihkannya, karena dasar adalah jumlah. Konjugasi adalah dua istilah yang sama dengan tanda tengah ditukar. Di sini adalah 3 − √2. Perkalian dua: 9 − 2 = 7, bilangan bulat. Istilah silang membatalkan. Itu adalah perbedaan dua persegi. Pola adalah (a + b) a − b) = a² − b². Kedua istilah persegi tetap, dan istilah silang pergi. Perkalian atas dengan konjugasi yang sama. Jadi 1/(3 + √2) = (3 − √2) /7.",
        "Cari konjugasi dengan mengubah tanda antara istilah. Jangan mengubah tanda seluruh bagian bawah. Untuk 5 − √3 konjugasi adalah 5 + √3. Hasilnya adalah 25 − 3 = 22. Tanda yang salah meninggalkan surd di bagian bawah. Biasanya mengubah nilai juga. Periksa dengan desimal sebelum dan sesudah. Rasionalisasi yang benar memberikan desimal yang sama, dalam bentuk baru."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Aturan akar menunjukkan √72 = √(36 × 2) = √36 × √2 = 6√2. Faktor 36 adalah kuadrat sempurna, sehingga akarnya bilangan bulat 6.",
      "notation": "√72 = √(36 × 2) = √36 × √2 = 6√2",
      "caption": "36 adalah kuadrat sempurna dan akar kuadratnya 6. Faktor 2 tidak punya faktor kuadrat lain selain 1, jadi 6√2 sudah paling sederhana.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 1,
          "max": 2,
          "marks": [
            {
              "value": 1,
              "label": "1"
            },
            {
              "value": 1.414,
              "label": "√2"
            },
            {
              "value": 1.732,
              "label": "√3"
            },
            {
              "value": 2,
              "label": "2"
            }
          ]
        },
        "caption": "Pada garis bilangan, √2 ≈ 1,414 dan √3 ≈ 1,732; keduanya di antara 1 dan 2."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Aturan akar menunjukkan √18 + √8 = 3√2 + 2√2 = 5√2, karena kedua suku memuat √2 yang sama. Suku √2 dan √3 tidak dapat dijumlahkan karena akarnya berbeda.",
      "notation": "√18 + √8 = 3√2 + 2√2 = 5√2 · √2 + √3 tidak dapat digabungkan",
      "caption": "Sederhanakan setiap akar lebih dulu: √18 = 3√2 dan √8 = 2√2. Suku dengan akar sama dijumlahkan, sedangkan √2 dan √3 tetap terpisah."
    },
    {
      "id": "r3",
      "kind": "maths.proof",
      "body": "Perkalian dengan bentuk sekawan menunjukkan 1/(3 + √2) = (3 − √2)/7. Mengalikan atas dan bawah dengan 3 − √2 menghilangkan akar di penyebut karena (3 + √2)(3 − √2) = 9 − 2 = 7.",
      "notation": "1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7",
      "caption": "Penyebut 3 + √2 dikalikan dengan sekawannya, 3 − √2, sehingga akar hilang dan penyebut menjadi 7. Pembilang juga dikalikan dengan bentuk yang sama agar nilainya tetap."
    },
    {
      "id": "r4",
      "kind": "maths.expression",
      "body": "Perbandingan menunjukkan (√2 + √3)² = 5 + 2√6, yang kira-kira 9.899, sedangkan (√5)² = 5. Dengan menaikkan jumlah dua akar ke pangkat dua, muncul suku silang 2√6, sehingga akar tidak bisa dijumlahkan biasa.",
      "notation": "(√2 + √3)² = 5 + 2√6 ≈ 9.899 · (√5)² = 5",
      "caption": "Nilai 5 + 2√6 kira-kira 9.899, jauh dari 5. Suku silang 2√6 muncul saat menjabarkan kuadrat, jadi √2 + √3 bukan √5."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Sederhanakan √72.",
      "steps": [
        {
          "move": "Cari faktor persegi terbesar 72. 36 × 2 = 72, dan 36 adalah persegi.",
          "why": "Faktor persegi mengubah bagian akar menjadi bilangan bulat. Yang terbesar memberikan jawaban paling sederhana."
        },
        {
          "move": "Gunakan aturan produk. √72 = √36 × √2.",
          "why": "Akar suatu produk adalah produk akar. Jadi faktor persegi dapat meninggalkan akar."
        },
        {
          "move": "√36 adalah 6, jadi jawabannya adalah 6√2.",
          "why": "6 adalah tepat. akar 2 tetap, karena 2 tidak memiliki faktor persegi."
        },
        {
          "move": "Periksa apakah 2 tidak memiliki faktor persegi di atas 1. Kemudian 6√2 sepenuhnya disederhanakan.",
          "why": "Faktor persegi yang tersisa di dalamnya berarti lebih banyak pekerjaan."
        }
      ],
      "answer": "6√2"
    },
    {
      "id": "w2",
      "prompt": "Sederhanakan √18 + √8.",
      "steps": [
        {
          "move": "Sederhanakan setiap akar. √18 = √(9 × 2) = 3√2, dan √8 = √(4 × 2) = 2√2.",
          "why": "Sederhananya pertama kali menunjukkan keserasian yang dibagi. Tanpa itu kedua istilah terlihat berbeda."
        },
        {
          "move": "Kedua istilah memegang √2. mengumpulkan koefisien: 3 + 2 = 5, jadi jumlahnya adalah 5√2.",
          "why": "Koefisien menghitung salinan satu surd. Ini sama dengan mengumpulkan istilah yang sama."
        },
        {
          "move": "Periksa dengan desimal: 4.243 + 2.828 = 7.071, dan 5√2 adalah 7.071.",
          "why": "Cek desimal menunjukkan bentuk gabungan memiliki nilai yang sama dengan jumlah."
        }
      ],
      "answer": "5√2"
    },
    {
      "id": "w3",
      "prompt": "Rasionalkan penyebut 1/(3 + √2).",
      "steps": [
        {
          "move": "Perkalikan bagian atas dan bawah dengan konjugasi, 3 − √2.",
          "why": "Pilihan itu membuat istilah surd batal. bagian bawah kemudian menjadi bilangan bulat."
        },
        {
          "move": "Perluas bagian bawah: (3 + √2)(3 − √2) = 9 − 2 = 7.",
          "why": "Dua kurung adalah perbedaan dua kuadrat. Istilah silang membatalkan."
        },
        {
          "move": "Bagian atas menjadi 3 − √2, jadi pecahan adalah (3 − √2)/7.",
          "why": "Di atas harus mendapatkan perkalian yang sama."
        },
        {
          "move": "Cek: 1/(3 + 1.414) adalah sekitar 0.2265, dan (3 − 1.414)/7 adalah sekitar 0.2265 .",
          "why": "Rasionalisasi hanya mengubah bentuknya, bukan nilai."
        }
      ],
      "answer": "(3 − √2)/7"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Jadi √2 + √3 = √5.",
      "whyItFails": "Kuadrat kedua sisi untuk melihat kesalahan. Kuadrat √5 adalah 5. Kuadrat √2 + √3 adalah 5 + 2√6. Itu sekitar 9.899. Kuadrat tidak ada dalam aturan yang diusulkan. Jadi kedua sisi tidak sama. Desimal setuju: √2 +√3 adalah sekitar 3.146, dan √5 adalah sekitar 2.236.",
      "correction": "Aturan hasil adalah untuk perkalian, bukan penjumlahan. Tambahkan surds hanya ketika mereka seperti surds. Tinggalkan jumlah yang berbeda dalam bentuk yang tepat. Jangan menemukan akar gabungan.",
      "contrast": {
        "wrong": "√2 + √3 = √5",
        "right": "√2 + √3 tetap seperti itu; √2 × √3 = √6 karena aturan produk berlaku"
      }
    },
    {
      "id": "m2",
      "belief": "Koefisien di luar surd bisa bergerak ke dalam.",
      "whyItFails": "2√5 berarti 2 × √5. Ini tidak berarti √(5 + 2). Untuk memindahkan 2 ke dalam, kuadratkan terlebih dahulu. 2√5 = √(4 × 5) = √20. Menjumlahkan memberikan √7, angka yang jauh lebih kecil. Untuk mengambil faktor kuadrat, ambil akar kuadratnya. √20 = √( 4 × 5) = 2√5. Koefisien berlipat ganda. Hanya kuadrat dan kuadrat tetap nilai.",
      "correction": "Kuadrat angka sebelum memindahkannya ke dalam akar. Ambil akar persegi untuk membawa faktor persegi keluar. Menambahkan, mengurangi atau membagi mengubah nilai.",
      "contrast": {
        "wrong": "2√5 = √7",
        "right": "2√5 = √20, karena 2 ke kuadrat adalah 4 dan 4 × 5 = 20"
      }
    },
    {
      "id": "m3",
      "belief": "Rasionalkan penyebut hanya membutuhkan surd, bahkan ketika bagian bawah memiliki dua istilah.",
      "whyItFails": "Anda dapat 3√2 + 2, dan surd masih ada. bagian bawah adalah jumlah, jadi satu faktor tidak dapat membersihkannya. Anda perlu konjugasi, 3 − √2. Kemudian istilah silang membatalkan, melalui perbedaan dua kuadrat.",
      "correction": "Gunakan surd sendiri untuk dasar satu istilah, seperti √3. Gunakan konjugat untuk dasar dua istilah, seperti 3 + √2.",
      "contrast": {
        "wrong": "1/(3 + √2) direasionalkan dengan perkalian dengan √2",
        "right": "1/(3 + √2) direasionalkan dengan perkalian dengan (3 − √2)/(3 − √2)"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sederhanakan √50.",
      "hint": "Cari faktor kuadrat terbesar 50 angka kuadrat adalah 1, 4, 9, 16, 25, 36 dan 49.",
      "answer": "5√2, karena 50 = 25 × 2 dan √25 = 5.",
      "feedback": {
        "correct": "Anda mengekstrak faktor kuadrat terbesar dan meninggalkan akar tak terkuras 2, jadi surd sepenuhnya disederhanakan.",
        "incorrect": "Faktor kuadrat terbesar 50 adalah 25, bukan 5. √50 = √25 × √2 = 5√2, dan 2 tidak memiliki faktor kuadrat yang tersisa."
      }
    },
    {
      "id": "p2",
      "prompt": "Sederhanakan √75 + √12.",
      "hint": "Sederhanakan setiap akar secara terpisah. Cari faktor persegi terbesar di 75 dan di 12, lalu lihat apakah surds yang tersisa cocok.",
      "answer": "7√3, karena √75 = 5√3 dan √12 = 2√3.",
      "feedback": {
        "correct": "Kedua akar mengandung √3 setelah penyederhanakan, jadi koefisien 5 dan 2 menambah 7.",
        "incorrect": "√75 = √(25 × 3) = 5√3 dan √12 = √(4 × 3) = 2√3. Jumlahnya adalah 7√3, bukan √87; tidak seperti aturan produk, penjumlahan tidak menggabungkan angka di bawah akar."
      }
    },
    {
      "id": "p3",
      "prompt": "Rasionalkan 8/√2.",
      "hint": "Perkalian pembilang dan penyebut dengan √2. penyebut menjadi 2, sehingga pecahan kemudian dapat disederhanakan.",
      "answer": "4√2",
      "feedback": {
        "correct": "Perkalian dengan √2/√2 menghasilkan 8√2/2, yang disederhanakan menjadi 4√2.",
        "incorrect": "Nomer menjadi 2, bukan 1, jadi penghitung 8√2 dibagi 2. Jawaban adalah 4√2, bukan 8√2 atau 4."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Sederhanakan √98.",
      "modelAnswer": "7√2",
      "marking": [
        "Menemukan faktor persegi terbesar 49 dan menulis √98 = √49 × √2.",
        "Mengganti √49 dengan 7 dan meninggalkan √2 dalam jawaban."
      ],
      "check": {
        "accepted": [
          "7√2",
          "7 sqrt 2",
          "7sqrt2"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang siswa menulis √2 + √8 = √10. Jelaskan mengapa itu salah. Beri jumlah yang disederhanakan yang benar. Jelaskan tes yang akan menangkap kesalahan.",
      "modelAnswer": "Siswa menambahkan angka di bawah akar. Tapi akar persegi dari satu jumlah tidak adalah jumlah akar persegi. Sederhanakan √8 terlebih dahulu: √8 = √(4 × 2) = 2√2. Kemudian √2 + 2√2 = 3√2. √10 yang diusulkan adalah sekitar 3.162. 3√2 adalah sekitar 4.243. Jadi nilai berbeda.",
      "marking": [
        "menyatakan bahwa akar tidak dapat ditambahkan dengan menambahkan radikand.",
        "Sederhanakan √8 ke 2√2 dan mengumpulkan seperti orang bodoh untuk mendapatkan 3√2.",
        "Menggunakan periksa desimal atau kuadrat untuk menunjukkan bahwa √10 dan 3√2 berbeda."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Rasionalkan penyebut 10/√5.",
      "modelAnswer": "2√5",
      "marking": [
        "Pkalikan pembilang dan penyebut dengan √5.",
        "Sederhanakan 10√5/5 ke 2√5."
      ],
      "check": {
        "accepted": [
          "2√5",
          "2 sqrt 5",
          "2sqrt5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Rasionalkan penyebut 5/(2 + √3). Tunjukkan konjugasi. Perluas penyebut. Periksa hasil dengan desimal.",
      "modelAnswer": "Kalikan bagian atas dan bawah dengan konjugasi, 2 − √3. Itu memberikan 5(2 − √3)/((2 + √3)(2 − √3)).",
      "marking": [
        "Pilih konjugasi 2 − √3, bukan hanya √3.",
        "Membesarkan penyebut sebagai perbedaan kuadrat untuk mendapatkan 1.",
        "Mengganda pembilang dengan konjugasi yang sama dan menyatakan 10 − 5√3.",
        "Memverifikasi hasil secara numerik atau dengan penggantian."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah segi empat memiliki sisi panjang √7 + 2 meter dan √7 − 2 meter. Hitung luasnya dengan tepat. Tunjukkan bahwa hasilnya adalah bilangan bulat. Jelaskan mengapa kedua sisi tidak dapat rasional.",
      "whyItTransfers": "Siswa harus mengalikan sepasang konjugasi, mengenali perbedaan dua persegi, dan menafsirkan hasil yang tepat dalam konteks geometri. Panjang sisi irasional secara individual tetapi produknya rasional, yang merupakan sifat konjugasi bukan kebetulan. Tugas juga meminta alasan, bukan hanya angka.",
      "answer": "Area = (√7 + 2) ((√7 − 2) = 7 − 4 = 3 meter persegi. Istilah silang +2√7 dan −2√7 batal karena perlengkapan konjugasi, meninggalkan perbedaan kuadrat.",
      "marking": [
        "Mengulangi dua binomial dan membatalkan istilah silang dengan benar.",
        "Dapatkan luas yang tepat 3 meter persegi.",
        "Menjelaskan bahwa setiap sisi mengandung √7 dan oleh karena itu irasional, sementara produk mereka rasional karena perisai adalah konjugat.",
        "Mengatakan hasil dengan satuan persegi."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Sederhanakan √45.",
      "answer": "3√5, karena 45 = 9 × 5 dan √9 = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Sederhanakan √12 + √27.",
      "answer": "√12 = 2√3 dan √27 = 3√3, jadi jumlahnya adalah 5√3. Akar menjadi seperti kurda setelah penyederhanakan.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Rasionalkan 3/(2 − √3).",
      "answer": "Perkalian dengan (2 + √3) /(2 + √3). Penamaan menjadi 4 − 3 = 1, jadi hasilnya adalah 3(2 + √3) = 6 + 3√3.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Sebuah surd adalah akar yang tepat. Sebuah desimal hanya perkiraan, bahkan dengan banyak tempat.",
    "Sederhanakan akar dengan mengambil faktor persegi terbesar. √72 = 6√2 dan √50 = 5√2.",
    "Tambahkan saja seperti surds, mempermudah dulu, dan jangan pernah menambahkan angka di bawah akar.",
    "Perkalikan dengan aturan produk. Koefisien tetap di depan dan akar tetap di dalam.",
    "Rasionalkan dasar satu istilah dengan surd. Rasionalkan dasar dua istilah dengan konjugasinya. Keduanya adalah perkalian dengan 1."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap surd dibaca sebagai akar kuadrat dari sebuah angka, dan setiap koefisien diucapkan sebagai perkalian, jadi dua akar lima tidak salah untuk akar dua puluh lima."
    },
    {
      "need": "dyslexia",
      "alternative": "Sederhananya diuraikan sebagai tiga garis pendek faktor, membagi akar, mengevaluasi akar persegi daripada sebagai satu rantai simbol yang padat."
    },
    {
      "need": "low-vision",
      "alternative": "Tanda radikal dan radikand diatur dalam teks yang diperbesar yang sama dengan prosa, dan notasi tersedia sebagai rumus yang diucapkan bukan hanya sebagai glyph kecil."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban diketik; tidak perlu menarik faktor dari akar atau penyederhanakan interaktif."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua uraian pengajaran, contoh, latihan, penilaian, dan tugas transfer persegi panjang konjugat adalah karya asli OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten matematika GCSE yang diterbitkan untuk bentuk akar.",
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
