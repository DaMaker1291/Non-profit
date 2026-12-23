import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "simultaneous",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, aljabar: persamaan linear simultan, eliminasi, substitusi, dan interpretasi grafik",
    "level": "Tahap Kunci 3 hingga GCSE",
    "note": "Cakupan dirujuk terhadap konten subjek matematika GCSE yang diterbitkan. Semua penjelasan, contoh, latihan, penilaian, dan transfer harga tiket adalah asli. Tidak ada spesifikasi, buku teks, atau teks ujian yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Jelaskan mengapa satu persamaan linear dengan dua bilangan tak diketahui tidak menentukan satu pasang nilai tunggal.",
      "evidence": "Pembelajar menyatakan bahwa x + y = 10 memiliki banyak pasangan tak terhingga, memberikan setidaknya dua contoh, dan menjelaskan bahwa persamaan independen kedua diperlukan untuk menetapkan satu pasangan."
    },
    {
      "statement": "Selesaikan sepasang persamaan simultan dengan eliminasi, termasuk saat pengali diperlukan terlebih dahulu.",
      "evidence": "Pembelajar menyelesaikan 2x + 3y = 12 dan 4x − 3y = 6 dengan menjumlahkan untuk mengeliminasi y, memperoleh x = 3 dan y = 2, serta memeriksa kedua persamaan asli."
    },
    {
      "statement": "Selesaikan sepasang persamaan simultan dengan substitusi ketika satu persamaan sudah dalam bentuk y = ... .",
      "evidence": "Pembelajar mensubstitusikan y = 2x + 1 ke dalam 3x + 2y = 16, menyelesaikan 7x + 2 = 16 untuk mendapatkan x = 2, dan mensubstitusikan balik untuk mendapatkan y = 5."
    },
    {
      "statement": "Interpretasikan solusi secara grafis dan bedakan satu solusi dari tidak ada solusi atau solusi tak terhingga banyaknya.",
      "evidence": "Pembelajar menjelaskan bahwa solusi adalah perpotongan dua garis, bahwa garis sejajar tidak menghasilkan solusi, dan bahwa dua salinan garis yang sama menghasilkan solusi tak terhingga banyaknya."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Selesaikan 2x + 5 = 17, dengan menunjukkan setiap operasi invers.",
        "answer": "Kurangi 5 dari kedua sisi untuk mendapatkan 2x = 12, lalu bagi dengan 2 untuk mendapatkan x = 6. Operasi yang sama diterapkan pada kedua sisi agar persamaan tetap seimbang.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Jika y = 3x + 2 dan x = 4, berapakah y?",
        "answer": "Substitusikan 4 untuk x: y = 3 × 4 + 2 = 14. Ekspresi memberikan y secara langsung setelah x diketahui.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Apa arti dua persamaan yang independen?",
        "answer": "Artinya, tidak ada persamaan yang dapat diperoleh dari persamaan lain dengan cara menyusun ulang atau mengalikan. Dua persamaan independen memberikan informasi yang berbeda, itulah sebabnya bersama-sama keduanya dapat menetapkan dua nilai tak diketahui.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah bioskop menjual tiket dewasa seharga £9 dan tiket anak-anak seharga £5. Suatu malam 40 tiket terjual dan totalnya adalah £260. Berapa banyak tiket dewasa dan anak-anak yang terjual?",
    "why": "Dua kondisi sering kali membatasi jumlah yang sama. Satu persamaan linear dengan dua nilai tak diketahui memiliki banyak pasangan, tetapi dua persamaan independen dapat menetapkan satu pasangan tunggal: grafik mereka berpotongan di solusi, dan eliminasi atau substitusi menemukannya secara aljabar."
  },
  "explanation": [
    {
      "heading": "Satu persamaan adalah hubungan, bukan nilai",
      "paragraphs": [
        "Persamaan seperti x + y = 10 berlaku untuk banyak pasangan. (1, 9), (4, 6), dan (10, 0) semuanya berhasil. Persamaan ini menetapkan hubungan, bukan satu pasangan saja. Persamaan kedua menambahkan hubungan lain. Dengan x − y = 4, hanya (7, 3) yang memenuhi keduanya. Persamaan-persamaan tersebut bersifat independen jika yang satu tidak dapat diubah menjadi yang lain. Jika persamaan kedua adalah 2x + 2y = 20, itu akan mengulangi persamaan pertama.",
        "Grafik menunjukkan berapa banyak solusi yang ada. Setiap persamaan linear adalah garis lurus. Setiap titik pada garis tersebut adalah pasangan yang memenuhinya. Solusi terletak pada kedua garis, jadi itu adalah titik potongnya. Dua garis yang tidak sejajar berpotongan satu kali. Garis sejajar tidak pernah berpotongan. Garis yang sama dua kali berpotongan di mana-mana. Aljabar dan gambar harus sesuai. Jika tidak, salah satu dari mereka salah.",
        "Solusi adalah pasangan nilai, bukan dua jawaban terpisah. Pasangan baru lengkap jika kedua nilai memenuhi kedua persamaan. Memeriksa satu persamaan tidaklah cukup. Sebuah pasangan bisa memenuhi satu garis tetapi tidak memenuhi garis lainnya. Substitusikan kedua nilai ke dalam kedua persamaan asli. Keduanya harus benar."
      ],
      "taught": {
        "paragraphs": [
          "Persamaan seperti x + y = 10 berlaku untuk banyak pasangan: (1, 9), (4, 6) dan (10, 0) semuanya berhasil. Ini menetapkan sebuah hubungan, bukan hanya satu pasangan. Persamaan kedua menambahkan hubungan lain: dengan x − y = 4, hanya (7, 3) yang memenuhi keduanya. Dua persamaan yang harus berlaku bersamaan adalah persamaan linear simultan; persamaan tersebut independen jika satu tidak dapat disusun ulang menjadi yang lain, sedangkan 2x + 2y = 20 hanyalah pengulangan dari yang pertama.",
          "Pada grafik, setiap persamaan linear adalah garis lurus, dan setiap titik di atasnya adalah pasangan yang memenuhi. Solusi terletak pada kedua garis, jadi itu adalah titik potong keduanya. Dua garis yang tidak sejajar berpotongan satu kali, garis sejajar tidak pernah berpotongan, dan garis yang sama berpotongan di mana-mana. Solusi adalah sepasang nilai, jadi kedua nilai harus diperiksa dalam kedua persamaan asli."
        ],
        "keyTerms": [
          "persamaan linear simultan",
          "independen",
          "solusi"
        ],
        "question": "Berapa banyak solusi yang dimiliki x + y = 10 jika berdiri sendiri?",
        "choices": [
          {
            "text": "Pasangan tak terhingga banyaknya.",
            "correct": true,
            "why": "Setiap pasangan yang berjumlah 10 berhasil, seperti (1, 9), (4, 6) dan (10, 0), jadi ada tak terhingga banyaknya pasangan."
          },
          {
            "text": "Tepat satu pasangan.",
            "correct": false,
            "why": "Banyak pasangan yang berjumlah 10, contohnya (1, 9) dan (4, 6). Satu persamaan saja tidak menetapkan satu pasangan tunggal."
          },
          {
            "text": "Tidak ada.",
            "correct": false,
            "why": "Pasangan seperti (1, 9) dan (4, 6) memenuhi x + y = 10, jadi solusinya ada."
          },
          {
            "text": "Tepat dua pasangan.",
            "correct": false,
            "why": "Ada jauh lebih dari dua. Misalnya (0, 10), (5, 5) dan (10, 0) semuanya berhasil."
          }
        ],
        "why": "Banyak pasangan yang berjumlah 10, seperti (1, 9), (4, 6) dan (10, 0), jadi satu persamaan linear memiliki solusi tak terhingga banyaknya.",
        "rule": "Satu persamaan linear dengan dua variabel memiliki tak terhingga banyaknya pasangan; dua persamaan linear independen dapat menentukan satu pasangan tunggal.",
        "formula": {
          "notation": "x + y = 10: (1, 9), (4, 6), (10, 0) semuanya berhasil\ntambahkan x − y = 4:\ntambah: 2x = 14 → x = 7\n7 + y = 10 → y = 3\ncek: 7 − 3 = 4 ✓",
          "meaning": "Setiap persamaan linear adalah garis dari pasangan-pasangan. Menambahkan persamaan independen kedua memilih satu titik di mana kedua garis bertemu.",
          "example": "Persamaan x + y = 10 dan x − y = 4 memberikan (7, 3). Cek keduanya: 7 + 3 = 10 dan 7 − 3 = 4, jadi pasangan tersebut memenuhi kedua hubungan."
        },
        "quickGo": {
          "prompt": "Berapa banyak solusi yang dimiliki 2x + 2y = 20 jika berdiri sendiri?",
          "choices": [
            {
              "text": "Pasangan tak terhingga banyaknya.",
              "correct": true,
              "why": "Membagi dengan 2 memberikan x + y = 10, jadi setiap pasangan yang berjumlah 10 berhasil, seperti (0, 10) atau (5, 5)."
            },
            {
              "text": "Tepat satu pasangan.",
              "correct": false,
              "why": "Banyak pasangan yang berhasil, contohnya (0, 10) dan (5, 5). Satu persamaan memberikan sebuah hubungan, bukan pasangan tunggal."
            },
            {
              "text": "Tidak ada.",
              "correct": false,
              "why": "Pasangan seperti (0, 10) memenuhi 2x + 2y = 20, jadi solusinya ada."
            },
            {
              "text": "Tepat dua pasangan.",
              "correct": false,
              "why": "Ada tak terhingga banyaknya pasangan, karena 2x + 2y = 20 sama dengan x + y = 10."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Eliminasi menghilangkan satu variabel dengan menggabungkan persamaan",
      "paragraphs": [
        "Menambahkan jumlah yang sama pada kedua sisi menjaga persamaan tetap benar. Dua persamaan yang benar dapat dijumlahkan sisi demi sisi. Hasilnya adalah persamaan benar lainnya. Ketika satu variabel memiliki koefisien yang sama dan berlawanan, variabel tersebut hilang. Contoh: 2x + 3y = 12 dan 4x − 3y = 6. Penjumlahan menghasilkan 6x = 18, jadi x = 3. Suku y hilang karena +3y dan −3y menghasilkan nol.",
        "Setelah satu variabel diketahui, substitusikan ke dalam salah satu persamaan. Masukkan x = 3 ke dalam 2x + 3y = 12. Anda mendapatkan 6 + 3y = 12. Jadi 3y = 6 dan y = 2. Periksa pada persamaan lainnya: 12 − 6 = 6, yang benar. Pasangan (3, 2) memenuhi keduanya, jadi itulah penyelesaiannya.",
        "Jika koefisien tidak cocok, kalikan satu atau kedua persamaan. Contoh: 3x + 2y = 16 dan x + y = 6. Mengalikan yang kedua dengan 2 menghasilkan 2x + 2y = 12. Mengurangi itu dari yang pertama menghasilkan x = 4. Substitusi balik kemudian memberikan y = 2. Kalikan seluruh persamaan, bukan satu suku saja."
      ],
      "taught": {
        "paragraphs": [
          "Menambahkan jumlah yang sama ke kedua ruas membuat persamaan tetap benar, dan dua persamaan yang benar dapat dijumlahkan ruas demi ruas. Jika salah satu variabel yang belum diketahui memiliki koefisien yang sama besar tetapi berlawanan tanda, variabel itu saling menghapus: 2x + 3y = 12 ditambah 4x − 3y = 6 menghasilkan 6x = 18, sehingga x = 3. Substitusikan x = 3 ke salah satu persamaan: 6 + 3y = 12 menghasilkan 3y = 6 dan y = 2. Periksa (3, 2) pada persamaan kedua: 12 − 6 = 6.",
          "Jika koefisiennya tidak sama, gunakan eliminasi setelah mengalikan salah satu atau kedua persamaan. Untuk 3x + 2y = 16 dan x + y = 6, menggandakan persamaan kedua menghasilkan 2x + 2y = 12; mengurangkannya dari persamaan pertama menghasilkan x = 4, lalu substitusi balik menghasilkan y = 2. Kalikan seluruh persamaan, bukan hanya satu suku."
        ],
        "keyTerms": [
          "eliminasi",
          "koefisien",
          "substitusi"
        ],
        "question": "Selesaikan 2x + 3y = 12 dan 4x − 3y = 6.",
        "choices": [
          {
            "text": "x = 3, y = 2",
            "correct": true,
            "why": "Menjumlahkan keduanya menghasilkan 6x = 18, sehingga x = 3. Substitusi menghasilkan 6 + 3y = 12, sehingga y = 2."
          },
          {
            "text": "x = 2, y = 3",
            "correct": false,
            "why": "Nilai x dan y tertukar. Menjumlahkan keduanya menghasilkan 6x = 18, sehingga x = 3, lalu y = 2."
          },
          {
            "text": "x = 3, y = 6",
            "correct": false,
            "why": "Ini lupa membagi 6 dengan 3. Dari 6 + 3y = 12, 3y = 6 menghasilkan y = 2."
          },
          {
            "text": "x = 2, y = 2",
            "correct": false,
            "why": "Menjumlahkan keduanya menghasilkan 6x = 18, bukan 12, sehingga x = 3. Lalu y = 2, menghasilkan (3, 2)."
          }
        ],
        "why": "Menjumlahkan kedua persamaan menghapus 3y: 6x = 18, sehingga x = 3. Lalu 6 + 3y = 12 menghasilkan y = 2.",
        "rule": "Untuk mengeliminasi variabel yang belum diketahui, jumlahkan kedua persamaan jika koefisiennya sama besar dan berlawanan tanda, kurangkan jika koefisiennya sama, dan kalikan salah satu persamaan terlebih dahulu jika koefisiennya berbeda.",
        "formula": {
          "notation": "2x + 3y = 12\n4x − 3y = 6\njumlahkan: 6x = 18 → x = 3\nsubstitusi: 6 + 3y = 12 → 3y = 6 → y = 2\nperiksa: 4(3) − 3(2) = 6 ✓",
          "meaning": "Menjumlahkan atau mengurangkan kedua persamaan menghapus salah satu variabel yang belum diketahui. Substitusi balik ke persamaan awal kemudian menemukan nilai lainnya.",
          "example": "Untuk 3x + 2y = 16 dan x + y = 6, menggandakan persamaan kedua menghasilkan 2x + 2y = 12. Mengurangkannya dari persamaan pertama menyisakan x = 4, lalu 4 + y = 6 menghasilkan y = 2."
        },
        "quickGo": {
          "prompt": "Selesaikan 2x + 3y = 19 dan 4x − 3y = 11.",
          "choices": [
            {
              "text": "x = 5, y = 3",
              "correct": true,
              "why": "Menjumlahkan keduanya menghapus 3y: 6x = 30, sehingga x = 5. Lalu 10 + 3y = 19 menghasilkan 3y = 9, sehingga y = 3."
            },
            {
              "text": "x = 3, y = 5",
              "correct": false,
              "why": "Periksa kedua persamaan: 2(3) + 3(5) = 21, bukan 19. Menjumlahkan keduanya menghasilkan x = 5, lalu y = 3."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Dengan x = 5, 10 + 3y = 19 menghasilkan 3y = 9, sehingga y = 3, bukan 2."
            },
            {
              "text": "x = 6, y = 3",
              "correct": false,
              "why": "Menjumlahkan keduanya menghasilkan 6x = 30, sehingga x = 5, bukan 6. Lalu y = 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Substitusi menggunakan satu persamaan untuk menyatakan bilangan yang tidak diketahui",
      "paragraphs": [
        "Ketika satu persamaan menyatakan y = ..., substitusi sering kali lebih cepat. Ambil y = 2x + 1 dan 3x + 2y = 16. Ganti y pada persamaan kedua dengan 2x + 1. Itu memberikan 3x + 2(2x + 1) = 16. Jabarkan: 3x + 4x + 2 = 16. Jadi 7x = 14 dan x = 2. Kemudian y = 2 × 2 + 1 = 5. Pasangan (2, 5) memenuhi keduanya.",
        "Perlakukan ekspresi yang disubstitusikan sebagai satu kuantitas. Menulis 2(2x + 1) sebagai 4x + 1 menghilangkan 1 × 2. Itu mengubah persamaan dan jawabannya. Tanda kurung menjaga ekspresi tetap bersama saat berpindah. Jabarkan dengan hati-hati setelah substitusi. Langkah itu melindungi penyelesaiannya.",
        "Substitusi juga berfungsi ketika tidak ada persamaan yang dimulai sebagai y = .... Atur ulang satu persamaan untuk menjadikan x atau y sebagai subjek. Itu adalah pekerjaan yang sama seperti menyelesaikan persamaan satu variabel. Pilih bilangan yang tidak diketahui dengan koefisien 1 atau −1 jika bisa. Maka Anda menghindari pecahan. Metodenya adalah ide yang sama dengan eliminasi. Masing-masing mereduksi pasangan tersebut menjadi satu bilangan yang tidak diketahui."
      ],
      "taught": {
        "paragraphs": [
          "Ketika salah satu persamaan menyatakan y = ..., substitusi sering kali lebih cepat. Untuk y = 2x + 1 dan 3x + 2y = 16, ganti y pada persamaan kedua dengan 2x + 1: 3x + 2(2x + 1) = 16. Penjabaran memberikan 3x + 4x + 2 = 16, jadi 7x = 14 dan x = 2; kemudian y = 2 × 2 + 1 = 5, menghasilkan pasangan (2, 5).",
          "Perlakukan ekspresi yang disubstitusi sebagai satu kesatuan dan tetap gunakan kurung, karena menulis 2(2x + 1) sebagai 4x + 1 akan menghilangkan penggandaan angka 1 tersebut. Substitusi juga berfungsi jika tidak ada persamaan yang dimulai sebagai y = ...: atur ulang salah satu persamaan untuk membuat x atau y menjadi subjek, pilihlah koefisien 1 atau −1 untuk menghindari pecahan. Setiap metode menyederhanakan pasangan tersebut menjadi satu persamaan dengan satu variabel yang tidak diketahui."
        ],
        "keyTerms": [
          "substitusi",
          "ekspresi",
          "subjek"
        ],
        "question": "Selesaikan y = 2x + 1 dan 3x + 2y = 16.",
        "choices": [
          {
            "text": "x = 2, y = 5",
            "correct": true,
            "why": "Substitusi: 3x + 2(2x + 1) = 16 menghasilkan 7x + 2 = 16, jadi x = 2 dan y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 5, y = 2",
            "correct": false,
            "why": "Nilai ini tertukar. Substitusi menghasilkan x = 2, lalu y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 2, y = 1",
            "correct": false,
            "why": "Ini hanya menggunakan +1 pada y = 2x + 1 dan melupakan 2x. Dengan x = 2, y = 4 + 1 = 5."
          },
          {
            "text": "x = 3, y = 7",
            "correct": false,
            "why": "Periksa pada 3x + 2y = 16: 9 + 14 = 23, bukan 16. Substitusi menghasilkan x = 2 dan y = 5."
          }
        ],
        "why": "Mengganti y memberikan 3x + 2(2x + 1) = 16, jadi 7x = 14, x = 2 dan y = 5.",
        "rule": "Substitusi mengganti satu variabel yang tidak diketahui dengan ekspresi dari persamaan lainnya, sehingga mengurangi pasangan tersebut menjadi persamaan satu variabel.",
        "formula": {
          "notation": "y = 2x + 1 dan 3x + 2y = 16\n3x + 2(2x + 1) = 16\n3x + 4x + 2 = 16 → 7x = 14 → x = 2\ny = 2(2) + 1 = 5\nperiksa: 3(2) + 2(5) = 16 ✓",
          "meaning": "Kurung menjaga seluruh ekspresi tetap bersama saat menggantikan y. Penjabaran kemudian menghasilkan persamaan satu variabel, dan ekspresi linear memberikan nilai y.",
          "example": "Pada 3x + 2(2x + 1), angka 2 mengalikan kedua suku, menghasilkan 4x + 2, bukan 4x + 1. Pemeriksaan pada persamaan kedua memastikan pasangan (2, 5)."
        },
        "quickGo": {
          "prompt": "Selesaikan 3x + y = 11 dan y = x + 3.",
          "choices": [
            {
              "text": "x = 2, y = 5",
              "correct": true,
              "why": "Ganti y: 3x + (x + 3) = 11, jadi 4x = 8 dan x = 2. Kemudian y = 2 + 3 = 5."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Nilai ini tertukar. Substitusi menghasilkan x = 2, lalu y = 2 + 3 = 5."
            },
            {
              "text": "x = 2, y = 3",
              "correct": false,
              "why": "Ini menyalin +3 tetapi menghilangkan x pada y = x + 3. Dengan x = 2, y = 2 + 3 = 5."
            },
            {
              "text": "x = 4, y = 7",
              "correct": false,
              "why": "Periksa 3x + y = 11: 12 + 7 = 19, bukan 11. Substitusi menghasilkan x = 2 dan y = 5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Tidak ada penyelesaian dan tak hingga banyaknya adalah jawaban nyata",
      "paragraphs": [
        "Dua garis dengan gradien yang sama tetapi titik potong yang berbeda tidak akan pernah berpotongan. Pasangan tersebut kemudian tidak memiliki penyelesaian. Aljabar menunjukkan hal ini dengan pernyataan yang salah, seperti 0 = 5. Itu bukan kesalahan dalam aritmetika. Persamaan tersebut menyatakan bahwa tidak ada pasangan yang memenuhi keduanya. Jangan memaksakan nilai x pada titik tersebut.",
        "Dua persamaan untuk garis yang sama memiliki penyelesaian tak hingga banyaknya. Mengalikan x + y = 4 dengan 2 menghasilkan 2x + 2y = 8. Itu adalah hubungan yang sama. Eliminasi kemudian menghasilkan 0 = 0, yang bernilai benar untuk setiap titik. Jawabannya adalah seluruh garis, bukan satu pasangan. Mengenali kasus ini mencegah pembelajar mengarang jawaban.",
        "Dalam masalah nyata, jumlah penyelesaian memiliki makna. Satu perpotongan berarti satu titik impas. Tanpa perpotongan berarti dua model biaya tidak pernah bertemu. Tak hingga banyaknya berarti kedua deskripsi tersebut sama. Terjemahkan kembali aljabar ke dalam situasi tersebut. Ucapan \"tidak ada penyelesaian\" yang polos dapat tampak seperti kegagalan padahal itulah jawabannya."
      ],
      "taught": {
        "paragraphs": [
          "Dua garis sejajar dengan gradien yang sama namun titik potong yang berbeda tidak pernah bertemu, sehingga pasangan ini tidak memiliki solusi. Eliminasi menunjukkan ini sebagai pernyataan yang salah seperti 0 = 5, yang bukan kesalahan aritmetika: persamaannya menyatakan tidak ada pasangan yang cocok untuk keduanya. Jangan memaksakan nilai untuk x pada titik itu.",
          "Dua persamaan yang berhimpit untuk garis yang sama memiliki tak terhingga banyaknya solusi: mengalikan x + y = 4 dengan 2 menghasilkan 2x + 2y = 8, hubungan yang sama, dan eliminasi menghasilkan 0 = 0, benar untuk setiap titik pada garis tersebut. Dalam konteks, satu persilangan adalah satu titik impas, tidak ada persilangan berarti dua model biaya tidak pernah bertemu, dan tak terhingga banyaknya berarti kedua deskripsi tersebut sama."
        ],
        "keyTerms": [
          "garis sejajar",
          "tak terhingga banyaknya solusi",
          "berhimpit"
        ],
        "question": "Apa yang terjadi ketika Anda menyelesaikan x + y = 4 dan 2x + 2y = 8?",
        "choices": [
          {
            "text": "Tak terhingga banyaknya solusi karena persamaannya mendeskripsikan garis yang sama.",
            "correct": true,
            "why": "Membagi 2x + 2y = 8 dengan 2 menghasilkan x + y = 4, jadi setiap titik pada garis itu memenuhi kedua persamaan."
          },
          {
            "text": "Tidak ada solusi karena garis-garisnya sejajar.",
            "correct": false,
            "why": "Persamaannya ekuivalen, bukan sejajar. Mengalikan x + y = 4 dengan 2 menghasilkan tepat 2x + 2y = 8."
          },
          {
            "text": "Satu solusi (0, 4).",
            "correct": false,
            "why": "(0, 4) berhasil, tetapi begitu juga setiap titik lain pada x + y = 4, jadi ada tak terhingga banyaknya solusi."
          },
          {
            "text": "Satu solusi (1, 3).",
            "correct": false,
            "why": "(1, 3) berhasil, tetapi itu bukan satu-satunya. Kedua persamaan mendeskripsikan garis yang sama, jadi setiap titik berhasil."
          }
        ],
        "why": "Persamaan kedua hanyalah persamaan pertama yang dikalikan dengan 2, jadi eliminasi menghasilkan 0 = 0 dan setiap titik pada garis tersebut adalah solusi.",
        "rule": "Garis sejajar memberikan tidak ada solusi, garis yang sama dua kali memberikan tak terhingga banyaknya solusi, dan garis yang berpotongan sekali memberikan tepat satu solusi.",
        "formula": {
          "notation": "sejajar, titik potong berbeda → tidak ada solusi; eliminasi menghasilkan 0 = 5 (salah)\nx + y = 4 dan 2x + 2y = 8 → eliminasi menghasilkan 0 = 0 (selalu benar) → tak terhingga banyaknya pasangan\npasangan berpotongan 2x + 3y = 12 dan 4x − 3y = 6 → satu pasangan (3, 2)",
          "meaning": "Hasil eliminasi menunjukkan berapa banyak solusi yang ada: persamaan yang salah berarti tidak ada, identitas berarti tak terhingga banyaknya, dan nilai yang pasti untuk satu bilangan yang tidak diketahui berarti satu pasangan.",
          "example": "Karena 2(x + y = 4) adalah 2x + 2y = 8, persamaan kedua tidak menambahkan kondisi baru. Setiap titik pada x + y = 4 adalah solusi."
        },
        "quickGo": {
          "prompt": "Berapa banyak solusi yang dimiliki y = 2x + 1 dan y = 2x + 4?",
          "choices": [
            {
              "text": "Tidak ada, karena garis-garisnya sejajar.",
              "correct": true,
              "why": "Kedua garis memiliki gradien 2 tetapi titik potong yang berbeda, jadi mereka tidak pernah bertemu dan tidak ada solusi."
            },
            {
              "text": "Satu, karena mereka berpotongan.",
              "correct": false,
              "why": "Gradien yang sama membuat garis-garis tersebut sejajar, jadi mereka tidak pernah berpotongan. Tidak ada solusi."
            },
            {
              "text": "Tak terhingga banyaknya, karena gradiennya cocok.",
              "correct": false,
              "why": "Gradien yang cocok saja membuat garis-garis tersebut sejajar. Titik potongnya yang berbeda berarti mereka tidak pernah bertemu."
            },
            {
              "text": "Dua, karena mereka adalah garis lurus.",
              "correct": false,
              "why": "Dua garis lurus bertemu paling banyak sekali; ini adalah garis sejajar dan tidak pernah bertemu, jadi tidak ada solusi."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "x dan y adalah dua bilangan yang tidak diketahui, tanpa satuan. Menambahkan 2x + 3y = 12 dan 4x − 3y = 6 menghilangkan y, menghasilkan 6x = 18, jadi x = 3 dan y = 2.",
      "notation": "2x + 3y = 12   ·   4x − 3y = 6   ·   tambah: 6x = 18   ·   x = 3, y = 2",
      "caption": "Suku-suku y adalah +3y dan −3y, jadi keduanya saling menghilangkan. Persamaan baru memberikan nilai x, dan substitusi balik memberikan nilai y."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x dan y adalah koordinat, tanpa satuan. Grafik menunjukkan setiap persamaan sebagai garis; x + y = 10 dan x − y = 4 berpotongan di (7, 3), di mana kedua persamaan bernilai benar.",
      "notation": "x + y = 10 dan x − y = 4   ·   perpotongan (7, 3)",
      "caption": "Titik (7, 3) terletak pada kedua garis. Periksa: 7 + 3 = 10 dan 7 − 3 = 4. Garis sejajar tidak berpotongan. Garis yang sama berbagi semua titik."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x dan y adalah dua bilangan yang tidak diketahui, tanpa satuan. Mensubstitusikan y = 2x + 1 ke dalam 3x + 2y = 16 menghasilkan 7x + 2 = 16, jadi x = 2 dan y = 5.",
      "notation": "y = 2x + 1 ke dalam 3x + 2y = 16   →   3x + 2(2x + 1) = 16   →   7x + 2 = 16   →   x = 2, y = 5",
      "caption": "Tanda kurung menjaga 2x + 1 tetap bersama saat disubstitusikan. Menjabarkannya terlebih dahulu memberikan satu persamaan dalam x."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "A, B, C, dan D adalah kuantitas, tanpa satuan. Jika A = B dan C = D, maka A + C = B + D: menambahkan jumlah yang sama ke jumlah yang sama akan menjaga persamaan tetap benar.",
      "notation": "jika A = B dan C = D, maka A + C = B + D",
      "caption": "Ini adalah keseimbangan yang sama yang digunakan dalam satu persamaan. Jumlah yang sama ditambahkan ke jumlah yang sama, jadi hasilnya tetap benar."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Selesaikan persamaan simultan 2x + 3y = 12 dan 4x − 3y = 6.",
      "steps": [
        {
          "move": "Tambahkan kedua persamaan. 2x + 4x = 6x, dan 3y + (−3y) = 0. Sisi kanan memberikan 12 + 6 = 18. Jadi 6x = 18.",
          "why": "Koefisien y sama dan berlawanan. Menambahkan membuat suku y saling menghilangkan dan menyisakan satu persamaan dalam x."
        },
        {
          "move": "Bagi dengan 6: x = 3.",
          "why": "Persamaan baru hanya berisi x. Membagi dengan koefisiennya memberikan nilai x."
        },
        {
          "move": "Substitusikan x = 3 ke dalam 2x + 3y = 12. 6 + 3y = 12, jadi 3y = 6 dan y = 2.",
          "why": "Setelah satu nilai yang tidak diketahui ditemukan, persamaan mana pun menjadi persamaan satu variabel."
        },
        {
          "move": "Periksa (3, 2) pada keduanya: 2 × 3 + 3 × 2 = 12 dan 4 × 3 − 3 × 2 = 6.",
          "why": "Solusi harus memenuhi kedua persamaan asli, bukan hanya yang digunakan untuk substitusi."
        }
      ],
      "answer": "x = 3, y = 2"
    },
    {
      "id": "w2",
      "prompt": "Selesaikan y = 2x + 1 dan 3x + 2y = 16 dengan substitusi.",
      "steps": [
        {
          "move": "Ganti y dalam 3x + 2y = 16 dengan 2x + 1. Itu menghasilkan 3x + 2(2x + 1) = 16.",
          "why": "Persamaan pertama menyatakan y dalam x. Itu menyisakan satu nilai yang tidak diketahui pada persamaan kedua."
        },
        {
          "move": "Jabarkan tanda kurung. 3x + 4x + 2 = 16, jadi 7x + 2 = 16.",
          "why": "Setiap suku di dalam kurung dikalikan dengan 2. Menghilangkan +2 mengubah persamaannya."
        },
        {
          "move": "Kurangi 2 dan bagi dengan 7: 7x = 14, jadi x = 2. Kemudian y = 2 × 2 + 1 = 5.",
          "why": "Persamaan satu variabel memberikan x. Ekspresi untuk y kemudian memberikan nilainya."
        },
        {
          "move": "Periksa (2, 5) dalam 3x + 2y = 16: 6 + 10 = 16.",
          "why": "Persamaan kedua digunakan untuk substitusi. Memeriksanya dapat mendeteksi kesalahan tanda kurung."
        }
      ],
      "answer": "x = 2, y = 5"
    },
    {
      "id": "w3",
      "prompt": "Sebuah teater menjual 40 tiket. Tiket dewasa berharga £9 dan tiket anak berharga £5. Total uang yang didapat adalah £260. Cari jumlah tiket dewasa dan anak.",
      "steps": [
        {
          "move": "Misalkan a adalah tiket dewasa dan c adalah tiket anak. Tulis a + c = 40 dan 9a + 5c = 260.",
          "why": "Satu persamaan menghitung tiket. Satunya lagi menghitung uang. Keduanya adalah fakta independen tentang dua jumlah yang sama."
        },
        {
          "move": "Kalikan persamaan pertama dengan 5: 5a + 5c = 200. Kurangi dari persamaan uang: 4a = 60.",
          "why": "Koefisien c yang sama memungkinkan pengurangan untuk menghilangkan c. Apa yang tersisa adalah perbedaan biaya per tiket dewasa."
        },
        {
          "move": "Bagi dengan 4: a = 15. Kemudian c = 40 − 15 = 25.",
          "why": "Jumlah dewasa ditemukan terlebih dahulu. Persamaan jumlah tiket kemudian memberikan tiket anak."
        },
        {
          "move": "Periksa uangnya: 15 × 9 + 25 × 5. Itu adalah 135 + 125 = 260.",
          "why": "Totalnya mengonfirmasi bahwa jumlah dan harga digunakan dengan benar."
        }
      ],
      "answer": "15 tiket dewasa dan 25 tiket anak"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Menambahkan persamaan selalu menghilangkan satu nilai yang tidak diketahui.",
      "whyItFails": "Menambahkan hanya menghilangkan nilai yang tidak diketahui jika koefisiennya sama dan berlawanan. Ambil 2x + 3y = 12 dan 4x + 3y = 18. Menambahkan menghasilkan 6x + 6y = 30, yang masih menyimpan kedua nilai yang tidak diketahui. Mengurangi akan menghilangkan y, karena koefisiennya sama dan memiliki tanda yang sama. Pilih operasi dari koefisiennya.",
      "correction": "Bandingkan koefisien dari satu nilai yang tidak diketahui. Tanda berlawanan berarti tambah. Tanda sama berarti kurang. Jika tidak keduanya, kalikan terlebih dahulu agar sama.",
      "contrast": {
        "wrong": "selalu tambahkan persamaan untuk mengeliminasi variabel",
        "right": "tambahkan ketika koefisiennya berlawanan, kurangi ketika sama; jika tidak, kalikan dulu"
      }
    },
    {
      "id": "m2",
      "belief": "Setelah x ditemukan, y mana saja boleh.",
      "whyItFails": "Jawabannya adalah pasangan, dan kedua nilai harus cocok dengan kedua persamaan. Masukkan x = 3 ke 2x + 3y = 12. Maka 6 + 3y = 12, jadi y harus 2. Memilih y = 0 menghasilkan 6, bukan 12. Sebuah pasangan adalah solusi hanya jika kedua nilai benar.",
      "correction": "Masukkan nilai yang diketahui kembali ke persamaan asli. Selesaikan untuk nilai yang tidak diketahui lainnya. Kemudian periksa pasangan tersebut pada persamaan lainnya.",
      "contrast": {
        "wrong": "x = 3, jadi y apa pun bisa",
        "right": "x = 3 memaksa y = 2 dalam 2x + 3y = 12"
      }
    },
    {
      "id": "m3",
      "belief": "Dua persamaan selalu memiliki tepat satu solusi.",
      "whyItFails": "Dua garis bisa saja sejajar. Maka mereka tidak pernah bertemu dan tidak ada solusi. Mereka juga bisa menjadi garis yang sama. Maka setiap titik di atasnya adalah solusi. x + y = 4 dan 2x + 2y = 8 adalah hubungan yang sama. Jadi ada tak hingga banyaknya pasangan. Jumlahnya bergantung pada pasangan persamaan tersebut.",
      "correction": "Bandingkan gradien dan titik potong, atau baca hasil eliminasi. Pernyataan salah berarti tidak ada solusi. Pernyataan yang selalu benar berarti tak hingga banyaknya solusi.",
      "contrast": {
        "wrong": "setiap pasangan persamaan linear memiliki satu solusi",
        "right": "garis sejajar tidak memberi solusi, garis sama memberi solusi tak hingga, garis berpotongan memberi satu"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Selesaikan x + y = 10 dan x − y = 4.",
      "hint": "Tambahkan persamaan-persamaannya. Suku-suku y berlawanan, jadi mereka saling menghilangkan. Kemudian substitusikan nilai x ke salah satu persamaan.",
      "answer": "x = 7, y = 3",
      "feedback": {
        "correct": "Menambahkan menghasilkan 2x = 14, jadi x = 7. Substitusi menghasilkan y = 3. Pasangan tersebut memenuhi kedua persamaan.",
        "incorrect": "Menambahkan menghilangkan y karena +y dan −y saling menghilangkan. 2x = 14, jadi x = 7. Kemudian 7 + y = 10 menghasilkan y = 3."
      }
    },
    {
      "id": "p2",
      "prompt": "Selesaikan 3x + y = 11 dan y = x + 3.",
      "hint": "Substitusikan x + 3 untuk y di persamaan pertama. Jabarkan dengan hati-hati, lalu selesaikan untuk x.",
      "answer": "x = 2, y = 5",
      "feedback": {
        "correct": "Substitusi menghasilkan 3x + x + 3 = 11, jadi 4x = 8 dan x = 2. Kemudian y = 2 + 3 = 5. 6 + 5 = 11 mengonfirmasi persamaan pertama.",
        "incorrect": "Ganti y dengan seluruh ekspresi x + 3. 3x + (x + 3) = 11, jadi 4x + 3 = 11 dan x = 2. Kemudian y = 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Selesaikan 2x + 3y = 16 dan x + y = 6.",
      "hint": "Kalikan persamaan kedua dengan 2 agar koefisien x cocok. Kemudian kurangi.",
      "answer": "x = 2, y = 4",
      "feedback": {
        "correct": "Mengalikan x + y = 6 dengan 2 menghasilkan 2x + 2y = 12. Mengurangi dari 2x + 3y = 16 menyisakan y = 4. Kemudian x + 4 = 6, jadi x = 2. Periksa: 4 + 12 = 16.",
        "incorrect": "Skalakan seluruh persamaan kedua: 2x + 2y = 12. Mengurangi dari 2x + 3y = 16 menghasilkan y = 4, kemudian x = 2. Pasangannya adalah (2, 4), bukan (4, 2)."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Selesaikan x + y = 12 dan x − y = 2.",
      "modelAnswer": "x = 7, y = 5",
      "marking": [
        "Menambahkan kedua persamaan untuk mengeliminasi y dan memperoleh 2x = 14.",
        "Mensubstitusikan balik x = 7 untuk memperoleh y = 5 dan memeriksa kedua persamaan."
      ],
      "check": {
        "accepted": [
          "x = 7, y = 5",
          "x=7,y=5",
          "7,5"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang peserta didik yang menyelesaikan 2x + 3y = 12 dan 4x + 3y = 18 menjumlahkan kedua persamaan tersebut dan mendapatkan 6x + 6y = 30. Jelaskan mengapa penjumlahan tersebut tidak membantu. Sebutkan operasi mana yang akan mengeliminasi y. Selesaikan pasangan tersebut.",
      "modelAnswer": "Penjumlahan tidak mengeliminasi y karena kedua persamaan memiliki +3y, sehingga suku-suku y ditambahkan menjadi +6y alih-alih saling meniadakan. Mengurangkan persamaan pertama dari persamaan kedua akan mengeliminasi y karena 3y − 3y = 0. Hal tersebut menghasilkan 2x = 6, sehingga x = 3. Mensubstitusikan ke dalam 2x + 3y = 12 menghasilkan 6 + 3y = 12, sehingga y = 2. Solusinya adalah x = 3, y = 2, dan memenuhi kedua persamaan. Penjumlahan hanya merupakan operasi yang tepat ketika koefisien dari variabel yang dipilih berlawanan.",
      "marking": [
        "Menjelaskan bahwa menjumlahkan koefisien dengan tanda yang sama menghasilkan 6y alih-alih mengeliminasi y.",
        "Memilih pengurangan dan memperoleh 2x = 6, sehingga x = 3.",
        "Mensubstitusikan balik untuk mendapatkan y = 2 dan memeriksa kedua persamaan."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Selesaikan y = x + 2 dan 2x + y = 11.",
      "modelAnswer": "x = 3, y = 5",
      "marking": [
        "Mensubstitusikan x + 2 untuk y guna memperoleh 3x + 2 = 11.",
        "Menyelesaikan x = 3 dan menemukan y = 5, lalu memeriksa pasangan tersebut."
      ],
      "check": {
        "accepted": [
          "x = 3, y = 5",
          "x=3,y=5",
          "3,5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Grafik y = x + 2 dan y = 2x − 1 berpotongan di titik (3, 5). Jelaskan apa arti perpotongan tersebut. Periksa apakah (3, 5) memenuhi kedua persamaan. Jelaskan mengapa dua garis yang tidak sejajar memiliki tepat satu titik potong.",
      "modelAnswer": "Titik potong adalah pasangan nilai yang memenuhi kedua persamaan sekaligus: x = 3 dan y = 5 menyelesaikan pasangan simultan tersebut. Pemeriksaan: 3 + 2 = 5 pada persamaan pertama, dan 2 × 3 − 1 = 5 pada persamaan kedua. Kedua garis memiliki gradien yang berbeda, yaitu 1 dan 2, sehingga tidak sejajar dan harus berpotongan tepat satu kali; setelah perpotongan tersebut, jarak keduanya semakin menjauh dan tidak pernah bertemu lagi.",
      "marking": [
        "Menjelaskan perpotongan sebagai solusi simultan, bukan sekadar titik pada satu garis.",
        "Mensubstitusikan (3, 5) ke dalam kedua persamaan dan menunjukkan 5 = 5 pada masing-masing persamaan.",
        "Menjelaskan bahwa gradien yang berbeda berarti garis tidak sejajar, yang berpotongan tepat satu kali."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah pusat kebugaran menjual 120 tiket kunjungan dalam sebulan. Kunjungan dewasa berharga £6 dan kunjungan anak-anak berharga £3.50. Total pendapatan adalah £570. Tentukan jumlah kunjungan dewasa dan anak-anak. Kemudian jelaskan apa arti solusi tersebut jika total pendapatan menjadi £600, dan selesaikan kasus tersebut jika memiliki solusi.",
      "whyItTransfers": "Peserta didik harus membentuk persamaan jumlah dan persamaan uang, memilih pengali yang mengeliminasi satu variabel, dan menginterpretasikan hasilnya. Total kedua mengubah ruas kanan persamaan uang, sehingga peserta didik harus menyelesaikan pasangan persamaan baru dan membandingkannya, bukan menggunakan kembali jawaban pertama. Tugas ini juga menanyakan apakah pasangan baru tersebut mungkin secara fisik, yang menghubungkan aljabar dengan konteksnya.",
      "answer": "Misalkan a adalah kunjungan dewasa dan c adalah kunjungan anak-anak. Maka a + c = 120 dan 6a + 3.5c = 570. Kalikan persamaan pertama dengan 3.5: 3.5a + 3.5c = 420. Kurangkan dari persamaan uang: 2.5a = 150, sehingga a = 60. Maka c = 60. Periksa: 60 × 6 + 60 × 3.5 = 360 + 210 = 570. Untuk £600, 6a + 3.5c = 600 dengan a + c = 120 menghasilkan 2.5a = 180, sehingga a = 72 dan c = 48. Kedua jumlah tersebut adalah bilangan bulat dan non-negatif, sehingga kasus £600 mungkin terjadi; kelebihan £30 berasal dari mengganti 12 kunjungan anak-anak dengan 12 kunjungan dewasa, yang masing-masing bernilai £2.50 lebih mahal.",
      "marking": [
        "Menuliskan kedua persamaan dan menskalakan persamaan jumlah dengan benar.",
        "Mengeliminasi satu variabel untuk mendapatkan 60 kunjungan dewasa dan 60 kunjungan anak-anak untuk £570.",
        "Mengulangi metode untuk £600 dan mendapatkan 72 kunjungan dewasa dan 48 kunjungan anak-anak.",
        "Memeriksa total dan menjelaskan perubahan sebagai penggantian kunjungan anak-anak dengan kunjungan dewasa."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Selesaikan x + y = 9 dan x − y = 3.",
      "answer": "x = 6, y = 3, karena penjumlahannya menghasilkan 2x = 12 dan substitusinya menghasilkan y = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Mengapa sepasang garis sejajar tidak memiliki solusi simultan?",
      "answer": "Solusi adalah titik yang berada pada kedua garis. Garis sejajar tidak pernah bertemu, sehingga tidak ada titik yang terletak pada keduanya, dan persamaan tersebut tidak memiliki pasangan nilai bersama.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Selesaikan 2x + y = 10 dan y = x + 1.",
      "answer": "Substitusikan x + 1 untuk y: 2x + x + 1 = 10, sehingga 3x = 9, x = 3 dan y = 4. Periksa: 6 + 4 = 10.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Dapatkah Anda menjelaskan mengapa satu persamaan linear dengan dua variabel tidak menentukan satu pasangan tunggal?",
    "Dapatkah Anda menyelesaikan persamaan simultan dengan eliminasi, menskalakan persamaan bila diperlukan?",
    "Dapatkah Anda menyelesaikan persamaan simultan dengan substitusi ketika y diberikan sebagai suatu bentuk aljabar?",
    "Dapatkah Anda menginterpretasikan solusi sebagai perpotongan dua garis?",
    "Dapatkah Anda membedakan satu solusi dari tanpa solusi atau solusi tak hingga dan memeriksa pasangan nilai tersebut pada kedua persamaan?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kedua persamaan dibacakan sebagai kalimat terpisah dengan penyebutan operasinya, dan solusinya dibacakan sebagai pasangan nilai alih-alih sebagai string koordinat."
    },
    {
      "need": "dyslexia",
      "alternative": "Eliminasi disusun satu operasi per baris, dengan operasi yang disebutkan di antara persamaan-persamaan tersebut, sehingga proses peniadaan dapat terlihat tanpa harus melacak blok simbol yang padat."
    },
    {
      "need": "colour-vision",
      "alternative": "Kedua garis pada representasi grafis dibedakan berdasarkan persamaan dan labelnya serta gaya visualnya, dan perpotongannya disebutkan dalam keterangan gambar."
    },
    {
      "need": "motor",
      "alternative": "Kedua nilai diketik; tidak diperlukan penyeretan garis atau pengeklikkan titik potong."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessments and the leisure-centre transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for simultaneous equations.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tim kurikulum OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "id",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Indonesian teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const INDONESIAN_TITLE = "Persamaan simultan";
