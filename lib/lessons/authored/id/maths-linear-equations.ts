import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Persamaan linear
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "linear-equations",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, aljabar: menyelesaikan persamaan linier",
    "level": "Tahap Kunci 3 menuju GCSE",
    "note": "Ruang lingkup yang dikutip terhadap konten mata pelajaran matematika GCSE yang diterbitkan. Tidak ada spesifikasi atau teks buku teks yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Solusi persamaan yang membutuhkan dua langkah, membatalkan langkah-langkah dalam urutan terbalik, katakan mengapa setiap langkah berjalan di kedua sisi tanda setara.",
      "evidence": "Untuk 4x − 7 = 17, siswa menambahkan 7 ke kedua sisi dan kemudian membagi kedua sisi dengan 4, mendapatkan x = 6 dan memeriksa dengan penggantian."
    },
    {
      "statement": "Solusi persamaan dengan x di kedua sisi.",
      "evidence": "Untuk 5x + 3 = 2x + 18, siswa mengurangi 2x dan kemudian 3, mendapatkan 3x = 15, dan menjelaskan mengapa persamaan masih seimbang."
    },
    {
      "statement": "Membangun persamaan dari cerita, menyelesaikannya, katakan apa artinya jawabannya dalam cerita.",
      "evidence": "Untuk kontrak telepon dengan biaya tetap dan tingkat per menit, siswa membentuk persamaan, memecahkannya, dan menyatakan jumlah menit dengan satuan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "algebra-expressions"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Sederhanakan 3x + 2x − 4.",
        "answer": "5x − 4. Istilah serupa 3x dan 2x menggabungkan menjadi 5x. Konstan −4 tidak dapat bergabung dengan istilah x, jadi tetap. Konstan adalah angka tanpa huruf.",
        "targets": [
          "algebra-expressions"
        ]
      },
      {
        "id": "d2",
        "question": "Perluas 3 ((x + 2).",
        "answer": "3x + 6. 3 kali lipat kedua istilah di dalam kurung.",
        "targets": [
          "algebra-expressions"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Maya membeli tiga buku catatan dan pena untuk £5. Dia membayar £20 total. Berapa banyak satu buku catatan? Coba harga jika Anda mau. Aljabar adalah rute yang lebih cepat. Biarkan buku catatan biaya x. Hurup x adalah yang tidak diketahui. Ini adalah nilai yang belum Anda temukan. Kemudian 3x + 5 = 20. Unduh dua langkah yang membangun sisi kiri. Kurangi 5. Pembagi dengan 3. Sebuah buku catatan biaya £5. Dua gerakan yang sama memecahkan setiap persamaan bentuk ini.",
    "why": "Persamaan adalah klaim. Katanya dua sisi memiliki nilai yang sama. Tanda setara adalah keseimbangan. Mengubah satu sisi saja, dan klaim bukan yang Anda mulai dengan. Untuk memecahkannya adalah untuk mendapatkan yang tidak diketahui sendiri. Lakukan operasi yang sama untuk kedua sisi pada setiap langkah. Undo langkah dalam urutan terbalik. Ekspresi dibangun dalam urutan. x dikalikan dengan 3, dan kemudian 5 ditambahkan. Jadi penjumlahan keluar pertama. Pelajaran ini juga mencakup yang tidak diketahui pada kedua sisi, kurung, dan pemeriksaan penggantian."
  },
  "explanation": [
    {
      "heading": "Persamaan adalah keseimbangan, dan setiap gerakan harus menyimpannya",
      "paragraphs": [
        "3x + 5 adalah ekspresi. Ekspresi tidak memiliki tanda setara. Itu dibangun dari x dalam dua gerakan. Pertama kali kali kalikan x dengan 3. Kemudian tambahkan 5. Persamaan 3x + 5 = 20 mengatakan hasilnya 20. Untuk menemukan x, kembalilah dengan cara yang Anda datang. Operasi yang membatalkan yang lain adalah kebalikannya. Hapus 5 yang ditambahkan. Kemudian membatalkan perkalian dengan 3. Setiap gerakan bekerja di seluruh sisi. Ini bukan simbol melompat di atas tanda setara. Kurangi 5 dari kiri saja, dan sisi itu mengubah nilai. Persamaan rusak.",
        "Persamaan mengatakan dua ekspresi sama. Jadi operasi yang sama dilakukan di kedua sisi. Tambahkan 7 ke kedua sisi 4x − 7 = 17. Anda mendapatkan 4x = 24. sisi masih sama, karena keduanya tumbuh dengan jumlah yang sama. Anda membagi kedua sisi dengan 4. Anda mendapatkan x = 6. Ini bukan seperangkat aturan. Ini adalah bagaimana keseimbangan berperilaku. Ini berlaku untuk menambahkan dan mengurangi. Ini berlaku untuk perkalian dan membagi juga. Jumlah yang Anda bagi tidak harus nol."
      ]
    },
    {
      "heading": "Menghapus operasi dalam urutan terbalik",
      "paragraphs": [
        "Dalam 2x + 9 = 21, x dikalikan dengan 2. Kemudian 9 ditambahkan. Penjumlahan datang terakhir, jadi itu keluar pertama. Anda dapat mengurangi 9 dari kedua sisi. Anda mendapatkan 2x = 12. Pembagian dengan 2. Anda mendapatkan x = 6. Pembagian dengan 2 pertama, dan Anda mendapatkan x + 4.5 = 10.5. Itu masih benar. Tapi x tidak sendirian. Anda kemudian mengurangi 4,5, dan angka-angka lebih sulit.",
        "Pertimbangan yang sama menangani koefisien negatif dan negatif. Koefisien adalah angka di depan x. Dalam 5 − 2x = 11, istilah x dikurangkan. Tambahkan 2x ke kedua sisi. Itu sering merupakan langkah pertama yang bersih. Anda mendapatkan 5 = 11 + 2x. dikurangi 11. Pembagi dengan 2. Anda mendapatkan x = −3. Lebih dari satu rute dapat bekerja. Setiap rute harus menjaga keseimbangan. Setiap rute harus berakhir dengan yang tidak diketahui saja. Rute yang meninggalkan x dalam jawaban tidak selesai."
      ]
    },
    {
      "heading": "Tak diketahui di kedua sisi: mengumpulkan istilah x pertama",
      "paragraphs": [
        "Ketika x muncul di kedua sisi, kumpulkan istilah x di satu sisi. Mengumpulkan angka di sisi lain. Ambil 5x + 3 = 2x + 18. Kurangi 2x dari kedua sisi. Anda mendapatkan 3x + 3 = 18. Kurangi 3. Anda mendapatkan 3x = 15. Anda membagi dengan 3. Anda mendapatkan x = 5. Mengapa kurangi 2x dan bukan 5x? Kedua diizinkan. Kurangi istilah x yang lebih kecil meninggalkan istilah x positif. Itu biasanya lebih mudah.",
        "Sebuah kurung mengelompokkan istilah sebagai satu kuantitas. Ini menambahkan langkah, bukan aturan baru. Ambil 3(x + 2) = 15. Anda dapat melipat terlebih dahulu. Itu memberi 3x + 6 = 15, dan kemudian Anda memecahkan. Atau membagi kedua sisi dengan 3 terlebih dahulu. Itu memberikan x + 2 = 5. Kedua rute adalah benar. Kalikan keluar ketika kurung berantakan, atau ketika kedua sisi memiliki kurung. Pembagian pertama ketika faktor membagi sisi lain persis. Pilih dengan melihat angka. Jangan menjalankan satu rutin setiap kali."
      ]
    },
    {
      "heading": "Penggantian kembali: pemeriksaan adalah bagian dari larutan",
      "paragraphs": [
        "Solusi adalah nilai yang membuat persamaan asli benar. Anda menemukan x = 5 untuk 3x + 5 = 20. Masukkan 5 ke sisi kiri dari asli. Menempatkan angka di tempat huruf disebut penggantian. 3 × 5 + 5 = 15 + 5 = 20. Itu cocok dengan sisi kanan. Pemeriksaan membutuhkan detik. Ini menangkap slip tanda, slip aritmatika, dan kesalahan dalam mengumpulkan istilah. Hal ini paling penting ketika persamaan berasal dari cerita. Aljabar dapat benar sementara persamaan menggambarkan hal yang salah.",
        "Cek juga menunjukkan mengapa 'mindahkan ke seberang dan mengubah tanda' tidak cukup. Saran itu bekerja untuk istilah yang ditambahkan atau dikurangi. Mengurangi istilah dari kedua sisi memang terlihat seperti bergerak ke seberang. Tapi tidak menggambarkan perkalian atau pembagian. Tidak memberikan alasan untuk bergerak. Sebutkan operasi. Katakan mengapa itu terjadi di kedua sisi. Kemudian Anda dapat memecahkan persamaan jalan pintas tidak pernah dibangun untuk."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "x adalah bilangan yang belum diketahui, tanpa satuan. Langkah persamaan menunjukkan 3x + 5 = 20 menjadi 3x = 15 lalu x = 5 karena kedua sisi dikurangi 5 dan dibagi 3.",
      "notation": "3x + 5 = 20 → 3x = 15 → x = 5",
      "caption": "Setiap panah adalah operasi yang sama di kedua sisi. Kurangi 5, lalu bagi 3, sehingga keseimbangan tetap dan x = 5.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "x = 4",
              "units": 4
            },
            {
              "label": "x = 4",
              "units": 4
            },
            {
              "label": "3",
              "units": 3
            }
          ],
          "totalLabel": "11"
        },
        "caption": "Dalam 2x + 3 = 11, dua bagian x ditambah 3 menjadi 11; kurangi 3, sisa 2x = 8, jadi x = 4."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x adalah bilangan yang belum diketahui, tanpa satuan. Persamaan menunjukkan 5x + 3 = 2x + 18 diselesaikan dengan mengurangi 2x dari kedua sisi, lalu mengurangi 3 dan membagi 3, sehingga x = 5.",
      "notation": "5x + 3 = 2x + 18 → 3x + 3 = 18 → 3x = 15 → x = 5",
      "caption": "Kurangi 2x dari kedua sisi agar suku x hanya ada di kiri. Setelah itu kurangi 3 dan bagi 3 untuk mendapatkan x = 5."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x adalah bilangan yang belum diketahui, tanpa satuan. Persamaan menunjukkan 3(x + 2) = 15 dapat diselesaikan dengan membagi 3 dulu atau mengalikan kurung; kedua cara memberi x = 3.",
      "notation": "3(x + 2) = 15 → 3x + 6 = 15 → x = 3 · or x + 2 = 5 → x = 3",
      "caption": "Membagi 3 lebih dulu memberi x + 2 = 5, jadi x = 3. Mengalikan kurung memberi 3x + 6 = 15, yang juga menghasilkan x = 3."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Solusi 4x − 7 = 17.",
      "steps": [
        {
          "move": "Tambahkan 7 ke kedua sisi: 4x = 24.",
          "why": "Ekspresi ini dibangun dengan perkalian dengan 4, kemudian pengurangan 7. Menambahkan 7 membatalkan pengurangan. Melakukan hal itu ke kedua sisi menjaga keseimbangan."
        },
        {
          "move": "Pembagi kedua sisi dengan 4: x = 6.",
          "why": "Pembagian dengan 4 membatalkan perkalian dengan 4. Yang tidak diketahui sekarang sendirian, jadi nilainya adalah 6."
        },
        {
          "move": "Periksa dengan penggantian: 4 × 6 − 7 = 24 − 7 = 17.",
          "why": "Itu adalah sisi kanan dari asli. Jadi nilai memenuhi persamaan. cek yang membangun kembali sisi lain membuktikan jawabannya. Itu tidak hanya mengulangi pekerjaan."
        }
      ],
      "answer": "x = 6"
    },
    {
      "id": "w2",
      "prompt": "Solusi 5x + 3 = 2x + 18.",
      "steps": [
        {
          "move": "Pindahkan 2x dari kedua sisi: 3x + 3 = 18.",
          "why": "Mengumpulkan istilah x di satu sisi memberikan bentuk dua langkah yang sudah dapat Anda selesaikan."
        },
        {
          "move": "Mengurangi 3 dari kedua sisi: 3x = 15.",
          "why": "3 sekarang adalah satu-satunya langkah yang tersisa pada istilah x. Mengurangi itu meninggalkan 3x saja."
        },
        {
          "move": "Pembagi kedua sisi dengan 3: x = 5.",
          "why": "Koefisien adalah angka di depan x. Pembagi dengan itu meninggalkan x saja. Solusi adalah 5."
        },
        {
          "move": "Periksa: 5 × 5 + 3 = 28 dan 2 × 5 + 18 = 28.",
          "why": "Jadi x = 5 memuaskan persamaan, dan hasil kerja setuju."
        }
      ],
      "answer": "x = 5"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Anda dapat mengurangi angka dari satu sisi, kemudian lakukan hal yang sama nanti.",
      "whyItFails": "Tanda setara mengatakan kedua sisi memiliki nilai yang sama pada setiap langkah. Mengubah satu sisi saja, dan itu salah. Persamaan yang Anda selesaikan kemudian adalah persamaan yang berbeda. Jawaban mungkin tampak rapi. Ini tidak memuaskan yang asli.",
      "correction": "Lakukan setiap operasi pada seluruh kedua sisi. Tuliskan pada kedua sisi dalam pekerjaan Anda. Pemeriksaan penggantian mengungkapkan gerakan satu sisi sekaligus.",
      "contrast": {
        "wrong": "3x + 5 = 20, sehingga 3x = 20 dan x = 20/3",
        "right": "3x + 5 = 20, sehingga 3x = 15 dan x = 5"
      }
    },
    {
      "id": "m2",
      "belief": "Ketika suatu istilah bergerak di atas tanda setara, itu selalu mengubah tanda.",
      "whyItFails": "Mengubah sisi bukanlah operasi. Aturan adalah bahwa operasi yang sama dilakukan pada kedua sisi. Ambil istilah tambahan. Mengurangi dari kedua sisi terlihat seperti gerakan dengan perubahan tanda. Itulah mengapa jalan pintas berlangsung. Ini tidak menjelaskan pembagian, perkalian atau kurung. Ini tidak memberikan alasan untuk memeriksa.",
      "correction": "Sebutkan operasi kebalikan. Larapkan ke kedua sisi. 'Kurangkan 5 dari kedua sisi' adalah alasan. 'Pindah 5 di seberang' hanya menggambarkan hasil.",
      "contrast": {
        "wrong": "Pindahkan 2x ke seluruh dan ubah tanda, jadi 5x + 2x = 18 + 3",
        "right": "mengurangi 2x dari kedua sisi, sehingga 3x + 3 = 18"
      }
    },
    {
      "id": "m3",
      "belief": "3(x + 2) berarti 3x + 2, karena 3 hanya mengalikan x.",
      "whyItFails": "Keluarnya 3x + 6 adalah kehilangan 6, dan persamaan berubah. Jawaban kemudian gagal cek.",
      "correction": "Perkalikan setiap istilah di dalam kurung dengan faktor di luar. Coba x = 1 untuk melihat celah. 3(1 + 2) = 9. Tapi 3 × 1 + 2 = 5.",
      "contrast": {
        "wrong": "3(x + 2) = 3x + 2",
        "right": "3(x + 2) = 3x + 6"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Solusi 2x + 9 = 21.",
      "hint": "9 ditambahkan terakhir, jadi membatalkannya terlebih dahulu.",
      "answer": "2x = 12, jadi x = 6. Periksa: 2 × 6 + 9 = 21.",
      "feedback": {
        "correct": "Anda membatalkan penjumlahan sebelum perkalian dan memeriksa nilai dalam persamaan asli.",
        "incorrect": "Mengurangi 9 dari kedua sisi pertama. membagi sebelum menghapus 9 meninggalkan pecahan dan tidak mengisolasi x."
      }
    },
    {
      "id": "p2",
      "prompt": "Solusi 7x − 4 = 3x + 12.",
      "hint": "Mengurangi 3x dari kedua sisi untuk mengumpulkan istilah x, kemudian berurusan dengan konstan.",
      "answer": "Pindahkan 3x: 4x − 4 = 12. Tambahkan 4: 4x = 16. Pembagi dengan 4: x = 4. Periksa: 7 × 4 − 4 = 24 dan 3 × 4 + 12 = 24.",
      "feedback": {
        "correct": "Anda mengumpulkan istilah yang tidak diketahui terlebih dahulu dan menjaga persamaan seimbang melalui kedua operasi.",
        "incorrect": "Mengurangi 3x dari kedua sisi pertama, memberikan 4x − 4 = 12. Kemudian tambahkan 4 dan membagi dengan 4."
      }
    },
    {
      "id": "p3",
      "prompt": "Selesaikan 2(x + 3) = 14.",
      "hint": "Anda dapat membagi kedua sisi dengan 2 pertama, atau menjabarkan kurung. Pilih satu rute dan periksa hasil.",
      "answer": "Pembagian dengan 2 memberikan x + 3 = 7, jadi x = 4. Sebagai alternatif, menjabarkan memberi 2x + 6 = 14, kemudian 2x = 8 dan x = 4. Cek: 2(4 + 3) = 14.",
      "feedback": {
        "correct": "Anda menggunakan rute yang valid dan memeriksa nilai di dalam kurung asli.",
        "incorrect": "Jika Anda menjabarkan, perkalikan kedua istilah dengan 2: 2x + 6, bukan 2x + 3. Pembagian kedua sisi dengan 2 pertama menghindari geser itu."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Katakan mengapa 5 keluar dari kedua sisi sebelum dibagi dengan 3. Katakan mengapa jawabannya harus diperiksa dengan penggantian.",
      "modelAnswer": "Ekspresi 3x + 5 dibangun dalam dua langkah. Pertama x dikalikan dengan 3. Kemudian 5 ditambahkan. Untuk membatalkan pembentukan, ubahlah langkah terakhir terlebih dahulu. Mengurangi 5 dari kedua sisi. Itu memberi 3x = 15. Kemudian membagi kedua sisi dengan 3. Itu memberi x = 5. Mengurangi dari kiri saja akan memecahkan keseimbangan. Jadi operasi yang sama dilakukan di kedua sisi. Substitusi x = 5 ke dalam asli. 3 × 5 + 5 = 20. Itu membuktikan nilai memenuhi persamaan. Itu lebih dari sesuai dengan yang diatur ulang.",
      "marking": [
        "Menjelaskan bahwa operasi dibatalkan dalam urutan terbalik karena urutan di mana ekspresi dibangun.",
        "menyatakan bahwa operasi yang sama diterapkan pada kedua belah pihak untuk menjaga kesetaraan.",
        "Dapatkan x = 5 dan menunjukkan persamaan menengah 3x = 15.",
        "Periksa dengan menggantikan dalam persamaan asli dan menunjukkan kedua sisi sama dengan 20."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Solusi 6x − 5 = 25.",
      "modelAnswer": "x = 5",
      "marking": [
        "Tambahkan 5 ke kedua sisi untuk mendapatkan 6x = 30.",
        "Pembagian kedua sisi dengan 6 untuk mendapatkan x = 5."
      ],
      "check": {
        "accepted": [
          "x = 5",
          "x=5",
          "5"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Solusi 4x + 7 = 2x + 19.",
      "modelAnswer": "x = 6",
      "marking": [
        "Mengurangi 2x dari kedua sisi untuk mendapatkan 2x + 7 = 19.",
        "Mengurangi 7 dan membagi dengan 2 untuk mendapatkan x = 6."
      ],
      "check": {
        "accepted": [
          "x = 6",
          "x=6",
          "6"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Kontrak telepon biaya £ 25 per bulan ditambah £ 0,10 per menit panggilan. Kontrak kedua biaya £ 40 per bulan ditambah £ 0.05 per menit. Setelah berapa menit kedua kontrak biaya yang sama, dan berapa biaya itu?",
      "whyItTransfers": "Pelajaran ini memecahkan persamaan dengan koefisien numerik. Di sini siswa harus membentuk kedua ekspresi dari tarif, set mereka sama, memecahkan persamaan yang dihasilkan dengan desimal di satu sisi, dan kemudian menafsirkan solusi sebagai jumlah menit dan biaya. Strukturnya sama, tetapi persamaan dan makna jawaban tidak diberikan.",
      "answer": "Biar m adalah jumlah menit. Kontrak pertama biaya 25 + 0,10m dan kontrak kedua biaya 40 + 0,05m. Setkan mereka sama: 25 + 0,10 m = 40 + 0,05 m. Kurangi 0,05m: 25 + 0,05m = 40. Kurangi 25: 0,05m = 15. Pembagi dengan 0,05: m = 300. Biaya adalah 25 + 0,10 × 300 = £ 55, dan kontrak kedua memberikan 40 + 0,05 × 300 = £ 55, jadi keduanya setuju pada 300 menit dan £ 55.",
      "marking": [
        "Bentuk kedua ekspresi dengan benar, dengan biaya tetap dan tingkat dikalikan dengan jumlah menit.",
        "Menghitung ekspresi yang sama dan mengumpulkan variabel istilah di satu sisi.",
        "Solusinya dengan benar sampai 300 menit, menangani koefisien desimal.",
        "Menginterpretasikan solusi dengan satuan dan memeriksa biaya dalam kedua kontrak."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Solusi 2x + 7 = 19.",
      "answer": "2x = 12, jadi x = 6.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Solusi 5x − 3 = 2x + 9.",
      "answer": "Pindahkan 2x: 3x − 3 = 9. tambahkan 3: 3x = 12. Pembagi dengan 3: x = 4.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Mengapa operasi yang sama harus diterapkan pada kedua sisi persamaan?",
      "answer": "Karena persamaan menyatakan bahwa kedua sisi sama; mengubah hanya satu sisi menghancurkan persamaan dan menghasilkan persamaan yang berbeda.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Persamaan adalah keseimbangan. Setiap operasi dilakukan pada keseluruhan kedua sisi.",
    "Undu langkah-langkah dalam urutan terbalik. Untuk 3x + 5 = 20, kurangi 5 sebelum Anda membagi dengan 3.",
    "Dengan x di kedua sisi, mengumpulkan istilah x di satu sisi. mengumpulkan angka di sisi lain. kemudian menyelesaikan persamaan dua langkah.",
    "Masukkan jawaban kembali ke persamaan asli."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap persamaan dibaca dengan keras sebagai operasi dalam kata-kata serta simbol, dan setiap langkah ditulis pada garisnya sendiri sehingga urutan tidak hilang dalam paragraf padat."
    },
    {
      "need": "low-vision",
      "alternative": "Keseimbangan dijelaskan dalam kata-kata dan persamaan ditetapkan dalam blok besar, kontras tinggi; tidak ada makna tergantung pada superskrip kecil atau warna."
    },
    {
      "need": "dyslexia",
      "alternative": "Pelajaran menggunakan satu contoh kerja per ide dan menjaga operasi di kiri setiap garis, dengan alasan dinyatakan terpisah daripada tertanam dalam persamaan."
    },
    {
      "need": "motor",
      "alternative": "Semua latihan ditandai atau dipilih; tidak perlu menyeret istilah di atas keseimbangan."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, latihan, dan penilaian adalah karya asli OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten matematika GCSE yang diterbitkan untuk aljabar.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tim kurikulum OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-08",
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
