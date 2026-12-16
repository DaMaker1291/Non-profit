import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Indeks: pengantar
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "indices-intro",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: integer and fractional indices, roots, and the laws of indices for multiplying and dividing powers",
    "level": "Key Stage 3 to GCSE Foundation and Higher",
    "note": "Scope cited against the published GCSE mathematics subject content for number. The lesson derives the laws rather than asking for recall, and keeps the same-base condition explicit. No specification, textbook or commercial lesson text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Jelaskan indeks sebagai jumlah faktor berulang.",
      "evidence": "Pelajar mengatakan 3⁴ adalah 3 × 3 × 3 ×3 = 81 bukan 12, menjelaskan mengapa 2¹⁰ adalah 1024 bukan 20, dan membaca 2x³ sebagai 2 × x³ bukan (2x)³."
    },
    {
      "statement": "Gunakan hukum perkalian, pembagian dan pangkat pada ekspresi dengan basis yang sama. Katakan mengapa setiap hukum adalah benar.",
      "evidence": "Pelajar menyederhanakan 3a² × 4a³ menjadi 12a⁵, 8x⁵ ÷ 2x² menjadi 4x³ dan (2x³)² × x⁴ menjadi 4x¹⁰, memperoleh aritmatika indeks dari salinan tertulis dan menolak untuk menggabungkan 2³ × 3² menjadi satu pangkat."
    },
    {
      "statement": "Jelaskan dan bekerja keluar nol, negatif dan indeks pecahan.",
      "evidence": "Pelajar memperoleh a⁰ = 1 dari aⁿ ÷ aⁿ, mengevaluasi 2⁻³ sebagai 1/8, dan mengevaluasi 27²⁄³ sebagai 9 dengan mengambil akar pangkat tiga sebelum mengkuadratkan, serta menyatakan bilangan mana yang akar dan mana yang pangkat."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "order-ops"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Evaluasi 2 + 3 × 4.",
        "answer": "Perkalian terjadi sebelum penjumlahan. jadi 3 × 4 = 12, kemudian 2 + 12 = 14. membaca dari kiri ke kanan akan memberikan 20. Itulah jawaban untuk cek berikutnya.",
        "targets": [
          "order-ops"
        ]
      },
      {
        "id": "d2",
        "question": "Evaluasi (2 + 3) × 4.",
        "answer": "20. kurung digarap terlebih dahulu. 2 + 3 = 5, kemudian 5 × 4 = 20. kurung mengubah operasi yang bertindak terlebih dahulu.",
        "targets": [
          "order-ops"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah lembar kertas tebalnya sekitar 0,1 mm. Lipatkan setengah sepuluh kali. tumpukan akan 0,1 × 2¹⁰ = 102,4 mm tebal. Itu adalah sekitar lebar tangan Anda. tumpukan memiliki 1024 lapisan. Tidak memiliki 10 × 2 = 20 lapisan. Angka yang ditingkatkan kecil di sini disebut indeks. Indeks menghitung berapa banyak salinan yang Anda perkalikan. Jadi perkalian berlipat ganda tumbuh jauh lebih cepat daripada penjumlahan berulang. Singkatan yang sama menunjukkan mengapa 2⁵ × 2³ = 2⁸. Tapi 2⁵ + 2³ adalah 40. Hukum perkalian bergabung salinan. Penjumlahan tidak.",
    "why": "Indeks bukanlah operasi baru. Indeks adalah cara singkat menulis perkalian berulang. Itulah sebabnya hukumnya sederhana. Ambil a² × a³. Menuliskannya menghasilkan lima salinan a, jadi hitungannya dijumlahkan. Membagi a⁵ dengan a² menghapus dua salinan. (a²)³ adalah tiga kelompok yang masing-masing berisi dua salinan. Hukum ini berlaku hanya ketika basisnya sama. Salinan dari bilangan yang berbeda tidak dapat dihitung bersama. Indeks nol, negatif, dan pecahan bukan tiga pengecualian terpisah. Pangkat a⁰ berasal dari membagi suatu pangkat dengan dirinya sendiri. Pangkat a⁻² berasal dari melanjutkan pengurangan di bawah nol. Pangkat a¹⁄² berasal dari pertanyaan bilangan apa yang jika dikalikan dirinya sendiri menghasilkan a. Pelajaran berakhir dengan satu pemeriksaan untuk setiap klaim yang meragukan. Masukkan bilangan kecil. Hitung kedua sisinya."
  },
  "explanation": [
    {
      "heading": "Indeks menghitung salinan.",
      "paragraphs": [
        "Simbol aⁿ berarti n salinan a yang dikalikan bersama. Jadi a⁵ = a × a × a × a × a. a adalah basis. Basis adalah bilangan yang dikalikan. 5 adalah indeks. Nama lain untuk indeks adalah eksponen. Indeks menghitung jumlah salinan. Indeks bukan pengali. 3⁴ = 3 × 3 × 3 × 3 = 81. Bukan 3 × 4 = 12. Dengan cara yang sama, 2¹⁰ = 1024, bukan 20. Menghitung nilai suatu pangkat berarti menentukan nilainya. Itulah sebabnya pangkat tumbuh sangat cepat. Menggandakan indeks mengkuadratkan nilainya, karena a²ⁿ = (aⁿ)². Menggandakan pengali hanya menggandakan hasilnya.",
        "Notasi ini sudah ada pada satuan luas dan volume. Persegi dengan sisi 5 cm memiliki luas 5² = 25 cm². Itu berarti 5 × 5 persegi berukuran 1 cm². Kubus dengan sisi 5 cm memiliki volume 5³ = 125 cm³. Dalam aljabar, singkatan yang sama membuat ekspresi tetap pendek. Hasil kali x · x · x adalah x³. Pangkat hanya milik bilangan tempat pangkat itu dituliskan. Jadi 2x³ berarti 2 × x³. Angka 2 adalah koefisien. Koefisien adalah bilangan yang mengalikan bagian huruf. Kurung mengubah basis. (2x)³ = 8x³, sedangkan 2x³ = 2 × x³."
      ]
    },
    {
      "heading": "Perkalian menambahkan jumlah, pembagian mengurangi.",
      "paragraphs": [
        "Mulailah dengan a² × a³ = (a × a)(a × a × a) = a⁵. Kedua kelompok salinan ditulis berurutan. Jadi hitungannya dijumlahkan. Secara umum, aᵐ × aⁿ = aᵐ⁺ⁿ. Ini berlaku hanya ketika basisnya sama. Syarat itu bukan hiasan. 2³ × 2² = 2⁵. Tetapi 2³ × 3² tidak dapat ditulis sebagai satu pangkat. Salinannya berasal dari bilangan yang berbeda. Nilainya adalah 8 × 9 = 72, bukan 6⁵.",
        "Pembagian menghapus salinan. Sekarang bagi a⁵ dengan a². Dua salinan batal, dan tiga tersisa. Jadi aᵐ ÷ aⁿ = aᵐ⁻ⁿ, asalkan a bukan nol. Koefisien ditangani terpisah dari pangkat. Koefisien bukan pangkat dari basis. 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵. Juga 8x⁵ ÷ 2x² = 4x³. Pangkat yang dipangkatkan lagi mengalikan indeksnya. (a²)³ berarti tiga salinan a², yaitu enam salinan a. Jadi (aᵐ)ⁿ = aᵐⁿ. Ini hukum yang berbeda dari perkalian. Menukar kedua hukum itu adalah kesalahan indeks yang paling umum."
      ]
    },
    {
      "heading": "Indeks nol dan negatif melanjutkan pola.",
      "paragraphs": [
        "Aturannya adalah a⁰ = 1 untuk setiap basis yang bukan nol. Ini bukan definisi yang diciptakan untuk mengisi celah. Bagi aⁿ dengan aⁿ. Hasilnya aⁿ⁻ⁿ = a⁰. Misalnya 5³ ÷ 5³ = 125 ÷ 125 = 1. Jadi 5⁰ = 1. Basis tidak boleh nol. 0ⁿ ÷ 0ⁿ berarti membagi dengan nol. 0⁰ tidak terdefinisi. Suatu nilai tidak terdefinisi bila aturannya tidak memberi jawaban sama sekali. Nol pangkat negatif juga tidak terdefinisi untuk alasan yang sama.",
        "Indeks negatif berarti kebalikan. Kebalikan adalah 1 dibagi bilangan itu. Indeks negatif bukanlah nilai negatif. Hukum pengurangan terus bekerja di bawah nol. 2² ÷ 2⁵ = 2⁻³. Pembagian yang sama adalah 4 ÷ 32 = 1/8. Jadi 2⁻³ = 1/8. Secara umum, a⁻ⁿ = 1/aⁿ, asalkan a bukan nol. Hasilnya positif setiap kali a positif. Pangkat 2 yang menurun menunjukkan polanya tanpa aljabar. 32, 16, 8, 4, 2, 1, 1/2, 1/4. Setiap suku adalah setengah suku sebelumnya. Indeks negatif memindahkan pangkat ke bawah garis pecahan. Indeks negatif tidak mengubah tanda jawabannya."
      ]
    },
    {
      "heading": "Indeks pecahan A adalah akar.",
      "paragraphs": [
        "Indeks pecahan berarti akar. Akar adalah bilangan yang jika dikalikan dengan dirinya sendiri menghasilkan basis. Akar kuadrat dari a, jika dikuadratkan, menghasilkan a. Akar pangkat tiga dari a, jika dipangkatkan tiga, menghasilkan a. Akar pangkat empat dari a menghasilkan a jika dipakai empat kali. Jika a¹⁄² × a¹⁄² = a¹, maka a¹⁄² dikalikan dirinya sendiri menghasilkan a. Jadi a¹⁄² = √a, untuk a ≥ 0. Penyebut pecahan adalah akar. Pembilangnya adalah pangkat. Jadi aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Kemudian 16³⁄⁴ = (⁴√16)³ = 2³ = 8. Akar pangkat empat dari 16 adalah 2. Lalu 2 pangkat tiga adalah 8. Juga 27²⁄³ = (³√27)² = 3² = 9. Indeks pecahan tidak berarti mengalikan dengan pecahan. 16³⁄⁴ adalah 8, bukan 12.",
        "Dua perangkap bertahan setiap aturan di atas. Yang pertama adalah di mana pangkat milik. 2x³ berarti 2 × x³. Tapi (2x)³ berarti (2x)(2x) 2x) = 8x³. Dengan x = 2 yang pertama adalah 16 dan yang kedua adalah 64. Sebuah kurung yang hilang bukanlah perbedaan kecil. perangkap kedua menggunakan hukum tentang operasi yang salah. Perkalian memberi a² × a³ = a⁵. Tapi a² + a³ bukan a⁵. Dengan a = 2 itu adalah 4 + 8 = 12, sedangkan a⁵ adalah 32. Ketika hukum diragukan, menggantikan angka kecil. Untuk mengganti berarti menempatkan angka di tempat huruf. Kemudian bekerja keluar kedua sisi. Aturan yang gagal pada a = 2 bukanlah aturan."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Setiap hukum terlihat ketika Anda menulis salinan keluar hukum perkalian bergabung dua kelompok salinan hukum pembagian membatalkan salinan hukum kekuasaan menghitung kelompok salinan",
      "notation": "a² × a³ = (a·a)(a·a·a) = a⁵ · a⁵ ÷ a² = a³ · (a²)³ = a⁶ · 3a² × 4a³ = 12a⁵",
      "caption": "Garis pertama memiliki dua salinan, kemudian tiga salinan. Itu adalah lima total, jadi indeks menambahkan. Garis kedua membatalkan dua dari lima salinan. Tiga tersisa, jadi indeks mengurangi. Garis ketiga adalah tiga kelompok dua salinan. Itu adalah enam total, jadi indeks berlipat ganda. Koefisien 3 × 4 terpisah. Ini menghitung istilah keseluruhan, bukan salinan a.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0,
          "max": 10,
          "marks": [
            {
              "value": 1,
              "label": "1"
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
              "value": 8,
              "label": "8"
            }
          ]
        },
        "caption": "Bilangan pangkat 2 bertambah satu langkah, nilainya berlipat dua: 1, 2, 4, 8."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Daftar pangkat yang menurun menunjukkan angka nol dan negatif. Mereka terus pola yang sama. Mereka bukan definisi baru.",
      "notation": "2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4 · each term is the one before divided by 2",
      "caption": "Setiap langkah dibagi dengan 2. melewati 2¹ memaksa 2⁰ = 1. Kemudian 2⁻¹ = 1/2 dan 2⁻² = 1/4. Nilai tetap positif. Hanya indeks menjadi negatif. A indeks negatif mencatat pembagian, bukan angka negatif."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Indeks pecahan dibaca dalam dua bagian. Penamaan mengambil akar. Kemudian penghitung meningkatkan hasil menjadi satu pangkat.",
      "notation": "16³⁄⁴ = (⁴√16)³ = 2³ = 8 · 27²⁄³ = (³√27)² = 3² = 9 · aᵐ⁄ⁿ = (ⁿ√a)ᵐ",
      "caption": "Perintah adalah pilihan, bukan aturan. Anda dapat mengambil akar sebelum atau setelah pangkat. Mengambil akar pertama menjaga angka kecil. akar keempat dari 16 adalah 2, kemudian 2³ adalah 8. Meningkatkan pertama akan memberikan akar keempat dari 4096. Itu adalah 8 yang sama, tetapi lebih sulit untuk melihat."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Sederhanakan 3a² × 4a³. Periksa hasil dengan a = 2.",
      "steps": [
        {
          "move": "Perkalikan koefisien: 3 × 4 = 12.",
          "why": "Koefisien menghitung salinan lengkap dari a² dan a³. Ini bukan pangkat dari a, jadi hukum indeks tidak menyentuhnya."
        },
        {
          "move": "Tambahkan indeks dari basis yang sama: a² × a³ = a²⁺³ = a⁵.",
          "why": "Tuliskan salinan. (a × a) a × a) adalah lima salinan dari a. Tanda perkalian sudah bergabung dengan kelompok. Jadi jumlah menambahkan, dan tidak perkalian."
        },
        {
          "move": "Bersama dua bagian: 3a² × 4a³ = 12a⁵.",
          "why": "Ekspresi adalah beberapa kali pangkat. Koefisien dan pangkat dikalikan, bukan ditambahkan. Menulis 12a⁵ membuat koefisien tidak ada pangkat. Itulah yang dimaksudkan dengan ekspresi asli."
        },
        {
          "move": "Periksa dengan a = 2. Asli adalah 3 × 4 × 4 × 8 = 384. Dan 12a⁵ adalah 12 × 32 = 384.",
          "why": "Sebuah penggantian bekerja keluar dari yang asli dan jawaban terpisah. Koefisien yang salah atau indeks yang salah akan memberikan dua angka yang berbeda. bekerja bersih tidak dapat menyembunyikan itu, karena kedua 12 dan 5 harus bertahan."
        }
      ],
      "answer": "12a⁵"
    },
    {
      "id": "w2",
      "prompt": "Sederhanakan (2x³)² × x⁴. Periksa hasil dengan x = 2.",
      "steps": [
        {
          "move": "Kuadrat koefisien. menggandakan indeks di dalam kurung. (2x³)² = 2² × x⁶ = 4x⁶.",
          "why": "Braket membuat 2x³ menjadi basis. Jadi pangkat berlaku untuk kedua bagian: (2x³)(2x³). Koefisien adalah kuadrat. Indeks dikalikan, karena tiga salinan kuadrat adalah enam salinan."
        },
        {
          "move": "Perkalian dengan x⁴: 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰.",
          "why": "Jadi hukum perkalian menambahkan jumlahnya. enam salinan dan empat salinan membuat sepuluh. koefisien 4 tetap seperti itu. pangkat x⁴ tidak memiliki koefisien sendiri di luar 1."
        },
        {
          "move": "Periksa dengan x = 2. (2 × 8)² = 256, kemudian 256 × 16 = 4096. Dan 4 × 2¹⁰ = 4 × 1024 = 4096.",
          "why": "Cek menjalankan operasi asli dalam urutan aslinya. termasuk kurung. jadi itu menangkap pangkat pada basis yang salah. itu juga menangkap indeks ditambahkan alih-alih dikalikan."
        }
      ],
      "answer": "4x¹⁰"
    },
    {
      "id": "w3",
      "prompt": "Lakukan 27²⁄³ tanpa kalkulator.",
      "steps": [
        {
          "move": "Bacalah denominator sebagai akar. 27¹⁄³ = ∛27 = 3, karena 3³ = 27.",
          "why": "Nominasi 3 bertanya berapa jumlah kubik menjadi 27. Itu akar kubik."
        },
        {
          "move": "Baca penghitung sebagai pangkat. Angkat akar menjadi pangkat 2, jadi 3² = 9.",
          "why": "Nomerator menghitung berapa banyak salinan akar yang Anda perkalikan. akar pertama, kemudian kuadrat, memberikan jawaban yang sama. Aritmatika lebih mudah dengan cara ini."
        },
        {
          "move": "Periksa dengan memutar indeks bulat. 9³⁄² = (√9)³ = 3³ = 27. Itu mengembalikan basis, jadi 27²⁄³ = 9 konsisten.",
          "why": "Indeks 2/3 dan 3/2 dikalikan dengan 1. Jadi satu membatalkan yang lain, dan basis harus kembali. akar yang salah atau pangkat yang salah tidak akan kembali ke 27."
        },
        {
          "move": "Katakan hasil: 27²⁄³ = 9. Penamaan 3 memberikan akar 3. Penamaan 2 memberi kuadrat 9.",
          "why": "Dengan mengatakan bagian mana dari indeks yang memberikan nomor mana membuat metode dapat digunakan kembali. 9 bukanlah kebetulan dari 27."
        }
      ],
      "answer": "9"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "a² × a³ = a⁶, karena Anda melipatgandakan indeks ketika Anda melipatgandangkan pangkat.",
      "whyItFails": "Tanda perkalian sudah menggabungkan kedua kelompok salinan. Jadi hitungannya dijumlahkan. (a × a)(a × a × a) adalah lima salinan, bukan enam. Mengalikan indeks adalah aturan untuk pangkat dari pangkat. (a²)³ = a⁶ adalah ekspresi yang berbeda. Coba a = 2. Maka a² × a³ adalah 4 × 8 = 32. Itu 2⁵, bukan 2⁶ = 64.",
      "correction": "Tambahkan indeks ketika Anda perkalikan pangkat dari basis yang sama. Kurangi mereka ketika Anda membagi. Perkalikan mereka hanya untuk pangkat dari suatu pangkat. Jika ketiga aturan bercampur, periksa dengan basis kecil.",
      "contrast": {
        "wrong": "a² × a³ = a⁶, jadi 2² × 2³ = 64",
        "right": "a² × a³ = a⁵, jadi 2² × 2³ = 32"
      }
    },
    {
      "id": "m2",
      "belief": "a⁻² adalah angka negatif, karena indeksnya negatif.",
      "whyItFails": "2⁰ = 1, 2⁻¹ = 1/2 dan 2⁻² = 1/4. Semua ini positif. A indeks negatif memindahkan pangkat di bawah garis pecahan. Jadi a⁻² = 1/a². Untuk basis positif yang positif.",
      "correction": "Tulis ulang indeks negatif sebagai kebalikan sebelum Anda menyelesaikannya. Aturan adalah a⁻ⁿ = 1/aⁿ. Kemudian ambil tanda dari basis, bukan dari indeks. A basis negatif ke pangkat genap adalah positif. Itu adalah aturan terpisah tentang basis.",
      "contrast": {
        "wrong": "2⁻² = −4, karena indeks negatif",
        "right": "2⁻² = 1/2² = 1/4, yang positif"
      }
    },
    {
      "id": "m3",
      "belief": "2a³ = (2a)³, karena daya berlaku untuk seluruh istilah.",
      "whyItFails": "Pangkat A hanya milik nomor yang ditulis di atasnya. Dalam 2a³ basis adalah a. Koefisien 2 berada di luar pangkat. Dalam (2a)³) kurung membuat 2a basis. Jadi 2 juga berukuran kubik. Dengan a = 2, 2a³ adalah 2 × 8 = 16. Dan (2a)³ adalah 4³ = 64.",
      "correction": "Tulislah kurung setiap kali koefisien berada di dalam daya. Baca 2a³ sebagai 2 × a³. Baca (2a)³ sebagai 2³ × a³ = 8a³. Masukkan nilai menunjukkan perbedaan sekaligus.",
      "contrast": {
        "wrong": "2a³ = (2a)³ = 8a³)",
        "right": "2a³ = 2 × a³, sedangkan (2a)³ = 8a³)"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tulis 5⁴ × 5³ sebagai daya tunggal.",
      "hint": "Base sama dalam kedua faktor. hitung salinan 5: empat dalam pangkat pertama dan tiga dalam kedua.",
      "answer": "5⁷. Kopi adalah 5 × 5 × 5 × 5, dan 5 × 5 × 7, jadi indeks menambahkan: 4 + 3 = 7. Nilai adalah 78.125, yang merupakan 5⁷.",
      "feedback": {
        "correct": "Anda menambahkan hitungan karena basis cocok, yang persis apa yang dikatakan hukum perkalian.",
        "incorrect": "Tambahkan indeks daripada menggandakan mereka: 5⁴ × 5³ = 5⁴⁺³ = 5⁷. Empat salinan dan tiga salinan membuat tujuh salinan, sedangkan 5¹² akan menjadi empat kelompok tiga salinan, ekspresi yang berbeda."
      }
    },
    {
      "id": "p2",
      "prompt": "Sederhanakan 8x⁵ ÷ 2x².",
      "hint": "Pembagi koefisien secara terpisah dari pangkat x, kemudian kurangi indeks karena operasi adalah pembagian.",
      "answer": "4x³. Koefisien memberi 8 ÷ 2 = 4, dan pangkat memberi x⁵⁻² = x³. Periksa dengan x = 2: 8 × 32 = 256 dan 2 × 4 = 8, jadi kuotenya adalah 32, yang merupakan 4 × 8 = 4x³.",
      "feedback": {
        "correct": "Anda memisahkan koefisien dari pangkat dan mengurangi indeks, kemudian memeriksa hasil secara numerik.",
        "incorrect": "Pembagian koefisien dan mengurangi indeks: 8 ÷ 2 = 4 dan 5 − 2 = 3, jadi jawabannya adalah 4x³."
      }
    },
    {
      "id": "p3",
      "prompt": "Evaluasi 2⁻³ dan 16¹⁄².",
      "hint": "A negatif indeks berarti saling, jadi tulis 2⁻³ sebagai 1/2³ sebelum mengevaluasi. A setengah indeks berarti akar persegi.",
      "answer": "2⁻³ = 1/2³ = 1/8, yang merupakan 0.125. 16¹⁄² = √16 = 4, karena 4 × 4 = 16. Tidak ada jawaban negatif: indeks negatif mencatat pembagian, dan indeks pecahan mencatat akar.",
      "feedback": {
        "correct": "Anda menulis ulang indeks negatif sebagai kebalikan dan indeks pecahan sebagai akar sebelum melakukan aritmatika.",
        "incorrect": "Pertama, tulis ulang: 2⁻³ = 1/2³ = 1/8, bukan −8, dan 16¹⁄² = √16 = 4. Tanda indeks dan ukuran indeks melakukan pekerjaan yang berbeda."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa a⁰ = 1, untuk a ≠ 0. Jelaskan mengapa a⁻² = 1/a². Gunakan hukum pembagian dan contoh numerik dalam setiap kasus.",
      "modelAnswer": "Mulailah dengan hukum pembagian, aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Hukum ini berlaku untuk a ≠ 0, karena membagi dengan nol tidak terdefinisi. Jika m dan n sama, hukum memberi aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Tuliskan pembagian itu. Itu adalah bilangan dibagi dirinya sendiri, hasilnya 1. Jadi a⁰ harus 1. Misalnya 5³ ÷ 5³ = 125 ÷ 125 = 1. Hukum memberi 5³⁻³ = 5⁰. Jadi 5⁰ = 1. Sekarang bagi pangkat kecil dengan pangkat besar. a² ÷ a⁴ = a²⁻⁴ = a⁻². Jika ditulis, pembagian itu menghapus dua salinan dan menyisakan 1/a². Jadi a⁻² = 1/a². Misalnya 3² ÷ 3⁴ = 9 ÷ 81 = 1/9. Hukum memberi 3⁻², jadi 3⁻² = 1/9. Indeks negatif berasal dari mengurangkan indeks yang lebih besar dengan indeks yang lebih kecil. Indeks negatif mencatat kebalikan. Indeks negatif bukan nilai negatif.",
      "marking": [
        "Mengatakan hukum pembagian dan kondisi a ≠ 0.",
        "Menurunkan a⁰ dari aⁿ ÷ aⁿ dan contoh numerik seperti 5³ ÷ 5³ = 1.",
        "Menghasilkan a⁻² dari pangkat yang lebih kecil dibagi dengan yang lebih besar, atau dari melanjutkan pola di bawah nol.",
        "Memberikan contoh numerik seperti 3⁻² = 1/9 dan menyatakan bahwa nilai positif, bukan negatif."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Sederhanakan 4x² × 3x⁵.",
      "modelAnswer": "12x⁷",
      "marking": [
        "Mengganda koefisien: 4 × 3 = 12.",
        "Tambahkan indeks dari basis yang sama: 2 + 5 = 7, memberikan 12x⁷."
      ],
      "check": {
        "accepted": [
          "12x^7",
          "12x⁷",
          "12 x^7",
          "12x7"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Evaluasi 27²⁄³.",
      "modelAnswer": "9",
      "marking": [
        "Mengambil akar kubus pertama: 27¹⁄³ = 3.",
        "Peligi akar: 3² = 9."
      ],
      "check": {
        "accepted": [
          "9"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Setiap jam, setiap orang yang mendengarnya dalam satu jam sebelumnya memberi tahu tiga orang baru. Tuliskan jumlah orang yang mendengarnya di jam n sebagai pangkat. Berapa banyak orang yang mendengarnya pada jam 4, dan berapa banyak orang yang mendengarkannya pada saat itu, termasuk orang pertama? Setelah berapa banyak jam jumlah mendengarnya dalam satu waktu pertama melebihi 100? Jelaskan mengapa jawabannya tidak 3n. Jelaskan mengapa totalnya tidak 3⁵.",
      "whyItTransfers": "Pelajaran ini mengevaluasi pangkat tunggal dan menyederhanakan ekspresi aljabar. Di sini siswa harus memodelkan proses dengan pangkat, menghitung satu jam dan total kumulatif, menemukan jam pertama melintasi ambang batas, dan menjelaskan dua kesalahan yang berbeda.",
      "answer": "Jam 0 memiliki 1 = 3⁰ orang, jam 1 memiliki 3 = 3¹, jam 2 memiliki 9 = 3², jadi jam n memiliki 3ⁿ pendengar baru. jam 4 memiliki 3⁴ = 81. total jam 4 adalah 1 + 3 + 9 + 27 + 81 = 121, yang merupakan (3⁵ − 1)/2. jam 4 memberi 81, di bawah 100, dan jam 5 memberi 3⁵ = 243, di atas 100, jadi jumlah jam pertama melebihi 100 dalam jam 5. Jawaban tidak 3n: pada 4 itu akan menjadi 12, karena itu menambahkan tiga setiap jam daripada menggandakan pendengar jam sebelumnya dengan tiga. total tidak 3⁵ = 243: itu adalah jumlah yang mendengarnya dalam jam 5 saja, sementara total menghitung setiap jam termasuk jam pertama, jadi itu adalah 121.",
      "marking": [
        "Menulis nomor jam sebagai 3ⁿ, mengidentifikasi 3 sebagai perkalian dan n sebagai jumlah jam.",
        "Menghitung 3⁴ = 81 selama 4 jam.",
        "Menghitung jam menjadi 121, atau menggunakan (3⁵ − 1)/2, dan membedakan total berjalan dari hitungan jam.",
        "Menemukan jam 5 sebagai jam pertama di atas 100 (243) dan menjelaskan mengapa 3n dan 3⁵ keduanya adalah jawaban yang salah untuk pertanyaan yang berbeda."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tulis a⁵ ÷ a² sebagai satu pangkat, dan katakan operasi mana indeks yang mengalami.",
      "answer": "a³, karena lima salinan a dibagi dua salinan membatalkan dua dan meninggalkan tiga.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Apa 7⁰, dan mengapa tidak 0?",
      "answer": "7⁰ = 1. Pembagian 7ⁿ dengan 7ⁿ memberikan 7ⁿ⁻ⁿ = 7⁰, dan bilangan non-nol dibagi oleh dirinya sendiri adalah 1. Nilai tidak 0 karena indeks menghitung salinan; nol salinan faktor meninggalkan identitas perkalian, 1, tidak ada apa-apa.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Evaluasi 25¹⁄² dan 8¹⁄³.",
      "answer": "25¹⁄² = √25 = 5, karena 5² = 25. 8¹⁄³ = 8 = 2, karena 2³ = 8. Penamaan indeks pecahan adalah akar.",
      "when": "month-later"
    }
  ],
  "summary": [
    "a berarti n salinaⁿ dari a dikalikan bersama. Indeks menghitung salinan. Ini bukan perkalian, jadi 3⁴ = 81, bukan 12.",
    "Perkalian pangkat dari basis yang sama menambah indeks. membagi mengurangi mereka. suatu pangkat dari suatu pangkat melipatgandakan mereka. basis yang berbeda tidak dapat digabungkan.",
    "a⁰ = 1 untuk a ≠ 0, karena aⁿ ÷ aⁿ = 1. Dan a⁻ⁿ = 1/aⁿ. Jadi indeks negatif berarti kebalikan. Indeks negatif tidak berarti nilai negatif.",
    "aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Penamaan adalah akar. Penumer adalah pangkat. Jadi 27²⁄³ = 9.",
    "A pangkat hanya milik basisnya. 2x³ = 2 × x³, sementara (2x)³ = 8x³. Jika hukum yang diragukan, masukkan angka kecil. Kemudian bekerja kedua sisi."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap pangkat juga ditulis dalam kata-kata dalam kalimat sekitarnya (a sampai pangkat 5, akar kubus 27), dan setiap ekspansi diberikan sebagai daftar faktor, jadi tidak ada jawaban tergantung pada membaca posisi superscript."
    },
    {
      "need": "low-vision",
      "alternative": "Pangkat dan akar ditetapkan dalam teks bacaan pada ukuran yang dipilih oleh siswa, dan ketiga hukum diulang sebagai daftar biasa bukan hanya di dalam diagram atau label kecil."
    },
    {
      "need": "dyslexia",
      "alternative": "Setiap hukum dinyatakan pada garisnya sendiri dengan kondisi basis yang sama di sampingnya, dan pemeriksaan numerik adalah rutinitas dua langkah: mengganti nilai kecil, mengevaluasi kedua sisi, membandingkan."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban praktek dan penilaian diketik. Tidak perlu menyeret, menggambar atau memilih superscript untuk menunjukkan metode."
    },
    {
      "need": "no-audio",
      "alternative": "Video rencana opsional tidak diperlukan untuk tujuan apa pun, dan status captionnya ditandai tidak diketahui daripada digambarkan sebagai captioned."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice, assessment and the rumour-spreading transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for number: integer and fractional indices.",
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
