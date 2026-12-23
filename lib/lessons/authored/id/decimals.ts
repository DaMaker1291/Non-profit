import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Bilangan desimal
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "decimals",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: desimal dan nilai tempat desimal",
    "level": "Tahap Kunci 3 menuju GCSE Lebih Tinggi",
    "note": "Ungkapan obyektif terhadap konten subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Perbandingan dua angka desimal dengan kolom pertama yang berbeda, bukan dengan berapa banyak digit yang mereka miliki.",
      "evidence": "Diberi 0,45 dan 0,5, siswa mengatakan 0,5 lebih besar karena kolom kesepuluh memegang 5 terhadap 4, dan tidak berpendapat dari 45 lebih besar dari 5."
    },
    {
      "statement": "Tuliskan pecahan desimal sebagai pecahan atas sepuluh, seratus atau seribu. Ubah pecahan itu kembali menjadi pecahan desimal.",
      "evidence": "Pelajar menulis 0.07 sebagai tujuh peratus dan menulis tiga persepuluh sebagai 0.3, menamakan penyebut dari kolom digit duduk di."
    },
    {
      "statement": "Perkalikan dua desimal dan letakkan titik dengan memikirkan seberapa besar jawabannya.",
      "evidence": "Pelajar bekerja 0.3 dikalikan dengan 0.2 sebagai 0.06 dan mengatakan jawabannya lebih kecil dari kedua faktor, karena dua persepuluh dari tiga persepuluh adalah enam ratus."
    },
    {
      "statement": "Ubahkan desimal berulang menjadi pecahan. Gunakan sebutan untuk mengatakan apakah pecahan berakhir atau berulang.",
      "evidence": "Pelajar mengubah 0.272727... menjadi 3/11 dengan mengurangi salinan yang dipindahkan, dan mengatakan bahwa 5/12 harus berulang karena 12 memiliki faktor prima 3 serta 2."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "fractions",
      "division"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dalam angka 452, berapa nilai 4 dan mengapa?",
        "answer": "Empat ratus, karena berada di kolom ratusan: angka bernilai nilai nominalnya dikalikan kolom yang diduduki.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Apa yang terjadi pada nilai digit ketika ia bergerak satu kolom ke kiri?",
        "answer": "Ini menjadi bernilai sepuluh kali lebih banyak, karena setiap kolom adalah sepuluh dari kolom di sebelah kanannya.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Apa yang ditulis tiga persepuluh sebagai pecahan, dan apa yang ditulis seperempat sebagai desimal?",
        "answer": "Tiga persepuluh adalah 3/10 dan satu perempat adalah 0,25. Pelajaran mengubah antara pecahan dan desimal sepanjang. Jika salah satu konversi tidak aman, baca bagian pecahan dan desimal dari pelajaran prasyarat sebelum melanjutkan.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d4",
        "question": "Apa 5 dibagi 12 sebagai desimal?",
        "answer": "Jika pembagian panjang tidak aman, bekerja melalui 5 ÷ 12 satu digit pada satu waktu, membawa setiap sisa, sebelum bagian berulang-desimal.",
        "targets": [
          "division"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Waktu dua pelari dicetak. Satu adalah 10,9 detik. yang lain adalah 10,45 detik. waktu dengan lebih banyak digit, 10,45, adalah yang tercepat. 45 per cent kurang dari sembilan per sepuluh. Menghitung digit memberi tahu Anda sebaliknya.",
    "why": "Sebuah titik desimal bukanlah bilangan bulat dengan titik di ujungnya. Ini adalah baris kolom yang sama yang sudah Anda ketahui. Mereka melanjutkan melewati kolom. Titik desimal hanya menandai di mana kolom satu berhenti. Setelah Anda melihat itu, membandingkan desimal berarti membandingkan kolom. Mengganda mereka berarti menghitung kolom. Pelajaran ini juga menggunakan pecahan dan pembagian. Dua pertanyaan pembukaan terakhir memeriksa dasar itu. Jika salah satu hilang, gunakan pecahan atau pelajaran pembagian terlebih dahulu."
  },
  "explanation": [
    {
      "heading": "Tanda titik di mana mereka berhenti",
      "paragraphs": [
        "Kolom kiri dari titik menghitung keseluruhan: satu, puluhan, ratusan. Setiap kolom adalah sepuluh kali yang di sebelah kanannya. Kolom di sebelah kanan melanjutkan pola yang sama. Ini adalah nilai tempat, dibawa melewati titik. Titik adalah titik desimal. Ini memisahkan kolom satu dari persepuluh. Kolom pertama menghitung persepuluh. yang berikutnya menghitung persepuluh . Setiap adalah persepuluh dari kolom di sebelah kirinya. Jadi, desimal adalah satu baris kolom.",
        "Itulah mengapa 0.3 dibaca sebagai tiga persepuluh. Ini bukan hanya titik nol tiga. Nama harus mengatakan kolom mana digit duduk di. 3 duduk di kolom persepuluh. Jadi itu menghitung tiga dari mereka. Tiga persepuluh adalah jumlah yang sama dengan pecahan tiga atas sepuluh. Angka tidak berubah artinya. Itu masih merupakan hitungan. Apa yang berubah adalah ukuran hal yang dihitung. Angka atas pecahan adalah pemanggil. Angka bawah adalah penyebut."
      ]
    },
    {
      "heading": "A nol di akhir diam",
      "paragraphs": [
        "0 pada akhir desimal tidak mengubah apa-apa. Ini menghitung nol per ratus atau nol per ribu. Jadi 0.50 dan 0.5 adalah angka yang sama. 2.700 adalah 2.7.",
        "0 antara titik dan digit melakukan pekerjaan yang berlawanan. di 0.05 0 mengisi kolom kesepuluh. kolom itu kosong. 5 menghitung peratus, jadi itu adalah lima peratus. Hapuskan nol itu dan Anda mendapatkan 0.5. itu adalah lima persepuluh, sepuluh kali lebih besar. nol dalam memegang kolom terbuka. nol di 3.040 melakukan hal yang sama."
      ]
    },
    {
      "heading": "Perkalikan digit, lalu hitung kolom",
      "paragraphs": [
        "Untuk mengalikan dua desimal, perkalikan digit sebagai bilangan bulat. Kemudian memutuskan ke mana titiknya. Tiga desimal dikalikan dua desimal meminta dua desimal dari tiga desimal. Tiga times dua adalah enam. Satu desimal dari sepuluh adalah satu ratus. Jadi jawabannya adalah enam ratus, 0.06. Jawaban memiliki banyak tempat desimal seperti dua faktor bersama-sama.",
        "Jawabannya lebih kecil dari kedua faktor. Hal itu mengejutkan para peserta didik yang mengharapkan perkalian untuk meningkatkan angka. Perkalian hanya tumbuh angka ketika perkalian lebih dari satu. Perkalian di bawah satu mengambil bagian dari jumlah. Setengah dari setengah adalah seperempat. Dua persepuluh dari tiga persepuluh adalah kurang dari tiga persepuluhan. Periksa arah itu untuk menangkap titik yang salah."
      ]
    },
    {
      "heading": "Beberapa pecahan tidak berakhir",
      "paragraphs": [
        "Pembagian 1 dengan 3. sisa adalah 1 setiap kali. sepuluh dibagi 3 adalah 3, sisa 1. Kemudian pembagian yang sama terjadi lagi. Jadi 3 mengulangi selamanya. Kita menulis 0,333 ... atau menempatkan titik di atas 3. Sebuah desimal yang berhenti berakhir. Desimal yang mengulangi selamanya berulang. Titik-titik ini bukan tanda dari jawaban perkiraan. Mereka menunjukkan bahwa blok mengulangi tanpa akhir. Dengan cara yang sama 1/6 = 0.1666..., di mana 6 mengulangi. Dan 1/7 = 0.142857142857..., di mana enam digit 142857 siklus.",
        "Jika suatu pecahan berakhir tergantung pada penyebutnya. Penyebutannya adalah angka bawah. Sebuah desimal akhir dapat ditulis dengan penyebut 10, 100 atau 1000. Angka-angka tersebut hanya dibangun dari bilangan prima 2 dan 5. Jadi pecahan dalam bentuk paling sederhana hanya berakhir dalam satu kasus. Penyebutnya tidak harus memiliki faktor prima selain 2 dan 5. Ambil 3/8. 8 adalah 2 kubit, jadi 3/8 = 0,375, dan berakhir. Ambil 5/12. 12 = 2² × 3. 2 kecil adalah indeks. Ini berarti 2 dikalikan sendiri. Tidak ada pangkat sepuluh dibagi dengan 3. Jadi 5/12 berulang. Faktor 3 memaksa pembagian untuk ber siklus."
      ]
    },
    {
      "heading": "A decimal berulang dapat menjadi pecahan",
      "paragraphs": [
        "Dengan mengulang ekor memungkinkan konversi. Ambil x = 0,272727... perkalikan dengan 100. Itu memindahkan titik melewati satu blok penuh: 100x = 27,272727... Kedua angka memiliki digit yang sama setelah titik. Jadi mengurangi x menghilangkan ekor. 99x = 27, dan x = 27/99 = 3/11. Multiplikator adalah 10 ke panjang blok. Sebuah blok dua digit membutuhkan 100.",
        "Kadang-kadang hanya sebagian dari bagian desimal yang berulang. Kemudian beralih dengan panjang seluruh bagian berulang pertama. Ambil x = 0.41666... . Kemudian 100x = 41.666... dan 10x = 4.1666... . Mengurangkan memberikan 90x = 37.5. Jadi x = 37.5/90 = 375/900 = 5/12. Argumen yang sama menyelesaikan 0.999... . 10x = 9.999..., jadi 9x = 9 dan x = 1."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Tabel menunjukkan bilangan yang sama dalam bentuk desimal dan pecahan. Satu angka di belakang koma berarti persepuluhan, dua angka berarti perseratusan.",
      "notation": "0.3 = 3/10 0.07 = 7/100 0.25 = 25/100",
      "caption": "0.3 sama dengan 3/10, 0.07 sama dengan 7/100, dan 0.25 sama dengan 25/100. Banyak angka di belakang koma menentukan penyebutnya."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "Garis bilangan menunjukkan posisi 0.09 dan 0.10. Karena 0.09 berada di kiri 0.10, maka 0.09 lebih kecil.",
      "notation": "0.09 — 0.10",
      "caption": "Kedua bilangan memiliki angka 0 dan 9 atau 1 yang mirip, tetapi lihat nilai tempatnya. 9 perseratusan lebih kecil dari 10 perseratusan.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0.08,
          "max": 0.11,
          "ticks": [
            {
              "value": 0.08,
              "label": "0.08"
            },
            {
              "value": 0.11,
              "label": "0.11"
            }
          ],
          "marks": [
            {
              "value": 0.09,
              "label": "0.09"
            },
            {
              "value": 0.1,
              "label": "0.10"
            }
          ]
        },
        "caption": "9 per cent berada di sebelah kiri dari 10 per cent. skala menunjukkan betapa kecilnya celah. Namun 9 dan 1 terlihat jauh berbeda. kolom persepuluh menentukan, bukan digit."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "Model luas menunjukkan 0.3 × 0.2 sebagai kotak yang dibagi menjadi 100 sel. Tiga persepuluh dari dua persepuluh menghasilkan 6 sel dari 100, yaitu 0.06.",
      "notation": "0.3 × 0.2 = 0.06",
      "caption": "Setiap sel mewakili seperseratus. Enam sel yang diarsir berarti 0.06, jadi persepuluh kali persepuluh menghasilkan perseratus."
    },
    {
      "id": "r4",
      "kind": "maths.expression",
      "body": "Tabel menunjukkan pembagian yang tidak pernah bersisa nol, jadi desimalnya berulang. Tiga titik menandai bagian yang terus berulang.",
      "notation": "1/3 = 0.333... 1/6 = 0.1666... 1/7 = 0.142857142857...",
      "caption": "1/3 berulang 3, 1/6 berulang 6, dan 1/7 berulang 142857. Panjang blok yang berulang membantu mengubah desimal kembali menjadi pecahan."
    },
    {
      "id": "r5",
      "kind": "maths.expression",
      "body": "x adalah bilangan desimal berulang, tanpa satuan. Langkah persamaan menunjukkan 100x = 27.272727..., lalu 99x = 27, sehingga x = 27/99 = 3/11.",
      "notation": "x = 0.272727... 100x = 27.272727... 99x = 27 x = 27/99 = 3/11",
      "caption": "Mengalikan dengan 100 membuat satu blok berulang muncul di kedua sisi. Mengurangkan menghilangkan ekor berulang dan menyisakan persamaan bilangan bulat."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Yang mana yang lebih besar, 0.09 atau 0.1? Jelaskan jawaban Anda.",
      "steps": [
        {
          "move": "Tuliskan kedua angka dengan jumlah desimal yang sama. Sekarang kolom berbaris.",
          "why": "Perbandingan kerja kolom dengan kolom. Kolom berbaris hanya jika kedua angka menunjukkan kolom yang sama. Menulis 0.1 sebagai 0.10 menempatkan digit di kolom ke-ratus."
        },
        {
          "move": "Perbandingan kolom kesepuluh pertama: 0 vs 1.",
          "why": "Kolom tertinggi yang berbeda menyelesaikan perbandingan. Persepuluh bernilai lebih dari jumlah persetelah di bawahnya. Di sini ia memutuskan jawaban sekaligus."
        },
        {
          "move": "Jadi 0.1 lebih besar. periksa dengan jumlah yang Anda tahu.",
          "why": "Sepuluh per cent adalah satu per sepuluh, yang adalah sepuluh sen terhadap sembilan sen dari 0.09. Cek uang setuju dengan kolom."
        }
      ],
      "answer": "0.1 lebih besar, karena kolom kesepuluhnya memegang satu terhadap nol"
    },
    {
      "id": "w2",
      "prompt": "Perbaiki 0.4 dikalikan dengan 0.3.",
      "steps": [
        {
          "move": "Perkalikan angka-angka seolah-olah titik-titiknya tidak ada. Empat kali tiga adalah dua belas.",
          "why": "Angka-angka berperilaku seperti dalam perkalian bilangan bulat. Hanya titik yang dipertanyakan. Lakukan digit pertama, kemudian letakkan titik."
        },
        {
          "move": "Hitunglah tempat desimal. Satu di 0.4 dan satu di 0.3, jadi jawabannya membutuhkan dua.",
          "why": "Persepuluh kali persepuluh adalah persepuluh. Setiap titik desimal dalam faktor menambahkan satu tempat ke jawaban. Dua tempat total di sini."
        },
        {
          "move": "Tempatkan titik untuk mencapai 0.12. Kemudian periksa ukuran terhadap faktor.",
          "why": "Tiga persepuluh dari empat persepuluh harus menjadi bagian kecil dari 0.4. 0.12 adalah sedikit kurang dari setengahnya. titik yang salah memberikan 1.2, yang lebih besar dari kedua faktor. Itu tidak mungkin."
        }
      ],
      "answer": "0.12"
    },
    {
      "id": "w3",
      "prompt": "Tulis 0.41666... sebagai pecahan dalam bentuknya yang paling sederhana.",
      "steps": [
        {
          "move": "Biar x = 0.41666... dan dikalikan dengan 100. Jadi 100x = 41.666...",
          "why": "Blok berulang adalah satu digit 6. Angka pertama setelah titik, 4, tidak mengulangi. Perkalian dengan 100 memindahkan titik melewati 4 dan 6. Dalam 100x ekor berulang dimulai sekaligus."
        },
        {
          "move": "Juga dikalikan dengan 10: 10x = 4.1666... .",
          "why": "Kedua salinan yang dipindahkan harus memiliki ekor berulang yang sama. Kemudian mengurangi satu dari yang lain membatalkannya. 10x dipindahkan ke satu tempat, yang melintasi ekor ke atas."
        },
        {
          "move": "Pendapatan: 90x = 37.5. Jadi x = 37.5/90 = 375/900 = 5/12.",
          "why": "41.666... minus 4.1666... adalah 37.5. perkalikan atas dan bawah dengan 10 untuk membersihkan desimal. membagi keduanya dengan 75 untuk menyederhanakan. jawabannya kurang dari 1 dan dekat dengan 0.4, yang cocok."
        }
      ],
      "answer": "5/12"
    },
    {
      "id": "w4",
      "prompt": "Tuliskan 5/12 sebagai desimal, dan katakan apakah itu berakhir atau berulang.",
      "steps": [
        {
          "move": "Pembagi 5 dengan 12 dengan pembagian panjang.",
          "why": "Sebuah desimal adalah hasil pembagian. pembagian panjang menunjukkan mengapa sebuah desimal berhenti atau ber siklus. 50 dibagi 12 adalah 4 sisa 2. Turunkan nol untuk membuat 20. 20 dibagi 12 adalah 1 sisa 8."
        },
        {
          "move": "Teruskan. 80 dibagi 12 adalah 6 sisa 8. sisa 8 telah muncul sebelumnya.",
          "why": "Setelah sisa mengulangi, setiap digit setelahnya harus mengulangi. pembagian yang sama terjadi lagi."
        },
        {
          "move": "Jadi 5/12 = 0.41666..., yang berulang. periksalah denominatornya. 12 = 2² × 3",
          "why": "Untuk menentukan titik akhir, maka bilangan bulat harus memiliki titik akhir yang terdiri dari bilangan bulat."
        }
      ],
      "answer": "0.41666..., yang berulang"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "0.45 lebih besar dari 0.5, karena 45 lebih besar dari 5.",
      "whyItFails": "Angka-angka dibaca sebagai bilangan bulat. Yang memperlakukan keduanya seolah-olah mereka duduk di kolom yang sama. Mereka tidak. 0.45 adalah empat puluh lima per ratus. 0.5 adalah lima puluh per ratus. Lima puluh adalah jumlah yang lebih besar. Perbandingan string digit mengabaikan kolom yang memberi setiap digit ukurannya.",
      "correction": "Tambahkan angka yang sama dengan jumlah titik desimal. Kemudian bandingkan kolom dengan kolom dari kiri. Sebagai 0,45 dan 0,50, kolom kesepuluh membaca 4 versus 5. Pertanyaan diselesaikan sebelum Anda mencapai peratus.",
      "contrast": {
        "wrong": "0.45 lebih besar dari 0.5 karena 45 lebih besar dari 5",
        "right": "0,5 lebih besar dari 0,45, karena lima persepuluh adalah lima puluh persetus"
      }
    },
    {
      "id": "m2",
      "belief": "Perkalian selalu membuat angka lebih besar. jadi 0.3 kali 0.2 harus lebih dari 0.3.",
      "whyItFails": "Perkalian hanya tumbuh angka ketika perkalian lebih dari satu. Perkalian di bawah satu mengambil sebagian dari jumlah. Jadi jawaban harus lebih kecil dari jumlah yang Anda mulai. Jika Anda mengharapkan pertumbuhan, titik yang salah terlihat masuk akal.",
      "correction": "Bacalah perkalian sebagai pecahan dari jumlah: dua persepuluh dari tiga persepuluh. Satu persepuluh dari ketiga persepuluh adalah tiga persepuluh; dua dari mereka adalah enam persepuluh, yang lebih kecil dari tiga persepuluhan. Perkiraan memberi ukuran sebelum Anda menempatkan titik.",
      "contrast": {
        "wrong": "0.3 × 0.2 = 0.6, karena tiga kali dua adalah enam",
        "right": "0.3 × 0.2 = 0.06, karena persepuluh dikalikan persepuluh adalah persepuluh"
      }
    },
    {
      "id": "m3",
      "belief": "0,999... kurang dari 1, karena dimulai dengan 0 dan tidak pernah mencapai 1.",
      "whyItFails": "Notasi ini tidak menggambarkan proses yang berhenti hanya di bawah 1. Ini menamakan angka tunggal yang urutan 0.9, 0.99, 0.999, ... mendekati. Mari x = 0.999 ... . maka 10x = 9.999 ... . Pengurangan memberi 9x = 9, jadi x = 1. Tidak ada angka antara 0.999 ... dan 1. Jadi mereka adalah angka yang sama, ditulis dua cara.",
      "correction": "Perlakukan desimal berulang sebagai angka, bukan jumlah yang belum selesai. Gunakan argumen pengurangan. Jika dua angka berbeda, perbedaan mereka akan positif. Setiap salinan potong kurang dari 1 dengan jumlah yang menyusut di bawah batas mana pun. Jadi tidak ada perbedaan positif yang tersisa. Aljabar membuat persamaan akurat, bukan mendekati.",
      "contrast": {
        "wrong": "0.999... hanya di bawah 1",
        "right": "0.999... sama dengan 1"
      }
    },
    {
      "id": "m4",
      "belief": "Sebuah desimal yang terus selamanya tidak bisa menjadi pecahan. Jadi itu pasti tidak rasional.",
      "whyItFails": "Berjalan selamanya tidak sama dengan tidak memiliki pola. Desimal berulang mengulangi blok tetap. Metode pengurangan mengubah blok itu menjadi pecahan: 0.272727... = 3/11. Bilangan irasional, seperti akar persegi 2, tidak berakhir atau berulang. Desimal berulang rasional dengan konstruksi.",
      "correction": "Carilah blok yang berulang. Jika ada satu, perkalikan dengan 10 ke panjang blok. Kurangi angka asli dan selesaikan. Hasilnya adalah satu bilangan bulat atas yang lain. Itu membuatnya rasional. Hanya desimal tanpa blok berulang yang bisa irasional.",
      "contrast": {
        "wrong": "0.333... tidak rasional karena tidak pernah berakhir",
        "right": "0.333... sama dengan 1/3, jadi rasional"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Berapa nilai digit 7 di 0.27?",
      "hint": "Hitung kolom ke kanan titik: persepuluh pertama, kemudian persepuluh.",
      "answer": "Tujuh per cent, karena di kolom kedua setelah titik",
      "feedback": {
        "correct": "Anda menamakan kolom pertama, dan nilai mengikuti dari itu.",
        "incorrect": "7 tidak bernilai tujuh persepuluh. kolom persepuluh memegang 2; 7 adalah satu kolom ke kanan."
      }
    },
    {
      "id": "p2",
      "prompt": "Yang mana yang lebih besar, 0.6 atau 0.58?",
      "hint": "Tuliskan keduanya dengan dua titik desimal sebelum membandingkan apa pun.",
      "answer": "0.6 lebih besar, karena 0.60 memiliki enam persepuluh terhadap lima persepuluh",
      "feedback": {
        "correct": "Membuat tempat-tempat sama mengubah perbandingan digit menjadi perbandingan kolom.",
        "incorrect": "Bandingkan kolom persepuluh, bukan digit: 6 melawan 5 mengaturnya sebelum persepuluh penting."
      }
    },
    {
      "id": "p3",
      "prompt": "Perbaiki 0.5 dikalikan dengan 0.6. Katakan apakah jawaban harus lebih kecil dari 0.5.",
      "hint": "Perkalikan 5 dengan 6 terlebih dahulu, lalu tentukan berapa banyak titik desimal yang dibutuhkan jawaban.",
      "answer": "0,30, yang lebih kecil dari 0,5 karena enam persepuluh dari itu adalah bagian dari",
      "feedback": {
        "correct": "Dua tempat desimal, dan ukuran cek setuju dengan digit.",
        "incorrect": "Lima kali enam adalah tiga puluh, dan dua tempat desimal memberikan 0,30: jawaban dari 3 atau 0,3 memiliki titik di tempat yang salah."
      }
    },
    {
      "id": "p4",
      "prompt": "Tulis 1/6 sebagai desimal, dan katakan digit mana yang mengulangi.",
      "hint": "Pembagi 1 dengan 6 dan lihat sisa setelah digit pertama.",
      "answer": "0.1666..., jadi 6 mengulangi",
      "feedback": {
        "correct": "Anda mengikuti sisanya, yang membuat digit berulang terlihat.",
        "incorrect": "Satu dibagi enam bukan 0,16. Setelah digit pertama sisa adalah 4, dan menurunkan nol memberikan 40 dibagi 6, yang merupakan 6 sisa 4; 6 mengulangi."
      }
    },
    {
      "id": "p5",
      "prompt": "Tulis 0.444... sebagai pecahan dalam bentuknya yang paling sederhana.",
      "hint": "Biarkan x = 0.444..., lalu dikalikan dengan 10 dan dikurangi x.",
      "answer": "4/9, karena 10x minus x adalah 9x, dan 9x = 4",
      "feedback": {
        "correct": "Pengurangan menghapus ekor berulang dan meninggalkan persamaan bilangan bulat.",
        "incorrect": "Perkalian dengan 10 memberikan 4.444..., bukan 4. Kurangi x asli juga: 10x minus x adalah 9x, dan ekor membatalkan untuk meninggalkan 4."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tentukan 0.3 dikalikan dengan 0.2 dan berikan jawaban desimal.",
      "modelAnswer": "0.06",
      "marking": [
        "Mengganda angka untuk mendapatkan enam.",
        "Memberikan jawaban dua titik desimal, karena setiap faktor memiliki satu."
      ],
      "check": {
        "accepted": [
          "0.06",
          ".06",
          "0.060"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang siswa mengatakan 0,45 harus lebih besar dari 0,5 karena 45 lebih besar dari 5. Jelaskan apa yang salah dengan penalaran. Tunjukkan perbandingan yang menyelesaikan hal itu.",
      "modelAnswer": "Pertimbangan membandingkan digit seolah-olah mereka adalah bilangan bulat dalam kolom yang sama, tetapi mereka tidak: 0.45 adalah empat puluh lima per ratus dan 0.5 adalah lima per sepuluh, yang merupakan lima puluh per ratus. Ditulis dengan jumlah tempat desimal yang sama, 0.45 dan 0.50, kolom kesepuluh membaca 4 melawan 5, jadi 0.5 adalah jumlah yang lebih besar. Angka digit tidak relevan; kolom adalah apa yang memberikan nilai digit.",
      "marking": [
        "menyatakan bahwa dua digit nomor duduk di kolom yang berbeda.",
        "Mengubah keduanya menjadi peratus, atau pads 0.5 sampai 0.50, untuk membandingkan seperti dengan seperti.",
        "Kesimpulan bahwa 0,5 lebih besar, konsisten dengan perbandingan kolom."
      ]
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Tuliskan 0.272727... sebagai pecahan dalam bentuk termudah. Tunjukkan pengurangan yang menghilangkan bagian berulang.",
      "modelAnswer": "Jika x = 0,272727... kemudian 100x = 27,2727..., karena perkalian dengan 100 menggeser titik melewati satu blok penuh dua digit. Mengurangi x dari 100x menghasilkan 99x = 27, jadi x = 27/99 = 3/11.",
      "marking": [
        "Bagian (a): 100x − x = 27 (1 tanda).",
        "Bagian (b): menulis pecahan 27/99 (1 tanda).",
        "Bagian (b): menyederhanakan 27/99 menjadi 3/11 (1 tanda)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Biar x = 0.272727... apa itu 100x − x?",
            "marks": 1,
            "answer": 27,
            "explanation": "100x = 27.272727... dan x = 0.272727..., jadi pengurangan memberikan 27 persis. buntut berulang identik dalam kedua angka dan pembatalan."
          },
          {
            "id": "b",
            "prompt": "Jadi tulis x sebagai pecahan dalam bentuknya yang paling sederhana.",
            "marks": 2,
            "response": "short",
            "short": [
              {
                "id": "b1",
                "marks": 2,
                "label": "3/11",
                "accept": [
                  "3/11",
                  "3 / 11"
                ]
              }
            ],
            "explanation": "Pengurangan memberikan 99x = 27, jadi x = 27/99. Kedua angka dibagi dengan 9, menghasilkan 3/11. Jawaban kurang dari 1 dan dekat dengan 0.27, yang cocok dengan desimal asli."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "structured",
      "prompt": "Tuliskan 5/12 sebagai desimal. Gunakan titik atau ellipsis untuk menunjukkan bagian yang berulang.",
      "modelAnswer": "Dengan notasi titik, titik berada di atas 6.",
      "marking": [
        "Bagian (a): menulis 0.41666... dan menunjukkan 6 mengulangi (1 tanda).",
        "Bagian (b): mengidentifikasi 6 sebagai digit berulang (1 tanda)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tulis 5/12 sebagai desimal, terus sampai digit mengulangi.",
            "marks": 1,
            "response": "short",
            "short": [
              {
                "id": "a1",
                "marks": 1,
                "label": "0.41666... dengan 6 mengulangi",
                "accept": [
                  "0.41666...",
                  "0.4166...",
                  "0.416 recurring",
                  "0.41 6 recurring"
                ]
              }
            ],
            "explanation": "Pembagian 5 dengan 12 memberikan 0,4 dengan sisa 2, kemudian 0,41 dengan sisa 8, kemudian 0,416 dengan sisa 8 lagi. sisa 8 mengulangi, jadi angka 6 mengulangi selamanya: 0.41666... ."
          },
          {
            "id": "b",
            "prompt": "Angka mana yang mengulangi?",
            "marks": 1,
            "answer": 6,
            "explanation": "Setelah digit 4 dan 1, sisa 8 terus kembali, jadi setiap digit berikutnya adalah 6. Bagian berulang adalah digit tunggal 6."
          }
        ]
      }
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa 5/12 berulang bukan berakhir.",
      "modelAnswer": "12 = 2 × 2 × 3. Sebuah pecahan dalam bentuk paling sederhana memiliki desimal akhir hanya ketika penyebutnya dapat ditulis menggunakan pangkat 2 dan 5, karena itu adalah satu-satunya faktor prima dari 10, 100, 1000 dan penyebut lain yang memberikan desimal akhir. Faktor 3 dalam 12 tidak dapat dibatalkan karena 5 dan 12 tidak berbagi faktor umum, sehingga tidak ada pangkat sepuluh adalah ganda dari 12.",
      "marking": [
        "Menulis 12 = 2 kuadrat kali 3, atau daftar bilangan prima 2, 2 dan 3 (1 tanda).",
        "menyatakan bahwa desimal akhir membutuhkan penyebut yang hanya dibangun dari 2s dan 5s (1 tanda).",
        "Kesimpulan bahwa faktor 3 membuat decimal berulang, mencatat bahwa 5/12 sudah dalam bentuk yang paling sederhana (1 tanda)."
      ]
    },
    {
      "id": "a6",
      "kind": "constructed-response",
      "prompt": "Seorang siswa mengatakan 0,999... harus kurang dari 1 karena dimulai dengan 0. Jelaskan, menggunakan aljabar, mengapa 0,999... = 1.",
      "modelAnswer": "Jika x = 0,999... kemudian 10x = 9,999... . Mengurangi x dari 10x memberikan 9x = 9, jadi x = 1. Pengurangan adalah tepat: ekor tak terbatas identik dan membatalkan. Tidak ada angka antara 0,999... dan 1, jadi kedua notasi nama angka yang sama. 0 sebelum titik menggambarkan digit pertama, bukan nilai yang berhenti kurang dari 1.",
      "marking": [
        "Set x = 0.999... dan dikalikan dengan 10 (1 tanda).",
        "Mengurangi untuk mendapatkan 9x = 9 (1 tanda).",
        "Mengakhiri x = 1 dan menjelaskan bahwa ekor berulang membatalkan persis, daripada dibulatkan (1 tanda)."
      ]
    },
    {
      "id": "a7",
      "kind": "structured",
      "prompt": "Tuliskan 0.41666 sebagai pecahan dalam bentuk termudah. Tunjukkan dua perkalian yang Anda kurangkan.",
      "modelAnswer": "Jadi, kita harus menghitung x = 0.41666... kemudian 100x = 41.666... dan 10x = 4.1666... dengan mengurangi 90x = 37.5, jadi x = 37.5/90 = 375/900 = 5/12.",
      "marking": [
        "Bagian (a): 100x − 10x = 37.5 (1 tanda).",
        "Bagian (b): menulis 375/900 (1 tanda).",
        "Bagian (b): menyederhanakan 375/900 menjadi 5/12 (1 tanda)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Biar x = 0.41666... apa itu 100x − 10x?",
            "marks": 1,
            "answer": 37.5,
            "explanation": "100x = 41.666... dan 10x = 4.1666..., jadi pengurangan memberikan 37.5."
          },
          {
            "id": "b",
            "prompt": "Jadi tulis x sebagai pecahan dalam bentuknya yang paling sederhana.",
            "marks": 2,
            "response": "short",
            "short": [
              {
                "id": "b1",
                "marks": 2,
                "label": "5/12",
                "accept": [
                  "5/12",
                  "5 / 12"
                ]
              }
            ],
            "explanation": "Pengurangan memberi 90x = 37,5, jadi x = 37,5/90. Mengganda penghitung dan penyebut dengan 10 memberi 375/900, dan membagi keduanya dengan 75 memberi 5/12."
          }
        ]
      }
    },
    {
      "id": "a8",
      "kind": "constructed-response",
      "prompt": "Tuliskan 0.07 sebagai pecahan dalam bentuk termudah. Tuliskan 3/10 sebagai desimal. Jelaskan apa yang dikatakannya kolom di setiap arah.",
      "modelAnswer": "0.07 adalah 7 per cent, atau 7/100; 0 di kolom kesepuluh mengatakan bahwa kolom kosong dan 7 menghitung per cent. 3/10 adalah 0,3, karena 3 berada di kolom kesepuluhan, kolom pertama setelah titik. Titik menandai di mana yang berakhir; kolom setelah itu menghitung persepuluh dan per cent, jadi penyebut 10 atau 100 peta langsung ke kolom tersebut.",
      "marking": [
        "Berikan 7/100 untuk 0.07, bukan 7/10.",
        "Berikan 0.3 untuk 3/10.",
        "Menjelaskan kolom persepuluh dan persepuluh dan peran nol dalam."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah label farmasi menulis 0,5 mg dan yang kedua menulis 0,45 mg. Seorang pasien mengatakan label kedua harus dosis yang lebih besar karena memiliki lebih banyak digit. Dosis mana yang lebih besar, dan apa yang Anda katakan untuk memperbaiki alasan tanpa hanya mengulangi aturan?",
      "whyItTransfers": "Seting adalah label obat bukan lembar kerja, dan jawaban yang salah memiliki konsekuensi. Pelajar harus menggunakan perbandingan kolom untuk memperbaiki keyakinan daripada menghitung jawaban.",
      "answer": "Dosis 0,5 mg lebih besar: lima persepuluh adalah lima puluh persetan terhadap empat puluh lima persetan.",
      "marking": [
        "Mengidentifikasi 0.5 mg sebagai dosis yang lebih besar.",
        "Menjelaskan perbandingan dalam peratus, atau dengan padding 0,5 sampai 0,50.",
        "Membagi jumlah digit dari ukuran jumlah."
      ]
    },
    {
      "id": "t2",
      "prompt": "Sebuah kas dibagi £ 1 sama antara tiga orang. Itu menunjukkan setiap saham sebagai £ 0,33, dan pelanggan mengatakan kas telah kehilangan sen. Jelaskan apa yang tepat saham. Katakan mengapa tampilan itu bulat. Katakan apakah satu sen telah hilang.",
      "whyItTransfers": "Pelajar harus membedakan nilai berulang yang tepat dari tampilan bulat, dan berpikir tentang di mana pecahan sen yang hilang pergi daripada memperlakukan tampilan sebagai jawaban.",
      "answer": "Setiap saham yang tepat adalah 1/3 = £ 0,333..., yang berulang. Kas menunjukkan £ 0,33 karena menampilkan uang ke sen terdekat. Tiga tampilan £ 0,33 menambah £ 0,99, tetapi sen tidak hilang: saham yang tepat menambah £ 1, dan pembayaran tunai akan membutuhkan keputusan putar.",
      "marking": [
        "Berikan bagian yang tepat sebagai 1/3 atau £0.333... (1 nilai).",
        "Menjelaskan bahwa £ 0,33 adalah tampilan bulat untuk sen terdekat (1 poin).",
        "Akun untuk uang rupiah yang tampak tanpa mengklaim jumlah saham yang tepat hingga £ 0,99 (1 poin)."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Yang mana yang lebih besar, 0.7 atau 0.65?",
      "answer": "0,7, karena tujuh persepuluh adalah tujuh puluh persatus melawan enam puluh lima.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Perbaiki 0.5 dikalikan dengan 0.4.",
      "answer": "0,2, karena lima kali empat adalah dua puluh dan dua tempat desimal memberikan dua puluh per cent.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Yang lebih besar, 0.305 atau 0.35? Jelaskan dengan menamakan kolom yang memutuskan.",
      "answer": "Perbandingan pertama: keduanya memiliki tiga persepuluh, maka 0.305 tidak memiliki persepuluh sementara 0.35 memiliki lima persepuluh, jadi kolom persepuluh memutuskan.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Tulis 0.363636... sebagai pecahan dalam bentuknya yang paling sederhana.",
      "answer": "4/11, karena 100x − x = 99x = 36, dan 36/99 menyederhanakan menjadi 4/11.",
      "when": "week-later"
    },
    {
      "id": "x5",
      "prompt": "Yang mana dari 7/8 dan 5/6 memiliki desimal akhir?",
      "answer": "7/8 berakhir, karena 8 = 2 kubus dan penyebut hanya menggunakan bilangan prima 2. 5/6 berulang, karena 6 = 2 × 3 dan faktor 3 tidak 2 atau 5.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Tulang-tulang terus melewati titik: persepuluh, persepuluh, dan persepuluh.",
    "Perbandingan kolom desimal dengan kolom. Pertama berikan kedua nomor desimal yang sama.",
    "Sifar di akhir tidak mengubah apa-apa. Sifar setelah titik memegang kolom terbuka.",
    "Untuk mengalikan angka desimal, perkali digit. Tambahkan angka desimal. Kemudian periksa ukuran jawaban.",
    "Sebuah pecahan dalam bentuk termudah hanya berakhir dalam satu kasus. Penamaannya tidak harus memiliki faktor prima kecuali 2 dan 5. Jika tidak, desimalnya akan berulang.",
    "Untuk mengubah desimal berulang menjadi pecahan, perkalikan untuk menggarisbawahi satu blok."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap desimal diumumkan kolom demi kolom, dengan titik yang dinamai sebagai batas antara satu dan kesepuluh, sehingga digit dan kolomnya terdengar bersama."
    },
    {
      "need": "dyslexia",
      "alternative": "Desimal ditunjukkan dengan kolom yang berjarak dan diberi label di atas digit, dan perbandingan ditulis satu angka di atas yang lain sehingga kolom terlihat selaras."
    },
    {
      "need": "motor",
      "alternative": "Jawaban dapat diberikan dengan titik yang sudah ditempatkan dan hanya digit yang ditik, jadi jawaban tidak tergantung pada menemukan kunci kecil."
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
