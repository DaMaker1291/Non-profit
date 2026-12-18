import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_02: Record<string, TaughtLesson> = {
  "negatives": {
    "hook": "Dikurangi dua tidak berarti Anda mengambil dua mobil.",
    "why": "Suhu di bawah nol, utang, kedalaman dan titik di bawah sumbu semua menggunakan angka negatif. Tanda menunjukkan sisi nol nilai yang terletak. Angka menunjukkan seberapa jauh dari nol. Memesan, menambahkan, mengurangi, dan mengalikan negatif semua mengikuti dari gambar bilangan-baris, dan pecahan mengikuti aturan yang sama.",
    "sections": [
      {
        "heading": "Di bawah nol masih posisi",
        "paragraphs": [
          "Angka negatif adalah posisi pada garadalah bilangan, kiri dari nol. Tanda mengatakan sisi nol angkanya terletak, dan angkanya mengatakan seberapa jauh dari nol. minus tujuh dan tujuh positif keduanya adalah tujuh langkah dari nol, di sisi yang berlawanan. minus dua langkah yang tersisa dari nol.",
          "Memesan kejutan negatif yang mengejutkan satuan yang membandingkan digit. tujuh lebih besar dari dua, tapi minus tujuh berada lebih jauh dari minus dua, jadi minus tujuh lebih kecil. baca garadalah angka dari kiri ke kanan untuk pergi dari terkecil ke terbesar. suhu minus tujuh lebih dingin dari minus dua, yang menegaskan perbandingan."
        ],
        "keyTerms": [
          "garadalah bilangan",
          "posisi"
        ],
        "question": "Bilangan yang lebih kecil, −7 atau −2?",
        "choices": [
          {
            "text": "−7",
            "correct": true,
            "why": "−7 berada lebih jauh kiri pada garadalah bilangan, sehingga adalah bilangan yang lebih kecil."
          },
          {
            "text": "−2",
            "correct": false,
            "why": "−2 lebih dekat ke nol dan ke kanan dari −7, Jadi, ini adalah yang terbesar dari keduanya."
          },
          {
            "text": "Mereka sama.",
            "correct": false,
            "why": "Keduanya negatif tapi mereka berada di posisi yang berbeda. −7 lima langkah lagi ke kiri."
          },
          {
            "text": "Ini tidak bisa diputuskan",
            "correct": false,
            "why": "Taruh keduanya di garadalah bilangan: kiri lebih kecil, jadi −7 lebih kecil."
          }
        ],
        "why": "Pada garadalah bilangan, nilai-nilai selanjutnya kiri lebih kecil, dan −7 terletak kiri −2.",
        "rule": "Angka negatif adalah posisi kiri dari nol, dan nilai selanjutnya yang tersisa pada garadalah bilangan lebih kecil.",
        "formula": {
          "notation": "−7 < −2 < 0 < 2\n−7 adalah 7 langkah kiri dari 0\n−2 adalah 2 langkah kiri dari 0\nlantai: −3 < −2 < −1 < 0",
          "meaning": "Tanda ini memberikan sisi nol dan angka memberikan jarak dari nol. Membaca kiri ke kanan, nilai dari terkecil ke terbesar.",
          "example": "Lantai yang diberi label −3 di bawah lantai berlabel −1. Suhu −5°C lebih dingin dari −2°C karena −5 Selanjutnya kiri."
        },
        "quickGo": {
          "prompt": "Taruh −4, 3, −9 dan 0 dari terkecil ke terbesar.",
          "choices": [
            {
              "text": "−9, −4, 0, 3",
              "correct": true,
              "why": "Baca kiri ke kanan pada baradalah bilangan: −9 adalah terjauh kiri, maka −4, lalu 0, lalu 3."
            },
            {
              "text": "−4, −9, 0, 3",
              "correct": false,
              "why": "−9 lebih kiri dari −4, jadi −9 harus didahulukan."
            },
            {
              "text": "0, 3, −4, −9",
              "correct": false,
              "why": "Ini dimulai dengan nilai bukan negatif. Nilai negatifnya tersisa dari nol dan lebih kecil."
            },
            {
              "text": "3, 0, −4, −9",
              "correct": false,
              "why": "Ini adalah yang terbesar hingga terkecil, kebalikan dari apa yang diminta."
            }
          ],
          "why": "Pada garadalah bilangan, nilai-nilai selanjutnya kiri lebih kecil, dan −7 terletak kiri −2."
        }
      },
      {
        "heading": "Menambahkan langkah kanan, mengurangi langkah kiri",
        "paragraphs": [
          "Menambahkan bilangan positif bergerak tepat di garadalah bilangan, dan menambahkan angka negatif bergerak ke kiri. mengurangi sebuah bilangan positif bergerak ke kiri. mengurangi sebuah bilangan negatif membatalkan langkah ke kiri, sehingga bergerak ke kanan. Nama operasi bergerak dan nama tanda arah.",
          "Itulah sebabnya 5 − (−3) = 8. Mulai dari 5 dan hapus satu gerakan dari tiga ke kiri, yang mengirimkan tiga langkah ke kanan. Tuladalah pengurangan dari sebuah negatif sebagai menambahkan ukuran positifnya: 5 + 3 = 8. Periksa dengan mengurangi kembali dengan 8 + (−3) = 5."
        ],
        "keyTerms": [
          "garadalah bilangan",
          "arah"
        ],
        "question": "Apa 5 − (−3)?",
        "choices": [
          {
            "text": "8",
            "correct": true,
            "why": "Subtraksi −3 pindah tiga langkah kanan dari 5, Jadi jawabannya adalah 8."
          },
          {
            "text": "2",
            "correct": false,
            "why": "Ini mengurangi ukuran 3 Alih-alih membalikkan arah. mengurangi gerakan negatif kanan."
          },
          {
            "text": "−8",
            "correct": false,
            "why": "Ini bergerak kiri dari 5 Dan memberikan tanda yang salah."
          },
          {
            "text": "−2",
            "correct": false,
            "why": "Ini kedua mengurangi ukuran dan membalikkan dengan cara yang salah. Mulai dari 5 dan bergerak ke kanan 3."
          }
        ],
        "why": "Subtracting sebuah negatif menambahkan ukuran positif, jadi 5 − (−3) = 5 + 3 = 8.",
        "rule": "Pada garadalah bilangan menambahkan gerakan kanan, mengurangi gerakan kiri, dan mengurangi gerakan negatif ke kanan.",
        "formula": {
          "notation": "5 − (−3) = 5 + 3 = 8\ncek: 8 + (−3) = 5\n3 − (−6) = 3 + 6 = 9\n−4 + 7 = 3",
          "meaning": "Menghapus pindah ke kiri membalikkannya ke pindah ke kanan. Menuladalah ulang tanda ganda sebagai tambahan membuat arah jelas.",
          "example": "Dimulai dari 5 dan membatalkan sebuah gerakan kiri 3 tanah di 8. Menambahkan kembali negatif memberi 8 + (−3) = 5, kembali ke awal."
        },
        "quickGo": {
          "prompt": "Bekerja 3 − 8.",
          "choices": [
            {
              "text": "−5",
              "correct": true,
              "why": "Mulai dari 3 dan pindah ke kiri 8 Gerakan melewati nol dan mendarat di −5."
            },
            {
              "text": "5",
              "correct": false,
              "why": "Ini mengurangi angka yang lebih kecil dari yang lebih besar. Mulai dari 3 dan pindah kiri, jadi jawabannya negatif."
            },
            {
              "text": "−11",
              "correct": false,
              "why": "Ini menambah ukuran dan menyimpan tanda negatif. Subtraksi bergerak ke kiri dari 3, lima tempat untuk −5."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Ini menambahkan 3 dan 8. Subtraksi pindah ke kiri dari 3, memberikan −5."
            }
          ],
          "why": "Subtracting sebuah negatif menambahkan ukuran positif, jadi 5 − (−3) = 5 + 3 = 8."
        }
      },
      {
        "heading": "Dua negatif memberikan positif",
        "paragraphs": [
          "Setiap faktor negatif membalik tanda hasil kali. Satu balik membuat hasil kali negatif, dan dua kali flip batal untuk membuatnya positif. (−2) × (−3) = 6. Pembagian mengikuti aturan yang sama karena Pembagian bertanya berapa kali pembagi memberikan hasilnya positif dibagi negatif adalah negatif dan negatif dibagi oleh negatif adalah positif",
          "Pola menunjukkan mengapa aturan tanda dipaksakan. −3 dan menurunkan faktor pertama oleh satu kali, 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. Produk meningkat dengan 3 Setiap langkah. (−1) × (−3) = 3 dan (−2) × (−3) = 6."
        ],
        "keyTerms": [
          "faktor",
          "hasil kali",
          "negatif"
        ],
        "question": "Apa (−2) × (−3)?",
        "choices": [
          {
            "text": "6",
            "correct": true,
            "why": "Kedua faktor negatif. dua perubahan tanda memberikan hasil kali positif, dan 2 × 3 = 6."
          },
          {
            "text": "−6",
            "correct": false,
            "why": "Satu faktor negatif akan memberikan −6. Dengan dua faktor negatif, tanda-tandanya batal."
          },
          {
            "text": "−5",
            "correct": false,
            "why": "Ini mengurangi ukuran. Perkalian menggunakan ukuran 2 dan 3, (Yang berbuat sewenang-wenang) maksudnya Firaun dan bala tentaranya berbuat angkara murka (dalam negeri.) 6, dan dua negatif memberikan positif."
          },
          {
            "text": "1",
            "correct": false,
            "why": "Ini akan menambah angkanya daripada mengalikannya. Produknya adalah 2 × 3 dengan tanda yang positif."
          }
        ],
        "why": "Dua faktor negatif membalik tanda dua kali, kembali ke positif, dan ukuran kalikan menjadi enam.",
        "rule": "Setiap faktor negatif membalik tanda, sehingga dua faktor negatif memberikan hasil kali positif atau hasil bagi.",
        "formula": {
          "notation": "3 × (−3) = −9\n2 × (−3) = −6\n1 × (−3) = −3\n0 × (−3) = 0\n(−1) × (−3) = 3\n(−2) × (−3) = 6",
          "meaning": "Menjaga satu faktor tetap dan menurunkan yang lain oleh yang lain membuat hasil kali naik dengan ukuran faktor tetap. Pola memaksa negatif-waktu hasil positif.",
          "example": "Dua faktor negatif memberikan hasil kali positif: (−2) × (−3) = 6. Dengan satu faktor negatif, (−5) × 3 = −15."
        },
        "quickGo": {
          "prompt": "Bekerja (−4) × 5.",
          "choices": [
            {
              "text": "−20",
              "correct": true,
              "why": "Ada satu faktor negatif, jadi hasil kalinya negatif. 20, memberikan −20."
            },
            {
              "text": "20",
              "correct": false,
              "why": "Hal ini mengabaikan tanda negatif. Satu faktor negatif membuat hasil kali negatif."
            },
            {
              "text": "−9",
              "correct": false,
              "why": "Ini menambah ukuran dengan tanda negatif. Perkalian perkalian 4 oleh 5, tidak ditambahkan 4 dan 5."
            },
            {
              "text": "9",
              "correct": false,
              "why": "Ini menambahkan 4 dan 5. Operasinya adalah perkalian, dan satu faktor negatif."
            }
          ],
          "why": "Dua faktor negatif membalik tanda dua kali, kembali ke positif, dan ukuran kalikan menjadi enam."
        }
      },
      {
        "heading": "Satu pecahan bisa berada dibawah nol juga.",
        "paragraphs": [
          "Satu pecahan negatif yang tersisa dari nol pada garadalah bilangan yang sama. minus tiga perempat dan minus dua pertiga keduanya negatif, jadi tuladalah ulang dengan penyebut umum untuk membandingkan: −3/4 = −9/12 dan −2/3 = −8/12. Karena −9/12 Selanjutnya kiri, −3/4 lebih kecil.",
          "Empat operasi menggunakan aturan tanda yang sama sebagai bilangan bulat. Tambahkan atau kurangi pecahan hanya setelah menemukan penyebut umum. Putuskan tanda perkalian atau pembagian sebelum bekerja dengan ukuran, dan bagi dengan pecahan dengan mengalikan dengan kebalikannya. (−2/3) × (−1/2), dua negatif memberikan hasil kali positif, dan pembilang dan penyebut kalikan ke 1/3."
        ],
        "keyTerms": [
          "kebalikan",
          "pembilang"
        ],
        "question": "Yang mana lebih kecil, −3/4 atau −2/3?",
        "choices": [
          {
            "text": "−3/4",
            "correct": true,
            "why": "Pada dua belas, −3/4 = −9/12 dan −2/3 = −8/12. −9/12 lebih lanjut kiri, jadi −3/4 lebih kecil."
          },
          {
            "text": "−2/3",
            "correct": false,
            "why": "−2/3 lebih dekat ke nol daripada −3/4. Sisi negatifnya, mendekati nol berarti lebih besar."
          },
          {
            "text": "Mereka sama.",
            "correct": false,
            "why": "Ukuran mereka berbeda: 3/4 = 9/12 lebih besar dari 8/12 = 2/3, dan keduanya negatif."
          },
          {
            "text": "Ini tidak bisa diputuskan",
            "correct": false,
            "why": "Gunakan persamaan umum dari 12: −9/12 kurang dari −8/12."
          }
        ],
        "why": "Dengan persamaan umum, −9/12 terletak lebih jauh tersisa daripada −8/12, jadi −3/4 lebih kecil.",
        "rule": "Pecahan negatif mengikuti urutan bilangan dan tanda tangan yang sama sebagai keseluruhan angka; temukan penyebut umum sebelum membandingkan atau menambahkan.",
        "formula": {
          "notation": "−3/4 = −9/12, −2/3 = −8/12\n−9/12 < −8/12, jadi −3/4 < −2/3\n−2/3 + 1/4 = −8/12 + 3/12 = −5/12\n−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
          "meaning": "Sebuah persamaan umum membuat ukuran bagian sama. untuk perkalian dan pembagian, memutuskan tanda pertama, kemudian bekerja dengan ukuran dan timbal balik.",
          "example": "−3/4 dibagi 2/5 memiliki satu nilai negatif, jadi jawabannya negatif. dikalikan dengan kebalikan 5/2 memberi 15/8, Jadi jawabannya adalah −15/8."
        },
        "quickGo": {
          "prompt": "Bekerja −1/2 + 3/4.",
          "choices": [
            {
              "text": "1/4",
              "correct": true,
              "why": "Tuladalah Ulang −1/2 sebagai −2/4. Lalu −2/4 + 3/4 = 1/4."
            },
            {
              "text": "−1/4",
              "correct": false,
              "why": "Periksa tanda-tanda: −2 + 3 = 1, Jadi jumlah positif, bukan negatif."
            },
            {
              "text": "1/2",
              "correct": false,
              "why": "Ini berubah −1/2 ke −1/4 sebelum menambahkan, yang mengubah nilainya. Gunakan −2/4."
            },
            {
              "text": "5/4",
              "correct": false,
              "why": "Ini menambahkan ukuran ketimbang pembilang yang ditandatangani. Pembilang adalah −2 dan 3, jumlah ke 1."
            }
          ],
          "why": "Dengan persamaan umum, −9/12 terletak lebih jauh tersisa daripada −8/12, jadi −3/4 lebih kecil."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda memesan angka negatif pada garadalah bilangan?",
      "Dapatkah Anda menambahkan bilangan positif dan negatif di seluruh nol?",
      "Bisa kau kurangi negatif dan jelaskan mengapa bergerak dengan benar?",
      "Dapatkah Anda menerapkan aturan tanda untuk hasil kali?",
      "Dapatkah Anda menerapkan aturan tanda untuk quotients?",
      "Dapatkah Anda membandingkan dan menghitung dengan pecahan negatif?"
    ]
  },
  "fractions": {
    "hook": "dua teman memesan pizza ukuran yang sama satu potong dia menjadi empat potong yang sama dan makan satu yang lain memotong nya menjadi delapan irisan yang sama dan makan satu sama lain makan satu. keduanya makan satu potong apakah mereka makan dengan pizza yang sama?",
    "why": "Sebuah pecahan membawa dua pekerjaan terpisah dalam dua angka. Angka bawah menentukan ukuran setiap bagian. Angka atas menghitung berapa banyak bagian yang Anda miliki. Menukarkan pekerjaan tersebut menyebabkan kesalahan sebagian besar pecahan. Melihat pecahan sebagai titik pada garadalah bilangan juga menghubungkan mereka ke desimal dan persentase.",
    "sections": [
      {
        "heading": "Sebuah pecahan jumlah potongan dari satu ukuran",
        "paragraphs": [
          "Pecahan dituladalah sebagai dua angka dengan garadalah di antaranya. penyebut adalah angka bawah. ia memberitahu anda berapa banyak bagian yang sama satu bagian yang dipotong. pembilang adalah angka atas. ia menghitung berapa banyak dari potongan-potongan yang anda ambil. 3/8 Seluruhnya dipotong menjadi delapan bagian yang sama dan Anda mengambil tiga dari mereka.",
          "Pecahan satuan memiliki pembilang 1, seperti 1/5 atau 1/8. Penyebut menentukan ukuran satu bagian, jadi penyebut lebih besar membuat setiap bagian lebih kecil. Memotong satu kue menjadi lima bagian memberi potongan lebih besar daripada memotongnya menjadi delapan. Setiap bagian lebih kecil bila keseluruhan yang sama dibagi ke lebih banyak orang."
        ],
        "keyTerms": [
          "pembilang",
          "penyebut"
        ],
        "question": "Sebuah pizza dipotong ke dalam 8 sama irisan dan Anda makan 3. Bagian mana dari pizza yang kau makan?",
        "choices": [
          {
            "text": "3/8",
            "correct": true,
            "why": "Denominator 8 menghitung irisan yang sama secara keseluruhan, dan pembilang 3 menghitung potongan yang kau makan."
          },
          {
            "text": "8/3",
            "correct": false,
            "why": "Ini membalikkan pekerjaan. 8 adalah jumlah irisan yang sama secara keseluruhan, bukan jumlah yang dimakan."
          },
          {
            "text": "3/5",
            "correct": false,
            "why": "Jumlah bawah harus menghitung semua 8 sama irisan, bukan 5 sisa irisan."
          },
          {
            "text": "5/8",
            "correct": false,
            "why": "Ini dihitung 5 iradalah yang tidak Anda makan. Pembilang harus menghitung 3 iradalah Anda makan."
          }
        ],
        "why": "Denominator menghitung semua bagian yang sama secara keseluruhan dan pembilang menghitung potongan yang diambil.",
        "rule": "Sebuah nama pecahan dengan jumlah potongan yang sama: penyebutnya mengatur ukuran potongan dan pembilangnya.",
        "formula": {
          "notation": "3/8: pembilang 3, penyebut 8\n1/8 adalah satuan pecahan\n1/5 > 1/8",
          "meaning": "Seluruhnya dipotong 8 dan angka yang turun dari langit dengan cepat, 3 Seperlima lebih besar dari seperdelapan karena kelima lebih besar.",
          "example": "1/5 adalah salah satu bagian dari seluruh dipotong ke 5 bagian. 1/8 adalah salah satu bagian dari seluruh potongan yang sama ke 8 bagian, jadi 1/5 lebih besar."
        },
        "quickGo": {
          "prompt": "Yang lebih besar: seperempat atau seperenam?",
          "choices": [
            {
              "text": "Seperempat",
              "correct": true,
              "why": "Quarter lebih besar dari potongan keenam karena keseluruhan yang sama dipotong menjadi bagian yang lebih sedikit."
            },
            {
              "text": "1 keenam",
              "correct": false,
              "why": "Denominator 6 lebih besar, jadi setiap keenam lebih kecil dari seperempat."
            },
            {
              "text": "Mereka sama.",
              "correct": false,
              "why": "Satu seperempat 3/12 dan seperenam adalah 2/12, Mereka tidak sama."
            },
            {
              "text": "Ini tidak bisa diputuskan",
              "correct": false,
              "why": "Keduanya adalah pecahan unit, jadi membandingkan penyebut menyelesaikannya: 4 < 6 berarti koinnya lebih besar."
            }
          ],
          "why": "Denominator menghitung semua bagian yang sama secara keseluruhan dan pembilang menghitung potongan yang diambil."
        }
      },
      {
        "heading": "Satu jumlah, banyak nama",
        "paragraphs": [
          "Mengkalikan pembilang dan penyebut dengan angka bukan nol sama membuat pecahan yang setara. Potongan-potongan menjadi lebih kecil dan ada lebih banyak dari mereka, sehingga jumlah total tetap sama. 2/3 atas dan bawah oleh 5 memberi 10/15. Anda mengubah nama potongan tanpa mengubah nilai.",
          "Untuk membandingkan pecahan dengan penyebut yang berbeda, tuladalah ulang dengan penyebut umum. 2/3 = 8/12 dan 3/4 = 9/12, jadi 3/4 lebih besar. untuk menyederhanakan pecahan, bagi atas dan bawah oleh faktor yang sama sampai tidak ada faktor di atas 1 Masih ada mayat, sedang menyelam 12/18 oleh 6 memberi 2/3."
        ],
        "keyTerms": [
          "pecahan",
          "faktor"
        ],
        "question": "Pecahan mana yang setara dengan 2/3?",
        "choices": [
          {
            "text": "4/6",
            "correct": true,
            "why": "Mengkali-kalikan pembilang 2 dan penyebut 3 oleh 2 memberi 4/6, yang jumlah yang sama."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Pembilangnya dua kali lipat tapi penyebutnya meningkat dengan 2 bukannya dua kali lipat."
          },
          {
            "text": "2/6",
            "correct": false,
            "why": "Hanya penyebut yang dikalikan dengan 2, jadi pecahan ini setengah sebesar 2/3."
          },
          {
            "text": "3/4",
            "correct": false,
            "why": "3/4 lebih besar dari 2/3. Hal ini tidak sama: 2/3 = 8/12 dan 3/4 = 9/12."
          }
        ],
        "why": "Mengkali-kalikalikan bagian atas dan bawah dengan angka yang sama menjaga pecahannya setara.",
        "rule": "Memisahkan atau membagi pembilang dan penyebut dengan bilangan bukan nol yang sama mengubah nama sebuah pecahan tanpa mengubah nilainya.",
        "formula": {
          "notation": "2/3 = (2 × 5)/(3 × 5) = 10/15\n3/4 = 9/12 dan 2/3 = 8/12\njadi 3/4 > 2/3\n12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3",
          "meaning": "Baradalah pertama membuat pecahan yang setara. Garadalah tengah menggunakan penyebut umum dari 12 Garadalah terakhir dipermudah oleh faktor persekutuan dari 6.",
          "example": "9-12 lebih dari 8-12, jadi tiga perempat lebih besar dari dua pertiga."
        },
        "quickGo": {
          "prompt": "Yang mana lebih besar, 3/5 atau 5/8?",
          "choices": [
            {
              "text": "5/8",
              "correct": true,
              "why": "Dalam fortieths, 3/5 = 24/40 dan 5/8 = 25/40. 25 fortieths lebih besar."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Ini hanya terlihat lebih besar karena penyebutnya 5 lebih kecil. dalam fortieths itu 24/40 melawan 25/40."
            },
            {
              "text": "Mereka sama.",
              "correct": false,
              "why": "Fraksinya berbeda dengan 1/40: 5/8 = 25/40 dan 3/5 = 24/40."
            },
            {
              "text": "Tidak dapat dibandingkan",
              "correct": false,
              "why": "Dua pecahan apa pun dapat dibandingkan dengan setelah menuladalah ulang kedua sel itu dengan penyebut umum."
            }
          ],
          "why": "Mengkali-kalikalikan bagian atas dan bawah dengan angka yang sama menjaga pecahannya setara."
        }
      },
      {
        "heading": "Pecahan adalah satu angka pada baris",
        "paragraphs": [
          "Setiap pecahan ada di satu titik pada garadalah bilangan. 3/4 antara 0 dan 1, Lebih dekat ke 1. A pecahan dengan pembilang lebih besar dari penyebut adalah pecahan yang tidak tepat tujuh perempat tidak tepat dan berada di luar 1. Menulisnya sebagai satu keseluruhan dan tiga perempat memberikan angka campuran.",
          "Untuk menguji pecahan terhadap satu setengah, dua kali pembilang dan membandingkan hasilnya dengan penyebut. 3/8, ganda 3 memberi 6, yang kurang dari 8, jadi 3/8 ini di bawah setengah. ini bekerja ketika penyebut positif, dan memberikan cek cepat sebelum mengubah pecahan untuk membandingkannya."
        ],
        "keyTerms": [
          "garadalah bilangan"
        ],
        "question": "Yang dicampur dengan bilangan sama dengan 7/4?",
        "choices": [
          {
            "text": "1 3/4",
            "correct": true,
            "why": "7/4 adalah 4/4 dan 3/4, Jadi itu adalah satu keseluruhan dan tiga perempat."
          },
          {
            "text": "3 1/4",
            "correct": false,
            "why": "Ini akan 13/4. Ini membalikkan seluruh bagian pecahan."
          },
          {
            "text": "7 1/4",
            "correct": false,
            "why": "Ini akan 29/4. Tujuh adalah pembilang dari pecahan yang tidak tepat, bukan jumlah keseluruhan."
          },
          {
            "text": "4 3/4",
            "correct": false,
            "why": "Ini akan 19/4. Empat adalah penyebut, yang mengatakan setiap bagian adalah seperempat."
          }
        ],
        "why": "Tujuh perempat kelompok menjadi satu kelompok yang terdiri dari empat perempat dan tiga perempat lagi.",
        "rule": "Sebuah pecahan yang tidak tepat dan nama bilangan campuran yang sama titik pada garadalah bilangan, dan fraksinya di bawah setengah ketika pembilangnya dua kali lipat lebih kecil dari penyebutnya.",
        "formula": {
          "notation": "7/4 = 4/4 + 3/4 = 1 3/4\n3/8: 2 × 3 = 6 < 8, jadi 3/8 < 1/2\n5/8: 2 × 5 = 10 > 8, jadi 5/8 > 1/2",
          "meaning": "Kelompok keempat mengubah pecahan yang tidak benar menjadi bilangan campuran. Dua kali lipat pembilang memberikan perbandingan cepat dengan setengah.",
          "example": "Tujuh perempat adalah satu penuh empat perempat ditambah tiga perempat lagi, satu dan tiga perempat pada garadalah bilangan."
        },
        "quickGo": {
          "prompt": "Adalah 5/12 lebih dari atau kurang dari satu setengah?",
          "choices": [
            {
              "text": "Kurang dari satu setengah",
              "correct": true,
              "why": "Pembilang ganda: 2 × 5 = 10, yang kurang dari 12, jadi 5/12 di bawah satu setengah."
            },
            {
              "text": "Lebih dari satu setengah",
              "correct": false,
              "why": "Ini akan membutuhkan dua kali 5 untuk menjadi lebih dari 12. Sepuluh kurang dari dua belas."
            },
            {
              "text": "Sama dengan setengah",
              "correct": false,
              "why": "Setengah 12 adalah 6, dan 5/12 adalah satu dua belas lebih kecil dari 6/12."
            },
            {
              "text": "Hal ini tidak dapat dibandingkan dengan setengah",
              "correct": false,
              "why": "Dua kali lipat pembilang membandingkan pecahan positif apapun dengan setengah secara langsung."
            }
          ],
          "why": "Tujuh perempat kelompok menjadi satu kelompok yang terdiri dari empat perempat dan tiga perempat lagi."
        }
      },
      {
        "heading": "Desimal dan persentase nama bilangan yang sama",
        "paragraphs": [
          "Sebuah pecahan, desimal dan persentase adalah tiga notasi untuk satu nilai. 0.75 dan 75% semua berada pada titik yang sama. Titik desimal memisahkan kolom yang satu dari kolom kesepuluh. Mengubah pecahan menjadi desimal membagi pembilang oleh penyebut.",
          "Persentase adalah bagian dari 100, sehingga mengubah desimal ke persentase mengalikan dengan 100. Mengubah notasi tidak pernah mengubah jumlah. Melihat nilai yang sama dalam ketiga bentuk membuat pertanyaan persentase lebih mudah karena desimal sering kali adalah cara tercepat untuk menghitung."
        ],
        "keyTerms": [
          "desimal",
          "persentase"
        ],
        "question": "Pasangan mana yang menunjukkan nilai yang sama dengan 3/4?",
        "choices": [
          {
            "text": "0.75 dan 75%",
            "correct": true,
            "why": "Tiga dibagi empat adalah 0.75, dan demi yang mengatur dan menjalankan segala macam urusan dengan kelebihan yang ada pada dirinya, sungguh hari kiamat itu pasti datang. Saat seluruh makhluk digoncangkan oleh tiupan sangkakala pertama, kemudian diikuti oleh tiupan kedua yang dibarengi dengan kebangkitan. 0.75 oleh 100 memberi 75%."
          },
          {
            "text": "0.34 dan 34%",
            "correct": false,
            "why": "Ini memperlakukan digit 3 dan 4 sebagai desimal bagi 3 oleh 4 untuk mendapatkan 0.75."
          },
          {
            "text": "0.75 dan 34%",
            "correct": false,
            "why": "0.75 benar, tapi 0.75 sebagai persentase adalah 75%, tidak 34%."
          },
          {
            "text": "7.5 dan 75%",
            "correct": false,
            "why": "Titik desimal adalah satu tempat terlalu jauh ke kanan. tiga perempat kurang dari satu."
          }
        ],
        "why": "Bagi pembilang dengan penyebut untuk desimal, kemudian kalikan dengan 100 untuk persentasenya.",
        "rule": "Sebuah pecahan, desimal dan persentase dapat menyebutkan angka yang sama: bagi desimal dan kalikan dengan 100 untuk persentasenya.",
        "formula": {
          "notation": "3/4 = 3 ÷ 4 = 0.75\n0.75 × 100 = 75%\n1/5 = 0.20 = 20%",
          "meaning": "Membedakan pembilang oleh penyebut memberikan desimal. Sebuah persentase adalah desimal dikalikan dengan 100.",
          "example": "Tiga perempat adalah nol koma tujuh lima. 100 dan itu adalah tujuh puluh lima persen. nilai tidak berubah."
        },
        "quickGo": {
          "prompt": "Tuladalah 0.6 sebagai persentase.",
          "choices": [
            {
              "text": "60%",
              "correct": true,
              "why": "Kalikan 0.6 oleh 100 untuk mendapatkan 60%. A persentase jumlah seperseratus, jadi 0.6 adalah enam puluh ratus."
            },
            {
              "text": "6%",
              "correct": false,
              "why": "Ini dikalikan dengan 10 bukan 100. Enam persen adalah 0.06, sepuluh kali lebih kecil."
            },
            {
              "text": "0.6%",
              "correct": false,
              "why": "Ini 0.006 sebagai desimal. Pindah dari desimal ke persentase mengalikan oleh 100."
            },
            {
              "text": "600%",
              "correct": false,
              "why": "Ini dikalikan dengan 1000. 600 persen itu. 6, tidak 0.6."
            }
          ],
          "why": "Bagi pembilang dengan penyebut untuk desimal, kemudian kalikan dengan 100 untuk persentasenya."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menyebutkan pembilang dan penyebut dan mengatakan apa yang masing-masing penting?",
      "Dapatkah Anda membuat pecahan yang setara dan membandingkan dua pecahan dengan penyebut umum?",
      "Dapatkah Anda bergerak antara pecahan yang tidak tepat, bilangan campuran dan titik pada garadalah bilangan?",
      "Dapatkah Anda menuladalah satu nilai sebagai pecahan, desimal dan persentase?"
    ]
  }
};
