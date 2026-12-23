import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "rounding",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: pembulatan, estimasi dan aproksimasi",
    "level": "Tahap kunci 2 hingga Tahap kunci 3",
    "note": "Tujuan dirumuskan berdasarkan konten mata pelajaran yang dipublikasikan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Membulatkan bilangan bulat ke puluhan, ratusan, atau ribuan terdekat, dan bilangan desimal ke jumlah tempat desimal tertentu.",
      "evidence": "Pembelajar membulatkan 47 menjadi 50 dan 43 menjadi 40, membulatkan 396 menjadi 400 ke ratusan terdekat, dan membulatkan 0.649 menjadi 0.65 ke dua tempat desimal, sambil menyebutkan kolom yang menentukan pembulatan tersebut."
    },
    {
      "statement": "Memilih tingkat akurasi yang membuat estimasi berguna untuk pertanyaan yang diajukan.",
      "evidence": "Saat ditanya apakah 198 dikalikan 41 bisa bernilai 81.180, pembelajar melakukan estimasi dengan 200 dan 40 untuk mendapatkan 8.000, lalu menolak jawaban tersebut berdasarkan ukurannya alih-alih menghitung ulang."
    },
    {
      "statement": "Menjelaskan mengapa pembulatan dapat mengubah nilai perhitungan nantinya serta sebuah bilangan tunggal.",
      "evidence": "Pembelajar menyatakan bahwa membulatkan kedua faktor sebelum mengalikan dapat menjauhkan estimasi dari hasil eksak, sehingga estimasi hanya memeriksa ukuran dan tidak menggantikan perhitungan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Pada 4.782, di kolom manakah angka 7 berada, dan berapakah nilainya?",
        "answer": "Kolom ratusan, jadi angka 7 bernilai tujuh ratus.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Kolom manakah yang bernilai lebih besar, puluhan atau ratusan?",
        "answer": "Ratusan, karena setiap kolom bernilai sepuluh kali lipat dari kolom di sebelah kanannya.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah stadion mengumumkan sekitar empat puluh delapan ribu orang. Pintu putar mencatat 47.832. Tidak ada yang berbohong dan tidak ada 168 orang yang muncul tiba-tiba. Bilangan eksak diganti dengan bilangan bulat terdekat dengan ukuran yang dipilih untuk pengumuman.",
    "why": "Pembulatan menggantikan suatu bilangan dengan bilangan terdekat dengan akurasi yang dipilih. Akurasi adalah nilai tempat yang Anda bulatkan, sehingga ditentukan sebelum angka apa pun dibaca. Satu angka di sebelah kanan nilai tempat tersebut menunjukkan jaraknya, dan tepat di tengah-tengah adalah konvensi yang harus disepakati."
  },
  "explanation": [
    {
      "heading": "Nilai tempat yang Anda bulatkan menentukan angka mana yang menunjukkan jaraknya",
      "paragraphs": [
        "Membulatkan ke puluhan terdekat berarti jawabannya harus merupakan kelipatan sepuluh. Oleh karena itu, angka satuan akan hilang. Bilangan tersebut berada di antara dua puluhan di kedua sisinya. Empat puluh tiga berjarak tiga dari empat puluh dan tujuh dari lima puluh. Empat puluh adalah yang lebih dekat, jadi 43 menjadi 40. Angka satuan, 3, berada di bawah titik tengah yaitu 5.",
        "Penalaran ini berulang pada setiap ketelitian. Membulatkan ke ratusan terdekat mempertahankan kolom ratusan dan mengosongkan sisanya. Sekarang angka puluhan menyatakan seberapa jauh bilangan tersebut dari setiap ratusan di sekitarnya. Membulatkan ke dua tempat desimal mempertahankan per seratusan dan mengosongkan kolom setelahnya. Tempat desimal ketiga kemudian mengukur jaraknya. Tepat satu angka menentukan jawabannya. Semua angka di bawahnya dibuang tanpa dibaca.",
        "Aturan umum 'lima atau lebih dibulatkan ke atas' didasarkan pada asumsi. Aturan ini mengasumsikan bahwa bilangan tersebut tepat berada di tengah saat angka penentu adalah 5. Lima puluh lima terletak sama dekat dengan lima puluh dan enam puluh. Aturan ini mengasumsikan kita membulatkan ke atas saat terjadi kondisi seri seperti ini. Lihat juga apa yang mengikuti angka penentu. Dengan 4.749, angka penentunya adalah 4, jadi jawabannya adalah 4.700. Dengan 4.751, angka penentunya adalah 5, jadi jawabannya adalah 4.800.",
        "Memilih ketelitian dilakukan sebelum angka apa pun dibaca. Pertanyaan menentukan ketelitian apa yang berguna. Kerumunan di stadion cukup dinyatakan hingga ribuan terdekat. Laporan bank memerlukan nominal yang tepat. Setelah ketelitian dipilih, satu angka melaporkan jaraknya. Begitulah cara ketelitian mengendalikan jawabannya."
      ],
      "taught": {
        "paragraphs": [
          "Akurasi adalah nilai tempat tempat Anda membulatkan angka. Membulatkan 4.782 ke ratusan terdekat berarti jawabannya harus merupakan kelipatan 100, sehingga kolom ratusan adalah kolom terakhir yang dipertahankan. Angka tersebut terletak di antara 4.700 dan 4.800. Hanya angka tepat di sebelah kanan dari akurasi yang mengukur tetangga mana yang lebih dekat: di sini angka puluhannya adalah 8.",
          "Angka penentu 5 atau lebih membulatkan angka yang dipertahankan ke atas; 0 sampai 4 membiarkannya tetap. Semua angka yang lebih jauh ke kanan dibuang tanpa memengaruhi pilihan. Ini berhasil pada setiap akurasi: untuk dua tempat desimal, baca tempat desimal ketiga; untuk puluhan terdekat, baca angka satuan."
        ],
        "keyTerms": [
          "akurasi",
          "terdekat",
          "nilai tempat"
        ],
        "question": "Bulatkan 4.782 ke ratusan terdekat.",
        "choices": [
          {
            "text": "4,800",
            "correct": true,
            "why": "Angka ratusannya adalah 7 dan angka puluhannya adalah 8. Karena 8 adalah 5 atau lebih, bulatkan ke atas menjadi 4.800."
          },
          {
            "text": "4,700",
            "correct": false,
            "why": "Ini membaca angka yang salah. Angka puluhan 8 yang memutuskan, bukan angka satuan 2."
          },
          {
            "text": "5,000",
            "correct": false,
            "why": "Ini membulatkan ke ribuan terdekat, bukan ratusan terdekat. Angka puluhan 8 hanya membulatkan ratusan ke atas."
          },
          {
            "text": "4,780",
            "correct": false,
            "why": "Ini membulatkan ke puluhan terdekat. Ke ratusan terdekat, jawabannya berakhir dengan dua nol."
          }
        ],
        "why": "Angka puluhan terletak tepat di sebelah kanan tempat ratusan, dan 8 membulatkan angka ratusan ke atas.",
        "rule": "Sebutkan kolom tempat Anda membulatkan, baca satu angka di sebelah kanannya, dan bulatkan ke atas jika angka tersebut 5 atau lebih.",
        "formula": {
          "notation": "4.782 ke 100 terdekat:\npertahankan ratusan: 7, baca angka berikutnya: 8\n8 ≥ 5 → bulatkan ke atas\n4.782 → 4.800\n4.749 ke 100 terdekat → 4.700",
          "meaning": "Akurasi menyebutkan kolom terakhir yang dipertahankan. Angka berikutnya mengukur nilai tetangga mana yang lebih dekat.",
          "example": "4.782 berjarak 18 dari 4.800 dan berjarak 82 dari 4.700, jadi 4.800 lebih dekat. Angka puluhan 8 adalah laporan dari jarak tersebut."
        },
        "quickGo": {
          "prompt": "Bulatkan 3.951 ke ratusan terdekat.",
          "choices": [
            {
              "text": "4,000",
              "correct": true,
              "why": "Angka puluhannya adalah 5, jadi angka ratusan 9 dibulatkan ke atas. Sepuluh ratusan menjadi seribu, menambah untuk memberikan 4.000."
            },
            {
              "text": "3,900",
              "correct": false,
              "why": "Ini mengabaikan angka puluhan 5 dan memotongnya. Karena 5 membulatkan ke atas, angka ratusan meningkat."
            },
            {
              "text": "3,950",
              "correct": false,
              "why": "Ini membulatkan ke puluhan terdekat, bukan ratusan terdekat."
            },
            {
              "text": "3,000",
              "correct": false,
              "why": "Ini membulatkan ke bawah ke ribuan terdekat, bukan ke atas pada kolom ratusan."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Titik tengah adalah pilihan, jadi harus disepakati",
      "paragraphs": [
        "Beberapa angka berada tepat di tengah-tengah antara dua kandidat. Tidak ada kandidat yang lebih dekat, jadi uji jarak tidak bisa menentukan. Orang-orang kemudian menyepakati sebuah aturan. Dalam matematika sekolah, angka tengah dibulatkan ke atas. Empat puluh lima jika dibulatkan ke puluhan terdekat menjadi lima puluh. Sebagai contoh lain, 0.65 jika dibulatkan ke satu tempat desimal menjadi 0.7. Ini adalah sebuah konvensi, bukan fakta mengenai angka. Konvensi lain memang ada, dan kalkulator mungkin menggunakan salah satunya.",
        "Angka tengah ditentukan berdasarkan kesepakatan, jadi jawaban apa pun harus menyebutkan aturan mana yang digunakan. Hal itu juga menjelaskan mengapa membulatkan daftar angka sebelum menjumlahkannya bisa menghasilkan total yang berbeda. Setiap keputusan pembulatan angka tengah mendorong total berjalan ke satu arah. Banyak dorongan ke arah yang sama akan terlihat hasilnya. Jawaban yang cermat menyebutkan aturan yang digunakan, sehingga pembaca dapat mengikuti hasilnya."
      ],
      "taught": {
        "paragraphs": [
          "Angka yang tepat berada di tengah-tengah antara dua kandidat memiliki jarak yang sama ke keduanya, sehingga jarak saja tidak bisa menentukan. 0.65 berada di tengah-tengah antara 0.6 dan 0.7. Dalam matematika sekolah, konvensi yang digunakan adalah pembulatan ke atas jika tepat di tengah, jadi 0.65 jika dibulatkan ke satu tempat desimal menjadi 0.7. Empat puluh lima jika dibulatkan ke puluhan terdekat menjadi 50.",
          "Ini adalah sebuah konvensi, bukan fakta tentang angka, dan sistem lain terkadang menggunakan aturan tengah yang berbeda. Nyatakan aturan mana yang Anda gunakan. Membulatkan daftar angka sebelum menjumlahkannya juga dapat mengubah totalnya, karena setiap pembulatan tengah menggeser total berjalan ke arah yang disepakati."
        ],
        "keyTerms": [
          "di tengah-tengah",
          "konvensi",
          "tengah"
        ],
        "question": "Berapa hasil pembulatan 0.65 ke satu tempat desimal menurut aturan sekolah yang umum?",
        "choices": [
          {
            "text": "0.7",
            "correct": true,
            "why": "0.65 berada tepat di tengah-tengah antara 0.6 dan 0.7, dan konvensi sekolah membulatkan nilai tengah ke atas."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Ini membulatkan nilai tengah ke bawah. Konvensi sekolah membulatkan kasus tepat di tengah ke atas."
          },
          {
            "text": "0.65",
            "correct": false,
            "why": "Pertanyaan meminta satu tempat desimal, jadi hanya satu angka yang boleh tersisa di belakang titik."
          },
          {
            "text": "1.0",
            "correct": false,
            "why": "Ini bukan yang terdekat dengan 0.65. Jaraknya jauh lebih besar daripada ke 0.6 maupun ke 0.7."
          }
        ],
        "why": "Nilai tepat di tengah memerlukan aturan pembulatan, dan konvensi sekolah membulatkannya ke atas.",
        "rule": "Angka yang tepat berada di tengah antara dua nilai pembulatan akan dibulatkan ke atas menurut konvensi sekolah, dan aturan yang digunakan harus dinyatakan.",
        "formula": {
          "notation": "0.65 berada di tengah-tengah antara 0.6 dan 0.7\nkonvensi sekolah: nilai tengah dibulatkan ke atas\n0.65 → 0.7\n45 ke puluhan terdekat → 50\n2.34 → 2.3; 2.35 → 2.4",
          "meaning": "Ketika kedua jaraknya sama, aturan tengah yang disepakati menjadi penentu. Berdasarkan konvensi, nilai tengah dibulatkan ke atas.",
          "example": "2.35 ke satu tempat desimal berada tepat di tengah, sehingga dibulatkan ke atas menjadi 2.4. Angka 2.34 berada di bawah nilai tengah, jadi tetap menjadi 2.3."
        },
        "quickGo": {
          "prompt": "Berapa hasil pembulatan 3.45 ke satu tempat desimal menggunakan aturan pembulatan tengah ke atas?",
          "choices": [
            {
              "text": "3.5",
              "correct": true,
              "why": "3.45 berada tepat di tengah-tengah antara 3.4 dan 3.5, jadi aturan tengah membulatkannya ke atas menjadi 3.5."
            },
            {
              "text": "3.4",
              "correct": false,
              "why": "Ini membulatkan nilai tengah ke bawah. Berdasarkan konvensi sekolah, nilai tepat di tengah dibulatkan ke atas."
            },
            {
              "text": "3.46",
              "correct": false,
              "why": "Ini memiliki dua tempat desimal, bukan satu, dan tidak dibulatkan."
            },
            {
              "text": "4.0",
              "correct": false,
              "why": "Ini dibulatkan ke bilangan bulat terdekat, bukan ke satu tempat desimal."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Pembulatan berantai, dan estimasi bukanlah jawaban",
      "paragraphs": [
        "Satu angka yang dibulatkan dapat memaksa setiap angka di atasnya untuk berubah. Ambil 9.96 yang dibulatkan ke satu tempat desimal. Angka per seratusan, yaitu 6, mendorong kolom per sepuluhan dari sembilan naik menjadi sepuluh. Sepuluh pada kolom per sepuluhan berpindah ke kolom satuan. Oleh karena itu jawabannya adalah 10.0, bukan 9.10. Perpindahan ini berperilaku persis seperti penjumlahan bersusun. Itulah sebabnya sebuah jawaban bisa bertambah satu angka lagi.",
        "Estimasi yang dibuat dari nilai-nilai yang dibulatkan hanya memberikan ukuran. Estimasi tidak pernah menggantikan nilai eksak. Dua ratus dikali empat puluh adalah delapan ribu. Hasil seperti 81,180 memiliki ukuran yang salah, jadi kesalahan terjadi di suatu tempat. Namun hasil seperti 8,118 juga memiliki ukuran yang sama. Hanya perkalian eksak yang bisa memutuskan di antara keduanya. Estimasi dapat menolak suatu jawaban. Estimasi tidak dapat mengonfirmasi jawaban.",
        "Pemeriksaan yang sama berlaku untuk selisih atau hasil bagi. Bulatkan kedua angka ke ukuran yang mudah, lalu lakukan aritmetika yang sederhana. Toko menggunakan cara ini untuk mengetahui total kasir yang salah dalam sekejap. Ingatlah bahwa estimasi hanya melaporkan besaran. Tuliskan hasil eksak sebagai jawabannya."
      ],
      "taught": {
        "paragraphs": [
          "Membulatkan satu digit ke atas dapat menyebabkan penambahan ke kolom di sebelah kirinya. Pada 9.96 ke satu tempat desimal, angka per seratusan 6 membulatkan angka persepuluhan 9 ke atas menjadi 10. Sepuluh persepuluhan berpindah ke kolom satuan, jadi jawabannya adalah 10.0, bukan 9.10. Pertahankan jumlah tempat desimal yang ditentukan karena angka nol menunjukkan akurasi yang diminta.",
          "Perkiraan mengganti angka-angka dengan angka yang dibulatkan, sehingga hanya melaporkan ukurannya. Ini dapat menolak jawaban dengan besaran yang salah, tetapi tidak dapat memastikan digit yang tepat. Untuk 412 × 19, 400 × 20 = 8,000 menyingkirkan 81,200, namun 7,940 juga memiliki ukuran yang benar. Hanya perhitungan eksak yang dapat menentukan pilihan di antara jawaban yang masuk akal."
        ],
        "keyTerms": [
          "berpindah ke kolom satuan",
          "perkiraan"
        ],
        "question": "Berapa 9.96 dibulatkan ke satu tempat desimal?",
        "choices": [
          {
            "text": "10.0",
            "correct": true,
            "why": "Angka per seratusan 6 membulatkan persepuluhan 9 ke atas. Ini memindahkan satu satuan utuh, sehingga 9.96 menjadi 10.0."
          },
          {
            "text": "9.10",
            "correct": false,
            "why": "Satu kolom desimal tidak dapat menampung 10. Sepuluh persepuluhan berpindah ke kolom satuan untuk membuat 10.0."
          },
          {
            "text": "9.9",
            "correct": false,
            "why": "Ini membulatkan ke bawah. Angka per seratusan adalah 6, yaitu 5 atau lebih, jadi angka persepuluhan dibulatkan ke atas."
          },
          {
            "text": "10.96",
            "correct": false,
            "why": "Ini membulatkan ke bilangan bulat tetapi meninggalkan angka desimal lama. Satu tempat desimal hanya menyisakan kolom persepuluhan."
          }
        ],
        "why": "Sepuluh persepuluhan berpindah ke kolom satuan, dan tempat persepuluhan ditunjukkan sebagai 0 untuk mempertahankan satu tempat desimal.",
        "rule": "Ketika pembulatan ke atas membuat angka menjadi 10, pindahkan ke kolom berikutnya di sebelah kiri dan pertahankan nol di tempat yang dibulatkan.",
        "formula": {
          "notation": "9.96 ke 1 d.p.\nangka per seratusan 6 membulatkan 9 ke atas\n9.9 + 0.1 = 10.0\nperkiraan: 412 × 19 ≈ 400 × 20 = 8,000",
          "meaning": "Digit yang dibulatkan mencapai sepuluh dan berpindah ke kiri. Perkiraan memberikan ukuran tetapi bukan digit yang tepat.",
          "example": "Hasil perkalian eksak 412 × 19 adalah 7,828, yang sesuai dengan perkiraan 8,000. Jawaban 78,280 sepuluh kali terlalu besar dan ditolak."
        },
        "quickGo": {
          "prompt": "Sebuah perkiraan memberikan 298 × 41 ≈ 300 × 40 = 12,000. Hasil mana yang tidak mungkin?",
          "choices": [
            {
              "text": "121,770",
              "correct": true,
              "why": "Ini sekitar sepuluh kali 12,000, jadi besarannya jauh di luar apa yang diperbolehkan oleh perkiraan."
            },
            {
              "text": "12,177",
              "correct": false,
              "why": "Ini dekat dengan 12,000, jadi memiliki ukuran yang masuk akal. Perkiraan tidak dapat menolaknya."
            },
            {
              "text": "11,800",
              "correct": false,
              "why": "Ini dekat dengan 12,000 dan memiliki ukuran yang benar. Perkiraan tidak dapat membuktikan atau menolaknya berdasarkan ukuran saja."
            },
            {
              "text": "12,500",
              "correct": false,
              "why": "Ini sedikit di atas 12,000, yang merupakan ukuran yang masuk akal untuk hasil perkalian."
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
      "body": "Daftar ini menunjukkan 47 dibulatkan menjadi 50, 396 dibulatkan menjadi 400, dan 0.649 dibulatkan menjadi 0.65 ke dua tempat desimal, masing-masing ke nilai tempat terdekat yang disebutkan.",
      "notation": "47 → 50 (puluhan terdekat) · 396 → 400 (ratusan terdekat) · 0.649 → 0.65 (2 d.p.)",
      "caption": "Akurasi dipilih terlebih dahulu. Ini menentukan angka mana yang mengukur jarak ke dua nilai terdekat. Bulatkan 47 ke puluhan terdekat dan angka satuan yang menentukan. Bulatkan 0.649 ke dua tempat desimal dan tempat ketiga yang menentukan."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "Garis bilangan menunjukkan 47 di antara 40 dan 50. Nilai ini lebih dekat ke 50, jadi pembulatan ke puluhan terdekat memberikan 50.",
      "notation": "40 — 45 — 47 — 50",
      "caption": "Empat puluh tujuh berjarak tiga dari lima puluh dan tujuh dari empat puluh. Puluhan yang lebih dekat adalah lima puluh, jadi dibulatkan ke atas. Tanda tengah di empat puluh lima adalah batas yang ditentukan aturan 5. Angka di kiri tanda tersebut dibulatkan ke bawah.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 40,
          "max": 50,
          "ticks": [
            {
              "value": 45,
              "label": "45 tengah"
            }
          ],
          "marks": [
            {
              "value": 40,
              "label": "40",
              "tone": "muted"
            },
            {
              "value": 47,
              "label": "47"
            },
            {
              "value": 50,
              "label": "50",
              "tone": "muted"
            }
          ]
        },
        "caption": "47 terletak tiga langkah dari 50 dan tujuh dari 40, dan tanda di 45 menandai batas tengah yang ditentukan aturan. Karena 47 terletak di kanan batas tersebut, angka ini dibulatkan ke atas menjadi 50, bukan ke bawah ke 40; jarak ke setiap ujung adalah penentu pilihannya."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "Gambar menunjukkan 4 puluhan dan 7 keping satuan lepas. Tujuh lebih dekat ke satu baris sepuluh penuh, jadi pembulatan ke puluhan terdekat memberikan 5 puluhan.",
      "notation": "4 puluhan + 7 lepas → 5 puluhan",
      "caption": "Tujuh keping satuan lepas duduk lebih dekat ke satu baris sepuluh penuh. Kepingan ini lebih jauh dari baris kosong. Itulah uji jarak yang digambarkan sebagai gambar. Kepingan lepas sebanyak 5 atau lebih melengkapi baris berikutnya, dan 4 atau kurang tetap di belakang."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Bulatkan 4.782 ke ratusan terdekat.",
      "steps": [
        {
          "move": "Sebutkan kolom yang akan dibulatkan. Itu adalah kolom ratusan, tempat angka 7 berada.",
          "why": "Akurasi menyebutkan kolom terakhir yang bertahan. Setiap kolom di kanannya dibuang. Jadi sebutkan kolom sebelum Anda memutuskan."
        },
        {
          "move": "Baca angka tepat di kanannya. Itu adalah angka puluhan, yaitu 8.",
          "why": "Angka itu melaporkan jarak ke dua ratusan tetangganya. Itu adalah satu-satunya angka yang dapat mengubah jawabannya."
        },
        {
          "move": "Angka 8 adalah lima atau lebih, jadi ratusan naik dan sisanya menjadi nol. Jawabannya adalah 4.800.",
          "why": "4.782 berjarak delapan belas dari 4.800 dan delapan puluh dua dari 4.700. Angka 8 adalah yang memberi tahu Anda 4.800 lebih dekat."
        }
      ],
      "answer": "4,800"
    },
    {
      "id": "w2",
      "prompt": "Bulatkan 0.649 ke dua tempat desimal, dan sebutkan mengapa jawabannya memerlukan tempat ketiga.",
      "steps": [
        {
          "move": "Simpan dua kolom setelah titik. Angka perseratusan adalah angka terakhir yang disimpan.",
          "why": "Dua tempat desimal berarti persepuluhan dan perseratusan. Menyebutkan kolom yang bertahan menghentikan pembulatan agar tidak jatuh pada angka yang salah."
        },
        {
          "move": "Baca tempat desimal ketiga, yaitu 9. Itu adalah lima atau lebih, jadi perseratusan naik satu.",
          "why": "Angka 9 mengukur jarak ke perseratusan tetangganya. Angka ini lebih dekat ke 0.65 daripada ke 0.64."
        },
        {
          "move": "Tulis 0.65, dengan dua tempat desimal dan tidak ada angka tambahan.",
          "why": "Tempat ketiga akan mengklaim akurasi yang baru saja dihapus oleh pembulatan. Jawaban hanya memberikan presisi yang diminta."
        }
      ],
      "answer": "0.65"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Angka terakhir dari bilangan menentukan apakah harus dibulatkan ke atas.",
      "whyItFails": "Angka terakhir hanya mengukur jarak untuk kolom di kirinya. Bulatkan 4.782 ke ratusan terdekat dengan membaca 2 dan Anda mendapatkan 4.700. Itu berjarak delapan puluh dua. 4.800 hanya berjarak delapan belas. Angka yang penting duduk tepat di kanan akurasi. Angka akhir tidak pernah penting.",
      "correction": "Sebutkan kolom yang Anda bulatkan terlebih dahulu. Kemudian baca satu angka di kanannya. Setiap angka lebih jauh ke kanan dibuang tanpa dilihat. Tidak ada dari angka tersebut yang dapat mengubah tetangga mana yang lebih dekat.",
      "contrast": {
        "wrong": "4.782 ke ratusan terdekat adalah 4.700, ditentukan oleh 2 terakhir",
        "right": "4.782 ke ratusan terdekat adalah 4.800, ditentukan oleh 8 di kolom puluhan"
      }
    },
    {
      "id": "m2",
      "belief": "Estimasi yang dekat dengan jawaban Anda membuktikan jawaban tersebut benar.",
      "whyItFails": "Pembulatan mengubah angka sebelum perhitungan. Jadi estimasi menyatakan ukuran, bukan pengecekan angka. Dua ratus dikali empat puluh adalah delapan ribu. Baik 8.118 maupun 7.940 sesuai dengan ukuran itu, dan paling banyak satu yang merupakan hasil kalinya. Estimasi dapat menolak ukuran yang salah. Estimasi tidak dapat mengonfirmasi ukuran yang benar.",
      "correction": "Gunakan estimasi untuk menolak jawaban dengan ukuran yang salah. Kemudian lakukan perhitungan yang tepat. Periksa dengan cara lain, dengan metode kedua atau dengan bekerja mundur. Kesepakatan dalam ukuran diperlukan, dan itu tidak cukup.",
      "contrast": {
        "wrong": "198 × 41 ≈ 8.000, jadi 8.118 pasti benar",
        "right": "198 × 41 ≈ 8.000, yang menyingkirkan 81.180 tetapi menyisakan angka-angka untuk perhitungan tepat"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Bulatkan 3.951 ke ratusan terdekat.",
      "hint": "Temukan angka ratusan terlebih dahulu. Kemudian baca hanya angka di kanannya.",
      "answer": "4.000, karena angka puluhan 5 membulatkan ratusan ke atas dan simpanan mencapai ribuan",
      "feedback": {
        "correct": "Anda mengikuti simpanan tersebut. Di situlah jenis soal ini biasanya salah.",
        "incorrect": "Angka ratusan adalah 9. Membulatkannya ke atas membuat sepuluh ratusan, dan itu menyimpan ke ribuan."
      }
    },
    {
      "id": "p2",
      "prompt": "Bulatkan 6.487 ke dua tempat desimal.",
      "hint": "Sebutkan kolom yang bertahan. Kemudian baca angka tepat setelahnya.",
      "answer": "6.49, karena tempat desimal ketiga adalah 7",
      "feedback": {
        "correct": "Dua tempat disimpan, dan tempat ketiga menentukan jawabannya.",
        "incorrect": "Angka perseratusan adalah 8 dan angka berikutnya adalah 7. Jadi perseratusan naik menjadi 9."
      }
    },
    {
      "id": "p3",
      "prompt": "Estimasi 397 × 21. Sebutkan apakah 8.337 masuk akal.",
      "hint": "Bulatkan 397 ke 400 dan 21 ke 20. Kalikan angka-angka tersebut sebagai gantinya.",
      "answer": "Sekitar 8.000, jadi 8.337 masuk akal tetapi estimasi tidak dapat mengonfirmasinya",
      "feedback": {
        "correct": "Anda menggunakan estimasi untuk apa yang bisa dilakukannya, dan tidak lebih.",
        "incorrect": "Empat ratus dikali dua puluh adalah delapan ribu. Jawaban di dekat delapan ribu masuk akal, dan itu belum terbukti."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Bulatkan 0.649 ke dua tempat desimal.",
      "modelAnswer": "0.65",
      "marking": [
        "Tetap menggunakan tepat dua tempat desimal dalam jawabannya.",
        "Membulatkan angka per seratus ke atas karena angka desimal ketiga adalah 9.",
        "Menolak 0.650 sebagai jawaban dengan tiga tempat desimal, meskipun nilainya sama dengan 0.65, karena tidak menunjukkan tingkat ketelitian yang diminta."
      ],
      "check": {
        "accepted": [
          "0.65",
          ".65"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang pembelajar membulatkan 4.782 ke ratusan terdekat dan menulis 4.700, dengan penjelasan bahwa angka terakhir adalah 2 jadi angkanya dibulatkan ke bawah. Jelaskan apa yang salah.",
      "modelAnswer": "Mereka melihat angka terakhir dan bukannya angka tepat di sebelah kanan kolom ratusan. Membulatkan ke ratusan terdekat mempertahankan angka ratusan dan mengosongkan angka puluhan dan satuan, jadi angka puluhan, yaitu 8, yang menentukan: 4.782 berjarak delapan belas dari 4.800 dan delapan puluh dua dari 4.700, jadi 4.800 lebih dekat. Angka 2 dibuang dan tidak pernah digunakan untuk menentukan.",
      "marking": [
        "Mengidentifikasi bahwa angka yang salah digunakan untuk menentukan.",
        "Menyebutkan angka puluhan sebagai penentu jarak.",
        "Memberikan jawaban 4.800 dan mendukungnya dengan jarak ke setiap ratusan di sekitarnya."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Seorang murid ingin estimasi cepat dari 48 × 21. Haruskah murid itu membulatkan kedua angka ke puluhan terdekat atau ke ratusan terdekat? Jelaskan pilihan mana yang memberikan estimasi lebih berguna dan mengapa.",
      "modelAnswer": "Bulatkan keduanya ke puluhan terdekat: 48 menjadi 50 dan 21 menjadi 20, menghasilkan 50 × 20 = 1.000. Ini mendekati hasil eksak 1.008 dan mempertahankan besaran kedua faktor. Membulatkan ke ratusan terdekat akan menghasilkan 0 × 0 = 0 untuk 48 dan 21, yang merusak estimasi. Ketelitian harus sesuai dengan besaran angka dan tujuan estimasi.",
      "marking": [
        "Memilih puluhan terdekat daripada ratusan terdekat.",
        "Memberikan estimasi 50 × 20 = 1.000 (atau setara yang benar).",
        "Menjelaskan bahwa membulatkan angka-angka ini ke ratusan menghilangkan besarannya dan membuat estimasi tidak berguna."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Seorang murid membulatkan 2.49 menjadi 2.5 lalu mengalikannya dengan 4, mendapatkan 10. Hasil kali eksaknya adalah 9.96. Jelaskan mengapa hasil perhitungan yang dibulatkan lebih besar. Nyatakan apakah estimasi tersebut masih berguna.",
      "modelAnswer": "2.49 dibulatkan ke atas menjadi 2.5, jadi faktor yang dibulatkan lebih besar daripada faktor eksaknya. Mengalikannya dengan 4 mempertahankan peningkatan tersebut, menghasilkan 10 dan bukan 9.96. Selisihnya adalah 0.04, yang kecil, jadi estimasi tersebut berguna untuk memeriksa besaran jawaban, tetapi tidak boleh dilaporkan sebagai hasil kali eksak. Pembulatan mengubah nilai perhitungan selanjutnya, bukan hanya tampilan angkanya.",
      "marking": [
        "Mengidentifikasi bahwa 2.49 dibulatkan ke atas, jadi faktor yang dibulatkan lebih besar.",
        "Menjelaskan bahwa peningkatan tersebut terbawa ke hasil kali, memberikan 10 dan bukan 9.96.",
        "Menyatakan bahwa estimasi tersebut berguna untuk pemeriksaan besaran tetapi bukan jawaban eksak."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah badan amal melaporkan bahwa 12.847 orang menghadiri suatu acara, dan surat kabar mencetak 'sekitar 13.000'. Surat kabar kedua mencetak 'sekitar 12.800'. Keduanya dibulatkan dari jumlah yang sama. Jelaskan tingkat ketelitian yang dipilih masing-masing surat kabar. Nyatakan mana yang lebih berguna bagi pembaca yang sedang memeriksa kapasitas stadion 13.000 kursi.",
      "whyItTransfers": "Pembelajar harus memilih tingkat ketelitian untuk suatu tujuan daripada sekadar untuk angka, dan menjustifikasi satu pembulatan sebagai lebih berguna daripada yang lain. Penilaian itu adalah keterampilannya, dan tidak terlihat dalam latihan pembulatan.",
      "answer": "Surat kabar pertama membulatkan ke ribuan terdekat dan yang kedua ke ratusan terdekat. Untuk pertanyaan stadion, ribuan terdekat lebih berguna, karena perbandingannya terhadap kapasitas sekitar tiga belas ribu dan 13.000 menjawabnya secara langsung.",
      "marking": [
        "Menyebutkan tingkat ketelitian yang digunakan setiap surat kabar.",
        "Menghubungkan pilihan ketelitian dengan pertanyaan yang diajukan pembaca.",
        "Menjustifikasi satu pilihan daripada menyatakan keduanya sama baiknya."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Bulatkan 47 ke puluhan terdekat.",
      "answer": "50, karena berjarak tiga dari lima puluh dan tujuh dari empat puluh.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Bulatkan 9.96 ke satu tempat desimal.",
      "answer": "10.0, karena membulatkan persepuluhan ke atas berpengaruh ke satuan.",
      "when": "month-later"
    },
    {
      "id": "x3",
      "prompt": "Bulatkan 3.847 ke ratusan terdekat dan ke puluhan terdekat. Jelaskan mengapa jawabannya berbeda.",
      "answer": "Ke ratusan terdekat menjadi 3.800, karena angka puluhannya adalah 4. Ke puluhan terdekat menjadi 3.850, karena angka satuannya adalah 7. Tingkat ketelitian mengubah angka mana yang menentukan.",
      "when": "week-later"
    }
  ],
  "summary": [
    "Dapatkah Anda memilih ketelitian dan hanya membaca angka penentu?",
    "Dapatkah Anda menjelaskan mengapa nilai tengah memerlukan kesepakatan konvensi?",
    "Dapatkah Anda menangani pembulatan yang membawa nilai ke atas dan menggunakan estimasi untuk menolak besaran yang salah?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kolom yang dibulatkan dan angka penentu diumumkan dengan namanya, sehingga keputusan dapat diambil tanpa melihat angka mana yang berdekatan."
    },
    {
      "need": "dyslexia",
      "alternative": "Angka ditampilkan dengan tajuk kolom dan angka penentu diberi kotak, sehingga posisi yang dibaca terlihat jelas dan bukan sekadar disimpulkan."
    },
    {
      "need": "colour-vision",
      "alternative": "Angka penentu ditandai dengan kotak dan label, tidak pernah hanya dengan warna."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, latihan, dan penilaian dalam pelajaran ini adalah asli untuk OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan disitasi terhadap konten subjek matematika GCSE yang diterbitkan untuk angka.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tim kurikulum OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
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

export const INDONESIAN_TITLE = "Pembulatan dan estimasi";
