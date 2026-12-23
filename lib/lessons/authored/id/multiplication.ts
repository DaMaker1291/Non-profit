import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Perkalian
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "multiplication",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: perkalian dan metode tertulis",
    "level": "Tahap Kunci 2 hingga Tahap Kunci 3",
    "note": "Ungkapan obyektif terhadap konten subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Perkalikan angka dua digit dengan angka satu digit. Pisahnya dengan nilai tempat.",
      "evidence": "Pelajar bekerja 23 dikalikan 4 sebagai 92 dengan melakukan 20 empat dan 3 empat secara terpisah, daripada menghitung empat puluh tiga kali."
    },
    {
      "statement": "Perkalikan dua angka dua digit. Mulailah hasil parsial kedua satu kolom kiri.",
      "evidence": "Pelajar mengerjakan 23 dikalikan dengan 14 menjadi 322 dan menjelaskan mengapa hasil parsial kedua adalah 230 bukan 23."
    },
    {
      "statement": "Katakan jika perkalian membuat bilangan lebih kecil.",
      "evidence": "Pelajar mengatakan bahwa perkalian dengan angka di bawah satu membutuhkan sebagian dari jumlahnya, jadi 0.5 dikalikan dengan 0.5 adalah 0.25 bukan 2.5."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "addition"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dalam 23, berapa nilai 2?",
        "answer": "Dua puluh, karena itu berada di kolom sepuluh.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Jika Anda memindahkan kolom digit satu ke kiri, apa yang terjadi pada nilainya?",
        "answer": "Ini menjadi sepuluh kali lebih besar, itulah sebabnya produk parsial memindahkan kolom.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Apa yang 7 dikalikan dengan 8 dan apa yang 230 ditambah 92?",
        "answer": "56 dan 322. Metode ini mengasumsikan tabel kali dan penjumlahan kolom, daripada mengajarkan lagi. Jika 7 delapan tidak aman, bangun sebagai lima delapan ditambah dua delapan. Jika 230 ditambah 92 tidak aman, tambahkan sepuluh dan satu dengan kolom terlebih dahulu; kedua rute kembali ke produk yang sama.",
        "targets": []
      },
      {
        "id": "d4",
        "question": "Berapa 20 ditambah 3?",
        "answer": "23. Pembagian 23 menjadi 20 dan 3 adalah gerakan yang digunakan metode. Jika tidak jelas, tunjukkan dengan dua puluhan dan tiga, lalu bergabung kembali.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah aula memiliki empat belas baris dari dua puluh tiga kursi. Tidak ada yang menghitung setiap kursi. Kursi membuat segi empat. Anda dapat memotong segi empat menjadi potongan yang mudah dihitung. Sepuluh baris dari dua puluh telu, dan empat baris dari dua puluh tilu.",
    "why": "Perkalian bergabung dengan kelompok yang sama. Metode tertulis memotong segi empat ke dalam potongan yang sudah Anda ketahui. Itulah mengapa nilai tempat penting di sini. Anda dapat membagi jawaban menjadi sepuluh bagian dan satu bagian. Kemudian Anda menambahkan bagian kembali. Ini juga menjelaskan mengapa perkalian dapat membuat jumlah lebih kecil. Pelajaran membutuhkan dua keterampilan sebelumnya: tabel kali, dan menambahkan dalam kolom. Pertanyaan pembukaan ketiga menguji mereka. Jika salah satu hilang, itu menunjuk jalan kembali."
  },
  "explanation": [
    {
      "heading": "Perkalian bergabung dengan kelompok yang sama",
      "paragraphs": [
        "Perkalian adalah cara cepat untuk menggabungkan kelompok yang sama. Empat kelompok tiga membuat dua belas. Setiap kelompok memiliki jumlah yang sama persis. Penjumlahan berulang memberikan jumlah yang sama di sini. Tiga ditambah tiga ditambah tiga ditambah tiga adalah dua belas. Tujuh akan menjawab empat ditambah tiga sebagai gantinya. Itu adalah pertanyaan yang berbeda. Array adalah gambar lain dari hal yang sama. Gambar empat baris dengan tiga penghitung di setiap baris. Produk adalah jumlah total penghitung. Di sini produk adalah dua belas.",
        "Tabel waktu menyimpan fakta-fakta ini. Mengetahui bahwa enam tujuh adalah empat puluh dua menghemat waktu kemudian. Anda dapat memfaktorkan, memperkirakan dan menemukan pola dengan cepat. Anda tidak membangun kembali setiap produk dari awal. Fakta yang diingat membebaskan perhatian Anda untuk metode tertulis. Faktor adalah angka yang Anda perkalikan bersama. Dalam empat kali tiga, faktor adalah empat dan tiga."
      ]
    },
    {
      "heading": "Pembagian berdasarkan nilai tempat",
      "paragraphs": [
        "Dua puluh tiga kali empat terlihat keras pada awalnya. Dua puluh tiga bukan fakta yang dapat dipegang tabel. Jadi bagi itu menjadi dua puluh tiga. Untuk memisahkan berarti membagi berdasarkan nilai tempat. Empat kelompok dua puluh membuat delapan puluh. Empat kelompok tiga membuat dua belas. Delapan ditambah dua belas membuat dua puluh sembilan. Pembagian adil karena bagian bergabung kembali ke dua puluh tiga. Setiap bagian menerima perkalian yang sama, empat. Hukum distribusi membenarkan langkah ini.",
        "Metode grid menggambar pembagian yang sama dengan segi empat. Bayangkan segi empat panjang dua puluh tiga dan lebar empat, dipotong menjadi dua. Satu blok adalah dua puluh empat, yang berisi delapan puluh. Yang lain adalah tiga empat, yang berisi dua belas. Menambahkan dua blok memberikan dua puluh dua. Perkalian pendek menuliskan kerja sama yang sama dalam kolom. Ketika empat tiga membuat dua belas, dua belas mengalir atas kolom satu. Sepuluh menjadi satu sepuluh, jadi satu dibawa. Kemudian sepuluh ditambahkan ke kolom sepuluh. Bergerak karena sepuluh satu sama dengan sepuluh. Ini adalah aturan sihir. Metode grid asumsikan setiap nilai pertukaran tempatnya. Asumsi ini memperlakukan dua puluh sebagai dua puluh, bukan dua."
      ]
    },
    {
      "heading": "Produk parsial kedua bergerak satu kolom ke kiri",
      "paragraphs": [
        "Sekarang perkalian dua puluh tiga dengan empat belas. Bayangkan empat belas baris dari dua puluh tiga kursi. Potong empat belas baris menjadi sepuluh baris dan empat baris. Sepuluh baris dari dua puluh satu membuat dua ratus tiga puluh. Empat baris membuat dua puluh dua, seperti sebelumnya. Tambahkan bagian: dua ratus tiga puluh ditambah dua puluh sembilan adalah tiga ratus dua puluh dua. Dua bagian ini adalah produk parsial. 1 dari empat belas bernilai sepuluh, bukan satu. Itulah mengapa produk parsial kedua menggeser satu kolom ke kiri. Menulis dua puluh tiga tanpa pergeseran adalah klasik. Ini memperlakukan sepuluh sebagai satu.",
        "grid lengkap untuk dua puluh tiga dengan empat belas menunjukkan empat blok. Mereka sepuluh dengan dua puluh, sepuluh dengan tiga, empat dengan dua puluh dan empat dengan tiga. Nilai mereka dua ratus, tiga puluh, delapan puluh dan dua belas. Totalnya adalah tiga ratus dua puluh dua lagi. Urutan faktor tidak mengubah produk. Delapan kali lima sama dengan lima kali delapan, keduanya empat puluh. Model area asumsikan sisi tetap panjang konstan."
      ]
    },
    {
      "heading": "Prediksi ukuran sebelum Anda bekerja",
      "paragraphs": [
        "Perkalian tidak selalu membuat angka lebih besar. Perkalian dengan angka di bawah satu mengambil sebagian kecil dari jumlah. Setengah dari setengah adalah seperempat, jadi 0,5 kali 0,5 adalah 0,25. Itu adalah empat kali lebih kecil dari 0,5 kali 2. Metode tertulis masih berlaku. Perkalian digit sebagai bilangan bulat, kemudian menempatkan titik desimal. Hitung tempat desimal di kedua faktor untuk menempatkan itu. Lima persepuluh kali lima persepuluh memiliki dua tempat desimal dalam jawabannya. Perkiraan cepat menangkap titik yang salah. Empat puluh kali tiga puluh adalah dua belas ratus, jadi jawaban empat digit sesuai. Prinsip yang sama berlaku untuk perkalian panjang desimal."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Perhitungan menunjukkan 23 × 4 dipecah menurut nilai tempat menjadi (20 × 4) + (3 × 4). Hasilnya 80 + 12 = 92, yaitu 4 kali 20 ditambah 4 kali 3.",
      "notation": "23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92",
      "caption": "23 dipecah menjadi 20 dan 3. Empat kali 20 adalah 80, empat kali 3 adalah 12, lalu keduanya dijumlahkan.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "3",
              "units": 3
            },
            {
              "label": "3",
              "units": 3
            },
            {
              "label": "3",
              "units": 3
            },
            {
              "label": "3",
              "units": 3
            }
          ],
          "totalLabel": "12"
        },
        "caption": "Empat bagian sama besar, masing-masing 3; jumlahnya 12."
      }
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Model luas menunjukkan perkalian (10 + 4) × (20 + 3) sebagai empat bagian. Setiap bagian adalah hasil kali satu puluhan atau satuan, lalu semuanya dijumlahkan.",
      "notation": "(10 + 4) × (20 + 3) = 200 + 30 + 80 + 12",
      "caption": "Empat bagian itu adalah 200, 30, 80, dan 12. Jumlah keempatnya adalah hasil perkalian 14 × 23."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Garis bilangan menunjukkan 4 × 23 dipecah menjadi 4 × 20 = 80 dan 4 × 3 = 12. Kedua hasil itu dijumlahkan menjadi 80 + 12 = 92.",
      "notation": "4 × 20 = 80; 4 × 3 = 12; 80 + 12 = 92",
      "caption": "Empat lompatan dari 20 mencapai 80, lalu empat lompatan dari 3 mencapai 12. Kedua lompatan itu berakhir di 92."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Berkerja 23 dikalikan dengan 4.",
      "steps": [
        {
          "move": "Pisahkan 23 menjadi 20 dan 3 sebelum Anda perkalian.",
          "why": "23 bukan fakta yang Anda ketahui di kepala. 23 adalah. Pembagian mengubah satu produk keras menjadi dua produk mudah."
        },
        {
          "move": "Perkalikan setiap bagian dengan 4. Dua puluh empat menjadi 80. Tiga empat menjadi 12.",
          "why": "Kedua bagian mendapatkan angka yang sama 4. Bersama-sama mereka adalah bilangan bulat."
        },
        {
          "move": "Tambahkan bagian: 92. Bawa sepuluh dari 12 ke kolom sepuluh.",
          "why": "Delapan puluh dua membuat dua puluh sembilan. sepuluh di dalam dua belas adalah mengapa metode mencatat carry."
        }
      ],
      "answer": "92"
    },
    {
      "id": "w2",
      "prompt": "Berkerja 23 dikalikan dengan 14.",
      "steps": [
        {
          "move": "Pembagi 14 menjadi 10 dan 4. Perkalikan 23 dengan setiap bagian.",
          "why": "Empat belas baris dari dua puluh tiga adalah sepuluh baris ditambah empat baris."
        },
        {
          "move": "Empat baris menghasilkan 92. Sepuluh baris menghasilkan 230. Perkalian dengan sepuluh gerakan setiap satu digit kolom kiri.",
          "why": "1 di 14 adalah di kolom sepuluh. itu dikalikan dengan sepuluh, bukan satu. pergeseran itu mengapa baris kedua dimulai satu kolom tersisa."
        },
        {
          "move": "Tambahkan kedua produk parsial. 230 ditambah 92 adalah 322.",
          "why": "Dua bagian adalah dua bagian dari satu persegi panjang. jumlahnya adalah jumlah kursi. menulis 23 bukan 230 kehilangan dua ratus."
        }
      ],
      "answer": "322"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Garis kedua dari metode tertulis adalah produk yang ditulis kembali.",
      "whyItFails": "Garis kedua dikalikan dengan angka sepuluh. Jadi setiap digit di dalamnya adalah sepuluh kali lebih besar. Dua puluh tiga kali 1 dari empat belas adalah dua ratus tiga puluh. itu tidak dua puluh tiga. meninggalkan shift kehilangan dua ratus. kemudian 23 kali 14 memberi 115, sekitar sepertiga dari jawaban yang benar.",
      "correction": "Tuliskan nol di kolom satu baris kedua. Atau mulai satu kolom kiri. Katakan dengan keras bahwa baris itu menghitung puluhan. Penempatan adalah matematika. Ini bukan pilihan tata letak.",
      "contrast": {
        "wrong": "23 × 14 = 23 + 92 = 115",
        "right": "23 × 14 = 230 + 92 = 322"
      }
    },
    {
      "id": "m2",
      "belief": "Perkalian selalu membuat angka lebih besar. Jadi suatu produk harus lebih besar dari kedua faktor.",
      "whyItFails": "Perkalian hanya tumbuh jumlah ketika perkalian lebih dari satu. Setengah dari setengah adalah seperempat. Jadi 0,5 kali 0,5 adalah 0.25. Itu lebih kecil dari kedua faktor. Faktor adalah salah satu dari angka yang Anda perkalian. Seorang siswa yang berpikir sebaliknya menerima titik di tempat yang salah. 2.5 sesuai dengan harapan. 0.25 tidak.",
      "correction": "Prediksi ukuran sebelum Anda menghitung. Dua persepuluh dari tiga persepuluh harus kurang dari tiga persepuluhan. Jika digit memberikan jawaban yang lebih besar, titiknya berada di tempat yang salah. Prediksi menangkapnya.",
      "contrast": {
        "wrong": "0.5 × 0.5 = 2.5, karena perkalian membuat angka lebih besar",
        "right": "0.5 × 0.5 = 0.25, karena setengah dari setengah adalah seperempat"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Pergi 68 dikalikan dengan 7.",
      "hint": "Pembagi 68 menjadi 60 dan 8, lalu perkalikan setiap bagian dengan 7.",
      "answer": "476, karena 60 tujuh adalah 420 dan 8 tujuh adalah 56",
      "feedback": {
        "correct": "Pembagian berdasarkan nilai tempat membuat kedua produk berada di dalam tabel.",
        "incorrect": "Enam puluh tujuh membuat 420 dan delapan tujuh membuat 56; menambahkan mereka menghasilkan 476."
      }
    },
    {
      "id": "p2",
      "prompt": "Perbaiki 34 × 12. Katakan mengapa baris kedua dimulai satu kolom kiri.",
      "hint": "12 adalah 10 dan 2, dikalikan dengan masing-masing dan garis hasil dengan nilai tempat.",
      "answer": "408, karena 34 sepuluh adalah 340 dan 34 pasangan adalah 68",
      "feedback": {
        "correct": "Anda menempatkan puluhan produk di mana nilainya milik.",
        "incorrect": "1 dari 12 bernilai 10 jadi 34 kali itu adalah 340, bukan 34."
      }
    },
    {
      "id": "p3",
      "prompt": "Tanpa menghitung, memutuskan apakah 0,4 dikalikan dengan 0,6 lebih atau kurang dari 0,4.",
      "hint": "Multiplikatornya di bawah satu, jadi tanyakan berapa pecahan 0,4 yang Anda ambil.",
      "answer": "Kurang, karena enam persepuluh dari 0.4 adalah bagian dari 0.4",
      "feedback": {
        "correct": "Prediksi adalah cek yang menangkap titik yang salah.",
        "incorrect": "Anda mengambil enam persepuluh dari 0,4, yang harus lebih kecil dari 0,4 itu sendiri."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Berkerja 36 dikalikan dengan 17.",
      "modelAnswer": "612",
      "marking": [
        "Perkalian dengan angka sepuluh sebagai sepuluh, memindahkan produk satu kolom ke kiri: 36 sepuluh adalah 360, bukan 36.",
        "Tambahkan kedua produk parsial: 360 ditambah 252 sama dengan 612."
      ],
      "check": {
        "accepted": [
          "612"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang siswa menulis 23 dikalikan dengan 14 menjadi 115, menulis 23 dan kemudian 92 pada baris berikutnya dan menambahkan. Jelaskan kesalahan dan berikan jawaban yang benar.",
      "modelAnswer": "Garis kedua adalah hasil dari 23 dengan 1 dalam 14, dan 1 bernilai sepuluh, jadi garis harus 230 bukan 23. Empat belas baris dari dua puluh tiga adalah sepuluh baris dari dua puluh satu ditambah empat baris, yang adalah 230 ditambah 92, memberikan 322.",
      "marking": [
        "Mengidentifikasi bahwa 1 dalam 14 dikalikan sebagai sepuluh, bukan sebagai satu.",
        "Menampilkan hasil parsial kedua sebagai 230, atau menjelaskan pergeseran kolom.",
        "Itu memberikan 322 dan menghubungkannya ke dua bagian persegi panjang."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Tanpa menghitung hasil, tentukan apakah 0,6 dikalikan 0,8 lebih besar atau lebih kecil dari 0,6. Jelaskan keputusan Anda.",
      "modelAnswer": "Ini lebih kecil. 0,8 adalah kurang dari satu, jadi perkalian dengan itu membutuhkan delapan persepuluh dari 0,6 daripada menambahkannya. Bagian dari jumlah positif lebih kecil dari jumlah keseluruhan, jadi hasil adalah 0,48, di bawah 0,6.",
      "marking": [
        "menyatakan bahwa 0,8 adalah di bawah satu, jadi operasi mengambil bagian dari 0,6.",
        "Kesimpulan bahwa produk lebih kecil dari 0.6, tidak lebih besar.",
        "Memberikan 0.48 sebagai nilai konsisten."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Berkerja 27 dikalikan dengan 43.",
      "modelAnswer": "1161",
      "marking": [
        "Pembagi 43 menjadi 40 dan 3, menjaga nilai puluhan dari 4.",
        "Menggunakan 27 × 40 = 1.080 dan 27 × 3 = 81, kemudian menambahkan mereka untuk mendapatkan 1.161."
      ],
      "check": {
        "accepted": [
          "1161",
          "1,161"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah kerikil menutupi lantai dua belas kerikil lebar dan tiga puluh empat kerikil panjang, dan memiliki 400 kerikil di van. Gunakan perkalian yang Anda bisa membenarkan. Tentukan apakah van tahan cukup. Jelaskan bagaimana Anda tahu jawabannya adalah ukuran yang tepat.",
      "whyItTransfers": "Angka-angka membutuhkan metode dua digit, pertanyaan meminta keputusan bukan produk, dan siswa harus membenarkan ukuran jawaban dalam pengaturan di mana kesalahan memiliki biaya.",
      "answer": "Lantai membutuhkan 408 ubin, karena 34 sepuluh adalah 340 dan 34 dua adalah 68. Van dapat menahan 400, jadi delapan pendek; perkiraan sekitar 400 mengkonfirmasi ukuran.",
      "marking": [
        "Perkalikan 34 dengan 12, membagi 12 menjadi 10 dan 2.",
        "Berikan 408 dan membandingkannya dengan 400.",
        "Menyatakan keputusan, bahwa van pendek, konsisten dengan produk."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Berkerja 46 dikalikan dengan 3.",
      "answer": "138, karena 40 tiga adalah 120 dan 6 tiga adalah 18.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tanpa menghitung, apakah 0,7 dikalikan 0,8 lebih atau kurang dari 0,7?",
      "answer": "Kurang, karena delapan persepuluh dari 0.7 adalah bagian dari itu.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Sebuah segi empat berukuran 18 jubin lebar dan 24 jubin panjang.",
      "answer": "Pembagian 24 menjadi 20 dan 4: 18 kali 20 adalah 360, dan 18 kali 4 adalah 72; dua produk parsial menambah 432.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Perkalian bergabung dengan kelompok yang sama.",
    "Pembagian angka dengan nilai tempat mengubah satu produk keras menjadi dua produk mudah.",
    "Jadi hasil parsialnya bergerak satu kolom ke kiri.",
    "Perkalian dengan angka di bawah satu membutuhkan bagian. Jadi produknya lebih kecil."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap produk parsial diumumkan dengan perkalian yang menghasilkannya, sehingga pergeseran kolom dijelaskan daripada terlihat."
    },
    {
      "need": "dyslexia",
      "alternative": "Model area dilabel dengan keempat produk parsial, dan metode tertulis ditunjukkan di sampingnya dengan label yang cocok."
    },
    {
      "need": "motor",
      "alternative": "Produk parsial dapat dimasukkan satu per baris dengan garis baris yang ditangani oleh halaman, sehingga metode tidak hilang karena kesalahan jarak."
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
