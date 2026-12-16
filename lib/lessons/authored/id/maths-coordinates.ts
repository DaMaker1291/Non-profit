import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Koordinat
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "coordinates",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra and graphs: coordinates in all four quadrants, straight-line graphs, and the intersection of two lines",
    "level": "Key Stage 3 to GCSE Foundation",
    "note": "Scope cited against the published GCSE mathematics subject content. No specification, textbook or commercial lesson text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tulis dan baca pasangan yang tertib di salah satu dari empat kuadran. Ini termasuk koordinat negatif. Jelaskan mengapa urutan dua angka adalah bagian dari alamat.",
      "evidence": "Pelajar menempatkan (3, -2) tiga kanan dan dua ke bawah, membedakan dari (-3, 2) dan dari (2, 3), menamai kuadran, dan mengatakan bahwa koordinat nol berarti tidak ada gerakan di sepanjang sumbu itu."
    },
    {
      "statement": "Gunakan persamaan sebagai aturan. Buat tabel nilai. Merakit titik-titik dan bergabung dengan mereka. Perintah dengan penggantian apakah titik tertentu terletak di garis.",
      "evidence": "Untuk y = 2x + 1 siswa menghasilkan pasangan (-1, -1), (0, 1), (1, 3) dan (2, 5), dan menolak (2, 4) karena 2(2) + 1 = 5 bukan 4."
    },
    {
      "statement": "Perbedaan garis horizontal dari garis vertikal. Tanyakan koordinat mana yang memperbaiki persamaan. Baca di mana dua garis bertemu.",
      "evidence": "Siswa menggambarkan y = 3 sebagai horizontal pada ketinggian 3 dan x = -2 sebagai vertikal pada -2, memberikan persimpangan mereka sebagai (-2, 3), dan menjelaskan bahwa persimpangan adalah pasangan yang memenuhi kedua persamaan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "negatives"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Berlatih -3 + 5.",
        "answer": "2. mulai dari tiga titik kiri dari nol. gerakkan lima titik kanan. Anda berakhir dua titik kanan dari nol. Merancang koordinat negatif adalah gerakan yang sama di sepanjang sumbu.",
        "targets": [
          "negatives"
        ]
      },
      {
        "id": "d2",
        "question": "Berlatih 2 × (-3) + 1.",
        "answer": "-5. menggandakan tiga ke kiri menghasilkan enam ke kiri. menambahkan satu bergerak satu tempat kembali ke arah nol. Itulah persis bagaimana x negatif masuk ke y = 2x + 1.",
        "targets": [
          "negatives"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah kota ditempatkan di grid. Stasiun kereta api berada di pusat. Seorang teman mengirim pesan 'temui saya di (3, 2) '. Tiga blok timur dan dua blok utara adalah kafe. Dua blok timur dan tiga blok utara adalah kanal. Dua angka yang sama menamakan dua tempat yang berbeda. Koordinat adalah alamat. Urutan adalah bagian yang mengatakan jalan mana yang Anda belokkan terlebih dahulu.",
    "why": "Sebuah grid mengubah sepasang angka menjadi tempat. Itu mengubah persamaan menjadi seperangkat tempat. Itulah mengapa grafik berguna. Gambar itu bukan dekorasi. Itu berisi setiap pasangan yang mematuhi aturan. Tiga pertanyaan membuat setiap grafik berikutnya dapat dibaca. Apakah angka horisontal, dan mana yang vertikal? Apa artinya koordinat nol? Apa kuantitas persamaan yang diperbaiki? Seorang siswa yang dapat menjawab ketiga-tiga itu dapat menggambar titik. Pelajar itu dapat menguji apakah titik terletak di garis. Pelajar itu bisa mengetahui garis horisontal dari garis vertikal. Dan siswa itu dapat membaca di mana dua garis melintasi. Pergeseran sama dengan memecahkan dua persamaan sekaligus."
  },
  "explanation": [
    {
      "heading": "A pasangan adalah perjalanan: sepanjang pertama, kemudian ke atas",
      "paragraphs": [
        "Angka pertama dalam (x, y) adalah koordinat horizontal. Kedua adalah koordinat vertikal. Mulai pada asal (0, 0). Kemudian (3, -2) berarti pindah tiga tempat ke kanan dan dua tempat ke bawah. Urutan mengikuti alfabet: x sebelum y. Ini juga mengikuti cara referensi peta diucapkan. Timur datang sebelum utara. Sepanjang koridor datang sebelum naik tangga. Dua sumbu membagi bidang menjadi empat kuadran. Di kanan atas, kedua koordinat positif. Di kiri atas, x negatif dan y positif. Di kiri bawah, keduanya negatif. Di kanan bawah, x positif dan y negatif.",
        "Koordinat nol adalah informasi, bukan angka yang hilang. (0, 3) berarti tidak ada gerakan horizontal sama sekali. Jadi titik duduk di sumbu vertikal, tiga ke atas. (4, 0) berarti tidak ada gerakan vertikal, jadi itu duduk di sumbu horizontal, empat ke kanan. Itulah mengapa sumbu adalah garis x = 0 dan y = 0. Pertukaran dua angka mencerminkan titik di garis y = x. (2, 5) adalah dua kanan dan lima ke atas. (5, 2) adalah lima kanan dan dua ke atas. Mereka adalah tempat yang berbeda, kecuali dua angka sama. gradien atau jarak yang dibaca dari salah satu juga akan salah."
      ]
    },
    {
      "heading": "Persamaan adalah aturan untuk mana poin termasuk",
      "paragraphs": [
        "Y = 2x + 1 tidak menyebutkan nama gambar. Ia menyatakan hubungan. Pilih x, menggandakan, tambahkan satu. Hasilnya adalah y yang termasuk dengannya. Pilih x = -1, 0, 1 dan 2. Kemudian y = -1, 1, 3 dan 5. Jadi keempat pasangan memenuhi aturan. Mereka adalah (-1, -1, (0, 1), (1, 3) dan (2, 5).",
        "Sebuah titik terletak di garis tepat ketika dua koordinatnya memuaskan persamaan. Uji (2, 4). Substitusi x = 2: 2(2) + 1 = 5. titik y adalah 4. Jadi (2, 4) tidak berada di garis. Ini duduk satu unit di bawah (2, 5). Uji tidak opsional. Sebuah grafik yang dibaca dengan mata dapat menjadi satu persegi. Sebuah tabel dapat memegang gesekan, dan gambar kemudian menggambarnya dengan setia. Intercept adalah titik di mana x = 0. Di sini adalah (0, 1)."
      ]
    },
    {
      "heading": "Garis horizontal dan vertikal tetap satu koordinat",
      "paragraphs": [
        "Sebuah garis yang persamaanannya hanya berisi y tetapkan ketinggian. Setiap titik di y = 3 memiliki y = 3, tidak peduli xnya. Jadi (0, 3), (2, 3) dan (-1, 3) semuanya di atasnya. Garis berjalan secara horisontal. Garis yang persamaanannya hanya mengandung x tetapkan posisi horisontal. Setiap titik di x = -2 memiliki x = -2. Jadi (-2, 0), (-2, 3) dan (-2, -1) berada di atasnya.",
        "Pintu garis yang terbuat dari garis yang terbuat daripada garis yang terbuat dengan garis yang tidak sama. Pintu garis yang berupa garis yang terbuat oleh garis yang terbuat dan garis yang terbuat dalam garis yang terbuat secara garis yang sama."
      ]
    },
    {
      "heading": "A menyeberang adalah pasangan yang memenuhi kedua aturan",
      "paragraphs": [
        "Jika dua garis berlawanan, titik yang sama terletak pada kedua titik. Jadi koordinatnya memuaskan kedua persamaan sekaligus. Misalkan y = x + 3 dan y = 2x + 1 bertemu. Kemudian pada persimpangan x + 3 = 2x + 1. Itu memberikan x = 2, dan kemudian y = 5. titik (2, 5) memenuhi aturan pertama, karena 5 = 2 + 3.",
        "Sebuah grafik hanya jujur seperti sumbu-sumbu. Misalkan skala horizontal dan vertikal berbeda. Lalu garis dengan gradien 1 dapat terlihat lebih curam daripada garis dengan gradien 2. Sudut membaca gambar tidak dapat diandalkan. Koordinat membaca terhadap label masih. Selalu nama sumbu. Periksa skala sebelum Anda menggambarkan bentuk. Tes aritmatika menyelesaikan klaim tentang titik, garis atau persimpangan. Substitusi dan bandingkan. Itu bekerja apa pun gambar tampaknya menunjukkan."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Pasangan adalah perjalanan dari asal. angka pertama bergerak horisontal. angka kedua bergerak vertikal. Tanda-tanda mengatakan ke mana.",
      "notation": "(3, -2) = 3 right, 2 down · (-3, 2) = 3 left, 2 up · (0, -4) = no horizontal move, 4 down",
      "caption": "Berganti angka mengubah perjalanan. (3, -2) adalah kanan bawah dan (-3, 2) adalah kiri atas. Sifar berarti tidak ada gerakan di sepanjang sumbu itu. Itulah mengapa (0, -4) terletak di sumbu vertikal, bukan di kuadran.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "x",
          "yLabel": "y",
          "xMin": 0,
          "xMax": 4,
          "yMin": 0,
          "yMax": 5,
          "points": [
            {
              "x": 1,
              "y": 2
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 3,
              "y": 1
            }
          ]
        },
        "caption": "Pada grafik koordinat, titik (2, 4) berada di 2 pada sumbu x dan 4 pada sumbu y."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Sebuah persamaan memberikan satu y untuk setiap x. Sebuah tabel mengubah aturan menjadi titik. Sebuah titik hanya termasuk ketika pasangnya memenuhi aturan.",
      "notation": "y = 2x + 1 · x = -1, 0, 1, 2 · y = -1, 1, 3, 5 · test (2, 4): 2(2) + 1 = 5, not 4",
      "caption": "Titik (2, 5) berada di garis. Aturan menghasilkan 5 dari x = 2. (2, 4) adalah satu unit di bawahnya dan gagal dalam tes yang sama. Intercept (0, 1) adalah baris tabel di mana x = 0."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Sebuah garis yang persamaan hanya berisi y tetap tinggi. jadi itu horizontal. Sebuah garis yang persamaan berisi hanya x tetap posisi horizontal. jadi itu vertikal.",
      "notation": "y = 3: (0, 3), (2, 3), (-1, 3) · x = -2: (-2, 0), (-2, 3), (-2, -1) · intersection (-2, 3)",
      "caption": "Setiap titik di y = 3 memiliki ketinggian 3, apapun xnya. Itu membuat garis horizontal. Setiap titik di x = -2 memiliki x = -2, apapun ketinggian. Mereka bertemu sekali, pada (-2, 3). Itu adalah satu pasangan yang memuaskan keduanya."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Pergambarkan perjalanan ke setiap titik. Sebutkan tempat tempat masing-masing terletak.",
      "steps": [
        {
          "move": "Untuk A 3, -2), gerakkan 3 ke kanan dari asal. lalu gerakkan 2 ke bawah. A berada di kuadran kanan bawah.",
          "why": "Angka pertama horizontal dan yang kedua vertikal. minus pada 2 mengirim gerak vertikal ke bawah."
        },
        {
          "move": "Untuk B ((-3, 2), gerakkan 3 ke kiri dan kemudian 2 ke atas. B berada di kuadran kiri atas.",
          "why": "minus adalah koordinat x. Jadi ini hanya membalikkan gerakan horizontal. B bukan A dengan tanda-tanda berubah."
        },
        {
          "move": "Untuk C 0, -4), jangan bergerak horizontal. Pergi ke bawah 4. C terletak pada sumbu vertikal, bukan di kuadran.",
          "why": "Koordinat nol berarti titik tidak pernah meninggalkan sumbu itu. C berada di sumbu y karena x = 0."
        },
        {
          "move": "Periksa urutan. A adalah (3, -2), bukan (-2, 3). Membaca pasangan ke belakang akan menempatkan A di sebelah kiri atas, di mana B adalah.",
          "why": "Mengubah pasangan bukanlah sebuah slip kecil. Ini memindahkan titik ke kuadran yang berbeda. Katakan perjalanan dengan keras sebagai cek Anda: 'tiga kanan, dua ke bawah'."
        }
      ],
      "answer": "A adalah 3 kanan dan 2 ke bawah, di bawah kanan. B adalah 3 kiri dan 2 ke atas, di atas kiri. C adalah 4 ke bawah, di sumbu vertikal."
    },
    {
      "id": "w2",
      "prompt": "Isi tabel untuk y = 2x - 1. Gunakan x = -1, 0, 1 dan 2. Lukiskan titik dan bergabunglah mereka. Kemudian tentukan apakah (3, 4) terletak di garis.",
      "steps": [
        {
          "move": "Tukar setiap x. 2(-1) - 1 = -3. 2(0) - 1 = -1. 2(1) - 1 = 1. 2(2) - 1 = 3.",
          "why": "Tabel adalah aturan yang diterapkan empat kali. tangani negatif x terlebih dahulu. menggandakan -1 memberi -2, bukan +2, dan itu membuat baris pertama tetap benar."
        },
        {
          "move": "Pasangan ini adalah (-1, -3), (0, -1), (1, 1) dan (2, 3).",
          "why": "Setiap pasangan adalah (x, y), dalam urutan itu. Titik-titik adalah kolinear karena setiap langkah 1 dalam x menambahkan 2 ke y. Sebuah goyang akan berarti baris salah."
        },
        {
          "move": "Garis melintasi sumbu vertikal pada (0, -1). Itu adalah nilai y ketika x = 0.",
          "why": "Intercept adalah entri tabel, bukan fakta terpisah. persamaan dan tabel harus memberikan titik yang sama."
        },
        {
          "move": "Tes (3, 4). Substitusi x = 3 ke dalam aturan: 2(3) - 1 = 5. titik y adalah 4. Jadi (3, 4) tidak pada garis. (3, 5) adalah.",
          "why": "Sebuah titik hanya termasuk ketika kedua koordinat memenuhi persamaan. Substitusi adalah tes. Grafik yang dibaca dengan mata dapat dengan mudah menjadi satu persegi."
        }
      ],
      "answer": "Tabel: -3, -1, 1, 3 untuk x = -1, 0, 1, 2. Intercept (0, -1). (3, 4) tidak ada di garis. Aturan memberi 5 pada x = 3."
    },
    {
      "id": "w3",
      "prompt": "Pada satu grid, uraikan garis y = 3 dan x = -2. Beri titik pertemuan mereka.",
      "steps": [
        {
          "move": "y = 3 menetapkan ketinggian pada 3. titik seperti (0, 3), (2, 3) dan (-1, 3) semua memuaskan. Jadi garisnya horizontal.",
          "why": "Persamaan ini hanya berisi y, jadi x adalah bebas. Koordinat horizontal bebas dengan ketinggian tetap memberikan garis kiri-ke kanan."
        },
        {
          "move": "x = -2 menetapkan posisi horizontal pada -2. titik seperti (-2, 0), (-2, 3) dan (-2, -1) semua memuaskan. Jadi garis vertikal.",
          "why": "Di sini y bebas dan x ditempelkan. huruf dalam persamaan adalah koordinat yang tidak dapat berubah. Itu yang menentukan arah."
        },
        {
          "move": "Lalu, jika kita melihat bahwa x adalah -2 dan y adalah 3, maka kita akan melihat bahwa x adalah -2,3.",
          "why": "Sebuah titik di kedua garis harus mematuhi kedua persamaan sekaligus. Baca persimpangan dari gambar. Kemudian periksa dengan penggantian. Kedua rute memberikan jawaban yang sama."
        }
      ],
      "answer": "y = 3 adalah horizontal pada ketinggian 3. x = -2 adalah vertikal pada -2. Mereka bertemu pada (-2, 3)."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "(2, 5) dan (5, 2) menyebut titik yang sama.",
      "whyItFails": "Perintah adalah alamat. (2, 5) adalah dua kanan dan lima ke atas. (5, 2) adalah lima kanan dan dua ke atas. Bertukar pasangan mencerminkan titik di garis y = x. Jadi dua titik adalah tempat yang berbeda, kecuali angka-angka yang sama. Setiap pembacaan berikutnya dari gradien atau persimpangan mewarisi kesalahan.",
      "correction": "Katakan perjalanan dengan keras sebelum Anda melukis: 'dua kanan, lima ke atas'. Tulis x sebelum y setiap kali. Pada peta, gunakan timur sebelum utara. Jika titik terlihat salah, periksa urutannya terlebih dahulu. Kemudian periksa aritmatika.",
      "contrast": {
        "wrong": "(2, 5) dan (5, 2) adalah tempat yang sama",
        "right": "(2, 5) adalah 2 kanan dan 5 naik; (5, 2) adalah 5 kanan dan 2 naik"
      }
    },
    {
      "id": "m2",
      "belief": "(0, 3) terletak pada sumbu x, karena koordinat pertama adalah 0.",
      "whyItFails": "Sebuah nol x berarti tidak ada gerakan horizontal. Jadi titik tidak pernah meninggalkan sumbu vertikal. Ini adalah 3 ke atas, pada sumbu y. sumbu x adalah himpunan titik dengan y = 0, seperti (4, 0).",
      "correction": "Tanyakan koordinat mana yang tetap pada nol. Kemudian sebutlah sumbu lainnya. sumbu vertikal adalah x = 0. sumbu horizontal adalah y = 0. Lukiskan titik dan lihat sumbu yang duduk di atasnya. Jangan berpikir dari posisi angka dalam pasangan.",
      "contrast": {
        "wrong": "(0, 3) adalah pada sumbu x",
        "right": "(0, 3) adalah pada sumbu y; (3, 0) adalah pada sumbu x"
      }
    },
    {
      "id": "m3",
      "belief": "y = 3 adalah garis vertikal, karena persamaan dimulai dengan y.",
      "whyItFails": "Persamaan ini menetapkan y, yang merupakan ketinggian, untuk setiap titik. x bebas. Ketinggian tetap dengan posisi horizontal bebas menggambar garis horizontal. Garis x = 3 melakukan sebaliknya.",
      "correction": "Pilih dua titik yang memenuhi persamaan. Jika mereka berbagi y dan berbeda dalam x, garisnya horizontal. Jika mereka berbagi x dan berbeda dalam y, itu vertikal. Huruf yang ada adalah koordinat yang ditempel. Koordinat yang ditempel menentukan arah.",
      "contrast": {
        "wrong": "y = 3 adalah vertikal",
        "right": "y = 3 horizontal pada ketinggian 3; x = 3 vertikal pada ketinggian 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sebuah titik adalah 4 tempat kiri dan 3 tempat ke bawah dari asal. Tulis koordinatnya dan namakan kuadran yang terletak di dalamnya.",
      "hint": "Kiri adalah arah horizontal negatif dan ke bawah adalah arah vertikal negatif. Tulislah gerakan horizontal terlebih dahulu.",
      "answer": "Titiknya adalah (-4, -3). Kedua koordinatnya negatif, jadi terletak di kuadran kiri bawah, kuadran ketiga.",
      "feedback": {
        "correct": "Kau menjaga gerakan horizontal terlebih dahulu dan memberi arah kedua negatif, daripada memperlakukan tanda-tanda sebagai dekorasi.",
        "incorrect": "Kiri membuat x negatif dan ke bawah membuat y negatif, jadi pasangan adalah (-4, -3) dalam urutan itu. menulis (-3, -4) akan menjadi 3 kiri dan 4 ke bawah, titik yang berbeda."
      }
    },
    {
      "id": "p2",
      "prompt": "Isi tabel nilai untuk x = 0, 1 dan 2. Gunakan y = 3x - 2. Kemudian memutuskan apakah (2, 5) terletak di garis.",
      "hint": "Perbandingkan setiap x ke dalam aturan. Untuk bagian terakhir, bandingkan y yang dihasilkan aturan dengan y dalam pasangan, bukan hanya x.",
      "answer": "Tabel adalah y = -2, 1 dan 4 untuk x = 0, 1 dan 2. Pada x = 2 aturan memberikan 3(2) - 2 = 4, tetapi titik memiliki y = 5, jadi (2, 5) tidak di garis; (2, 4) adalah.",
      "feedback": {
        "correct": "Anda menggunakan aturan untuk menghasilkan tabel dan menggunakannya lagi untuk menguji titik, yang merupakan operasi yang sama dalam dua arah.",
        "incorrect": "Aturan memberi 4 ketika x = 2, bukan 5, jadi (2, 5) adalah satu unit di atas garis. Titik hanya berada di garis ketika aturan menghasilkan y dari x."
      }
    },
    {
      "id": "p3",
      "prompt": "Jelaskan garis y = -1 dan x = 4. Beri titik pertemuan mereka.",
      "hint": "Tanyakan koordinat mana yang memperbaiki setiap persamaan. Y tetap memberi garis horisontal; x tetap memberi garis vertikal.",
      "answer": "y = -1 adalah horizontal pada ketinggian -1; x = 4 adalah vertikal pada 4. Mereka bertemu pada (4, -1), satu pasangan yang x adalah 4 dan yang y adalah -1.",
      "feedback": {
        "correct": "Anda menamakan arah dari koordinat setiap persamaan tetap, kemudian menggabungkan dua nilai tetap untuk menemukan persimpangan.",
        "incorrect": "y = -1 menetapkan ketinggian, jadi itu horizontal; x = 4 menetapkan posisi horizontal, jadi itu vertikal."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Sebuah titik P adalah 2 tempat kiri dan 5 tempat ke atas dari asal. Tulis koordinat P. Sebutkan kuadrannya. Katakan mengapa (2, 5) adalah titik yang berbeda. Seorang siswa mengatakan (0, 3) terletak pada sumbu x. Koreksi mereka. Uji (4, 7) dengan penggantian di y = 2x - 1.",
      "modelAnswer": "P adalah (-2, 5), di kuadran kiri atas. (2, 5) adalah 2 kanan dan 5 ke atas. (-2, 5) adalah 2 kiri dan 5 ke atas . Tanda koordinat x bergerak titik di atas sumbu vertikal. Jadi keduanya adalah tempat yang berbeda. (0, 3) tidak memiliki gerakan horisontal. Jadi terletak di sumbu y, tiga ke atas. Sebuah titik pada sumbu x memiliki y = 0, seperti (3, 0). Sekarang uji (4, 7). Substitusi x = 4 menjadi y = 2x - 1: 2(4) - 1 = 7. Itu sama dengan titik y. Jadi (4, 7) benar-benar terletak di garis. Pemeriksaan koordinat sekaligus.",
      "marking": [
        "Menulis P sebagai (-2, 5) dan menamakan kuadran kiri atas, kedua.",
        "Menjelaskan bahwa tanda koordinat x, bukan hanya ukuran, membedakan (2, 5) dari (-2, 5).",
        "Membuat koreksi (0, 3) pada sumbu y dan memberikan contoh titik pada sumbu x dengan y = 0.",
        "Menggantikan x = 4 ke dalam aturan, mendapatkan 7, dan menyimpulkan bahwa (4, 7) adalah pada garis."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Sebuah titik adalah 3 tempat kanan dan 4 tempat ke bawah dari asal. Tulis koordinatnya.",
      "modelAnswer": "(3, -4)",
      "marking": [
        "Menulis gerakan horizontal pertama: 3.",
        "Menggunakan negatif untuk gerakan ke bawah: -4, memberikan (3, -4)."
      ],
      "check": {
        "accepted": [
          "(3, -4)",
          "(3,-4)",
          "3, -4",
          "3,-4"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Di mana garis x = -2 melintasi sumbu x? Beri koordinat penyeberangan.",
      "modelAnswer": "(-2, 0)",
      "marking": [
        "Menggunakan x = -2 untuk garis vertikal.",
        "Menggunakan y = 0 pada sumbu x, memberikan (-2, 0)."
      ],
      "check": {
        "accepted": [
          "(-2, 0)",
          "(-2,0)",
          "-2, 0",
          "-2,0"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Sebuah tabel memberikan y = 2x − 1. Nilai x adalah −1, 0, 1 dan 2. Lengkapkan tabel. Lukiskan titik-titik dan bergabunglah dengan mereka. Baca nilai y ketika x = 1.5. Jelaskan mengapa titik (2, 3) terletak di garis.",
      "modelAnswer": "Nilai y adalah −3, −1, 1 dan 3. Digariskan dan bergabung, mereka membentuk garis lurus. Pada x = 1.5 garis itu berada di tengah jalan. Ini antara y = 1 dan y = 3. Jadi y = 2. Titik (2, 3) terletak di garis. Mengganti x = 2 memberikan 2 × 2 − 1 = 3. Yang cocok dengan koordinat y.",
      "marking": [
        "Mengurangi tabel dengan −3, −1, 1 dan 3.",
        "Plots dan bergabung dengan titik, dan membaca y = 2 di x = 1.5.",
        "Menggantikan x = 2 menjadi y = 2x − 1 dan menunjukkan hasilnya adalah 3, jadi (2, 3) termasuk."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah aplikasi berjalan menunjukkan dua jalur lurus melintasi taman: jalur A adalah y = x + 3 dan jalur B adalah y = 2x + 1. Dua titik pemeriksaan ditandai pada (-2, 1) dan (2, 5). Tunjukkan bahwa kedua titik pemeriksaan terletak di jalur A. Tentukan mana yang juga terletak di jalur B. Carilah di mana jalur berselisih tanpa menggambarnya. Jelaskan apa artinya persimpangan. Katakan mengapa gambar bisa menyesatkan tentang tegangan.",
      "whyItTransfers": "Pelajaran ini menggambar tabel, menguji satu titik terhadap satu aturan, dan membaca satu penyeberangan. Di sini siswa harus menguji dua poin terhadap dua aturan, menggunakan titik bersama sebagai penyeberangan, memecahkan pasangan secara aljabar tanpa kisi, dan kemudian mempertimbangkan apa yang berarti solusi bersama dan apa yang dapat dan tidak dapat ditunjukkan skala terdistorsi. Aritmatika sudah akrab; keputusan tentang fakta yang sedang dibandingkan adalah baru.",
      "answer": "Untuk jalur A, (-2, 1) memberikan -2 + 3 = 1 dan (2, 5) memberi 2 + 3 = 5, jadi kedua titik pemeriksaan terletak di atasnya. Untuk jalur B, (-2, 1) memberi 2(-2) + 1 = -3, bukan 1, jadi tidak di B; (2, 5) memberi2(2) + 1 = 5, jadi itu. Pergeseran adalah titik yang memenuhi kedua aturan: x + 3 = 2x + 1, jadi x = 2 dan kemudian y = 5, yang merupakan (2, 5), titik pemeriksaan kedua jalur berbagi. titik pemeriksaan itu adalah solusi dari pasangan persamaan: itu adalah satu pasangan nilai yang membuat kedua pernyataan benar sekaligus. Membandingkan tegangan dengan mata tidak dapat diandalkan ketika sumbu-sumbu memiliki skala yang berbeda, karena langkah-langkah yang sama pada dua sumbu kemudian jarak yang berbeda di halaman; tetap membaca koordinat terhadap sudut, tetapi sudut yang jelas tidak benar.",
      "marking": [
        "Mengganti kedua titik pemeriksaan dengan y = x + 3 dan menunjukkan bahwa keduanya memenuhi itu.",
        "Tes kedua titik pemeriksaan dalam y = 2x + 1 dan mengidentifikasi (2, 5) sebagai satu di kedua jalur.",
        "Solves x + 3 = 2x + 1 untuk mendapatkan x = 2, kemudian y = 5, dan nama (2, 5) sebagai persimpangan.",
        "Menjelaskan bahwa penyeberangan adalah pasangan yang memuaskan kedua persamaan, dan bahwa skala sumbu yang tidak sama membuat ketinggian visual perbandingan yang tidak dapat diandalkan."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tuliskan koordinat titik 5 tempat kiri dan 2 tempat atas dari asal.",
      "answer": "(-5, 2): gerakan horizontal adalah negatif dan datang pertama, gerakan vertikal adalah positif dan datang kedua.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tentukan apakah (3, 8) terletak pada garis y = 3x - 1, menunjukkan penggantian.",
      "answer": "Mengganti x = 3 memberikan 3(3) - 1 = 8, yang sama dengan titik y, jadi (3, 8) adalah pada garis.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Jelaskan garis y = -2 dan x = 4, dan berikan titik pertemuan mereka.",
      "answer": "y = -2 menetapkan ketinggian, jadi horizontal pada -2; x = 4 menetapkan posisi horizontal, jadi vertikal pada 4. Mereka bertemu pada (4, -2).",
      "when": "month-later"
    }
  ],
  "summary": [
    "Pasangan adalah (x, y). Pindah secara horizontal pertama, kemudian secara vertikal. Urutan adalah alamat, dan bertukar angka memindahkan titik.",
    "Sebuah koordinat nol berarti tidak ada gerakan di sepanjang sumbu itu. sumbu vertikal adalah x = 0. sumbu horizontal adalah y = 0.",
    "Persamaan adalah aturan untuk mana titik-titik milik. Bangun tabel untuk melukis garis. Substitusi untuk memutuskan apakah titik tertentu ada di atasnya.",
    "Sebuah garis tetap y memberikan garis horizontal. x tetap memberikan garis vertikal. koordinat yang ditempel menentukan arah.",
    "Jika dua garis berlawanan, koordinat memuaskan kedua persamaan sekaligus."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap titik digambarkan sebagai arah dan jarak dalam kata-kata serta sepasang angka, dan setiap tabel ditulis sebagai daftar (x, y) pasangan dalam urutan, jadi tidak ada jawaban tergantung pada melihat kisi."
    },
    {
      "need": "low-vision",
      "alternative": "Koordinat dan persamaan ditetapkan dalam teks bacaan dengan ukuran yang dipilih oleh siswa. Gambar dalam rencana dijelaskan dengan captionnya, dan jawaban pelajaran ini nama titik dalam kata-kata serta simbol."
    },
    {
      "need": "dyslexia",
      "alternative": "Gerakan horizontal selalu dinyatakan sebelum gerak vertikal, dan aturan diterapkan dalam empat langkah bernomor pendek daripada tabel padat, sehingga pembaca dapat melacak satu operasi pada suatu waktu."
    },
    {
      "need": "colour-vision",
      "alternative": "Kuadran dan garis diberi nama oleh koordinat dan arah kata di atas kiri, horizontal pada ketinggian 3 tidak pernah dengan warna."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban praktek dan penilaian diketik. Tidak perlu menarik titik, menggambar garis atau mengklik grid untuk menunjukkan metode."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice, assessments and the two-path park transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for algebra and graphs.",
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
