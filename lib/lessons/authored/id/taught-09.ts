import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_09: Record<string, TaughtLesson> = {
  "surds": {
    "hook": "A kuadrat memiliki luas 2 Sisi perseginya adalah √2 Mengapa begitu? √2 lebih baik dari 1.414 di tengah-tengah perhitungan?",
    "why": "Surds menyimpan nilai-nilai yang tepat ketika perhitungan membatalkan sebuah kuadrat. Anda dapat menyederhanakan, menambah, mengalikan dan memerasionalkankan mereka menggunakan aturan hasil kali dan selisih dua kuadrat, dan bulat hanya sekali di akhir.",
    "sections": [
      {
        "heading": "Akar yang tepat adalah angka, bukan desimal",
        "paragraphs": [
          "Akar kuadrat dari suatu angka adalah nilai yang memberikan angka tersebut ketika kuadrat: √9 = 3 karena 3² = 9. Akar kuadrat dari 2 adalah bilangan positif yang di kotak ke 2; tidak ada kotak pecahan ke persadalah 2, jadi √2 tidak rasional dan desimalnya tidak pernah berhenti atau mengulang. akar yang tersisa dalam bentuk akar-sign disebut bentuk akar, dan menyimpan nilai yang tepat, sementara 1.414 hanya sebuah pendekatan ke empat tempat.",
          "Sisi √2 meter memberikan luas persadalah 2 persegi meter, tapi membulatkan ke 1.414 memberi 1.999396 Dan kesalahan yang tumbuh ketika panjang dikalikan. Sebuah bentuk akar dapat disederhanakan tanpa dikira-kira: 72 = 36 × 2 dan √36 = 6, jadi √72 = 6√2. Nilainya tidak berubah, hanya cara ditulis."
        ],
        "keyTerms": [
          "akar"
        ],
        "question": "Pernyataan mana tentang √2 Apakah itu benar?",
        "choices": [
          {
            "text": "Ini tidak rasional, jadi tidak ada pecahan yang sama persis.",
            "correct": true,
            "why": "Tidak ada kotak pecahan untuk 2, jadi √2 irasional dan desimal tidak pernah berhenti atau mengulangi."
          },
          {
            "text": "Ini tepat sekali 1.414.",
            "correct": false,
            "why": "1.414 adalah pendekatan bulat. 1.414 memberi 1.999396, tidak persadalah 2."
          },
          {
            "text": "Hal ini rasional karena pengulangan desimal.",
            "correct": false,
            "why": "Definisi √2 Jangan pernah mengulang dan tidak pernah berhenti, jadi √2 irasional."
          },
          {
            "text": "Ini bukan bilangan.",
            "correct": false,
            "why": "√2 adalah bilangan positif yang persegi 2, tentang 1.414. Ini adalah angka nyata, hanya saja bukan pecahan."
          }
        ],
        "why": "Tidak ada kotak pecahan ke persadalah 2, jadi √2 irasional dan desimal tidak pernah berakhir atau mengulangi; 1.414 hanya sebuah pendekatan.",
        "rule": "Surd adalah akar yang tepat tersisa dalam bentuk akar, seperti √2; desimalnya hanya sebuah pendekatan karena tidak pernah berakhir atau mengulangi.",
        "formula": {
          "notation": "samping √2 m: daerah = (√2)² = 2 m²\nsamping 1.414 m: daerah = 1.414² = 1.999396 m²\n√72 = √(36 × 2) = 6√2",
          "meaning": "Sebuah nama bentuk akar tepat, ketika desimal mengitarinya. sederhanakan sebuah akar mengubah bentuk tapi bukan nilai.",
          "example": "Bulatan √2 ke 1.414 membuat luas persegi sedikit terlalu kecil. menjaga 6√2 bukan √72 menyimpan nilai yang tepat ketika menggunakan akar yang lebih kecil."
        },
        "quickGo": {
          "prompt": "Yang mana yang tidak diketahui?",
          "choices": [
            {
              "text": "√7",
              "correct": true,
              "why": "7 tidak memiliki faktor kuadrat dan tidak ada pecahan kuadrat ke 7, jadi √7 irasional dan tetap sebagai bentuk akar."
            },
            {
              "text": "√9",
              "correct": false,
              "why": "√9 = 3 Tepat, jadi itu adalah bilangan lengkap, bukan bentuk akar."
            },
            {
              "text": "√16",
              "correct": false,
              "why": "√16 = 4 Tepat, jadi itu adalah bilangan lengkap, bukan bentuk akar."
            },
            {
              "text": "√25",
              "correct": false,
              "why": "√25 = 5 Tepat, jadi itu adalah bilangan lengkap, bukan bentuk akar."
            }
          ],
          "why": "Tidak ada kotak pecahan ke persadalah 2, jadi √2 irasional dan desimal tidak pernah berakhir atau mengulangi; 1.414 hanya sebuah pendekatan."
        }
      },
      {
        "heading": "Aturan hasil kali mengambil faktor kuadrat",
        "paragraphs": [
          "Aturan hasil kali menyatakan √(a × b) = √a × √b untuk a dan b nol atau lebih. Aturan ini benar karena mengkuadratkan ruas kanan memberi √a × √b × √a × √b = a × b, dan kedua ruas tidak negatif. Kuadrat sempurna adalah bilangan bulat kali dirinya sendiri, dan faktor kuadrat terbesar memberi bentuk paling sederhana: √72 = √36 × √2 = 6√2. Memakai 9 × 8 memberi 3√8, benar tetapi belum selesai karena 8 masih memuat kuadrat 4.",
          "Aturan juga bekerja secara terbalik untuk perkalian: √3 × √12 = √36 = 6, dan √5 × √5 = 5. A Bilangan di depan disebut koefisien dan mengalikan sendiri: 2√3 × 4√5 = 8√15, dengan koefisien dikalikan bersama-sama dan angka di dalam akar dikalikan bersama-sama."
        ],
        "keyTerms": [
          "aturan hasil kali",
          "faktor"
        ],
        "question": "sederhanakan √72.",
        "choices": [
          {
            "text": "6√2",
            "correct": true,
            "why": "Faktor kuadrat terbesar dari 72 adalah 36: √72 = √36 × √2 = 6√2."
          },
          {
            "text": "3√8",
            "correct": false,
            "why": "Ini benar tapi tidak sepenuhnya disederhanakan, karena 8 masih berisi kuadrat 4. Ini menjadi 6√2."
          },
          {
            "text": "36√2",
            "correct": false,
            "why": "√36 adalah 6, tidak 36. Simulasi yang benar adalah 6√2."
          },
          {
            "text": "8√3",
            "correct": false,
            "why": "72 bukan 64 × 3, jadi 8√3 tidak sama dengan penggunaan. 36 × 2 untuk mendapatkan 6√2."
          }
        ],
        "why": "Tuladalah 72 sebagai 36 × 2, mengambil akar dari setiap faktor, dan mendapatkan 6√2.",
        "rule": "√(a × b) = √a × Jadi menyederhanakan akar dengan mengambil faktor kuadrat terbesar.",
        "formula": {
          "notation": "√(a × b) = √a × √b (a, b ≥ 0)\n√72 = √36 × √2 = 6√2\n√3 × √12 = √36 = 6\n2√3 × 4√5 = 8√15",
          "meaning": "Faktor kuadrat dapat meninggalkan akar sebagai akar bilangan bilangan bilangan keseluruhan. Koefisien berlipat ganda terpisah dari angka di dalam akar.",
          "example": "Faktor 36 adalah kuadrat sempurna dengan akar 6, pergi 2 Ceknya adalah 2 tidak memiliki faktor kuadrat lebih besar dari 1."
        },
        "quickGo": {
          "prompt": "sederhanakan √50.",
          "choices": [
            {
              "text": "5√2",
              "correct": true,
              "why": "Faktor kuadrat terbesar dari 50 adalah 25: √50 = √25 × √2 = 5√2."
            },
            {
              "text": "2√5",
              "correct": false,
              "why": "Ini menukar akar dan koefisien. √50 = √25 × √2 = 5√2, dan 2√5 hanya tentang 4.47."
            },
            {
              "text": "25√2",
              "correct": false,
              "why": "√25 adalah 5, tidak 25. Simulasi yang benar adalah 5√2."
            },
            {
              "text": "10√2",
              "correct": false,
              "why": "10√2 memiliki kuadrat 200, tidak 50. Gunakan √25 × √2 = 5√2."
            }
          ],
          "why": "Tuladalah 72 sebagai 36 × 2, mengambil akar dari setiap faktor, dan mendapatkan 6√2."
        }
      },
      {
        "heading": "Hanya seperti bentuk akar dapat ditambahkan",
        "paragraphs": [
          "Addition bekerja seperti mengumpulkan suku sejenis: 3√2 + 4√2 = 7√2 karena ada tujuh salinan √2. Tapi √2 + √3 bukan √5: dalam desimal √2 + √3 ≈ 3.146, sementara √5 ≈ 2.236. Surds dengan jumlah yang sama di bawah akar setelah menyederhanakan disebut seperti bentuk akar.",
          "sederhanakan setiap akar pertama karena bentuk akar terbagi dapat menyembunyikan: √18 = 3√2 dan √8 = 2√2, jadi √18 + √8 = 5√2. Jika bagian di bawah akar cocok, mengumpulkan koefisien; jika tidak, tinggalkan jumlah yang tepat seperti itu."
        ],
        "keyTerms": [
          "koefisien",
          "sederhanakan"
        ],
        "question": "sederhanakan √18 + √8.",
        "choices": [
          {
            "text": "5√2",
            "correct": true,
            "why": "√18 = 3√2 dan √8 = 2√2, Jadi jumlahnya adalah 5√2."
          },
          {
            "text": "√26",
            "correct": false,
            "why": "Anda tidak dapat menambahkan angka di bawah akar. sederhanakan terlebih dahulu: 3√2 + 2√2 = 5√2."
          },
          {
            "text": "5√10",
            "correct": false,
            "why": "Ini melipat-gandakan angka-angka di bawah akar bukannya meninggalkan √2. Jumlah 5√2."
          },
          {
            "text": "6√2",
            "correct": false,
            "why": "sederhanakan setiap akar pertama: √18 = 3√2 dan √8 = 2√2. Lalu 3 + 2 = 5, memberikan 5√2."
          }
        ],
        "why": "sederhanakan ke 3√2 + 2√2, kemudian mengumpulkan koefisien untuk mendapatkan 5√2.",
        "rule": "Tambah atau kurangi masam hanya ketika mereka seperti bentuk akar: menyederhanakan setiap akar pertama, kemudian mengumpulkan koefisien dari akar yang cocok.",
        "formula": {
          "notation": "3√2 + 4√2 = 7√2\n√2 + √3 tetap sebagai √2 + √3\n√18 + √8 = √(9×2) + √(4×2) = 3√2 + 2√2 = 5√2\ncek: √18 ≈ 4.243, √8 ≈ 2.828, jumlah ≈ 7.071 = 5√2",
          "meaning": "Surds berperilaku suku sejenadalah aljabar: yang cocok akar suku sejenadalah yang menambahkan koefisien. tidak seperti akar tidak dapat dikombinasikan menjadi satu akar.",
          "example": "Sejak √18 ≈ 4.243 dan √8 ≈ 2.828, jumlah adalah tentang 7.071, yang cocok 5√2. Pemeriksaan desimal mengkonfirmasi bentuk yang disederhanakan."
        },
        "quickGo": {
          "prompt": "sederhanakan √75 + √12.",
          "choices": [
            {
              "text": "7√3",
              "correct": true,
              "why": "√75 = 5√3 dan √12 = 2√3, Jadi jumlahnya adalah 7√3."
            },
            {
              "text": "√87",
              "correct": false,
              "why": "Anda tidak dapat menambahkan angka di bawah akar. sederhanakan ke 5√3 + 2√3 = 7√3."
            },
            {
              "text": "7√15",
              "correct": false,
              "why": "Ini menggabungkan angka-angka di dalam akar yang salah. Keduanya menyederhanakan ke multiples √3, memberikan 7√3."
            },
            {
              "text": "5√3",
              "correct": false,
              "why": "Ini hanya menyimpan √75. √12 sederhanakan 2√3, jadi 5√3 + 2√3 = 7√3."
            }
          ],
          "why": "sederhanakan ke 3√2 + 2√2, kemudian mengumpulkan koefisien untuk mendapatkan 5√2."
        }
      },
      {
        "heading": "Rasionalisasi menyimpan nilai",
        "paragraphs": [
          "Akar pada bagian bawah pecahan diperbolehkan, tetapi pecahan tersebut canggung untuk dibandingkan atau ditambahkan. Untuk memerasionalkan sebuah penyebut adalah untuk menuladalah ulang dengan keseluruhan angka di bagian bawah dengan mengalikan atas dan bawah dengan hal yang sama, yang mengalikan dengan 1. Untuk 6/√3, kalikan keduanya dengan √3 untuk mendapatkan 6√3/3 = 2√3.",
          "Sebuah dasar dua-term seperti 3 + √2 membutuhkan konjugasi, dua persamaan yang sama dengan tanda tengah berpertukaran: 3 − √2. Produk mereka adalah 9 − 2 = 7 karena suku silang dibatalkan dengan perbedaan dua kotak, (a + b)(a − b) = a² − b². Memberikan di atas dan bawah kalikan 1/(3 + √2) = (3 − √2)/7; periksa nilai desimal tidak berubah."
        ],
        "keyTerms": [
          "merasionalkan",
          "penyebut"
        ],
        "question": "Rasionalkan penyebut 1/(3 + √2).",
        "choices": [
          {
            "text": "(3 − √2)/7",
            "correct": true,
            "why": "Perkalian atas dan bawah oleh 3 − √2. Bagian bawah menjadi 9 − 2 = 7, pergi (3 − √2)/7."
          },
          {
            "text": "(3 + √2)/7",
            "correct": false,
            "why": "Numerator harus menggunakan konjugasi 3 − √2, tidak 3 + √2. Jawabannya adalah (3 − √2)/7."
          },
          {
            "text": "(3 − √2)/9",
            "correct": false,
            "why": "Dasarnya adalah (3 + √2)(3 − √2) = 9 − 2 = 7, tidak 9. Jawabannya adalah (3 − √2)/7."
          },
          {
            "text": "1/(3 − √2)",
            "correct": false,
            "why": "Ini mengubah nilai tanpa mengalikan atas dan bawah oleh konjugasi yang sama. (3 − √2)/7."
          }
        ],
        "why": "Perkalian atas dan bawah oleh 3 − √2 sehingga bagian bawah menjadi 9 − 2 = 7.",
        "rule": "Untuk memerasionalkan sebuah penyebut dengan dua persamaan, kalikan pembilang dan penyebut oleh konjugasi, yang menukar tanda antara suku.",
        "formula": {
          "notation": "6/√3 × √3/√3 = 6√3/3 = 2√3\n1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7\n(5 − √3)(5 + √3) = 25 − 3 = 22",
          "meaning": "Perkalian dengan pecahan sama dengan 1 mengubah bentuk tanpa mengubah nilai. Konjugasi membersihkan akar dari dua penyebut suku.",
          "example": "Denominator (3 + √2)(3 − √2) adalah selisih dua kuadrat, jadi suku bentuk akar dibatalkan dan hanya 9 − 2 = 7 sisa. Nilai desimal sebelum dan sesudah adalah tentang 0.2265."
        },
        "quickGo": {
          "prompt": "Rasionalise 8/√2.",
          "choices": [
            {
              "text": "4√2",
              "correct": true,
              "why": "Perkalian atas dan bawah oleh √2: 8√2/2 = 4√2."
            },
            {
              "text": "8√2",
              "correct": false,
              "why": "Denominator menjadi 2, jadi 8√2 harus dibagi 2 memberi 4√2."
            },
            {
              "text": "4",
              "correct": false,
              "why": "Pembilang masih berisi √2. Jawaban yang benar adalah 4√2, tidak 4."
            },
            {
              "text": "2√2",
              "correct": false,
              "why": "8 ÷ 2 = 4, Jadi jawabannya adalah 4√2, tidak 2√2."
            }
          ],
          "why": "Perkalian atas dan bawah oleh 3 − √2 sehingga bagian bawah menjadi 9 − 2 = 7."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menjelaskan apa yang bentuk akar adalah dan mengapa akar yang tepat dapat mengalahkan pendekatan desimal?",
      "Dapatkah Anda menyederhanakan akar kuadrat dengan mengambil faktor kuadrat terbesar?",
      "Dapatkah Anda menambahkan atau mengalikan bentuk akar dengan benar dan mengumpulkan seperti bentuk akar?",
      "Bisakah kau merasionalkan satu tingkat penyebut dengan mengalikan dengan bentuk akar?",
      "Bisakah kau merasionalkan persamaan dua-term menggunakan konjugasinya dan memeriksa nilainya?"
    ]
  },
  "completing-square": {
    "hook": "Sebuah teras persegi adalah x meter dengan x meter. 3 lebar meter, berjalan sepanjang dua sisi bentuk baru hampir persegi, tapi sudut persegi hilang. daerah sejauh ini adalah x² + 6x. Sudut persegi mana yang akan menyelesaikan bentuk menjadi satu persegi lengkap?",
    "why": "Melengkapi kuadrat sering diberikan sebagai daftar langkah tanpa alasan. Gambar teras menunjukkan mengapa: setengah x koefisien adalah lebar strip dan kuadratnya adalah sudut yang hilang. Menambahkan dan mengurangi sudut itu tetap tidak berubah. Setelah kuadrat sempurna jelas, poin putar dan solusi mengikuti langsung.",
    "sections": [
      {
        "heading": "Satu persegi dan dua garadalah sama meninggalkan takik",
        "paragraphs": [
          "x² + 6x tidak sempurna persegi, karena tidak satu kurung dikalikan dengan sendirinya. x² adalah kuadrat dari sisi x. 6x (Dan bagi masing-masing) maksudnya masing-masing dari kedua golongan itu (ada garis-garis) atau garis-garadalah atau garis-garadalah yang setiap manusia (yang berdampingan) pada garis-garadalah tersebut. 3x, di samping dua sisi. 6 ke 3 + 3 memberikan lebar strip sebagai setengah dari koefisien x. Bentuknya adalah kuadrat ditambah dua strip, dengan sudut persegi yang hilang.",
          "Sudut yang hilang adalah 3 meter 3 meter, dengan daerah 9. Menambahkan memberikan x² + 6x + 9, yang (x + 3)². Mengembang kurung memberi x² + 3x + 3x + 9, menemukan sudut yang hilang adalah apa yang melengkapkan kuadrat sempurna artinya koefisien 6 dibelah karena dua strip yang sama membuatnya, dan squaring 3 memberikan sudut yang hilang."
        ],
        "keyTerms": [
          "melengkapkan kuadrat sempurna",
          "koefisien"
        ],
        "question": "Bilangan berapa yang melengkapi kuadrat x² + 6x?",
        "choices": [
          {
            "text": "9",
            "correct": true,
            "why": "Setengah 6 adalah 3, dan 3² = 9. Menambah 9 berikan (x + 3)²."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Enam adalah koefisien x. sudut yang hilang adalah kuadrat dari setengah koefisien itu, 3² = 9."
          },
          {
            "text": "3",
            "correct": false,
            "why": "Tiga adalah lebar strip, setengah 6. Sudut yang hilang memiliki luas 3 × 3 = 9."
          },
          {
            "text": "36",
            "correct": false,
            "why": "Ini kotak seluruh koefisien 6. Halve pertama, kemudian persegi: 3² = 9."
          }
        ],
        "why": "Sudut yang hilang memiliki sisi setengah x koefisien, jadi daerahnya adalah 3² = 9.",
        "rule": "Untuk melengkapi kuadrat untuk x² + bx, tambahkan kuadrat dari setengah b.",
        "formula": {
          "notation": "x² + 6x\nsetengah 6 = 3\n(x + 3)² = x² + 6x + 9\nhilang pojok = 3² = 9\nx² + 10x + 25 = (x + 5)²",
          "meaning": "Kedua garadalah sama masing-masing memiliki lebar setengah koefisien x. Sudut adalah persegi setengah lebar.",
          "example": "x² + 10x kebutuhan setengah 10, yang 5, lalu 5² = 25, memberikan (x + 5)². x² − 8x kebutuhan (−4)² = 16, memberikan (x − 4)²."
        },
        "quickGo": {
          "prompt": "Bilangan berapa yang melengkapi kuadrat x² + 14x?",
          "choices": [
            {
              "text": "49",
              "correct": true,
              "why": "Setengah 14 adalah 7, dan 7² = 49, memberikan (x + 7)²."
            },
            {
              "text": "14",
              "correct": false,
              "why": "14 adalah koefisien x. Anda perlu setengah persegi."
            },
            {
              "text": "7",
              "correct": false,
              "why": "7 adalah lebar strip. sudut yang hilang memiliki luas 7² = 49."
            },
            {
              "text": "196",
              "correct": false,
              "why": "Ini kotak seluruh koefisien 14. Halve pertama, kemudian persegi: 7² = 49."
            }
          ],
          "why": "Sudut yang hilang memiliki sisi setengah x koefisien, jadi daerahnya adalah 3² = 9."
        }
      },
      {
        "heading": "Tambahkan sudutnya, lalu tarik kembali.",
        "paragraphs": [
          "Ketika sebuah konstanta telah ada, tambahkan kuadrat melengkapi dan kurangi dalam ekspresi yang sama sehingga nilai tidak berubah. x² + 6x + 5, tuladalah ulang sebagai (x² + 6x + 9) − 9 + 5. Konstanta adalah bilangan dengan tidak ada x, di sini 5. Ditambah 9 dan apabila satuan-satuan yang berdosa itu dijauhkan, 9 batalkan, meninggalkan nilai tidak berubah untuk setiap x.",
          "Kuadrat selesai adalah (x + 3)² − 4, karena −9 + 5 = −4. Tanda dari setengah mengikuti tanda dari suku x: x² − 6x gunakan (x − 3)² dan kurangi 9. Anda dapat memeriksa dengan memjabarkan kembali: (x + 3)² − 4 = x² + 6x + 9 − 4 = x² + 6x + 5. Selalu jabarkan untuk memeriksa tanda-tanda."
        ],
        "keyTerms": [
          "konstanta",
          "jabarkan"
        ],
        "question": "Tuladalah x² + 6x + 5 dalam bentuk lengkap-kuadrat.",
        "choices": [
          {
            "text": "(x + 3)² − 4",
            "correct": true,
            "why": "Tambah dan kurangi 9: (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4."
          },
          {
            "text": "(x + 3)² − 9",
            "correct": false,
            "why": "Ini mengurangi 9 tetapi mengabaikan aslinya +5. Kombinasi −9 + 5 = −4 Aku juga."
          },
          {
            "text": "(x + 3)² + 5",
            "correct": false,
            "why": "Ini terus +5 tanpa mengurangi yang ditambahkan 9. Nilainya akan terlalu besar."
          },
          {
            "text": "(x + 6)² − 31",
            "correct": false,
            "why": "braket menggunakan seluruh koefisien 6 bukan setengahnya. setengah dari itu. 6 adalah 3."
          }
        ],
        "why": "Tambah 9 di dalam persegi dan kurangi 9 luar, kemudian menggabungkan −9 + 5 = −4.",
        "rule": "Lengkapi kuadrat dengan menambahkan dan mengurangi pojok, kemudian gabungkan konstanta yang tersisa.",
        "formula": {
          "notation": "x² + 6x + 5\n= (x² + 6x + 9) − 9 + 5\n= (x + 3)² − 4\nx² − 8x + 11 = (x − 4)² − 16 + 11 = (x − 4)² − 5",
          "meaning": "Menambah dan mengurangi kuadrat yang sama membuat ekspresi sama dengan aslinya. Tanda di dalam kurung sesuai dengan tanda dari suku x.",
          "example": "Untuk x² − 8x + 11, setengah −8 adalah −4, yang persegi 16. Bentuknya adalah (x − 4)² − 16 + 11 = (x − 4)² − 5."
        },
        "quickGo": {
          "prompt": "Tuladalah x² + 10x + 7 dalam bentuk lengkap-kuadrat.",
          "choices": [
            {
              "text": "(x + 5)² − 18",
              "correct": true,
              "why": "Setengah 10 adalah 5 dan 5² = 25. Lalu 7 − 25 = −18, memberikan (x + 5)² − 18."
            },
            {
              "text": "(x + 5)² − 25",
              "correct": false,
              "why": "Pengkurangan 25 tapi menjatuhkan aslinya +7. Kombinasi 7 − 25 = −18."
            },
            {
              "text": "(x + 5)² + 7",
              "correct": false,
              "why": "Ini terus +7 dan lupa untuk mengurangi 25 yang melengkapkan kuadrat sempurna."
            },
            {
              "text": "(x + 5)² − 7",
              "correct": false,
              "why": "Konstanta luar adalah 7 − 25 = −18, tidak −7."
            }
          ],
          "why": "Tambah 9 di dalam persegi dan kurangi 9 luar, kemudian menggabungkan −9 + 5 = −4."
        }
      },
      {
        "heading": "Persegi selesai menunjukkan titik balik",
        "paragraphs": [
          "A kuadrat tidak pernah negatif. = (x + 3)² − 4, nilai terkecil dari (x + 3)² adalah nol, dicapai di x = −3. Jadi ekspresi seluruh memiliki minimum −4 pada x itu, memberikan titik balik atau titik balik (−3, −4). Garadalah vertikal melalui verteks adalah sumbu simetri, di sini x = −3, dan cermin kurva di setiap sisi.",
          "Jika kuadrat dikurangi, titik balik adalah maksimum. Untuk y = 5 − (x − 2)², kuadrat adalah setidaknya nol dan dibawa pergi, sehingga nilai terbesar adalah 5 ketika x = 2. Tanda di depan kurung menentukan minimum atau maksimum, dan tanda di dalam braket memberikan koordinat x dari verteks, dengan tanda terbalik."
        ],
        "keyTerms": [
          "titik balik",
          "minimum",
          "maksimum"
        ],
        "question": "Berapa nilai minimal dari y = (x + 3)² − 4?",
        "choices": [
          {
            "text": "−4",
            "correct": true,
            "why": "Kuadrat terkecil di x = −3, di mana nol, sehingga y mencapai minimum −4."
          },
          {
            "text": "3",
            "correct": false,
            "why": "Tiga terkait dengan koordinat x, bukan nilai minimum. Koordinat x adalah −3 dan y adalah −4."
          },
          {
            "text": "−3",
            "correct": false,
            "why": "−3 adalah koordinat x dimana minimum terjadi, bukan nilai minimum itu sendiri."
          },
          {
            "text": "4",
            "correct": false,
            "why": "Konstanta adalah −4, Jadi minimal −4, tidak 4."
          }
        ],
        "why": "braket adalah nol di x = −3, Jadi nilai terkecil dari y adalah −4.",
        "rule": "A complete kuadrat (x + p)² + q memiliki titik balik (−p, q), yang merupakan minimum ketika kuadrat ditambahkan dan maksimum ketika dikurangi.",
        "formula": {
          "notation": "y = (x + 3)² − 4\n(x + 3)² ≥ 0\nminimum −4 di x = −3 → titik balik (−3, −4)\nsumbu simetri: x = −3\ny = 5 − (x − 2)² memiliki maksimum 5 di x = 2",
          "meaning": "Tanda kurung dapat bernilai nol tetapi tidak pernah negatif. Konstanta setelah kurung mengeset nilai minimum atau maksimum.",
          "example": "Untuk y = (x − 4)² − 5, kurung adalah nol di x = 4, Jadi minimal −5 di titik balik (4, −5)."
        },
        "quickGo": {
          "prompt": "Berapa nilai maksimum dari y = 7 − (x − 1)²?",
          "choices": [
            {
              "text": "7",
              "correct": true,
              "why": "Persegi nol di x = 1, dan mengurangi nol daun nilai kemungkinan terbesar, 7."
            },
            {
              "text": "1",
              "correct": false,
              "why": "Satu adalah koordinat x di mana maksimum terjadi, bukan nilai maksimum."
            },
            {
              "text": "−1",
              "correct": false,
              "why": "Subtraktat kuadrat tidak pernah dapat membuat y melebihi 7. Maksimum 7."
            },
            {
              "text": "6",
              "correct": false,
              "why": "Enam adalah nilai di x = 0, bukan maksimum. kuadrat adalah nol di x = 1, memberikan 7."
            }
          ],
          "why": "braket adalah nol di x = −3, Jadi nilai terkecil dari y adalah −4."
        }
      },
      {
        "heading": "Gerakan yang sama memecahkan persamaan",
        "paragraphs": [
          "melengkapkan kuadrat sempurna juga memecahkan persamaan yang tidak faktor-faktor. x² + 4x + 1 = 0, tuladalah sisi kiri sebagai (x + 2)² − 3 = 0, jadi (x + 2)² = 3. Setiap bilangan positif memiliki dua akar kuadrat, satu positif dan satu negatif, jadi x + 2 = √3 atau x + 2 = −√3. Yang memberikan x = −2 + √3 atau x = −2 − √3. Hanya mengambil akar positif kehilangan satu solusi.",
          "Rumus kuadrat adalah proses yang sama dilakukan sekali dengan huruf a, b dan c. Termasuk ± karena persamaan kuadrat memiliki dua akar. bagian dibawah akar kuadrat adalah diskriminan, memutuskan apakah ada dua, satu diulang atau tidak ada akar asli. akar yang dituladalah dengan bentuk akar adalah jawaban yang tepat dan dapat ditinggalkan dalam bentuk itu."
        ],
        "keyTerms": [
          "akar"
        ],
        "question": "Pecahkan x² + 4x + 1 = 0 dengan melengkapkan kuadrat sempurna.",
        "choices": [
          {
            "text": "x = −2 ± √3",
            "correct": true,
            "why": "Menyelesaikan nilai yang diberikan (x + 2)² = 3, jadi x + 2 = ±√3 dan x = −2 ± √3."
          },
          {
            "text": "x = −2 ± 3",
            "correct": false,
            "why": "Kuadrat sama dengan 3, jadi mengambil akar kuadrat dari 3, tidak 3 dirinya sendiri."
          },
          {
            "text": "x = 2 ± √3",
            "correct": false,
            "why": "Koordinat x memiliki tanda berlawanan ke kurung: x + 2 = ±√3 memberikan x = −2 ± √3."
          },
          {
            "text": "x = −4 ± √3",
            "correct": false,
            "why": "Setengah 4 adalah 2, sehingga braket adalah (x + 2)², bukan (x + 4)²."
          }
        ],
        "why": "Lengkapi kuadrat, mengisolasi kuadrat, kemudian mengambil baik positif dan negatif akar kuadrat.",
        "rule": "Untuk menyelesaikannya dengan menyempitkan alun - alun, memisahkan sebuah persegi, mengambil akar - akar yang sama - sama persegi, dan menyederhanakan setiap akar.",
        "formula": {
          "notation": "x² + 4x + 1 = 0\n(x + 2)² − 3 = 0\n(x + 2)² = 3\nx + 2 = ±√3\nx = −2 ± √3",
          "meaning": "Mengisolasi konstanta adalah kuadrat yang sempurna. ± tanda tangan catatan.",
          "example": "Untuk x² + 6x + 2 = 0, menyelesaikan pemberian kuadrat (x + 3)² = 7, jadi x = −3 + √7 atau x = −3 − √7."
        },
        "quickGo": {
          "prompt": "Pecahkan x² + 2x − 4 = 0 dengan melengkapkan kuadrat sempurna.",
          "choices": [
            {
              "text": "x = −1 ± √5",
              "correct": true,
              "why": "Setengah 2 adalah 1, jadi (x + 1)² − 1 − 4 = 0 berikan (x + 1)² = 5 dan x = −1 ± √5."
            },
            {
              "text": "x = 1 ± √5",
              "correct": false,
              "why": "Tanda kurung x + 1 = 0 memberikan x = −1, jadi tanda di depan 1 negatif."
            },
            {
              "text": "x = −1 ± 5",
              "correct": false,
              "why": "Kuadrat sama dengan 5, jadi mengambil akar kuadrat dari 5, tidak 5 dirinya sendiri."
            },
            {
              "text": "x = −2 ± √5",
              "correct": false,
              "why": "Setengah 2 adalah 1, sehingga braket adalah (x + 1)², bukan (x + 2)²."
            }
          ],
          "why": "Lengkapi kuadrat, mengisolasi kuadrat, kemudian mengambil baik positif dan negatif akar kuadrat."
        }
      }
    ],
    "summary": [
      "Bisakah kau jelaskan mengapa melengkapkan kuadrat sempurna menggunakan setengah x koefisien?",
      "Dapatkah Anda menuladalah sebuah kuadrat dalam bentuk persegi selesai dengan menambahkan dan mengurangi sudut?",
      "Dapatkah Anda membaca titik balik dan sumbu simetri dari kuadrat sempurna?",
      "Dapatkah Anda menyelesaikan persamaan dengan melengkapkan kuadrat sempurna dan mengambil kedua akar?"
    ]
  }
};
