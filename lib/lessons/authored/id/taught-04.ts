import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_04: Record<string, TaughtLesson> = {
  "decimals": {
    "hook": "Dua pelari 'kali dicetak sebagai 10.9 detik dan 10.45 detik. Waktu yang lebih cepat? Yang dengan digit lebih banyak tidak otomatadalah angka yang lebih besar atau lebih kecil.",
    "why": "Definisi adalah baradalah kolom yang sama yang sudah Anda gunakan, yang telah Anda gunakan untuk melewati yang satu. Tanda titik desimal dimana kolom yang satu berhenti. Ketika Anda melihat bahwa, membandingkan desimal berarti membandingkan kolom, mengalikannya berarti menghitung angka desimal, dan desimal yang berulang dapat diubah kembali menjadi pecahan.",
    "sections": [
      {
        "heading": "Titik tanda di mana yang berhenti",
        "paragraphs": [
          "Kiri titik desimal, puluhan dan ratusan. kanan mereka menghitung sepersepuluh, seperseratus dan seribu. setiap kolom adalah sepersepuluh kolom di sebelah kiri. Titik desimal hanya memisahkan kolom satu dari kolom kesepuluh.",
          "Itulah sebabnya 0.27 berarti dua persepuluh dan tujuh ratus 27/100. A desimal adalah satu baradalah kolom, bukan dua angka yang digabung dengan titik. Untuk membandingkan desimal, berikan kedua jumlah angka desimal dan bandingkan dari kiri. 0.1 dan 0.09, tuladalah 0.10 dan 0.09: kolom kesepuluh berbunyi 1 melawan 0, jadi 0.1 lebih besar."
        ],
        "keyTerms": [
          "titik desimal",
          "persepuluh",
          "seratus",
          "angka desimal"
        ],
        "question": "Apa yang 7 berarti dalam 0.27?",
        "choices": [
          {
            "text": "7 seratus",
            "correct": true,
            "why": "Angka 7 dalam kolom kedua setelah titik desimal, yang menghitung seperseratus."
          },
          {
            "text": "7 persepuluh",
            "correct": false,
            "why": "Kolom kesepuluh adalah tempat pertama setelah titik dan memegang 2."
          },
          {
            "text": "7 satuan",
            "correct": false,
            "why": "Kolom yang di sebelah kiri dari titik desimal dan memegang 0."
          },
          {
            "text": "7 puluhan",
            "correct": false,
            "why": "Kolom puluhan adalah dua tempat ke kiri dari titik."
          }
        ],
        "why": "Tempat digit setelah titik desimal memberikan nilai: sepersepuluh pertama, seratusan kedua.",
        "rule": "Kolom ke kanan dari titik desimal menghitung sepersepuluh, seratus dan seterusnya, setiap sepersepuluh kolom sebelum itu.",
        "formula": {
          "notation": "0.27 = 2 persepuluh + 7 seratus = 27/100\n0.3 = 3/10 = 0.30\n0.1 = 0.10 > 0.09\n0.05 = 5/100",
          "meaning": "Kolom digit terakhir menentukan penyebut. Memberikan bilangan yang sama dari angka desimal memjajarkan kolom untuk perbandingan.",
          "example": "Membandingkan 0.1 dengan 0.09 sebagai 0.10 dan 0.09, Kolom kesepuluh telah 1 melawan 0, jadi 0.1 lebih besar."
        },
        "quickGo": {
          "prompt": "Yang mana lebih besar, 0.4 atau 0.38?",
          "choices": [
            {
              "text": "0.4",
              "correct": true,
              "why": "Tuladalah 0.4 sebagai 0.40. Kolom kesepuluh memiliki 4 melawan 3, jadi 0.4 lebih besar."
            },
            {
              "text": "0.38",
              "correct": false,
              "why": "38 tampak lebih besar dari empat, tapi angkanya ada di kolom yang berbeda."
            },
            {
              "text": "Mereka sama.",
              "correct": false,
              "why": "0.4 = 0.40, yang dua ratus lebih besar dari 0.38."
            },
            {
              "text": "Tidak dapat dibandingkan",
              "correct": false,
              "why": "Sejajarkan titik desimal, lalu bandingkan dari kiri."
            }
          ],
          "why": "Tempat digit setelah titik desimal memberikan nilai: sepersepuluh pertama, seratusan kedua."
        }
      },
      {
        "heading": "Nol pada akhir diam",
        "paragraphs": [
          "Sebuah nol di akhir dari desimal menghitung nol dari kolom dan mengubah apa-apa. 2.7, 2.70 dan 2.700 adalah angka yang sama. Nilai nol ekstra berguna ketika Anda memerlukan dua angka untuk menunjukkan jumlah yang sama dari angka desimal, seperti sebelum menambahkan atau mengurangi.",
          "Sebuah nol setelah titik desimal berbeda. adalah pemegang tempat yang memegang kolom terbuka. 0.05 nol mengisi kesepuluh kolom dan 5 hitungan keseratus, jadi 0.05 Lima ratus. 0.5 yang 5 hitung sepersepuluhan, yang sepuluh kali lebih besar."
        ],
        "keyTerms": [
          "angka desimal"
        ],
        "question": "Yang memiliki nilai yang sama sebagai 2.7?",
        "choices": [
          {
            "text": "2.70",
            "correct": true,
            "why": "Tambahan nol dalam kolom ke-ratusan dan jumlah bilangan nol perratus, jadi nilai tidak berubah."
          },
          {
            "text": "2.07",
            "correct": false,
            "why": "Di sini nol adalah pada kolom kesepuluh. 7 jumlah per ratus dan nilai jauh lebih kecil."
          },
          {
            "text": "27.0",
            "correct": false,
            "why": "Ini menggerakkan titik desimal satu tempat yang tepat, membuat angka sepuluh kali lebih besar."
          },
          {
            "text": "0.27",
            "correct": false,
            "why": "Ini adalah 27/100, yang jauh lebih kecil dari 2.7."
          }
        ],
        "why": "Sebuah nol di akhir dari desimal tidak menambahkan nilai; nol setelah titik ini berisi kolom kosong.",
        "rule": "Sebuah nol trailing dalam sebuah desimal tidak mengubah nilainya, sementara sebuah nol setelah titik desimal memegang kolom terbuka.",
        "formula": {
          "notation": "2.7 = 2.70 = 2.700\n0.05 = 5/100\n0.5 = 5/10 = 10 × 0.05\n4.2 = 4.20",
          "meaning": "Akhiran nol menunjukkan tempat kosong dan dapat ditambahkan atau dihapus dengan bebas. Nol dalam tidak dapat dihapus karena ini menetapkan nilai digit berikutnya.",
          "example": "Menuladalah 4.2 sebagai 4.20 menyetarakan kolom perseratusan sebelum mengurangkan 1.65, sehingga kolomnya cocok."
        },
        "quickGo": {
          "prompt": "Yang mana lebih besar, 0.08 atau 0.8?",
          "choices": [
            {
              "text": "0.8",
              "correct": true,
              "why": "Tuladalah saja sebagai 0.80 dan 0.08. Kolom kesepuluh memiliki 8 melawan 0, jadi 0.8 lebih besar."
            },
            {
              "text": "0.08",
              "correct": false,
              "why": "Delapan persepuluh lebih kecil dari delapan persepuluh. nol ekstra tidak membuat 0.08 lebih besar."
            },
            {
              "text": "Mereka sama.",
              "correct": false,
              "why": "0.8 = 0.80 = 80/100, sementara 0.08 = 8/100. Mereka berbeda dengan faktor sepuluh."
            },
            {
              "text": "Tidak dapat dibandingkan",
              "correct": false,
              "why": "Berikan dua angka desimal, kemudian bandingkan kolom kesepuluh dulu."
            }
          ],
          "why": "Sebuah nol di akhir dari desimal tidak menambahkan nilai; nol setelah titik ini berisi kolom kosong."
        }
      },
      {
        "heading": "Kalikan digit, lalu hitung kolom",
        "paragraphs": [
          "Untuk mengalikan dua desimal, pertama kali kali kalikan angka-angka tersebut seolah-olah angkanya tidak ada. lalu hitung jumlah angka desimal dalam dua faktor. hasil kali tersebut memiliki banyak angka desimal. sepersepuluh kali satu persepuluh memberikan seratus, jadi dua persepuluh kali tiga persepuluh adalah enam persepuluh, dan ini adalah enam persepuluh, dan ini adalah angka satu, dan ini adalah angka satu, satu, satu per sepuluh kali, dan satu, satu, satu, dua per sepuluh kali, dua per sepuluh kali, dan sepuluh kali, dan satu, dan sepuluh kali, dan ini adalah enam persepuluh, dan saya akan memberikan angka satu angka satu angka, dan saya akan membuat angka angka angka satu, dan saya akan menghasilkan angka angka angka angka angka satu, dan saya akan menghasilkan angka angka angka 0.06.",
          "Periksa ukuran hasil kali serta digit. Dikalikan dengan angka di bawah 1 mengambil bagian dari jumlah, sehingga hasil kalinya lebih kecil dari faktor lainnya. Dikalikan dengan angka di atas 1 lebih besar lagi. Cek ukuran ini menangkap titik desimal yang ditempatkan pada kolom yang salah."
        ],
        "keyTerms": [
          "hasil kali",
          "faktor"
        ],
        "question": "Apa 0.3 × 0.2?",
        "choices": [
          {
            "text": "0.06",
            "correct": true,
            "why": "3 × 2 = 6. Kedua faktor memiliki satu angka desimal, jadi jawabannya adalah dua: 0.06."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Ini hanya memiliki satu angka desimal 10 kali persepuluh memberikan seratus, jadi dua tempat yang dibutuhkan."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Ini mengabaikan angka desimal sepenuhnya. Kedua faktor berada di bawah satu, sehingga hasil kali berada di bawah satu."
          },
          {
            "text": "0.006",
            "correct": false,
            "why": "Ini memiliki tiga angka desimal. Hanya ada dua angka desimal secara total pada faktor-faktor."
          }
        ],
        "why": "Kalikan digitnya, lalu tambahkan angka desimal dari kedua faktor tersebut.",
        "rule": "Untuk mengalikan desimal, kalikan digit dan tempatkan titik desimal sehingga hasil kali memiliki jumlah total angka desimal pada kedua faktor tersebut.",
        "formula": {
          "notation": "0.4 × 0.3:\n4 × 3 = 12\n1 + 1 = 2 angka desimal\n0.4 × 0.3 = 0.12\n0.5 × 0.6 = 0.30 = 0.3",
          "meaning": "Angka-angka dikalikan dengan bilangan utuh. Tanda desimal dari faktor-faktor menambahkan untuk memberikan angka desimal dari hasil kali.",
          "example": "Nought titik empat dixought titik tiga adalah 0.12. Ini lebih kecil dari 0.4, sebagai mengambil tiga persepuluh dari jumlah harus."
        },
        "quickGo": {
          "prompt": "Apa 0.2 × 0.4?",
          "choices": [
            {
              "text": "0.08",
              "correct": true,
              "why": "2 × 4 = 8, dan ada dua angka desimal secara total, jadi jawabannya adalah 0.08."
            },
            {
              "text": "0.8",
              "correct": false,
              "why": "Ini hanya memiliki satu angka desimal dua faktor masing-masing dengan satu tempat memberikan dua tempat dalam hasil kali."
            },
            {
              "text": "0.008",
              "correct": false,
              "why": "Ini memiliki tiga angka desimal, satu terlalu banyak."
            },
            {
              "text": "8",
              "correct": false,
              "why": "Kedua faktor itu di bawah satu, maka hasil kali mereka harus lebih kecil dari keduanya."
            }
          ],
          "why": "Kalikan digitnya, lalu tambahkan angka desimal dari kedua faktor tersebut."
        }
      },
      {
        "heading": "Beberapa pecahan tidak diakhiri",
        "paragraphs": [
          "Definisi berhenti adalah berakhir. 3/8 = 0.375 Dibagi 1 oleh 3 dan sisanya adalah 1 di setiap langkah, sehingga digit 3 berulang untuk selamanya: 1/3 = 0.333. A desimal yang berulang blok untuk selamanya diulang. 1 keenam adalah 0.1666. dan yang ketujuh adalah 0.142857142857., dimana blok 142857 Ulangi.",
          "Apakah pecahan bergantung pada penyebut setelah menyederhanakan. Pengakhiran desimal dapat dituladalah lebih dari 10, 100 atau 1000, dan angka-angka itu hanya dibangun dari faktor-faktor prima 2 dan 5. Jadi pecahan dalam bentuk sederhana berakhir hanya ketika penyebut tidak memiliki faktor prima selain 2 atau 5. Denominator 12 memiliki faktor 3, jadi 5/12 rekursi."
        ],
        "keyTerms": [
          "berakhir",
          "berulang",
          "faktor prima",
          "penyebut"
        ],
        "question": "Bagian mana yang memiliki desimal berakhir?",
        "choices": [
          {
            "text": "3/8",
            "correct": true,
            "why": "8 = 2 × 2 × 2 hanya memiliki faktor prima 2, jadi 3/8 berakhir: itu 0.375."
          },
          {
            "text": "1/3",
            "correct": false,
            "why": "Denominator 3 tidak dibangun dari 2s dan 5s. Yang ketiga adalah 0.333. dan demi (rombongan) yang melarang dengan sebenar-benarnya (dari perbuatan-perbuatan maksiat),"
          },
          {
            "text": "5/12",
            "correct": false,
            "why": "12 = 2 × 2 × 3 mengandung sebuah faktor 3, Jadi divisi tidak pernah mencapai sisa nol."
          },
          {
            "text": "2/7",
            "correct": false,
            "why": "Denominator 7 juga tidak 2 tak ada 5, sehingga desimal berulang blok 285714."
          }
        ],
        "why": "Sebuah pecahan dalam bentuk sederhana berakhir hanya jika penyebut tidak memiliki faktor prima kecuali 2 dan 5.",
        "rule": "Sebuah pecahan diakhiri sebagai desimal hanya ketika penyebut sederhananya berisi tidak ada faktor prima kecuali 2 dan 5; Jika tidak, itu kambuh.",
        "formula": {
          "notation": "3/8 = 0.375 (8 = 2^3)\n5/12 = 0.41666. (12 = 2^2 × 3)\n1/7 = 0.142857142857.",
          "meaning": "Faktor utama penyebut menentukan apakah desimal berhenti. Faktor selain dari 2 atau 5 paksa digit untuk siklus.",
          "example": "Delapan dibangun hanya dari 2s, jadi 3/8 berhenti setelah tiga angka desimal. 12 memiliki faktor 3, jadi 5/12 ulangi digit 6."
        },
        "quickGo": {
          "prompt": "Pecahan mana yang muncul kembali sebagai desimal?",
          "choices": [
            {
              "text": "2/9",
              "correct": true,
              "why": "9 = 3 × 3 memiliki faktor prima selain dari 2 atau 5, jadi desimal diulang: 0.222."
            },
            {
              "text": "1/4",
              "correct": false,
              "why": "4 = 2 × 2, jadi 1/4 berakhir pada 0.25."
            },
            {
              "text": "7/20",
              "correct": false,
              "why": "20 = 2 × 2 × 5, jadi 7/20 berakhir pada 0.35."
            },
            {
              "text": "3/16",
              "correct": false,
              "why": "16 = 2 × 2 × 2 × 2, jadi 3/16 berakhir pada 0.1875."
            }
          ],
          "why": "Sebuah pecahan dalam bentuk sederhana berakhir hanya jika penyebut tidak memiliki faktor prima kecuali 2 dan 5."
        }
      },
      {
        "heading": "Definisi berulang dapat menjadi pecahan",
        "paragraphs": [
          "Dekade desimal berulang masih merupakan angka rasional, yang berarti dapat dituladalah sebagai satu integer dibagi dengan yang lain. Mari x = 0.272727. Blok pengulangan memiliki dua digit, jadi kalikan dengan 100 untuk memindahkan titik melewati satu blok: 100x = 27.272727. X mengurangi menghapus ekor berulang: 99x = 27, jadi x = 27/99 = 3/11.",
          "Penandanya adalah 10 dinaikkan ke panjang blok pengulangan. Ketika hanya bagian dari pengulangan desimal, geser dengan panjang blok dan dengan bagian yang tidak berulang, maka kurangi. 0.41666., 100x − 10x = 90x = 37.5, Jadi pecahannya memiliki pembilang 375 dan penyebut 900, yang menyederhanakan untuk 5/12. Argumen yang sama menunjukkan bahwa 0.999. sama dengan 1 Tepat."
        ],
        "keyTerms": [
          "desimal berulang",
          "rasional",
          "pembilang"
        ],
        "question": "Apa 0.444. Sebagai pecahan dalam bentuk sederhana?",
        "choices": [
          {
            "text": "4/9",
            "correct": true,
            "why": "Biarkan x = 0.444. Lalu 10x − x = 9x = 4, jadi x = 4/9."
          },
          {
            "text": "4/10",
            "correct": false,
            "why": "4/10 = 0.4 berhenti setelah satu digit. tidak termasuk tak berujung 4s."
          },
          {
            "text": "44/100",
            "correct": false,
            "why": "44/100 = 0.44 juga berhenti. desimal berulang tidak pernah berakhir."
          },
          {
            "text": "4/99",
            "correct": false,
            "why": "Ini berasal dari 99x = 4, yang menggunakan 100x. A blok satu digit dihapus dengan mengalikan dengan 10, Jadi penyebutnya. 9."
          }
        ],
        "why": "Dikali-kalikan oleh 10 garis-garadalah ekor mengulangi, jadi mengurangi menghapus itu dan daun 9x = 4.",
        "rule": "Kalikan desimal berulang dengan 10 yang dinaikkan ke panjang blok pengulangan, kurangi yang asli, dan pecahkan untuk pecahan.",
        "formula": {
          "notation": "x = 0.272727.\n100x = 27.272727.\n99x = 27\nx = 27/99 = 3/11\n0.999.: 10x − x = 9x = 9, jadi x = 1",
          "meaning": "Dua salinan memiliki ekor yang sama berulang setelah titik desimal, jadi pengurangan menghapusnya. Panjang blok menset kekuatan sepuluh.",
          "example": "Untuk 0.41666., 100x − 10x = 90x = 37.5, jadi x = 375/900 = 5/12. Hal ini kurang dari satu dan dekat dengan 0.4."
        },
        "quickGo": {
          "prompt": "Tuladalah 0.181818. sebagai pecahan dalam bentuk sederhana.",
          "choices": [
            {
              "text": "2/11",
              "correct": true,
              "why": "Blok 18 memiliki dua digit, jadi 100x − x = 99x = 18. Jadi x = 18/99 = 2/11."
            },
            {
              "text": "18/100",
              "correct": false,
              "why": "Ini 0.18 Dan berhenti. 99."
            },
            {
              "text": "9/50",
              "correct": false,
              "why": "Ini sama dengan 18/100 = 0.18, yang berhenti dan tidak nilai yang berulang."
            },
            {
              "text": "18/999",
              "correct": false,
              "why": "Ini memiliki tiga 9s, yang akan cocok dengan blok berulang tiga digit. Di sini blok memiliki dua digit, jadi penyebut adalah 99."
            }
          ],
          "why": "Dikali-kalikan oleh 10 garis-garadalah ekor mengulangi, jadi mengurangi menghapus itu dan daun 9x = 4."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda membaca dan membandingkan kolom desimal pada kedua sisi titik?",
      "Bisa kau jelaskan kenapa titik nolnya diam tapi inti nolnya tidak?",
      "Dapatkah Anda mengalikan desimal dan memeriksa ukuran jawabannya?",
      "Dapatkah Anda menentukan apakah pecahan diakhiri dari penyebutnya?",
      "Dapatkah Anda menjelaskan apa yang membuat desimal berulang?",
      "Dapatkah Anda mengubah desimal berulang menjadi pecahan?"
    ]
  },
  "percentages": {
    "hook": "Dua toko kedua iklan 15% salah satu dari yang hilang £40 item dan yang lain dari a £400 item. persentasenya sama, tapi tabungannya tidak. mengapa persentase yang sama memberikan dua jumlah yang berbeda?",
    "why": "Satu persen adalah satuan tetap: seratus persen dari keseluruhan. Satuan bersama membuat persentase yang sebanding bahkan ketika keseluruhannya berbeda. Mengubah antar pecahan, desimal dan persentase menggunakan nilai yang sama dalam notasi yang berbeda. Menemukan persentase dari jumlah dan membalikkan perubahan persentase keduanya menggunakan sebuah pengali.",
    "sections": [
      {
        "heading": "Persen adalah pembagian yang dihitung dalam seperseratus",
        "paragraphs": [
          "Kata-kata persen berarti dari seratus. Persentase menuladalah saham dengan penyebut 100, jadi 15% Berarti lima belas per ratus. sama dengan pecahan 15/100 dan desimal 0.15. Seluruh adalah apa pun persentase yang bertindak pada: kelas, harga atau total tes. Persentase yang sama dari berbagai rangsang memberikan jumlah yang berbeda.",
          "Pecahan berubah ke persentase dengan menskalakan ke sebuah penyebut 100 atau mengalikan dengan 100. Tiga perempat 75 seratus, jadi 75%. A share dari sebuah grup tidak dapat melebihi 100%, tetapi kuantitas dapat tumbuh lebih dari 100%: a harga naik ke 120% dari nilai lamanya adalah 1.2 dikalikan harga lama. Persentase dibawah 1 kecil, bukan nol; 0.5% dari 400 adalah 2, karena 0.005 × 400 = 2."
        ],
        "keyTerms": [
          "persentase",
          "persen",
          "penyebut"
        ],
        "question": "Apa 15% sebagai desimal?",
        "choices": [
          {
            "text": "0.15",
            "correct": true,
            "why": "Lima belas persen adalah lima belas per seratus, dan membagi 15 oleh 100 memberi 0.15."
          },
          {
            "text": "0.015",
            "correct": false,
            "why": "Ini membagi dengan 1000. Persen berarti seperseratus, jadi bagi dengan 100."
          },
          {
            "text": "1.5",
            "correct": false,
            "why": "Ini membagi dengan 10. Lima belas ratus lebih kecil dari satu."
          },
          {
            "text": "150",
            "correct": false,
            "why": "Kali ini berlipat ganda 15 oleh 10 bukannya membagi dengan 100. Lima belas persen adalah 0.15."
          }
        ],
        "why": "Persen berarti dari seratus, jadi 15% adalah 15/100 = 0.15.",
        "rule": "Persentase adalah bagian dari 100, sehingga mengubah ke pecahan atas 100 atau desimal dibagi dengan 100.",
        "formula": {
          "notation": "15% = 15/100 = 0.15\n85% = 85/100 = 17/20 = 0.85\n3/4 = 75%\n0.5% = 0.005; 0.005 × 400 = 2",
          "meaning": "Denominator 100 tetap untuk persentase. Sederhana 85/100 dengan membagi dengan 5 memberi 17/20 tanpa mengubah bagian.",
          "example": "85 persen sama dengan 85.000. Yang dipermudah menjadi 17-20 dan sama dengan 0.85 sebagai desimal."
        },
        "quickGo": {
          "prompt": "Tuladalah 0.32 sebagai persentase.",
          "choices": [
            {
              "text": "32%",
              "correct": true,
              "why": "Kalikan 0.32 oleh 100 untuk mendapatkan 32%. 32 persen."
            },
            {
              "text": "3.2%",
              "correct": false,
              "why": "Ini dikalikan dengan 10 bukan 100. Tiga koma dua persen adalah 0.032."
            },
            {
              "text": "320%",
              "correct": false,
              "why": "Ini dikalikan dengan 1000. 350 persen itu 3.2, tidak 0.32."
            },
            {
              "text": "0.32%",
              "correct": false,
              "why": "Ini menyisakan desimal tidak berubah. desimal menjadi persentase setelah dikalikan dengan 100."
            }
          ],
          "why": "Persen berarti dari seratus, jadi 15% adalah 15/100 = 0.15."
        }
      },
      {
        "heading": "Persentase dari sebuah jumlah adalah perkalian",
        "paragraphs": [
          "Untuk menemukan persentase dari sebuah jumlah, mengubah persentase menjadi desimal dan kalikan. 15 persen dari empat puluh adalah 0.15 × 40 = 6. Penanda 0.15 berarti 15 per seratus, jadi perhitungannya mengambil bagian dari jumlah itu. 10 persen adalah sepersepuluh, yang memberikan perkiraan cepat sebelum atau sesudah perhitungan.",
          "Persentase juga dapat dibagi menjadi bagian yang mudah. 15% dari 40, temukan 10% = 4 dan 5% = 2, lalu tambahkan 4 + 2 = 6. Pembagiannya berhasil karena 15% adalah 10% tambah 5%. Ketika membandingkan persentase dari keseluruhan yang berbeda, ubah setiap ke jumlah menggunakan dasarnya sendiri; persentase yang lebih kecil dari keseluruhan yang lebih besar dapat lebih."
        ],
        "keyTerms": [
          "persentase",
          "desimal"
        ],
        "question": "Apa 15% dari 40?",
        "choices": [
          {
            "text": "6",
            "correct": true,
            "why": "0.15 × 40 = 6. Juga 10% dari 40 adalah 4 dan 5% adalah 2, memberikan 4 + 2 = 6."
          },
          {
            "text": "60",
            "correct": false,
            "why": "Ini adalah sepuluh kali terlalu besar, seolah-olah 15% adalah 1.5. Lima belas per ratus 40 adalah 6."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Ini dibagi dengan 100 daripada mengalikan dengan 0.15. Periksa dengan metode split: 4 + 2 = 6."
          },
          {
            "text": "4",
            "correct": false,
            "why": "Ini hanya 10% dari 40. Sisa 5% tambah lagi 2, memberikan 6."
          }
        ],
        "why": "Lima belas per ratus 40 adalah 0.15 × 40 = 6, dan cek split 4 + 2 juga memberikan 6.",
        "rule": "Sepersen dari sebuah jumlah ditemukan dengan mengalikan jumlah dengan persentase dituladalah sebagai desimal.",
        "formula": {
          "notation": "15% dari 40 = 0.15 × 40 = 6\n10% dari 40 = 4; 5% dari 40 = 2\n4 + 2 = 6\n30% dari 80 = 3 × 8 = 24",
          "meaning": "Pengganda desimal melakukan pembagian dalam satu langkah. Memisahkan persentase ke 10% dan 5% memberikan cek kalkulator bebas.",
          "example": "Untuk 30% dari 80, sepuluh persen adalah 8 dan tiga dari bagian-bagian membuat 24. Penanda desimal 0.3 × 80 memberikan hal yang sama 24."
        },
        "quickGo": {
          "prompt": "Apa 35% dari 60?",
          "choices": [
            {
              "text": "21",
              "correct": true,
              "why": "10% dari 60 adalah 6, 30% adalah 18 dan 5% adalah 3, jadi 18 + 3 = 21. Juga 0.35 × 60 = 21."
            },
            {
              "text": "24",
              "correct": false,
              "why": "Ini 40% dari 60. 35 persen kebutuhan 18 + 3 = 21."
            },
            {
              "text": "19",
              "correct": false,
              "why": "Periksa split: 30% adalah 18 dan 5% adalah 3, Jadi totalnya adalah 21, tidak 19."
            },
            {
              "text": "3.5",
              "correct": false,
              "why": "Ini memindahkan titik desimal secara salah. 60 kali 0.35 adalah 21."
            }
          ],
          "why": "Lima belas per ratus 40 adalah 0.15 × 40 = 6, dan cek split 4 + 2 juga memberikan 6."
        }
      },
      {
        "heading": "Perubahan adalah pengganda, jadi sebaliknya dengan membagi",
        "paragraphs": [
          "Kenaikan 20% mengalikan dengan 1.2. Penurunan 20% mengalikan dengan 0.8. Perubahan berturut-turut mengalikan penggandanya, jadi kenaikan 20% lalu penurunan 20% memberi 1.2 × 0.8 = 0.96. Nilai akhirnya 96% dari nilai awal, tidak sama dengan nilai awal, karena persentase kedua bekerja pada jumlah yang baru.",
          "Pertanyaan persentase terbalik bekerja mundur. Jika sebuah mantel membutuhkan biaya £48 sesudah 20% Diskon, £48 adalah 80% dari harga asli, jadi asli × 0.8 = 48 dan asli = 48 ÷ 0.8 = 60. Menambah 20% ke £48 memberi £57.60, yang salah karena diskon diambil dari asli, bukan dari harga penjualan."
        ],
        "keyTerms": [
          "persentase terbalik"
        ],
        "question": "Harga naik oleh 20% dan kemudian jatuh oleh 20%. Berapa harga akhir dibandingkan dengan awalnya?",
        "choices": [
          {
            "text": "96% awal",
            "correct": true,
            "why": "Penanda adalah 1.2 dan 0.8, dan 1.2 × 0.8 = 0.96, Jadi harga akhirnya adalah 96% dari awal."
          },
          {
            "text": "Sama seperti awal",
            "correct": false,
            "why": "Perubahan tidak dibatalkan karena jatuh diambil dari harga yang naik. Pengadaan memberikan 0.96, tidak 1."
          },
          {
            "text": "104% awal",
            "correct": false,
            "why": "Ini menambahkan 20% dan 20% Perubahan sukses berlipat ganda: 1.2 × 0.8 = 0.96."
          },
          {
            "text": "40% awal",
            "correct": false,
            "why": "Pengkurangan 80% dari 100% Seolah-olah perubahan ditambahkan. Kalikan penggandanya sebagai gantinya."
          }
        ],
        "why": "Dua perkalian berturut-turut adalah 1.2 dan 0.8, dan hasil kali mereka 0.96.",
        "rule": "Perubahan persentase adalah perubahan berlipat ganda, berturut-turut, dan membalikkan perubahan yang dibagi oleh penggandanya.",
        "formula": {
          "notation": "peningkatan 20%: × 1.20\nmenurun 20%: × 0.80\n1.20 × 0.80 = 0.96 → 96% awal\n40 → 48 → 38.40\nMundur: asli = 48 ÷ 0.8 = 60",
          "meaning": "Setiap perubahan persentase diterapkan pada jumlah saat itu, sehingga penambahnya berlipat ganda.",
          "example": "£40 naik 20% ke £48, kemudian jatuh oleh 20% ke £38.40. Untuk membatalkan 20% Diskon dari £48, bagi dengan 0.8 untuk mendapatkan £60."
        },
        "quickGo": {
          "prompt": "Setelah 20% Diskon biaya mantel £64. Apa harga aslinya?",
          "choices": [
            {
              "text": "£80",
              "correct": true,
              "why": "£64 adalah 80% Dari aslinya. 64 oleh 0.8 untuk mendapatkan 80, dan periksa 80 × 0.8 = 64."
            },
            {
              "text": "£76.80",
              "correct": false,
              "why": "Ini menambahkan 20% dari £64 ke £64. Diskonnya berasal dari yang asli, jadi bagilah dengan 0.8 Sebaliknya."
            },
            {
              "text": "£84",
              "correct": false,
              "why": "Ini menambahkan £20 Daripada membalikkan persentasenya. Perkalian harus dibagi."
            },
            {
              "text": "£51.20",
              "correct": false,
              "why": "Kali ini berlipat ganda £64 oleh 0.8 Bukannya membagi harga penjualan sudah 80% dari yang asli."
            }
          ],
          "why": "Dua perkalian berturut-turut adalah 1.2 dan 0.8, dan hasil kali mereka 0.96."
        }
      }
    ],
    "summary": [
      "Bisa kau jelaskan berapa persen bagian dari saham?",
      "Dapatkah Anda mengubah persentase menjadi desimal atau perkalian?",
      "Dapatkah Anda menemukan persentase dari jumlah menggunakan penambah dan cek split?",
      "Dapatkah Anda menggabungkan perubahan persentase dan membalikkan perubahan persentase?"
    ]
  }
};
