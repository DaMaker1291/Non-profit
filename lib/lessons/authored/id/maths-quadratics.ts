import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Persamaan kuadrat
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "quadratics",
  "version": "1.1.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra: quadratic equations and graphs",
    "level": "Key Stage 4, GCSE Higher",
    "note": "Scope cited against the published GCSE mathematics subject content. No specification or textbook text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Solusi persamaan kuadrat dengan faktorisasi. Jelaskan mengapa produk setara dengan nol dibagi menjadi dua persamaan yang lebih sederhana.",
      "evidence": "Diberi x² ditambah lima x ditambah enam sama dengan nol, siswa menuliskan dua faktor, menetapkan setiap faktor menjadi nol, dan menjelaskan bahwa produk hanya dapat menjadi nol ketika setidaknya satu faktor adalah nol."
    },
    {
      "statement": "Pilih apakah kuadrat memiliki dua, satu atau tidak ada solusi nyata. Gunakan diskriminan untuk memutuskan. Link yang menghitung ke grafik.",
      "evidence": "Untuk x² minus empat x ditambah lima sama dengan nol, siswa menghitung diskriminan sebagai negatif empat, menyatakan bahwa tidak ada akar nyata, dan mengatakan parabola tidak melintasi sumbu x."
    },
    {
      "statement": "Mengubah bentuk atau situasi nyata menjadi kuadrat. Menolak solusi situasi tidak memungkinkan.",
      "evidence": "Untuk segi empat yang panjangnya lima sentimeter lebih dari lebarnya dan luasnya dua puluh empat sentimeter persegi, siswa membentuk x kali x ditambah lima sama dengan dua puluh empat, memecahkannya, dan menolak akar negatif karena panjang tidak dapat negatif."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "algebra-expand",
      "straight-lines"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Perluas (x + 2) ((x + 3).",
        "answer": "x² ditambah 5 x ditambah 6 setiap istilah dalam kurung pertama dikalikan setiap istilah dalam kedua kedua kedua istilah x kemudian digabungkan",
        "targets": [
          "algebra-expand"
        ]
      },
      {
        "id": "d2",
        "question": "Bagaimana grafik y sama dengan x² terlihat? Di mana ia melintasi sumbu x?",
        "answer": "Ini adalah kurva berbentuk U, disebut parabola. Titik terendahnya berada di asal. Ini menyentuh sumbu x di x sama dengan nol.",
        "targets": [
          "straight-lines",
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Taman persegi panjang lima meter lebih panjang dari lebarnya. luasnya dua puluh empat meter persegi. Anda bisa menebak lebarnya dan terus memeriksa. Ada cara yang lebih baik. sebut lebar x. luasnya x kali x ditambah lima. Tentukan itu sama dengan dua puluh empat. Persamaan yang Anda dapatkan adalah kuadrat. Solusinya memberikan satu lebar yang berhasil.",
    "why": "Sebuah kuadrat bukanlah rumus untuk diingat. Ini adalah hubungan antara dua kuantitas. Salah satunya tergantung pada kuadrat yang lain. Jadi grafiknya adalah kurva, bukan garis lurus. kurva dapat melintasi sumbu x dua kali, sekali, atau sama sekali. Perpindahan itu adalah solusi. Bentuk faktorisasi, kuadrat sempurna dan diskriminan semua membaca kurva yang sama. Setiap menjawab pertanyaan yang berbeda. Pelajaran ini mengajarkan apa yang masing-masing katakan kepada Anda. Kemudian metode yang belum Anda lihat masih menjadi masalah yang dapat Anda mulai."
  },
  "explanation": [
    {
      "heading": "Sebuah kuadrat menggambarkan kurva. akarnya di mana kurva bertemu sumbu",
      "paragraphs": [
        "Ekspresi kuadrat memiliki istilah x² sebagai pangkat tertinggi. Salah satu contohnya adalah x² ditambah lima x ditambah enam. Grafiknya adalah sebuah parabola. Itu adalah bentuk U halus. Itu terbuka ke atas ketika koefisien x² positif. Itu terbuka ke bawah ketika koefisien itu negatif. Koefisien adalah angka di depan huruf. Solusi persamaan adalah nilai x di mana kurva melintasi sumbu x. Di titik-titik itu ekspresi sama dengan nol. Nilai-nilai tersebut juga disebut akar. Sebuah kurva dapat melintasi dua kali, menyentuh sekali, atau melewatkan sumbu. Jadi, sebuah kuadrat dapat memiliki dua, satu atau tidak ada solusi nyata. Solusi nyata adalah nilai yang dapat Anda gambarkan di garis.",
        "Gambar itu memeriksa setiap jawaban aljabar. Jika faktorisasi memberikan dua akar, parabola harus melintasi pada dua nilai tersebut. Diskriminan adalah angka yang dibuat dari koefisien. itu adalah b² minus empat a c. Itu mengatakan berapa banyak akar nyata yang ada. Diskriminan negatif berarti kurva berada di atas sumbu atau di bawahnya. Jawaban yang tidak setuju dengan gambar bukanlah slip kecil. Salah satu dari dua deskripsi adalah salah. Ketidaksepakatan itu adalah informasi yang Anda butuhkan."
      ]
    },
    {
      "heading": "Faktorisasi bekerja karena produk adalah nol hanya ketika faktor adalah nol",
      "paragraphs": [
        "Fakta ini disebut sifat produk nol. Jika dua angka dikalikan menjadi nol, setidaknya salah satu dari mereka harus nol. Misalkan x ditambah dua kali x ditambah tiga sama dengan nol. Kemudian satu kurung harus nol. Entah x ditambah dua adalah nol, atau x ditambah tiga adalah nol. Itu memberi x sama dengan negatif dua atau x sama dengan negatif tiga. Langkah ini bukan tipuan dengan tanda sama. Ini adalah fakta tentang perkalian. Ini mengubah satu persamaan kuadrat menjadi dua persamaan linier.",
        "Faktorisasi menuliskan jumlah sebagai produk. Ini membalikkan perpanjangan, yang mengalikan kurung. Perpanjangan x ditambah dua kali x ditambah tiga. Anda mendapatkan x² ditambah lima x ditambah enam. Jadi kuadrat dapat ditulis kembali sebagai produk. Konstan dan koefisien tengahnya harus berasal dari pasangan yang sama. Konstan adalah angka tanpa huruf. Pasangan harus dikalikan dengan konstanta. Ini juga harus menambah koefisien x. Ketika koefisien x² tidak satu, pasangan harus memperhitungkan hal itu juga. Itulah mengapa menjabarkan faktor kembali tidak opsional. Ini adalah bagaimana Anda tahu mereka benar."
      ]
    },
    {
      "heading": "Mengisi kuadrat dan diskriminan menjawab pertanyaan yang berbeda",
      "paragraphs": [
        "Melengkapkan kuadrat menulis ulang kuadrat di sekitar titik putarnya. Titik putar adalah titik terendah atau tertinggi pada kurva. Ambil setengah dari koefisien x. Kuadratkan. Tambahkan dan kurangi, sehingga nilai tidak berubah. Sekarang x² ditambah enam x ditambah lima adalah x ditambah three² dikurangi empat. Kurung menunjukkan nilai terkecil. Ini adalah negatif empat, pada x sama dengan negatif tiga. Titik itu disebut puncak. A maksimum adalah nilai tertinggi. A minimum adalah yang terendah. Gunakan bentuk ini ketika pertanyaan meminta maksimum atau minimum. Ia juga menjawab titik putar. Garis vertikal melalui titik putar adalah sumbu simetri.",
        "Diskriminan memberi tahu Anda berapa banyak akar nyata yang ada. Anda tidak perlu menemukannya. Ini adalah b² minus empat a c, jumlah yang sama dengan sebelumnya. Akar persegi dari angka adalah nilai yang kuadrat dengannya. Nilai positif memberi dua akar. Nol memberi satu akar berulang. Akar berulang adalah satu nilai yang digunakan dua kali. Nilai negatif tidak memberikan akar nyata. Ini adalah pemeriksaan pada grafik dan pada faktorisasi. Ini bukan pengganti keduanya. Seorang siswa yang tahu ketiga bentuk dapat memilih yang dibutuhkan pertanyaan. Mereka tidak perlu menggunakan satu-satunya metode yang mereka ingat."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Pada bentuk kuadrat yang sama, dua angka dikalikan menjadi enam dan ditambah menjadi lima.",
      "notation": "x² + 5x + 6 = (x + 2)(x + 3)",
      "caption": "Jika kita menjabarkan sisi kanan, kita akan mengembalikan sisi kiri dengan tepat. akar adalah nilai yang membuat kurung nol. jadi akar adalah negatif dua dan negatif tiga. mereka tidak positif dua dan positif tiga.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "x",
          "yLabel": "y",
          "xMin": -3,
          "xMax": 3,
          "yMin": -1,
          "yMax": 5,
          "points": [
            {
              "x": -2,
              "y": 4
            },
            {
              "x": -1,
              "y": 1
            },
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 1,
              "y": 1
            },
            {
              "x": 2,
              "y": 4
            }
          ]
        },
        "caption": "Grafik y = x² adalah parabola; titik puncaknya (0, 0) dan sumbu y adalah sumbu simetrinya."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Perkembangan mengalikan setiap istilah dalam satu kelompok dengan setiap istilah di yang lain. empat produk adalah x², dua x, tiga x dan enam. Dua istilah x menggabungkan menjadi istilah tengah.",
      "notation": "(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6",
      "caption": "Setiap istilah dalam kelompok pertama memenuhi setiap istilah dalam kelompok kedua. empat produk adalah x², dua x, tiga x dan enam. Dua istilah x adalah produk yang berbeda yang kebetulan menambahkan. Itulah mengapa koefisien tengah adalah lima."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Diskriminan adalah bagian di bawah akar kuadrat dalam rumus kuadrat. Tanda-tanda itu menentukan berapa kali parabola bertemu dengan sumbu x.",
      "notation": "x = (−b ± √(b² − 4ac)) / 2a · Δ = b² − 4ac",
      "caption": "Sebuah diskriminan positif memberikan dua akar nyata. Nol memberikan satu akar berulang. Diskriminan negatif tidak memberikan akar nyata. Rumusnya masih berfungsi. Tapi akar persegi dari bilangan negatif tidak nyata."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Solusi x² + 5x + 6 = 0 dengan faktorisasi.",
      "steps": [
        {
          "move": "Cari dua angka. Mereka harus dikalikan dengan enam dan ditambah dengan lima. Ini adalah dua dan tiga.",
          "why": "Konstan adalah hasil dari dua angka dalam kurung. Koefisien x adalah jumlahnya. Periksa kedua kondisi sebelum Anda menulis kurung. Itu menghentikan pasangan yang hanya cocok dengan salah satu dari mereka."
        },
        {
          "move": "Tulis kuadrat sebagai (x + 2)(x + 3) = 0.",
          "why": "Perkembangan kembali x² ditambah 5 x ditambah 6 jadi bentuk faktorisasi sama. persamaan tidak berubah hanya cara ditulisnya saja."
        },
        {
          "move": "Gunakan sifat produk nol. Ambil x + 2 = 0. Ambil x + 3 = 0. Jadi x = -2 atau x = −3.",
          "why": "Sebuah produk adalah nol hanya ketika satu faktor adalah nol. Jadi setiap kurung memberikan persamaan linier. Solusi kedua memberi kedua akar. Akar adalah negatif karena setiap kurung ditetapkan pada nol."
        }
      ],
      "answer": "x = −2 atau x = −3"
    },
    {
      "id": "w2",
      "prompt": "Sebuah segi empat lebih panjang 5 cm dari lebarnya. luasnya 24 cm persegi. Cari lebarnya.",
      "steps": [
        {
          "move": "Biar lebarnya x. Panjangnya x + 5. Tuliskan persamaan luas x(x + 5) = 24.",
          "why": "Area adalah lebar kali panjang. Sebutkan lebar terlebih dahulu. Kemudian panjangnya dapat ditulis dari variabel yang sama. Jadi persamaan memiliki satu yang tidak diketahui, bukan dua."
        },
        {
          "move": "Perluas dan reorganisir: x² + 5x − 24 = 0. Kemudian faktorisasi sebagai (x + 8)(x − 3) = 0.",
          "why": "Persamaan harus sama dengan nol pertama. hanya kemudian Anda dapat menggunakan sifat produk nol. delapan dan negatif tiga dikalikan menjadi negatif dua puluh empat. Mereka juga menambahkan lima."
        },
        {
          "move": "Solusi faktor: x = −8 atau x = 3. menolak −8. lebar tidak dapat negatif. Jadi lebar adalah 3 cm.",
          "why": "Kedua nilai memecahkan aljabar. Hanya satu yang menggambarkan persegi panjang ini. Memverifikasi jawaban terhadap situasi adalah bagian dari memecahkan masalah yang dimodelkan. Ini bukan tambahan opsional."
        }
      ],
      "answer": "Jaraknya adalah 3 cm, jadi panjangnya adalah 8 cm."
    },
    {
      "id": "w3",
      "prompt": "Untuk x² − 6x + 10 = 0, gunakan discriminant. Katakan berapa banyak akar nyata ada. Jelaskan apa artinya pada grafik.",
      "steps": [
        {
          "move": "Tuliskan a = 1, b = −6 dan c = 10. Kemudian ganti dengan b² − 4ac.",
          "why": "Diskriminan hanya bekerja dalam bentuk ax² + bx + c = 0. Baca koefisien pertama, dengan tanda-tanda mereka. Itu menghentikan kesalahan tanda sebelum dimulai. di sini b adalah negatif enam, bukan enam."
        },
        {
          "move": "Menghitung Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.",
          "why": "Sebuah diskriminan negatif menempatkan angka negatif di bawah akar kuadrat. Tidak ada bilangan real kuadrat ke −4. Jadi rumus tidak dapat memberikan akar nyata."
        },
        {
          "move": "Jadi tidak ada akar nyata. Parabola tidak melintasi sumbu x. Puncaknya berada di atas sumbu.",
          "why": "Tanda diskriminan menunjukkan jumlah titik potong. Positif memberi dua. Nol memberi satu. Negatif tidak memberi titik potong. Kuadrat sempurna yang dilengkapi membuat fakta yang sama terlihat. Bentuknya adalah (x − 3)² + 1. Nilai terkecilnya adalah 1, pada x = 3."
        }
      ],
      "answer": "Tidak ada akar nyata, karena discriminant adalah −4. Parabola tidak melintasi sumbu x."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Jika (x + 2)(x + 3) = 6, maka x + 2 = 6. atau x + 3 = 6.",
      "whyItFails": "Properti produk nol membutuhkan produk nol. 6 memiliki banyak pasangan faktor. Jadi produk dari 6 tidak memaksa salah satu kurung untuk sama dengan enam. Perbaiki persamaan terlebih dahulu. Satu sisi harus nol sebelum Anda membagi faktor.",
      "correction": "Pindahkan setiap istilah ke satu sisi pertama. Perluas dan menyederhanakan. Kemudian faktorkan ekspresi yang sama dengan nol. Hanya kemudian mengatur setiap faktor menjadi nol.",
      "contrast": {
        "wrong": "(x + 2)(x + 3) = 6, jadi x = 4 atau x = 3",
        "right": "x² + 5x + 6 = 6 x² + 5x = 0 ZXXXXX + 5 = 0 x = 0 x = −5 ZXQZ"
      }
    },
    {
      "id": "m2",
      "belief": "Akar dari (x + 2)(x + 3) = 0 adalah dua dan tiga.",
      "whyItFails": "Sebuah akar adalah nilai yang membuat kurung nol. kurung x ditambah dua adalah nol ketika x adalah negatif dua. Ini bukan nol ketika x adalah positif dua. Membaca angka di dalam kurung sebagai akar membalikkan setiap tanda.",
      "correction": "Tentukan setiap kurung setara dengan nol. Solusi persamaan kecil itu. Akar memiliki tanda yang berlawanan dengan angka di kurung.",
      "contrast": {
        "wrong": "akarnya adalah 2 dan 3",
        "right": "x + 2 = 0 x = −2 x + 3 = 0 x = −3"
      }
    },
    {
      "id": "m3",
      "belief": "Jadi jawaban dengan satu akar harus tidak lengkap.",
      "whyItFails": "Akar yang berulang masih satu nilai. Diskriminan negatif tidak memberikan akar yang sebenarnya sama sekali. Jumlah solusi nyata adalah properti kurva. Ini bukan aturan bahwa setiap kuadrat memberikan dua angka yang berbeda.",
      "correction": "Gunakan diskriminan atau grafik dulu. Tentukan berapa banyak akar nyata yang ada. Jika diskriminan adalah nol, katakan ada satu akar berulang. Jika negatif, katakan tidak ada akar nyata.",
      "contrast": {
        "wrong": "Setiap kuadrat memiliki dua akar yang berbeda",
        "right": "x² − 4x + 4 = (x − 2)² memiliki satu akar berulang, x = 2)"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Faktorisasi dan memecahkan x² + 7x + 12 = 0.",
      "hint": "Cari dua angka yang dikalikan dengan dua belas dan tambahkan ke tujuh. Tuliskan ikatan pertama, lalu atur setiap ikatan menjadi nol.",
      "answer": "(x + 3)(x + 4) = 0, jadi x = −3 atau x = −4.",
      "feedback": {
        "correct": "Tiga dan empat dikalikan menjadi dua belas dan menambahkan tujuh, dan mengatur setiap kurung menjadi nol memberikan dua akar negatif.",
        "incorrect": "Periksa kedua kondisi: pasangan harus dikalikan menjadi dua belas dan menambahkan menjadi tujuh. Kemudian ingat bahwa kurung setara dengan nol memberikan tanda yang berlawanan untuk x."
      }
    },
    {
      "id": "p2",
      "prompt": "Solusi x² − 4x = 0.",
      "hint": "Ada faktor umum dari x dalam kedua istilah.",
      "answer": "X(x − 4) = 0, jadi x = 0 atau x = 4.",
      "feedback": {
        "correct": "Mengurangi faktor umum memberikan produk sama dengan nol, jadi satu akar adalah nol dan yang lain berasal dari x minus empat sama dengan nol.",
        "incorrect": "Jangan membagi kedua sisi dengan x: itu kehilangan solusi x sama dengan nol. Faktorisasi sebagai gantinya, sehingga kedua faktor tetap terlihat."
      }
    },
    {
      "id": "p3",
      "prompt": "Tinggi bola A dalam meter setelah t detik adalah h = 12t − 5t². Kapan ia kembali ke tanah?",
      "hint": "Tanah adalah h = 0. Faktorkan sisi kanan dengan mengambil t, kemudian memecahkan kedua faktor.",
      "answer": "t(12 − 5t) = 0, jadi t = 0 atau t = 2.4 detik.",
      "feedback": {
        "correct": "Dua solusi adalah waktu peluncuran dan waktu pendaratan. Pertanyaan bertanya kapan ia kembali, jadi solusi non-nol adalah 2,4 detik.",
        "incorrect": "Kedua solusi valid secara matematis, tapi t sama dengan nol adalah peluncuran."
      }
    },
    {
      "id": "p4",
      "prompt": "Gunakan diskriminan pada 2x² + 3x + 5 = 0. Berapa banyak akar yang sebenarnya ada? Jangan memecahkan persamaan.",
      "hint": "Identifikasi a = 2, b = 3 dan c = 5. Hitung b² − 4ac dan baca tandaannya; jangan mengambil akar persegi.",
      "answer": "Δ = 3² − 4(2)(5) = 9 − 40 = −31 Karena diskriminan negatif, tidak ada akar yang nyata.",
      "feedback": {
        "correct": "Anda menggunakan discriminant sebagai hitungan akar nyata: negatif berarti parabola tidak pernah melintasi sumbu x, jadi tidak ada nilai nyata dari x membuat ekspresi nol.",
        "incorrect": "Periksa penggantian sebelum menafsirkan tanda: b² = 9 dan 4ac = 4 × 2 × 5 = 40, jadi Δ = −31. Diskriminan negatif berarti tidak ada akar nyata; itu tidak berarti akar negatif."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "0 adalah spesial. (x + 2) x + 3) = 0 memberikan x = −2 atau x = −3. 6 bukan nol. Jadi (x + 2)",
      "modelAnswer": "Sifar adalah sesuatu yang istimewa. Satu hasil dari dua bilangan adalah nol hanya ketika setidaknya satu bilangan adalah nol. Jadi setiap kelompok dapat diatur menjadi nol. Itu memberi x = -2 atau x = −3. enam bukan nol. Banyak pasangan bilangan berlipat ganda menjadi enam. Jadi tidak ada kelompok yang dipaksa untuk sama dengan enam. Persamaan dengan enam harus diatur ulang menjadi sama dengan nol. Hanya kemudian faktor-faktornya dapat dibagi.",
      "marking": [
        "menyatakan sifat produk nol: produk adalah nol hanya jika faktor adalah nol.",
        "Menggunakannya dengan benar pada persamaan sama dengan nol dan mendapatkan kedua akar negatif.",
        "Menjelaskan bahwa produk non-nol tidak memaksa salah satu faktor untuk setara dengan produk tersebut.",
        "Mengakui bahwa persamaan kedua harus diatur kembali ke nol sebelum faktorisasi."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Solusi x² − 7x + 10 = 0.",
      "modelAnswer": "x = 2 atau x = 5",
      "marking": [
        "Faktorisasi sebagai (x − 2)(x − 5) = 0.",
        "Mengubah setiap faktor menjadi nol dan memberikan kedua akar."
      ],
      "check": {
        "accepted": [
          "x = 2 atau x = 5",
          "x=2 or x=5",
          "2 or 5",
          "2, 5",
          "x = 2 or x = 5"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Berapa banyak akar asli x² − 4x + 5 = 0 memiliki? Gunakan pembeda.",
      "modelAnswer": "Tidak ada akar yang sebenarnya",
      "marking": [
        "Mengganti a = 1, b = −4 dan c = 5 menjadi b² − 4ac.",
        "Mengartikan diskriminan negatif sebagai tidak ada akar nyata."
      ],
      "check": {
        "accepted": [
          "no real roots",
          "0 real roots",
          "zero real roots"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Grafik y = x² − 5x + 6 adalah sebuah parabola. Katakan dua intercept x-nya. Gunakan diskriminan untuk mengkonfirmasi dua akar nyata. Beri persamaan sumbu simetri.",
      "modelAnswer": "Faktorisasi memberi (x − 2)(x − 3). Jadi x-intercept adalah x = 2 dan x = 3. Diskriminan adalah b² − 4ac = 25 − 24 = 1. Ini positif, jadi ada dua akar nyata yang berbeda. Parabola melintasi sumbu x dua kali. sumbu simetri adalah setengah jalan antara akar. Itu adalah x = (2 + 3) / 2 = 2.5.",
      "marking": [
        "Faktorisasi atau dengan cara lain menemukan dua intercept x 2 dan 3.",
        "Menghitung diskriminan sebagai 1 dan membaca nilai positif sebagai dua akar nyata.",
        "Memberikan sumbu simetri x = 2.5, setengah jalan antara akar."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Sebuah jalur persegi panjang 2 meter lebih panjang dari lebarnya. luasnya 35 meter persegi. Bentuk persamaan kuadrat dan menyelesaikannya. Katakan lebarnya. Jelaskan mengapa satu solusi ditolak.",
      "modelAnswer": "Misalkan lebarnya x meter. Maka panjangnya x + 2 meter. Jadi x(x + 2) = 35, yang memberi x² + 2x − 35 = 0. Dengan pemfaktoran didapat (x + 7)(x − 5) = 0. Jadi x = −7 atau x = 5. Lebar tidak boleh negatif. Jadi lebarnya 5 m dan panjangnya 7 m. Periksa: 5 × 7 = 35 meter persegi.",
      "marking": [
        "Menentukan lebar sebagai x dan menulis panjang sebagai x + 2, kemudian membentuk x(x + 2) = 35.",
        "Mengubah menjadi x² + 2x − 35 = 0 dan faktorisasi dengan benar sebagai (x + 7)(x − 5).",
        "Dapatkan akar dan menolak −7 dengan alasan tentang lebar fisik.",
        "Mengatakan lebar sebagai 5 m dan memeriksa area."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah panggung persegi panjang tiga meter lebih panjang dari lebarnya. Aturan keselamatan mengatakan luasnya harus setidaknya empat puluh meter persegi. Temukan lebar bilangan bulat terkecil yang memenuhi aturan. Jelaskan mengapa akar negatif ditolak.",
      "whyItTransfers": "Seting adalah batasan desain bukan persamaan buku teks, dan ketidaksetaraan mengubah apa yang dianggap sebagai jawaban yang dapat diterima.",
      "answer": "Biar lebarnya x, jadi x(x + 3) setidaknya 40. Persamaan batas x² + 3x − 40 = 0 dikfaktorkan sebagai (x + 8) ((x − 5) = 0, sehingga x = 5 atau x = −8. Lebar bilangan bulat terkecil yang memenuhi aturan adalah 5 m; akar negatif ditolak karena lebar tidak dapat negatif.",
      "marking": [
        "Membentuk ekspresi area x ((x + 3) dan menetapkan persamaan ketidaksetaraan atau batas.",
        "Solusikan kuadrat dengan benar dan mendapatkan 5 dan −8.",
        "Menolak −8 dengan alasan tentang lebar fisik.",
        "Pilih 5 sebagai lebar bilangan bulat terkecil yang memenuhi aturan area."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Faktorisasi dan memecahkan x² + 8x + 15 = 0.",
      "answer": "(x + 3)(x + 5) = 0, jadi x = −3 atau x = −5.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Apa yang dikatakan oleh diskriminan negatif tentang grafik kuadrat?",
      "answer": "Parabola tidak melintasi sumbu x, jadi persamaan tidak memiliki akar nyata.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Sebuah segi empat memiliki lebar x dan panjang x + 4. luasnya adalah 21. Bentuk dan memecahkan persamaan, dan jelaskan mengapa satu akar ditolak.",
      "answer": "x² + 4x − 21 = 0, jadi (x + 7)(x − 3) = 0 dan x = 3 atau x = −7. Lebarnya harus positif, jadi x = 3 dan panjangnya adalah 7.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Akar dari kuadrat adalah di mana parabola bertemu sumbu x.",
    "Faktorisasi mengubah suatu produk yang sama dengan nol menjadi dua persamaan linier.",
    "Mengisi kuadrat menunjukkan titik balik. Diskriminan memberi tahu Anda berapa banyak akar yang ada.",
    "Dalam masalah yang dimodelkan, selesaikan aljabar. Kemudian menolak akar apapun yang tidak dapat diizinkan situasi."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap ekspresi diumumkan dalam kata-kata serta simbol, dengan ikatan yang diberi nama, dan akar grafik digambarkan sebagai nilai pada sumbu x."
    },
    {
      "need": "dyslexia",
      "alternative": "Setiap contoh yang bekerja mengikuti tiga gerakan yang sama yang diberi label menemukan pasangan, menulis faktor, mengatur setiap faktor menjadi nol sehingga struktur dapat diprediksi sementara angka berubah."
    },
    {
      "need": "colour-vision",
      "alternative": "Wilayah model area diberi label dengan ekspresi mereka serta berbayar, sehingga tidak ada bagian yang tergantung pada warna."
    },
    {
      "need": "motor",
      "alternative": "Pelajaran membutuhkan ketik atau memilih, bukan menyeret; model area dan grafik dapat dibaca tanpa interaksi."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice and assessments are original to OpenMind."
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
      "authoredAt": "2026-11-07",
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
