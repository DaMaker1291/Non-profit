import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Menjabarkan ekspresi aljabar
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "algebra-expand",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra: expanding single and double brackets, collecting like terms, factorising quadratic expressions and the difference of two squares",
    "level": "Key Stage 3 to GCSE",
    "note": "Scope cited against the published GCSE mathematics subject content. The lesson derives the expansion from an area model and writes all examples, practice, assessment and transfer tasks itself. No specification, textbook or examination text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Perluas satu ikatan, perkalikan setiap istilah di dalamnya, katakan mengapa istilah luar tidak bisa melewatkan satu istilah.",
      "evidence": "Pelajar menjabarkan 4(2x − 5) menjadi 8x − 20, menyatakan bahwa kedua 2x dan −5 dikalikan dengan 4, dan memeriksa hasil pada x = 3 dengan mengevaluasi kedua bentuk."
    },
    {
      "statement": "Perluas sepasang kurung, membentuk keempat produk, mengumpulkan istilah silang, menunjukkan dari mana koefisien tengah berasal.",
      "evidence": "Pelajar menjabarkan (x + 3)(x + 2) menjadi x² + 5x + 6, mengidentifikasi x², 2x, 3x dan 6 sebagai empat produk terpisah, dan menjelaskan bahwa 5 adalah jumlah dua koefisien silang."
    },
    {
      "statement": "Faktorkan kuadrat dengan koefisien utama 1. Cari dua angka. Mereka harus dikalikan dengan konstanta. Mereka harus menambahkan pada koefisien tengah.",
      "evidence": "Pelajar memfaktorkan x² + 7x + 12 sebagai (x + 3)(x + 4), menunjukkan bahwa 3 × 4 = 12 dan 3 + 4 = 7, dan menolak (x + 2)(x + 6) karena jangka menengahnya akan menjadi 8x."
    },
    {
      "statement": "Mengenali perbedaan dua kuadrat. Gunakan ketika istilah kuadrat memiliki koefisien.",
      "evidence": "Pelajar memfaktorkan x² − 25 sebagai (x + 5)(x − 5) dan 9x² − 16 sebagai (3x + 4)(3x − 4), menjelaskan bahwa istilah silang membatalkan karena mereka sama dan bertentangan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "algebra-expressions"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Sederhanakan 5x + 3 − 2x + 8. Sebutkan istilah yang sama yang Anda gabungkan.",
        "answer": "5x dan -2x adalah istilah yang sama. Mereka menggabungkan menjadi 3x. Konstan 3 dan 8 menggabungkan menjadi 11. Jadi ekspresi adalah 3x + 11. Hanya istilah dengan bagian huruf yang sama yang dapat dikumpulkan.",
        "targets": [
          "algebra-expressions"
        ]
      },
      {
        "id": "d2",
        "question": "Sebelum perluasan apa pun, apa artinya 3 ((x + 4)?",
        "answer": "Ini berarti tiga salinan dari keseluruhan jumlah x + 4. Setiap bagian dari jumlah itu dikalikan tiga kali. jadi hasilnya adalah 3x + 12. 4 berada di dalam kurung.",
        "targets": [
          "algebra-expressions"
        ]
      },
      {
        "id": "d3",
        "question": "Jika x = 4, apa x²? Mengapa bukan 2x?",
        "answer": "x² berarti x dikalikan dengan x. Pada x = 4 itu adalah 16. 2x berarti dua salinan x, yang merupakan 8. Indeks menghitung faktor berulang dari x. Koefisien menghitung salinan istilah.",
        "targets": [
          "algebra-expressions"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Taman memiliki panjang x + 3 meter dan lebar x + 2 meter. Bagian x ditandai di tempat yang sama di setiap sisi. Garis bergabung dengan tanda-tanda itu, sehingga taman dibagi menjadi empat persegi panjang yang lebih kecil. Satu adalah persegi dari area x². Dua adalah jalur dari area 2x dan 3x. Satu adalah sudut dari area 6. Total luas adalah x² + 5x + 6. 5x bukanlah aturan yang ditemukan seseorang.",
    "why": "Pembangunan kurung sering diajarkan sebagai nyanyian. Pertama, luar, dalam, terakhir. nyanyian dapat memberikan simbol yang tepat. Tapi siswa mungkin tidak tahu mengapa istilah tengah ada. Itulah mengapa x² + 6 adalah jawaban yang salah yang begitu umum. Model area menunjukkan potongan yang hilang. Faktorisasi kemudian menjadi pencarian untuk panjang sisi yang membuat empat area itu. Gambar yang sama membantu dengan kuadrat. Ini membantu dengan menyelesaikan persegi. Ini membantu dengan perbedaan dua persegi. Jadi usaha itu dibayar kembali beberapa kali."
  },
  "explanation": [
    {
      "heading": "A kurung adalah satu kuantitas. Setiap bagian dikalikan.",
      "paragraphs": [
        "Ekspresi seperti 4 ((2x − 5) berarti empat salinan dari seluruh kurung. Kurung berisi dua istilah. Mengganda kurung dengan empat kali ganda setiap bagian. Empat salinan dari 2x memberi 8x. Empat salinan -5 memberi −20. Jadi ekspansi adalah 8x − 20. Tulis 8x − 5 sebagai gantinya dan 4 telah mencapai hanya istilah pertama. Itu mengubah nilai ekspresi.",
        "Hukum distribusi adalah nama formal untuk aturan ini. Model area adalah alasan mengapa itu benar. Ambil segi empat persegi panjang 4 dan lebar 2x − 5. Pisahkannya menjadi bagian dari area 8x dan bagian dari area −20. Pisah itu hanya berfungsi jika bagian negatif dihitung sebagai bagian dari panjang. Tanda minus bukan dekorasi.",
        "Periksa penggantian membuat aturan memperbaiki dirinya sendiri. Pada x = 3, 4(2x − 5) asli adalah 4 × 1 = 4. Ekspansi 8x − 20 yang benar memberikan 24 − 20 = 4. 8x − 5 yang salah memberikan 24 − 5 = 19. Satu nilai x cukup untuk menunjukkan kesalahan. Pemeriksa tidak meminta Anda untuk mempercayai ekspansi yang Anda uji."
      ]
    },
    {
      "heading": "Dua kurung membuat empat produk. Dua adalah potongan silang.",
      "paragraphs": [
        "(x + 3) ((x + 2) adalah luas persegi panjang dan lebarnya masing-masing dibagi menjadi dua bagian. Empat persegi panjang kecil memiliki luas x², 2x, 3x dan 6. Yang pertama berasal dari x kali x. Dua berikutnya adalah produk silang: x kali 2, dan 3 kali x. Yang terakhir adalah 3 kali 2. Membesar berarti menulis semua empat bidang. Kemudian mengumpulkan dua yang sama dengan istilah. 2x + 3x = 5x.",
        "Jadi koefisien 5 bukanlah 3 + 2 dipilih secara acak. Ini adalah jumlah dari dua bilangan yang masing-masing dikalikan x sekali. Dalam (x + 3) x + 2) angka-angka tersebut adalah 3 dan 2. Dalam (x + 7) x + 1) mereka adalah 7 dan 1. Istilah tengah adalah 8x. Konstan selalu merupakan produk dari dua bilangan. Koefisien tengah selalu merupakan jumlah mereka. Melihat kedua pekerjaan sekaligus memungkinkan faktorisasi nanti.",
        "Sebuah tanda termasuk dalam istilah setelahnya. Ambil (x − 3)(x + 2). Klambi kedua memberikan +2x. Yang pertama memberikan −3x dan −6. Istilah silang adalah +2x dan −3x, yang menambah −x. Konstan adalah −6. Jadi ekspansi adalah x² − x − 6. Minus sebelum 3 tidak hilang ketika istilah bertemu x. Ini mengubah tanda dari seluruh produk itu."
      ]
    },
    {
      "heading": "Faktorisasi membaca persegi panjang yang sama dari luasnya",
      "paragraphs": [
        "Faktorisasi x² + 5x + 6 mengajukan pertanyaan. Dua angka mana yang bisa membuat konstanta dan koefisien tengah? konstanta 6 adalah hasil dari dua angka. koefisien tengah 5 adalah jumlah mereka. Pasangan 2 × 3 = 6 dan 2 + 3 = 5. Jadi ungkapan adalah (x + 2) ((x + 3). Urutan kurung tidak penting. Perkalian adalah komutatif. Tapi kedua angka harus memenuhi kedua kondisi.",
        "Pasangan yang hanya memenuhi satu kondisi bukanlah faktorisasi. Pasangan 1 dan 6 dikalikan menjadi 6. Ini menambah 7, bukan 5. Jadi (x + 1)(x + 6) diperluas menjadi x² + 7x + 6. Itu bukan ekspresi yang kita mulai dengan. Koefisien tengah adalah tes kedua. Ini juga tes yang paling sering diabaikan. Perluas kandidat kembali adalah cek yang dapat diandalkan. Jika ekspresi asli kembali, faktor-faktor yang benar.",
        "Konstan positif berarti dua angka berbagi tanda. Jumlah mereka kemudian membawa tanda yang sama. Konstan negatif berarti dua angka memiliki tanda yang berlawanan. Koefisien tengah kemudian mengatakan tanda mana yang lebih besar dalam ukuran. Ambil x² − x − 6. Hasilnya negatif dan jumlahnya negatif. Jadi jumlah negatif lebih besar dalam ukuran . −3 dan +2 memberikan −6 dan −1. Oleh karena itu (x − 3)(x + 2)."
      ]
    },
    {
      "heading": "Ketika potongan silang membatalkan, istilah tengah pergi",
      "paragraphs": [
        "(x + 5) ((x − 5) memiliki istilah silang +5x dan -5x. Mereka memiliki ukuran yang sama dan bertentangan dalam tanda. Mereka menambahkan ke nol. Yang tersisa adalah x² − 25. Ini adalah perbedaan dua persegi. Ini berarti satu kuantitas persegi dikurangi kuantitas persegi lainnya. Pola ini bukan pengecualian untuk menjabarkan. Ini adalah apa yang diperluas selalu lakukan ketika kurung berbeda hanya dalam satu tanda.",
        "Pola ini masih berfungsi ketika istilah kuadrat membawa koefisien. 9x² − 16 adalah (3x)² − 4². Jadi itu faktorisasi sebagai (3x + 4)(3x − 4). Akar persegi istilah pertama memberikan bagian x dari setiap kurung. Akar persegi kedua memberikan nomor. A kesalahan umum menulis (3x + 4)(3x + 4).",
        "Pola ini menghemat waktu. Pemeriksaan ekspansi masih berlaku. Perkalikan faktor kandidat kembali. Konfirmasi bahwa istilah silang dibatalkan. Jika istilah tengah bertahan, salah satu dari dua hal adalah benar. Asal tidak perbedaan dua persegi. Atau faktor dipilih salah. Pemeriksaan menghentikan jalan pintas dari menjadi tebakan."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Sebuah kurung tunggal mengalikan setiap istilah di dalamnya. Jumlah di luar mengalikan jumlah keseluruhan. Ini bukan label pada istilah pertama.",
      "notation": "4(2x − 5) = 8x − 20 · 3(x + 4) = 3x + 12",
      "caption": "4 dikalikan kedua 2x dan −5. Periksa pada x = 3. Bantal memberi 4 × 1 = 4. Perpanjangan memberi 24 − 20 = 4. Jadi kedua bentuk setuju pada nilai itu, yang itulah yang diperiksa untuk."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Produk dari dua kurung adalah persegi panjang. Ini dibagi menjadi empat persegi panjang yang lebih kecil. Setiap istilah dari kurung pertama memenuhi setiap istilah dari kedua. Dua persegi panjang silang bergabung ke dalam istilah tengah.",
      "notation": "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6",
      "caption": "Empat bidang adalah x², 2x, 3x dan 6. Koefisien tengah 5 adalah jumlah dua koefisien silang.",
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
              "units": 2,
              "label": "2"
            }
          ]
        },
        "caption": "Jarak x + 3 dan tinggi x + 2. keempat sel adalah x², 3x, 2x dan 6. Dua istilah silang ini memiliki ukuran yang berbeda di sini."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Faktorisasi menjalankan model area ke belakang. Konstan memberikan hasil dari dua angka. Koefisien tengah memberikan jumlahnya. Kedua petunjuk harus bertahan sekaligus.",
      "notation": "x² + 7x + 12 = (x + 3)(x + 4) because 3 × 4 = 12 and 3 + 4 = 7",
      "caption": "Pasangan 2 dan 6 juga dikalikan menjadi 12. Ini menambahkan menjadi 8, jadi (x + 2)(x + 6) ditolak."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "Perbedaan dua kuadrat adalah kasus di mana produk silang sama. Mereka juga berlawanan. Pembatalan mereka berasal dari perluasan. Ini bukan aturan terpisah.",
      "notation": "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25",
      "caption": "+5x dan -5x membatalkan. Mereka memiliki ukuran yang sama dengan tanda-tanda yang berlawanan. Yang bertahan adalah kuadrat dari istilah pertama, dikurangi kuadrat dari kedua."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Peningkatan dan penyederhanakan (2x + 3)(x − 4).",
      "steps": [
        {
          "move": "Kalikan 2x dengan x dan dengan −4. Itu menghasilkan 2x² dan −8x.",
          "why": "Istilah pertama dari kelompok pertama harus memenuhi kedua istilah kedua. Jadi itu membuat dua produk, bukan satu."
        },
        {
          "move": "Berkali 3 dengan x dan dengan −4. Itu menghasilkan 3x dan −12.",
          "why": "Istilah kedua juga memenuhi kedua istilah dari kurung kedua. yang menyelesaikan empat persegi panjang dari model area."
        },
        {
          "move": "Mengumpulkan istilah serupa: −8x + 3x = −5x.",
          "why": "Kedua istilah x adalah potongan silang. Mereka memiliki bagian huruf yang sama, jadi koefisien mereka menambahkan. x² dan konstan adalah jenis yang berbeda. Mereka tetap terpisah."
        },
        {
          "move": "Ekspansi adalah 2x² − 5x − 12. Periksa pada x = 1.",
          "why": "Satu penggantian menguji seluruh ekspansi, termasuk tanda."
        }
      ],
      "answer": "2x² − 5x − 12"
    },
    {
      "id": "w2",
      "prompt": "Faktorisasi x² + 9x + 20.",
      "steps": [
        {
          "move": "Senarai pasangan faktor 20: 1 dan 20, 2 dan 10, 4 dan 5.",
          "why": "Konstan adalah hasil dari dua angka dalam kurung. jadi hanya pasangan yang dikalikan menjadi 20 yang bisa menjadi kandidat."
        },
        {
          "move": "Tambahkan setiap pasangan. 1 + 20 = 21, 2 + 10 = 12, 4 + 5 = 9.",
          "why": "Koefisien tengah adalah jumlah dari dua angka yang sama. Pasangan ini juga harus menjadi 9."
        },
        {
          "move": "Pilih 4 dan 5, memberikan (x + 4)(x + 5).",
          "why": "Ini adalah satu-satunya pasangan yang memenuhi baik produk dan jumlah. Jadi itu adalah faktorisasi, bukan hampir hilang."
        },
        {
          "move": "Perluas (x + 4)(x + 5) untuk memeriksa. Produk adalah x², 5x, 4x dan 20. Mereka mengumpulkan ke x² + 9x + 20.",
          "why": "Perkembangan kandidat mengembalikan ekspresi asli. Itulah mengapa faktor-faktor benar untuk setiap nilai x."
        }
      ],
      "answer": "(x + 4)(x + 5)"
    },
    {
      "id": "w3",
      "prompt": "Faktorisasi 16x² − 25.",
      "steps": [
        {
          "move": "Lihat 16x² sebagai kuadrat 4x. Lihat 25 sebagai kuadrat 5.",
          "why": "Pola perbedaan dua persegi membutuhkan kedua istilah untuk menjadi persegi sempurna. Hanya kemudian faktor dapat ditulis."
        },
        {
          "move": "Tuliskan faktor dengan dua istilah yang sama. Satu kurung mengambil plus, yang lain minus: (4x + 5)(4x − 5).",
          "why": "Tanda-tanda yang berlawanan membuat produk silang +20x dan -20x. Mereka membatalkan, sehingga tidak ada istilah tengah yang tersisa."
        },
        {
          "move": "Perluas (4x + 5)(4x − 5) untuk memeriksa. 16x² − 20x + 20x − 25 = 16x² − 25.",
          "why": "Istilah silang yang dibatalkan adalah seluruh titik pola. Melihat mereka membatalkan mengkonfirmasi faktor."
        }
      ],
      "answer": "(4x + 5)(4x − 5)"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "(x + 3)(x + 2) diperluas menjadi x² + 6. Dua angka adalah satu-satunya produk yang penting.",
      "whyItFails": "Dua kurung memiliki empat produk, bukan satu. Dua produk adalah x kali x dan 3 kali 2. Dua produk lainnya adalah produk silang: x kali 2 dan 3 kali x. Mereka menambahkan ke 5x. Mereka menjatuhkan mereka dan nilai berubah. Pada x = 10 kurung memberi 13 × 12 = 156. Jawaban yang salah hanya memberi 106. 50 yang hilang adalah persis dua potongan silang.",
      "correction": "Tuliskan semua empat produk sebelum Anda mengumpulkan apa pun: x², 2x, 3x dan 6. Kemudian menggabungkan dua istilah x. Model area adalah pengingat.",
      "contrast": {
        "wrong": "(x + 3)(x + 2) = x² + 6",
        "right": "(x + 3)(x + 2) = x² + 5x + 6"
      }
    },
    {
      "id": "m2",
      "belief": "Tanda minus di depan kurung hanya mengubah istilah pertama di dalamnya.",
      "whyItFails": "Nilai minus adalah nilai minus yang terikat pada setiap istilah setelahnya di dalam kurung. dalam (x − 3)(x + 2), −3 dikalikan kedua x dan +2.",
      "correction": "Perlakukan tanda sebagai bagian dari istilahnya. Tulis empat produk dengan tanda-tanda mereka melekat. Kemudian kumpulkan. Jika membantu, tulis ulang pengurangan sebagai menambahkan negatif sebelum Anda menjabarkan.",
      "contrast": {
        "wrong": "(x − 3)(x + 2) = x² + 5x + 6",
        "right": "(x − 3)(x + 2) = x² − x − 6"
      }
    },
    {
      "id": "m3",
      "belief": "Setiap pasangan bilangan yang dikalikan dengan konstanta adalah faktorisasi yang valid.",
      "whyItFails": "Konstan dan koefisien tengah adalah dua petunjuk terpisah. Ambil x² + 5x + 6. Pasangan 1 dan 6 dikalikan menjadi 6 tetapi menambah menjadi 7. Jadi (x + 1)(x + 6) diperluas menjadi x² + 7x + 6. Calon memiliki konstanta yang benar dan istilah tengah yang salah. Itu membuatnya ekspresi yang berbeda. Kedua kondisi harus berlaku.",
      "correction": "Periksa jumlah dan juga produk. Kemudian menjabarkan kandidat kembali. Faktorisasi hanya benar ketika ekspansi memberikan ekspresi asli persis.",
      "contrast": {
        "wrong": "x² + 5x + 6 = x + 1)(x + 6 karena 1 × 6 = 6",
        "right": "x² + 5x + 6 = x + 2)(x + 3 2 × 3 = 6 2 + 3 = 5"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Perluas 3(2x + 7).",
      "hint": "Perkalikan kedua istilah di dalam kurung dengan 3. Periksa di x = 1 setelah Anda memiliki jawaban.",
      "answer": "6x + 21",
      "feedback": {
        "correct": "Kedua istilah dikalikan: 3 × 2x = 6x dan 3 × 7 = 21.",
        "incorrect": "3 harus dikalikan seluruh kurung, bukan hanya 2x. Perkembangan yang benar adalah 6x + 21; 6x + 7 akan memberikan 13 pada x = 1 sementara kurung memberi 27."
      }
    },
    {
      "id": "p2",
      "prompt": "Perluas (x + 6)(x − 2).",
      "hint": "Tuliskan semua empat produk, tetap tanda minus dengan 2. Kemudian mengumpulkan dua istilah x.",
      "answer": "x² + 4x − 12",
      "feedback": {
        "correct": "Empat produk adalah x², −2x, 6x dan −12. Istilah silang menggabungkan menjadi +4x, sehingga ekspansi adalah x² + 4x − 12.",
        "incorrect": "Istilah silang adalah −2x dan +6x, yang menambah +4x, bukan +8x atau −8x. Konstan adalah −12 karena +6 kali −2 adalah negatif."
      }
    },
    {
      "id": "p3",
      "prompt": "Faktorisasi x² − 2x − 15.",
      "hint": "Konstan adalah negatif, jadi dua angka memiliki tanda-tanda yang berlawanan. Jumlahnya adalah −2, jadi angka negatif harus lebih besar dalam ukuran.",
      "answer": "(x − 5)(x + 3)",
      "feedback": {
        "correct": "−5 × 3 = −15 dan −5 + 3 = −2, jadi kedua petunjuk terpenuhi. Menjabarkan memberi x² + 3x − 5x − 15 = x² − 2x − 15.",
        "incorrect": "Pasangan ini harus dikalikan menjadi -15 dan ditambahkan ke −2. Pasangan −5 dan +3 melakukan keduanya, memberikan (x − 5)(x + 3); Pasangan −3 dan +5 menambahkan ke +2 sebagai gantinya."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Peningkatan dan penyederhanakan (x + 7)(x − 3).",
      "modelAnswer": "x² + 4x − 21",
      "marking": [
        "Bentuk semua empat produk, termasuk dua istilah silang −3x dan 7x.",
        "Mengumpulkan istilah silang menjadi 4x dan menyimpan konstan negatif."
      ],
      "check": {
        "accepted": [
          "x² + 4x − 21",
          "x^2+4x-21",
          "x²+4x−21"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang siswa mengatakan x² + 10x + 16 dikfaktorkan sebagai (x + 2) ((x + 8). Alasan mereka: 2 × 8 = 16. Apakah siswa benar?",
      "modelAnswer": "Pelajar benar. Hasil 2 × 8 = 16 memberikan konstanta, dan jumlah 2 + 8 = 10 memberikan koefisien tengah. Membesar (x + 2) x + 8) memberikan x² + 8x + 2x + 16 = x² + 10x + 16, yang merupakan ekspresi asli. Kedua petunjuk tetap, sehingga faktorisasi valid. Pasangan yang dikalikan menjadi 16 tetapi ditambahkan ke sesuatu yang lain selain 10, seperti 1 dan 16, tidak akan berhasil.",
      "marking": [
        "Memeriksa produk 16 dan jumlah 10.",
        "Membangun calon untuk memulihkan ekspresi asli.",
        "Kesimpulan bahwa faktorisasi adalah benar dan menjelaskan mengapa pemeriksaan hanya produk tidak cukup."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Faktorisasi 25x² − 49.",
      "modelAnswer": "(5x + 7)(5x − 7)",
      "marking": [
        "Mengenali kedua istilah sebagai kuadrat dan menggunakan tanda-tanda yang berlawanan dalam dua ikatan.",
        "Memeriksa bahwa istilah silang membatalkan, tidak meninggalkan istilah x."
      ],
      "check": {
        "accepted": [
          "(5x + 7)(5x − 7)",
          "(5x-7)(5x+7)",
          "(5x+7)(5x-7)"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Kerangka persegi panjang luar x + 8 meter dan lebar luar x + 3 meter. Kerangka tebal 2 meter di setiap sisi, jadi persegi panjang dalam memiliki panjang x + 4 dan lebar x − 1. Tulislah ekspresi untuk area luar dan interior. Kurangi mereka untuk mendapatkan area kerangka. Perluas hasil. Periksa ekspresi pada x = 5.",
      "whyItTransfers": "Siswa harus membangun dua produk dari objek fisik yang dijelaskan, mengurangi satu area dari yang lain, dan menjabarkan perbedaan dua produk kurung. Aljabar adalah ekspansi yang sama, tetapi situasi membutuhkan memutuskan dimensi mana yang akan dikalikan dan menafsirkan lebar batin negatif sebagai kondisi pada x. Pemutus keputusan itu adalah transfer, bukan latihan ekspansi yang diuraikan ulang.",
      "answer": "Area luar = (x + 8)(x + 3) = x² + 11x + 24. Area dalam = (x + 4)(x − 1) = x² + 3x − 4. luas bingkai = (x² + 11x + 24) − (x² + 3x - 4) = 8x + 28. Pada x = 5, segi empat luar adalah 13 × 8 dengan area 104, bagian dalam adalah 9 × 4 dengan area 36, dan bingkai adalah 68; ekspresi memberikan 8 × 5 + 28 = 68.",
      "marking": [
        "Membangun area luar dan dalam dengan benar, termasuk tanda-tanda dalam produk dalam.",
        "Mengurangi area dalam dari area luar dan menyederhanakan menjadi 8x + 28.",
        "Memverifikasi ekspresi di x = 5 terhadap dimensi.",
        "Tentukan kondisi x > 1 untuk lebar dalam menjadi positif."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Perluas 5(3x − 4).",
      "answer": "15x − 20, karena kedua istilah di dalam kurung dikalikan dengan 5.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Faktorisasi x² + 8x + 15.",
      "answer": "(x + 3) ((x + 5). Pasangan 3 dan 5 dikalikan menjadi 15 dan ditambahkan menjadi 8, dan menjabarkan faktor mengembalikan ekspresi asli.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Perluas (x − 6)(x + 6) dan jelaskan mengapa tidak ada istilah x.",
      "answer": "x² − 36. Produk silang adalah −6x dan +6x, sama dan berlawanan, jadi mereka membatalkan. Ini adalah perbedaan dua kuadrat.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Perkalian di luar kurung memperkalikan setiap istilah di dalamnya.",
    "Dua kurung membuat empat produk. Koefisien tengah adalah jumlah dari dua koefisien silang.",
    "Untuk memfaktorkan kuadrat dengan koefisien utama 1, temukan dua angka. Mereka dikalikan dengan konstanta. Mereka menambahkan dengan koefisien tengah.",
    "Tanda minus adalah bagian dari istilahnya.",
    "Perbedaan dua kuadrat adalah kasus di mana produk silang membatalkan. Periksa faktorisasi apa pun dengan memperluasnya kembali."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Ekspansi empat produk dibaca sebagai daftar empat area dengan tanda-tanda mereka, dan istilah persegi diucapkan sebagai x persegi bukan sebagai simbol superscript."
    },
    {
      "need": "dyslexia",
      "alternative": "Setiap ekstensi diuraikan sebagai satu produk per baris sebelum jawaban yang dikumpulkan, sehingga siswa tidak perlu melacak beberapa istilah dalam satu baris simbol yang padat."
    },
    {
      "need": "colour-vision",
      "alternative": "Tidak ada bagian dari model area yang bergantung pada warna untuk membedakan empat wilayah; setiap wilayah memiliki label teks dan caption menamakan daerah sesuai urutan."
    },
    {
      "need": "motor",
      "alternative": "Semua faktorisasi dan ekspansi ditandai; tidak ada pencocokan drag-and-drop faktor."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessments and the picture-frame transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for algebraic expansion and factorisation.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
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
