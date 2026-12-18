import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_01: Record<string, TaughtLesson> = {
  "place-value": {
    "hook": "Seorang asisten toko membaca label harga sebagai empat puluh lima, bukan empat dan lima. Dua digit adalah bentuk yang sama dengan digit 4 dan 5 Apa bedanya posisi mereka?",
    "why": "Bilangan tertuladalah bukanlah daftar digit. Setiap kolom memiliki nilai tetapnya sendiri, dan angka di dalamnya mengatakan berapa banyak kolom itu. Satu aturan ini memungkinkan sepuluh simbol menuladalah setiap angka, dan menjelaskan mengapa membawa, desimal dan membandingkan angka semua bekerja.",
    "sections": [
      {
        "heading": "Setiap kolom memiliki nilai sendiri",
        "paragraphs": [
          "Setiap digit dalam angka berdiri untuk menghitung kolomnya. 4,782 yang 4 berarti empat ribu, 7 berarti tujuh ratus, 8 berarti delapan puluhan dan 2 --tambahkan jumlahnya dan kau dapatkan nomornya sendiri.",
          "Untuk penguraian bilangan adalah untuk membagi ke dalam jumlah kolom. 4,782 = 4,000 + 700 + 80 + 2. Baca setiap kolom dengan suara keras sebelum mengatakan seluruh bilangan, sehingga nilai tempat setiap digit tetap jelas."
        ],
        "keyTerms": [
          "nilai tempat",
          "penguraian",
          "digit",
          "kolom"
        ],
        "question": "Dalam bilangan 4,782, apa itu 7 Senilai?",
        "choices": [
          {
            "text": "700",
            "correct": true,
            "why": "Angka 7 berada di ratusan kolom, sehingga menghitung tujuh ratus."
          },
          {
            "text": "7",
            "correct": false,
            "why": "Tujuh adalah digit sendiri, kolomnya bernilai tujuh ratus."
          },
          {
            "text": "70",
            "correct": false,
            "why": "Itu adalah kolom puluhan, di mana 8 Berada. 7 adalah satu kolom lebih jauh kiri."
          },
          {
            "text": "7,000",
            "correct": false,
            "why": "Itu adalah ribuan kolom, di mana 4 Berada."
          }
        ],
        "why": "Nilai digit berasal dari kolomnya Delapan adalah puluhan, tujuh adalah ratusan, empat adalah ribuan.",
        "rule": "Nilai digit adalah digit yang dikalikan dengan nilai kolomnya.",
        "formula": {
          "notation": "4,782 = 4,000 + 700 + 80 + 2\n605 = 600 + 5\n4 ribuan, 7 Ratusan, 8 puluhan, 2 satuan",
          "meaning": "Bentuk terurai menuladalah nilai dari setiap kolom. Kolom nol tidak menambahkan apa-apa ke jumlah, tetapi masih memegang tempatnya di bilangan tertulis.",
          "example": "Masuk 4,782 yang 7 cacah 700 karena itu berada ketiga dari kanan, di ratusan kolom."
        },
        "quickGo": {
          "prompt": "Masuk 2,940, apa itu 9 Senilai?",
          "choices": [
            {
              "text": "900",
              "correct": true,
              "why": "Angka 9 berada di ratusan kolom, sehingga nilainya sembilan ratus."
            },
            {
              "text": "90",
              "correct": false,
              "why": "Itu akan menjadi kolom puluhan, di mana 4 Berada."
            },
            {
              "text": "9",
              "correct": false,
              "why": "Digit 9 Berada tiga kolom dari kanan, sehingga bernilai lebih dari sembilan."
            },
            {
              "text": "9,000",
              "correct": false,
              "why": "Itu adalah ribuan kolom, di mana 2 Berada."
            }
          ],
          "why": "Nilai digit berasal dari kolomnya Delapan adalah puluhan, tujuh adalah ratusan, empat adalah ribuan."
        }
      },
      {
        "heading": "Setiap kolom adalah sepuluh dari satu di sebelah kanan",
        "paragraphs": [
          "Setiap kolom bernilai sepuluh salinan kolom di sebelah kanan. sepuluh satu per sepuluh sepuluh membuat seratus, dan sepuluh ratusan membuat satu ribu. bergerak satu kolom kiri melipat nilainya dengan 10. Memindahkan satu kolom ke kanan membagi nilainya dengan 10.",
          "Pola ini terus ke kanan dari titik desimal. Kolom pertama setelah titik dihitung sepersepuluhan, jumlah berikutnya adalah seperseratus, dan masing-masing adalah sepersepuluh dari kolom ke kiri. Tanda titik desimal dimana kolom yang berhenti. Ini bukan dinding antara dua angka terpisah."
        ],
        "keyTerms": [
          "persepuluh",
          "seratus",
          "titik desimal",
          "kolom"
        ],
        "question": "Berapa puluhan dalam seratus?",
        "choices": [
          {
            "text": "10",
            "correct": true,
            "why": "Seratus adalah sepuluh kelompok, sehingga sepuluh puluhan membuat seratus."
          },
          {
            "text": "100",
            "correct": false,
            "why": "Ini adalah jumlah satu dari seratus, bukan jumlah puluhan."
          },
          {
            "text": "1",
            "correct": false,
            "why": "Satu sepuluh hanya 10. Seratus memegang sepuluh dari mereka."
          },
          {
            "text": "1,000",
            "correct": false,
            "why": "Seribu adalah sepuluh ratus, yang seratus puluhan."
          }
        ],
        "why": "Tiap-tiap kolom terdiri dari sepuluh kolom di sebelah kanan, maka seratus butir adalah sepuluh.",
        "rule": "Memindahkan satu kolom meninggalkan satu kali lipat nilai digit dengan sepuluh, dan memindahkan satu kolom kanan membagi dengan sepuluh.",
        "formula": {
          "notation": "1 seratus = 10 puluhan = 100 satuan\n3.5 = 3 satuan + 5 persepuluh = 3.50\n7.04 = 7 satuan + 0 persepuluh + 4 seratus",
          "meaning": "Nilai tempat terus melewati titik desimal: sepersepuluh kemudian seperseratus. Nol tak menambah nilai.",
          "example": "Angka 5 dalam 3.5 hitung lima persepuluh, karena berada di kolom pertama setelah titik desimal."
        },
        "quickGo": {
          "prompt": "Apa nilai 6 dalam 1.268?",
          "choices": [
            {
              "text": "6 seratus",
              "correct": true,
              "why": "Angka 6 dalam kolom kedua setelah titik desimal, jadi ini dihitung enam ratus, atau 0.06."
            },
            {
              "text": "6 persepuluh",
              "correct": false,
              "why": "Kolom kesepuluh adalah tempat pertama setelah titik dan memegang 2."
            },
            {
              "text": "6 satuan",
              "correct": false,
              "why": "Kolom yang di sebelah kiri dari titik desimal dan memegang 1."
            },
            {
              "text": "6 seribu",
              "correct": false,
              "why": "Kolom keseribu adalah satu tempat lebih jauh tepat dan memegang 8."
            }
          ],
          "why": "Tiap-tiap kolom terdiri dari sepuluh kolom di sebelah kanan, maka seratus butir adalah sepuluh."
        }
      },
      {
        "heading": "Nol memegang kolom terbuka",
        "paragraphs": [
          "Nol di tengah angka menyimpan digit lain di kolom yang tepat. Ini adalah pemegang tempat, bukan jumlah. 3,040 nol memegang ratusan kolom terbuka. Hapus dan setiap digit ke kiri geser kanan: 3,040 menjadi 340, a jumlah yang sangat berbeda.",
          "Jangan putuskan bilangan yang lebih besar dengan menghitung digit. Temukan kolom paling kiri dimana angka berbeda dan bandingkan di sana. Kolom itu bernilai lebih dari semua kolom ke kanan bersama-sama. Hanya jika digit cocok, Anda memindahkan satu kolom ke kanan."
        ],
        "keyTerms": [
          "kolom",
          "digit"
        ],
        "question": "Bilangan berapa yang 340?",
        "choices": [
          {
            "text": "3,040",
            "correct": true,
            "why": "Angka 3 dalam ribuan, 0 dan angka yang terbang dengan kencangnya, 4 dalam puluhan."
          },
          {
            "text": "340",
            "correct": false,
            "why": "Ini tidak memiliki ribuan kolom. Angka-angka bergeser tepat ketika nol dihapus."
          },
          {
            "text": "3,004",
            "correct": false,
            "why": "Ini 0 adalah dalam puluhan dan 4 ada di dalam satu, yang membaca tiga ribu empat."
          },
          {
            "text": "30,040",
            "correct": false,
            "why": "Ini memiliki 3 dengan sepuluh ribu, yang tiga puluh ribu dan empat puluh."
          }
        ],
        "why": "Nol dalam ratusan kolom terus 3 dalam ribuan dan 4 dalam puluhan.",
        "rule": "Nol memegang kolom terbuka, dan kolom paling kiri yang berbeda memutuskan bilangan mana yang lebih besar.",
        "formula": {
          "notation": "3,040 = 3,000 + 40\n3,400 = 3,000 + 400\njadi 3,040 < 3,400\n4,099 < 4,100 (ratusan: 0 < 1)",
          "meaning": "Bentuk ekspansi menunjukkan bagaimana nol memegang ratusan kolom. Membandingkan dari kiri menemukan perbedaan pertama yang memutuskan.",
          "example": "Keduanya 4,099 dan 4,100 memiliki empat ribu. ratusan kolom telah 0 melawan 1, jadi 4,100 lebih besar."
        },
        "quickGo": {
          "prompt": "Yang lebih besar: 5,099 atau 5,100?",
          "choices": [
            {
              "text": "5,100",
              "correct": true,
              "why": "Ribuan cocok, dalam ratusan kolom 1 lebih dari 0, jadi 5,100 lebih besar."
            },
            {
              "text": "5,099",
              "correct": false,
              "why": "Angka 99 - Ratusan kolom memutuskan pertama."
            },
            {
              "text": "Mereka sama.",
              "correct": false,
              "why": "Mereka berbeda dengan 1. Ratusan kolom adalah 0 dalam 5,099 dan 1 dalam 5,100."
            },
            {
              "text": "Ini tidak bisa diputuskan",
              "correct": false,
              "why": "Bandingkan kolom dari kiri. perbedaan pertama adalah dalam ratusan kolom."
            }
          ],
          "why": "Nol dalam ratusan kolom terus 3 dalam ribuan dan 4 dalam puluhan."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menyebutkan nilai dari digit dari kolomnya?",
      "Dapatkah Anda menjelaskan mengapa memindahkan satu kolom meninggalkan nilai dengan sepuluh?",
      "Dapatkah Anda menggunakan nol sebagai pemegang tempat dan membandingkan bilangan kolom per kolom?"
    ]
  },
  "multiplication": {
    "hook": "Sebuah lorong memiliki 14 baradalah dari 23 kursi. tidak ada yang menghitung setiap kursi. kursi membentuk persegi panjang, dan persegi panjang dapat dipotong menjadi potongan-potongan mudah: sepuluh baradalah 23 dan empat baradalah dari 23 baris.",
    "why": "Perkalian bergabung dengan kelompok yang sama. Membagi angka per tempat memotong satu hasil kali keras menjadi hasil kali mudah, lalu menambahkan bagian-bagiannya kembali. Nilai tempat juga menjelaskan mengapa puluhan baradalah dari pergeseran perkalian tertuladalah satu kolom kiri, dan mengapa kalikan dengan angka di bawah satu membuat hasil kali menjadi lebih kecil.",
    "sections": [
      {
        "heading": "Perkalian bergabung dengan kelompok yang sama",
        "paragraphs": [
          "Perkalian menggabungkan kelompok yang sama. 3 + 3 + 3 + 3. Sebuah susunan menampilkan kelompok yang sama sebagai baradalah dan kolom, misalnya empat baradalah dari tiga penghitung. Setiap faktor adalah salah satu dari angka yang dikalikan, dan hasil kali adalah jumlah total.",
          "Fakta tabel waktu menyimpan hasil kali ini sehingga mereka tidak perlu membangun ulang setiap waktu. Perkalian adalah komutatif: menukar faktor-faktornya sehingga hasil kali tidak berubah, jadi 4 × 3 dan 3 × 4 keduanya 12. Mengetahui kedua perintah menggandakan fakta yang dapat Anda gunakan."
        ],
        "keyTerms": [
          "faktor",
          "hasil kali",
          "susunan"
        ],
        "question": "Baki A telah 4 baradalah dari 3 Ada berapa cangkir?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "Empat kelompok yang sama dari tiga membuat 4 × 3 = 12 cangkir."
          },
          {
            "text": "7",
            "correct": false,
            "why": "Tujuh adalah 4 + 3, yang menambah satu baradalah ke satu kelompok. Ada empat kelompok yang terdiri dari tiga"
          },
          {
            "text": "4",
            "correct": false,
            "why": "Empat adalah jumlah baris, bukan jumlah total cangkir."
          },
          {
            "text": "3",
            "correct": false,
            "why": "Tiga adalah jumlah cangkir dalam satu baris, tidak dalam empat baris."
          }
        ],
        "why": "Empat kelompok yang sama tiga kali lipat menjadi dua belas; menambahkan 4 + 3 akan mencampur dua bilangan yang salah.",
        "rule": "Perkalian dihitung sejumlah kelompok yang sama, dan berpertukaran dua faktor menyebabkan hasil kali tidak berubah.",
        "formula": {
          "notation": "4 kelompok dari 3\n4 × 3 = 3 + 3 + 3 + 3 = 12\nfaktor × faktor = hasil kali\n6 × 7 = 7 × 6 = 42",
          "meaning": "Faktornya adalah jumlah kelompok dan faktor lainnya adalah ukuran setiap kelompok. Produknya adalah totalnya.",
          "example": "Enam baradalah dari tujuh kursi membuat 42 7 baradalah 6 kursi juga 42, karena urutan faktor tidak masalah."
        },
        "quickGo": {
          "prompt": "Ekspresi mana yang ditampilkan 5 kelompok dari 6?",
          "choices": [
            {
              "text": "5 × 6",
              "correct": true,
              "why": "Lima kelompok yang sama dengan enam dari setiap kelompok adalah hasil kali 5 × 6."
            },
            {
              "text": "5 + 6",
              "correct": false,
              "why": "Addition bergabung dengan satu kelompok dengan satu kelompok enam. Pertanyaan ini memiliki lima kelompok enam."
            },
            {
              "text": "6 − 5",
              "correct": false,
              "why": "Subtraksi menemukan perbedaan. Ini tidak dihitung kelompok yang sama."
            },
            {
              "text": "6 ÷ 5",
              "correct": false,
              "why": "Saham Pembagian atau kelompok dalam jumlah 5 kelompok dari 6 adalah perkalian."
            }
          ],
          "why": "Empat kelompok yang sama tiga kali lipat menjadi dua belas; menambahkan 4 + 3 akan mencampur dua bilangan yang salah."
        }
      },
      {
        "heading": "Pecah berdasarkan nilai tempat",
        "paragraphs": [
          "Untuk mengalikan angka yang lebih besar, penguraian dengan nilai tempat dan kalikan setiap bagian dengan faktor yang sama. 23 × 4, split 23 ke 20 dan 3. Lalu 20 × 4 = 80 dan 3 × 4 = 12, dan 80 + 12 = 92. Hukum distributive membenarkan hal ini: penambah mencapai setiap bagian dari bilangan pembagian.",
          "Metode kisi menarik split yang sama sebagai persegi panjang dipotong menjadi dua blok. Perkalian pendek menuliskannya dalam kolom. Ketika 3 × 4 memberi 12, menuladalah 2 Satu dan sepuluh dibawa ke kolom puluhan. jadi kolom menjaga nilai tempat mereka."
        ],
        "keyTerms": [
          "penguraian"
        ],
        "question": "Apa 23 × 4?",
        "choices": [
          {
            "text": "92",
            "correct": true,
            "why": "Pecah 23 ke 20 dan 3. Lalu 20 × 4 = 80 dan 3 × 4 = 12, dan 80 + 12 = 92."
          },
          {
            "text": "83",
            "correct": false,
            "why": "Ini hanya menambahkan 3 × 4 = 12 buruk atau drop puluhan hasil kali penuh adalah 80 + 12 = 92."
          },
          {
            "text": "86",
            "correct": false,
            "why": "Ini terlihat seperti dua kali lipat. 4: 80 + 12 = 92."
          },
          {
            "text": "812",
            "correct": false,
            "why": "Ini menuladalah hasil kali parsial secara berdampingan tanpa menambahkannya: 80 dan 12 tidak bisa tinggal di kolom terpisah seperti itu."
          }
        ],
        "why": "Penguraian 23 ke 20 dan 3, kalikan kedua bagian dengan 4, lalu tambahkan hasil kali parsial.",
        "rule": "Untuk mengalikan dengan nilai tempat, membagi angka ke dalam bagian kolomnya, kalikan setiap bagian dengan faktor yang sama, dan tambahkan hasilnya.",
        "formula": {
          "notation": "23 × 4 = (20 + 3) × 4\n= 20 × 4 + 3 × 4\n= 80 + 12\n= 92\n34 × 6 = 30 × 6 + 4 × 6 = 180 + 24 = 204",
          "meaning": "Hukum distributive melipatgandakan setiap bagian dari bilangan split dengan faktor. Menambahkan kedua bagian mengembalikan hasil kali penuh.",
          "example": "Untuk 34 × 6, kalikan 30 oleh 6 untuk mendapatkan 180 dan 4 oleh 6 untuk mendapatkan 24. Menambahkan memberikan 204."
        },
        "quickGo": {
          "prompt": "Bekerja 47 × 3.",
          "choices": [
            {
              "text": "141",
              "correct": true,
              "why": "Pecah 47 ke 40 dan 7. Lalu 40 × 3 = 120, 7 × 3 = 21, dan 120 + 21 = 141."
            },
            {
              "text": "121",
              "correct": false,
              "why": "Ini menambahkan 120 + 1. Bagian yang 7 × 3 = 21, tidak 1."
            },
            {
              "text": "147",
              "correct": false,
              "why": "Hadiah ini 7 × 3 sebagai 27. Produk yang benar adalah 21, dan 120 + 21 = 141."
            },
            {
              "text": "132",
              "correct": false,
              "why": "Ini menambahkan 12 bukan 21 untuk bagian yang. 40 × 3 = 120 dan 7 × 3 = 21."
            }
          ],
          "why": "Penguraian 23 ke 20 dan 3, kalikan kedua bagian dengan 4, lalu tambahkan hasil kali parsial."
        }
      },
      {
        "heading": "Produk parsial kedua memindahkan satu kolom kiri",
        "paragraphs": [
          "Untuk 23 × 14, split 14 ke 10 dan 4. Sepuluh baradalah 23 berikan 230, dan empat baradalah memberikan 92. Ini adalah hasil kali parsial. 322. Angka 1 dalam 14 Itu sebabnya hasil kali parsial kedua bergeser satu kolom tersisa dalam metode tertulis.",
          "Model luas penuh memiliki empat blok: sepuluh kali dua puluh, sepuluh kali tiga, empat per dua puluh empat per tiga. 200, 30, 80 dan 12, yang ditambahkan ke 322 Setiap digit memenuhi setiap digit, jadi empat blok rekening untuk persegi panjang keseluruhan."
        ],
        "keyTerms": [
          "hasil kali parsial",
          "geser"
        ],
        "question": "Apa 23 × 14?",
        "choices": [
          {
            "text": "322",
            "correct": true,
            "why": "23 × 10 = 230 dan 23 × 4 = 92, jadi 230 + 92 = 322."
          },
          {
            "text": "115",
            "correct": false,
            "why": "Ini menambahkan 23 dan 92. Produk puluhan adalah 230, tidak 23, karena 1 dalam 14 bernilai sepuluh."
          },
          {
            "text": "230",
            "correct": false,
            "why": "Ini hanya hasil kali puluhan parsial. keempatnya masih perlu ditambahkan 92."
          },
          {
            "text": "92",
            "correct": false,
            "why": "Ini hanya hasil kali parsial. 23."
          }
        ],
        "why": "Angka 1 dalam 14 hitungan sepuluh, jadi 23 × 10 = 230 adalah hasil kali parsial pertama, maka 23 × 4 = 92.",
        "rule": "Ketika dikalikan dengan angka dua digit, setiap digit mengalikan seluruh angka atas dan puluhan hasil kali parsial menggeser satu kolom yang tersisa.",
        "formula": {
          "notation": "23 × 14 = 23 × 10 + 23 × 4\n= 230 + 92\n= 322\n34 × 12 = 340 + 68 = 408",
          "meaning": "Memisahkan 14 ke 10 dan 4 memberikan dua hasil kali parsial. hasil kali puluhan sepuluh kali lebih besar, sehingga bergeser satu kolom kiri.",
          "example": "Untuk 34 × 12, sepuluh banyak 34 membuat 340 dan dua lots membuat 68. Menambahkan memberikan 408."
        },
        "quickGo": {
          "prompt": "Bekerja 17 × 13.",
          "choices": [
            {
              "text": "221",
              "correct": true,
              "why": "17 × 10 = 170 dan 17 × 3 = 51, jadi 170 + 51 = 221."
            },
            {
              "text": "68",
              "correct": false,
              "why": "Ini menambahkan 17 dan 51. Produk puluhan adalah 170, sepuluh kali 17, tidak 17."
            },
            {
              "text": "201",
              "correct": false,
              "why": "Periksa tambahan: 170 + 51 = 221, tidak 201."
            },
            {
              "text": "191",
              "correct": false,
              "why": "Ini menambahkan 170 + 21. Produk yang 17 × 3 = 51, tidak 21."
            }
          ],
          "why": "Angka 1 dalam 14 hitungan sepuluh, jadi 23 × 10 = 230 adalah hasil kali parsial pertama, maka 23 × 4 = 92."
        }
      },
      {
        "heading": "Prediksi ukuran sebelum Anda bekerja",
        "paragraphs": [
          "Perkalian tidak selalu membuat angka lebih besar. Ketika pengganda berada di bawah 1, hasil kali lebih kecil dari faktor lainnya, karena perkalian dengan pecahan wajar mengambil bagian dari jumlah. setengah dari setengah adalah seperempat, jadi 0.5 × 0.5 = 0.25. A penkali di atas 1 membuat hasil kali lebih besar.",
          "Untuk desimal, kalikan digit sebagai seluruh angka dan hitung total angka desimal pada faktor untuk menempatkan titik desimal. kemudian periksa ukuran. 0.4 × 0.6, empat kali enam adalah 24 dan dua angka desimal diberikan 0.24, yang berada di bawah 0.4 Seperti yang diharapkan, sebuah perkiraan menangkap titik yang salah sebelum diterima."
        ],
        "keyTerms": [
          "perkiraan"
        ],
        "question": "Produk mana yang kurang dari 0.4?",
        "choices": [
          {
            "text": "0.4 × 0.6",
            "correct": true,
            "why": "Penanda 0.6 di bawah 1, Jadi mengambil enam persepuluh 0.4 memberikan hasil kali yang lebih kecil dari 0.4."
          },
          {
            "text": "0.4 × 1.5",
            "correct": false,
            "why": "Penanda 1.5 berada di atas 1, Jadi hasil kalinya lebih besar dari 0.4."
          },
          {
            "text": "0.4 × 2",
            "correct": false,
            "why": "Dikali-kalikan oleh 2 ganda 0.4, Jadi hasil kalinya lebih besar."
          },
          {
            "text": "0.4 × 1.2",
            "correct": false,
            "why": "Penanda 1.2 berada di atas 1, Jadi hasil kalinya lebih besar dari 0.4."
          }
        ],
        "why": "Penanda di bawah ini 1 mengambil bagian dari faktor lainnya, membuat hasil kalinya lebih kecil.",
        "rule": "Dikali-kalikan oleh angka di bawah 1 membuat hasil kali lebih kecil dari faktor lainnya, ketika dikalikan dengan angka di atas 1 membuatnya lebih besar.",
        "formula": {
          "notation": "0.4 × 0.6:\n4 × 6 = 24\n1 + 1 = 2 angka desimal\n0.4 × 0.6 = 0.24\n0.24 < 0.4 karena 0.6 < 1\n0.5 × 0.5 = 0.25",
          "meaning": "Penambahan angka desimal dari faktor. Cek ukuran menggunakan penambah: di bawah 1 mengecilkan faktor lain, di atas 1 tumbuh itu.",
          "example": "Setengah dari setengah adalah seperempat, jadi 0.5 × 0.5 = 0.25, yang kurang dari kedua faktor. 0.5 oleh 2 memberi 1, yang lebih besar."
        },
        "quickGo": {
          "prompt": "Tanpa perhitungan, adalah 0.7 × 0.8 kurang lebih dari 0.7?",
          "choices": [
            {
              "text": "Kurang",
              "correct": true,
              "why": "Penanda 0.8 di bawah 1, jadi 0.7 × 0.8 mengambil delapan persepuluh 0.7 dan lebih kecil dari 0.7."
            },
            {
              "text": "Lebih",
              "correct": false,
              "why": "Penanda di bawah ini 1 mengambil bagian dari angka, tidak meningkatkannya."
            },
            {
              "text": "Sejajar",
              "correct": false,
              "why": "Dikali-kalikan oleh 0.8 ubah jumlah kecuali faktor lainnya adalah nol."
            },
            {
              "text": "Hal ini tidak dapat diputuskan tanpa menghitung",
              "correct": false,
              "why": "Bandingkan dengan perkalian 1: 0.8 di bawah 1, yang menetapkan arah (yang ditentukan),"
            }
          ],
          "why": "Penanda di bawah ini 1 mengambil bagian dari faktor lainnya, membuat hasil kalinya lebih kecil."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menggambarkan perkalian sebagai kelompok yang sama dan namakan faktor dan hasil kali?",
      "Dapatkah Anda membagi angka per nilai tempat untuk kalikan?",
      "Bisa kau jelaskan kenapa puluhan hasil kali parsial bergeser satu kolom kiri?",
      "Dapatkah Anda memprediksi apakah suatu hasil kali lebih besar atau lebih kecil sebelum menghitung?"
    ]
  }
};
