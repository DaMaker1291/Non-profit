import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Melengkapkan kuadrat sempurna
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "completing-square",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, aljabar: menyelesaikan kuadrat, titik balik, dan menyelesaikan persamaan kuadrat",
    "level": "Tahap Kunci 4, Lebih Tinggi",
    "note": "Ruang lingkup yang dikutip terhadap konten mata pelajaran matematika GCSE yang diterbitkan. Model teras, contoh, praktik, penilaian, transfer, dan pengambilan adalah asli OpenMind. Tidak ada spesifikasi, buku teks atau teks ujian yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Isi kuadrat pada kuadrat seperti x² + bx + c. Tuliskan sebagai (x + p)² + q. Katakan mengapa nilai tetap sama.",
      "evidence": "Diberi x² + 6x + 5, siswa menulis (x + 3)² − 4, menunjukkan bahwa 9 ditambahkan di dalam kurung dan dikurangi di luar, dan memeriksa bahwa kedua bentuk memberikan 5 ketika x adalah nol."
    },
    {
      "statement": "Baca titik balik dan minimum atau maksimum dari persegi yang selesai. Lakukan hal itu bahkan ketika tanda perisai negatif.",
      "evidence": "Untuk (x − 4)² − 5, siswa menyatakan bahwa nilai minimumnya −5 dan terjadi pada x = 4, serta menjelaskan bahwa kuadrat tidak dapat bernilai negatif."
    },
    {
      "statement": "Solusi persamaan kuadrat dengan membuat persegi sempurna. Ambil kedua akar persegi. Periksa jawaban dengan penggantian.",
      "evidence": "Untuk x² + 4x + 1 = 0, siswa mencapai (x + 2)² = 3, menulis x = −2 + √3 atau x = −2 − √3, dan menggantikan satu akar kembali ke persamaan asli."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "quadratics",
      "algebra-expand"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Perluas (x + 3)². Jaga jangka menengah.",
        "answer": "(x + 3) x + 3) = x² + 3x + 3x + 9. Itu adalah x² + 6x + 9. Dua potongan 3x adalah produk silang.",
        "targets": [
          "algebra-expand"
        ]
      },
      {
        "id": "d2",
        "question": "Solusi x² − 5x + 6 = 0 dengan faktorisasi. Itu berarti menulisnya sebagai dua ikatan. Katakan apa artinya dua jawaban pada grafik.",
        "answer": "Faktor adalah (x − 2) ((x − 3). Jadi x = 2 atau x = 3. Itu adalah dua tempat di mana kurva berbentuk U, parabola, melintasi sumbu x.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah teras adalah persegi, x meter x meter. Dua jalur berjalan di dua sisi. Setiap jalur memiliki lebar 3 meter. Bentuk baru hampir persegi. Tapi ada ketinggian persegi di sudut. Ketinggian tidak bertemu di sana. Ketinggian 3 meter x 3 meter. sejauh ini luasnya adalah x² + 3x + 3x. Itu adalah x² + 6x. Ketinggian adalah 9 yang akan menyelesaikan persegi.",
    "why": "Banyak pelajaran memberikan menyelesaikan persegi sebagai daftar langkah. Perkiraan setengah. Persamaan. Persamaan. Tambahkan. Kurangi. Kurangi. Seorang siswa dapat mengatakan daftar dan masih menggunakan angka yang salah. Patio memberi langkah pekerjaan yang dapat Anda lihat. Setengah dari 6 adalah lebar setiap jalur. Persamaan 3 memberi sudut yang hilang. Menambahkan dan kurangi 9 yang sama mengubah tulisan, bukan nilai. Setelah bentuk masuk akal, titik balik dan akar mengikuti dari itu."
  },
  "explanation": [
    {
      "heading": "A persegi dan dua jalur yang sama meninggalkan ketukan",
      "paragraphs": [
        "x² + 6x bukanlah persegi sempurna. persegi sempurna adalah satu kurung dikalikan oleh dirinya sendiri. x² adalah persegi dengan sisi x. 6x adalah dua jalur yang sama, masing-masing 3x. Satu jalur berjalan di sepanjang masing-masing dua sisi. Pembagian 6 menjadi 3 + 3 bukanlah trik. jalur-jalur itu sama karena bentuk pertama adalah persegi. Jadi setiap jalur mengambil setengah dari koefisien x. Bentuknya adalah persegi, dua jalur dan sudut yang hilang. Itulah mengapa satu kurung belum dapat menggambarkan.",
        "Sudut yang hilang adalah 3 meter dengan 3 meter. luasnya adalah 9. Tambahkan sudut itu dan Anda mendapatkan x² + 6x + 9. Itu adalah persegi dengan sisi x + 3. Untuk menjabarkan adalah untuk melipatgandakan kurung. Perluas (x + 3)² dan Anda mendapatkan x² + 3x + 3x + 9. Itu adalah empat potongan yang sama: persegi, dua jalur dan sudut. Gambar dan ekspansi menggambarkan satu objek. Satu memeriksa yang lain. 6 masing-masing dibagi setengah karena dua jalur tidak setara karena ada 6 adalah nomor."
      ]
    },
    {
      "heading": "Tambahkan sudut, lalu ambil kembali",
      "paragraphs": [
        "Kadang-kadang konstan sudah ada. Dalam x² + 6x + 5 konstan adalah 5, bukan 9. Konstan adalah angka tanpa x di dalamnya. Tambahkan 9 untuk membuat persegi sempurna. Kemudian kurangi 9 sekaligus. Jadi tulisan adalah (x² + 6x + 9) − 9 + 5. Kedua perubahan membatalkan. Nilai adalah sama untuk setiap x. Kurung sekarang adalah persegi sempurna. Angka yang tersisa dapat digabungkan.",
        "Jawabannya adalah (x + 3)² − 4. Kurungnya adalah kuadrat sempurna yang sudah dilengkapi. −4 adalah sisanya. Angka 9 yang ditambahkan dikeluarkan, dan 5 dimasukkan. Koefisien adalah bilangan di depan x. Aturannya cukup satu baris. Bagilah dua koefisien x. Kuadratkan hasil setengah itu. Masukkan setengahnya ke dalam kurung. Kurangi kuadratnya dari konstanta. Untuk x² + 6x + 5, setengahnya adalah 3. Kuadratnya 9. Kemudian 5 − 9 = −4. Bentuknya adalah (x + 3)² − 4.",
        "Tanda setengah mengikuti tanda dari istilah x. Untuk x² − 6x setengah adalah −3. Jadi kurung adalah (x − 3)². kuadrat yang Anda kurangi masih 9. Menulis (x + 3)² untuk x² − 6 x bukanlah slip kecil. Perluasnya dan istilah tengah adalah +6x. Tanda salah, jadi ungkapan telah berubah. Satu garis ekspansi menangkap kesalahan itu. Itulah sebabnya metode berakhir dengan cek, bukan jawaban yang diingat."
      ]
    },
    {
      "heading": "Kuadrat yang selesai menunjukkan titik balik",
      "paragraphs": [
        "A kuadrat tidak pernah negatif. (x + 3)² adalah nol di x = −3. Jadi titik putaran adalah (x + 3)² − 4 setidaknya −4. −4 hanya mencapai ketika kurung adalah nol. Itu terjadi di x = −3. Jadi titik belok adalah (−3, −4). Titik belok adalah titik terendah atau tertinggi garis. Garis vertikal melintasi garis ini adalah simetri kurva. Nilai garis garis garis yang ditarik pada setiap sisi kurung adalah nilai nol. Ini membuat tanda garis berlawanan dan nilai kurung tidak ada.",
        "Jika kuadrat dikurangkan, jawabannya berbalik. 5 − (x − 2)² memiliki maksimum 5 pada x = 2. Kuadrat setidaknya nol, dan Anda mengurangkannya. Jadi puncak kurvanya adalah 5. Tanda di depan kurung menentukan minimum atau maksimum. Tanda di dalam kurung menentukan koordinat x. Bedakan kedua tanda itu. Itu sebagian besar keterampilan yang dilatih."
      ]
    },
    {
      "heading": "Gerakan yang sama memecahkan persamaan",
      "paragraphs": [
        "Melengkapkan kuadrat juga menyelesaikan persamaan yang tidak dapat difaktorkan. Mulailah dengan x² + 4x + 1 = 0. Persamaan memiliki tanda sama dengan dan meminta nilai x. Tuliskan ruas kiri sebagai (x + 2)² − 3. Pindahkan −3 ke ruas kanan: (x + 2)² = 3. Kuadrat yang sama dengan 3 memiliki dua akar kuadrat. Akar kuadrat adalah bilangan yang jika dikuadratkan memberi nilai itu. Akarnya adalah +√3 dan −√3. Jadi x + 2 = √3 atau x + 2 = −√3. Itu memberi x = −2 + √3 atau x = −2 − √3. Mengambil hanya akar positif menghilangkan satu jawaban. Kehilangan itu sama dengan menghilangkan tanda ± dalam rumus kuadrat.",
        "Rumus kuadrat adalah proses yang dilakukan sekali dengan huruf. kuadrat adalah ekspresi dengan istilah x². membagi dengan a. Lengkapkan kuadrat pada koefisien umum. Rumus muncul dengan ± karena kuadrat memiliki dua akar. Itulah sebabnya rumus tidak perlu bukti terpisah untuk dipercaya. Ini adalah metode dengan huruf bukan angka. Bagian di bawah akar menentukan dua akar. Mereka dapat nyata, berulang atau tidak ada. Grafik menunjukkan fakta yang sama."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.area-model",
      "body": "x adalah panjang sisi dalam cm. Model luas menunjukkan x² + 6x + 9 = (x + 3)², yaitu (x + 3) kuadrat, karena dua jalur 3x dan sudut 3 × 3 = 9 melengkapi persegi bersisi x + 3.",
      "notation": "x² + 6x + 9 = (x + 3)²",
      "caption": "Persegi bersisi x ditambah dua jalur 3x dan sudut 9 membentuk kuadrat sempurna (x + 3)². Luas totalnya sama dengan x² + 6x + 9.",
      "figure": {
        "spec": {
          "kind": "rectangle",
          "widthParts": [
            {
              "units": 1,
              "label": "x"
            },
            {
              "units": 3,
              "label": "3"
            }
          ],
          "heightParts": [
            {
              "units": 1,
              "label": "x"
            },
            {
              "units": 3,
              "label": "3"
            }
          ],
          "emphasis": [
            "9"
          ]
        },
        "caption": "Persegi x² dan dua jalur 3x membentuk bangun bersayap. Hanya sudut 3 kali 3 yang hilang. Sudut itu digambar terisi. Menambahkan 9 melengkapkannya menjadi persegi dengan sisi x + 3."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x adalah bilangan yang belum diketahui, tanpa satuan. Persamaan menunjukkan x² + 6x + 5 diubah menjadi (x + 3)² − 4 dengan menambah lalu mengurangi 9, yaitu x kuadrat, agar nilainya tetap sama.",
      "notation": "x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4",
      "caption": "Menambah dan mengurangi 9 tidak mengubah nilai total. Coba x = 0: x² + 6x + 5 = 5 dan (x + 3)² − 4 = 9 − 4 = 5."
    },
    {
      "id": "r3",
      "kind": "maths.graph",
      "body": "x adalah bilangan mendatar, tanpa satuan; y adalah bilangan tegak, tanpa satuan. Grafik menunjukkan y = (x + 3)² − 4, x kuadrat yang digeser 3 satuan ke kiri dan 4 satuan ke bawah, dengan titik balik di (−3, −4).",
      "notation": "y = (x + 3)² − 4 · titik balik (−3, −4)",
      "caption": "Bentuk (x + 3)² bernilai nol pada x = −3, sehingga titik terendah ada di x = −3. Angka −4 menggeser seluruh grafik turun 4 satuan, jadi nilai minimumnya −4."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tulis x² + 6x + 5 sebagai (x + p)² + q. Katakan titik balik.",
      "steps": [
        {
          "move": "Jadi, kurung adalah (x + 3).",
          "why": "6x adalah dua jalur 3x. Setengah koefisien memberikan panjang ditambahkan ke x."
        },
        {
          "move": "Persekitar setengahnya: 3² = 9. Tambahkan 9 di dalam kotak dan kurangi 9 di luar.",
          "why": "9 adalah sudut yang hilang. menambahkannya menyelesaikan kuadrat. mengurangi 9 yang sama mempertahankan nilai."
        },
        {
          "move": "Tulis (x + 3)² untuk x² + 6x + 9. Kemudian menggabungkan konstanta. (x + 3)² − 9 + 5 = (x + 3)² − 4).",
          "why": "Kurung ini sekarang adalah persegi sempurna. Angka kiri adalah −9 dan asli 5. Mereka menggabungkan menjadi −4."
        },
        {
          "move": "Braket adalah nol pada x = −3. Jadi minimumnya adalah −4. Titik perbalikannya adalah (−3, −4).",
          "why": "Sebuah kuadrat tidak pernah negatif. Nilai terkecil adalah konstanta setelah kurung. koordinat x membuat kurung nol."
        }
      ],
      "answer": "(x + 3)² − 4; titik balik (−3, −4), minimum."
    },
    {
      "id": "w2",
      "prompt": "Tulis x² − 8x + 11 dalam bentuk persegi lengkap. Katakan nilai minimumnya.",
      "steps": [
        {
          "move": "Jadi, kurung adalah (x − 4).",
          "why": "Tanda setengah mengikuti tanda x. (x + 4) akan berkembang menjadi +8x di tengah. Tanda itu salah."
        },
        {
          "move": "Kuadrat −4 untuk mendapatkan 16. Tambahkan 16 dan kurangi 16.",
          "why": "Kuadrat dari setengah negatif adalah positif. Sudut yang hilang memiliki area 16. Menambahkan dan mengurangi angka yang sama mempertahankan nilai."
        },
        {
          "move": "Tulis (x − 4)² − 16 + 11). yaitu (x − 4)² − 5.",
          "why": "Tiga istilah pertama membuat persegi yang selesai. Dua angka menggabungkan menjadi −5."
        },
        {
          "move": "Banten adalah nol pada x = 4. Jadi minimumnya adalah −5, pada titik (4, −5).",
          "why": "kuadrat adalah nol di x = 4 dan positif di tempat lain."
        }
      ],
      "answer": "(x − 4)² − 5; minimum −5 di x = 4, titik balik (4, −5)."
    },
    {
      "id": "w3",
      "prompt": "Solusi x² + 4x + 1 = 0 dengan menyelesaikan kuadrat.",
      "steps": [
        {
          "move": "Jadi mulai dengan (x + 2)².",
          "why": "4 dibagi menjadi dua strip 2x yang sama."
        },
        {
          "move": "Jadi x² + 4x + 1 x + 2)² − 4 + 1. yaitu (x + 2)² − 3.",
          "why": "4 menyelesaikan kuadrat. 4 yang sama keluar, dan 1 asli dimasukkan ke dalam −3."
        },
        {
          "move": "Tentukan kuadrat setara dengan nol: (x + 2)² − 3 = 0. Jadi (x + 2)² = 3.",
          "why": "Menggerakkan angka mengisolasi kuadrat. Kedua akar dapat diambil dari bentuk itu."
        },
        {
          "move": "Ambil kedua akar: x + 2 = √3 atau x + 2 = −√3. Jadi x = −2 + √3 atau X = −2 − √3.",
          "why": "Baik √3 dan −√3 persegi ke 3. Mengambil satu akar akan kehilangan solusi."
        }
      ],
      "answer": "x = −2 + √3 atau x = −2 − √3."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "(x + 3)² adalah x² + 9, karena kuadrat kurung kuadrat setiap bagian.",
      "whyItFails": "Perkalian kurung berarti perkalian seluruh kurung sendiri. (x + 3) x + 3) = x² + 3x + 3x + 9. Dua istilah 3x adalah jalur di halaman. Menurunkannya menghilangkan seluruh istilah tengah. Pada x = 1 kuadrat yang benar adalah 16. x² + 9 memberi 10. Jadi aturan sudah gagal pada nilai yang dapat Anda periksa.",
      "correction": "Tulis kurung dua kali. Perkalikan setiap istilah dalam pertama dengan setiap istilah dalam kedua. Hasilnya memiliki istilah tengah kecuali produk silang membatalkan. Mereka membatalkan hanya dalam perbedaan dua persegi.",
      "contrast": {
        "wrong": "(x + 3)² = x² + 9)",
        "right": "(x + 3)² = x² + 6x + 9)"
      }
    },
    {
      "id": "m2",
      "belief": "x² + 6x + 5 menjadi (x + 3)² − 9. Alasan diberikan: 9 adalah angka dikurangi.",
      "whyItFails": "Pengurangan menghilangkan sudut yang ditambahkan. Tapi +5 asli ditinggalkan. Jadi ekspresi tidak lagi sama dengan yang Anda mulai dengan. Masukkan x = 0 di keduanya. Original memberikan 5. (x + 3)² − 9 memberi 0.",
      "correction": "Setelah menyelesaikan kuadrat, menggabungkan setiap angka yang tersisa. Di sini −9 + 5 = −4. Jadi bentuknya adalah (x + 3)² − 4. Tempatkan x = 0: 9 − 4 = 5, sesuai kebutuhan.",
      "contrast": {
        "wrong": "x² + 6x + 5 = x + 3)² − 9",
        "right": "x² + 6x + 5 = x + 3)² − 4"
      }
    },
    {
      "id": "m3",
      "belief": "Bantal untuk x² − 6x + 5 adalah (x + 3)². Alasan diberikan: setengah dari 6 adalah 3.",
      "whyItFails": "Setengah dari −6 adalah −3, bukan +3. Tanda milik istilah x, jadi masuk ke dalam kurung. Perluas (x + 3)² dan istilah tengah adalah +6x. Asal memiliki −6x. Tanda itu salah. Pemeriksaan ekspansi menemukan ini sebelum bentuk yang salah digunakan.",
      "correction": "Pergandakan koefisien yang ditandatangani: −6 ÷ 2 = −3. Jadi kurung adalah (x − 3)². Perkembangan calon. Istilah tengah harus kembali dengan tanda aslinya.",
      "contrast": {
        "wrong": "x² − 6x + 5 = x + 3)² − 4",
        "right": "x² − 6x + 5 = x − 3)² − 4"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tulis x² + 10x + 7 dalam bentuk persegi lengkap. Katakan nilai minimum.",
      "hint": "Setengah dari 10 adalah 5, jadi mulai dengan (x + 5)². Perempatkan 5, lalu tambahkan dan kurangi sebelum menggabungkan konstanta.",
      "answer": "(x + 5)² − 18; minimum adalah −18 di x = −5.",
      "feedback": {
        "correct": "Anda membagi 10 menjadi setengah, kuadrat 5 menjadi 25, dan menggabungkan −25 + 7 menjadi −18.",
        "incorrect": "Bantal harus (x + 5)² dan kuadrat yang dikurangi adalah 25. Menggabungkan −25 dengan 7 asli memberikan −18, bukan 7 atau −25."
      }
    },
    {
      "id": "p2",
      "prompt": "Tulis x² − 4x + 1 dalam bentuk persegi lengkap. Katakan titik baliknya.",
      "hint": "Setengah dari −4 adalah −2, jadi kurung menggunakan tanda minus.",
      "answer": "(x − 2)² − 3; titik balik adalah (2, −3), minimum.",
      "feedback": {
        "correct": "Kurungnya adalah (x − 2)² dan konstantanya bergabung menjadi −3. Kurungnya bernilai nol pada x = 2, jadi minimumnya −3.",
        "incorrect": "Setengah dari −4 adalah −2, jadi kurung adalah (x − 2), bukan (x + 2). Setelah mengurangi 4 dan menambahkan 1 asli, konstan adalah −3."
      }
    },
    {
      "id": "p3",
      "prompt": "Solusi x² + 6x + 2 = 0 dengan menyelesaikan kuadrat.",
      "hint": "Setengah dari 6 adalah 3. Tulis (x + 3)², kurangi 9, dan masukkan yang asli 2. Kemudian mengisolasi kuadrat dan mengambil kedua akar.",
      "answer": "(x + 3)² = 7, jadi x = −3 + √7 atau x = −3 − √7).",
      "feedback": {
        "correct": "Mengisi kuadrat memberikan (x + 3)² − 7 = 0. Mengambil kedua akar kuadrat memberikan dua solusi yang tepat.",
        "incorrect": "Kuadrat yang selesai adalah (x + 3)² − 7, bukan (x + 3)² − 9. Setelah menggeser 7 di seberang, ambil akar kuadrat positif dan negatif; jika tidak salah satu solusi hilang."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Nomer mana yang Anda tambahkan dan mengurangi untuk menyelesaikan kuadrat untuk x² + 12x?",
      "modelAnswer": "36",
      "marking": [
        "Setengah koefisien 12 untuk mendapatkan 6.",
        "Kuadrat setengahnya menjadi 36, yang merupakan sudut yang hilang."
      ],
      "check": {
        "accepted": [
          "36",
          "36.0"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "x² − 10x + 27 ditulis sebagai (x − 5)² + q. Apa nilai minimumnya?",
      "modelAnswer": "2",
      "marking": [
        "Mengisi kuadrat: (x − 5)² − 25 + 27 = (x − 5)² + 2).",
        "Baca minimal sebagai konstan setelah kuadrat, yang adalah 2."
      ],
      "check": {
        "accepted": [
          "2",
          "2.0"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Menambahkan 9 kemudian mengurangi 9 menambahkan nol. Jelaskan mengapa x² + 6x + 5 tidak berubah. Katakan mengapa (x + 3)² tidak x² + 9. Gunakan satu penggantian untuk setiap titik.",
      "modelAnswer": "Menambahkan 9 lalu mengurangkan 9 sama dengan menambahkan nol. Jadi nilainya sama untuk setiap x: x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. Pada x = 0 bentuk asli memberi 5. Bentuk lengkap memberi 9 − 4. Itu juga 5. Tetapi (x + 3)² berarti (x + 3)(x + 3). Jika dijabarkan, hasilnya x² + 3x + 3x + 9. Jadi itu x² + 6x + 9, bukan x² + 9. Pada x = 1 kurungnya memberi 16. x² + 9 memberi 10. Suku silang tidak boleh dihilangkan.",
      "marking": [
        "Menjelaskan bahwa menambahkan dan mengurangi angka yang sama adalah menambahkan nol, jadi nilai tidak berubah.",
        "Tampilkan bentuk persegi lengkap (x + 3)² − 4 dan penggantian yang sesuai dengan aslinya.",
        "Peningkatan (x + 3)² ke x² + 6x + 9, menamai dua istilah silang.",
        "Menggunakan penggantian numerik untuk menunjukkan bahwa x² + 9 tidak sama dengan kuadrat."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Grafik y = (x + 3)² − 4 memiliki titik balik. Katakan koordinat dan sumbu simetri. Jelaskan bagaimana kuadrat sempurna menunjukkan bahwa −4 adalah minimum.",
      "modelAnswer": "Titik baliknya adalah (−3, −4). Sumbu simetrinya adalah garis vertikal x = −3 melalui titik itu. Kuadrat tidak pernah negatif. Jadi (x + 3)² setidaknya 0 untuk setiap x. Tambahkan −4, dan y setidaknya −4. Nilai −4 dicapai ketika x + 3 = 0. Itu berarti x = −3. Jadi −4 adalah nilai minimum, bukan sekadar titik pada kurva.",
      "marking": [
        "Tanda titik balik (−3, −4).",
        "Berikan sumbu simetri x = −3.",
        "Jelaskan bahwa (x + 3)² tidak pernah negatif, jadi y setidaknya −4 dan mencapai nilai itu di x = −3."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah teater memodelkan keuntungan bulanan, dalam ratusan pound, sebagai P = 80x − 2x² − 600, di mana x adalah harga tiket dalam pound. Lengkapkan kuadrat untuk menemukan harga yang memaksimalkan keuntungan. Katakan keuntungan maksimum. Jelaskan mengapa −2 harus difaktorkan terlebih dahulu.",
      "whyItTransfers": "Kuadratik memiliki koefisien utama −2 dan menggambarkan maksimum bukan minimum, sehingga siswa harus faktor sebelum menyelesaikan kuadrat dan menafsirkan kurung negatif dengan benar. Konteks juga mengharuskan jawaban untuk dinyatakan dalam pound dan sebagai harga, bukan hanya sebagai titik aljabar.",
      "answer": "P = −2(x² − 40x + 300) = −2((x − 20)² − 100) = −2(x − 20)² + 200. Kurungnya nol pada x = 20, dan koefisien negatif membuat titik baliknya maksimum, sehingga keuntungan maksimum adalah 200 ratus pound, atau £20.000, pada harga tiket £20. Angka −2 difaktorkan lebih dulu karena aturan melengkapkan kuadrat mengandaikan koefisien depan 1; jika −2 dibiarkan di dalam, kurungnya akan terjabar menjadi −2x², bukan x².",
      "marking": [
        "Faktor keluar −2 sebelum menyelesaikan kuadrat.",
        "Dapatkan P = −2(x − 20)² + 200.",
        "Baca maksimal 200 ribu pound, atau £20,000.",
        "Menyatakan harga tiket sebagai £ 20 dan menjelaskan mengapa koefisien negatif membuat ini maksimum."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tulis x² + 8x + 7 dalam bentuk persegi lengkap.",
      "answer": "(x + 4)² − 9, karena setengah dari 8 adalah 4 dan 7 − 16 = −9.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Solve (x − 2)² = 5, memberikan kedua akar.",
      "answer": "x = 2 + √5 atau x = 2 − √5; kedua tanda diperlukan karena keduanya persegi ke 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tulis x² − 12x + 32 dalam bentuk persegi lengkap dan sebutkan titik baliknya.",
      "answer": "(x − 6)² − 4, jadi titik baliknya adalah (6, −4) dan minimal.",
      "when": "month-later"
    }
  ],
  "summary": [
    "x² + bx adalah kuadrat sisi x dengan dua garis yang sama. setengah dari b adalah lebar jalur.",
    "Untuk menyelesaikan kuadrat, tambahkan sudut di dalam kurung, kurangi angka yang sama di luar, lalu gabungan konstanta.",
    "Bentuk (x + p)² + q memiliki titik balik di (−p, q). Kuadrat tidak pernah negatif. Jadi q adalah nilai minimum bila kurungnya ditambahkan. q adalah nilai maksimum bila kurungnya dikurangkan.",
    "Solusi dengan cara ini membuat kuadrat yang sempurna dan mengambil kedua akar."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap ekspresi persegi-lengkap dibaca dalam kata-kata serta simbol: x ditambah tiga, semua persegi, minus empat, sehingga kurung dan konstan dikurangi tidak keliru untuk istilah terpisah."
    },
    {
      "need": "dyslexia",
      "alternative": "Metode ini diatur sebagai empat gerakan pendek berlabel setengah, persegi, menyesuaikan, membaca dengan satu baris per gerakan daripada blok simbol yang padat."
    },
    {
      "need": "colour-vision",
      "alternative": "Model area rencana menandai 9 dengan nilai serta menyinari, sehingga sudut ditambahkan dapat diidentifikasi tanpa bergantung pada warna."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban diketik dalam kotak teks biasa; gambar hanya dibaca dan tidak perlu menyeret atau gerakan penunjuk yang tepat."
    },
    {
      "need": "low-vision",
      "alternative": "Gambar dan captionnya ditetapkan pada ukuran teks yang sama dengan penjelasan, dan caption menyatakan persegi yang selesai dalam kata-kata untuk seorang siswa yang tidak bisa membaca gambar."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua uraian pengajaran, model teras, contoh, latihan, penilaian, transfer, dan pengambilan kembali adalah karya asli OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten matematika GCSE yang diterbitkan untuk aljabar dan persamaan kuadrat.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tim kurikulum OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-12",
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
