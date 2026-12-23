import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "sim-equations-quad",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, aljabar: persamaan simultan dengan satu persamaan linear dan satu persamaan kuadrat; perpotongan garis dan kurva",
    "level": "Key Stage 4 hingga GCSE Higher",
    "note": "Cakupan dikutip terhadap konten subjek matematika GCSE yang diterbitkan. Semua penjelasan, contoh, latihan, asesmen, dan transfer titik impas adalah asli. Tidak ada spesifikasi, buku teks, atau teks ujian yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Menyelesaikan pasangan linear-kuadrat dengan mensubstitusikan ekspresi linear ke dalam persamaan kuadrat dan membentuk persamaan kuadrat dalam satu variabel yang tidak diketahui.",
      "evidence": "Pembelajar mengubah y = x + 3 dan y = x² + 1 menjadi x + 3 = x² + 1, menyusun ulang menjadi x² − x − 2 = 0, memfaktorkannya, dan mendapatkan kedua nilai x."
    },
    {
      "statement": "Mengubah setiap nilai x menjadi pasangan koordinat dengan mensubstitusikan ke dalam garis, dan memeriksa kedua pasangan pada kedua persamaan asli.",
      "evidence": "Pembelajar melaporkan (2, 5) dan (−1, 2) untuk pasangan tersebut, mensubstitusikan setiap titik ke dalam kedua persamaan, dan tidak berhenti pada x = 2 dan x = −1."
    },
    {
      "statement": "Menggunakan diskriminan atau grafik untuk membedakan dua titik potong, satu titik potong singgung, dan tidak ada titik potong nyata.",
      "evidence": "Pembelajar menjelaskan bahwa diskriminan positif memberikan dua titik, nol memberikan satu titik kembar, dan diskriminan negatif tidak memberikan titik nyata."
    },
    {
      "statement": "Menghindari kehilangan akar ketika persamaan yang disubstitusikan memiliki faktor persekutuan, dan menghindari memasangkan nilai x dengan nilai y yang salah.",
      "evidence": "Pembelajar memfaktorkan x² − x = 0 sebagai x(x − 1) = 0 daripada membaginya dengan x, dan memasangkan setiap x dengan y dari garis yang sama."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "quadratics",
      "simultaneous"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Selesaikan x² − 5x + 6 = 0 dengan memfaktorkan.",
        "answer": "x² − 5x + 6 = (x − 2)(x − 3), sehingga x = 2 atau x = 3. Suatu hasil kali bernilai nol ketika salah satu faktor bernilai nol.",
        "targets": [
          "quadratics"
        ]
      },
      {
        "id": "d2",
        "question": "Selesaikan persamaan simultan y = x + 3 dan y = 2x − 1.",
        "answer": "Kedua ekspresi bernilai y, sehingga x + 3 = 2x − 1. Kemudian 4 = x, dan y = 7. Solusinya adalah (4, 7).",
        "targets": [
          "simultaneous"
        ]
      },
      {
        "id": "d3",
        "question": "Apa yang diberitahukan oleh diskriminan b² − 4ac tentang suatu persamaan kuadrat?",
        "answer": "Diskriminan memberi tahu Anda berapa banyak akar nyata yang ada: positif memberikan dua, nol memberikan satu akar kembar, dan negatif tidak memberikan akar nyata.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah jalur lurus adalah y = x + 3 dan tebing melengkung adalah y = x² + 1. Di manakah kedua grafik tersebut berpotongan?",
    "why": "Sebuah garis dan kurva kuadrat berpotongan paling banyak dua kali. Mensubstitusikan garis ke dalam kuadrat menghasilkan persamaan kuadrat dalam x yang diskriminan dan akar-akarnya menentukan apakah ada dua titik, satu titik singgung, atau tidak sama sekali."
  },
  "explanation": [
    {
      "heading": "Substitusi mengubah dua persamaan menjadi satu persamaan kuadrat",
      "paragraphs": [
        "Susun ulang persamaan garis, karena tidak memiliki suku kuadrat. Jika persamaannya y = x + 3, ganti y dengan x + 3. Maka x + 3 = x² + 1. Nilai y telah hilang. Yang tersisa adalah persamaan kuadrat dalam x.",
        "Kumpulkan setiap suku pada satu sisi sebelum Anda menyelesaikannya. x + 3 = x² + 1 menjadi x² − x − 2 = 0. Sebuah persamaan kuadrat harus sama dengan nol sebelum Anda memfaktorkannya. Kurangi kedua sisi dengan x dan 3. Setiap suku berubah, bukan hanya suku pertama.",
        "Memfaktorkan memberikan (x − 2)(x + 1) = 0. Jadi x = 2 atau x = −1. Ini adalah koordinat-x dari titik potongnya. Ini bukan jawaban akhir. Suatu titik pada grafik memiliki dua koordinat."
      ],
      "taught": {
        "paragraphs": [
          "Atur ulang persamaan garis, karena tidak memiliki suku kuadrat, dan substitusikan ke y dalam persamaan kuadrat. Untuk y = x + 3 dan y = x² + 1, mengganti y memberikan x + 3 = x² + 1, sehingga y hilang dan tersisa satu persamaan dalam x. Kumpulkan setiap suku di satu sisi sebelum menyelesaikan: mengurangkan x dan 3 dari kedua sisi memberikan x² − x − 2 = 0.",
          "Faktorisasi memberikan (x − 2)(x + 1) = 0, sehingga akar-akarnya adalah x = 2 atau x = −1. Akar-akar ini adalah koordinat-x dari titik potong, bukan jawaban akhir, karena sebuah titik pada grafik memiliki dua koordinat."
        ],
        "keyTerms": [
          "substitusi",
          "kuadrat",
          "akar"
        ],
        "question": "Apa koordinat-x dari perpotongan y = x + 3 dan y = x² + 1?",
        "choices": [
          {
            "text": "x = 2 atau x = −1",
            "correct": true,
            "why": "Substitusi memberikan x² − x − 2 = 0, yang difaktorkan menjadi (x − 2)(x + 1) = 0, jadi x = 2 atau x = −1."
          },
          {
            "text": "x = −2 atau x = 1",
            "correct": false,
            "why": "Ini memiliki tanda yang salah: (x − 2)(x + 1) memberikan x = 2 dan x = −1, bukan −2 dan 1."
          },
          {
            "text": "x = 2 atau x = 1",
            "correct": false,
            "why": "Periksa x = 1 dalam x² − x − 2: 1 − 1 − 2 = −2, bukan 0. Akar kedua adalah x = −1."
          },
          {
            "text": "x = 3 atau x = 1",
            "correct": false,
            "why": "3 dan 1 adalah koefisien dari persamaan, bukan akar. Menyelesaikan x² − x − 2 = 0 memberikan x = 2 atau x = −1."
          }
        ],
        "why": "Mensubstitusikan x + 3 untuk y memberikan x² − x − 2 = 0, yang difaktorkan menjadi (x − 2)(x + 1) = 0.",
        "rule": "Substitusikan ekspresi linear ke dalam persamaan kuadrat, kumpulkan setiap suku di satu sisi, dan selesaikan persamaan kuadrat yang dihasilkan untuk x.",
        "formula": {
          "notation": "y = x + 3 dan y = x² + 1\nx + 3 = x² + 1\nx² − x − 2 = 0\n(x − 2)(x + 1) = 0 → x = 2 atau x = −1",
          "meaning": "Kedua ekspresi sama dengan y, jadi mereka sama dengan satu sama lain. Persamaan kuadrat harus sama dengan nol sebelum faktorisasi, jadi pindahkan setiap suku ke satu sisi.",
          "example": "Dalam x² − x − 2 = 0, mengurangkan x dan 3 dari kedua sisi mengubah setiap suku. Kedua akar hanya koordinat-x dari titik potong, bukan titik-titiknya."
        },
        "quickGo": {
          "prompt": "Persamaan kuadrat manakah yang berasal dari y = x + 6 dan y = x²?",
          "choices": [
            {
              "text": "x² − x − 6 = 0",
              "correct": true,
              "why": "Menetapkan x + 6 = x² dan mengumpulkan di satu sisi memberikan x² − x − 6 = 0."
            },
            {
              "text": "x² + x − 6 = 0",
              "correct": false,
              "why": "Ini memindahkan x ke sisi yang salah. x + 6 = x² menjadi x² − x − 6 = 0."
            },
            {
              "text": "x² − x + 6 = 0",
              "correct": false,
              "why": "Mengurangkan 6 dari kedua sisi memberikan −6, bukan +6. Persamaannya adalah x² − x − 6 = 0."
            },
            {
              "text": "x² − 6 = 0",
              "correct": false,
              "why": "Ini menghilangkan suku −x. Menetapkan x + 6 = x² memberikan x² − x − 6 = 0."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Setiap x menjadi sebuah titik melalui garis tersebut",
      "paragraphs": [
        "Masukkan setiap x ke dalam persamaan yang lebih sederhana, yaitu garis tersebut. Untuk x = 2, y = 2 + 3 = 5. Itu menghasilkan (2, 5). Untuk x = −1, y = −1 + 3 = 2. Itu menghasilkan (−1, 2).",
        "Pasangkan setiap nilai dengan x-nya sendiri. (2, 5) menggunakan akar x = 2. Bukan (2, 2) atau (−1, 5). Tuliskan x = 2 → y = 5 dan x = −1 → y = 2. Itu menjaga setiap pasangan tetap bersama.",
        "Periksa setiap titik pada kedua persamaan asli. Untuk (2, 5): 5 = 2 + 3 dan 5 = 2² + 1 = 5. Untuk (−1, 2): 2 = −1 + 3 dan 2 = (−1)² + 1 = 2. Pemeriksaan tersebut mendeteksi kesalahan tanda atau akar yang hilang. Titik yang hanya berada pada garis bukanlah titik potong."
      ],
      "taught": {
        "paragraphs": [
          "Substitusikan setiap nilai x ke dalam persamaan yang lebih sederhana, yaitu garis, untuk mendapatkan koordinat setiap titik potong. Untuk x = 2, y = 2 + 3 = 5 menghasilkan (2, 5); untuk x = −1, y = −1 + 3 = 2 menghasilkan (−1, 2). Pasangkan setiap x dengan y-nya sendiri: (2, 5) menggunakan akar x = 2, dan bukan (2, 2) atau (−1, 5).",
          "Periksa setiap titik pada kedua persamaan awal. Untuk (2, 5): 5 = 2 + 3 dan 5 = 2² + 1; untuk (−1, 2): 2 = −1 + 3 dan 2 = (−1)² + 1. Pengecekan ini menangkap kesalahan tanda atau akar yang hilang, karena titik yang hanya ada di garis bukanlah titik potong."
        ],
        "keyTerms": [
          "koordinat",
          "titik potong",
          "substitusi"
        ],
        "question": "Temukan dua titik potong dari y = x + 3 dan y = x² + 1.",
        "choices": [
          {
            "text": "(2, 5) dan (−1, 2)",
            "correct": true,
            "why": "Akar x = 2 dan x = −1 menghasilkan y = 5 dan y = 2 melalui y = x + 3, jadi titik-titiknya adalah (2, 5) dan (−1, 2)."
          },
          {
            "text": "(2, 2) dan (−1, 5)",
            "correct": false,
            "why": "Nilai y dipasangkan dengan x yang salah. y = x + 3 menghasilkan 5 untuk x = 2 dan 2 untuk x = −1."
          },
          {
            "text": "(2, 5) dan (1, 2)",
            "correct": false,
            "why": "Akar kedua adalah x = −1, bukan 1. Substitusi x = −1 ke dalam y = x + 3 menghasilkan y = 2."
          },
          {
            "text": "(5, 2) dan (2, −1)",
            "correct": false,
            "why": "Ini menukar x dan y. Akarnya adalah x = 2 dan x = −1, yang menghasilkan titik (2, 5) dan (−1, 2)."
          }
        ],
        "why": "Substitusikan x = 2 dan x = −1 ke dalam y = x + 3 untuk mendapatkan y = 5 dan y = 2, sehingga diperoleh (2, 5) dan (−1, 2).",
        "rule": "Untuk mengubah setiap akar-x menjadi titik potong, substitusikan ke dalam garis untuk menemukan koordinat-y yang sesuai.",
        "formula": {
          "notation": "x = 2 → y = 2 + 3 = 5 → (2, 5)\nx = −1 → y = −1 + 3 = 2 → (−1, 2)\ncek (2, 5): 2 + 3 = 5 dan 2² + 1 = 5 ✓\ncek (−1, 2): −1 + 3 = 2 dan (−1)² + 1 = 2 ✓",
          "meaning": "Setiap akar memberikan koordinat-x, dan garis memberikan nilai-y yang sesuai. Pasangan tersebut merupakan solusi hanya jika memenuhi kedua persamaan awal.",
          "example": "Menggunakan garis lebih mudah daripada menguadratkan setiap akar lagi. Menulis x = −1 → y = 2 menjaga pasangan tetap jelas dan menghindari tertukarnya nilai-nilai y."
        },
        "quickGo": {
          "prompt": "Apa saja titik potong dari y = x + 2 dan y = x²?",
          "choices": [
            {
              "text": "(2, 4) dan (−1, 1)",
              "correct": true,
              "why": "x + 2 = x² menghasilkan x² − x − 2 = 0, jadi x = 2 atau x = −1. Garis memberikan y = 4 dan y = 1."
            },
            {
              "text": "(2, 1) dan (−1, 4)",
              "correct": false,
              "why": "Nilai y dipasangkan dengan x yang salah. x = 2 menghasilkan y = 4 dan x = −1 menghasilkan y = 1."
            },
            {
              "text": "(2, 4) dan (1, 1)",
              "correct": false,
              "why": "Akar kedua adalah x = −1, bukan 1. Titik-titiknya adalah (2, 4) dan (−1, 1)."
            },
            {
              "text": "(−2, 0) dan (1, 3)",
              "correct": false,
              "why": "Periksa pada y = x²: (−2)² = 4, bukan 0, dan 1² = 1, bukan 3. Tidak satu pun titik terletak pada parabola."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Diskriminan menentukan banyaknya titik potong",
      "paragraphs": [
        "Garis dan parabola dapat berpotongan di dua titik, bersinggungan di satu titik, atau tidak berpotongan sama sekali. Setelah substitusi, diskriminan b² − 4ac menunjukkan kondisi yang terjadi. Pada x² − x − 2 = 0, nilainya adalah (−1)² − 4(1)(−2) = 9. Nilai positif berarti ada dua akar berbeda, sehingga terdapat dua titik potong.",
        "Jika diskriminan bernilai nol, persamaan kuadrat memiliki satu akar kembar. Garis tersebut kemudian menyinggung kurva di satu titik. Garis ini disebut garis singgung. Untuk y = 2x − 3 dan y = x² − 4x + 6, diperoleh x² − 6x + 9 = 0. Diskriminannya adalah 36 − 36 = 0. Akarnya adalah x = 3, jadi satu-satunya titik adalah (3, 3).",
        "Jika diskriminan bernilai negatif, tidak ada akar real. Garis tidak pernah bertemu dengan kurva. Untuk y = x + 1 dan y = x² + 2, diperoleh x² − x + 1 = 0. Diskriminannya adalah 1 − 4 = −3. Garis tersebut berada di bawah parabola dengan jarak tertentu. Aljabar dan gambar memberikan hasil yang sama."
      ],
      "taught": {
        "paragraphs": [
          "Garis dan kurva kuadrat dapat berpotongan dua kali, bersinggungan satu kali, atau tidak berpotongan sama sekali. Setelah disubstitusi, diskriminan b² − 4ac menentukan jenis titik potong real yang terjadi. Untuk x² − x − 2 = 0, nilainya adalah (−1)² − 4(1)(−2) = 9, bernilai positif, sehingga terdapat dua titik potong yang berbeda.",
          "Ketika diskriminan bernilai nol, kurva kuadrat memiliki satu akar kembar dan garis tersebut menjadi garis singgung: y = 2x − 3 dan y = x² − 4x + 6 menghasilkan x² − 6x + 9 = 0 dengan diskriminan 36 − 36 = 0 dan akar x = 3, sehingga menghasilkan satu titik tunggal (3, 3). Ketika diskriminan bernilai negatif, tidak ada akar real: y = x + 1 dan y = x² + 2 menghasilkan x² − x + 1 = 0 dengan diskriminan 1 − 4 = −3, sehingga garis tidak memotong parabola."
        ],
        "keyTerms": [
          "diskriminan",
          "garis singgung",
          "akar kembar"
        ],
        "question": "Berapa banyak titik potong real yang dimiliki oleh y = 2x − 3 dan y = x² − 4x + 6?",
        "choices": [
          {
            "text": "Satu titik singgung.",
            "correct": true,
            "why": "Substitusi menghasilkan x² − 6x + 9 = 0 dengan diskriminan 36 − 36 = 0, sehingga terdapat satu akar kembar dan satu titik singgung."
          },
          {
            "text": "Dua titik yang berbeda.",
            "correct": false,
            "why": "Diskriminannya adalah 36 − 36 = 0, bukan positif. Hal ini menghasilkan satu akar kembar dan satu titik singgung tunggal."
          },
          {
            "text": "Tidak ada titik real.",
            "correct": false,
            "why": "Diskriminannya adalah 0, yang menghasilkan satu titik singgung. Tidak ada titik real memerlukan diskriminan negatif."
          },
          {
            "text": "Tak terhingga banyaknya.",
            "correct": false,
            "why": "Garis dan parabola tidak dapat berimpit dalam tak terhingga titik; di sini diskriminannya adalah 0, menghasilkan satu titik."
          }
        ],
        "why": "Substitusi menghasilkan x² − 6x + 9 = 0, yang diskriminannya adalah 36 − 36 = 0, sehingga garis bersinggungan dengan kurva pada satu titik.",
        "rule": "Untuk persamaan kuadrat yang terbentuk setelah substitusi, diskriminan positif memberikan dua titik potong, nol memberikan satu titik singgung, dan diskriminan negatif tidak memberikan titik potong sama sekali.",
        "formula": {
          "notation": "x² − x − 2 = 0: b² − 4ac = (−1)² − 4(1)(−2) = 9 > 0 → dua titik\nx² − 6x + 9 = 0: 36 − 36 = 0 → satu titik singgung\nx² − x + 1 = 0: 1 − 4 = −3 < 0 → tidak ada titik real",
          "meaning": "Diskriminan b² − 4ac memberi tahu Anda berapa banyak akar real yang dimiliki oleh persamaan kuadrat hasil substitusi, dan oleh karena itu berapa banyak titik potong real yang dimiliki oleh grafik, sebelum Anda menyelesaikannya.",
          "example": "Kasus garis singgung x² − 6x + 9 = (x − 3)² memiliki x = 3 sebagai akar kembar. Garis memberikan y = 2(3) − 3 = 3, sehingga titik tunggalnya adalah (3, 3)."
        },
        "quickGo": {
          "prompt": "Berapa banyak titik potong real yang dimiliki oleh y = x dan y = x² + 4?",
          "choices": [
            {
              "text": "Tidak ada titik potong real.",
              "correct": true,
              "why": "Substitusi menghasilkan x² − x + 4 = 0 dengan diskriminan 1 − 16 = −15, yang bernilai negatif, sehingga tidak ada akar real."
            },
            {
              "text": "Satu titik singgung.",
              "correct": false,
              "why": "Titik singgung memerlukan diskriminan 0. Di sini diskriminannya adalah −15, sehingga garis tidak memotong parabola."
            },
            {
              "text": "Dua titik potong yang berbeda.",
              "correct": false,
              "why": "Diskriminannya negatif, bukan positif, sehingga tidak ada titik potong real."
            },
            {
              "text": "Tak terhingga titik potong.",
              "correct": false,
              "why": "Garis dan parabola adalah kurva yang berbeda dan diskriminannya negatif, sehingga tidak ada titik potong real."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Jangan sampai kehilangan akar dengan membagi",
      "paragraphs": [
        "Beberapa substitusi menghasilkan persamaan kuadrat tanpa suku konstanta. Untuk y = x dan y = x², Anda mendapatkan x = x², sehingga x² − x = 0. Faktorkan: x(x − 1) = 0. Jadi x = 0 atau x = 1. Titik-titiknya adalah (0, 0) dan (1, 1).",
        "Membagi kedua ruas dengan x hanya menyisakan x = 1. Hal itu menghapus perpotongan di (0, 0). Membagi dengan variabel hanya aman jika variabel tersebut tidak mungkin bernilai nol. Di sini x = 0 adalah salah satu jawabannya. Pindahkan setiap suku ke satu sisi dan faktorkan.",
        "Akar kembar bukanlah akar yang hilang. (x − 3)² = 0 memiliki dua akar yang sama, yaitu x = 3 dan x = 3. Akar-akar tersebut menggambarkan satu titik. Menghitung dua akar dan mengharapkan dua titik akan mengacaukan perhitungan dengan gambar grafiknya."
      ],
      "taught": {
        "paragraphs": [
          "Beberapa substitusi menghasilkan persamaan kuadrat tanpa suku konstanta. Untuk y = x dan y = x², substitusi menghasilkan x = x², sehingga x² − x = 0. Pemfaktoran menghasilkan x(x − 1) = 0, sehingga x = 0 atau x = 1, yang memberikan titik (0, 0) dan (1, 1).",
          "Membagi kedua sisi x = x² dengan x hanya menyisakan x = 1 dan menghilangkan titik potong di (0, 0). Membagi dengan variabel hanya aman bila variabel tersebut tidak bernilai nol, jadi pindahkan setiap suku ke satu sisi lalu faktorkan. Akar kembar bukanlah akar yang hilang: (x − 3)² = 0 memiliki dua akar yang sama, yaitu x = 3 dan x = 3, yang menggambarkan satu titik."
        ],
        "keyTerms": [
          "faktorkan",
          "akar",
          "akar kembar"
        ],
        "question": "Berapa banyak titik yang menyelesaikan y = x dan y = x²?",
        "choices": [
          {
            "text": "Dua: (0, 0) dan (1, 1).",
            "correct": true,
            "why": "x = x² menjadi x² − x = x(x − 1) = 0, yang menghasilkan x = 0 atau x = 1 serta titik (0, 0) dan (1, 1)."
          },
          {
            "text": "Satu: (1, 1).",
            "correct": false,
            "why": "Ini menghilangkan titik asal dengan membagi dengan x. Pemfaktoran x² − x = x(x − 1) juga mempertahankan x = 0."
          },
          {
            "text": "Satu: (0, 0).",
            "correct": false,
            "why": "(1, 1) juga memenuhi kedua persamaan tersebut. Kedua titik tersebut adalah (0, 0) dan (1, 1)."
          },
          {
            "text": "Tidak ada.",
            "correct": false,
            "why": "Baik (0, 0) maupun (1, 1) memenuhi y = x dan y = x², sehingga terdapat dua penyelesaian."
          }
        ],
        "why": "x² − x = x(x − 1) = 0 menghasilkan x = 0 dan x = 1, sehingga (0, 0) dan (1, 1) keduanya merupakan penyelesaian.",
        "rule": "Jangan pernah membagi kedua sisi persamaan dengan variabel yang mungkin bernilai nol; pindahkan semua suku ke satu sisi dan faktorkan untuk mempertahankan setiap akar.",
        "formula": {
          "notation": "y = x dan y = x² → x = x² → x² − x = 0 → x(x − 1) = 0\nx = 0 → y = 0 → (0, 0)\nx = 1 → y = 1 → (1, 1)\n(x − 3)² = 0 → akar kembar x = 3 → satu titik",
          "meaning": "Pemfaktoran mempertahankan setiap akar, termasuk x = 0. Membagi dengan x mengasumsikan x tidak nol dan dapat menghilangkan titik potong yang valid.",
          "example": "Membagi x = x² dengan x hanya menghasilkan x = 1, sehingga titik (0, 0) hilang. Memindahkan suku-suku untuk mendapatkan x(x − 1) = 0 mempertahankan kedua akar."
        },
        "quickGo": {
          "prompt": "Berapa banyak titik potong yang dimiliki oleh y = 2x dan y = x²?",
          "choices": [
            {
              "text": "Dua: (0, 0) dan (2, 4).",
              "correct": true,
              "why": "2x = x² menghasilkan x² − 2x = x(x − 2) = 0, sehingga x = 0 atau x = 2 dan titik-titiknya adalah (0, 0) dan (2, 4)."
            },
            {
              "text": "Satu: (2, 4).",
              "correct": false,
              "why": "Ini menghilangkan (0, 0) dengan membagi dengan x. Pemfaktoran x(x − 2) = 0 mempertahankan kedua akar."
            },
            {
              "text": "Satu: (0, 0).",
              "correct": false,
              "why": "(2, 4) juga memenuhi y = 2x dan y = x². Terdapat dua titik potong."
            },
            {
              "text": "Tidak ada.",
              "correct": false,
              "why": "(0, 0) dan (2, 4) keduanya memenuhi 2x = x², sehingga terdapat dua titik potong."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Baca jawaban sebagai pernyataan tentang grafik",
      "paragraphs": [
        "Setiap penyelesaian adalah satu titik pada kedua grafik. Dua titik berarti garis memotong parabola dua kali. Satu titik berarti garis tersebut bersinggungan. Tidak ada titik nyata berarti garis tidak memotong. Diskriminan memberi tahu Anda jumlahnya sebelum Anda menyelesaikannya.",
        "Sebuah garis tidak dapat memotong parabola tiga kali. Substitusi memberikan persamaan kuadrat, dan persamaan kuadrat memiliki paling banyak dua akar nyata. Itu adalah argumen dari persamaan, bukan dari gambar. Hal ini juga menjelaskan mengapa kurva yang lebih tinggi bisa memberikan lebih banyak persilangan.",
        "Dalam pertanyaan pemodelan, koordinat memerlukan makna. Misalkan x adalah waktu dan y adalah ketinggian. Nilai x negatif mungkin berada di luar situasi nyata. Tolak akar tersebut dengan disertai alasan. Menolak akar tidak sama dengan kehilangan satu akar. Aljabar menemukannya, dan konteks mengesampingkannya."
      ],
      "taught": {
        "paragraphs": [
          "Setiap perpotongan adalah solusi yang terletak pada kedua grafik. Dua titik berarti garis memotong parabola dua kali, satu titik berarti garis menyinggung, dan tidak ada titik nyata berarti garis tidak mengenai parabola. Diskriminan memberitahu Anda jumlahnya sebelum Anda menyelesaikannya. Sebuah garis tidak bisa memotong parabola tiga kali: substitusi memberikan persamaan kuadrat, dan persamaan kuadrat memiliki paling banyak dua akar nyata.",
          "Dalam soal pemodelan, koordinat memerlukan makna. Jika x adalah waktu dan y adalah tinggi, x negatif mungkin berada di luar situasi nyata; tolak akar tersebut dengan alasan. Menolak akar tidak sama dengan kehilangan satu: aljabar menemukannya, dan konteks menyingkirkannya."
        ],
        "keyTerms": [
          "menyinggung",
          "diskriminan",
          "perpotongan"
        ],
        "question": "Berapa kali garis lurus dapat bertemu dengan parabola?",
        "choices": [
          {
            "text": "Paling banyak dua kali.",
            "correct": true,
            "why": "Substitusi memberikan persamaan kuadrat dalam x, yang memiliki paling banyak dua akar nyata, sehingga grafik bertemu paling banyak dua kali."
          },
          {
            "text": "Tepat dua kali.",
            "correct": false,
            "why": "Garis juga bisa bersentuhan pada satu titik singgung atau tidak bertemu sama sekali. Dua adalah maksimum, bukan janji."
          },
          {
            "text": "Paling banyak tiga kali.",
            "correct": false,
            "why": "Substitusi memberikan persamaan kuadrat, bukan kubik. Persamaan kuadrat memiliki paling banyak dua akar nyata, jadi paling banyak dua pertemuan."
          },
          {
            "text": "Tepat sekali.",
            "correct": false,
            "why": "Garis bisa memotong parabola di dua titik, bersentuhan di satu titik, atau tidak bertemu. Tidak selalu sekali."
          }
        ],
        "why": "Mensubstitusikan garis ke dalam parabola memberikan persamaan kuadrat dengan paling banyak dua akar nyata, jadi paling banyak dua titik perpotongan.",
        "rule": "Garis dan parabola bertemu paling banyak dua kali, karena substitusi memberikan persamaan kuadrat dengan paling banyak dua akar nyata; diskriminan memberitahu kasus mana yang berlaku.",
        "formula": {
          "notation": "diskriminan > 0 → 2 akar berbeda → garis memotong kurva dua kali\ndiskriminan = 0 → 1 akar berulang → singgung, satu titik\ndiskriminan < 0 → tidak ada akar nyata → tidak ada perpotongan nyata\npersamaan kuadrat memiliki paling banyak 2 akar nyata → garis bertemu parabola paling banyak dua kali",
          "meaning": "Jumlah akar nyata dari persamaan kuadrat hasil substitusi sama dengan jumlah titik perpotongan nyata. Akar berulang dihitung satu titik, bukan dua.",
          "example": "Contoh singgung x² − 6x + 9 = 0 memiliki akar berulang x = 3 dan hanya satu titik (3, 3). Dalam model, akar di luar situasi ditolak dengan alasan, bukan dilupakan."
        },
        "quickGo": {
          "prompt": "Garis y = 5 bertemu y = x² + 1 di dua titik. Berapa banyak akar nyata yang dimiliki persamaan kuadrat hasil substitusi?",
          "choices": [
            {
              "text": "Dua akar nyata berbeda.",
              "correct": true,
              "why": "5 = x² + 1 memberikan x² − 4 = 0, jadi x = 2 atau x = −2: dua akar nyata berbeda dan dua titik."
            },
            {
              "text": "Satu akar nyata berulang.",
              "correct": false,
              "why": "x² − 4 = 0 memiliki dua akar berbeda, 2 dan −2, bukan akar berulang. Satu akar berulang akan menjadi garis singgung."
            },
            {
              "text": "Tidak ada akar nyata.",
              "correct": false,
              "why": "x² − 4 = 0 menghasilkan x = 2 atau x = −2, jadi ada dua akar nyata."
            },
            {
              "text": "Tiga akar nyata.",
              "correct": false,
              "why": "Persamaan hasil substitusi x² − 4 = 0 adalah kuadrat, jadi memiliki paling banyak dua akar nyata."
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
      "body": "x dan y adalah koordinat (tanpa satuan). Persamaan menyatakan y = x + 3 memotong y = x² + 1 di x = 2 atau x = −1; kuadrat berarti dikalikan dengan dirinya sendiri.",
      "notation": "y = x + 3 dan y = x² + 1  →  x + 3 = x² + 1  →  x² − x − 2 = 0  →  (x − 2)(x + 1) = 0  →  x = 2 atau x = −1",
      "caption": "Garis adalah y = x + 3 dan kurva adalah y = x² + 1. Bersama-sama keduanya menghasilkan x² − x − 2 = 0. Titik-titiknya adalah (2, 5) dan (−1, 2), dan setiap pasangan memenuhi kedua persamaan."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "a, b, c adalah koefisien (tanpa satuan); diskriminan adalah b² − 4ac, dan b² (kuadrat) berarti b dikalikan dengan dirinya sendiri. Aturannya menyatakan positif memberi dua titik potong, nol satu titik singgung, negatif tidak memberi titik.",
      "notation": "b² − 4ac > 0: dua titik   ·   b² − 4ac = 0: satu titik singgung   ·   b² − 4ac < 0: tidak ada titik nyata",
      "caption": "Untuk y = x + 3 dan y = x² + 1, persamaan kuadrat yang disusun ulang memiliki diskriminan 9. Nilai positif memberikan dua titik. Nol memberikan satu titik singgung, dan nilai negatif tidak memberikan titik nyata sama sekali."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x adalah koordinat yang tidak diketahui, tanpa satuan. Persamaan menyatakan y = x dan y = x² berpotongan di mana x² − x = 0, sehingga x = 0 atau x = 1; kuadrat berarti dikalikan dengan dirinya sendiri.",
      "notation": "x = x²  →  x² − x = 0  →  x(x − 1) = 0  →  x = 0 atau x = 1  →  (0, 0) dan (1, 1)",
      "caption": "Untuk y = x dan y = x², substitusi menghasilkan x² − x = 0. Pemfaktoran menghasilkan x(x − 1) = 0, sehingga x = 0 atau x = 1. Titik-titiknya adalah (0, 0) dan (1, 1), dan pembagian dengan x menghilangkan titik asal."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "x adalah koordinat yang tidak diketahui, tanpa satuan. Diagram menunjukkan bahwa mensubstitusikan suatu garis ke dalam kuadrat menghasilkan persamaan kuadrat dalam x dengan paling banyak dua akar nyata, sehingga suatu garis dan parabola berpotongan paling banyak dua kali.",
      "notation": "garis ke dalam kuadrat  →  kuadrat dalam x  →  paling banyak dua akar nyata  →  paling banyak dua titik potong",
      "caption": "Garis ke dalam kuadrat menghasilkan persamaan kuadrat dalam x. Persamaan tersebut memiliki paling banyak dua akar nyata. Jadi, garis dan parabola tidak dapat berpotongan tiga kali. Persamaan menjelaskan batasnya, dan gambar hanya menunjukkannya."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Selesaikan y = x + 3 dan y = x² + 1.",
      "steps": [
        {
          "move": "Substitusikan x + 3 untuk y ke dalam kurva: x + 3 = x² + 1.",
          "why": "Kedua ekspresi bernilai sama dengan y, sehingga keduanya bernilai sama satu sama lain. Ini menghilangkan y dan menyisakan satu bilangan yang tidak diketahui."
        },
        {
          "move": "Kumpulkan setiap suku di satu sisi: x² − x − 2 = 0.",
          "why": "Persamaan kuadrat harus bernilai nol sebelum Anda memfaktorkannya. Kurangi kedua sisi dengan x dan 3."
        },
        {
          "move": "Faktorkan: (x − 2)(x + 1) = 0, sehingga x = 2 atau x = −1.",
          "why": "Hasil kali bernilai nol hanya ketika salah satu faktor bernilai nol. Setiap faktor menghasilkan kemungkinan x."
        },
        {
          "move": "Masukkan setiap x ke dalam garis. x = 2 menghasilkan y = 5. x = −1 menghasilkan y = 2.",
          "why": "Titik potong adalah sebuah titik, bukan nilai x. Garis menghasilkan nilai y dengan kerja yang lebih sedikit."
        },
        {
          "move": "Periksa kedua titik pada kedua persamaan: (2, 5) dan (−1, 2) keduanya memenuhi.",
          "why": "Pemeriksaan mendeteksi kesalahan pemasangan atau kesalahan tanda. Kedua persamaan harus berlaku untuk setiap titik."
        }
      ],
      "answer": "(2, 5) dan (−1, 2)"
    },
    {
      "id": "w2",
      "prompt": "Selesaikan y = 2x − 3 dan y = x² − 4x + 6. Jelaskan mengapa hanya ada satu titik potong.",
      "steps": [
        {
          "move": "Substitusikan 2x − 3 untuk y: 2x − 3 = x² − 4x + 6.",
          "why": "Garis sudah dalam bentuk y = ... Garis tersebut dapat langsung menggantikan y pada kurva."
        },
        {
          "move": "Susun ulang: x² − 6x + 9 = 0.",
          "why": "Kurangi kedua sisi dengan 2x dan tambahkan 3. Kemudian gabungkan suku-suku sejenis."
        },
        {
          "move": "Faktorkan: (x − 3)² = 0, sehingga x = 3 adalah akar kembar.",
          "why": "Akar kembar menghitung satu nilai x sebanyak dua kali. Akar ini tidak menghasilkan dua titik yang berbeda."
        },
        {
          "move": "Garis menghasilkan y = 2(3) − 3 = 3, sehingga satu-satunya titik adalah (3, 3).",
          "why": "Diskriminannya adalah nol, sehingga garis menyinggung kurva. Pemeriksaannya adalah 3 = 2(3) − 3 dan 3 = 3² − 4(3) + 6."
        }
      ],
      "answer": "(3, 3), titik singgung dengan akar kembar"
    },
    {
      "id": "w3",
      "prompt": "Selesaikan y = x + 1 dan y = x² + 2. Apa yang dinyatakan oleh hasil tersebut mengenai grafik-grafik tersebut?",
      "steps": [
        {
          "move": "Substitusikan: x + 1 = x² + 2.",
          "why": "Ekspresi linear menggantikan y pada kurva. Tersisa satu nilai yang tidak diketahui."
        },
        {
          "move": "Susun ulang: x² − x + 1 = 0.",
          "why": "Kurangi kedua sisi dengan x dan 1, sehingga persamaan kuadrat bernilai nol."
        },
        {
          "move": "Cari diskriminan: (−1)² − 4(1)(1) = 1 − 4 = −3.",
          "why": "Diskriminan negatif berarti tidak ada akar nyata. Tidak ada x nyata yang dapat dipasangkan dengan y."
        },
        {
          "move": "Tidak ada titik potong nyata: diskriminannya adalah −3, sehingga grafik-grafik tersebut tidak pernah berpotongan.",
          "why": "Tidak ada akar nyata adalah jawaban secara geometri. Ini bukanlah kegagalan untuk menyelesaikan."
        }
      ],
      "answer": "Tidak ada titik potong nyata; diskriminannya adalah −3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Nilai x adalah jawaban akhir, dan nilai y bersifat opsional.",
      "whyItFails": "Titik potong adalah sebuah titik, dan sebuah titik memiliki dua koordinat. x = 2 dan x = −1 saja mendeskripsikan garis vertikal. Keduanya bukanlah titik potong dari y = x + 3 dan y = x² + 1. Titik-titiknya adalah (2, 5) dan (−1, 2).",
      "correction": "Setelah mendapatkan setiap x, masukkan ke dalam garis untuk mendapatkan nilai y-nya. Tuliskan pasangannya secara bersamaan. Kemudian periksa pasangan tersebut pada kedua persamaan.",
      "contrast": {
        "wrong": "x = 2 atau x = −1",
        "right": "(2, 5) dan (−1, 2)"
      }
    },
    {
      "id": "m2",
      "belief": "Persamaan kuadrat selalu memiliki dua titik potong dengan garis.",
      "whyItFails": "Persamaan kuadrat dapat memiliki dua akar, satu akar kembar, atau tidak sama sekali. Ambil y = 2x − 3 dan y = x² − 4x + 6. Keduanya menghasilkan (x − 3)² = 0, sehingga terdapat satu titik singgung. Ambil y = x + 1 dan y = x² + 2. Keduanya menghasilkan diskriminan negatif, sehingga tidak ada titik nyata. Dua adalah nilai maksimum, bukan sebuah kepastian.",
      "correction": "Gunakan diskriminan atau grafik untuk menghitung titik potong. Positif menghasilkan dua, nol menghasilkan satu, dan negatif menghasilkan tidak ada.",
      "contrast": {
        "wrong": "setiap pasangan garis dan kuadrat memiliki dua penyelesaian",
        "right": "dua, satu titik singgung, atau tidak sama sekali, sesuai dengan diskriminannya"
      }
    },
    {
      "id": "m3",
      "belief": "Membagi kedua sisi dengan x adalah penyederhanaan yang aman.",
      "whyItFails": "Untuk y = x dan y = x², substitusi menghasilkan x = x². Pembagian dengan x berasumsi bahwa x bukan nol. Padahal x = 0 menghasilkan titik potong (0, 0). Pembagian tersebut menghilangkan akar tersebut dan hanya menyisakan (1, 1).",
      "correction": "Pindahkan setiap suku ke satu sisi dan faktorkan: x² − x = x(x − 1) = 0. Maka x = 0 atau x = 1. Jangan pernah membagi dengan variabel yang bisa bernilai nol.",
      "contrast": {
        "wrong": "x = x², bagi dengan x, sehingga x = 1",
        "right": "x² − x = x(x − 1) = 0, sehingga x = 0 atau x = 1"
      }
    },
    {
      "id": "m4",
      "belief": "Kedua nilai x dapat dipasangkan dengan kedua nilai y dalam urutan apa pun.",
      "whyItFails": "Setiap y terikat pada satu x melalui garis. Untuk y = x + 3, x = 2 menghasilkan y = 5 dan x = −1 menghasilkan y = 2. Jadi (2, 2) tidak terletak pada kedua grafik tersebut. Nilai y tidak dapat ditukar-tukar.",
      "correction": "Masukkan setiap x secara terpisah. Tuliskan panah dari x tersebut ke nilai y-nya. Kemudian periksa setiap pasangan yang telah selesai pada kedua persamaan.",
      "contrast": {
        "wrong": "x = 2 atau −1. Jadi titik-titiknya adalah (2, 2) dan (−1, 5)",
        "right": "(2, 5) dan (−1, 2), setiap y dihasilkan oleh x-nya sendiri"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Selesaikan y = x + 2 dan y = x².",
      "hint": "Substitusikan x + 2 untuk y. Susun ulang menjadi x² − x − 2 = 0, faktorkan, lalu gunakan garis untuk mendapatkan setiap y.",
      "answer": "(2, 4) dan (−1, 1)",
      "feedback": {
        "correct": "x + 2 = x² menghasilkan x² − x − 2 = 0. Faktor-faktornya adalah (x − 2)(x + 1), sehingga x = 2 atau x = −1. Garis menghasilkan y = 4 dan y = 1. Kedua titik tersebut memenuhi y = x².",
        "incorrect": "Pindahkan setiap suku ke satu sisi: x² − x − 2 = 0. Faktor-faktornya adalah (x − 2)(x + 1). Kemudian masukkan setiap x ke dalam garis untuk mencari nilai y-nya."
      }
    },
    {
      "id": "p2",
      "prompt": "Selesaikan y = 2x dan y = x² + 1. Berapa banyak titik potong yang ada?",
      "hint": "Substitusikan 2x untuk y. Susun ulang menjadi x² − 2x + 1 = 0 dan kenali bentuk kuadrat sempurna.",
      "answer": "Satu titik potong di (1, 2), karena (x − 1)² = 0 memiliki akar kembar.",
      "feedback": {
        "correct": "2x = x² + 1 menghasilkan x² − 2x + 1 = 0. Itu adalah (x − 1)², sehingga x = 1 dan y = 2. Diskriminannya adalah nol, sehingga garis bersinggungan di satu titik.",
        "incorrect": "Persamaan kuadratnya adalah x² − 2x + 1 = 0, yaitu (x − 1)². Akar kembar menghasilkan satu titik, bukan dua: (1, 2)."
      }
    },
    {
      "id": "p3",
      "prompt": "Selesaikan y = x + 4 dan y = x² + 2.",
      "hint": "Substitusikan x + 4 untuk y. Susun ulang, lalu faktorkan persamaan kuadrat yang Anda peroleh.",
      "answer": "(2, 6) dan (−1, 3)",
      "feedback": {
        "correct": "x + 4 = x² + 2 menghasilkan x² − x − 2 = 0, sehingga x = 2 atau x = −1. Garis menghasilkan y = 6 dan y = 3. Kedua pasangan tersebut memenuhi kurva.",
        "incorrect": "Kumpulkan di satu sisi: x² − x − 2 = 0. Faktor-faktornya adalah (x − 2)(x + 1). Masukkan setiap x ke dalam y = x + 4 untuk mendapatkan nilai y-nya."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Selesaikan y = x + 6 dan y = x².",
      "modelAnswer": "(3, 9) dan (−2, 4)",
      "marking": [
        "Menyubstitusikan x + 6 untuk y dan menyusun ulang menjadi x² − x − 6 = 0.",
        "Memfaktorkan menjadi (x − 3)(x + 2) = 0 dan mendapatkan x = 3 atau x = −2.",
        "Menggunakan garis untuk mendapatkan y = 9 dan y = 4, serta memeriksa kedua titik pada kurva."
      ],
      "check": {
        "accepted": [
          "(3, 9) dan (−2, 4)",
          "(3,9),(-2,4)",
          "x = 3, y = 9; x = −2, y = 4",
          "(3, 9) and (−2, 4)"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang peserta didik menyelesaikan y = 2x − 1 dan y = x² − 2x + 3 dan mendapatkan (x − 2)² = 0. Jelaskan apa arti hal ini mengenai grafiknya. Nyatakan titik potongnya. Jelaskan mengapa “hanya satu akar” tidak berarti ada jawaban yang hilang.",
      "modelAnswer": "Persamaan (x − 2)² = 0 memiliki akar kembar di x = 2, sehingga diskriminannya nol dan garis tersebut menyinggung parabola. Garis tersebut menghasilkan y = 2(2) − 1 = 3, jadi satu-satunya titik potong adalah (2, 3). Persamaan kuadrat tersebut memiliki dua akar yang sama, x = 2 dan x = 2, yang menjelaskan titik yang sama; tidak ada titik kedua yang berbeda, jadi tidak ada yang hilang. Diskriminan positif akan memberikan dua nilai x yang berbeda dan dua titik, sementara diskriminan negatif tidak akan memberikan titik riil.",
      "marking": [
        "Menginterpretasikan akar kembar sebagai kasus singgung atau diskriminan nol.",
        "Mendapatkan titik (2, 3) dengan menyubstitusikan x = 2 ke dalam garis.",
        "Menjelaskan bahwa dua akar yang sama berhimpit, jadi satu titik adalah jawaban yang lengkap.",
        "Membedakannya dengan kasus diskriminan positif dan negatif."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Seorang peserta didik menemukan x = 1 dan x = 4 untuk y = x + 1 dan y = x² − 4x + 5, lalu menuliskan solusinya sebagai (1, 1) dan (4, 4). Perbaiki pasangan tersebut dan jelaskan kesalahannya.",
      "modelAnswer": "(1, 2) dan (4, 5). Nilai y harus diperoleh dari menyubstitusikan setiap x ke dalam garis yang sama: 1 + 1 = 2 dan 4 + 1 = 5. Peserta didik menggunakan setiap x sebagai y-nya sendiri, yang bukan aturan garis tersebut.",
      "marking": [
        "Memperbaiki kedua titik menjadi (1, 2) dan (4, 5).",
        "Menjelaskan bahwa koordinat y diperoleh dari garis untuk x tersebut, bukan disalin dari x."
      ],
      "check": {
        "accepted": [
          "(1, 2) dan (4, 5). Nilai y harus diperoleh dari menyubstitusikan setiap x ke dalam garis yang sama: 1 + 1 = 2 dan 4 + 1 = 5. Peserta didik menggunakan setiap x sebagai y-nya sendiri, yang bukan aturan garis tersebut.",
          "(1, 2) dan (4, 5)",
          "(1,2),(4,5)",
          "x = 1, y = 2; x = 4, y = 5",
          "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
          "(1, 2) and (4, 5)"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Pendapatan sebuah bengkel kecil dari penjualan n barang adalah R = 12n − n² pound, dan biayanya adalah C = 2n + 9 pound. Temukan nilai balik modal n dengan menyelesaikan R = C. Jelaskan apa arti kedua solusi tersebut. Nyatakan di mana bengkel tersebut memperoleh keuntungan.",
      "whyItTransfers": "Peserta didik harus mengenali bahwa balik modal berarti kedua ekspresi sama, menyubstitusikan satu ke yang lain, menyelesaikan persamaan kuadrat dalam konteks, lalu menginterpretasikan kedua akar daripada menerimanya secara otomatis. Interval keuntungan memerlukan pembacaan tanda persamaan kuadrat di antara akar-akarnya, yang merupakan pertanyaan berbeda dari menemukan akar-akar. Konteksnya juga membuat kasus dua titik potong menjadi bermakna: satu titik balik modal akan menjadi garis singgung, dan tidak adanya titik riil berarti bengkel tersebut tidak pernah menutup biayanya.",
      "answer": "Tetapkan 12n − n² = 2n + 9. Penyusunan ulang memberikan n² − 10n + 9 = 0, jadi (n − 1)(n − 9) = 0 dan n = 1 atau n = 9. Pada n = 1, R = 11 dan C = 11; pada n = 9, R = 27 dan C = 27. Bengkel balik modal pada 1 barang dan pada 9 barang. Di antaranya, untuk 1 < n < 9, pendapatan lebih besar daripada biaya, jadi mendapatkan keuntungan; di luar interval tersebut mengalami kerugian. Kedua akar dapat diterima karena jumlah barang bulat bisa 1 atau 9.",
      "marking": [
        "Menetapkan ekspresi pendapatan dan biaya sama lalu menyusun ulang menjadi n² − 10n + 9 = 0.",
        "Memfaktorkan atau menyelesaikan persamaan kuadrat untuk mendapatkan n = 1 dan n = 9.",
        "Memeriksa kedua nilai balik modal dalam R dan C.",
        "Menjelaskan bahwa keuntungan terjadi di antara akar-akar, bukan tepat pada akar, dan menyatakan 1 < n < 9."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Selesaikan y = x dan y = x².",
      "answer": "x = x² memberikan x² − x = x(x − 1) = 0, jadi x = 0 atau x = 1. Titik-titiknya adalah (0, 0) dan (1, 1). Membagi dengan x akan menghilangkan titik asal.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tanpa menyelesaikan, berapa banyak titik potong riil yang dimiliki y = x + 5 dan y = x² + 1? Jelaskan menggunakan diskriminan.",
      "answer": "Substitusi memberikan x² − x − 4 = 0. Diskriminannya adalah 1 + 16 = 17, yang positif, jadi ada dua titik potong riil yang berbeda.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Jelaskan mengapa garis dan kurva kuadrat tidak bisa memiliki tiga titik potong.",
      "answer": "Menyubstitusikan garis ke dalam kurva kuadrat menghasilkan persamaan kuadrat dalam satu variabel. Persamaan kuadrat memiliki paling banyak dua akar riil, dan setiap titik potong memberikan salah satu akar tersebut, jadi paling banyak hanya bisa ada dua titik potong.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bisakah Anda menyubstitusikan garis ke dalam kuadrat dan menyusun ulang menjadi kuadrat dalam x?",
    "Bisakah Anda menemukan kedua akar dari kuadrat yang dihasilkan tanpa kehilangan salah satunya?",
    "Bisakah Anda mengubah setiap nilai x menjadi pasangan koordinatnya sendiri menggunakan garis?",
    "Bisakah Anda memeriksa setiap titik potong di kedua persamaan asli?",
    "Bisakah Anda menggunakan diskriminan untuk menentukan apakah ada dua, satu, atau tidak ada titik potong?",
    "Bisakah Anda menginterpretasikan titik potong dan akar yang ditolak dalam konteks grafik atau model?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap persamaan dibacakan sebagai kalimat terpisah, substitusi diumumkan sebagai “ganti y dengan x ditambah tiga”, dan setiap titik potong dibacakan sebagai pasangan koordinat dengan kedua nilainya disebutkan."
    },
    {
      "need": "dyslexia",
      "alternative": "Penyusunan ulang dijabarkan satu operasi per baris, dengan operasi yang disebutkan di antara baris, sehingga pengumpulan suku dan pemfaktoran tidak tersembunyi di dalam blok simbol yang padat."
    },
    {
      "need": "colour-vision",
      "alternative": "Garis dan kurva pada grafik dibedakan oleh persamaan dan labelnya serta oleh warna, dan jumlah titik potong dinyatakan dalam teks di samping gambar."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban diketik. Tidak perlu menyeret garis, mengeklik titik potong, atau memanipulasi grafik."
    },
    {
      "need": "cognitive",
      "alternative": "Ketiga kasus disajikan sebagai struktur berulang: substitusi, susun ulang, diskriminan, selesaikan, pasangkan, periksa. Enam langkah yang sama digunakan dalam setiap contoh yang dikerjakan."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua prosa pengajaran, contoh, latihan, penilaian, dan transfer balik modal bengkel adalah asli dari OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Lingkup disitasi terhadap konten mata pelajaran matematika GCSE yang dipublikasikan untuk persamaan simultan dengan satu persamaan linear dan satu persamaan kuadrat.",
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

export const INDONESIAN_TITLE = "Persamaan simultan dengan kuadrat";
