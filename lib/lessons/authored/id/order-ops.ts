import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Urutan operasi
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "order-ops",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: urutan operasi, tanda kurung dan pangkat",
    "level": "Tahap Kunci 2 hingga Tahap Kunci 3",
    "note": "Ungkapan obyektif terhadap konten subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Kerjakan ekspresi dengan beberapa operasi. Katakan mengapa perkalian berjalan sebelum penjumlahan.",
      "evidence": "Pelajar bekerja 2 + 3 × 4 sebagai 14 dan mengatakan bahwa produk adalah satu jumlah dua belas yang ditambahkan dua, daripada membaca tiga sebagai nomor terpisah untuk ditambahkan."
    },
    {
      "statement": "Gunakan urutan operasi, termasuk ikatan. perkalian dan pembagian memiliki peringkat yang sama, jadi bekerja dari kiri ke kanan.",
      "evidence": "Pelajar menilai 12 ÷ 3 × 2 sebagai 8, bukan 2, dan mengatakan bahwa divisi berjalan pertama karena berdiri ke kiri di peringkat yang sama."
    },
    {
      "statement": "Tambahkan ikatan ke ekspresi sehingga mengambil nilai yang dibutuhkan.",
      "evidence": "Pelajar mengibarkan 3 + 4 × 5 sebagai (3 + 4) × 5 untuk membuat 35, dan dapat mengatakan mengapa bentuk yang tidak dikibarkan memberikan 23 sebagai gantinya."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "multiplication"
    ],
    "check": [
      {
        "id": "o1",
        "question": "Apa itu 3 × 4, dan berapa banyak kelompok 3 itu?",
        "answer": "Dua belas, terdiri dari empat kelompok tiga.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "o2",
        "question": "Di 156, berapa nilai 5?",
        "answer": "Lima puluh, karena itu berada di kolom sepuluh.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Dua orang membaca tiga angka yang sama. Satu mendapatkan dua puluh. yang lain mendapatkan empat belas. Tak satu pun membuat slip aritmatika. Mereka tidak setuju tentang operasi mana yang pertama. Ekspresi tertulis tidak memiliki nada suara untuk menyelesaikannya.",
    "why": "Jadi kita menggunakan urutan yang disepakati. Ini disebut urutan operasi. Ini diterbitkan, dan semua orang membagikannya. Tugasnya adalah membuat ekspresi berarti satu hal. Urutan tidak sewenang-wenang. Perkalian tetap sebagai satu jumlah karena itu yang sudah dijelaskan. Kaki biarkan masalah mengatakan jumlahnya. Pelajari alasan, dan aturan membutuhkan memori yang lebih sedikit."
  },
  "explanation": [
    {
      "heading": "Sebuah ekspresi pasti berarti satu hal",
      "paragraphs": [
        "Sebuah ekspresi dapat memuat lebih dari satu operasi. Untuk mengevaluasinya, semua orang harus membacanya dengan cara yang sama. Jadi urutan adalah aturan yang disepakati. Ini adalah konvensi, bukan pilihan pribadi. Tanpa itu, dua orang dapat jujur tidak setuju. Satu membaca dua ditambah tiga kali empat dari kiri ke kanan dan mendapatkan dua puluh. Yang lain kali pertama dan mendapatkan empat belas. Perintah yang disepakati menghilangkan keraguan itu. Setiap kalkulator dan spreadsheet mematuhi perintah yang sama.",
        "Perkalian lebih ketat karena suatu alasan. Tiga kali empat adalah satu jumlah. Ini adalah dua belas, terdiri dari empat kelompok tiga. Dua di depan ditambahkan ke jumlah itu sekali. Membaca dari kiri ke kanan memperlakukan tiga sebagai sesuatu untuk ditambahkan. Kemudian jumlahnya lebih banyak dari seharusnya. Konvensi melindungi pengelompokan yang perkalian sudah berarti."
      ]
    },
    {
      "heading": "Kurung, kemudian pangkat, kemudian perkalian dan pembagian",
      "paragraphs": [
        "Berikut adalah urutan. Kaki datang pertama. Kemudian pangkat, yang juga disebut indeks. Kemudian perkalian dan pengurangan. Kemudian penjumlahan dan pengurangan. Kerja di dalam kelompok paling dalam pertama. Kaki ada untuk mengatakan bahwa bagian ini adalah satu jumlah. Kaki datang berikutnya, karena pangkat adalah cara pendek untuk menulis faktor yang sama. Perkalian dan pembagian berbagi pangkat yang sama. Penjumlahan dan pengurangi berbagi pangkat di bawah. Ketika dua operasi berbagi pangkat, bekerja dari kiri ke kanan.",
        "Satu pangkat adalah cara singkat untuk menulis perkalian berulang. Dua kubis berarti dua kali dua kali dua. Itu adalah delapan. Kuasa adalah satu jumlah, jadi perbaiki sebelum perkalian di sekitarnya. Dalam tiga ditambah dua kubis kali dua, pangkat memberi delapan. Kemudian delapan kali dua adalah enam belas. Kemudian tambahkan tiga sekali, dan Anda mendapatkan sembilan belas. Kuasa hanya berlaku untuk jumlah yang tepat di bawahnya. Jumlah itu disebut basis. Eksponen berlaku untuk dasar saja, bukan untuk seluruh ekspresi.",
        "Pembagian pangkat lebih penting dari yang terlihat. Dua belas dibagi tiga kali dua adalah delapan. Ini bukan dua. Pembagian berjalan pertama, kemudian perkalian. Dua tidak berada di bawah tanda pembagian. Pengurangan bekerja dengan cara yang sama. Sepuluh minus tiga minus dua adalah lima. Pengurangan pertama meninggalkan tujuh. Yang kedua mengambil dua dari itu. Baca ungkapan sebagai serangkaian langkah di setiap pangkat. Jangan membacanya sebagai daftar simbol."
      ]
    },
    {
      "heading": "Anda bisa menambahkan kurung, tidak hanya mematuhi mereka",
      "paragraphs": [
        "Banten tidak hanya ada untuk dituruti. Anda dapat menulisnya. Dua, tiga dan empat membuat empat belas ketika perkalian berjalan pertama. Mereka membuat dua puluh ketika Anda mengelompokkan penjumlahan. Jadi angka yang sama dapat membawa nilai yang berbeda. Menulis gelang adalah bagaimana masalah mengatakan jumlah yang berarti. Menggantikan angka kembali setelah mengelompokkan. Menggantikan adalah memasukkan angka kembali. Dengan cara ini Anda memeriksa Anda tidak mengubah nilai.",
        "Jadi kurung adalah alat untuk memecahkan, bukan aturan untuk bertahan hidup. Anda dapat memulai dari nilai target. Kemudian bertanya pada pengelompokan mana yang menghasilkannya. Misalkan tiga ditambah empat kali lima harus sama dengan tiga puluh lima. Kemudian penjumlahan harus dibalut. Hanya bentuk yang dibalut yang menambahkan pertama. Bekerja kembali dari target adalah penalaran pertanyaan kurung yang dibutuhkan. Ini juga merupakan langkah yang paling sering dilewatkan."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Aturan urutan operasi menunjukkan 2 + 3 × 4 dihitung dengan perkalian lebih dulu. Tiga kali empat adalah 12, lalu ditambah 2 menjadi 14.",
      "notation": "2 + 3 × 4 = 14",
      "caption": "Karena perkalian dikerjakan lebih dulu, 3 × 4 menjadi 12. Setelah itu baru 2 ditambahkan, sehingga hasilnya 14.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "2",
              "units": 2
            },
            {
              "label": "3 × 4 = 12",
              "units": 12
            }
          ],
          "totalLabel": "2 + 3 × 4 = 14"
        },
        "caption": "Dalam 2 + 3 × 4, hitung dulu 3 × 4 = 12, lalu tambah 2; jumlahnya 14."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Tanda kurung menunjukkan urutan: (2 + 3) × 4 berarti 2 + 3 dihitung lebih dulu. Hasilnya 5 × 4 = 20, bukan 14.",
      "notation": "(2 + 3) × 4 = 20",
      "caption": "Kurung membuat 2 + 3 menjadi satu bilangan, yaitu 5. Baru setelah itu 5 dikalikan 4, sehingga hasilnya 20."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Urutan operasi menunjukkan 12 ÷ 3 × 2 dihitung dari kiri ke kanan. Pertama 12 ÷ 3 = 4, lalu 4 × 2 = 8.",
      "notation": "12 ÷ 3 × 2 = 8",
      "caption": "Perkalian dan pembagian sama kuat, jadi kerjakan dari kiri ke kanan. Jika 3 × 2 dihitung dulu, hasilnya akan salah."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Berlatih 2 + 3 × 4.",
      "steps": [
        {
          "move": "Cari perkalian pertama: 3 × 4 = 12. Ini adalah satu jumlah yang dikelompokkan.",
          "why": "Perkalian lebih kuat dari penjumlahan. Jadi produk adalah satu kuantitas. Ini bukan dua angka yang ditangani berturut-turut."
        },
        {
          "move": "Tambahkan 2 ke jumlah itu: 2 + 12 = 14.",
          "why": "Hanya satu tambahan yang tersisa. Ini berlaku untuk seluruh produk."
        },
        {
          "move": "Cobalah pembacaan lain: (2 + 3) × 4 = 20. Sebuah kurung harus ditulis ketika nilai itu dimaksudkan.",
          "why": "Melihat kedua nilai menunjukkan apa yang dilakukan kurung. Ini adalah klaim tentang pengelompokan."
        }
      ],
      "answer": "14"
    },
    {
      "id": "w2",
      "prompt": "Berlatih 36 ÷ (2 + 4) × 3.",
      "steps": [
        {
          "move": "Perbaiki perisai pertama: 2 + 4 = 6.",
          "why": "Benda ini mengatakan jumlahnya adalah satu jumlah."
        },
        {
          "move": "Pembagian: 36 ÷ 6 = 6.",
          "why": "Pembagian dan perkalian berbagi peringkat. Pembagian di kiri berjalan sebelum perkalian di kanan."
        },
        {
          "move": "Perkalikan hasil dengan 3: 6 × 3 = 18. Periksa dengan membalikkan: 18 ÷ 3 × 6 = 36.",
          "why": "Kebalikan mengembalikan angka awal, yang mengkonfirmasi urutan pangkat dan kurung bersama."
        }
      ],
      "answer": "18"
    },
    {
      "id": "w3",
      "prompt": "Berlatih 3 + 2³ × 2.",
      "steps": [
        {
          "move": "Periksa daya pertama: 2³ = 2 × 2 × 2 = 8.",
          "why": "Sebuah pangkat adalah perkalian kompak. jadi itu adalah satu jumlah, dan itu melampaui operasi di sekitarnya."
        },
        {
          "move": "Perkalikan 8 dengan 2: 8 × 2 = 16.",
          "why": "Jadi selesai produk sebelum menambahkan 3."
        },
        {
          "move": "Tambahkan 3 ke produk: 3 + 16 = 19.",
          "why": "3 adalah di luar produk. Ini ditambahkan sekali ke seluruh jumlah, bukan ke dasar daya."
        }
      ],
      "answer": "19"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Kerja kiri ke kanan melalui setiap ekspresi, jadi 2 + 3 × 4 = 20.",
      "whyItFails": "Kaki ke kanan menyelesaikan tie. Ini hanya berlaku untuk operasi dengan peringkat yang sama. Perkalian melebihi penjumlahan, karena produk sudah menjadi kelompok dua belas. Dua ditambahkan ke itu sekali. Menggunakan tie-break terlalu awal menambahkan dua ke tiga. Itu adalah ekspresi yang berbeda dari yang ditulis.",
      "correction": "Periksa ekspresi untuk peringkat tertinggi dulu. Kurung datang pertama. kemudian pangkat. kemudian perkalian dan pembagian. Gunakan kiri ke kanan hanya ketika dua operasi berbagi peringkat itu.",
      "contrast": {
        "wrong": "2 + 3 × 4 = 20, menambahkan pertama karena dua di sebelah kiri",
        "right": "2 + 3 × 4 = 14, karena 3 × 4 adalah satu jumlah dua belas"
      }
    },
    {
      "id": "m2",
      "belief": "Pembagian melebihi perkalian, jadi 12 ÷ 3 × 2 = 2.",
      "whyItFails": "Pembagian dan perkalian memiliki pangkat yang sama. Tidak ada yang lebih kuat. Dua belas dibagi tiga adalah empat. Perkalian empat dengan dua memberi delapan. Membaca dua sebagai bagian dari pembagi membuat ekspresi dua belas dibagi enam. Itu adalah pertanyaan yang berbeda, dengan jawaban yang berbeda.",
      "correction": "Perlakukan perkalian dan pembagian sebagai satu pangkat. Dalam pangkat itu, bekerja dari kiri ke kanan. Tanda pembagian hanya berlaku untuk angka setelahnya. Tidak pernah menangkap perkalian berikutnya.",
      "contrast": {
        "wrong": "12 ÷ 3 × 2 = 2, perkalian pembagi dengan dua pertama",
        "right": "12 ÷ 3 × 2 = 8, membagi pertama karena pembagian di sebelah kiri"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Berlatih 5 + 2 × 6.",
      "hint": "Temukan peringkat tertinggi dalam ekspresi sebelum melakukan aritmatika.",
      "answer": "17, karena 2 × 6 adalah dua belas dan lima lebih membuat tujuh belas",
      "feedback": {
        "correct": "Perkalian diperlakukan sebagai satu jumlah dan ditambahkan sekali.",
        "incorrect": "Dua kali enam adalah dua belas, dan lima ditambahkan ke dua belas itu bukan ke dua."
      }
    },
    {
      "id": "p2",
      "prompt": "Latihan (8 − 3) × 4.",
      "hint": "Bantal mengatakan bagian mana yang merupakan satu jumlah.",
      "answer": "20, karena kurung membuat lima dan lima kali empat adalah dua puluh",
      "feedback": {
        "correct": "Kurung ini dinilai pertama, jadi perkalian diterapkan pada seluruh perbedaan.",
        "incorrect": "8 minus 3 adalah 5, dan kurung membuat perbedaan jumlah dikalikan."
      }
    },
    {
      "id": "p3",
      "prompt": "Masukkan gelang sehingga 3 + 4 × 5 sama dengan 35.",
      "hint": "Bekerja mundur dari target: berapa jumlah yang harus dikalikan dengan lima?",
      "answer": "(3 + 4) × 5 = 35",
      "feedback": {
        "correct": "Bantal membuat jumlah jumlah dikalikan, yang adalah apa yang dibutuhkan target.",
        "incorrect": "Untuk jawaban menjadi 35 , 7 harus dikalikan dengan 5, jadi penjumlahan harus dilampirkan."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Berlatih 4 + 6 ÷ 2.",
      "modelAnswer": "7",
      "marking": [
        "Melakukan pembagian sebelum penjumlahan, karena pembagian melebihi penjumlahan.",
        "Hasilnya adalah 7."
      ],
      "check": {
        "accepted": [
          "7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang siswa menulis 3 + 4 × 5 = 35 dan mengatakan mereka menambahkan terlebih dahulu karena penjumlahan datang pertama dalam ekspresi. Jelaskan apa yang salah. Beri nilai yang benar. Katakan apa yang akan membuat 35 benar.",
      "modelAnswer": "Penjumlahan tidak melebihi perkalian; posisi simbol dalam ekspresi tidak menentukan peringkatnya. Empat kali lima adalah jumlah tunggal dua puluh, dan menambahkan tiga memberi 23. Untuk nilai menjadi 35, tujuh harus dikalikan dengan lima, yang mengharuskan penjumlahan dikelompokkan: (3 + 4) × 5 = 35. Pelajar telah menggunakan urutan kiri-ke kanan di mana itu tidak berlaku.",
      "marking": [
        "menyatakan bahwa perkalian melebihi penjumlahan terlepas dari posisi.",
        "Berikan nilai yang benar, 23.",
        "Menulis bentuk berkelengkap (3 + 4) × 5 dan menjelaskan bahwa itu mengubah jumlah yang dikalikan."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Berlatih 5 + 3 × 2².",
      "modelAnswer": "17",
      "marking": [
        "Mengevaluasi pangkat 2² sebagai 4 sebelum dikalikan.",
        "Pendalikan 3 × 4 = 12, kemudian tambahkan 5 ke produk untuk mendapatkan 17."
      ],
      "check": {
        "accepted": [
          "17"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah taksi mengenakan biaya tetap £ 3 ditambah £ 2 untuk setiap kilometer yang dilalui. Seorang siswa menghitung tarif untuk tujuh kilometer sebagai (3 + 2) × 7 = 35 dan mengatakan bahwa kurung tidak membuat perbedaan. Beri tarif yang benar dan jelaskan berapa banyak kurung telah berubah.",
      "whyItTransfers": "Pelajar harus membaca aturan tertulis, memutuskan jumlah yang tetap dan yang mana per kilometer, dan menyatakan keputusan itu dalam urutan operasi.",
      "answer": "Tarif adalah £ 17, karena 3 + 2 × 7 mengalikan dua dengan tujuh kilometer dan kemudian menambahkan tiga tetap.",
      "marking": [
        "Berikan £17.",
        "Menjelaskan bahwa hanya £ 2 dikalikan dengan tujuh kilometer.",
        "Nama apa yang berubah kurung: itu membuat biaya tetap bagian dari tingkat."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Berlatih 24 ÷ 4 + 2.",
      "answer": "8, karena pembagian memberi enam dan dua lagi membuat delapan.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Berlatih 2 × (7 − 3) + 5.",
      "answer": "13, karena kurung memberi empat, dua kali empat adalah delapan, dan lima lagi adalah tiga belas.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Perbaiki 5 + 3 × (8 − 2), menamakan urutan di mana Anda mengevaluasi setiap bagian.",
      "answer": "23. Bantal memberi enam, perkalian memberi delapan belas, dan penjumlahan memberi dua puluh tiga; perkalian terjadi sebelum penjumlahan di luar gelanggang.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Sebuah ekspresi memiliki satu pembacaan yang disepakati. Setiap orang yang mengerjakan hal itu mendapatkan nilai yang sama.",
    "Kurung pertama, kemudian pangkat, juga disebut indeks, kemudian perkalian dan pembagian, kemudian penjumlahan dan pengurangan.",
    "Perkalian dan pembagian berbagi pangkat. Begitu juga dengan penjumlahan dan pengurangan. Dalam suatu pangkat, bekerja dari kiri ke kanan.",
    "Anda bisa menambahkan kurung untuk mengatakan jumlah yang Anda maksudkan."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap langkah diumumkan dengan operasi yang dinamai dan jumlah yang dihasilkannya, sehingga peringkat terdengar sebagai keputusan bukan sebagai urutan simbol."
    },
    {
      "need": "dyslexia",
      "alternative": "Kaki dijelaskan dalam kata-kata di samping ekspresi, dan setiap contoh yang digarap menyatakan jumlah yang ditangani sebelum aritmatika muncul."
    },
    {
      "need": "motor",
      "alternative": "Jawaban ditik satu nilai pada suatu waktu, jadi ekspresi dinilai langkah demi langkah bukan dalam kotak tunggal yang membutuhkan seluruh rantai."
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
