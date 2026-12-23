import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Persentase
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "percentages",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, angka: persentase, persentase perubahan dan persentase terbalik",
    "level": "Tahap Kunci 2 hingga Tahap Kunci 4",
    "note": "Ungkapan obyektif terhadap konten subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Pergantikan pecahan, desimal dan persentase satu sama lain. Katakan mengapa persentase adalah bagian dari seratus.",
      "evidence": "Pelajar menjelaskan bahwa 85% dan 0,85 dan 85/100 adalah nilai yang sama ditulis tiga cara, dan mengatakan bahwa penyebut ditetapkan pada 100 sehingga dua jumlah dapat dibandingkan."
    },
    {
      "statement": "Cari persentase dari jumlah. Gunakan 10 persen bagian atau satu perkalian.",
      "evidence": "Pelajar bekerja 15% dari 40 sebagai 6, baik dengan menambahkan 10% dan 5% dari 40 atau dengan melipat 40 dengan 0,15, dan dapat memeriksa jawaban terhadap sekitar sepuluh persen."
    },
    {
      "statement": "Gunakan perkalian untuk menerapkan perubahan persentase, dan untuk membalikkan satu. Katakan mengapa peningkatan dan penurunan yang sama tidak membatalkan.",
      "evidence": "Pelajar menemukan harga asli dari £ 48 setelah 20% diskon sebagai £ 60 dengan membagi dengan 0,8, dan mengatakan bahwa kenaikan 20% kemudian penurunan 20% dikalikan dengan 1,2 dan 0,8 untuk memberikan 0,96 dari awal."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions",
      "decimals"
    ],
    "check": [
      {
        "id": "pc1",
        "question": "Apa yang dikatakan 4 dalam 3⁄4?",
        "answer": "Bahwa keseluruhan dipotong menjadi empat bagian yang sama dan setiap bagian adalah seperempat.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "pc2",
        "question": "Tuliskan 0.25 sebagai pecahan dalam bentuk termudah.",
        "answer": "Satu perempat, karena 25 per cent menyederhanakan menjadi seperempat.",
        "targets": [
          "decimals"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Dua toko keduanya mengatakan 15% diskon. Satu mengambilnya dari item £ 40. yang lain mengambilnya dari item $ 400. Persentase yang sama. Penghematan tidak. Persentase bukan jumlah. Ini adalah bagian dari keseluruhan, dihitung dalam ratusan.",
    "why": "Itu yang membuat persentase berguna. Setengah dari kelas kecil dan setengah dari kelas besar adalah angka yang berbeda. Mereka adalah bagian yang sama. Untuk membandingkan saham, Anda membutuhkan satu unit umum. Peratusan adalah satu unit itu: seperatus dari keseluruhan. Baca sebagai saham, bukan sebagai angka sendiri. Kemudian tiga tugas menjadi satu keterampilan. Mengubah bentuk, menemukan persentase dan menerapkan perubahan semua menggunakan perkalian."
  },
  "explanation": [
    {
      "heading": "A persen adalah saham yang dihitung dalam peratus",
      "paragraphs": [
        "Kata persen berarti dari seratus. Persentase menuliskan saham dengan penyebut tetap seratus. Jadi 15% nama lima belas peratus dari keseluruhan. Ini cocok dengan pecahan 15/100 dan desimal 0.15. Tiga cara menulis nilai masih satu nilai. Karena angka bawah tidak pernah bergerak, dua persen membandingkan dengan adil. Diskon dan skor tes keduanya menghitung peratus dari keseluruhan mereka sendiri. Seratus adalah satuan umum yang membuat perbandingan itu adil. Dua pecahan dengan dasar yang berbeda sulit untuk dibandingkan. Menulis kedua di atas 100 menempatkan mereka pada satu dasar.",
        "Sebuah saham juga bisa lebih besar dari satu keseluruhan. Harga dapat naik 120%, yang adalah 1,2 kali harga lama. Sebuah saham kelas tidak dapat melewati 100%, meskipun. Persentase di bawah 1 kecil, bukan nol. Setengah persen dari 400 adalah 2, karena 0.005 × 400 = 2. pecahan berubah menjadi persentase dengan cara yang sama. Skalakan pecahan sehingga penyebutnya menjadi 100, atau kalikan dengan 100. Tiga perempat adalah 75 per ratus, jadi itu adalah 75%. Skor tes 80% berarti 80 nilai dari setiap 100 yang mungkin. Ingatlah bahwa persentase selalu bertindak pada keseluruhan sendiri."
      ]
    },
    {
      "heading": "A persentase dari jumlah adalah perkalian",
      "paragraphs": [
        "Untuk menemukan persentase dari jumlah, ubah persentase menjadi desimal dan perkalian. Lima belas persen dari empat puluh adalah 40 × 0,15, yang memberikan 6. Pembagian persentase bekerja juga, dan tidak membutuhkan kalkulator. Sepuluh persen dari empat puluh 4. Bagian 5% adalah setengah dari 4, jadi 2. Tambahkan 4 dan 2 untuk mendapatkan 6. Pembagian bekerja karena 15% adalah 10% ditambah 5%. Pembagian itu berasumsi bahwa bagian-bagian menambah kembali ke persentase penuh. Multiplikator 0,15 adalah lima belas per ratus, jadi itu melakukan pekerjaan yang sama.",
        "Bagian sepuluh persen memberikan cek ukuran cepat. sepuluh persen adalah sepersepuluh dari jumlah. Jadi 15% dari 40 harus duduk sedikit di atas 4. enam kali lulus cek itu, dan 60 gagal. Cek juga menunjukkan mengapa dua persentase dapat menyesatkan. Lima belas persen dari jumlah besar dapat mengalahkan 40% dari jumlah kecil. Bulat angka pertama, kemudian memeriksa jawaban yang tepat terlihat masuk akal. Perkalian menyelesaikan perbandingan. Bandingkan perkalian bukan dua persentase, dan hasil yang lebih besar jelas."
      ]
    },
    {
      "heading": "Perubahan A adalah perkalian, jadi membalikkannya dengan membagi",
      "paragraphs": [
        "Sebuah kenaikan dua puluh persen dikalikan dengan 1.2. Penurunan dua puluh persen dikali dengan 0.8. Dua perubahan berturut-turut berarti dua perkalian, dan Anda perkalian mereka. Sebuah kenaikan kemudian penurunan yang sama memberikan 1.2 × 0.8 = 0.96. Jumlah akhir adalah sembilan puluh enam per ratus dari awal, bukan awal itu sendiri. Coba empat puluh pound. Ini naik menjadi £ 48, kemudian jatuh menjadi £ 38.40. Perkalian dua perkalian berasumsi setiap persen bertindak pada jumlah baru. Per persen kedua bertindak pada harga yang naik. Jadi kedua perubahan tidak membatalkan.",
        "Pertanyaan persentase terbalik menjalankan perubahan ke belakang. Itu berasumsi diskon telah diproses dari harga sebelum diterapkan. Sebuah mantel biaya £ 48 setelah dua puluh persen diskon. £ 48 adalah delapan puluh persen dari harga sebelum penjualan. Jadi membagi £ 48 dengan 0,8, yang memberi £ 60. Menambahkan dua puluh persen ke £ 48 adalah kesalahan umum. Ini memberi £ 57,60, dan dua puluh persen diskon yang £ 46.08. Simpan perkalian dan membagi dengan itu untuk kembali. Kemudian perkalian dengan 1,2 untuk menambahkan dua puluh persen kembali pada."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.area-model",
      "body": "Model persen menunjukkan 15% dari 40. Seratus sel mewakili keseluruhan, setiap sel bernilai 1%, dan 15 sel bernilai 6.",
      "notation": "15% of 40 = 6",
      "caption": "15 dari 100 sel berarti 15%. Karena 15% dari 40 adalah 6, setiap sel mewakili 40 ÷ 100 = 0.4, lalu 15 × 0.4 = 6.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0,
          "max": 40,
          "ticks": [
            {
              "value": 0,
              "label": "0"
            },
            {
              "value": 10,
              "label": "10"
            },
            {
              "value": 20,
              "label": "20"
            },
            {
              "value": 30,
              "label": "30"
            },
            {
              "value": 40,
              "label": "40"
            }
          ],
          "marks": [
            {
              "value": 6,
              "label": "6 = 15% dari 40"
            }
          ]
        },
        "caption": "6 adalah 15 per cent dari jalan dari 0 ke 40. jadi 6 adalah 15% dari 40. Tick memotong keseluruhan menjadi empat bagian dari 10. 6 terletak di antara 0 dan 10, sedikit di tengah jalan. grid persegi 100 berwarna sama."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Perhitungan menunjukkan 15% dari 40 dipecah menjadi 10% dan 5%. Sepuluh persen dari 40 adalah 4, lima persen adalah 2, dan jumlahnya 6.",
      "notation": "15% of 40 = 10% + 5% = 4 + 2 = 6",
      "caption": "10% adalah sepersepuluh dari 40, yaitu 4. 5% adalah setengah dari 10%, yaitu 2, sehingga 15% adalah 6."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Persamaan menunjukkan kenaikan 20% lalu penurunan 20% dari 40. Mengalikan dengan 1.2 lalu 0.8 memberi 38.40, bukan 40, karena penurunan dihitung dari harga yang sudah naik.",
      "notation": "40 × 1.2 × 0.8 = 38.40",
      "caption": "Faktor 1.2 menambah 20%, sedangkan faktor 0.8 mengurangi 20% dari nilai baru itu. Urutan ini membuat hasil akhirnya lebih kecil dari 40."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cobalah 15% dari 40.",
      "steps": [
        {
          "move": "Baca persentase sebagai saham. 15% adalah lima belas per cent, atau 0.15.",
          "why": "Per persentase adalah pecahan. Penamaannya tetap pada 100. Pembagi dengan 100 untuk menuliskan desimal."
        },
        {
          "move": "Perkalikan jumlah dengan saham itu. 40 × 0.15 = 6.",
          "why": "Peratusan dari jumlah adalah bagian dari jumlah itu. Operasi adalah perkalian, bukan aturan terpisah."
        },
        {
          "move": "Periksa dengan rute dibagi. 10% dari 40 adalah 4.5% adalah 2. Jadi 4 + 2 = 6.",
          "why": "Dua rute setuju. Jawaban juga dekat dengan sepuluh persen sepuluh persen."
        }
      ],
      "answer": "6"
    },
    {
      "id": "w2",
      "prompt": "Sebuah jaket harganya £ 48 setelah diskon 20%.",
      "steps": [
        {
          "move": "Sebutkan berapa £ 48 itu. Setelah 20% diskon, itu 80% dari harga asli.",
          "why": "Diskon 20% tinggal 80% jadi harga label adalah bagian dari asli, bukan asli."
        },
        {
          "move": "Tuliskan link sebagai perkalian. × 0.8 = 48 asli.",
          "why": "Peratusan penurunan adalah satu perkalian. Itu membuat link reversibel dengan pembagian."
        },
        {
          "move": "Pembagi untuk membalikkannya. 48 ÷ 0,8 = 60. Periksa apakah 60 × 0,8 = 48.",
          "why": "Pembagian dengan perkalian mengembalikan jumlah diskon dimulai dari. cek mengkonfirmasi harga £ 60."
        }
      ],
      "answer": "£60"
    },
    {
      "id": "w3",
      "prompt": "Tuliskan 85% sebagai desimal. Tuliskan sebagai pecahan dalam bentuk paling sederhana. Jelaskan mengapa ketiga nama menggambarkan jumlah yang sama.",
      "steps": [
        {
          "move": "Tuliskan persentase di atas seratus. 85% = 85/100.",
          "why": "Persen berarti per 100. Penamaan adalah 100 sebelum penyederhanakan."
        },
        {
          "move": "Pembagi dengan 100 untuk menuliskan desimal. 85/100 = 0.85.",
          "why": "Pembagian dengan 100 bergerak setiap digit dua kolom kanan. 85 menjadi 8 persepuluh dan 5 persepuluh."
        },
        {
          "move": "Sederhanakan dengan membagi atas dan bawah dengan 5. 85/100 = 17/20.",
          "why": "Nilai tetap sama. Jumlah dan ukuran bagian dibagi 5. 17/20 adalah bagian yang sama dengan potongan yang lebih besar."
        }
      ],
      "answer": "85% = 0.85 = 17/20"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Untuk menemukan harga sebelum diskon 20%, tambahkan 20% dari harga diskon. Lalu £48 menjadi £57.60.",
      "whyItFails": "20% dari harga diskon berasal dari jumlah yang lebih kecil. Menambahkannya tidak dapat mengembalikan asli. Diskon keluar dari asli. £ 48 adalah delapan puluh persen dari yang asli. Menambahkan seperlima dari £ 48 memberikan harga yang akan diskon menjadi £ 46.08, bukan £ 48. Persentase diterapkan pada keseluruhan yang salah.",
      "correction": "Setelah itu, pilihlah operasi. Pergi ke depan dikalikan dengan perkalian. Kembali dibagi dengan perkalian yang sama. £48 ÷ 0,8 = £60.",
      "contrast": {
        "wrong": "48 + 20% dari 48 = £57.60",
        "right": "48 ÷ 0.8 = £60, karena £48 adalah 80% dari asli"
      }
    },
    {
      "id": "m2",
      "belief": "Peningkatan 20% diikuti penurunan 20% mengembalikan harga ke tempat yang dimulai.",
      "whyItFails": "Kedua persentase berasal dari jumlah yang berbeda. kenaikan adalah dua puluh persen dari yang asli. penurunan adalah dua puluh persen harga yang naik. harga itu lebih besar, jadi penurunan menghilangkan lebih dari kenaikan ditambahkan. sebagai perkalian, 1,2 × 0,8 = 0,96.",
      "correction": "Perkalikan perkalian. Jangan tambahkan atau mengurangi persentase. Hanya pasangan yang hasilnya 1 mengembalikan awal. 1.2 × 0,8 adalah 0,96.",
      "contrast": {
        "wrong": "40 → +20% → 48 → −20% → 40",
        "right": "40 × 1.2 × 0.8 = 38.40, karena jatuhnya diambil dari £48"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Cobalah 30% dari 80.",
      "hint": "30% adalah tiga lot sepuluh persen, dan sepuluh persen adalah sepersepuluh.",
      "answer": "24, karena sepersepuluh dari 80 adalah 8 dan tiga dari mereka membuat 24",
      "feedback": {
        "correct": "Persentase dibangun dari persepuluh, yang tidak membutuhkan kalkulator dan mudah untuk memeriksa.",
        "incorrect": "10% dari 80 adalah 8, dan 30% adalah 3 dari mereka, jadi jawabannya adalah 24."
      }
    },
    {
      "id": "p2",
      "prompt": "Meningkatkan 250 dengan 12%.",
      "hint": "Perkalian mempertahankan keseluruhan dan menambahkan bagian, jadi perkalian lebih dari satu.",
      "answer": "280, karena 250 × 1.12 = 280",
      "feedback": {
        "correct": "Peningkatan ditulis sebagai perkalian di atas satu, jadi jumlah asli disimpan.",
        "incorrect": "Dua belas persen dari 250 adalah 30, dan menambahkannya ke 250 memberi 280; perkalian 1.12 melakukan kedua langkah sekaligus."
      }
    },
    {
      "id": "p3",
      "prompt": "Setelah diskon 25% jaket harganya £ 36.",
      "hint": "Tentukan apa bagian dari £ 36 asli mewakili sebelum membagi.",
      "answer": "£48, karena £36 adalah 75% dari asli dan 36 ÷ 0.75 = 48",
      "feedback": {
        "correct": "Harga diskon diperlakukan sebagai bagian dari yang asli, jadi pembagian membalikkan perubahan.",
        "incorrect": "Seperempat off meninggalkan tiga perempat, jadi £ 36 adalah 75 persen dari asli dan 36 dibagi 0,75 adalah 48."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Cobalah 18% dari 50.",
      "modelAnswer": "9",
      "marking": [
        "Perkalian dengan 0,18 atau membangun jumlah dari 10% dan 8% daripada menambahkan persentase ke jumlah.",
        "Hasilnya adalah 9."
      ],
      "check": {
        "accepted": [
          "9"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang murid mengatakan bahwa barang £40 yang ditingkatkan sebesar 20% dan kemudian dikurangi sebesar 20% kembali menjadi £40. Jelaskan apa yang sebenarnya terjadi, dan mengapa dua persentase tidak membatalkannya.",
      "modelAnswer": "Peningkatan membawa harga menjadi £48, karena 40 × 1.2 = 48. Penurunan adalah dua puluh persen £48, bukan £40, jadi itu menghilangkan £9.60 dan meninggalkan £38.40. Ditulis sebagai perkalian dua perubahan adalah 1.2 dan 0.8, yang produknya adalah 0,96: sembilan puluh enam persen dari harga awal, bukan seratus. Persentase adalah sama tetapi mereka diambil dari keseluruhan yang berbeda, itulah sebabnya hanya produk mereka yang dapat memberi tahu Anda hasil.",
      "marking": [
        "Berhasil £38.40 dengan £48 intermediate.",
        "menyatakan bahwa penurunan diambil dari harga yang naik.",
        "Menggunakan perkalian 1.2 dan 0.8 dan produk mereka 0.96."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Tuliskan 85% sebagai desimal dan sebagai pecahan dalam bentuk yang paling sederhana. Jelaskan mengapa tiga bentuknya adalah nilai yang sama.",
      "modelAnswer": "85% = 85/100 = 0,85 = 17/20. Bentuk persentase menghitung peratus, desimal mencatat peratus yang sama dalam nilai tempat, dan 17/20 adalah bagian yang sama dengan kedua jumlah dan ukuran bagian dibagi dengan lima.",
      "marking": [
        "Berikan 0.85.",
        "Sederhanakan 85/100 ke 17/20 dengan membagi kedua bagian dengan 5.",
        "Menjelaskan bahwa bentuk berbeda dalam notasi, bukan dalam nilai."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Setelah diskon 15%, sepeda harganya 68 poundsterling.",
      "modelAnswer": "£80",
      "marking": [
        "Mengakui £68 sebagai 85% dari aslinya, bukan 100% dikurangi £68.",
        "Pembagian dengan 0.85: 68 ÷ 0.85 = 80.",
        "Memeriksa bahwa 80 × 0.85 = 68."
      ],
      "check": {
        "accepted": [
          "80",
          "£80",
          "80 pounds"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Toko A menawarkan diskon 15% dan kemudian diskon 10% lebih dari harga yang dikurangi. Toko B menawarkan diskon 25% tunggal. Seorang siswa mengatakan kedua toko adalah sama karena 15 + 10 = 25.",
      "whyItTransfers": "Pelajar harus menyadari bahwa diskon berturut-turut dikalikan daripada ditambahkan, dan kemudian membandingkan dua perkalian total pada harga yang tidak pernah disebutkan. Tidak ada dalam aritmatika menunjukkan apakah pembacaan itu dilakukan, yang persis yang membuatnya menjadi tugas transfer.",
      "answer": "Toko B lebih murah. Toko A dikalikan 0,85 dan kemudian 0,9, memberikan 0,765, yang merupakan diskon 23,5%; Toko B dikalikan 0,75, diskon 25%. Diskon kedua di Toko A diambil dari harga yang sudah dikurangi, sehingga sepuluh persen menghapus kurang dari sepuluh persen dari asli, dan kedua diskon tidak dapat ditambahkan.",
      "marking": [
        "Mengganda diskon berturut-turut, 0.85 × 0.9 = 0.765.",
        "Membandingkan 0.765 dengan 0.75 dan menamakan Toko B sebagai lebih murah.",
        "Menjelaskan bahwa diskon kedua berlaku untuk jumlah yang lebih kecil, sehingga persentase perubahan tidak menambah."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tulis 45% sebagai desimal dan sebagai pecahan dalam bentuknya yang paling sederhana.",
      "answer": "0,45 dan sembilan puluh, karena 45 per cent simplifies dengan lima.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Cobalah 12.5% dari 80.",
      "answer": "10, karena 12.5% adalah satu per delapan dan delapan dari 80 adalah 10.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Peningkatan 80 dengan 15%, dan jelaskan perkalian yang Anda gunakan.",
      "answer": "92. peningkatan 15% meninggalkan 115% dari asli, jadi perkalian adalah 1,15; 80 kali 1,15 adalah 92. Menambahkan 15% dari 80, yang merupakan 12, memberikan hasil yang sama.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Persenta adalah bagian. Ukuran bagian itu tetap pada seperatus dari keseluruhan. Penamaan selalu 100.",
    "Persentase dari jumlah adalah perkalian dengan bagian itu. Bagian sepuluh persen memberikan cek tanpa kalkulator.",
    "Perubahan persentase adalah perkalian. 1,2 untuk peningkatan 20 persen. 0,8 untuk penurunan 20 persen.",
    "Untuk membalikkan perubahan, membagi dengan perkalian. Perubahan berturut-turut dikalikan. Mereka tidak menambahkan."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap persentase dibaca sebagai bagian dari keseluruhan yang diberi nama, jadi jumlah dan keseluruhan terdengar bersama-sama daripada sebagai angka kosong dengan tanda setelahnya."
    },
    {
      "need": "dyslexia",
      "alternative": "Multiplikator untuk setiap perubahan ditulis pada garisnya sendiri sebelum perhitungan, jadi persentase dan perkalian tidak pernah dipenuhi dalam satu ekspresi."
    },
    {
      "need": "motor",
      "alternative": "Jawaban dimasukkan sebagai nilai tunggal dengan unit yang sudah disediakan, sehingga tidak perlu ketik simbol mata uang atau tanda persentase."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, latihan, dan penilaian dalam pelajaran ini adalah karya asli OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten matematika GCSE yang diterbitkan untuk bilangan.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tim kurikulum OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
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
