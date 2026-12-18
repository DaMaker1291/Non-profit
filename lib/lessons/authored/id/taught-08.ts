import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_08: Record<string, TaughtLesson> = {
  "straight-lines": {
    "hook": "Biaya taksi £3 untuk memulai dan £2 untuk setiap kilometer. tarif untuk d kilometer adalah 3 + 2d. Apa yang 3 ceritakan tentang grafik, dan apa yang 2 Memberitahumu?",
    "why": "Persamaan garadalah lurus y = mx + c Catatan dua fakta: m adalah gradien, laju konstan perubahan, dan c adalah titik potong-y, nilai awal. menjaga kedua terpisah menjelaskan mengapa garadalah lereng, di mana ia melintasi sumbu dan di mana dua baradalah bertemu.",
    "sections": [
      {
        "heading": "Gradien adalah tingkat, bukan miring Anda menebak dengan mata",
        "paragraphs": [
          "Gradien mengukur betapa curam garis: perubahan y dibagi dengan perubahan x, juga disebut naik dibagi dijalankan. (2, 5) dan (6, 13), perubahan y adalah 13 − 5 = 8 dan perubahan x adalah 6 − 2 = 4, gradien sehingga adalah gradien 8 ÷ 4 = 2. Garisnya naik dua unit untuk setiap satu unit.",
          "Kurangi urutan yang sama untuk kedua perbedaan, atau pembalik tanda. Garadalah yang jatuh ke kanan memiliki gradien negatif, garadalah datar memiliki gradien nol, dan garadalah vertikal telah menjalankan nol sehingga gradien tidak terdefinisi dan tidak dapat dituladalah sebagai y = mx + gradien adalah sebuah laju, sehingga unitnya berasal dari sumbu: meter per detik pada grafik jarak itu, atau pon per item pada grafik biaya."
        ],
        "keyTerms": [
          "laju"
        ],
        "question": "Temukan gradien baradalah melalui (2, 5) dan (6, 13).",
        "choices": [
          {
            "text": "2",
            "correct": true,
            "why": "Perubahan y adalah 13 − 5 = 8 dan perubahan x adalah 6 − 2 = 4, gradien sehingga adalah gradien 8 ÷ 4 = 2."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Ini membagi berjalan dengan naik, 4 ÷ 8. Gradien berubah dalam y ÷ ganti dalam x = 8 ÷ 4 = 2."
          },
          {
            "text": "4",
            "correct": false,
            "why": "4 adalah perubahan x. Gradien membagi perubahan dalam y, 8, dengan perubahan x, 4, memberikan 2."
          },
          {
            "text": "8",
            "correct": false,
            "why": "8 hanya perubahan pada y. Bagilah dengan perubahan x, 4, untuk mendapatkan gradien 2."
          }
        ],
        "why": "Kurangi dalam urutan yang sama: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
        "rule": "Gradien dari sebuah baradalah adalah perubahan y yang dibagi dengan perubahan x, sehingga ini mengukur tingkat perubahan dan membawa unit-unit sumbu.",
        "formula": {
          "notation": "(2, 5) → (6, 13)\nperubahan dalam y: 13 − 5 = 8\nperubahan dalam x: 6 − 2 = 4\ngradien-action = 8 ÷ 4 = 2",
          "meaning": "Gradien ini menunjukkan berapa banyak y berubah untuk setiap satu unit x. Sebuah gradien positif mendaki, negatif satu jatuh, dan garadalah horizontal memiliki gradien nol.",
          "example": "Antara (2, 5) dan (6, 13) garadalah naik 8 saat bergerak 4 Benar, jadi naik 2 untuk masing-masing 1 Baik, membalikkan kedua pengurangan memberi (−8) ÷ (−4) = 2, jawaban yang sama."
        },
        "quickGo": {
          "prompt": "Temukan gradien baradalah melalui (2, 1) dan (5, 10).",
          "choices": [
            {
              "text": "3",
              "correct": true,
              "why": "Perubahan y adalah 10 − 1 = 9 dan perubahan x adalah 5 − 2 = 3, gradien sehingga adalah gradien 9 ÷ 3 = 3."
            },
            {
              "text": "1/3",
              "correct": false,
              "why": "Ini membagi berjalan dengan naik, 3 ÷ 9. Gradien berubah dalam y ÷ ganti dalam x = 9 ÷ 3 = 3."
            },
            {
              "text": "9",
              "correct": false,
              "why": "9 hanya perubahan pada y. Dibagi dengan perubahan x, 3, untuk mendapatkan gradien 3."
            },
            {
              "text": "6",
              "correct": false,
              "why": "Ini mengurangi koordinat secara berbeda. Gunakan urutan yang sama: (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."
            }
          ],
          "why": "Kurangi dalam urutan yang sama: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2."
        }
      },
      {
        "heading": "Penyadapan mengatakan di mana garadalah mulai, bukan di mana ia melintasi sumbu lainnya",
        "paragraphs": [
          "Menempatkan x = 0 kedalam y = mx + c berikan y = c, jadi garadalah melintasi sumbu tegak di (0, c). untuk y = 3x − 4 perpotongan y −4. titik potong-x adalah dimana y = 0: pemecahan 3x − 4 = 0 memberikan x = 4/3, a Panggilan kedua titik potong c mencampur dua pertanyaan yang berbeda.",
          "Ini adalah gradien, angka di depan x: menambahkan 1 perubahan x y dengan m. Sebuah m positif mendaki, m negatif jatuh. Mengubah c bergerak seluruh baradalah atas atau ke bawah tanpa mengubah kecuramannya, sehingga garadalah dengan gradien yang sama dan titik potong yang berbeda adalah paralel; jika kedua m dan c cocok, garis-garadalah bertepatan. garadalah datar memiliki persamaan y = c dengan gradien nol, sementara sebuah garadalah tegak x = a memiliki gradien tidak terdefinisi."
        ],
        "keyTerms": [
          "titik potong-x",
          "paralel"
        ],
        "question": "Untuk y = 3x − 4, gradien dan garadalah potong y?",
        "choices": [
          {
            "text": "Gradien 3, perpotongan-y −4",
            "correct": true,
            "why": "Dalam y = mx + c, koefisien x adalah gradien 3 dan konstanta adalah garadalah potong y −4."
          },
          {
            "text": "Gradien −4, perpotongan-y 3",
            "correct": false,
            "why": "Ini adalah koefisien x adalah gradien, 3, dan yang membedakan antara yang baik dan yang buruk. −4."
          },
          {
            "text": "Gradien 3, perpotongan-y 4",
            "correct": false,
            "why": "Konstanta adalah −4, termasuk tanda minus, jadi garadalah potong y adalah −4."
          },
          {
            "text": "Gradien −3, perpotongan-y −4",
            "correct": false,
            "why": "Koefisien x adalah +3, sehingga garadalah naik dengan gradien 3, tidak −3."
          }
        ],
        "why": "Bandingkan dengan y = mx + c: m = 3 gradien dan c = −4 adalah perpotongan y.",
        "rule": "Dalam y = mx + c, m adalah gradien dan c adalah garadalah potong y, nilai dari y ketika x = 0.",
        "formula": {
          "notation": "y = mx + c\ny = 3x − 4\nm = 3 (gradien); c = −4 → salib sumbu tegak pada (0, −4)\ntitik potong-x: 3x − 4 = 0 → x = 4/3 → (4/3, 0)",
          "meaning": "Pemotongan-y adalah nilai dari x = 0 dan dapat dibaca dari c. titik potong-x ditemukan secara terpisah dengan pengaturan y = 0 dan pemecahan.",
          "example": "Untuk y = 3x − 4, x = 0 memberi −4. Menata y = 0 memberi 3x − 4 = 0, jadi x = 4/3. Dua hasil sadapan adalah angka yang berbeda pada sumbu yang berbeda."
        },
        "quickGo": {
          "prompt": "Nyatakan gradien dan perpotongan y = −4x + 7.",
          "choices": [
            {
              "text": "Gradien −4, perpotongan-y 7",
              "correct": true,
              "why": "Koefisien x adalah −4 dan yang kekal (hari kiamat) dan yang banyak waktu; 7, gradien sehingga adalah gradien −4 dan perpotongan y 7."
            },
            {
              "text": "Gradien 4, perpotongan-y 7",
              "correct": false,
              "why": "Koefisien x adalah −4, sehingga garadalah jatuh dengan gradien −4."
            },
            {
              "text": "Gradien 7, perpotongan-y −4",
              "correct": false,
              "why": "Ini adalah hasil swap. gradien adalah jumlah x yang dikalikan, −4, dan perpotongan y 7."
            },
            {
              "text": "Gradien −4, perpotongan-y −7",
              "correct": false,
              "why": "Konstanta adalah +7, tidak −7, jadi garadalah potong y 7."
            }
          ],
          "why": "Bandingkan dengan y = mx + c: m = 3 gradien dan c = −4 adalah perpotongan y."
        }
      },
      {
        "heading": "Dua poin memperbaiki garis, dan begitu juga satu titik ditambah gradien",
        "paragraphs": [
          "Untuk menemukan persamaan dari dua titik, temukan gradien pertama dan kemudian mengganti satu titik ke y = mx + c. Untuk (1, 3) dan (4, 9), gradien adalah (9 − 3) ÷ (4 − 1) = 2. Mengganti x = 1 dan y = 3 memberi 3 = 2 + c, jadi c = 1 dan persamaan adalah y = 2x + 1. Memeriksa (4, 9) memberi 2 × 4 + 1 = 9.",
          "Dengan satu titik dan gradien, hanya garadalah potong y yang tidak diketahui: sebuah garadalah dengan gradien −3 melalui (2, 7) satisfies 7 = −3 × 2 + c, jadi c = 13 dan y = −3x + 13. Garadalah paralel berbagi gradien. gradien tegak lurus dikalikan ke −1, jadi garadalah tegak lurus ke y = 2x + 1 memiliki gradien −1/2: kebalikan ternyata sudut dan tanda minus ternyata pendakian menjadi jatuh."
        ],
        "keyTerms": [
          "tegak lurus"
        ],
        "question": "Temukan persamaan garadalah lurus melalui (1, 3) dan (4, 9).",
        "choices": [
          {
            "text": "y = 2x + 1",
            "correct": true,
            "why": "Gradien adalah (9 − 3) ÷ (4 − 1) = 2. Menggunakan (1, 3): 3 = 2 + c berikan c = 1, jadi y = 2x + 1."
          },
          {
            "text": "y = 2x + 3",
            "correct": false,
            "why": "Ini menggunakan koordinat y 3 sebagai titik potong. menggantikan (1, 3) memberi 3 = 2(1) + c, jadi c = 1."
          },
          {
            "text": "y = 3x + 1",
            "correct": false,
            "why": "Gradien adalah 6 ÷ 3 = 2, tidak 3. Perubahan y adalah 6 dan perubahan x adalah 3."
          },
          {
            "text": "y = 2x − 1",
            "correct": false,
            "why": "Mengganti (1, 3) memberi 3 = 2 + c, jadi c = +1, memberikan y = 2x + 1."
          }
        ],
        "why": "Gradien adalah (9 − 3) ÷ (4 − 1) = 2, dan menggantikan (1, 3) berikan c = 1.",
        "rule": "Untuk menemukan persamaan garadalah dari dua titik, pertama temukan gradien, kemudian ganti satu titik ke y = mx + c untuk menemukan c.",
        "formula": {
          "notation": "(1, 3), (4, 9): m = (9 − 3) ÷ (4 − 1) = 2\ny = 2x + c; 3 = 2(1) + c → c = 1\ny = 2x + 1; periksa (4, 9): 2(4) + 1 = 9\ngradien tegak lurus: 2 × (−1/2) = −1",
          "meaning": "Gradien memperbaiki kecuraman, kemudian satu titik memperbaiki titik potong. gradien tegak lurus adalah kebalikan negatif dari gradien asli.",
          "example": "Melalui (1, 3) dan (4, 9) garadalah naik 6 selama menjalankan 3, Jadi. = 2. Titik yang tidak digunakan (4, 9) bertindak sebagai cek bahwa persamaan cocok kedua poin."
        },
        "quickGo": {
          "prompt": "Temukan persamaan garadalah melalui (2, 11) dengan gradiasi 3.",
          "choices": [
            {
              "text": "y = 3x + 5",
              "correct": true,
              "why": "Substitusi x = 2 dan y = 11 kedalam y = 3x + c: 11 = 6 + c, jadi c = 5 dan y = 3x + 5."
            },
            {
              "text": "y = 3x + 11",
              "correct": false,
              "why": "Ini menggunakan 11 sebagai titik potong. menggantikan (2, 11) memberi 11 = 6 + c, jadi c = 5."
            },
            {
              "text": "y = 3x + 2",
              "correct": false,
              "why": "Ini menggunakan koordinat x sebagai titik potong. menggantikan memberikan 11 = 6 + c, jadi c = 5."
            },
            {
              "text": "y = 3x − 5",
              "correct": false,
              "why": "11 = 6 + c berikan c = +5, tidak −5. Periksa: 3(2) + 5 = 11."
            }
          ],
          "why": "Gradien adalah (9 − 3) ÷ (4 − 1) = 2, dan menggantikan (1, 3) berikan c = 1."
        }
      },
      {
        "heading": "Grafik adalah perbandingan yang dapat Anda baca",
        "paragraphs": [
          "Dua baradalah dapat dibandingkan dengan persamaan mereka. 5 + 0.2d dan 2 + 0.5d, Samakan mereka memberi 5 + 0.2d = 2 + 0.5d, jadi 3 = 0.3d dan d = 10. Pada 10 km keduanya sama harganya; di bawah 10 km kedua lebih murah, dan di atas 10 km yg pertama lebih murah titik potong menjawab pertanyaan sebenarnya",
          "Grafik sains menggunakan ide yang sama: pada grafik jarak waktu gradien adalah kecepatan dan bagian datar berarti objek itu tidak bergerak; pada grafik kecepatan waktu gradien adalah percepatan dan daerah di bawah garis. baca sumbu dengan hati-hati, karena skala tegak yang diinjak dapat membuat gradien kecil terlihat curam, sementara skala datar dapat membuat gradien besar terlihat datar. Percaya persamaan ketika gambar tidak setuju."
        ],
        "keyTerms": [
          "titik potong"
        ],
        "question": "Dua tarif 5 + 0.2d dan 2 + 0.5d. Berapa jarak mereka dengan biaya yang sama?",
        "choices": [
          {
            "text": "10 km",
            "correct": true,
            "why": "Atur 5 + 0.2d = 2 + 0.5d: lalu 3 = 0.3d, jadi d = 10 km."
          },
          {
            "text": "3 km",
            "correct": false,
            "why": "3 perbedaan antara biaya awal. 3 oleh 0.3 untuk mendapatkan d = 10 km."
          },
          {
            "text": "30 km",
            "correct": false,
            "why": "Ini salah angka desimal dalam 3 ÷ 0.3. Sejak 0.3 × 10 = 3, jarak 10 km."
          },
          {
            "text": "0.3 km",
            "correct": false,
            "why": "0.3 adalah perbedaan gradien, bukan jarak. 3 = 0.3d memberikan d = 10 km."
          }
        ],
        "why": "Tetapkan biayanya sama: 5 + 0.2d = 2 + 0.5d memberi 3 = 0.3d, jadi d = 10 km.",
        "rule": "Dua model linier dibandingkan dengan memecahkan persamaan mereka secara bersamaan: persilangan memberikan nilai di mana keduanya memberikan hasil yang sama.",
        "formula": {
          "notation": "5 + 0.2d = 2 + 0.5d\n3 = 0.3d\nd = 3 ÷ 0.3 = 10\ncheck d = 10: 5 + 2 = 7 dan 2 + 5 = 7\ndi atas 10 km: 5 + 0.2d lebih murah",
          "meaning": "Persimpangan adalah dimana dua model memberikan keluaran yang sama. pada satu sisi satu model lebih besar, dan di sisi lain yang lebih besar.",
          "example": "Pada 10 km biaya baik tarif £7. Pada 5 km biaya kedua £4.50 dan yang pertama £6, Jadi yang kedua lebih murah di bawah titik potong."
        },
        "quickGo": {
          "prompt": "Biaya kontrak telepon 12 + 0.10g dan biaya kedua 20. Berapa banyak gigabyte yang mereka biaya sama?",
          "choices": [
            {
              "text": "80",
              "correct": true,
              "why": "Atur 12 + 0.10g = 20: lalu 0.10g = 8 dan g = 80."
            },
            {
              "text": "8",
              "correct": false,
              "why": "8 adalah biaya yang tersisa setelah mengurangi biaya bulanan. 8 oleh 0.10 untuk mendapatkan g = 80."
            },
            {
              "text": "200",
              "correct": false,
              "why": "Ini membagi 20 dengan 0.10 dan mengabaikan biaya bulanan £12. Menyelesaikan 12 + 0.10g = 20 memberi 80."
            },
            {
              "text": "20",
              "correct": false,
              "why": "20 kontrak kedua adalah biaya kontrak pertama yang cocok ketika 12 + 0.10g = 20, giving g = 80."
            }
          ],
          "why": "Tetapkan biayanya sama: 5 + 0.2d = 2 + 0.5d memberi 3 = 0.3d, jadi d = 10 km."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menemukan gradien dari dua titik dan menjelaskannya sebagai tingkat dengan unit?",
      "Anda dapat menamai gradien dan perpotongan y dari y = mx + c dan menjaga dua titik potong terpisah?",
      "Dapatkah Anda menemukan persamaan garadalah dari dua titik atau dari satu titik dan gradien?",
      "Dapatkah Anda menggunakan gradien paralel dan tegak lurus dan memecahkan di mana dua garadalah berpotongan?",
      "Dapatkah Anda membaca gradien dan mencegat grafik nyata dengan makna mereka?"
    ]
  },
  "quadratics": {
    "hook": "Sebuah taman persegi panjang lima meter lebih panjang daripada lebarnya dan luasnya 24 meter persegi. Jika lebarnya x, luasnya x(x + 5) = 24. Menjabarkan memberi persamaan kuadrat, dan menyelesaikannya memberi satu lebar yang cocok.",
    "why": "Sebuah link kuadrat dua jumlah ketika satu tergantung pada kuadrat yang lain, sehingga grafiknya adalah kurva daripada garadalah lurus. Akarnya adalah di mana kurva bertemu dengan sumbu x, dan bisa ada dua, satu atau tidak. Memfaktorkan, melengkapkan kuadrat sempurna dan diskriminan masing-masing membaca fitur berbeda dari kurva yang sama.",
    "sections": [
      {
        "heading": "Sebuah kurva kuadrat menggambarkan sebuah kurva. Akarnya adalah dimana kurva bertemu dengan sumbu",
        "paragraphs": [
          "Sebuah ekspresi kuadrat memiliki x² suku sebagai kekuatan tertinggi, seperti x² + 5x + 6. Grafiknya adalah parabola, U-shape halus yang terbuka ke atas ketika x² koefisien adalah positif dan ke bawah ketika negatif. Solusi dari persamaan adalah nilai x di mana kurva melintasi sumbu x, di mana ekspresi sama dengan nol. Nilai-nilai itu disebut akar, atau titik potong x.",
          "Sebuah parabola dapat menyeberangi sumbu dua kali, menyentuhnya sekali, atau melewatkannya, sehingga kuadrat dapat memiliki dua, satu atau tidak ada akar nyata. Pembedaan adalah b² − 4ac untuk sebuah kuadrat dalam bentuk ax² + bx + c = 0. A diskriminan positif memberikan dua akar, nol memberikan satu akar berulang, dan diskriminan negatif tidak memberikan akar nyata. grafik dan aljabar harus setuju, sehingga perselisihan menunjuk ke kesalahan."
        ],
        "keyTerms": [
          "kuadrat",
          "parabola",
          "akar",
          "diskriminan"
        ],
        "question": "Berapa banyak akar nyata yang dimiliki kuadrat jika diskriminannya negatif?",
        "choices": [
          {
            "text": "Nihil",
            "correct": true,
            "why": "Nilai negatif di bawah akar kuadrat tidak memiliki akar kuadrat asli, sehingga parabola tidak memenuhi sumbu x."
          },
          {
            "text": "Dua",
            "correct": false,
            "why": "Dua akar nyata membutuhkan diskriminan positif. Nilai negatif tidak dapat diroduksi sebagai bilangan riil."
          },
          {
            "text": "Satu akar berulang",
            "correct": false,
            "why": "Akar yang diulang terjadi ketika disriminant adalah nol, bukan negatif."
          },
          {
            "text": "Empat",
            "correct": false,
            "why": "A kuadrat memiliki tingkat dua, sehingga dapat memiliki paling banyak dua akar nyata."
          }
        ],
        "why": "Diskriminant negatif menempatkan angka negatif di bawah akar kuadrat, sehingga tidak ada akar nyata.",
        "rule": "Akar asli a kuadrat adalah perpotongan x dari parabolanya, dan tanda dari diskriminan memberitahu Anda apakah ada dua, satu atau tidak ada.",
        "formula": {
          "notation": "y = ax² + bx + c\nΔ = b² − 4ac\nΔ > 0: dua akar nyata\nΔ = 0: satu akar berulang\nΔ < 0: tidak ada akar nyata",
          "meaning": "Diskriminant adalah bagian di bawah akar kuadrat dalam rumus kuadrat. Tandanya memutuskan berapa kali parabola bertemu dengan sumbu x.",
          "example": "Untuk x² − 6x + 10 = 0, Δ = (−6)² − 4(1)(10) = −4. Parabola tidak pernah melintasi sumbu; kuadratnya selesai (x − 3)² + 1."
        },
        "quickGo": {
          "prompt": "Apa yang distribusi dari x² + 2x + 5 = 0?",
          "choices": [
            {
              "text": "−16",
              "correct": true,
              "why": "a = 1, b = 2 dan c = 5, jadi Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Ini mengurangi arah lain: 20 − 4 = 16. Formulanya adalah b² − 4ac, yang memberikan −16."
            },
            {
              "text": "24",
              "correct": false,
              "why": "Ini menambahkan 4 dan 20. Formula mengurangi 4ac, memberikan 4 − 20 = −16."
            },
            {
              "text": "−24",
              "correct": false,
              "why": "Perhitungan ini −4 − 20. Istilah pertama b² positif 4, jadi Δ = 4 − 20 = −16."
            }
          ],
          "why": "Diskriminant negatif menempatkan angka negatif di bawah akar kuadrat, sehingga tidak ada akar nyata."
        }
      },
      {
        "heading": "Faktorisasi bekerja karena suatu hasil kali adalah nol hanya ketika sebuah faktor adalah nol",
        "paragraphs": [
          "Properti hasil kali nol mengatakan bahwa jika dua faktor kalikan ke nol, paling tidak satu faktor harus nol. Jadi jika (x + 2)(x + 3) = 0, lalu x + 2 = 0 atau x + 3 = 0, memberikan x = −2 atau x = −3. Memecahkan setiap kurung adalah persamaan linear karena x memiliki kekuatan 1. Properti mengubah satu persamaan kuadrat menjadi dua persamaan linear mudah.",
          "Faktorisasi membalikkan memjabarkan sepasang kurung. Memjabarkan (x + 2)(x + 3) memberi x² + 2x + 3x + 6 = x² + 5x + 6. Konstanta 6 adalah hasil kali dari 2 dan 3, dan koefisien tengah 5 adalah jumlah mereka. Memjabarkan faktor-faktor kembali adalah pemeriksaan yang dapat diandalkan. Properti hasil kali nol hanya berlaku ketika hasil kali sama dengan nol, jadi atur ulang persamaan ke nol terlebih dahulu."
        ],
        "keyTerms": [
          "persamaan linear",
          "konstanta"
        ],
        "question": "Pecah (x + 2)(x + 3) = 0.",
        "choices": [
          {
            "text": "x = −2 atau x = −3",
            "correct": true,
            "why": "Atur setiap kurung ke nol: x + 2 = 0 memberi −2, dan x + 3 = 0 memberi −3."
          },
          {
            "text": "x = 2 atau x = 3",
            "correct": false,
            "why": "Ini adalah angka di kurung dengan tanda yang salah. akar membuat tanda kurung nol, jadi x = −2 atau −3."
          },
          {
            "text": "x = −2 hanya",
            "correct": false,
            "why": "Properti hasil kali nol memungkinkan faktor nol, jadi kedua akar adalah solusi."
          },
          {
            "text": "x = 5 atau x = 6",
            "correct": false,
            "why": "Lima dan enam berasal dari koefisien dijabarkan. Pecahkan setiap kurung sama dengan nol."
          }
        ],
        "why": "Produk adalah nol hanya jika sebuah faktor adalah nol, jadi setiap kurung diset sama dengan nol.",
        "rule": "Jika hasil kali faktor adalah nol, setidaknya satu faktor adalah nol, jadi atur setiap kurung sama dengan nol dan memecahkan.",
        "formula": {
          "notation": "(x + 2)(x + 3) = 0\nx + 2 = 0 atau x + 3 = 0\nx = −2 atau x = −3\nexplode: (x + 2)(x + 3) = x² + 5x + 6",
          "meaning": "Konstanta 6 adalah 2 × 3 dan koefisien tengah 5 adalah 2 + 3. Setiap kurung diatur ke nol memberikan satu akar.",
          "example": "Untuk x² + 7x + 12 = 0, pasangan 3 dan 4 mengalikan ke 12 dan menambah ke 7, jadi (x + 3)(x + 4) = 0 dan x = −3 atau −4."
        },
        "quickGo": {
          "prompt": "Pecahkan x² − 5x + 6 = 0.",
          "choices": [
            {
              "text": "x = 2 atau x = 3",
              "correct": true,
              "why": "Faktorisasi sebagai (x − 2)(x − 3) = 0. Tanda kurung nol di x = 2 dan x = 3."
            },
            {
              "text": "x = −2 atau x = −3",
              "correct": false,
              "why": "Hal ini membalikkan tanda-tanda akar. − 2)(x − 3), Jadi akar positif."
            },
            {
              "text": "x = 1 atau x = 6",
              "correct": false,
              "why": "Satu dan enam kalikan menjadi enam tetapi menambahkan tujuh, bukan lima. Pasangan juga harus menambahkan ke −5."
            },
            {
              "text": "x = 5 atau x = 6",
              "correct": false,
              "why": "Ini adalah koefisien dari persamaan, bukan akar. Atur kurung menjadi nol sebagai gantinya."
            }
          ],
          "why": "Produk adalah nol hanya jika sebuah faktor adalah nol, jadi setiap kurung diset sama dengan nol."
        }
      },
      {
        "heading": "melengkapkan kuadrat sempurna dan jawaban diskriminan pertanyaan yang berbeda",
        "paragraphs": [
          "Melengkapi kuadrat menuladalah ulang a kuadrat sebagai (x + p)² + q, yang menunjukkan titik balik. Verteks adalah titik balik parabola, dan garadalah vertikal melalui itu adalah sumbu simetri. Untuk y. = (x + 3)² − 4, kurung adalah nol di x = −3, di mana y mencapai minimum −4, jadi titik balik adalah (−3, −4).",
          "Diskriminant menjawab pertanyaan yang berbeda: berapa banyak akar yang nyata ada. tidak memberikan titik balik. Sebuah diskriminan positif berarti dua akar, nol berarti satu akar berulang, dan diskriminan negatif berarti tidak ada akar nyata. Jika kuadrat dikurangi, seperti dalam 5 − (x − 2)², titik balik adalah maksimum: nilai 5 di x = 2. Pilih penyelesaian kuadrat untuk pertanyaan titik balik dan diskriminan untuk menghitung akar."
        ],
        "keyTerms": [
          "titik balik",
          "sumbu simetri",
          "diskriminan"
        ],
        "question": "Apa titik balik y = (x + 3)² − 4?",
        "choices": [
          {
            "text": "(−3, −4)",
            "correct": true,
            "why": "braket adalah nol di x = −3, dan kemudian y = −4. Ini adalah titik terendah dari parabola ke atas."
          },
          {
            "text": "(3, −4)",
            "correct": false,
            "why": "Tanda kurung x + 3 adalah nol di x = −3, tidak 3. Koordinat x memiliki tanda berlawanan ke kurung."
          },
          {
            "text": "(−3, 4)",
            "correct": false,
            "why": "Konstanta di luar kurung −4, Jadi y-koordinasi adalah −4, tidak 4."
          },
          {
            "text": "(4, −3)",
            "correct": false,
            "why": "Ini menukar koordinat dan mengubah tanda-tanda. Verteks adalah (−3, −4)."
          }
        ],
        "why": "Persegi ini terkecil pada nol, yang terjadi di x = −3, dan nilai minimum adalah −4.",
        "rule": "A complete kuadrat (x + p)² + q memiliki titik balik di (−p, q), sementara diskriminan menghitung akar yang sebenarnya.",
        "formula": {
          "notation": "x² + 6x + 5 = (x + 3)² − 4\ntitik balik (−3, −4), a sumbu minimum simetri: x = −3\nΔ = b² − 4ac\n5 − (x − 2)² memiliki maksimum 5 di x = 2",
          "meaning": "braket adalah nol di x = −p, dan q adalah nilai minimum atau maksimum tergantung pada apakah kuadrat ditambahkan atau dikurangi.",
          "example": "x² − 6x + 10 = (x − 3)² + 1 memiliki titik balik (3, 1). Diskriminant nya adalah 36 − 40 = −4, sehingga tidak memiliki akar nyata."
        },
        "quickGo": {
          "prompt": "Apa titik balik y = (x − 5)² + 3?",
          "choices": [
            {
              "text": "(5, 3)",
              "correct": true,
              "why": "braket adalah nol di x = 5, dan nilai maka 3. Karena kuadrat ditambahkan, ini adalah minimum."
            },
            {
              "text": "(−5, 3)",
              "correct": false,
              "why": "Tanda kurung x − 5 adalah nol di x = 5, tidak −5. Koordinat x memiliki tanda berlawanan ke kurung."
            },
            {
              "text": "(5, −3)",
              "correct": false,
              "why": "Konstanta di luar kurung +3, Jadi y-koordinasi adalah 3."
            },
            {
              "text": "(−5, −3)",
              "correct": false,
              "why": "Kedua tanda itu salah. (5, 3)."
            }
          ],
          "why": "Persegi ini terkecil pada nol, yang terjadi di x = −3, dan nilai minimum adalah −4."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menghubungkan akar dari kuadrat ke garadalah batas x dari parabolanya?",
      "Dapatkah Anda memecahkan kuadrat dengan faktorisasi dan sifat hasil kali nol?",
      "Dapatkah Anda menggunakan melengkapi alun - alun untuk menemukan titik balik?",
      "Dapatkah Anda menggunakan diskriminan untuk mengatakan berapa banyak akar nyata kuadrat memiliki?"
    ]
  }
};
