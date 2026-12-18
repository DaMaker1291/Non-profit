import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_05: Record<string, TaughtLesson> = {
  "order-ops": {
    "hook": "Dua satuan membaca ungkapan yang sama: 2 + 3 × 4. Satu mendapat 20 dan yang lain mendapat 14. Mereka tidak setuju dengan operasi mana yang pertama, dan ekspresi tertuladalah tidak memiliki nada suara untuk menyelesaikannya.",
    "why": "Urutan operasi yang disepakati memungkinkan setiap pembaca mendapatkan nilai yang sama. Perkalian berjalan sebelum penjumlahan karena sebuah hasil kali sudah satu jumlah. Brackett membiarkan masalah mengatakan jumlah yang berarti. mengetahui urutan dan alasan memungkinkan untuk membaca, menghitung nilai dan membangun ekspresi yang dapat diandalkan.",
    "sections": [
      {
        "heading": "Sebuah ekspresi harus berarti satu hal",
        "paragraphs": [
          "Sebuah ekspresi dengan lebih dari satu operasi membutuhkan satu membaca yang disepakati. Urutan operasi adalah kesepakatan itu. 2 + 3 × 4 dapat dibaca kiri ke kanan sebagai 5 × 4 = 20, atau dengan hasil kali pertama sebagai 2 + 12 = 14. Kalkulator dan lembar kerja mengikuti urutan yang sama.",
          "Perkalian mengikat lebih erat karena hasil kali adalah satu jumlah. tiga kali empat adalah dua belas, terbuat dari empat kelompok tiga. 2 membaca kiri ke kanan memperlakukan 3 sebagai sesuatu untuk ditambahkan sebelum mengalikan, yang mengubah ekspresi."
        ],
        "keyTerms": [
          "urutan operasi",
          "operasi",
          "hasil kali"
        ],
        "question": "Apa nilai 2 + 3 × 4?",
        "choices": [
          {
            "text": "14",
            "correct": true,
            "why": "Kalikan pertama: 3 × 4 = 12, lalu tambahkan 2 untuk mendapatkan 14."
          },
          {
            "text": "20",
            "correct": false,
            "why": "Ini menambahkan 2 + 3 Pertama, perkalian sebelum penambahan, jadi 3 × 4 harus lari dulu."
          },
          {
            "text": "24",
            "correct": false,
            "why": "Ini akan melipat-gandakan semua angka. 3 dan 4 dikalikan, maka 2 ditambahkan."
          },
          {
            "text": "9",
            "correct": false,
            "why": "Ini menambahkan 2 + 3 lalu menambahkan 4. Ekspresi ini berisi tanda perkalian."
          }
        ],
        "why": "Produk 3 × 4 adalah satu jumlah 12, dan 2 ditambahkan ke dalamnya sekali.",
        "rule": "Sebuah ekspresi memiliki satu nilai yang telah disepakati: melakukan perkalian sebelum penambahan karena sebuah hasil kali adalah satu jumlah.",
        "formula": {
          "notation": "2 + 3 × 4\n= 2 + 12\n= 14\n(2 + 3) × 4 = 20",
          "meaning": "Perkaliannya berhasil terlebih dahulu. Sebuah kurung akan mengubah bagian mana yang diperlakukan sebagai satu jumlah.",
          "example": "Untuk 4 + 3 × 5, kalikan 3 × 5 = 15 dan tambahkan 4 untuk mendapatkan 19. Dengan kurung, (4 + 3) × 5 = 35."
        },
        "quickGo": {
          "prompt": "Apa 5 + 2 × 6?",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "Kalikan 2 × 6 = 12 pertama, kemudian tambahkan 5 untuk mendapatkan 17."
            },
            {
              "text": "42",
              "correct": false,
              "why": "Ini menambahkan 5 + 2 = 7 pertama dan kemudian melipat-gandakan dengan 6. Perkalian harus diutamakan."
            },
            {
              "text": "30",
              "correct": false,
              "why": "Ini mengalikan 5 × 6 dan mengabaikan 2. Hasil kali yang benar adalah 2 × 6 = 12, lalu tambahkan 5."
            },
            {
              "text": "12",
              "correct": false,
              "why": "Ini berhasil. 2 × 6 tapi lupa untuk menambahkan 5."
            }
          ],
          "why": "Produk 3 × 4 adalah satu jumlah 12, dan 2 ditambahkan ke dalamnya sekali."
        }
      },
      {
        "heading": "Kurung, lalu kekuatan, kemudian kalikan dan bagi",
        "paragraphs": [
          "Urutannya adalah: kurung pertama, maka kekuatan (juga disebut indikes), kemudian perkalian dan pembagian, kemudian penambahan dan pengurangan. Bekerja di dalam kurung terdalam pertama. Perkalian dan pembagian sama pangkat, jadi ketika keduanya muncul, bekerja dari kiri ke kanan.",
          "Bilangan berpangkat adalah cara singkat menuladalah perkalian berulang. Pada 2³, basisnya 2 dan pangkat 3 berarti 2 × 2 × 2 = 8. Hitung pangkat sebelum mengalikan hasilnya dengan bilangan di sekitarnya. Pembagian dan perkalian sama kuat, jadi 12 ÷ 3 × 2 = 4 × 2 = 8, bukan 2; pembagian hanya berlaku untuk bilangan tepat setelahnya."
        ],
        "keyTerms": [
          "kurung",
          "kiri ke kanan"
        ],
        "question": "Apa 3 + 2³ × 2?",
        "choices": [
          {
            "text": "19",
            "correct": true,
            "why": "Kekuatan 2³ = 8. Lalu 8 × 2 = 16, dan 3 + 16 = 19."
          },
          {
            "text": "22",
            "correct": false,
            "why": "Ini menambahkan 3 + 8 = 11 Pertama dan kemudian gandakan. perkalian sebelum ditambahkan."
          },
          {
            "text": "16",
            "correct": false,
            "why": "Ini berhasil. 2³ × 2 = 16 tapi jangan keluar 3."
          },
          {
            "text": "11",
            "correct": false,
            "why": "Ini berhasil. 3 + 2³ = 11 tetapi tidak kalikan dengan 2 di akhir."
          }
        ],
        "why": "Lakukan kekuatan pertama, kemudian perkalian, kemudian tambahan.",
        "rule": "Bekerja melalui kurung, kekuatan, perkalian dan pembagian, kemudian penambahan dan pengurangan, menggunakan kiri ke kanan hanya untuk operasi pangkat yang sama.",
        "formula": {
          "notation": "3 + 2³ × 2\n= 3 + 8 × 2\n= 3 + 16\n= 19\n36 ÷ (2 + 4) × 3 = 36 ÷ 6 × 3 = 6 × 3 = 18",
          "meaning": "Daya dihitung nilai sebelum perkalian, dan kurung dihitung nilai sebelum pembagian. Operasi peringkat sama dijalankan kiri ke kanan.",
          "example": "Didalam 36 ÷ (2 + 4) × 3, kurung memberi 6. Lalu 36 ÷ 6 = 6 dan 6 × 3 = 18."
        },
        "quickGo": {
          "prompt": "Bekerja 20 ÷ 5 × 2.",
          "choices": [
            {
              "text": "8",
              "correct": true,
              "why": "Divisi dan perkalian memiliki peringkat yang sama, jadi bekerja kiri ke kanan: 20 ÷ 5 = 4, lalu 4 × 2 = 8."
            },
            {
              "text": "2",
              "correct": false,
              "why": "Kali ini berlipat ganda 5 × 2 Pembagian dan perkalian berbagi pangkat, jadi pisahkan dulu dari kiri."
            },
            {
              "text": "4",
              "correct": false,
              "why": "Ini membagi 20 oleh 5 dan berhenti. ekspresi masih memiliki × 2 untuk diterapkan."
            },
            {
              "text": "40",
              "correct": false,
              "why": "Kali ini berlipat ganda oleh 2 sebelum membagi dengan 5. Kiri ke kanan membutuhkan divisi pertama."
            }
          ],
          "why": "Lakukan kekuatan pertama, kemudian perkalian, kemudian tambahan."
        }
      },
      {
        "heading": "Anda dapat menambahkan kurung, tidak hanya mematuhinya",
        "paragraphs": [
          "Bracket dapat ditambahkan untuk mengatakan bagian mana dari ekspresi adalah satu jumlah. Jumlah yang sama dapat memberikan nilai yang berbeda dengan pengelompokan berbeda: 3 + 4 × 5 = 23, sementara (3 + 4) × 5 = 35. Brackett adalah alat untuk mengekspresikan kelompok yang Anda maksud, bukan hanya aturan untuk taat.",
          "Untuk memilih ke mana letak tanda kurung, bekerja mundur dari nilai target. 8 + 2 × 5, nilai yang belum dijepit adalah 18. Untuk mencapai 50, penambahan harus dikelompokkan pertama: (8 + 2) × 5. Setelah menuladalah sebuah kurung, ganti kembali angka untuk memeriksa bahwa nilai adalah salah satu yang Anda inginkan."
        ],
        "keyTerms": [
          "kurung",
          "pengelompokan"
        ],
        "question": "Kemana harus di kurung sehingga 3 + 4 × 5 sama dengan 35?",
        "choices": [
          {
            "text": "(3 + 4) × 5",
            "correct": true,
            "why": "braket membuat 7, dan 7 × 5 = 35."
          },
          {
            "text": "3 + (4 × 5)",
            "correct": false,
            "why": "Ini kurung perkalian, yang sudah terjadi pertama, sehingga nilai tetap 23."
          },
          {
            "text": "(3 + 4 × 5)",
            "correct": false,
            "why": "Membungkus seluruh ekspresi tidak menambahkan pengelompokan baru. Perkalian masih berjalan pertama dan nilainya adalah 23."
          },
          {
            "text": "Tidak perlu kurung kurung",
            "correct": false,
            "why": "Tanpa kurung, 4 × 5 berjalan pertama dan nilai adalah 23, tidak 35."
          }
        ],
        "why": "Pengelompokan 3 + 4 pertama membuat 7, dan demi yang diberi kekuatan untuk mengeluarkan sesuatu dengan cara yang ringan dan lembut. 5 memberikan target 35.",
        "rule": "Brackett menetapkan bagian mana dari ekspresi adalah satu jumlah, dan bekerja kembali dari target menunjukkan di mana mereka berada.",
        "formula": {
          "notation": "3 + 4 × 5 = 23\n(3 + 4) × 5 = 7 × 5 = 35\n6 + 2 × 3 = 12\n(6 + 2) × 3 = 8 × 3 = 24",
          "meaning": "Memindahkan kurung mengubah pengelompokan tanpa mengubah angka. Bagian yang dikelompokkan dihitung nilai terlebih dahulu.",
          "example": "Angka-angka 6, 2 dan 3 berikan 12 tanpa kurung dan 24 dengan kurung di sekitar penambahan. Angkanya tidak berubah; pengelompokan itu berubah."
        },
        "quickGo": {
          "prompt": "Masukkan kurung sehingga 8 + 2 × 5 sama dengan 50.",
          "choices": [
            {
              "text": "(8 + 2) × 5",
              "correct": true,
              "why": "braket membuat 10, dan 10 × 5 = 50."
            },
            {
              "text": "8 + (2 × 5)",
              "correct": false,
              "why": "Ini kurung perkalian, yang sudah berjalan pertama. Nilai tetap 18."
            },
            {
              "text": "(8 + 2 × 5)",
              "correct": false,
              "why": "Mengangkut seluruh ekspresi tidak merubah apapun. perkalian masih berjalan pertama, memberi 18."
            },
            {
              "text": "Tidak perlu kurung kurung",
              "correct": false,
              "why": "Tanpa kurung nilai 8 + 10 = 18, tidak 50."
            }
          ],
          "why": "Pengelompokan 3 + 4 pertama membuat 7, dan demi yang diberi kekuatan untuk mengeluarkan sesuatu dengan cara yang ringan dan lembut. 5 memberikan target 35."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menjelaskan mengapa perkalian berjalan sebelum penambahan?",
      "Dapatkah Anda mengikuti kurung, kekuatan, perkalian dan pembagian, kemudian penambahan dan pengurangan?",
      "Bisakah kau bekerja sampai ke kanan dalam pangkat?",
      "Dapatkah Anda menambahkan kurung untuk mencapai nilai target dan memeriksa hasilnya?"
    ]
  },
  "indices-intro": {
    "hook": "Selembar kertas adalah tentang 0.1 mm tebal. Lipat dalam setengah sepuluh kali. Apakah stack akan 10 × 2 = 20 tebal atau lebih?",
    "why": "Sebuah indeks adalah singkatan untuk perkalian berulang, bukan sebuah operasi baru. Undang-undang indeks diikuti dengan menghitung salinan dari dasar yang sama, dan mereka meluas ke nol, negatif dan indikal.",
    "sections": [
      {
        "heading": "Indeks menghitung salinan. Ini tidak berlipat ganda.",
        "paragraphs": [
          "Simbol sebuah berarti n salinan dari dikalikan bersama-sama. Dalam a⁵ = a × a × a × a × (yaitu) menjadikan kebanyakan bilangan itu, dan menambah bilangan tersebut. 5 adalah indeks, juga disebut eksponen. Indeks menghitung salinan; ini bukan sebuah pengali, jadi 3⁴ = 3 × 3 × 3 × 3 = 81, tidak 3 × 4 = 12.",
          "Bilangan berpangkat tumbuh dengan cepat: 2¹⁰ = 1024, tidak 20, dan menggandakan indeks kuadrat nilai. Notasi muncul dalam satuan seperti 5² = 25 cm² untuk daerah dan 5³ = 125 cm³ untuk volume. dalam aljabar, x · x · x = x³. A koefisien adalah jumlah mengalikan bagian huruf, jadi 2x³ berarti 2 × x³, sementara (2x)³ = 8x³ karena kurung termasuk 2 dalam kekuasaan."
        ],
        "keyTerms": [
          "indeks",
          "koefisien"
        ],
        "question": "Apa 3⁴?",
        "choices": [
          {
            "text": "81",
            "correct": true,
            "why": "3⁴ = 3 × 3 × 3 × 3 = 81. Indeks menghitung empat salinan dasar 3."
          },
          {
            "text": "12",
            "correct": false,
            "why": "Ini melipat-gandakan basadalah berdasarkan indeks: 3 × 4. Indeks menghitung salinan, jadi jawabannya adalah 81."
          },
          {
            "text": "64",
            "correct": false,
            "why": "64 adalah 4³, tidak 3⁴. Dasarnya adalah 3 dan indeks 4."
          },
          {
            "text": "27",
            "correct": false,
            "why": "27 adalah 3³, satu salinan kurang dari 3. 3⁴ membutuhkan empat salinan, memberi 81."
          }
        ],
        "why": "3⁴ berarti empat salinan 3 dan angka yang melapangkan (rahmat Tuhannya) dengan seluas-luasnya, 3 × 3 × 3 × 3 = 81.",
        "rule": "Sebuah indeks menghitung berapa banyak salinan dasar dikalikan bersama-sama, bukan apa dasar dikalikan dengan.",
        "formula": {
          "notation": "3⁴ = 3 × 3 × 3 × 3 = 81\n2x³ = 2 × x³\n(2x)³ = 2³ × x³ = 8x³\n5² = 25 cm² dan 5³ = 125 cm³",
          "meaning": "Jumlah yang naik menghitung salinan dasar. koefisien diluar daya perbanyak kekuatan; kurung menempatkan koefisien dalam daya.",
          "example": "Dengan x = 2, 2x³ = 2 × 8 = 16, sementara (2x)³ = 4³ = 64. Soket berubah yang bilangan dikubus."
        },
        "quickGo": {
          "prompt": "Apa 2⁵?",
          "choices": [
            {
              "text": "32",
              "correct": true,
              "why": "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, lima salinan 2 berlipat ganda."
            },
            {
              "text": "10",
              "correct": false,
              "why": "Kali ini berlipat ganda 2 oleh 5. Indeks menghitung lima salinan 2, memberikan 32."
            },
            {
              "text": "25",
              "correct": false,
              "why": "25 adalah 5², tidak 2⁵. Dasarnya adalah 2 dan itu dikalikan lima kali."
            },
            {
              "text": "64",
              "correct": false,
              "why": "64 adalah 2⁶, enam salinan 2. 2⁵ memiliki lima salinan, memberikan 32."
            }
          ],
          "why": "3⁴ berarti empat salinan 3 dan angka yang melapangkan (rahmat Tuhannya) dengan seluas-luasnya, 3 × 3 × 3 × 3 = 81."
        }
      },
      {
        "heading": "Menggandakan menambah jumlah, dan menguranginya.",
        "paragraphs": [
          "Menuladalah a² × a³ sebagai (a × a)(a × a × a) menunjukkan lima salinan, jadi a² × a³ = a⁵. Ini aturan indeks untuk perkalian menambahkan indikes dan hanya bekerja untuk kekuatan dengan dasar yang sama: 2³ × 2² = 2⁵, tapi 2³ × 3² tidak dapat menjadi satu kekuatan karena salinan adalah bilangan yang berbeda.",
          "Divisi membatalkan salinan: a⁵ ÷ a² = a³, Aku juga ÷ aⁿ = Koefisien ditangani secara terpisah dari kekuatan: 3a² × 4a³ = 12a⁵ dan 8x⁵ ÷ 2x² = 4x³. A kekuatan kekuasaan adalah hukum yang berbeda: (a²)³ berarti tiga kelompok dari dua salinan, jadi (am)n = aᵐⁿ."
        ],
        "keyTerms": [
          "indeks"
        ],
        "question": "Apa a² × a³?",
        "choices": [
          {
            "text": "a⁵",
            "correct": true,
            "why": "Mengkali kekuatan dari dasar yang sama menambahkan indikes: 2 + 3 = 5."
          },
          {
            "text": "a⁶",
            "correct": false,
            "why": "Ini akan melipatgandakan indikes."
          },
          {
            "text": "a¹",
            "correct": false,
            "why": "Ini mengurangi indik, yaitu hukum bagi pembagian, bukan perkalian."
          },
          {
            "text": "2a⁵",
            "correct": false,
            "why": "Tidak ada koefisien yang muncul dalam hasil kali. a² × a³ sederhana a⁵."
          }
        ],
        "why": "Tuliskan salinan: dua salinan yang diikuti oleh tiga salinan membuat lima salinan, sehingga indik menambahkan.",
        "rule": "Dengan menambahkan indik, membaginya dengan menguranginya, dan meningkatkan kekuatan menjadi kekuatan dengan mengalikan indik.",
        "formula": {
          "notation": "a² × a³ = (a × a)(a × a × a) = a⁵\na⁵ ÷ a² = a³\n(a²)³ = a⁶\n3a² × 4a³ = 12a⁵\n8x⁵ ÷ 2x² = 4x³",
          "meaning": "Perkalian bergabung dengan kelompok salinan, jadi jumlah ditambahkan. jadi jumlah yang berlipat ganda.",
          "example": "Dengan = 2, a² × a³ = 4 × 8 = 32 = 2⁵, tidak 2⁶ = 64. Substitusi menunjukkan bahwa menambahkan indikes adalah benar untuk perkalian."
        },
        "quickGo": {
          "prompt": "sederhanakan 5⁴ × 5³ sebagai satu kekuatan.",
          "choices": [
            {
              "text": "5⁷",
              "correct": true,
              "why": "Dasar 5 adalah sama, jadi tambahkan indikes: 4 + 3 = 7."
            },
            {
              "text": "5¹²",
              "correct": false,
              "why": "Multiplikasi menambahkan jumlah salinan, memberi 5⁷."
            },
            {
              "text": "5¹",
              "correct": false,
              "why": "Ini mengurangi indikes, aturan untuk pembagian. Perkalian memberikan 5⁷."
            },
            {
              "text": "10⁷",
              "correct": false,
              "why": "Markas tetap 5 ketika melipatgandakan kekuatan 5. Hanya perubahan indeks."
            }
          ],
          "why": "Tuliskan salinan: dua salinan yang diikuti oleh tiga salinan membuat lima salinan, sehingga indik menambahkan."
        }
      },
      {
        "heading": "Nol dan indik negatif melanjutkan pola.",
        "paragraphs": [
          "Untuk setiap non-nol dasar, a⁰ = 1. Bagilah dengan: hukum pembagian memberikan a⁰, sementara nilai adalah bilangan yang sama dibagi dengan sendirinya, yang 1. Misalnya 5³ ÷ 5³ = 125 ÷ 125 = 1, jadi 5⁰ = 1. Nol ke daya nol tidak didefinisikan, karena membagi dengan nol tidak memiliki makna.",
          "Indeks negatif berarti timbal balik: a bertalenta = 1/aⁿ untuk sebuah basadalah bukan nol. hukum divisi memberikan 2² ÷ 2⁵ = 2⁻³, dan divisi yang sama adalah 4 ÷ 32 = 1/8, jadi 2⁻³ = 1/8. Kekuatan penurunan 32, 16, 8, 4, 2, 1, 1/2, 1/4 tampilkan setiap halfling suku. Indeks negatif memindahkan daya di bawah batang pecahan; ini tidak membuat nilai negatif."
        ],
        "keyTerms": [
          "indeks negatif"
        ],
        "question": "Apa 2⁻³?",
        "choices": [
          {
            "text": "1/8",
            "correct": true,
            "why": "Indeks negatif berarti timbal balik: 2⁻³ = 1/2³ = 1/8."
          },
          {
            "text": "−8",
            "correct": false,
            "why": "Indeks negatif mencatat sebuah divisi, bukan tanda negatif. 2⁻³ = 1/8."
          },
          {
            "text": "−6",
            "correct": false,
            "why": "Kali ini berlipat ganda 2 oleh −3. A indeks negatif berarti timbal balik, jadi jawabannya adalah 1/8."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Kali ini berlipat ganda 2 oleh 3 dan mengabaikan indeks negatif. 2⁻³ = 1/8."
          }
        ],
        "why": "Indeks negatif berarti 1 lebih dari kekuatan positif: 1/2³ = 1/8.",
        "rule": "Untuk setiap non-nol dasar, a⁰ = 1 dan a (dan) a (a) a (a) a (a) a (a) a) = 1/aⁿ, jadi indeks negatif berarti sebuah timbal balik daripada nilai negatif.",
        "formula": {
          "notation": "aⁿ ÷ aⁿ = a⁰ = 1\n5³ ÷ 5³ = 125 ÷ 125 = 1\n2² ÷ 2⁵ = 2⁻³ = 4 ÷ 32 = 1/8\n2⁻³ = 1/2³ = 1/8",
          "meaning": "Pembagi kekuatan yang sama memberikan indeks nol, yang harus sama 1. Melanjutkan pengurangan di bawah nol memberikan indeks negatif, yang berarti sebuah timbal balik.",
          "example": "Kekuatan 2 turun: 32, 16, 8, 4, 2, 1, 1/2, 1/4. Setiap langkah dibagi 2, jadi 2⁻¹ = 1/2 dan 2⁻² = 1/4; nilai tetap positif."
        },
        "quickGo": {
          "prompt": "Apa 4⁻²?",
          "choices": [
            {
              "text": "1/16",
              "correct": true,
              "why": "4⁻² = 1/4² = 1/16. Indeks negatif mengambil kebalikan dari kuadrat."
            },
            {
              "text": "−16",
              "correct": false,
              "why": "Indeks negatif, tetapi nilai positif: 1/4² = 1/16."
            },
            {
              "text": "−8",
              "correct": false,
              "why": "Kali ini berlipat ganda 4 oleh −2. A indeks negatif berarti kebalikan, bukan perkalian."
            },
            {
              "text": "1/8",
              "correct": false,
              "why": "8 adalah 2³, tidak 4². 4² = 16, jadi 4⁻² = 1/16."
            }
          ],
          "why": "Indeks negatif berarti 1 lebih dari kekuatan positif: 1/2³ = 1/8."
        }
      },
      {
        "heading": "Sebuah indeks pecahan adalah akar.",
        "paragraphs": [
          "Indeks pecahan berarti akar. Jika a¹⁄² × a¹⁄² = a¹, maka a¹⁄² dikalikan dengan dirinya sendiri menghasilkan a, jadi a¹⁄² = √a untuk a ≥ 0. Secara umum aᵐ⁄ⁿ = (ⁿ√a)ᵐ: penyebut pada indeks pecahan memberi akar dan pembilangnya memberi pangkat. Contohnya 16³⁄⁴ = (⁴√16)³ = 2³ = 8 dan 27²⁄³ = (³√27)² = 3² = 9. Indeks pecahan tidak berarti mengalikan dengan pecahan.",
          "Pertama, kekuatan hanya milik dasarnya: 2x³ berarti 2 × x³, sementara (2x)³ = 8x³. Kedua, jangan gunakan hukum perkalian sebagai tambahan: a² × a³ = a⁵, tapi a² + a³ bukan a⁵. Sebagai substitusi berarti untuk menempatkan sejumlah kecil di tempat huruf dan bekerja di kedua sisi; aturan yang gagal pada = 2 bukanlah aturan."
        ],
        "keyTerms": [
          "akar",
          "indeks pecahan",
          "substitusi"
        ],
        "question": "Apa 16¹⁄²?",
        "choices": [
          {
            "text": "4",
            "correct": true,
            "why": "Setengah indeks berarti akar kuadrat, dan √16 = 4 karena 4 × 4 = 16."
          },
          {
            "text": "8",
            "correct": false,
            "why": "Bagian ini 16. A setengah indeks berarti akar kuadrat, bukan setengah angka."
          },
          {
            "text": "256",
            "correct": false,
            "why": "Kotak ini 16. Meningkatkan kekuatan 2 berbeda dari indeks 1/2; √16 = 4."
          },
          {
            "text": "32",
            "correct": false,
            "why": "Ganda ini 16. Indeks 1/2 tanya akar kuadrat, yang mana 4."
          }
        ],
        "why": "Indeks 1/2 berarti akar kuadrat, dan 4 × 4 = 16, jadi 16¹⁄² = 4.",
        "rule": "Indeks fraksional mengambil akar (penghapus) dan suatu kekuatan (pembilang), dan menggantikan sejumlah kecil cek indeks yang dinyatakan.",
        "formula": {
          "notation": "a¹⁄² = √a\naᵐ⁄ⁿ = (ⁿ√a)ᵐ\n16³⁄⁴ = (⁴√16)³ = 2³ = 8\n27²⁄³ = (³√27)² = 3² = 9",
          "meaning": "Penyebut indeks pecahan mengatakan akar mana yang harus diambil, dan pembilang mengatakan kekuatan mana yang harus diterapkan. mengambil akar terlebih dahulu menjaga angka kecil.",
          "example": "16³⁄⁴ adalah 8, tidak 16 × 3/4 = 12. Ambil akar keempat dari 16 untuk mendapatkan 2, lalu kubus 2 untuk mendapatkan 8."
        },
        "quickGo": {
          "prompt": "Apa 81¹⁄²?",
          "choices": [
            {
              "text": "9",
              "correct": true,
              "why": "Setengah indeks berarti akar kuadrat, dan 9 × 9 = 81, jadi 81¹⁄² = 9."
            },
            {
              "text": "40.5",
              "correct": false,
              "why": "Bagian ini 81. A Indeks pecahan berarti sebuah akar, tidak berlipat ganda dengan pecahan."
            },
            {
              "text": "162",
              "correct": false,
              "why": "Ganda ini 81. Indeks 1/2 tanya akar kuadrat, yang mana 9."
            },
            {
              "text": "6,561",
              "correct": false,
              "why": "Kotak ini 81. Indeks 1/2 mengambil akar kuadrat, memberi 9."
            }
          ],
          "why": "Indeks 1/2 berarti akar kuadrat, dan 4 × 4 = 16, jadi 16¹⁄² = 4."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menjelaskan indeks sebagai hitungan faktor berulang dan menghitung nilai daya?",
      "Dapatkah Anda menggunakan perkalian, pembagian dan hukum kekuasaan untuk dasar yang sama dan mengatakan mengapa mereka bekerja?",
      "Bisa kau jelaskan kenapa a⁰ = 1 dan mengapa indeks negatif memberikan timbal balik?",
      "Dapatkah Anda bekerja di luar indeks pecahan sebagai akar dan kekuatan?",
      "Dapatkah Anda melihat adanya kekuatan yang salah tempat atau hukum yang salah diterapkan dan diperiksa dengan menggantikan?"
    ]
  }
};
