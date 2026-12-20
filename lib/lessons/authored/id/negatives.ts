import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Bilangan negatif
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "negatives",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: bilangan negatif, pengurutan dan empat operasi",
    "level": "Tahap Kunci 3 menuju GCSE",
    "note": "Ungkapan obyektif terhadap konten subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tempatkan angka negatif di garis angka, letakkan set campuran dalam urutan, katakan mengapa angka yang lebih besar di bawah nol membuat angka yang lebih kecil.",
      "evidence": "Pelajar memerintahkan minus sembilan, minus empat, nol dan dua dengan benar dan mengatakan bahwa minus sembilan lebih kiri, jadi lebih kecil meskipun sembilan adalah digit yang lebih besar."
    },
    {
      "statement": "Mengurangi angka negatif, membacanya sebagai membatalkan gerakan ke kiri, menunjukkan arah pada garis angka.",
      "evidence": "Pelajar bekerja 5 - - 3 sebagai 8 dan menjelaskan bahwa menghapus utang tiga membuat mereka tiga lebih baik, daripada mengurangi ukuran untuk mendapatkan 2."
    },
    {
      "statement": "Tentukan tanda dari suatu produk atau kuotenya sebelum Anda menghitung. Periksa pembagian dengan perkaliannya.",
      "evidence": "Pelajar mengatakan - 2 kali - 3 harus positif karena arah terbalik dua kali, memberikan 6, dan memeriksa dengan 6 dibagi dengan - 3 sama dengan - 2."
    },
    {
      "statement": "Gunakan empat operasi yang sama pada pecahan negatif. Perintahkan mereka menurut posisi. Carilah penyebut umum sebelum Anda menambahkan atau mengurangi.",
      "evidence": "Pelajar bekerja di minus dua pertiga ditambah satu perempat sebagai minus lima per dua belas, dan minus tiga perempat dibagi dua per lima sebagai minus lima belas, memutuskan tanda sebelum komputasi."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "fractions",
      "fraction-ops"
    ],
    "check": [
      {
        "id": "n1",
        "question": "Di 156, berapa nilai 5?",
        "answer": "Lima puluh, karena itu berada di kolom sepuluh.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "n2",
        "question": "Nomer mana yang jauh dari nol: 7 atau 2?",
        "answer": "Tujuh, lima langkah.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "n3",
        "question": "Yang mana yang lebih besar, tiga perempat atau dua pertiga?",
        "answer": "Tiga perempat: dalam dua belas adalah sembilan per dua belas dan delapan per dua belas. Dua tujuan terakhir membandingkan dan menghitung dengan pecahan negatif, jadi perbandingan positif ini harus aman. Jika tidak, baca pelajaran pecahan sebelum melanjutkan.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "n4",
        "question": "Berkerja dua pertiga ditambah seperempat.",
        "answer": "Satu belas: delapan belas ditambah tiga belas. Tujuan pecahan menggunakan metode denominator umum yang sama dengan tanda-tanda yang melekat. Jika ini tidak aman, gunakan pelajaran aritmatika pecahan untuk membangun kembali sebelum bagian akhir.",
        "targets": [
          "fraction-ops"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah parkir bawah tanah menandai lantai satu, dua, dan tiga. Minus dua tidak berarti Anda mengambil dua mobil. Ini adalah lantai, dua tingkat di bawah jalan. Nomor negatif adalah posisi. Setelah Anda melihat itu, setiap pertanyaan tentang negatif adalah tentang tempat dan gerakan.",
    "why": "Pada bagian bawah 0 dan bawah 0, ada satu gambar. Pada bagian bawah laut juga ada satu gambar. Di bawah sumbu x, ada satu titik. Tanda menunjukkan sisi mana nilai nol berada. Angka menunjukkan seberapa jauh dari nol. Setiap aturan dalam pelajaran ini berasal dari gambar itu. Seorang siswa yang lupa aturan dapat membangun kembali. Rencanakan dua sesi. Lakukan garis bilangan bulat, urutan, pengurangan dan aturan tanda terlebih dahulu. Lakukan bagian pecahan negatif kedua. Bagian itu membutuhkan penyebut umum dan perkalian pecahan. Pertanyaan ketiga dan keempat membuka memeriksa bahwa tanah pertama."
  },
  "explanation": [
    {
      "heading": "Di bawah nol masih posisi",
      "paragraphs": [
        "Angka negatif adalah posisi di garis bilangan. Ini bukan tanda minus yang melekat pada jumlah. Suhu di bawah nol, lantai di bawah tanah, kedalaman di bawah air dan utang semua pergi satu arah. Jalan itu ke bawah, atau kiri, atau di bawah garis di mana nol duduk. Dua adalah dua langkah ke kanan nol. Minus dua adalah dua langkah ke kiri. Keduanya adalah dua langkah dari nol, di sisi yang berlawanan.",
        "Jarak dari nol dan posisi adalah dua hal yang berbeda. Itulah mengapa memerintahkan negatif mengejutkan orang. tujuh lebih besar dari dua. Tapi minus tujuh lebih jauh ke kiri dari minus dua. Jadi minus tujuh adalah jumlah yang lebih kecil. Angka menunjukkan seberapa jauh dari nol nilai duduk. Tanda menunjukkan sisi mana. Membaca dari kiri ke kanan memberikan terkecil ke terbesar. Jadi minus tujuh datang sebelum minus dua."
      ]
    },
    {
      "heading": "Menambahkan gerakan kanan, mengurangi gerakan kiri",
      "paragraphs": [
        "Tambahkan empat gerakan ke kiri empat langkah Tambahkan tiga gerakan ke kiri tiga Tambahkan tiga mengurangi tiga membatalkan gerakan ke kiri jadi itu mengirim Anda ke kanan tiga Operasi nama gerakan Tanda nama arah",
        "Jadi lima minus tiga adalah delapan, bukan dua. Utang tiga dibatalkan. Anda tidak lagi berutang tiga, jadi Anda lebih baik tiga. Posisi Anda naik dari lima menjadi delapan. Baca itu sebagai perjalanan. Mulai dari lima. Hapus gerakan tiga ke kiri. Anda mendarat di delapan. Periksa jawaban di garis. Itu menangkap slip umum pengurangan ukuran. Tanda-tanda menentukan jawaban, bukan ukuran."
      ]
    },
    {
      "heading": "Dua negatif memberikan positif",
      "paragraphs": [
        "Perkalian dengan angka negatif membalikkan arah. Dua negatif membalikkan dua kali. Itu membawa Anda kembali ke tempat Anda mulai. enam kali minus satu adalah minus enam. Aplikasi minus satu lagi dan Anda mendapatkan enam. Itulah mengapa dua negatif memberikan positif. Setiap faktor negatif membalikkan tanda. Dua membalikkan membatalkan. Pembagian mengikuti aturan yang sama. Pembagian bertanya berapa banyak kali pembagi memberikan hasil.",
        "Pola menunjukkan aturan tanpa menyatakan. Tahan faktor kedua pada minus tiga. Tiga kali minus tiga adalah minus sembilan. Dua kali minus tiga adalah negatif enam. Satu kali minus tiga adalah negative tiga. Sifar kali minus tiga adalah nol. Setiap kali faktor pertama jatuh dengan satu, hasil meningkat dengan tiga. Lanjutkan pola. Minus satu kali minus tiga adalah tiga. Minus dua kali minus tiga adalah enam. Langkah yang sama bekerja untuk setiap faktor negatif tetap. Jadi aturan tanda bukan kasus khusus."
      ]
    },
    {
      "heading": "Fraksi A juga bisa berada di bawah nol",
      "paragraphs": [
        "Sebuah pecahan adalah angka, jadi memiliki tempat di garis yang sama. Minus dua pertiga adalah dua pertiga dari langkah ke kiri nol. Minus tiga perempat adalah tiga perempat dari langkah ke kiri. Untuk mengurutkan mereka, gunakan penyebut umum. Minus dua persatu adalah minus delapan per dua belas. Minus tiga persatu adalah minus sembilan per dua belas.",
        "Empat operasi menggunakan aturan tanda yang sama, dengan aritmatika pecahan yang sudah Anda ketahui. Tambahkan atau kurangkan hanya setelah penyebut cocok. Minus dua pertiga ditambah seperempat adalah minus delapan per dua belas ditambah tiga per dua belas. Itu adalah minus lima per dua belas. Istilah negatif lebih besar dalam ukuran, jadi jawabannya tetap negatif. Untuk perkalian dan pembagian, tentukan tanda pertama. Kemudian bekerja dengan ukuran. Minus dua persatu dikalikan dengan minus setengah adalah positif satu pertiga. Minus tiga perempat dibagi dua perlima adalah minus tiga perempat dikalikan dengan lima perlima. Itu adalah minus delapan per lima belas. Sebuah pecahan negatif bukanlah jenis angka baru. Ini adalah aritmatika yang sama dengan arah."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.number-line",
      "body": "Garis bilangan menunjukkan 5 − (−3) = 8. Mengurangi −3 berarti bergerak 3 langkah ke kanan, sehingga dari 5 kita berakhir di 8.",
      "notation": "5 − (−3) = 8",
      "caption": "Mengurangi bilangan negatif sama dengan menambah kebalikannya. Arah geraknya berbalik dari kiri menjadi kanan, jadi hasilnya lebih besar.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": -2,
          "max": 9,
          "ticks": [
            {
              "value": 0,
              "label": "0"
            },
            {
              "value": 2,
              "label": "2"
            },
            {
              "value": 4,
              "label": "4"
            },
            {
              "value": 6,
              "label": "6"
            },
            {
              "value": 8,
              "label": "8"
            }
          ],
          "marks": [
            {
              "value": 5,
              "label": "5"
            },
            {
              "value": 8,
              "label": "8"
            }
          ],
          "jump": {
            "from": 5,
            "to": 8,
            "label": "+3"
          }
        },
        "caption": "Pintu-pintu yang ditampilkan pada panah menunjukkan hasil 5 − (−3). Tiga tempat ke kanan dari 5 tanah pada 8. Mengurangi negatif memberikan jawaban yang sama dengan menambahkan ukurannya. Tick menunjukkan arah itu. Jadi aturan adalah gerakan sepanjang garis."
      }
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "Garis bilangan menunjukkan urutan −9 < −4 < 0 < 2 dari kiri ke kanan. Pada garis bilangan, angka yang lebih kiri selalu lebih kecil.",
      "notation": "−9 < −4 < 0 < 2",
      "caption": "−9 paling jauh di kiri, jadi paling kecil. Angka yang lebih kanan selalu lebih besar."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Perhitungan menunjukkan (−2) × (−3) = 6. Dua faktor negatif saling membatalkan tanda, sehingga hasilnya positif, yaitu 6.",
      "notation": "(−2) × (−3) = 6",
      "caption": "Tanda ditentukan lebih dulu: negatif kali negatif menjadi positif. Besarnya hasil adalah 2 × 3 = 6."
    },
    {
      "id": "r4",
      "kind": "maths.expression",
      "body": "Menyamakan penyebut menunjukkan −2/3 = −8/12 dan −3/4 = −9/12. Karena −9/12 lebih kecil dari −8/12, maka −3/4 < −2/3.",
      "notation": "−2/3 = −8/12 −3/4 = −9/12 so −3/4 < −2/3",
      "caption": "Kedua pecahan berada di kiri nol. Di antara keduanya, −3/4 lebih jauh ke kiri, jadi −3/4 lebih kecil."
    },
    {
      "id": "r5",
      "kind": "maths.expression",
      "body": "Aturan pembagian pecahan menunjukkan −3/4 ÷ 2/5 = −(3/4 × 5/2). Membagi dengan 2/5 sama dengan mengalikan dengan 5/2, lalu tandanya negatif sehingga hasilnya −15/8.",
      "notation": "−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
      "caption": "Satu bilangan negatif membuat hasilnya negatif. Kalikan 3/4 dengan 5/2 untuk mendapat 15/8, lalu beri tanda minus."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Latihan 5 − (−3).",
      "steps": [
        {
          "move": "Mulailah di 5. Anda membatalkan gerakan 3 ke kiri.",
          "why": "Mengurangi negatif membatalkan pergerakan ke kiri. Perjalanan berbalik."
        },
        {
          "move": "Mengubah tiga kiri berarti tiga kanan.",
          "why": "Ukuran gerak tidak berubah, hanya arahnya yang terbalik."
        },
        {
          "move": "Tulis jawaban sebagai 8. Kemudian periksa dengan menambahkan: 8 + (−3) = 5.",
          "why": "Menambahkan negatif kembali mengembalikan nilai awal. Itu menunjukkan Anda membalik arah."
        }
      ],
      "answer": "8"
    },
    {
      "id": "w2",
      "prompt": "Berkerja (−2) × (−3) dengan melanjutkan pola, dan memeriksa tanda.",
      "steps": [
        {
          "move": "Tetaplah faktor kedua di minus tiga. Turunkan faktor pertama satu langkah pada suatu waktu. 3 × (−3) = −9. 2 × (−3)= −6. 1 × (−3) + −3. 0 × (−3)",
          "why": "Setiap baris adalah satu salinan kurang dari jumlah negatif yang sama. aritmatika memaksa pola. menjaga faktor kedua tetap membuat baris terakhir produk yang Anda butuhkan."
        },
        {
          "move": "Produk meningkat 3 setiap kali faktor pertama jatuh oleh 1.",
          "why": "Ukuran langkah adalah ukuran faktor kedua. Satu salinan lebih sedikit menghilangkan jumlah itu dari total negatif."
        },
        {
          "move": "Teruskan dua baris lagi. (−1) × (−3) = 3. Kemudian (−2) × (−3)=6. Periksa dengan 6 ÷ (−3) = −2.",
          "why": "Produk sekarang mengikuti aturan yang sama pada dua baris berturut-turut. Anda tidak beralih ke faktor kedua lainnya. pembagian mengembalikan faktor pertama dan mengkonfirmasi tanda. positif dibagi negatif adalah negatif."
        }
      ],
      "answer": "6"
    },
    {
      "id": "w3",
      "prompt": "Berlatih −2/3 + 1/4.",
      "steps": [
        {
          "move": "Tuliskan kedua pecahan di atas penyebut umum 12. −2/3 = −8/12 dan 1/4 = 3/12.",
          "why": "Sekarang Anda dapat menambahkan penghitung. setiap pecahan tetap memiliki nilai. Anda kalikan atas dan bawah dengan angka yang sama."
        },
        {
          "move": "Tambahkan penghitung yang ditandatangani. −8 + 3 = −5. Jadi jumlahnya adalah −5/12.",
          "why": "Istilah negatif lebih besar, jadi hasilnya tetap negatif. menambahkan tiga per dua belas ke minus delapan per dua belas bergerak ke kanan."
        },
        {
          "move": "Periksa garis. -2/3 adalah sekitar -0.67. Tambahkan 0.25 dan Anda bergerak ke kanan ke sekitar -0.42. Itu adalah -5/12.",
          "why": "Jawaban harus berada antara -2/3 dan 0. Anda hanya menambahkan seperempat positif. Minus lima per dua belas adalah sekitar -0.42, yang cocok."
        }
      ],
      "answer": "−5/12"
    },
    {
      "id": "w4",
      "prompt": "Berlatih −3/4 ÷ 2/5.",
      "steps": [
        {
          "move": "Pertama, pilih tanda. Ada satu nilai negatif, jadi kuotenya negatif.",
          "why": "Pembagian mengikuti aturan tanda yang sama dengan perkalian. Satu faktor negatif membalikkan tanda sekali."
        },
        {
          "move": "Pergantikan pembagian dengan 2/5 dengan perkalian dengan balasannya. balasannya adalah 5/2. Jadi cari 3/4 × 5/2.",
          "why": "Pembagian dengan pecahan bertanya berapa banyak yang cocok. perkalian dengan kebalikan memberikan jumlah yang sama. Tiga perempat dibagi dua perlima adalah tiga perempat kali lima setengah."
        },
        {
          "move": "Perkalikan ukuran. 3 × 5 = 15 dan 4 × 2 = 8. Jadi ukuran adalah 15/8.",
          "why": "Jawaban lebih besar dari tiga perempat. membagi dengan angka di bawah satu meningkatkan jumlahnya. Periksa: -15/8 × 2/5 = -30/40 = -3/4."
        }
      ],
      "answer": "−15/8 (atau −1 7/8)"
    },
    {
      "id": "w5",
      "prompt": "Yang mana yang lebih kecil, −3/4 atau −2/3?",
      "steps": [
        {
          "move": "Tuliskan kedua fraksi dengan penyebut 12. −3/4 = −9/12 dan −2/3 = −8/12.",
          "why": "Dalam satu unit, setiap unit memiliki jumlah yang sama, dan setiap unit memiliki jumlahnya yang sama."
        },
        {
          "move": "Bandingkan posisi. -9/12 adalah satu dua belas lebih kiri dari -8/12.",
          "why": "Pada garis angka, sebelah kiri lebih kecil. tanda negatif tidak membalikkan itu. Mereka menempatkan kedua nilai kiri dari nol."
        },
        {
          "move": "Jadi -3/4 lebih kecil. Periksa dengan desimal: -0.75 adalah kurang dari -0.666...",
          "why": "Cek desimal setuju dengan perbandingan pecahan. Kesimpulan tidak didasarkan pada satu notasi."
        }
      ],
      "answer": "−3/4"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Minus tujuh lebih besar dari minus dua, karena tujuh lebih besar dari dua.",
      "whyItFails": "Peraturan pada garis angka adalah tentang posisi, bukan jarak. Minus tujuh berada lebih kiri dari minus dua. Lebih kiri lebih kecil. Jadi membandingkan angka memberikan jawaban yang berlawanan. suhu minus tujuh lebih dingin dari minus dua. Anda dapat memeriksa itu.",
      "correction": "Perbandingan posisi, bukan angka. Tempatkan kedua angka di garis dan baca dari kiri ke kanan. Ketika tanda-tanda berbeda, negatif selalu lebih kecil. Ketika kedua digit negatif, angka yang lebih besar membuat angka yang lebih kecil.",
      "contrast": {
        "wrong": "−7 > −2, karena 7 lebih besar dari 2",
        "right": "−7 < −2, karena −7 lebih kiri dan tujuh derajat lebih dingin"
      }
    },
    {
      "id": "m2",
      "belief": "5 − (−3) = 2, karena pengurangan selalu membuat bilangan lebih kecil.",
      "whyItFails": "Pengurangan membuat angka lebih kecil hanya ketika Anda mengurangi jumlah positif. Mengurangi negatif menghilangkan utang. Jadi total meningkat dengan ukuran utang itu. Batalkan tiga utang dan peminjam lebih baik tiga. Posisi bergerak ke atas 8, bukan ke bawah ke 2.",
      "correction": "Tulis ulang setiap pengurangan negatif sebagai penjumlahan. 5 − (−3) menjadi 5 + 3. Kemudian arahnya jelas. Garis bilangan setuju dengan jawaban.",
      "contrast": {
        "wrong": "5 − (−3) = 2, karena pengurangan membuatnya lebih kecil",
        "right": "5 − (−3) = 8, karena menghapus utang 3 meninggalkan 3 lebih banyak dari sebelumnya"
      }
    },
    {
      "id": "m3",
      "belief": "−2/3 + 1/4 = −1/7, karena Anda menambahkan bagian atas dan bagian bawah.",
      "whyItFails": "Dalam tabel ini, kita akan menemukan bahwa jumlah yang dihitung adalah satu atau dua bagian.",
      "correction": "Carilah penyebut umum dulu. Kemudian tambahkan saja penghitung. Tanda bergerak dengan setiap penghitung. Jadi istilah negatif menambahkan −8 per dua belas, bukan +8 per dua belas.",
      "contrast": {
        "wrong": "−2/3 + 1/4 = −1/7",
        "right": "−2/3 + 1/4 = −5/12"
      }
    },
    {
      "id": "m4",
      "belief": "-3/4 ÷ 2/5 = -3/4 × 2/5, karena membagi dengan pecahan hanya berarti perkalian.",
      "whyItFails": "Pembagian dengan dua perlima bertanya berapa banyak dua perlima yang cocok dengan tiga perempat. Hasilnya lebih besar daripada dikalikan dengan dua perlima.",
      "correction": "Tetaplah pecahan pertama. ubah divisi menjadi perkalian. putar pecahan kedua. −3/4 × 5/2 = −15/8.",
      "contrast": {
        "wrong": "−3/4 ÷ 2/5 = −6/20",
        "right": "−3/4 ÷ 2/5 = −15/8"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tempatkan ini dalam urutan, terkecil pertama: −4, 2, −9, 0.",
      "hint": "Temukan di mana setiap nilai berada relatif terhadap nol sebelum membandingkan dua dari mereka.",
      "answer": "−9, −4, 0, 2",
      "feedback": {
        "correct": "Memesan dengan posisi di garis bukan dengan ukuran digit memberikan ini segera.",
        "incorrect": "Minus sembilan adalah paling jauh ke kiri, jadi itu datang pertama; digit hanya memberitahu Anda seberapa jauh dari nol setiap nilai berada."
      }
    },
    {
      "id": "p2",
      "prompt": "Latihan 3 − (−6).",
      "hint": "Mengurangi negatif membatalkan gerakan ke kiri, jadi posisi bergerak ke kanan.",
      "answer": "9, karena membatalkan gerakan ke kiri dari 6 dari 3 negara pada 9",
      "feedback": {
        "correct": "Tanda ganda membalik arah dan jawaban tumbuh, yang merupakan cek bahwa itu berhasil.",
        "incorrect": "Tiga dengan gerakan enam ke kiri dihapus perjalanan enam ke kanan, dan tiba pada sembilan."
      }
    },
    {
      "id": "p3",
      "prompt": "Berlatih (−4) × 5, dan memutuskan tanda sebelum Anda perkalian.",
      "hint": "Satu faktor negatif membalikkan tanda sekali; ukuran 4 dikalikan dengan 5.",
      "answer": "−20, karena satu faktor negatif membuat produk negatif",
      "feedback": {
        "correct": "Tanda itu ditentukan dari jumlah faktor negatif, bukan dari digit.",
        "incorrect": "Empat kali lima adalah dua puluh, dan satu faktor negatif membuat produk itu negatif, jadi jawabannya adalah - dua puluh."
      }
    },
    {
      "id": "p4",
      "prompt": "Tempatkan ini dalam urutan, terkecil pertama: −3/4, −1/2, −7/8.",
      "hint": "Tuliskan ketiga dengan denominator 8 sebelum membandingkannya.",
      "answer": "-7/8, −3/4, −1/2, karena dalam perempat delapan mereka adalah −7/8, −6/8 dan −4/8",
      "feedback": {
        "correct": "Pengarang umum mengubah perbandingan pecahan menjadi perbandingan posisi.",
        "incorrect": "Pada bagian kedelapan, nilai adalah −7/8, −6/8 dan −4/8. Yang paling negatif adalah paling jauh ke kiri, jadi itu datang pertama."
      }
    },
    {
      "id": "p5",
      "prompt": "Berlatih −1/2 + 3/4.",
      "hint": "Tuliskan kedua pecahan di atas 4, kemudian tambahkan penghitung yang ditandatangani.",
      "answer": "1/4, karena −2/4 + 3/4 = 1/4",
      "feedback": {
        "correct": "Pengutus umum membiarkan penghitung yang ditandatangani menggabungkan langsung.",
        "incorrect": "Minus setengah adalah minus dua perempat. Tambahkan tiga perempat menghasilkan satu perempat, yang masih positif tetapi lebih kecil dari tiga perempat."
      }
    },
    {
      "id": "p6",
      "prompt": "Latihan (−2/3) × (−3/5).",
      "hint": "Tentukan tanda dari jumlah faktor negatif sebelum dikalikan ukuran.",
      "answer": "2/5, karena dua faktor negatif memberikan hasil positif dan 6/15 menyederhanakan menjadi 2/5",
      "feedback": {
        "correct": "Kau memutuskan tanda dulu dan kemudian menyederhanakan ukuran.",
        "incorrect": "Dua faktor negatif membuat produk positif. perkalikan ukuran untuk mendapatkan 6/15, kemudian membagi atas dan bawah dengan 3 untuk mendapatkan 2/5."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Berlatih −6 + 9.",
      "modelAnswer": "3",
      "marking": [
        "Pindah sembilan tempat ke kanan dari minus enam daripada menambahkan ukuran terlepas dari tanda.",
        "Hasilnya adalah 3."
      ],
      "check": {
        "accepted": [
          "3",
          "+3"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang siswa menulis (−2) × (−3) = −6 dan mengatakan bahwa dua negatif selalu membuat negatif. Jelaskan apa yang salah dan berikan hasil yang benar.",
      "modelAnswer": "Setiap faktor negatif membalikkan arah, jadi dua faktor negatif membalikkannya dua kali dan hasilnya positif. Ukuran adalah dua kali tiga, yang merupakan enam, jadi hasilnya adalah 6 dan bukan minus enam. Memverifikasi dengan pembagian mengkonfirmasi hal ini: enam dibagi tiga adalah minus dua, yang mengembalikan faktor yang dikalikan. Pelajar telah menerapkan aturan untuk satu faktor negatif pada produk yang memiliki dua.",
      "marking": [
        "menyatakan bahwa setiap faktor negatif membalikkan tanda, jadi dua membalikkan membatalkan.",
        "Berikan produk sebagai 6 dengan ukuran dua kali tiga.",
        "Memeriksa jawaban dengan membagi, dan menamakan aturan yang terlalu banyak diterapkan oleh siswa."
      ]
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Tentukan −2/3 + 1/4. Tunjukkan sebutan umum.",
      "modelAnswer": "-2/3 = −8/12 dan 1/4 = 3/12, jadi −2/3 + 1/4 = −8/12 + 3/12 = −5/12.",
      "marking": [
        "Bagian (a): menulis −2/3 sebagai −8/12 (1 tanda).",
        "Bagian (b): menambahkan penghitung yang ditandatangani untuk mendapatkan −5 (1 tanda).",
        "Bagian (b): menulis jawaban sebagai −5/12 (1 tanda)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Apa yang menjadi numerator ketika -2/3 ditulis dengan denominator 12?",
            "marks": 1,
            "answer": -8,
            "explanation": "Mengganda penghitung dan penyebut dari -2/3 dengan 4 memberikan −8/12. Penghitung adalah −8; tanda negatif milik seluruh pecahan."
          },
          {
            "id": "b",
            "prompt": "Jadi, perbaiki −2/3 + 1/4. Beri jawaban Anda sebagai pecahan.",
            "marks": 2,
            "response": "short",
            "short": [
              {
                "id": "b1",
                "marks": 2,
                "label": "−5/12",
                "accept": [
                  "-5/12",
                  "−5/12"
                ]
              }
            ],
            "explanation": "-8/12 + 3/12 = −5/12. Istilah negatif lebih besar, jadi hasilnya masih negatif."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "structured",
      "prompt": "Cobalah -3/4 ÷ 2/5. Beri jawaban Anda sebagai pecahan atau bilangan campuran.",
      "modelAnswer": "−3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8 = −1 7/8.",
      "marking": [
        "Bagian (a): mengidentifikasi 5/2 yang saling berupa satu tanda.",
        "Bagian (b): perkalian 3/4 dengan 5/2 untuk mendapatkan 15/8 (1 nilai).",
        "Bagian (b): menerapkan tanda negatif, memberikan −15/8 atau −1 7/8 (1 tanda)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Apa yang merupakan kebalikan dari 2/5?",
            "marks": 1,
            "response": "short",
            "short": [
              {
                "id": "a1",
                "marks": 1,
                "label": "5/2",
                "accept": [
                  "5/2",
                  "5 / 2"
                ]
              }
            ],
            "explanation": "Kebalikan dari pecahan bertukar numerator dan penamaan: kebalikan dari 2/5 adalah 5/2."
          },
          {
            "id": "b",
            "prompt": "Oleh karena itu, perbaiki −3/4 ÷ 2/5.",
            "marks": 2,
            "response": "short",
            "short": [
              {
                "id": "b1",
                "marks": 2,
                "label": "−15/8",
                "accept": [
                  "-15/8",
                  "−15/8",
                  "-1 7/8",
                  "−1 7/8"
                ]
              }
            ],
            "explanation": "-3/4 × 5/2 = −15/8. Kuisien ini negatif karena ada satu nilai negatif, dan ukurannya lebih besar dari 3/4 karena dibagi dengan angka di bawah 1."
          }
        ]
      }
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Yang mana yang lebih kecil, -3/4 atau -2/3? Jelaskan menggunakan penyebut umum.",
      "modelAnswer": "-3/4 = −9/12 dan −2/3 = −8/12. Kedua belah kiri dari nol, dan −9/12 lebih jauh ke kiri dari −8/12, jadi −3/4 lebih kecil. Menulis kedua di atas 12 membuat perbandingan perbandingan jumlah dari potongan yang sama ukuran: −9 adalah kurang dari −8.",
      "marking": [
        "Menulis kedua pecahan dengan penamaan 12, atau penamaan umum lainnya (1 tanda).",
        "Kesimpulan bahwa −3/4 lebih kecil karena lebih jauh ke kiri (1 tanda)."
      ]
    },
    {
      "id": "a6",
      "kind": "short-answer",
      "prompt": "Perintah −4, 2, −9 dan 0 dari terkecil ke terbesar.",
      "modelAnswer": "−9, −4, 0, 2",
      "marking": [
        "Menempatkan angka negatif ke kiri nol dan mengurutkannya menurut posisi, sehingga −9 lebih kecil dari −4 meskipun 9 lebih besar dari 4.",
        "Berikan urutan lengkap −9, −4, 0, 2."
      ],
      "check": {
        "accepted": [
          "-9, -4, 0, 2",
          "−9, −4, 0, 2",
          "-9,-4,0,2",
          "−9,−4,0,2"
        ]
      }
    },
    {
      "id": "a7",
      "kind": "constructed-response",
      "prompt": "Tentukan 3 − (−6). Jelaskan mengapa jawabannya lebih besar dari 3. Periksa dengan menambahkan.",
      "modelAnswer": "3 − (−6) = 3 + 6 = 9. Mengurangi gerakan enam ke kiri menghilangkan gerakan ke kiri, yang sama dengan menggerakkan enam ke kanan. Jawaban lebih besar dari 3 karena titik awal bergerak ke arah positif. Cek adalah 9 + (−6) = 3, yang mengembalikan angka yang kita mulai dengan.",
      "marking": [
        "Menulis ulang pengurangan sebagai penjumlahan dari yang bertentangan, 3 + 6 (1 tanda).",
        "Memberikan jawaban 9 (1 poin).",
        "Menjelaskan perubahan arah: dengan menghapus gerakan ke kiri, hasilnya dipindahkan ke kanan (1 poin).",
        "Pemeriksaan dengan 9 + (−6) = 3 (1 tanda)."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Pada puncak gunung suhu adalah −7 °C dan di permukaan laut adalah 3 °C. Seorang murid mengatakan perbedaan adalah 4 °C, karena 7 − 3 = 4. Beri perbedaan yang benar dan jelaskan apa yang diwakili pengurangan.",
      "whyItTransfers": "Siswa harus memilih perbedaan yang ditandatangani daripada perbedaan ukuran, dan kemudian menafsirkan angka sebagai rentang pada garis.",
      "answer": "Perbedaan adalah 10 °C, karena 3 − (−7) = 10: dari puncak ke permukaan laut suhu naik sepuluh derajat, melintasi nol di jalan. Mengurangi 3 dari 7 mengukur jurang antara dua digit dan mengabaikan sisi nol puncak duduk di atas.",
      "marking": [
        "Berhasil 10 °C.",
        "Menulis pengurangan yang ditandatangani, 3 − (−7), bukan 7 − 3.",
        "Menjelaskan bahwa jarak melewati nol dan bahwa murid membandingkan ukuran bukan posisi."
      ]
    },
    {
      "id": "t2",
      "prompt": "Sebuah kapal selam berada di -3/4 km relatif terhadap permukaan laut dan turun 2/5 km lagi. Apa posisi baru? Jelaskan mengapa jawabannya lebih negatif daripada salah satu nilai awal.",
      "whyItTransfers": "Kedua kuantitas adalah pecahan negatif, dan operasi adalah penjumlahan dua gerakan ke kiri. Pelajar harus menemukan penyebut umum dan menjaga arah, bukan mengurangi ukuran karena satu nilai sudah negatif.",
      "answer": "Posisi baru adalah −23/20 km, atau −1 3/20 km: −3/4 − 2/5 = −15/20 − 8/20 = −23/20. Kedua gerakan ini ke bawah, sehingga posisi bergerak lebih ke kiri dan hasilnya lebih negatif daripada salah satu nilai awal.",
      "marking": [
        "Menulis kedua pecahan di atas 20 (atau penggambaran umum lainnya).",
        "Tambahkan penghitung yang ditandatangani untuk mendapatkan −23/20, atau −1 3/20 km.",
        "Menjelaskan bahwa dua gerakan ke bawah membuat posisi lebih negatif."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Latihan 4 − (−6).",
      "answer": "10, karena menghilangkan gerakan enam ke kiri dari empat negara pada sepuluh.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Periksa (−3) × (−4), dan katakan berapa banyak tanda yang diputar.",
      "answer": "12, karena dua faktor negatif membalikkan tanda dua kali.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Suhu naik dari -8 °C menjadi 3 °C. Periksa kenaikan dan tulis pengurangan yang menunjukkannya.",
      "answer": "Perubahan adalah 3 − (−8) = 11: mengurangi gerakan negatif membatalkannya, sehingga suhu melewati nol dan naik sebelas derajat secara total.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Berlatih −1/2 + 3/4.",
      "answer": "1/4, karena −2/4 + 3/4 = 1/4.",
      "when": "week-later"
    },
    {
      "id": "x5",
      "prompt": "Latihan (−2/3) × (−3/5).",
      "answer": "2/5, karena dua faktor negatif memberikan hasil positif dan 6/15 menyederhanakan menjadi 2/5.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Sebuah angka negatif adalah posisi kiri dari nol. Tanda mengatakan sisi mana. Angka mengatakan seberapa jauh.",
    "Kiri ke kanan pada garis adalah terkecil ke terbesar. Jadi minus tujuh adalah lebih kecil dari minus dua.",
    "Mengurangi negatif membatalkan pergerakan ke kiri. Itulah sebabnya 5 − (−3) = 8.",
    "Setiap faktor negatif membalikkan tanda sekali jadi dua negatif menghasilkan hasil positif.",
    "Perangkatannya sesuai dengan posisi setelah penyebut umum.",
    "Untuk membagi dengan pecahan, dikalikan dengan kesibukan."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap perjalanan diumumkan sebagai awal, arah dan akhir, sehingga pergerakan ke kiri terdengar sebagai arah bukan sebagai tanda minus sebelum angka."
    },
    {
      "need": "dyslexia",
      "alternative": "Tanda dan ukuran setiap angka dilabel secara terpisah dalam contoh yang digarap, jadi tanda minus tidak pernah dibaca sebagai tanda garis antara dua jumlah."
    },
    {
      "need": "motor",
      "alternative": "Jawaban ditik sebagai angka yang ditandatangani, jadi mengurutkan dan mengurangi negatif tidak pernah memerlukan menyeret penanda sepanjang garis."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice and assessments in this lesson are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for number.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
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
