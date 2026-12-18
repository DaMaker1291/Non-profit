import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_03: Record<string, TaughtLesson> = {
  "fraction-ops": {
    "hook": "Resep meminta dua pertiga cangkir. kendi ditandai pada dua belas. dua pertiga bukan jumlah yang berbeda dalam dua belas; ini adalah jumlah yang sama dihitung dalam bagian yang lebih kecil. sebagian besar kesalahan kecil berasal dari pencampuran ukuran bagian, bukan dari aritmatika.",
    "why": "Nama penyebut dari satu bagian dan pembilang menghitung bagian. Bilangan bulat dapat ditambahkan hanya ketika ukuran cocok. Perkalian menemukan bagian dari bagian, membagi jumlah yang cocok, dan bilangan campuran harus diubah menjadi pecahan yang tidak tepat sebelum beroperasi pada mereka.",
    "sections": [
      {
        "heading": "Sebuah penyebut adalah ukuran",
        "paragraphs": [
          "Sebuah pecahan membawa dua bagian informasi. penyebut adalah angka bawah dan nama ukuran satu bagian. Quarter lebih besar dari keenam karena keseluruhan yang sama dipotong menjadi lebih sedikit. Pembilang adalah angka atas dan menghitung berapa banyak bagian yang Anda miliki. Tiga perempat ditambah seperempat bekerja secara langsung karena kedua bilangan seperempat membuat satu keseluruhan.",
          "Satu pertiga ditambah seperempat tidak dapat ditambahkan dengan menghitung top dan bawah. Bagian yang dihitung adalah ukuran, ketiga dan perempat yang berbeda. Ini seperti menambahkan tiga meter ke empat sentimeter: Anda harus mengubah satu unit terlebih dahulu. Sebuah denominasi umum adalah ukuran bersama yang membuat jumlah yang sebanding."
        ],
        "keyTerms": [
          "penyebut",
          "pembilang"
        ],
        "question": "Mengapa Anda tidak dapat menambahkan 1/3 + 1/4 dengan menambahkan puncak dan bawah?",
        "choices": [
          {
            "text": "Ketiga dan perempatan berbeda ukuran bagian",
            "correct": true,
            "why": "Jumlah ini mengacu pada potongan ukuran yang berbeda, jadi mereka harus dituladalah ulang dengan penyebut umum sebelum menambahkan."
          },
          {
            "text": "Karena denotor keduanya aneh",
            "correct": false,
            "why": "Aneh dan bahkan penyebut tidak memutuskan metode. Masalahnya adalah bahwa ukuran bagian berbeda."
          },
          {
            "text": "Karena jawabannya pasti lebih besar dari 1",
            "correct": false,
            "why": "1/3 + 1/4 lebih kecil dari satu. masalahnya adalah ukuran bagian yang berbeda, bukan ukuran jawabannya."
          },
          {
            "text": "Anda dapat menambahkan puncak dan bawah",
            "correct": false,
            "why": "Menambahkan puncak dan bawah memberikan 2/7, yang lebih kecil dari 1/3. A jumlah dari pecahan positif harus lebih besar dari kedua ditambahkan."
          }
        ],
        "why": "Hanya jumlah potongan sama ukuran dapat ditambahkan, sehingga pecahan perlu persamaan umum pertama.",
        "rule": "Sebuah nama penyebut seukuran bagian, sehingga pecahan dapat ditambahkan atau dikurangi hanya bila penyebutnya cocok.",
        "formula": {
          "notation": "1/3 + 1/4 ≠ 2/7\n3/4 + 1/4 = 4/4 = 1\n2/5 + 1/5 = 3/5",
          "meaning": "Ketika penyebutnya cocok, tambahkan pembilang dan tetap pada penyebut.",
          "example": "Tiga perempat dan seperempat adalah empat perempat, yang satu utuh."
        },
        "quickGo": {
          "prompt": "Jumlah mana yang dapat ditambahkan secara langsung tanpa mengubah pecahan pertama?",
          "choices": [
            {
              "text": "2/7 + 3/7",
              "correct": true,
              "why": "Kedua pecahan angka ketujuh, sehingga pembilang menambahkan secara langsung: 2/7 + 3/7 = 5/7."
            },
            {
              "text": "1/2 + 1/3",
              "correct": false,
              "why": "Halves dan ketiga adalah ukuran yang berbeda. Tuladalah ulang sebagai enam sebelum menambahkan."
            },
            {
              "text": "3/4 + 2/5",
              "correct": false,
              "why": "Seperempat dan lima adalah ukuran yang berbeda. 20 dibutuhkan."
            },
            {
              "text": "1/6 + 1/8",
              "correct": false,
              "why": "Keenam dan kedelapan adalah ukuran yang berbeda."
            }
          ],
          "why": "Hanya jumlah potongan sama ukuran dapat ditambahkan, sehingga pecahan perlu persamaan umum pertama."
        }
      },
      {
        "heading": "Sebuah penyebut umum mengubah nama, bukan jumlah",
        "paragraphs": [
          "Mengkalikan pembilang dan penyebut dari pecahan dengan bilangan yang sama membuat pecahan yang setara. Satu ketiga menjadi 4/12 ketika kedua angka dikalikan dengan 4. Seperempat menjadi 3/12 ketika keduanya dikalikan dengan 3. Potongan-potongan yang lebih kecil dan ada lebih banyak dari mereka, sehingga setiap pecahan terus nilainya.",
          "Sebuah penyebut bersama adalah sebuah penyebut umum. Kelipatan umum terendah dari penyebut menyimpan angka terkecil, tetapi beberapa karya umum dan mungkin perlu menyederhanakan pada akhirnya. Subtraksi perlu dituladalah ulang. Jangan pernah menambahkan penyebut: dua ukuran ditambahkan bersama-sama menjelaskan ukuran baru yang termasuk ke bukan pecahan."
        ],
        "keyTerms": [
          "pecahan",
          "kelipatan"
        ],
        "question": "Apa 1/3 dituladalah ulang di dua belas?",
        "choices": [
          {
            "text": "4/12",
            "correct": true,
            "why": "Kalikan pembilang dan penyebut dari 1/3 oleh 4 untuk mendapatkan 4/12, nilai yang sama dalam potongan-potongan kecil."
          },
          {
            "text": "3/12",
            "correct": false,
            "why": "Ini hanya akan berlipat ganda dengan penyebut 4. Pembilang harus dikalikan dengan faktor yang sama."
          },
          {
            "text": "1/12",
            "correct": false,
            "why": "Ini mengubah penyebut tanpa penskalaan pembilang, sehingga fraksinya jauh lebih kecil."
          },
          {
            "text": "4/9",
            "correct": false,
            "why": "Ini menambahkan 3 ke kedua angka daripada mengalikan dengan faktor yang sama."
          }
        ],
        "why": "Ketiga menjadi dua belas dengan mengalikan atas dan bawah oleh 4, memberikan 4/12.",
        "rule": "Mengkali pembilang dan penyebut dengan angka yang sama membuat pecahan yang setara dengan potongan berukuran sama.",
        "formula": {
          "notation": "1/3 + 1/4\n= (1 × 4)/(3 × 4) + (1 × 3)/(4 × 3)\n= 4/12 + 3/12\n= 7/12\n5/6 − 1/4 = 10/12 − 3/12 = 7/12",
          "meaning": "Setiap pecahan diganti nama dengan persamaan umum 12. Kemudian hanya pembilang ditambahkan atau dikurangi.",
          "example": "Untuk 1/3 + 1/4, umum terendah kelipatan dari 3 dan 4 adalah 12. Empat belas ditambah tiga dua belas adalah tujuh dua belas."
        },
        "quickGo": {
          "prompt": "Bekerja 1/2 + 1/5.",
          "choices": [
            {
              "text": "7/10",
              "correct": true,
              "why": "Tuladalah Ulang 1/2 sebagai 5/10 dan 1/5 sebagai 2/10. Lalu 5/10 + 2/10 = 7/10."
            },
            {
              "text": "2/7",
              "correct": false,
              "why": "Ini menambahkan pembilang dan penyebut."
            },
            {
              "text": "3/10",
              "correct": false,
              "why": "Konversi ini 1/5 ke 2/10 tapi daun 1/2 Sepersepuluh. Setengahnya lima persepuluh."
            },
            {
              "text": "1/7",
              "correct": false,
              "why": "Ini bukan jumlah dari dua pecahan. Gunakan sepersepuluh: 5/10 + 2/10 = 7/10."
            }
          ],
          "why": "Ketiga menjadi dua belas dengan mengalikan atas dan bawah oleh 4, memberikan 4/12."
        }
      },
      {
        "heading": "Mengintai berarti berapa banyak yang cocok.",
        "paragraphs": [
          "Perkalian pecahan menemukan bagian dari bagian. 2/3 dari 3 perlima ditemukan dengan mengalikan pembilang dan mengalikan penyebut: (2 × 3)/(3 × 5) = 6/15 = 2/5. Ketika kedua pecahan adalah pecahan wajar di bawah 1, hasil kali lebih kecil dari kedua faktor. Faktor di atas 1 dapat membuat hasil kali lebih besar, seperti dalam 3/2 × 8/3 = 4.",
          "Pembagian bertanya berapa banyak divisor yang cocok di dalam dividen dua pertiga dibagi satu keenam bertanya berapa banyak enam yang cocok dalam dua pertiganya sejak dua pertiga adalah empat per enam jawabannya adalah 4. Dividing dengan pecahan sama dengan mengalikan dengan kebalikan: flip pecahan kedua dan berkembang biak. Pembagi di bawah ini 1, sehingga hasil bagi lebih besar dari dividen, sebagaimana cocok membaca memprediksi."
        ],
        "keyTerms": [
          "kebalikan",
          "pecahan wajar",
          "dividen"
        ],
        "question": "Apa 2/3 × 3/5 dalam bentuk sederhana?",
        "choices": [
          {
            "text": "2/5",
            "correct": true,
            "why": "Pembilang dan penyebut kalikan: (2 × 3)/(3 × 5) = 6/15, yang menyederhanakan untuk 2/5."
          },
          {
            "text": "5/8",
            "correct": false,
            "why": "Ini menambah pembilang dan penyebut daripada mengalikannya."
          },
          {
            "text": "6/8",
            "correct": false,
            "why": "Angkaator 6 benar, tapi penyebutnya harus 3 × 5 = 15, tidak 3 + 5 = 8."
          },
          {
            "text": "2/15",
            "correct": false,
            "why": "Ini multiplise pembilang yang salah. dua kali tiga adalah enam, jadi hasil kalinya adalah 6/15 = 2/5."
          }
        ],
        "why": "Luruskan lurus untuk mendapatkan 6/15, kemudian bagi atas dan bawah dengan 3 untuk mendapatkan 2/5.",
        "rule": "Pecahan ganda lurus di seluruh untuk menemukan bagian dari bagian, dan dibagi dengan pecahan dengan mengalikan dengan timbal balik nya.",
        "formula": {
          "notation": "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15 = 2/5\n2/3 ÷ 1/6 = 2/3 × 6/1 = 12/3 = 4\n3/2 × 8/3 = 24/6 = 4",
          "meaning": "Perkalian gandaan jumlah dan ukuran.",
          "example": "Tiga bagian dikali delapan pertiga adalah empat, yang lebih besar dari delapan pertiga."
        },
        "quickGo": {
          "prompt": "Bekerja 3/4 ÷ 1/8.",
          "choices": [
            {
              "text": "6",
              "correct": true,
              "why": "Tiga perempat adalah enam perdelapan, jadi enam perdelapan cocok di dalam tiga perempat. 3/4 × 8/1 = 24/4 = 6."
            },
            {
              "text": "3/32",
              "correct": false,
              "why": "Kali ini berlipat ganda 3/4 oleh 1/8 bukan membagi. 1/8 menggunakan kebalikan 8/1."
            },
            {
              "text": "1/6",
              "correct": false,
              "why": "Ini akan membalik pembagi dan bukannya pembagi. 3/4 dan banyak pula yang berlalu waktu, 8/1."
            },
            {
              "text": "2",
              "correct": false,
              "why": "Periksa pas: tiga perempat adalah enam perdelapan, bukan dua perdelapan."
            }
          ],
          "why": "Luruskan lurus untuk mendapatkan 6/15, kemudian bagi atas dan bawah dengan 3 untuk mendapatkan 2/5."
        }
      },
      {
        "heading": "Jumlah campuran dan nama pecahan yang tidak benar jumlah yang sama",
        "paragraphs": [
          "Sebuah angka campuran seperti 2 3/4 adalah dua lintingan ditambah tiga perempat. masing-masing keseluruhan adalah 4/4, jadi dua keseluruhan adalah 8/4. Menambah 3/4 memberikan pecahan yang tidak tepat 11/4. Untuk mengubah bilangan campuran apapun, kalikan seluruh angka oleh penyebut dan tambahkan pembilang, menjaga penyebut yang sama.",
          "Tambah, kurangi, perkalian atau bagikan hanya setelah mengubah angka campuran menjadi pecahan yang tidak benar. Perkalian tidak boleh mengalikan seluruh bagian dan bagian pecahan secara terpisah: 1 1/2 × 2 2/3 adalah 3/2 × 8/3 = 24/6 = 4, tidak 2 1/3. Setelah menghitung, ubah kembali ke angka campuran hanya jika pertanyaan itu diminta."
        ],
        "keyTerms": [
          "bilangan campuran"
        ],
        "question": "Apa 2 3/4 Sebagai pecahan yang tidak benar?",
        "choices": [
          {
            "text": "11/4",
            "correct": true,
            "why": "Dua gilingan 8/4, tambah 3/4 membuat 11/4."
          },
          {
            "text": "23/4",
            "correct": false,
            "why": "Ini menuladalah digit 2 dan 3 saling berdampingan. 2 harus dikalikan dengan 4 Pertama."
          },
          {
            "text": "5/4",
            "correct": false,
            "why": "Ini menambahkan 2 + 3 untuk pembilang tetapi meninggalkan penyebut 4. Setiap keseluruhan 4/4, jadi dua linglung berkontribusi 8/4."
          },
          {
            "text": "9/4",
            "correct": false,
            "why": "Ini 2 1/4. Dua linglung berkontribusi 8/4, dan ada 3 lebih perempat, memberikan 11/4."
          }
        ],
        "why": "Dua guliran menghasilkan delapan perempat, dan menambahkan tiga perempat lagi menghasilkan sebelas perempat.",
        "rule": "Angka campuran adalah keseluruhan tambah pecahan; mengubahnya menjadi pecahan yang tidak tepat sebelum menghitung.",
        "formula": {
          "notation": "2 3/4 = (2 × 4 + 3)/4 = 11/4\n3 1/3 + 2 1/2 = 10/3 + 5/2 = 20/6 + 15/6 = 35/6 = 5 5/6\n1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
          "meaning": "Kalikan seluruh angka dengan penyebut dan tambahkan pembilangnya kemudian gunakan pecahan yang tidak tepat untuk perhitungan.",
          "example": "Untuk 3 1/3 + 2 1/2, ubah ke 10/3 dan 5/2, lalu ke 20/6 dan 15/6. Jumlah 35/6, yang 5 5/6."
        },
        "quickGo": {
          "prompt": "Bekerja 2 1/4 × 1 1/3.",
          "choices": [
            {
              "text": "3",
              "correct": true,
              "why": "Ubah ke pecahan yang tidak benar: 9/4 × 4/3 = 36/12 = 3."
            },
            {
              "text": "2 1/12",
              "correct": false,
              "why": "Ini mengalikan seluruh bagian dan bagian pecahan terpisah. Sebuah bilangan campuran adalah satu bilangan dan harus dikonversi pertama."
            },
            {
              "text": "9/4",
              "correct": false,
              "why": "Ini hanya pecahan yang tidak benar pertama, kedua faktor tersebut harus dikalikan."
            },
            {
              "text": "4",
              "correct": false,
              "why": "Periksa aritmatika: 9/4 × 4/3 = 36/12 = 3, tidak 4."
            }
          ],
          "why": "Dua guliran menghasilkan delapan perempat, dan menambahkan tiga perempat lagi menghasilkan sebelas perempat."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menjelaskan mengapa pecahan harus memiliki bagian berukuran sama sebelum Anda menambahkan atau mengurangi?",
      "Dapatkah Anda menuladalah ulang pecahan dengan penyebut umum?",
      "Dapatkah Anda melipatgandakan pecahan dan menjelaskan mengapa jawabannya lebih kecil daripada kedua faktor itu?",
      "Dapatkah Anda membagi pecahan dengan mengalikan dengan timbal balik?",
      "Dapatkah Anda mengubah angka campuran menjadi pecahan yang tidak benar sebelum menghitung?"
    ]
  },
  "factors-primes": {
    "hook": "Ubin A memiliki 36 ubin persegi dan ingin persegi panjang tanpa celah. 1 baradalah 36, 2 baradalah dari 18, 3 baradalah dari 12, 4 baradalah dari 9, atau 6 baradalah dari 6. Sama 36 ubin memberikan persegi panjang yang berbeda, dan masing-masing adalah pasangan faktor.",
    "why": "Faktor dan kelipatan adalah dua arah dari satu fakta perkalian: 6 × 6 = 36 membuat 6 a faktor 36 dan 36 a kelipatan 6. Faktor utama menguraikan angka ke dalam blok bangunannya. Faktor umum tertinggi dan beberapa yang terendah kemudian berasal dari prima bersama dan kekuatan tertinggi, dan penuturan masalah memberitahu Anda yang mana yang diminta.",
    "sections": [
      {
        "heading": "Faktor membagi, beberapa dibuat dengan mengalikan",
        "paragraphs": [
          "Faktor dari keseluruhan angka membagi dengan tepat tanpa sisa. 36 adalah 1, 2, 3, 4, 6, 9, 12, 18 dan 36. Mereka membentuk pasangan faktor seperti 4 × 9 = 36. A kelipatan 6 adalah 6 kali seluruh bilangan: 6, 12, 18, 24, 30 dan seterusnya. 9 adalah faktor 36, dan 36 adalah beberapa 9.",
          "Angka prima memiliki dua faktor yang berbeda, 1 dan itu sendiri. 2, 3, 5, 7, 11 dan 13. Nomornya. 1 memiliki hanya satu faktor, sehingga tidak prima. bilangan majemuk memiliki lebih dari dua faktor, seperti 4 = 2 × 2 atau 9 = 3 × 3. Nomornya. 2 adalah satu-satunya prima karena setiap bilangan genap lainnya dapat dibagi oleh 2."
        ],
        "keyTerms": [
          "faktor",
          "kelipatan"
        ],
        "question": "Pernyataan mana yang benar?",
        "choices": [
          {
            "text": "9 adalah faktor 36 dan 36 adalah beberapa 9",
            "correct": true,
            "why": "9 × 4 = 36, jadi 9 membagi 36 persadalah dan 36 adalah 9 kali bilangan keseluruhan."
          },
          {
            "text": "9 adalah beberapa 36",
            "correct": false,
            "why": "Beberapa 36 adalah setidaknya 36. Sembilan lebih kecil, jadi tidak mungkin kelipatan positif dari 36."
          },
          {
            "text": "36 adalah faktor 9",
            "correct": false,
            "why": "36 lebih besar dari 9 dan tidak membaginya persis. link berjalan dengan cara lain."
          },
          {
            "text": "9 adalah faktor dan beberapa 36",
            "correct": false,
            "why": "9 adalah faktor 36, Tapi tidak banyak, angka hanya beberapa. 36 jika itu adalah 36 kali bilangan keseluruhan."
          }
        ],
        "why": "9 membagi 36 persis, membuat 9 a faktor 36 dan 36 a kelipatan 9.",
        "rule": "Faktor membagi angka dengan tepat, beberapa adalah angka dikalikan dengan keseluruhan, dan bilangan prima memiliki dua faktor yang berbeda.",
        "formula": {
          "notation": "9 × 4 = 36\n9 adalah faktor 36\n36 adalah beberapa 9\n36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6\nprima: 2, 3, 5, 7, 11, 13,.",
          "meaning": "Setiap fakta perkalian menghubungkan sebuah pasangan faktor ke beberapa. Sebuah prima tidak memiliki pasangan faktor selain 1 dan dirinya sendiri.",
          "example": "Pasangan faktor 36 berhenti di 6 × 6 karena faktor berikutnya akan mengulangi sebuah pasangan. Angka tersebut 1 bukan prima, sementara 2 adalah satu-satunya prima."
        },
        "quickGo": {
          "prompt": "Bilangan berapa yang prima?",
          "choices": [
            {
              "text": "7",
              "correct": true,
              "why": "Satu-satunya faktor positif dari 7 adalah 1 dan 7, sehingga memiliki persadalah dua faktor dan adalah prima."
            },
            {
              "text": "9",
              "correct": false,
              "why": "9 = 3 × 3 memiliki faktor ketiga, 3, Jadi itu komposit."
            },
            {
              "text": "1",
              "correct": false,
              "why": "1 Sebuah kebutuhan utama persadalah dua faktor yang berbeda."
            },
            {
              "text": "15",
              "correct": false,
              "why": "15 = 3 × 5 memiliki faktor 3 dan 5 selain 1 dan 15, Jadi itu komposit."
            }
          ],
          "why": "9 membagi 36 persis, membuat 9 a faktor 36 dan 36 a kelipatan 9."
        }
      },
      {
        "heading": "Faktorisasi utama memecah bilangan menjadi prima",
        "paragraphs": [
          "Sebuah pohon faktor membagi suatu angka menjadi pasangan faktor sampai setiap cabang berakhir dalam sebuah prima. 36, dibagi menjadi 4 × 9, lalu 4 ke 2 × 2 dan 9 ke 3 × 3. Daun utama 2, 2, 3 dan 3, Jadi faktor prima adalah 2 × 2 × 3 × 3. A pembagian pertama berbeda memberikan prima yang sama dalam urutan yang berbeda.",
          "Indeks jumlah faktor berulang. 2 × 2 × 3 × 3 = 2² × 3². A faktorisasi selesai hanya ketika setiap faktor adalah prima; 2 × 2 × 9 belum selesai karena 9 adalah komposit. Faktorisasi utama yang unik berarti setiap angka di atas 1 memiliki persadalah satu hasil kali prima, selain dari urutan, yang membuat pohon faktor menjadi alat yang dapat diandalkan."
        ],
        "keyTerms": [
          "pohon faktor"
        ],
        "question": "Apa 36 Sebagai hasil kali faktor prima?",
        "choices": [
          {
            "text": "2² × 3²",
            "correct": true,
            "why": "Daun utama 2, 2, 3 dan 3, jadi 36 = 2 × 2 × 3 × 3 = 2² × 3²."
          },
          {
            "text": "4 × 9",
            "correct": false,
            "why": "Ini adalah faktor pasangan 36, tapi keduanya 4 dan 9 tetap terpisah sampai setiap faktor adalah prima."
          },
          {
            "text": "2 × 18",
            "correct": false,
            "why": "Ini memiliki 18 sebagai faktor komposit. Bagi lebih jauh ke 2 × 3 × 3."
          },
          {
            "text": "2 × 3 × 6",
            "correct": false,
            "why": "Ini masih berisi 6 = 2 × 3, hasil kali yang sudah selesai memiliki empat faktor prima."
          }
        ],
        "why": "Memisahkan 36 sepenuhnya memberikan dua 2s dan dua 3s, dituladalah dengan catatan indeks sebagai 2² × 3².",
        "rule": "Faktorisasi utama memecah bilangan menjadi bilangan prima, dan catatan indeks berulang faktor prima.",
        "formula": {
          "notation": "36 = 4 × 9\n4 = 2 × 2, 9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²\n60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5",
          "meaning": "Tetap bagi cabang komposit sampai setiap daun prima. prim identik berulang-ulang dikumpulkan dengan indeks.",
          "example": "Untuk 60, dibagi menjadi 6 × 10, lalu 6 = 2 × 3 dan 10 = 2 × 5. prima adalah 2, 2, 3 dan 5, memberikan 2² × 3 × 5."
        },
        "quickGo": {
          "prompt": "Tuladalah 72 sebagai hasil kali dari faktor prima dalam bentuk indeks.",
          "choices": [
            {
              "text": "2³ × 3²",
              "correct": true,
              "why": "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."
            },
            {
              "text": "8 × 9",
              "correct": false,
              "why": "Keduanya 8 dan 9 adalah komposit. sebuah faktor prima mungkin hanya mengandung faktor prima."
            },
            {
              "text": "2² × 3³",
              "correct": false,
              "why": "Ini sama dengan 4 × 27 = 108. Kekuatan harus 2³ dan 3² memberi 72."
            },
            {
              "text": "2 × 36",
              "correct": false,
              "why": "Angka 36 adalah komposit dan harus dibagi ke 2 × 2 × 3 × 3."
            }
          ],
          "why": "Memisahkan 36 sepenuhnya memberikan dua 2s dan dua 3s, dituladalah dengan catatan indeks sebagai 2² × 3²."
        }
      },
      {
        "heading": "FPB mengambil prima bersama, KPK mengambil kekuatan tertinggi",
        "paragraphs": [
          "Tuladalah kedua angka sebagai faktor prima. 24 = 2³ × 3 dan 36 = 2² × 3², FPB (FPB) adalah bilangan terbesar yang memisahkan keduanya. Faktor umum hanya dapat menggunakan prima yang ada dalam kedua daftar dan tidak lebih banyak salinan daripada kekuatan yang lebih kecil, jadi FPB = 2² × 3 = 12.",
          "Kelipatan umum terendah (LM) adalah angka terkecil yang keduanya 24 dan 36 bagi menjadi. ia membutuhkan cukup prima untuk membangun setiap angka, jadi ambil setiap prima pada kekuatan tertinggi: KPK = 2³ × 3² = 72. Untuk dua bilangan, FPB × KPK sama dengan hasil kali angka, yang memberikan cek berguna: 12 × 72 = 864 = 24 × 36."
        ],
        "keyTerms": [
          "FPB",
          "KPK"
        ],
        "question": "Apa FPB dari 24 dan 36?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "24 = 2³ × 3 dan 36 = 2² × 3². Figur bersama pada kekuatan bawah memberi 2² × 3 = 12."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Enam adalah faktor yang umum, tetapi bukan yang tertinggi."
          },
          {
            "text": "72",
            "correct": false,
            "why": "72 adalah beberapa umum terendah, bukan faktor persekutuan. ini lebih besar dari kedua angka."
          },
          {
            "text": "864",
            "correct": false,
            "why": "Ini adalah hasil kali 24 × 36. A faktor yang umum harus membagi kedua angka persadalah dan tidak lebih besar dari yang lebih kecil."
          }
        ],
        "why": "Prime bersama 2² dan 3, dan hasil kali mereka 12.",
        "rule": "Faktor umum tertinggi menggunakan bilangan prima yang sama pada kekuatan yang lebih rendah, dan yang terendah kelipatan menggunakan setiap prima pada kekuatan tertinggi.",
        "formula": {
          "notation": "24 = 2³ × 3\n36 = 2² × 3²\nFPB = 2² × 3 = 12\nKPK = 2³ × 3² = 72\ncek: 12 × 72 = 864 = 24 × 36",
          "meaning": "Faktor-faktor bersama mengambil kekuatan minimum dari setiap bilangan prima bersama. Kelipatan umum mengambil kekuatan maksimum dari setiap prima yang ada.",
          "example": "Untuk 18 = 2 × 3² dan 30 = 2 × 3 × 5, FPB adalah 2 × 3 = 6 dan KPK adalah 2 × 3² × 5 = 90."
        },
        "quickGo": {
          "prompt": "Temukan beberapa umum terendah dari 12 dan 18.",
          "choices": [
            {
              "text": "36",
              "correct": true,
              "why": "12 = 2² × 3 dan 18 = 2 × 3². Mengambil kekuatan tertinggi memberikan 2² × 3² = 36."
            },
            {
              "text": "6",
              "correct": false,
              "why": "Enam adalah FPB, bukan yang terendah."
            },
            {
              "text": "216",
              "correct": false,
              "why": "Ini adalah hasil kali 12 × 18. Ini adalah beberapa umum, tetapi bukan yang terendah."
            },
            {
              "text": "54",
              "correct": false,
              "why": "54 adalah beberapa 18 tetapi tidak 12, sehingga tidak banyak umum."
            }
          ],
          "why": "Prime bersama 2² dan 3, dan hasil kali mereka 12."
        }
      },
      {
        "heading": "Konteks mengatakan faktor pertanyaan atau pertanyaan ganda",
        "paragraphs": [
          "Kata-kata tentang masalah memberitahu Anda apakah menggunakan FPB atau KPK. Memisahkan dua jumlah ke dalam paket identik atau kelompok dengan tidak ada yang tersisa atas meminta faktor persekutuan; sinyal terbesar atau terbesar FPB, FPB. Events yang mengulangi pada interval yang berbeda dan pertama bertemu lagi meminta untuk kelipatan persekutuan; berikutnya atau terendah sinyal yang paling sedikit banyak, KPK.",
          "Selalu periksa jawaban terhadap makna. FPB harus membagi keduanya dan tidak lebih besar dari keduanya. KPK harus menjadi beberapa dari keduanya dan setidaknya sebesar keduanya. Faktor umum yang tidak tertinggi, atau kelipatan persekutuan yang tidak terendah, menjawab pertanyaan yang lebih lemah dan belum selesai."
        ],
        "keyTerms": [
          "FPB",
          "KPK",
          "faktor persekutuan",
          "kelipatan persekutuan"
        ],
        "question": "Dua lonceng berdering bersama-sama di 09:00. Satu cincin setiap 18 menit dan yang lainnya setiap 24 Kapan mereka akan bertemu lagi?",
        "choices": [
          {
            "text": "10:12",
            "correct": true,
            "why": "Pertemuan berikutnya adalah di KPK(18, 24) = 72 menit setelah 09:00, yang 10:12."
          },
          {
            "text": "10:00",
            "correct": false,
            "why": "Ini 60 menit setelah 09:00, yang bukan kelipatan dari keduanya 18 atau 24 menit."
          },
          {
            "text": "09:42",
            "correct": false,
            "why": "Ini 42 menit setelah 09:00, yang bukan kelipatan persekutuan dari 18 dan 24."
          },
          {
            "text": "10:24",
            "correct": false,
            "why": "Ini 84 menit setelah 09:00. Kelipatan umum terendah adalah 72 menit, sehingga mereka bertemu lebih awal dari ini."
          }
        ],
        "why": "Lonceng berikutnya bertemu setelah beberapa umum terendah 18 dan 24, yang 72 menit.",
        "rule": "Paket identik meminta FPB, sambil mengulangi peristiwa yang selanjutnya bertepatan dengan meminta KPK, dan jawabannya harus memenuhi kondisi terkuat.",
        "formula": {
          "notation": "18 = 2 × 3²\n24 = 2³ × 3\nKPK = 2³ × 3² = 72 menit\n09:00 + 72 men = 10:12",
          "meaning": "Waktu pertemuan haruslah beberapa dari kedua interval.",
          "example": "Untuk 24 penggaradalah dan 36 pensil dikemas ke dalam paket identik, bilangan terbesar per pak adalah FPB(24, 36) = 12, memberikan 2 kelompok penggaradalah dan 3 Sebungkus pensil."
        },
        "quickGo": {
          "prompt": "Seorang guru telah 40 penghitung merah dan 60 penghitung biru dan membuat paket identik menggunakan satu warna per pak.",
          "choices": [
            {
              "text": "20",
              "correct": true,
              "why": "Ukuran terbesar pak harus membagi keduanya 40 dan 60. FPB(40, 60) = 20."
            },
            {
              "text": "10",
              "correct": false,
              "why": "Sepuluh adalah faktor yang umum, tetapi bukan yang terbesar."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 adalah bilangan umum terendah. Ukuran pak harus membagi kedua jumlah, sehingga tidak dapat melebihi 40."
            },
            {
              "text": "2,400",
              "correct": false,
              "why": "Ini adalah hasil kali 40 × 60. A Faktor yang umum harus dibagi dan cukup kecil untuk setiap kelompok."
            }
          ],
          "why": "Lonceng berikutnya bertemu setelah beberapa umum terendah 18 dan 24, yang 72 menit."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda mengetahui faktor dari beberapa?",
      "Dapatkah Anda mengatakan apakah angka adalah bilangan prima atau komposit?",
      "Dapatkah Anda membangun pohon faktor dan menuladalah hasilnya dengan notasi indeks?",
      "Dapatkah Anda menemukan FPB dan KPK dari faktorisasi utama?",
      "Dapatkah Anda menggunakan kata-kata dari masalah untuk memilih antara FPB dan KPK?"
    ]
  }
};
