import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_07: Record<string, TaughtLesson> = {
  "linear-equations": {
    "hook": "Maya membeli tiga buku catatan dan satu pena untuk £5 dan membayar £20 totalnya. biarkan satu notebook menghabiskan x pound. total memberikan persamaan 3x + 5 = 20. Menyelesaikan persamaan berarti menemukan nilai x yang menjaga kedua sisi seimbang. operasi apa membatalkan dua langkah yang membangun sisi kiri?",
    "why": "Sebuah persamaan menyatakan bahwa dua sisi memiliki nilai yang sama, seperti skala yang seimbang. mengubah satu sisi saja melanggar klaim. untuk menyelesaikannya, mendapatkan yang tidak diketahui saja dengan menerapkan operasi kebalikan yang sama ke kedua sisi, membatalkan langkah dalam urutan terbalik. substitusi kembali ke persamaan asli cek hasilnya.",
    "sections": [
      {
        "heading": "Persamaan adalah keseimbangan, dan setiap langkah harus tetap",
        "paragraphs": [
          "Ekspresi seperti 3x + 5 tidak memiliki tanda yang sama. Ini dibangun dari x dengan mengalikan dengan 3 dan kemudian menambahkan 5. Persamaan seperti 3x + 5 = 20 menyatakan bahwa hasilnya adalah 20. Untuk memecahkan, batalkan langkah-langkah dalam urutan terbalik menggunakan operasi kebalikan. Kurangi 5 dari kedua sisi, kemudian membagi kedua sisi dengan 3.",
          "Setiap operasi harus bertindak di seluruh kedua belah pihak sehingga keseimbangan tetap berlaku. 7 ke kedua sisi 4x − 7 = 17 memberi 4x = 24, dan membagi kedua sisi dengan 4 memberikan x = 6. Dividing dengan nol tidak pernah diperbolehkan. Menuladalah operasi di kedua sisi membuat setiap langkah alasan, bukan simbol melompat di tanda yang sama."
        ],
        "keyTerms": [
          "persamaan",
          "ekspresi"
        ],
        "question": "Apa langkah pertama dalam memecahkan 3x + 5 = 20?",
        "choices": [
          {
            "text": "Kurangi 5 dari kedua sisi",
            "correct": true,
            "why": "Angka 5 ditambahkan terakhir, jadi kurangi 5 dari kedua sisi untuk mendapatkan 3x = 15."
          },
          {
            "text": "Bagi hanya sisi kiri oleh 3",
            "correct": false,
            "why": "Membagi satu sisi saja mematahkan keseimbangan. +5 adalah pengurangan 5, diterapkan untuk kedua belah pihak."
          },
          {
            "text": "Kurangi 3x dari kedua sisi",
            "correct": false,
            "why": "Ini menghapus suku x yang ingin Anda simpan. Batalkan +5 dan ×3 Sebaliknya."
          },
          {
            "text": "Tambah 5 ke kedua belah pihak",
            "correct": false,
            "why": "Menambah 5 meningkatkan sisi kiri daripada membatalkan +5 yang sudah ada."
          }
        ],
        "why": "Penambahan terjadi terakhir, jadi kurangi 5 dari kedua belah pihak sebelum membagi dengan 3.",
        "rule": "Persamaan adalah keseimbangan: menerapkan operasi kebalikan yang sama ke kedua belah pihak untuk menjaga sisi tetap sama.",
        "formula": {
          "notation": "3x + 5 = 20\nKurangi 5: 3x = 15\nbagi dengan 3: x = 5\ncek: 3(5) + 5 = 20\n4x − 7 = 17 → 4x = 24 → x = 6",
          "meaning": "Setiap langkah diterapkan satu operasi kebalikan ke kedua belah pihak. Tanda sama tetap berlaku di setiap baris.",
          "example": "Untuk 4x − 7 = 17, tambah 7 untuk kedua belah pihak untuk mendapatkan 4x = 24, kemudian bagi kedua belah pihak dengan 4 untuk mendapatkan x = 6."
        },
        "quickGo": {
          "prompt": "Pecahkan 4x + 3 = 31.",
          "choices": [
            {
              "text": "x = 7",
              "correct": true,
              "why": "Kurangi 3 dari kedua sisi untuk mendapatkan 4x = 28, kemudian bagi dengan 4 untuk mendapatkan x = 7."
            },
            {
              "text": "x = 28",
              "correct": false,
              "why": "Ini berhenti di 4x = 28. X masih memiliki koefisien 4 dan harus dibagi 4."
            },
            {
              "text": "x = 8",
              "correct": false,
              "why": "Periksa: 4 × 8 + 3 = 35, tidak 31. Subtraksi 3 memberi 28, dan 28 ÷ 4 = 7."
            },
            {
              "text": "x = 6",
              "correct": false,
              "why": "Periksa: 4 × 6 + 3 = 27, tidak 31. Solusi yang benar adalah 7."
            }
          ],
          "why": "Penambahan terjadi terakhir, jadi kurangi 5 dari kedua belah pihak sebelum membagi dengan 3."
        }
      },
      {
        "heading": "Batalkan operasi dalam urutan terbalik",
        "paragraphs": [
          "Pesanlah masalah ketika operasi dibatalkan. 2x + 9 = 21, x dikalikan dengan 2 dan kemudian 9 telah ditambahkan. Untuk membatalkan operasi dalam urutan terbalik, kurangi 9 pertama karena penambahan terjadi terakhir: 2x = 12. Kalau begitu bagilah dengan 2 untuk mendapatkan x = 6. Dividing oleh 2 pertama juga seimbang, tetapi meninggalkan x + 4.5 = 10.5 dan perlu langkah lain.",
          "Setiap langkah menggunakan operasi kebalikan. Koefisien adalah angka di depan x. 5 − 2x = 11, suku x dikurangi, jadi menambahkan 2x ke kedua belah pihak adalah langkah pertama yang bersih: 5 = 11 + 2x. Kurangi 11 untuk mendapatkan −6 = 2x, kemudian bagi dengan 2 untuk mendapatkan x = −3. Lebih dari satu rute bisa bekerja, tapi setiap rute harus menjaga keseimbangan dan berakhir dengan yang tidak diketahui saja."
        ],
        "keyTerms": [
          "koefisien",
          "operasi kebalikan"
        ],
        "question": "Pecahkan 5 − 2x = 11.",
        "choices": [
          {
            "text": "x = −3",
            "correct": true,
            "why": "Tambah 2x ke kedua belah pihak: 5 = 11 + 2x. Kurangi 11: −6 = 2x. Bagi dengan 2: x = −3."
          },
          {
            "text": "x = 3",
            "correct": false,
            "why": "Periksa: 5 − 2 × 3 = −1, tidak 11. Solusinya negatif."
          },
          {
            "text": "x = −8",
            "correct": false,
            "why": "Periksa: 5 − 2 × (−8) = 21, tidak 11. −8 berasal dari kesalahan tanda."
          },
          {
            "text": "x = 8",
            "correct": false,
            "why": "Periksa: 5 − 2 × 8 = −11. Tanda dan nilai keduanya salah."
          }
        ],
        "why": "Menambah 2x mengisolasi suku positif x, kemudian mengurangi 11 dan membagi dengan 2 memberikan x = −3.",
        "rule": "Batalkan operasi dalam urutan terbalik menggunakan operasi kebalikan di kedua sisi.",
        "formula": {
          "notation": "5 − 2x = 11\ntambah 2x: 5 = 11 + 2x\nKurangi 11: −6 = 2x\nbagi dengan 2: x = −3\ncek: 5 − 2(−3) = 11\n2x + 9 = 21 → 2x = 12 → x = 6",
          "meaning": "Menambah 2x ke kedua belah pihak membuat nilai x positif. Kemudian operasi dibatalkan dalam urutan terbalik.",
          "example": "Untuk 2x + 9 = 21, Kurangi 9 pertama untuk mendapatkan 2x = 12, kemudian bagi dengan 2 untuk mendapatkan x = 6."
        },
        "quickGo": {
          "prompt": "Pecahkan 7 − 3x = 4.",
          "choices": [
            {
              "text": "x = 1",
              "correct": true,
              "why": "Tambah 3x ke kedua belah pihak: 7 = 4 + 3x. Kurangi 4: 3 = 3x. Bagi dengan 3: x = 1."
            },
            {
              "text": "x = 3",
              "correct": false,
              "why": "Ini berhenti di 3 = 3x dan membaca x sebagai 3. Bagi kedua belah pihak dengan 3 untuk mendapatkan x = 1."
            },
            {
              "text": "x = −1",
              "correct": false,
              "why": "Periksa: 7 − 3(−1) = 10, tidak 4. Solusinya positif."
            },
            {
              "text": "x = 11/3",
              "correct": false,
              "why": "Ini menambahkan 7 + 4 daripada mengurangi. Langkahnya adalah 7 − 4 = 3, memberikan 3 = 3x dan x = 1."
            }
          ],
          "why": "Menambah 2x mengisolasi suku positif x, kemudian mengurangi 11 dan membagi dengan 2 memberikan x = −3."
        }
      },
      {
        "heading": "Tidak diketahui di kedua sisi: mengumpulkan x terlebih dahulu",
        "paragraphs": [
          "Ketika x muncul di kedua sisi, mengumpulkan x di satu sisi dan angka di sisi lain. 5x + 3 = 2x + 18, Kurangi 2x dari kedua sisi untuk mendapatkan 3x + 3 = 18. Kemudian kurangi 3 untuk mendapatkan 3x = 15, dan bagi dengan 3 untuk mendapatkan x = 5. Kurangi persamaan x yang lebih kecil biasanya menyisakan koefisien positif, yang lebih mudah untuk dikerjakan.",
          "Sebuah kurung menambah langkah daripada aturan baru. 3(x + 2) = 15, Anda dapat memjabarkan kurung ke 3x + 6 = 15 dan memecahkan, atau membagi kedua sisi dengan 3 pertama untuk mendapatkan x + 2 = 5. Kedua rute itu benar. Pilih rute yang membuat angkanya lebih sederhana, lalu ganti jawaban untuk diperiksa kembali."
        ],
        "keyTerms": [
          "jabarkan",
          "kurung"
        ],
        "question": "Pecahkan 5x + 3 = 2x + 18.",
        "choices": [
          {
            "text": "x = 5",
            "correct": true,
            "why": "Kurangi 2x: 3x + 3 = 18. Kurangi 3: 3x = 15. Bagi dengan 3: x = 5."
          },
          {
            "text": "x = 15",
            "correct": false,
            "why": "Ini berhenti di 3x = 15. X masih memiliki koefisien 3, Jadi bagilah dengan 3 untuk mendapatkan 5."
          },
          {
            "text": "x = 3",
            "correct": false,
            "why": "Periksa: 5 × 3 + 3 = 18 dan 2 × 3 + 18 = 24. Sisi-sisinya tidak cocok."
          },
          {
            "text": "x = 7",
            "correct": false,
            "why": "Periksa: 5 × 7 + 3 = 38 dan 2 × 7 + 18 = 32. Sisi-sisinya tidak cocok."
          }
        ],
        "why": "Subtraksi 2x mengumpulkan persamaan x, kemudian mengurangi 3 dan membagi dengan 3 daun x = 5.",
        "rule": "Kumpulkan x di satu sisi dan angka di sisi lain, kemudian batalkan operasi yang tersisa.",
        "formula": {
          "notation": "5x + 3 = 2x + 18\nKurangi 2x: 3x + 3 = 18\nKurangi 3: 3x = 15\nbagi dengan 3: x = 5\ncek: 5(5) + 3 = 2(5) + 18 = 28\n7x − 4 = 3x + 12 → 4x = 16 → x = 4",
          "meaning": "Sebuah operasi bertindak di seluruh sisi, jadi kurangi 2x menghapus itu dari kanan dan meninggalkan x terkoleksi di sebelah kiri.",
          "example": "Untuk 7x − 4 = 3x + 12, Kurangi 3x untuk mendapatkan 4x − 4 = 12, tambah 4 untuk mendapatkan 4x = 16, kemudian bagi dengan 4 untuk mendapatkan x = 4."
        },
        "quickGo": {
          "prompt": "Pecahkan 8x + 1 = 3x + 31.",
          "choices": [
            {
              "text": "x = 6",
              "correct": true,
              "why": "Kurangi 3x: 5x + 1 = 31. Kurangi 1: 5x = 30. Bagi dengan 5: x = 6."
            },
            {
              "text": "x = 30",
              "correct": false,
              "why": "Ini berhenti di 5x = 30. Bagi kedua belah pihak dengan 5 untuk mendapatkan x = 6."
            },
            {
              "text": "x = 5",
              "correct": false,
              "why": "Periksa: 8 × 5 + 1 = 41 dan 3 × 5 + 31 = 46. Sisi-sisinya tidak cocok."
            },
            {
              "text": "x = 7",
              "correct": false,
              "why": "Periksa: 8 × 7 + 1 = 57 dan 3 × 7 + 31 = 52. Sisi-sisinya tidak cocok."
            }
          ],
          "why": "Subtraksi 2x mengumpulkan persamaan x, kemudian mengurangi 3 dan membagi dengan 3 daun x = 5."
        }
      },
      {
        "heading": "Substitusian: pemeriksaan adalah bagian dari solusi",
        "paragraphs": [
          "Solusi adalah nilai yang membuat persamaan asli menjadi benar. Substitusi berarti mengembalikan nilai ke dalam persamaan awal sebagai substitusi huruf. Untuk x = 5 dalam 3x + 5 = 20, sisi kiri adalah 3 × 5 + 5 = 20, yang cocok dengan sisi kanan. Cek menangkap tanda slip, aritmatika slip dan kesalahan dalam hal pengumpulan.",
          "Cek juga menjelaskan mengapa 'pindahkan dan ubah tanda' tidak lengkap. Jalan pintas itu bekerja untuk tambahan atau pengurangan suku, tapi tidak menjelaskan perkalian, pembagian, atau kurung. sebutkan operasi kebalikan dan menerapkannya ke kedua sisi. Kemudian penalaran yang sama bekerja untuk setiap persamaan, dan substitusi akhir membuktikan jawaban memuaskan aslinya."
        ],
        "keyTerms": [
          "substitusi",
          "operasi kebalikan"
        ],
        "question": "Nilai yang merupakan solusi dari 3x + 5 = 20?",
        "choices": [
          {
            "text": "x = 5",
            "correct": true,
            "why": "Substitusi 5: 3 × 5 + 5 = 20, yang cocok dengan sisi kanan."
          },
          {
            "text": "x = 3",
            "correct": false,
            "why": "Substitusi 3: 3 × 3 + 5 = 14, tidak 20."
          },
          {
            "text": "x = 15",
            "correct": false,
            "why": "Lima belas adalah 3x setelah pengurangan 5, bukan x itu sendiri. dibagi dengan 3 untuk mendapatkan 5."
          },
          {
            "text": "x = 20",
            "correct": false,
            "why": "Substitusi 20: 3 × 20 + 5 = 65, tidak 20."
          }
        ],
        "why": "Mengganti x = 5 membuat sisi kiri sama dengan 20, sisi kanan persamaan.",
        "rule": "Solusi membuat persamaan asli benar, jadi menggantinya kembali ke persamaan awal untuk diperiksa.",
        "formula": {
          "notation": "3x + 5 = 20\nx = 5 → 3(5) + 5 = 20 x salah = 3 → 3(3) + 5 = 14 ✗\n7x − 2 = 19 → x = 3 cek: 7(3) − 2 = 19",
          "meaning": "Menggantikan nilai kandidat ke dalam persamaan asli memeriksa kedua belah pihak. Sebuah ketidakcocokan berarti nilai bukan solusi.",
          "example": "Untuk 7x − 2 = 19, pemecahan memberikan x = 3, dan substitusi memberi 7 × 3 − 2 = 19, yang cocok."
        },
        "quickGo": {
          "prompt": "Substitusian mana yang menunjukkan bahwa x = 6 pemeriksaan 4x − 7 = 17?",
          "choices": [
            {
              "text": "4(6) − 7 = 24 − 7 = 17",
              "correct": true,
              "why": "Mengganti x dengan 6 memberi 24 − 7 = 17, yang cocok dengan sisi kanan."
            },
            {
              "text": "4(6) − 7 = 24",
              "correct": false,
              "why": "Ini berhenti setelah berkembang biak dan tidak mengurangi 7. Sisi kiri adalah 17."
            },
            {
              "text": "6(4) + 7 = 31",
              "correct": false,
              "why": "Ini menambahkan 7 daripada menguranginya, sehingga tidak menghitung nilai persamaan sebagai ditulis."
            },
            {
              "text": "4 + 6 − 7 = 3",
              "correct": false,
              "why": "Ini menambahkan 4 dan 6 bukannya mengalikannya. 4x berarti 4 × x."
            }
          ],
          "why": "Mengganti x = 5 membuat sisi kiri sama dengan 20, sisi kanan persamaan."
        }
      }
    ],
    "summary": [
      "Bisa kau jelaskan kenapa operasi yang sama terjadi di kedua sisi persamaan?",
      "Bisakah kau membatalkan operasi secara terbalik untuk menyelesaikan persamaan?",
      "Dapatkah Anda mengumpulkan diketahui di kedua sisi dan menangani kurung?",
      "Dapatkah Anda mengganti jawaban kembali untuk memeriksanya?"
    ]
  },
  "coordinates": {
    "hook": "sebuah kota di buat jadi grid stasiunnya ada di tengah satu pesan teman bertemu di (3, 2)' dan satu lagi mengirim (2, 3). Apa ini tempat yang sama?",
    "why": "Koordinat memungkinkan Anda plot poin, menguji apakah titik terletak pada garis, dan membaca di mana dua garadalah silang.",
    "sections": [
      {
        "heading": "Sepasang adalah perjalanan: sepanjang pertama, kemudian sampai",
        "paragraphs": [
          "Pasangan koordinat (x, y) adalah perjalanan dari asal (0, 0). Bilangan pertama, x, bergerak secara horizontal, yang kedua, y, bergerak vertikal. (3, −2) berarti tiga tempat yang tepat dan dua tempat ke bawah, sementara (−3, 2) berarti tiga kiri dan dua up.",
          "Kedua sumbu membagi pesawat menjadi empat kuadran tanda menunjukkan arah: x positif benar, negatif x adalah kiri, y positif adalah atas dan negatif y turun. koordinat nol berarti tidak ada pergerakan sepanjang sumbu itu, jadi jika kita melihat titik x, maka garadalah ini akan menjadi negatif y akan turun. (0, 3) terletak pada sumbu vertikal dan (4, 0) terletak pada sumbu horisontal. Tukar pasangan mencerminkan titik dalam garadalah y = x."
        ],
        "keyTerms": [
          "asal",
          "kuadran",
          "koordinat"
        ],
        "question": "Yang penting adalah 3 tempat kiri dan 2 tempat turun dari asal?",
        "choices": [
          {
            "text": "(−3, −2)",
            "correct": true,
            "why": "Kiri membuat x negatif, −3. Bawah membuat y negatif, −2. Langkah horizontal yang pertama."
          },
          {
            "text": "(−2, −3)",
            "correct": false,
            "why": "Ini swap bergerak: 2 kiri dan 3 Koordinat horizontal harus didahulukan."
          },
          {
            "text": "(3, −2)",
            "correct": false,
            "why": "Ini bergerak ke kanan, bukan kiri. Kiri membuat koordinat x negatif."
          },
          {
            "text": "(−3, 2)",
            "correct": false,
            "why": "Ini bergerak naik, bukan turun."
          }
        ],
        "why": "Kiri berarti negatif x dan bawah berarti negatif y, dengan koordinat horizontal dituladalah pertama.",
        "rule": "Pasangan yang dipesan (x, y) bergerak secara horizontal terlebih dahulu dan kemudian vertikal dari asal, jadi urutannya adalah alamat.",
        "formula": {
          "notation": "(3, −2) = 3 Benar, 2 turun\n(−3, 2) = 3 kiri, 2 naik\n(0, −4) = 0 horisontal, 4 turun",
          "meaning": "Tanda dari setiap koordinat memberikan arah dari asal. Koordinat nol berarti titik tetap pada sumbu lainnya.",
          "example": "(3, −2) di kuadran kanan bawah karena x positif dan y negatif. (0, −4) berada di sumbu vertikal karena tidak ada gerakan horizontal."
        },
        "quickGo": {
          "prompt": "Poin mana yang terletak pada sumbu y?",
          "choices": [
            {
              "text": "(0, 5)",
              "correct": true,
              "why": "Dengan x = 0 tidak ada pergerakan horizontal, jadi titiknya tetap pada sumbu y vertikal, lima tempat diatas."
            },
            {
              "text": "(5, 0)",
              "correct": false,
              "why": "Dengan y = 0 tidak ada pergerakan vertikal, jadi titik ini terletak pada sumbu x horizontal."
            },
            {
              "text": "(2, 5)",
              "correct": false,
              "why": "Kedua koordinatnya bukan nol, jadi titik ini terletak di kuadran kanan atas."
            },
            {
              "text": "(−3, −5)",
              "correct": false,
              "why": "Kedua koordinatnya bukan nol, jadi titik ini terletak di kuadran kiri bawah."
            }
          ],
          "why": "Kiri berarti negatif x dan bawah berarti negatif y, dengan koordinat horizontal dituladalah pertama."
        }
      },
      {
        "heading": "Persamaan adalah aturan yang termasuk poin",
        "paragraphs": [
          "Persamaan seperti y = 2x + 1 adalah aturan. Pilih sebuah x, gandakan dan tambahkan satu untuk mendapatkan nilai y yang cocok. Sebuah tabel nilai merekam pasangan; merencanakan dan bergabung dengan mereka memberikan garadalah lurus karena setiap langkah dari 1 dalam x menambahkan jumlah yang sama ke y.",
          "Sebuah titik terletak pada baradalah hanya ketika koordinatnya memenuhi persamaan. substitusi nilai x dan membandingkan hasilnya dengan y. Penyadapan di mana garadalah melintasi sumbu vertikal ditemukan dengan meletakkan x = 0; titik potong sumbu horizontal ditemukan dengan memecahkan y = 0."
        ],
        "keyTerms": [
          "persamaan",
          "tabel nilai",
          "garadalah lurus"
        ],
        "question": "Untuk y = 2x + 1, y apa yang dimaksud ketika x = 2?",
        "choices": [
          {
            "text": "5",
            "correct": true,
            "why": "Substitusi x = 2: 2 × 2 + 1 = 4 + 1 = 5."
          },
          {
            "text": "4",
            "correct": false,
            "why": "Ganda ini 2 dan lupa menambahkan 1. Aturannya adalah 2x + 1, memberikan 5."
          },
          {
            "text": "3",
            "correct": false,
            "why": "Ini menambahkan 2 dan 1 tanpa menggandakan 2. Aturan mengatakan 2 × 2 + 1 = 5."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Ini menambahkan 2 bukan 1 setelah dua kali lipat. 2 × 2 + 1 = 5."
          }
        ],
        "why": "Substitusi x = 2 kedalam y = 2x + 1 untuk mendapatkan y = 4 + 1 = 5.",
        "rule": "Persamaan adalah aturan untuk titik pada garisnya, dan titik hanya berlaku ketika koordinatnya memenuhi persamaan.",
        "formula": {
          "notation": "y = 2x + 1\nx = −1, 0, 1, 2\ny = −1, 1, 3, 5\nuji (2, 4): 2(2) + 1 = 5 ≠ 4",
          "meaning": "Mengganti setiap x memberikan y yang dipasang dan membangun tabel nilai. Uji substitusi yang sama apakah titik berada di baris.",
          "example": "(2, 5) terletak pada y = 2x + 1 karena 2(2) + 1 = 5. Intinya (2, 4) adalah satu unit di bawah garis, dan titik potong adalah (0, 1)."
        },
        "quickGo": {
          "prompt": "Apakah (3, 4) berbaring di garadalah y = 2x − 1?",
          "choices": [
            {
              "text": "Tidak, karena 2(3) − 1 = 5, tidak 4.",
              "correct": true,
              "why": "Mengganti x = 3 berikan y = 5, jadi intinya (3, 4) adalah satu unit di bawah garis."
            },
            {
              "text": "Ya, karena 2(3) − 1 = 4.",
              "correct": false,
              "why": "2 × 3 = 6 dan 6 − 1 = 5, tidak 4. Intinya tidak memuaskan persamaan."
            },
            {
              "text": "Ya, karena x dan y berbeda dengan 1.",
              "correct": false,
              "why": "Aturannya. = 2x − 1 bukan aturan y = x + 1. Substitusian memberikan 5, tidak 4."
            },
            {
              "text": "Tidak, karena aturan memberi y = 3 ketika x = 3.",
              "correct": false,
              "why": "Aturan memberikan 2(3) − 1 = 5. Memang benar. (3, 4) tidak di telepon, tapi untuk alasan yang salah."
            }
          ],
          "why": "Substitusi x = 2 kedalam y = 2x + 1 untuk mendapatkan y = 4 + 1 = 5."
        }
      },
      {
        "heading": "Garadalah horisontal dan vertikal memperbaiki satu koordinat",
        "paragraphs": [
          "Garadalah yang persamaannya hanya berisi y yang memperbaiki tinggi. Setiap titik pada y = 3 memiliki y = 3 apapun x, jadi garadalah adalah garadalah horizontal. garadalah yang persamaannya hanya berisi x memperbaiki posisi horizontal, jadi x = −2 adalah garadalah vertikal.",
          "Kapak adalah ide yang sama: sumbu x horizontal adalah y = 0 dan sumbu y vertikal adalah x = 0, sehingga setiap sumbu adalah di mana satu koordinat selalu nol. Garadalah seperti y = 2x melewati asal karena x = 0 berikan y = 0; y = 2x + 1 tidak, dan titik potongnya adalah 1."
        ],
        "keyTerms": [
          "garadalah vertikal",
          "sumbu"
        ],
        "question": "Garadalah mana yang vertikal?",
        "choices": [
          {
            "text": "x = 4",
            "correct": true,
            "why": "Setiap titik di x = 4 memiliki posisi horizontal 4, sehingga garadalah berjalan lurus atas dan ke bawah."
          },
          {
            "text": "y = 4",
            "correct": false,
            "why": "Setiap titik di y = 4 memiliki tinggi 4, sehingga garadalah ini berjalan kiri ke kanan dan horisontal."
          },
          {
            "text": "y = 2x",
            "correct": false,
            "why": "Aturan ini berpasangan setiap x dengan nilai gandanya, sehingga menggambar garadalah miring melalui asal."
          },
          {
            "text": "x + y = 0",
            "correct": false,
            "why": "Ini dapat diatur ulang ke y = −x, yang merupakan garadalah miring melalui asal, tidak vertikal."
          }
        ],
        "why": "Garadalah dengan x tetap dan y bebas berjalan vertikal, jadi x = 4 vertikal.",
        "rule": "Persamaan yang memperbaiki y memberikan garadalah horizontal, dan persamaan yang memperbaiki x memberikan garadalah vertikal.",
        "formula": {
          "notation": "y = 3: (0, 3), (2, 3), (−1, 3) x horizontal = −2: (−2, 0), (−2, 3), (−2, −1) crossing vertikal: (−2, 3)",
          "meaning": "Koordinat yang bernama dalam persamaan disematkan dan yang lain gratis. Sebuah y disematkan memberikan garadalah horizontal; sebuah x disematkan memberikan garadalah vertikal.",
          "example": "Garadalah y horizontal = 3 dan garadalah vertikal x = −2 bertemu di (−2, 3), satu titik yang memiliki nilai-nilai keduanya disematkan."
        },
        "quickGo": {
          "prompt": "Dimana garadalah y = −1 dan x = 4 bertemu?",
          "choices": [
            {
              "text": "(4, −1)",
              "correct": true,
              "why": "Setiap titik di titik potong memiliki x = 4 dan y = −1, Jadi intinya adalah (4, −1)."
            },
            {
              "text": "(−1, 4)",
              "correct": false,
              "why": "Ini menukar koordinat. x adalah 4 dan y adalah −1, dituladalah (4, −1)."
            },
            {
              "text": "(4, 1)",
              "correct": false,
              "why": "Ini menggunakan +1 bukan −1 garadalah y. garadalah adalah y = −1."
            },
            {
              "text": "(−4, 1)",
              "correct": false,
              "why": "Ini mengubah tanda kedua koordinat persamaan memperbaiki x = 4 dan y = −1."
            }
          ],
          "why": "Garadalah dengan x tetap dan y bebas berjalan vertikal, jadi x = 4 vertikal."
        }
      },
      {
        "heading": "Perlintasan adalah sepasang yang memenuhi kedua aturan",
        "paragraphs": [
          "dimana dua garadalah saling menyilang, titik yang sama terletak pada keduanya, jadi koordinatnya memenuhi persamaan sekaligus. beri dua aturan yang sama untuk menemukan titik potong untuk y. dan jika kita dapat membuat dua garis, maka akan ada dua garadalah garadalah garadalah yang sama dengan garadalah yang sama dengan garadalah tengah, dan titik yang sama di kedua garadalah tersebut, maka koordinatnya akan memenuhi kedua persamaan tersebut. dan garadalah ini akan menjadi dua garadalah garadalah garadalah garadalah garadalah garadalah garadalah garadalah yang sama dengan garadalah garadalah yang sama dengan garadalah yang sama, dan garadalah ini akan menjadi garadalah tengah, dan garadalah tengah di kedua garadalah ini adalah garadalah ini adalah garadalah tengah garadalah yang sama dengan garadalah tengah garadalah ini, dan garadalah ini akan menjadi garadalah tengah yang sama dengan garadalah tengah dan garadalah tengah di kedua garadalah ini, garadalah ini adalah garadalah ini, garadalah ini adalah = x + 3 dan y = 2x + 1, x + 3 = 2x + 1 memberikan x = 2, dan kemudian y = 5. Menggantikan kembali menegaskan bahwa kedua aturan memberikan y yang sama.",
          "Perlintasan ini adalah solusi dari dua sistem persamaan linear, dan grafik adalah gambar dari jawabannya. Grafik hanya sejujur sumbunya: jika sisik horizontal dan vertikal berbeda, kecuraman dapat terlihat menyesatkan. Nama sumbu, periksa interval, dan gunakan substitusi untuk menyelesaikan klaim apapun."
        ],
        "keyTerms": [
          "titik potong",
          "sistem persamaan linear",
          "sumbu"
        ],
        "question": "Dimana garadalah y = x + 3 dan y = 2x + 1 Salib?",
        "choices": [
          {
            "text": "(2, 5)",
            "correct": true,
            "why": "Di titik potong, x + 3 = 2x + 1, jadi x = 2. Kedua aturan kemudian memberikan y = 5."
          },
          {
            "text": "(5, 2)",
            "correct": false,
            "why": "Ini menukar koordinat. Persimpangan memiliki x = 2 dan y = 5."
          },
          {
            "text": "(1, 4)",
            "correct": false,
            "why": "Pada x = 1 aturan pertama memberikan 4 tapi memberi kedua 3, jadi garisnya belum bertemu."
          },
          {
            "text": "(2, 4)",
            "correct": false,
            "why": "Pada x = 2 aturan pertama memberikan 5 dan memberi kedua 5, jadi titik potong adalah (2, 5), tidak (2, 4)."
          }
        ],
        "why": "Menentukan dua aturan sama dengan mendapatkan x + 3 = 2x + 1, yang memberikan x = 2 dan kemudian y = 5.",
        "rule": "Pada titik potong dua garis, koordinat memenuhi kedua persamaan pada saat yang sama.",
        "formula": {
          "notation": "y = x + 3 dan y = 2x + 1\nx + 3 = 2x + 1\nx = 2, y = 5\ncek: 5 = 2 + 3 dan 5 = 2(2) + 1",
          "meaning": "Menata ekspresi sama dengan menemukan x dimana kedua garadalah berbagi y sama. Menggantikan ke dalam persamaan memeriksa titik potong.",
          "example": "Garadalah y = x + 3 dan y = 2x + 1 bertemu di (2, 5). Timbangan horizontal dan vertikal yang berbeda dapat membuat satu garadalah terlihat lebih curam, tetapi koordinatnya masih mematuhi persamaannya."
        },
        "quickGo": {
          "prompt": "Dimana garadalah y = x + 1 dan y = 3x − 3 Salib?",
          "choices": [
            {
              "text": "(2, 3)",
              "correct": true,
              "why": "Set x + 1 = 3x − 3, yang memberikan 4 = 2x dan x = 2. Lalu y = 2 + 1 = 3."
            },
            {
              "text": "(3, 2)",
              "correct": false,
              "why": "Ini menukar koordinatnya. = 2 baik aturan memberikan y = 3, jadi titik potong adalah (2, 3)."
            },
            {
              "text": "(1, 2)",
              "correct": false,
              "why": "Pada x = 1 aturan pertama memberikan 2 tapi memberi kedua 0, jadi garisnya belum bertemu di sana."
            },
            {
              "text": "(2, 1)",
              "correct": false,
              "why": "Pada x = 2 Kedua aturan memberikan 3, tidak 1. Perlintasan adalah (2, 3)."
            }
          ],
          "why": "Menentukan dua aturan sama dengan mendapatkan x + 3 = 2x + 1, yang memberikan x = 2 dan kemudian y = 5."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda merencanakan pasangan yang diperintahkan, nama kuadrannya dan menjelaskan mengapa perintah penting?",
      "Dapatkah Anda membangun tabel dari persamaan dan menguji apakah titik terletak pada garis?",
      "Dapatkah Anda menentukan garadalah horizontal dari garadalah vertikal menggunakan persamaannya?",
      "Dapatkah Anda menemukan di mana dua garadalah salib dan memeriksa titik dalam kedua persamaan?",
      "Dapatkah Anda menjelaskan mengapa skala sumbu yang tidak seimbang dapat menyesatkan dan bagaimana substitusi memeriksa klaim?"
    ]
  }
};
