import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_06: Record<string, TaughtLesson> = {
  "algebra-expressions": {
    "hook": "sekolah menyimpan pena papan tuladalah dalam kotak yang sama setiap kotak menyimpan jumlah pena yang tidak diketahui rak dengan tiga kotak dan empat pena yang longgar memegang 3x + 4 Ekspresi ini adalah deskripsi singkat dari jumlah, bukan kode untuk belajar.",
    "why": "Aljabar dimulai ketika sebuah angka belum diketahui tapi masih perlu dihitung dan dikombinasikan. sebuah nama huruf yang jumlahnya, dan sebuah jumlah koefisien berapa banyak salinan yang Anda miliki. dari ide itu mengikuti mengumpulkan suku sejenis, memjabarkan kurung dan mengubah nilai-nilai untuk memeriksa ekspresi yang masih berarti sama.",
    "sections": [
      {
        "heading": "Sebuah huruf adalah bilangan dengan nama",
        "paragraphs": [
          "Masuk 5x, yang 5 adalah koefisien dan x tidak diketahui. Ekspresi ini berarti lima salinan x ditambahkan bersama-sama. Jika x adalah x 4, nilainya adalah 5 × 4 = 20. Koefisien tidak berarti lima diikuti dengan empat atau lima ditambah empat.",
          "Sebuah huruf dapat menjadi variabel, yang merupakan angka yang berubah dari kasus ke kasus. Ini juga dapat berupa sebuah nilai yang tidak diketahui, yang merupakan satu nilai yang menunggu untuk ditemukan. Jika sebuah notebook memerlukan biaya £3, biaya dari n notebook adalah 3n, dimana n adalah variabel. dengan tiga kotak dan empat pena longgar dan 22 Pena secara total, x tidak diketahui. Masukan nilai ke dalam ekspresi dan menjadi angka."
        ],
        "keyTerms": [
          "koefisien",
          "variabel",
          "tidak diketahui",
          "ekspresi"
        ],
        "question": "Jika x = 4, apa nilai 5x?",
        "choices": [
          {
            "text": "20",
            "correct": true,
            "why": "5x berarti 5 × x, jadi ganti x dengan 4 memberi 5 × 4 = 20."
          },
          {
            "text": "9",
            "correct": false,
            "why": "Sembilan berasal dari penambahan 5 + 4. Koefisien 5 berarti lima salinan dikalikan, tidak ditambahkan."
          },
          {
            "text": "54",
            "correct": false,
            "why": "Ini menuladalah digit 5 sebelah 4. Masuk 5x yang 5 mengalikan x."
          },
          {
            "text": "1",
            "correct": false,
            "why": "Pengkurangan 4 dari 5. Perkalian memberikan 20."
          }
        ],
        "why": "Koefisien 5 menghitung lima salinan x, jadi 5x adalah 5 × 4 ketika x = 4.",
        "rule": "Sebuah koefisien menghitung salinan dari yang tidak diketahui, jadi 5x berarti 5 dikalikan dengan x.",
        "formula": {
          "notation": "5x berarti 5 × x\nx = 4 → 5 × 4 = 20\n3x + 4: tiga kotak dan empat buku catatan longgar di £3 setiap: 3n",
          "meaning": "Koefisien tersebut menceritakan berapa banyak salinan huruf yang terdapat.",
          "example": "Jika sebuah notebook membutuhkan biaya £3 dan Anda membeli buku catatan, biayanya adalah 3n. Kapan = 5, biayanya adalah 3 × 5 = £15."
        },
        "quickGo": {
          "prompt": "Jika y = 6, apa 3y + 5?",
          "choices": [
            {
              "text": "23",
              "correct": true,
              "why": "3y berarti 3 × 6 = 18, lalu tambahkan 5 untuk mendapatkan 23."
            },
            {
              "text": "18",
              "correct": false,
              "why": "Ini berhasil. 3y tapi lupa untuk menambahkan 5."
            },
            {
              "text": "14",
              "correct": false,
              "why": "Ini menambahkan 3 + 6 + 5. Angka 3 mengalikan y daripada ditambahkan."
            },
            {
              "text": "9",
              "correct": false,
              "why": "Ini menambahkan 3 + 6 dan melupakan perkalian dan 5."
            }
          ],
          "why": "Koefisien 5 menghitung lima salinan x, jadi 5x adalah 5 × 4 ketika x = 4."
        }
      },
      {
        "heading": "Hanya suku sejenadalah dapat dihitung bersama-sama",
        "paragraphs": [
          "Syarat adalah bagian dari ekspresi yang dipisahkan oleh penjumlahan dan pengurangan. 7x + 4 − 3x + 9 ada empat suku: dua x persamaan dan dua konstanta. suku sejenadalah memiliki bagian huruf yang sama persis, jadi 7x dan −3x suku sejenadalah dan 4 dan 9 Kumpulkan mereka untuk menyederhanakan: 7x − 3x = 4x dan 4 + 9 = 13, memberikan 4x + 13.",
          "Syarat dengan huruf yang berbeda tidak dapat digabung. Ekspresi 3x + 2y tiga hal dan dua hal lainnya, jadi itu tetap seperti itu; menuladalah 5xy menciptakan hasil kali yang tidak pernah ada. 3x dan 2x² tetap terpisah karena x dan x² adalah jumlah yang berbeda. menggantikan bilangan aslinya dan permintaan penyederhanaan mengungkapkan kesalahan segera."
        ],
        "keyTerms": [
          "suku",
          "konstanta"
        ],
        "question": "sederhanakan 7x + 4 − 3x + 9.",
        "choices": [
          {
            "text": "4x + 13",
            "correct": true,
            "why": "Kumpulkan persamaan x: 7x − 3x = 4x. Kumpulkan konstanta: 4 + 9 = 13."
          },
          {
            "text": "4x + 9",
            "correct": false,
            "why": "Ini mengurangi persamaan x tapi menurunkan konstanta 4."
          },
          {
            "text": "10x + 13",
            "correct": false,
            "why": "Ini menambahkan 7x + 3x daripada mengurangi 3x. Tanda itu milik suku, jadi 7x − 3x = 4x."
          },
          {
            "text": "13x",
            "correct": false,
            "why": "Ini menggabungkan konstanta dengan persamaan x. Konstanta tetap terpisah dari salinan x."
          }
        ],
        "why": "x terkoleksi ke 4x dan dikumpulkan untuk konstanta 13, dan mereka tetap terpisah.",
        "rule": "Hanya seperti halnya suku dengan bagian huruf yang sama dapat dikumpulkan, dan konstan membentuk keluarga mereka sendiri.",
        "formula": {
          "notation": "7x + 4 − 3x + 9\n= (7x − 3x) + (4 + 9)\n= 4x + 13\n5x + 8 − 2x + 3 = 3x + 11",
          "meaning": "Istilah grup dengan bagian huruf yang sama dan kelompokkan konstanta. Tambahkan atau kurangi koefisien mereka, menjaga bagian huruf tidak berubah.",
          "example": "Untuk 5x + 8 − 2x + 3, x memberikan 5x − 2x = 3x dan angka yang membedakan (antara yang hak dan yang bathil) dengan sejelas-jelasnya, 8 + 3 = 11, Jadi hasilnya adalah 3x + 11."
        },
        "quickGo": {
          "prompt": "sederhanakan 9a + 5 − 4a + 2.",
          "choices": [
            {
              "text": "5a + 7",
              "correct": true,
              "why": "9a − 4a = 5a, dan 5 + 2 = 7, jadi ekspresi sederhana adalah 5a + 7."
            },
            {
              "text": "5a + 5",
              "correct": false,
              "why": "Ini mengumpulkan suku tetapi lupa untuk menambahkan konstanta 2."
            },
            {
              "text": "13a + 7",
              "correct": false,
              "why": "Ini menambahkan 9a + 4a daripada mengurangi 4a."
            },
            {
              "text": "9a + 7",
              "correct": false,
              "why": "Ini menggabungkan konstanta tetapi meninggalkan suku yang tidak dikenal."
            }
          ],
          "why": "x terkoleksi ke 4x dan dikumpulkan untuk konstanta 13, dan mereka tetap terpisah."
        }
      },
      {
        "heading": "Memjabarkan mengalikan seluruh kurung",
        "paragraphs": [
          "Sebuah kelompok kurung dalam satu jumlah. 3(x + 4), keseluruhan jumlah x + 4 dikalikan dengan 3, sehingga kedua suku di dalamnya dikalikan dengan 3. Untuk memjabarkan, tuladalah 3 × x + 3 × 4 = 3x + 12. Model luas menampilkan persegi panjang 3 unit tinggi dengan lebar x + 4, terbuat dari 3x sel dan 12 sel.",
          "Aturan yang sama bekerja dengan faktor pengurangan dan negatif: 4(2x − 3) = 8x − 12, dan −2(x + 5) = −2x − 10 karena faktor −2 Periksa dengan menggantikan nilai ke dalam kurung dan ke dalam ekspansi. 4(2x − 3) di x = 1, kurung memberi 4 × (−1) = −4 dan 8x − 12 memberi −4, Jadi mereka cocok."
        ],
        "keyTerms": [
          "jabarkan",
          "kurung",
          "faktor"
        ],
        "question": "Perluas 3(x + 4).",
        "choices": [
          {
            "text": "3x + 12",
            "correct": true,
            "why": "Kalikan kedua suku dalam kurung oleh 3: 3 × x = 3x dan 3 × 4 = 12."
          },
          {
            "text": "3x + 4",
            "correct": false,
            "why": "Faktor ini hanya berlipat gandakan x. 3 harus juga kalikan 4."
          },
          {
            "text": "x + 12",
            "correct": false,
            "why": "Kali ini berlipat ganda 4 oleh 3 tapi menjatuhkan faktor di x."
          },
          {
            "text": "3x + 7",
            "correct": false,
            "why": "Ini menambahkan 3 + 4 daripada mengalikan. Faktornya 3 multiplise seluruh braket."
          }
        ],
        "why": "Faktor 3 mengalikan x dan 4 secara terpisah, memberi 3x + 12.",
        "rule": "Memjabarkan kurung mengalikan setiap suku di dalam oleh faktor di luar.",
        "formula": {
          "notation": "3(x + 4) = 3 × x + 3 × 4 = 3x + 12\n4(2x − 3) = 8x − 12\n−2(x + 5) = −2x − 10\n2(3x + 4) = 6x + 8",
          "meaning": "Setiap suku di dalam braket dikalikan dengan faktor di luar. Faktor negatif mengubah tanda setiap suku di dalamnya.",
          "example": "Untuk 2(3x + 4), dua kali lipat untuk mendapatkan 6x + 8. Pada x = 1, kurung memberi 2 × 7 = 14 dan 6 + 8 = 14."
        },
        "quickGo": {
          "prompt": "Perluas 5(2x − 3).",
          "choices": [
            {
              "text": "10x − 15",
              "correct": true,
              "why": "Kalikan 2x oleh 5 untuk mendapatkan 10x dan −3 oleh 5 untuk mendapatkan −15."
            },
            {
              "text": "10x − 3",
              "correct": false,
              "why": "Ini hanya berlipat ganda 2x dan meninggalkan −3 pada ukuran lamanya."
            },
            {
              "text": "2x − 15",
              "correct": false,
              "why": "Kali ini berlipat ganda −3 oleh 5 tapi lupa untuk mengalikan 2x oleh 5."
            },
            {
              "text": "10x + 15",
              "correct": false,
              "why": "Tanda −3 tetap negatif ketika dikalikan dengan positif 5, jadi konstanta adalah −15."
            }
          ],
          "why": "Faktor 3 mengalikan x dan 4 secara terpisah, memberi 3x + 12."
        }
      },
      {
        "heading": "Substitusi menunjukkan ekspresi masih berarti sama",
        "paragraphs": [
          "Untuk menggantikan setiap salinan huruf dengan angka, lalu hitung nilai hasilnya dengan menggunakan nilainya. Ekspresi asli dan bentuk sederhananya harus memberikan nilai yang sama untuk setiap bilangan yang diperbolehkan. 7x + 4 − 3x + 9 di x = 2, memberi aslinya 14 + 4 − 6 + 9 = 21 dan penyederhanaan 4x + 13 memberi 8 + 13 = 21.",
          "Substitusi juga mengubah ekspresi kembali ke dalam kuantitas yang digambarkannya. Sepakh dengan lebar x centimeter dan panjang 2x + 5 memiliki keliling 2x + 2(2x + 5) = 2x + 4x + 10 = 6x + 10. Ketika x = 8, keliling 6 × 8 + 10 = 58 Jika ada ketidakcocokan, penyederhanaannya akan hilang suatu suku atau tanda."
        ],
        "keyTerms": [
          "hitung nilai",
          "keliling"
        ],
        "question": "Periksa 7x + 4 − 3x + 9 = 4x + 13 di x = 2. Apa nilai kedua belah pihak memberikan?",
        "choices": [
          {
            "text": "21 keduanya",
            "correct": true,
            "why": "Asli adalah 14 + 4 − 6 + 9 = 21, dan 4x + 13 adalah 8 + 13 = 21."
          },
          {
            "text": "17 keduanya",
            "correct": false,
            "why": "Tujuh belas adalah nilai 4x + 9 di x = 2, yang menjatuhkan konstanta 4."
          },
          {
            "text": "21 dan 17",
            "correct": false,
            "why": "Sebuah penyederhanaan yang benar memberikan nilai yang sama dari kedua bentuk. 17 berasal dari penyederhanaan yang salah."
          },
          {
            "text": "8 dan 21",
            "correct": false,
            "why": "Delapan hanya 4x, tidak 4x + 13. Ekspresi sederhana memberikan 21."
          }
        ],
        "why": "Mengganti x = 2 Ke dalam setiap bentuk memberikan nilai yang sama, 21.",
        "rule": "Substitusian menggantikan huruf dengan angka dan pemeriksaan yang diberikan oleh ekspresi asli dan sederhana pada ekspresi yang sama.",
        "formula": {
          "notation": "7x + 4 − 3x + 9 di x = 2\n= 14 + 4 − 6 + 9 = 21\n4x + 13 = 4(2) + 13 = 21\n3(2x − 5) + 4x = 10x − 15; di x = 2 baik berikan 5",
          "meaning": "Setiap salinan dari x digantikan oleh angka yang sama. Nilai yang cocok mengkonfirmasi bahwa kedua ekspresi tersebut setara.",
          "example": "Untuk 3(2x − 5) + 4x, penyederhanaannya adalah 10x − 15. Pada x = 2 memberi aslinya 3(−1) + 8 = 5 dan jawabannya memberi 20 − 15 = 5."
        },
        "quickGo": {
          "prompt": "Evaluasi 4x − 3 ketika x = −2.",
          "choices": [
            {
              "text": "−11",
              "correct": true,
              "why": "4 × (−2) − 3 = −8 − 3 = −11."
            },
            {
              "text": "−5",
              "correct": false,
              "why": "Ini menambahkan −2 dan −3 tanpa mengalikan dengan 4. Istilah pertama adalah 4 × (−2) = −8."
            },
            {
              "text": "5",
              "correct": false,
              "why": "Ini menggunakan x = 2 bukan x = −2: 4 × 2 − 3 = 5."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Periksa tanda: 4 × (−2) adalah −8, dan demi (rombongan) yang melarang dengan sebenar-benarnya (dari perbuatan-perbuatan maksiat), 3 membuatnya −11, tidak positif."
            }
          ],
          "why": "Mengganti x = 2 Ke dalam setiap bentuk memberikan nilai yang sama, 21."
        }
      }
    ],
    "summary": [
      "Bisa kau jelaskan arti koefisien dan variabel?",
      "Dapatkah Anda mengumpulkan suku sejenadalah dan mengatakan yang suku tidak dapat digabung?",
      "Dapatkah Anda memjabarkan kurung dengan faktor positif atau negatif?",
      "Dapatkah Anda mengganti nilai untuk memeriksa suatu ekspresi?"
    ]
  },
  "algebra-expand": {
    "hook": "Sebuah taman adalah x + 3 panjang meter dan x + 2 ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------",
    "why": "Memjabarkan kurung mengikuti dari model daerah: setiap bagian dari satu kurung perkalian setiap bagian dari yang lain. Memfaktorkan membalikkan proses tersebut dan menjadi pencarian untuk dua bilangan dengan hasil kali tetap dan jumlah.",
    "sections": [
      {
        "heading": "Sebuah braket adalah satu kuantitas, setiap bagian akan dikalikan.",
        "paragraphs": [
          "Ekspresi seperti 4(2x − 5) berarti empat salinan dari seluruh kurung. braket memegang dua suku, sehingga untuk memjabarkannya Anda kalikan setiap bagian dengan 4: 4 × 2x = 8x dan 4 × −5 = −20, memberikan 8x − 20. Menuladalah 8x − 5 memungkinkan 4 hanya mencapai semester pertama dan mengubah nilai.",
          "Hukum distributive adalah nama formal untuk aturan ini, dan model daerah adalah alasan untuk memegang. tanda minus milik suku: −5 dikalikan dengan tanda nya. Sebuah substitusi memeriksa ekspansi: di x = 3, 4(2x − 5) = 4 × 1 = 4, dan 8x − 20 = 24 − 20 = 4, sementara 8x − 5 memberi 19."
        ],
        "keyTerms": [
          "jabarkan",
          "suku"
        ],
        "question": "Perluas 4(2x − 5).",
        "choices": [
          {
            "text": "8x − 20",
            "correct": true,
            "why": "Kalikan kedua suku dengan 4: 4 × 2x = 8x dan 4 × (−5) = −20."
          },
          {
            "text": "8x − 5",
            "correct": false,
            "why": "Angka 4 hanya dikalikan 2x. Juga harus dikalikan −5, memberikan −20 dan jabarkanan 8x − 20."
          },
          {
            "text": "8x + 20",
            "correct": false,
            "why": "Tanda −5 tetap negatif ketika dikalikan dengan 4. Konstanta adalah −20."
          },
          {
            "text": "2x − 20",
            "correct": false,
            "why": "Angka 4 harus kalikan 2x serta −5. Empat salinan 2x berikan 8x."
          }
        ],
        "why": "Kalikan setiap suku di dalamnya oleh 4: 4 × 2x = 8x dan 4 × (−5) = −20.",
        "rule": "Sebuah pengganda di luar kurung mengalikan setiap suku di dalamnya.",
        "formula": {
          "notation": "4(2x − 5) = 4(2x) + 4(−5) = 8x − 20\ncek x = 3: 4(2×3 − 5) = 4 × 1 = 4\n8×3 − 20 = 4",
          "meaning": "Pengganda di luar mencapai setiap suku di dalam, termasuk tanda. substitusi Sebuah harus memberikan nilai yang sama untuk bentuk asli dan dijabarkan.",
          "example": "Pada x = 3 braket adalah 4(6 − 5) = 4, dan jabarkanan adalah 24 − 20 = 4. Ekspansi yang salah 8x − 5 memberi 19, Jadi substitusi mengekspos itu."
        },
        "quickGo": {
          "prompt": "Perluas 3(2x + 7).",
          "choices": [
            {
              "text": "6x + 21",
              "correct": true,
              "why": "Kalikan kedua suku dengan 3: 3 × 2x = 6x dan 3 × 7 = 21."
            },
            {
              "text": "6x + 7",
              "correct": false,
              "why": "Angka 3 hanya dikalikan 2x. Juga harus dikalikan 7, memberikan 21 dan jabarkanan 6x + 21."
            },
            {
              "text": "6x + 10",
              "correct": false,
              "why": "3 × 7 = 21, tidak 10. Ekspansinya adalah 6x + 21."
            },
            {
              "text": "2x + 21",
              "correct": false,
              "why": "Angka 3 harus kalikan 2x serta 7. Tiga salinan 2x berikan 6x."
            }
          ],
          "why": "Kalikan setiap suku di dalamnya oleh 4: 4 × 2x = 8x dan 4 × (−5) = −20."
        }
      },
      {
        "heading": "Dua kurung membuat empat hasil kali.",
        "paragraphs": [
          "(x + 3)(x + 2) adalah luas persegi panjang dengan masing-masing sisi dibagi menjadi dua bagian. empat persegi kecil memiliki daerah x², 2x, 3x dan 6: pertama datang dari x × x, dua berikutnya adalah silang, dan yang terakhir adalah 3 × 2. Mengumpulkan seperti memberi 2x + 3x = 5x, Jadi ekspansinya adalah x² + 5x + 6. Koefisien tengah 5 adalah jumlah 3 dan 2, sementara konstanta 6 adalah hasil kali mereka.",
          "Tanda milik suku setelah itu. − 3)(x + 2), keempat hasil kali ini x², +2x, −3x dan −6. Persyaratan silang ditambahkan ke −x, memberikan x² − x − 6; minus sebelum 3 tidak lenyap ketika suku bertemu x."
        ],
        "keyTerms": [
          "koefisien"
        ],
        "question": "Ekspansi (x + 3)(x + 2).",
        "choices": [
          {
            "text": "x² + 5x + 6",
            "correct": true,
            "why": "Keempat hasil kali adalah x², 2x, 3x dan 6. Mengumpulkan seperti memberi x² + 5x + 6."
          },
          {
            "text": "x² + 6",
            "correct": false,
            "why": "Ini hanya menyimpan x² dan 3 × 2 dan menjatuhkan suku silang 2x dan 3x. Bagian yang hilang adalah 5x."
          },
          {
            "text": "x² + 6x + 6",
            "correct": false,
            "why": "Istilah silang adalah 2x dan 3x, yang ditambahkan ke 5x, tidak 6x."
          },
          {
            "text": "x² + 5x + 5",
            "correct": false,
            "why": "Konstanta adalah hasil kali 3 × 2 = 6, tidak 5. Koefisien tengah adalah jumlah, 5."
          }
        ],
        "why": "Tuladalah keempat hasil kali tersebut x², 2x, 3x dan 6, kemudian kumpulkan 2x + 3x untuk mendapatkan x² + 5x + 6.",
        "rule": "Penjabaran dua kurung menghasilkan empat hasil kali: koefisien tengah adalah jumlah dari dua suku konstan, dan suku konstan adalah hasil kali mereka.",
        "formula": {
          "notation": "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6\n(x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6\ncek x = 10: (13)(12) = 156 = 100 + 50 + 6",
          "meaning": "Setiap suku dari kurung pertama berlipat ganda setiap suku kedua, memberikan empat hasil kali.",
          "example": "Pada x = 10 memberi kurung 13 × 12 = 156, dan x² + 5x + 6 memberi 100 + 50 + 6 = 156. Dua suku silang memasok yang hilang 50."
        },
        "quickGo": {
          "prompt": "Ekspansi (x + 6)(x − 2).",
          "choices": [
            {
              "text": "x² + 4x − 12",
              "correct": true,
              "why": "Keempat hasil kali adalah x², −2x, 6x dan −12. Istilah silang memberikan 4x, Jadi ekspansinya adalah x² + 4x − 12."
            },
            {
              "text": "x² + 8x − 12",
              "correct": false,
              "why": "Istilah silang adalah −2x dan +6x, yang ditambahkan ke +4x, tidak +8x."
            },
            {
              "text": "x² + 4x + 12",
              "correct": false,
              "why": "Konstanta adalah +6 × (−2) = −12, tidak +12."
            },
            {
              "text": "x² − 4x − 12",
              "correct": false,
              "why": "−2x + 6x = +4x, tidak −4x. Istilah tengahnya positif."
            }
          ],
          "why": "Tuladalah keempat hasil kali tersebut x², 2x, 3x dan 6, kemudian kumpulkan 2x + 3x untuk mendapatkan x² + 5x + 6."
        }
      },
      {
        "heading": "Faktorisasi membaca persegi panjang yang sama dari daerahnya",
        "paragraphs": [
          "Untuk faktorisasi x² + 5x + 6, tanya dua bilangan mana yang membuat konstanta dan koefisien tengah. Konstan 6 adalah hasil kali mereka dan koefisien tengah 5 adalah jumlah mereka. 2 dan 3 cocok keduanya, jadi x² + 5x + 6 = (x + 2)(x + 3). Urutan kurung tidak penting, tapi kedua kondisi harus tetap bertahan.",
          "Pasangan yang hanya memenuhi satu kondisi bukanlah faktorisasi: 1 dan 6 kalikan ke 6 tetapi tambahkan ke 7, jadi (x + 1)(x + 6) memjabarkan ke x² + 7x + 6. Tanda mempersempit pencarian. Konstanta positif berarti angka berbagi tanda; sebuah konstanta negatif berarti tanda berlawanan, dan koefisien tengah mengatakan yang lebih besar dalam ukuran. x² − x − 6, bilangan negatifnya lebih besar, jadi pasangannya −3 dan +2, memberikan (x − 3)(x + 2)."
        ],
        "keyTerms": [
          "hasil kali",
          "jumlah"
        ],
        "question": "Faktorisasi x² + 9x + 20.",
        "choices": [
          {
            "text": "(x + 4)(x + 5)",
            "correct": true,
            "why": "4 × 5 = 20 dan 4 + 5 = 9, jadi faktor-faktor adalah (x + 4)(x + 5)."
          },
          {
            "text": "(x + 2)(x + 10)",
            "correct": false,
            "why": "2 × 10 = 20, tapi 2 + 10 = 12, tidak 9. Koefisien tengah salah."
          },
          {
            "text": "(x + 1)(x + 20)",
            "correct": false,
            "why": "1 × 20 = 20, tapi 1 + 20 = 21, tidak 9. Ini memjabarkan ke x² + 21x + 20."
          },
          {
            "text": "(x + 4)(x − 5)",
            "correct": false,
            "why": "Produk 4 dan −5 adalah −20, tidak +20. Kedua tanda itu pasti positif."
          }
        ],
        "why": "Cari dua bilangan dengan hasil kali 20 dan jumlah 9: 4 dan 5. Jadi faktor-faktornya adalah (x + 4)(x + 5).",
        "rule": "Untuk faktorisasi x² + bx + c, temukan dua angka yang berlipat ganda menjadi c dan tambahkan ke b.",
        "formula": {
          "notation": "x² + 9x + 20\ncoba 4 dan 5: 4 × 5 = 20, 4 + 5 = 9\n= (x + 4)(x + 5)\ncek: x² + 5x + 4x + 20 = x² + 9x + 20\nx² − x − 6: −3 × 2 = −6, −3 + 2 = −1 → (x − 3)(x + 2)",
          "meaning": "Konstan memberikan hasil kali dan koefisien tengah memberikan jumlah dari dua bilangan kurung. Memjabarkan kandidat cek keduanya sekaligus.",
          "example": "Untuk x² + 7x + 12, pasangan 3 dan 4 mengalikan ke 12 dan menambah ke 7, memberikan (x + 3)(x + 4). Pasangan 2 dan 6 gagal tes jumlah karena 2 + 6 = 8."
        },
        "quickGo": {
          "prompt": "Faktorisasi x² − 2x − 15.",
          "choices": [
            {
              "text": "(x − 5)(x + 3)",
              "correct": true,
              "why": "−5 × 3 = −15 dan −5 + 3 = −2, Jadi keduanya hasil kali dan pencocokan jumlah."
            },
            {
              "text": "(x + 5)(x − 3)",
              "correct": false,
              "why": "5 × (−3) = −15, tapi 5 + (−3) = +2, tidak −2. Balikkan tandanya."
            },
            {
              "text": "(x − 3)(x − 5)",
              "correct": false,
              "why": "(−3) × (−5) = +15, tidak −15. Konstan membutuhkan tanda-tanda berlawanan."
            },
            {
              "text": "(x − 15)(x + 1)",
              "correct": false,
              "why": "−15 × 1 = −15, tapi −15 + 1 = −14, tidak −2. Angkanya pasti. 5 dan 3."
            }
          ],
          "why": "Cari dua bilangan dengan hasil kali 20 dan jumlah 9: 4 dan 5. Jadi faktor-faktornya adalah (x + 4)(x + 5)."
        }
      },
      {
        "heading": "Ketika potongan silang batal, suku tengah berjalan",
        "paragraphs": [
          "Untuk memfaktorkan selisih dua kuadrat seperti (x + 5)(x − 5), perhatikan suku silang +5x dan −5x batalkan, pergi x² − 25. Satu kuantitas kuadrat dikurangi dari kuantitas kuadrat lainnya. Pola ini bukan pengecualian untuk memjabarkan; itu yang terjadi setiap kali dua kurung berbeda hanya dalam satu tanda.",
          "Pola masih bekerja ketika suku kuadrat membawa koefisien: 9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4). Akar kuadrat dari suku pertama memberikan bagian x dari setiap kurung dan akar kuadrat dari yang kedua memberikan bilangan tersebut. (3x + 4)(3x + 4) Persegi kurung dan meninggalkan suku tengah, sehingga memjabarkan kembali adalah cek."
        ],
        "keyTerms": [
          "selisih dua kuadrat"
        ],
        "question": "Faktorisasi x² − 25.",
        "choices": [
          {
            "text": "(x + 5)(x − 5)",
            "correct": true,
            "why": "Persyaratan silang +5x dan −5x batalkan, pergi x² − 25."
          },
          {
            "text": "(x − 5)(x − 5)",
            "correct": false,
            "why": "Ini memjabarkan ke x² − 10x + 25, meninggalkan suku tengah dan konstan positif."
          },
          {
            "text": "(x + 5)(x + 5)",
            "correct": false,
            "why": "Ini memjabarkan ke x² + 10x + 25, tidak x² − 25."
          },
          {
            "text": "(x − 25)(x + 1)",
            "correct": false,
            "why": "Ini memjabarkan ke x² − 24x − 25. Akar kuadrat x² dan 25 adalah x dan 5."
          }
        ],
        "why": "Faktor harus memiliki tanda-tanda berlawanan sehingga suku silang membatalkan: (x + 5)(x − 5) = x² − 25.",
        "rule": "Perbedaan dua kotak a² − b² faktorse sebagai (a + b)(a − b) karena suku silang dibatalkan.",
        "formula": {
          "notation": "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25\n9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4)\ncek: (3x + 4)(3x − 4) = 9x² − 12x + 12x − 16",
          "meaning": "Kedua kurung tersebut identik kecuali satu tanda, jadi persamaannya sama dan berlawanan dan batal. hanya perbedaan kuadrat yang tersisa.",
          "example": "Untuk faktorisasi 16x² − 25, mengambil akar kuadrat 4x dan 5 dan gunakan tanda berlawanan: (4x + 5)(4x − 5). Penjabaran menegaskan pembatalan suku tengah."
        },
        "quickGo": {
          "prompt": "Faktorisasi 16x² − 25.",
          "choices": [
            {
              "text": "(4x + 5)(4x − 5)",
              "correct": true,
              "why": "16x² = (4x)² dan 25 = 5², Jadi selisih dua kuadrat adalah (4x + 5)(4x − 5)."
            },
            {
              "text": "(4x − 5)(4x − 5)",
              "correct": false,
              "why": "Ini memjabarkan ke 16x² − 40x + 25, meninggalkan suku tengah. tanda-tanda harus berlawanan."
            },
            {
              "text": "(4x + 5)(4x + 5)",
              "correct": false,
              "why": "Ini memjabarkan ke 16x² + 40x + 25, tidak 16x² − 25."
            },
            {
              "text": "(16x + 5)(x − 5)",
              "correct": false,
              "why": "Ini memjabarkan ke 16x² − 75x − 25. Akar kuadrat dari 16x² adalah 4x, tidak 16x."
            }
          ],
          "why": "Faktor harus memiliki tanda-tanda berlawanan sehingga suku silang membatalkan: (x + 5)(x − 5) = x² − 25."
        }
      }
    ],
    "summary": [
      "Bisakah kau memjabarkan satu kurung dengan mengalikan setiap suku?",
      "Bisakah kau memjabarkan dua kurung dan mengumpulkan suku silang?",
      "Dapatkah Anda faktorisasi x² + bx + c dengan memeriksa baik hasil kali dan jumlah?",
      "Dapatkah Anda menangani tanda dengan benar ketika memjabarkan dan memaktifkan?",
      "Dapatkah Anda mengenali dan faktorkan perbedaan dua kotak, kemudian periksa dengan memjabarkan?"
    ]
  }
};
