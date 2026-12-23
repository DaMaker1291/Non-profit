import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "proportion",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, rasio, proporsi, dan tingkat perubahan: proporsi senilai dan berbanding terbalik, konstanta proporsi, dan grafik hubungan proporsional",
    "level": "Tahap kunci 3 hingga GCSE Foundation dan Higher",
    "note": "Cakupan dikutip dari konten subjek yang dipublikasikan. Pelajaran ini menurunkan hubungan senilai dan berbanding terbalik dari invarian mereka, menggunakan tabel dan grafik, dan tidak menganggap setiap garis lurus sebagai proporsional. Tidak ada spesifikasi atau teks buku teks yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Menentukan apakah dua besaran berbanding senilai dengan menguji apakah hasil baginya konstan, dan mencari konstanta proporsi.",
      "evidence": "Diberikan tabel di mana setiap y dibagi x adalah 3.5, pembelajar mengidentifikasi proporsi senilai, menulis y = 3.5x, dan menjelaskan mengapa tabel yang selisihnya konstan tetapi hasil baginya tidak konstan bukanlah proporsi."
    },
    {
      "statement": "Menggunakan proporsi senilai untuk menskalakan suatu besaran, termasuk besaran yang tidak ada di dalam tabel, dan memeriksa hasilnya terhadap tarif satuan.",
      "evidence": "Pembelajar menemukan bahwa 5 kg berharga £12.50, menghitung tarif satuan £2.50 per kg, dan menggunakannya untuk menemukan harga 8 kg sebesar £20 alih-alih menebak-nebak dengan menambahkan £12.50 dan £7.50."
    },
    {
      "statement": "Mengenali proporsi berbanding terbalik dari hasil kali yang konstan, menggunakan y = k/x, dan membedakannya dari hubungan yang sekadar menurun.",
      "evidence": "Pembelajar menunjukkan bahwa enam pekerja memerlukan waktu delapan hari dan empat pekerja memerlukan waktu dua belas hari karena keduanya menghasilkan 48 hari-pekerja, dan menolak y = 10 − x sebagai proporsi berbanding terbalik karena hasil kalinya tidak konstan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "ratio"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Suatu resep menggunakan 2 bagian tepung untuk 3 bagian susu. Pecahan berapa dari campuran tersebut yang berupa tepung?",
        "answer": "2/5. Seluruhnya memiliki 2 + 3 = 5 bagian, jadi tepungnya adalah dua dari lima bagian tersebut; 2/3 akan membandingkan tepung dengan susu alih-alih dengan keseluruhannya.",
        "targets": [
          "ratio"
        ]
      },
      {
        "id": "d2",
        "question": "Sederhanakan rasio 18 : 24.",
        "answer": "3 : 4, setelah membagi kedua bagian dengan 6. Perbandingannya tidak berubah karena kedua besaran dibagi dengan angka yang sama.",
        "targets": [
          "ratio"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Satu toko menjual kentang seharga £2.50 per kilogram. Toko lain mengenakan biaya pengiriman £5 ditambah £2 per kilogram. Kedua harga naik seiring beratnya, tetapi hanya satu yang proporsional. Yang mana, dan bagaimana Anda mengetahuinya?",
    "why": "Proporsi adalah matematika dari tarif tetap. Proporsi senilai menjaga hasil bagi tetap konstan, sedangkan proporsi berbanding terbalik menjaga hasil kali tetap konstan. Uji invarian tersebut sebelum menulis persamaan apa pun."
  },
  "explanation": [
    {
      "heading": "Proporsi langsung memiliki hasil bagi yang konstan",
      "paragraphs": [
        "Dua jumlah berada dalam proporsi langsung ketika masing-masing merupakan kelipatan tetap dari jumlah yang lain. Ditulis sebagai persamaan, y = kx, di mana k adalah konstanta proporsionalitas. Bagilah y dengan x untuk setiap pasangan yang cocok dan Anda akan mendapatkan k. Hasil bagi ini adalah pengujian dan jawabannya dalam satu langkah. Sebuah gerai pasar mengenakan biaya £2,50 untuk setiap kilogram apel. Setiap berat memberikan hasil bagi yang sama, yaitu 2,50. Kalikan berat dengan dua dan harganya juga berlipat ganda. Semakin kuat tarifnya, semakin curam garisnya. Titik-titik tersebut terletak pada garis lurus yang melewati (0, 0).",
        "Sebuah garis lurus dengan sendirinya tidak membuktikan proporsi langsung. Sebuah taksi mengenakan biaya awal £3 ditambah £2 untuk setiap kilometer. Biayanya adalah 2d + 3, yang lurus tetapi tidak proporsional. Untuk d = 4, hasil bagianya adalah 2,75. Untuk d = 9, hasil bagianya adalah 2,33. Biaya awal dibayarkan satu kali, sehingga biaya tersebut tidak pernah bertambah seiring dengan jarak. Itulah sebabnya garis tersebut harus melewati titik asal. Pemeriksaan hasil bagi langsung mendeteksi biaya tetap tersembunyi."
      ],
      "taught": {
        "paragraphs": [
          "Dua besaran berada dalam proporsi langsung ketika masing-masing merupakan kelipatan tetap dari yang lain, ditulis sebagai y = kx di mana k adalah konstanta proporsionalitas. Bagilah y dengan x untuk setiap pasangan yang cocok untuk mendapatkan k. Dengan harga £2,50 per kilogram, setiap berat memberikan hasil bagi 2,50; menggandakan berat akan menggandakan biaya. Titik-titik tersebut terletak pada garis lurus melalui titik asal.",
          "Sebuah garis lurus saja tidak membuktikan proporsi langsung. Tarif taksi mematok £3 di awal ditambah £2 per kilometer, sehingga C = 2d + 3; pada d = 4 hasilnya adalah 11/4 = 2,75, dan pada d = 9 hasilnya adalah 21/9 ≈ 2,33. Biaya awal tetap tidak bertambah seiring jarak, sehingga hasil baginya berubah dan garisnya meleset dari titik asal."
        ],
        "keyTerms": [
          "proporsi langsung",
          "konstanta proporsionalitas",
          "titik asal"
        ],
        "question": "Tabel menunjukkan massa 2 kg → £5, 4 kg → £10 dan 6 kg → £15. Apakah biaya berbanding lurus dengan massa?",
        "choices": [
          {
            "text": "Ya, karena setiap pasangan memberikan nilai 2,5 ketika biaya dibagi dengan massa.",
            "correct": true,
            "why": "5 ÷ 2 = 2,5, 10 ÷ 4 = 2,5 dan 15 ÷ 6 = 2,5. Hasil baginya konstan, sehingga biaya berbanding lurus."
          },
          {
            "text": "Tidak, karena biaya meningkat seiring bertambahnya massa.",
            "correct": false,
            "why": "Proporsi langsung memang meningkat seiring peningkatan kuantitas lainnya. Ujiannya adalah hasil bagi yang konstan, dan di sini nilainya adalah 2,5."
          },
          {
            "text": "Ya, karena garis lurus apa pun bersifat proporsional.",
            "correct": false,
            "why": "Garis lurus dengan biaya tetap tidak bersifat proporsional. Garis harus melalui titik asal, dan hasil bagi yang konstan menghasilkan 2,5 di sini."
          },
          {
            "text": "Tidak, karena 2, 4, dan 6 tidak sebanding.",
            "correct": false,
            "why": "Massa berada dalam rasio 1 : 2 : 3, dan biayanya berada dalam rasio yang sama. Hasil baginya adalah 2,5 setiap saat."
          }
        ],
        "why": "Bagilah setiap biaya dengan massanya: 5/2 = 10/4 = 15/6 = 2,5, sehingga hasil baginya konstan dan hubungannya adalah proporsi langsung.",
        "rule": "Dua kuantitas berbanding lurus ketika hasil baginya konstan, sehingga y = kx dan grafiknya melalui titik asal.",
        "formula": {
          "notation": "y = kx, k = y ÷ x\n2 kg → £5: k = 5 ÷ 2 = 2,5\n4 kg → £10: k = 10 ÷ 4 = 2,5\n6 kg → £15: k = 15 ÷ 6 = 2,5\ntaksi: £11 ÷ 4 = 2,75, £21 ÷ 9 ≈ 2,33   (tidak konstan)",
          "meaning": "Hasil bagi yang konstan adalah uji untuk proporsi langsung. Biaya tetap yang ditambahkan ke suatu tarif mengubah hasil bagi, sehingga hubungannya bersifat linear tetapi tidak proporsional.",
          "example": "Dengan harga £2,50 per kilogram, 5 kg berharga £12,50 dan 8 kg berharga £20. Kedua hasil baginya adalah 2,50, dan grafiknya adalah garis lurus melalui (0, 0)."
        },
        "quickGo": {
          "prompt": "Lima kilogram apel berharga £16 dan delapan kilogram berharga £25,60. Apakah ini menunjukkan proporsi langsung, dan berapa nilai k?",
          "choices": [
            {
              "text": "Ya, k = £3,20 per kg.",
              "correct": true,
              "why": "16 ÷ 5 = 3,20 dan 25,60 ÷ 8 = 3,20. Hasil baginya konstan, sehingga biaya berbanding lurus dengan massa dengan k = 3,20."
            },
            {
              "text": "Tidak, karena harga total berubah seiring berat.",
              "correct": false,
              "why": "Proporsi langsung memungkinkan totalnya berubah. Ujiannya adalah apakah hasil bagi tetap konstan, dan keduanya menghasilkan 3,20."
            },
            {
              "text": "Ya, k = £16 per kg.",
              "correct": false,
              "why": "£16 adalah total biaya untuk 5 kg. Konstanta tersebut adalah biaya 1 kg: 16 ÷ 5 = £3,20."
            },
            {
              "text": "Tidak, karena hasil baginya berubah.",
              "correct": false,
              "why": "16 ÷ 5 = 3,20 dan 25,60 ÷ 8 = 3,20, sehingga hasil baginya sama."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Cari konstanta, lalu gunakan",
      "paragraphs": [
        "Konstanta adalah nilai untuk satu satuan. Misalkan 3 pena berharga £1,20. Bagilah 1,20 dengan 3 untuk mendapatkan £0,40 per pena. Jadi k = 0,4 dan persamaan biayanya adalah C = 0,4n. Sekarang berapa pun jumlah pena dapat dihitung dengan cepat. Tujuh pena berharga 7 × 0,40 = £2,80. Dua belas pena berharga 12 × 0,40 = £4,80. Resep bekerja dengan cara yang sama. Empat ratus gram tepung melayani lima orang. Delapan puluh gram per orang kemudian melayani tujuh orang dengan 560 gram. Metode ini bekerja ketika kuantitas baru bukan kelipatan dua yang sederhana. Mengalikan dua dan membagi dua gagal pada angka seperti tujuh.",
        "Tabel nilai menunjukkan gagasan yang sama dalam kolom. Hitung hasil bagi untuk setiap baris di sebelah angka-angka tersebut. Ketika setiap hasil bagi cocok, pasangan tersebut berada dalam perbandingan senilai. Nilai bersama itu adalah k. Pertahankan satuan dengan konstanta agar maknanya tetap jelas. Total yang terus meningkat tidak menyelesaikan masalah. Tarif taksi naik, namun hasil baginya tidak cocok. Laju seperti mil per jam juga merupakan hasil bagi yang konstan. Ini memberi tahu Anda kecepatan untuk setiap jam perjalanan yang stabil."
      ],
      "taught": {
        "paragraphs": [
          "Konstanta adalah nilai untuk satu satuan. Jika 3 pena harganya £1,20, bagilah 1,20 dengan 3 untuk mendapatkan £0,40 per pena, sehingga k = 0,4 dan C = 0,4n. Maka 7 pena berharga 7 × £0,40 = £2,80 dan 12 pena berharga 12 × £0,40 = £4,80. Resep bekerja dengan cara yang sama: 400 g tepung untuk lima orang adalah 80 g per orang, sehingga tujuh orang membutuhkan 560 g.",
          "Dalam sebuah tabel, bagilah setiap keluaran dengan masukan yang sesuai dan catat hasilnya di sebelah baris. Ketika setiap hasil bagi sama, pasangan tersebut berbanding senilai dan nilai bersama tersebut adalah konstanta. Pertahankan satuan dengan konstanta dan periksa pasangan baru dengan membagi kembali. Tingkat satuan yang tetap, seperti mil per jam, juga merupakan hasil bagi yang konstan."
        ],
        "keyTerms": [
          "konstanta",
          "tingkat satuan",
          "hasil bagi"
        ],
        "question": "Tiga pena harganya £1,20. Berapa harga tujuh pena dengan tingkat harga yang sama?",
        "choices": [
          {
            "text": "£2.80",
            "correct": true,
            "why": "Satu pena berharga £1,20 ÷ 3 = £0,40, sehingga tujuh pena berharga 7 × £0,40 = £2,80."
          },
          {
            "text": "£1.20",
            "correct": false,
            "why": "Ini adalah harga untuk tiga pena, bukan tujuh. Satu pena berharga £0,40, sehingga tujuh pena berharga £2,80."
          },
          {
            "text": "£8.40",
            "correct": false,
            "why": "Ini mengalikan £1,20 dengan 7, menganggap £1,20 sebagai harga satu pena. Harga satu pena adalah £0,40."
          },
          {
            "text": "£1.60",
            "correct": false,
            "why": "£1,60 adalah harga untuk empat pena dengan harga £0,40 masing-masing. Tujuh pena berharga £2,80."
          }
        ],
        "why": "Cari harga satu pena: £1,20 ÷ 3 = £0,40. Kemudian kalikan dengan 7 untuk mendapatkan £2,80.",
        "rule": "Cari konstanta dengan membagi suatu kuantitas dengan kuantitas pasangannya, lalu kalikan jumlah baru dengan konstanta tersebut.",
        "formula": {
          "notation": "3 pena berharga £1,20\nsatu pena = £1,20 ÷ 3 = £0,40\nC = 0,4n\n7 pena: 7 × 0,40 = £2,80\n12 pena: 12 × 0,40 = £4,80",
          "meaning": "Membagi dengan jumlah memberikan nilai untuk satu satuan, yang merupakan konstanta. Mengalikan dengan jumlah baru menerapkan tingkat yang sama.",
          "example": "Jika 400 g tepung untuk 5 orang, satu orang memerlukan 80 g. Tujuh orang memerlukan 7 × 80 = 560 g, yang tetap berlaku meskipun jumlah yang baru bukan kelipatan sederhana."
        },
        "quickGo": {
          "prompt": "Empat pena berharga £6. Pada tingkat yang sama, berapa harga sepuluh pena?",
          "choices": [
            {
              "text": "£15",
              "correct": true,
              "why": "Satu pena berharga £6 ÷ 4 = £1,50, sehingga sepuluh pena berharga 10 × £1,50 = £15."
            },
            {
              "text": "£12",
              "correct": false,
              "why": "£12 adalah harga untuk delapan pena dengan harga £1,50 masing-masing. Sepuluh pena berharga £15."
            },
            {
              "text": "£10",
              "correct": false,
              "why": "Ini mengasumsikan £1 per pena. Tingkat satuannya adalah £6 ÷ 4 = £1,50, sehingga menghasilkan £15 untuk sepuluh pena."
            },
            {
              "text": "£24",
              "correct": false,
              "why": "Ini mengalikan £6 dengan 4 alih-alih menyesuaikan ke sepuluh pena. Sepuluh pena berharga £15."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Perbandingan berbalik nilai memiliki hasil kali yang konstan",
      "paragraphs": [
        "Dua besaran berbanding terbalik jika hasil kalinya tetap. Jadi xy = k, yang dapat diubah menjadi y = k/x. Empat pekerja membutuhkan waktu 6 hari untuk menyelesaikan suatu pekerjaan. Total pekerjaan adalah 4 × 6 = 24 hari-pekerja. Dengan 3 pekerja, bagilah 24 dengan 3 untuk mendapatkan 8 hari. Lipat gandakan jumlah pekerja dan waktu pun menjadi setengahnya, karena total pekerjaan tetap. Di sini k = 24 dan persamaannya adalah d = 24/w. Cetakan massal juga berbanding terbalik. Enam mesin membutuhkan waktu 10 menit, jadi dua belas mesin membutuhkan waktu 5 menit.",
        "Grafik yang melandai turun bukan berarti membuktikan perbandingan berbalik nilai. Sebuah bak mandi berisi 100 liter dan mengalir keluar sebanyak 2 liter per menit. Sisa air adalah 100 − 2t liter. Pada t = 5, hasil kalinya adalah 5 × 90 = 450. Pada t = 10, hasil kalinya adalah 10 × 80 = 800. Hasil kali tersebut berbeda, sehingga pasangan ini tidak berbanding terbalik. Gambarlah sumbu dari nol saat Anda memetakan pasangan tersebut. Uji hasil kali membedakan total tetap yang dibagikan dari jumlah yang berkurang. Aturan apa pun dari jenis ini mengasumsikan laju tetap konstan di seluruh rentang. Periksa asumsi itu sebelum Anda mempercayai rumusnya."
      ],
      "taught": {
        "paragraphs": [
          "Dua besaran berbanding terbalik ketika hasil kalinya tetap, sehingga xy = k dan y = k/x. Empat pekerja yang menyelesaikan pekerjaan dalam waktu 6 hari menggunakan 4 × 6 = 24 hari-pekerja; tiga pekerja memerlukan 24 ÷ 3 = 8 hari. Melipatgandakan jumlah pekerja akan membagi dua waktu ketika total pekerjaan tetap. Enam mesin yang memerlukan waktu 10 menit menggunakan 60 menit-mesin, sehingga dua belas mesin memerlukan waktu 5 menit.",
          "Grafik yang melandai turun tidak membuktikan perbandingan berbalik nilai. Sebuah bak mandi berisi 100 liter dan mengalir keluar dengan laju 2 liter per menit, menyisakan 100 − 2t liter. Pada t = 5 hasil kalinya adalah 5 × 90 = 450, dan pada t = 10 adalah 10 × 80 = 800; hasil kalinya berbeda, jadi ini bukan perbandingan berbalik nilai. Kalikan pasangan tersebut untuk menguji konstanta hasil kali, dan periksa bahwa lajunya tetap konstan dalam rentang tersebut."
        ],
        "keyTerms": [
          "perbandingan berbalik nilai",
          "konstanta hasil kali",
          "hari-pekerja"
        ],
        "question": "Empat pekerja memerlukan waktu 6 hari untuk menyelesaikan suatu pekerjaan. Berapa lama waktu yang dibutuhkan oleh tiga pekerja pada laju yang sama?",
        "choices": [
          {
            "text": "8 hari",
            "correct": true,
            "why": "Pekerjaan tetapnya adalah 4 × 6 = 24 hari-pekerja. Tiga pekerja memerlukan 24 ÷ 3 = 8 hari."
          },
          {
            "text": "4,5 hari",
            "correct": false,
            "why": "Ini menskalakan 6 hari dengan 3/4 sebagai perbandingan senilai. Lebih sedikit pekerja memerlukan waktu lebih lama, jadi jawabannya adalah 8 hari."
          },
          {
            "text": "7 hari",
            "correct": false,
            "why": "Ini menambahkan satu hari untuk satu pekerja yang lebih sedikit. Pekerjaan tetapnya adalah 24 hari-pekerja, jadi tiga pekerja memerlukan 8 hari."
          },
          {
            "text": "24 hari",
            "correct": false,
            "why": "24 adalah total hari-pekerja, bukan jumlah hari untuk tiga pekerja. Bagi dengan 3 untuk mendapatkan 8 hari."
          }
        ],
        "why": "Pekerjaan tersebut adalah 4 × 6 = 24 hari-pekerja, sehingga tiga pekerja memerlukan 24 ÷ 3 = 8 hari.",
        "rule": "Dua besaran berbanding terbalik ketika hasil kalinya konstan, sehingga y = k/x dan peningkatan yang satu menurunkan yang lain ketika totalnya tetap.",
        "formula": {
          "notation": "xy = k, y = k/x\n4 pekerja × 6 hari = 24 hari-pekerja\n3 pekerja: 24 ÷ 3 = 8 hari\nuji: 3 × 8 = 24\n8 mesin × 3 jam = 24 jam-mesin\n6 mesin: 24 ÷ 6 = 4 jam",
          "meaning": "Total pekerjaan adalah hasil kali yang konstan. Membaginya dengan jumlah pekerja atau mesin yang baru memberikan waktu yang baru.",
          "example": "Bak mandi yang mengalir dengan laju tetap memiliki volume yang berkurang, namun hasil kali waktu × volume berubah: 5 × 90 = 450 dan 10 × 80 = 800. Penurunan volume saja bukanlah perbandingan berbalik nilai."
        },
        "quickGo": {
          "prompt": "Lima mesin memerlukan waktu 12 jam untuk menyelesaikan suatu pekerjaan. Berapa lama waktu yang dibutuhkan oleh enam mesin pada laju yang sama?",
          "choices": [
            {
              "text": "10 jam",
              "correct": true,
              "why": "Pekerjaan tetapnya adalah 5 × 12 = 60 jam-mesin. Enam mesin memerlukan 60 ÷ 6 = 10 jam."
            },
            {
              "text": "14,4 jam",
              "correct": false,
              "why": "Ini menggunakan perbandingan senilai, 12 × 6/5 = 14,4. Lebih banyak mesin menyelesaikannya lebih cepat, sehingga hasil kali 60 tetap dan waktunya adalah 10 jam."
            },
            {
              "text": "13 jam",
              "correct": false,
              "why": "Lebih banyak mesin mengurangi waktu, bukan menambahnya. 60 jam-mesin ÷ 6 = 10 jam."
            },
            {
              "text": "2 jam",
              "correct": false,
              "why": "Ini membagi 12 dengan 6 secara langsung alih-alih menggunakan 60 jam-mesin yang tetap. 60 ÷ 6 = 10 jam."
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
      "body": "x, y, dan k adalah besaran dan laju tanpa satuan; m adalah massa dalam kg; C adalah biaya dalam £. Rumus-rumus menunjukkan bahwa y = kx dan C = 2,50m: membagi y dengan x menghasilkan k = 2,50.",
      "notation": "y = kx   ·   k = y/x   ·   C = 2,50m   ·   5 kg → £12,50, jadi k = 2,50",
      "caption": "Hasil bagi adalah uji dan konstanta. Lima kilogram dengan harga £2,50 per kilogram menghasilkan £12,50. Delapan kilogram menghasilkan £20, karena setiap kilogram bertambah dengan jumlah yang sama."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x dan y adalah dua kuantitas dalam tabel, tanpa satuan. Tabel dan garis menunjukkan y = 3,5x, karena membagi y dengan x selalu menghasilkan 3,5.",
      "notation": "x: 2, 4, 6   ·   y: 7, 14, 21   ·   y/x = 3,5 setiap saat   ·   y = 3,5x",
      "caption": "Hasil baginya adalah 3,5 untuk setiap pasang. Itulah bukti untuk perbandingan senilai. Grafik naik secara stabil dan melalui titik asal. Garis dengan biaya awal tetap naik tetapi tidak melalui titik asal.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "kilogram",
          "yLabel": "biaya (£)",
          "xMin": 0,
          "xMax": 7,
          "yMin": 0,
          "yMax": 24,
          "points": [
            {
              "x": 2,
              "y": 7
            },
            {
              "x": 4,
              "y": 14
            },
            {
              "x": 6,
              "y": 21
            }
          ],
          "line": {
            "gradient": 3.5,
            "intercept": 0
          }
        },
        "caption": "Ketiga pasang titik terletak pada satu garis lurus yang melalui titik asal. 2 kg berharga £7, 4 kg berharga £14, dan 6 kg berharga £21. Gradiennya adalah 3,5, yaitu hasil bagi yang sama pada setiap baris tabel. Melalui titik asal adalah hal yang membuatnya proporsional."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x, y, dan k adalah dua besaran yang berubah serta hasil kali konstanta mereka, semuanya tanpa satuan. Persamaan menunjukkan bahwa xy = k dan y = k/x: di sini 6 × 8 = 48 hari-pekerja.",
      "notation": "xy = k   ·   y = k/x   ·   6 pekerja × 8 hari = 48 hari-pekerja   ·   4 pekerja → 48 ÷ 4 = 12 hari",
      "caption": "Enam pekerja selama delapan hari dan empat pekerja selama dua belas hari sama-sama menghasilkan 48 hari-pekerja. Total pekerjaan bersifat tetap, sehingga mengalikan kedua kuantitas tersebut menghasilkan nilai yang tidak berubah. Hasil kali ini bukanlah jumlah pekerja saja, bukan pula jumlah hari saja."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Lima kilogram kentang berharga £12,50 dengan harga tetap per kilogram. Tentukan harga untuk delapan kilogram.",
      "steps": [
        {
          "move": "Periksa apakah biaya berbanding lurus dengan massa. Tentukan harga satu kilogram: 12,50 ÷ 5 = £2,50.",
          "why": "Harga tetap per kilogram berarti hasil baginya konstan. Bagi biaya dengan massa untuk mendapatkannya. Pembagian dengan lima menghasilkan tingkat satuan, yaitu konstanta perbandingan."
        },
        {
          "move": "Tulis hubungan tersebut sebagai C = 2,50m. C adalah biaya dalam pound dan m adalah massa dalam kilogram.",
          "why": "Persamaan ini mencatat konstanta satu kali dan membuatnya dapat digunakan kembali. Ini bukanlah metode baru, melainkan tingkat satuan yang ditulis untuk sebarang massa."
        },
        {
          "move": "Substitusikan m = 8: C = 2,50 × 8 = 20. Delapan kilogram berharga £20. Periksa: 20 ÷ 8 = 2,50, tingkat satuan yang sama.",
          "why": "Substitusi menerapkan konstanta ke massa yang baru. Pemeriksaan menunjukkan pasangan baru memiliki hasil bagi yang sama dengan pasangan pertama. Jawabannya adalah £20, bukan £12,50 ditambah tebakan."
        }
      ],
      "answer": "£20"
    },
    {
      "id": "w2",
      "prompt": "Enam pekerja dapat menyelesaikan suatu pekerjaan dalam waktu delapan hari. Dengan asumsi mereka bekerja dengan laju yang sama, berapa lama waktu yang dibutuhkan oleh empat pekerja?",
      "steps": [
        {
          "move": "Tentukan jumlah pekerjaan yang tetap. Kalikan jumlah pekerja dengan hari: 6 × 8 = 48 hari-pekerja.",
          "why": "Pekerjaan tersebut memiliki total jumlah yang sama. Jadi hasil kali antara pekerja dan hari bernilai konstan. Inilah invarian perbandingan berbalik nilai."
        },
        {
          "move": "Tuliskan 4 × d = 48. Empat pekerja tetap harus menyelesaikan 48 hari-pekerja yang sama.",
          "why": "Jumlah pekerja lebih sedikit, tetapi masing-masing bekerja dengan laju yang sama. Total pekerjaan tidak berubah. Hasil kali tetap 48, sehingga jumlah hari harus bertambah."
        },
        {
          "move": "Bagi kedua sisi dengan 4: d = 48 ÷ 4 = 12. Empat pekerja membutuhkan waktu dua belas hari. Periksa: 4 × 12 = 48.",
          "why": "Pembagian mengisolasi waktu yang baru. Pemeriksaan menunjukkan hasil kali cocok dengan pasangan pertama. Jawabannya adalah dua belas hari, bukan delapan ditambah dua."
        }
      ],
      "answer": "12 hari"
    },
    {
      "id": "w3",
      "prompt": "Tabel menunjukkan x = 2, 5, 8 dan y = 7, 17,5, 28. Tentukan apakah y berbanding lurus dengan x, dan tuliskan hubungannya.",
      "steps": [
        {
          "move": "Bagi setiap y dengan x masing-masing. 7 ÷ 2 = 3,5. 17,5 ÷ 5 = 3,5. 28 ÷ 8 = 3,5.",
          "why": "Perbandingan senilai memerlukan hasil bagi yang sama untuk setiap pasang. Satu hasil bagi yang berbeda berarti hubungannya tidak langsung, meskipun nilai keluarannya naik."
        },
        {
          "move": "Hasil baginya selalu 3,5. Jadi hubungannya berbanding lurus dan k = 3,5.",
          "why": "Hasil bagi yang konstan adalah arti dari perbandingan senilai. Konstanta tersebut mengalikan setiap x untuk menghasilkan y-nya. Ini bukanlah jarak antara nilai y yang berurutan."
        },
        {
          "move": "Tulis y = 3,5x. Periksa dengan pasangan ketiga: 3,5 × 8 = 28, yang cocok dengan tabel.",
          "why": "Persamaan menghasilkan setiap pasang. Masukkan salah satu masukan awal dan dapatkan keluarannya kembali. Itulah pemeriksaan bahwa konstanta diterapkan dengan benar."
        }
      ],
      "answer": "Ya, y = 3,5x"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Setiap hubungan garis lurus adalah perbandingan senilai.",
      "whyItFails": "Perbandingan senilai memerlukan hasil bagi yang konstan dan grafik yang melalui titik asal. Garis y = 3x + 2 berbentuk lurus, tetapi hasil baginya berubah. Pada x = 1, hasil baginya adalah 5. Pada x = 2, hasilnya adalah 4. Angka +2 adalah jumlah tetap yang tidak berskala dengan x. Jadi menggandakan x tidak menggandakan y.",
      "correction": "Uji hasil baginya, bukan bentuknya. Bagi y dengan x untuk setidaknya dua pasang. Hasil yang berbeda berarti hubungannya linear tetapi tidak proporsional. Grafik juga harus melalui titik asal.",
      "contrast": {
        "wrong": "y = 3x + 2 proporsional karena grafiknya berupa garis lurus",
        "right": "y = 3x proporsional. y = 3x + 2 memiliki biaya tetap, sehingga hasil baginya berubah"
      }
    },
    {
      "id": "m2",
      "belief": "Jika satu kuantitas naik sementara yang lain turun, hubungannya adalah perbandingan berbalik nilai.",
      "whyItFails": "Hubungan yang menurun dapat mengikuti aturan apa saja. Besaran y = 100 − 2x turun seiring bertambahnya x. Hasil kalinya dengan x tidak konstan. Pada x = 5, hasil kalinya adalah 450. Pada x = 10, hasilnya adalah 800. Perbandingan berbalik nilai memerlukan hasil kali yang tetap sama. Dengan demikian, jumlah total yang sama dibagikan kepada jumlah yang berubah.",
      "correction": "Kalikan pasangannya. Jangan menilai dari arahnya saja. Nilai xy yang konstan berarti perbandingan berbalik nilai. Hasil kali yang berubah berarti penurunan disebabkan oleh hal lain.",
      "contrast": {
        "wrong": "tangki tersebut sedang dikosongkan, sehingga waktu dan volume berbanding terbalik",
        "right": "volume turun, tetapi hanya hasil kali yang konstan yang membuat hubungannya berbalik nilai"
      }
    },
    {
      "id": "m3",
      "belief": "Konstanta perbandingan adalah jumlah yang ditambahkan setiap kali. Jadi tabel dengan selisih yang sama adalah proporsional.",
      "whyItFails": "Selisih yang sama berarti selisih konstanta, bukan hasil bagi yang konstan. Ambil barisan 3, 6, 9, 12. Selisihnya sama. Hasil baginya adalah 3 setiap saat: 3/1 = 6/2 = 9/3 = 12/4 = 3. Jadi ini proporsional. Sekarang ambil 5, 8, 11, 14. Selisihnya juga sama. Namun hasil baginya adalah 5, 4, 3,67, dan 3,5. Jadi ini tidak proporsional. Selisih yang sama saja tidak dapat menentukan. Uji hasil bagi yang menentukan.",
      "correction": "Temukan k dengan membagi satu keluaran dengan masukan tersebut. Kemudian uji hasil bagi yang sama pada pasangan yang lain. Selisih yang konstan bukanlah rasio yang konstan.",
      "contrast": {
        "wrong": "5, 8, 11, 14 memiliki selisih konstan 3, jadi itu proporsional",
        "right": "5/1, 8/2, 11/3, dan 14/4 tidak sama, jadi hubungannya tidak proporsional"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Empat pulpen berharga £6. Dengan laju yang sama, berapa harga sepuluh pulpen?",
      "hint": "Cari harga satu pulpen terlebih dahulu. Bagi £6 dengan empat. Kemudian kalikan tingkat satuan tersebut dengan sepuluh.",
      "answer": "£15, karena satu pulpen berharga £1,50 dan 10 × 1,50 = 15",
      "feedback": {
        "correct": "Anda menemukan tingkat satuan dan menggunakannya untuk sepuluh pulpen. Hasil bagi yang sama berlaku untuk kedua pasangan.",
        "incorrect": "Empat pulpen berharga £6, sehingga satu pulpen berharga £1,50. Sepuluh pulpen berharga sepuluh kali lipatnya, yaitu £15. Menambahkan £6 dan £9 hanya akan berhasil karena kebetulan."
      }
    },
    {
      "id": "p2",
      "prompt": "Lima mesin memerlukan waktu dua belas jam untuk menyelesaikan suatu pekerjaan. Berapa lama waktu yang dibutuhkan oleh enam mesin dengan laju yang sama?",
      "hint": "Total pekerjaan bersifat konstan. Kalikan mesin dengan jam untuk mendapatkan jam-mesin. Kemudian bagi dengan enam.",
      "answer": "10 jam, karena 5 × 12 = 60 jam-mesin dan 60 ÷ 6 = 10",
      "feedback": {
        "correct": "Anda menggunakan hasil kali yang konstan, bukan selisih yang konstan. Jadi mesin tambahan tersebut mempersingkat pekerjaan dengan jumlah yang tepat.",
        "incorrect": "Pekerjaan tetap adalah 5 × 12 = 60 jam-mesin. Enam mesin memerlukan 60 ÷ 6 = 10 jam, bukan dua belas dikurangi satu. Hasil kalinya adalah nilai yang tetap konstan."
      }
    },
    {
      "id": "p3",
      "prompt": "y berbanding terbalik dengan x. Ketika x = 5, y = 8. Tentukan nilai y ketika x = 10.",
      "hint": "Perbandingan berbalik nilai memiliki hasil kali yang konstan. Kalikan 5 dengan 8 untuk menemukan konstanta. Kemudian bagi dengan x yang baru.",
      "answer": "4, karena 5 × 8 = 40 dan 40 ÷ 10 = 4",
      "feedback": {
        "correct": "Anda menggunakan hasil kali yang konstan dan memeriksa 10 × 4 = 40 juga. Hubungan berbalik nilai tersebut berlaku.",
        "incorrect": "Konstantanya adalah 5 × 8 = 40. Nilai yang baru adalah 40 ÷ 10 = 4, bukan 8 ÷ 2 karena menebak-nebak. Menggandakan x membagi dua y hanya karena hasil kalinya tetap 40."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "y berbanding lurus dengan x. Ketika x = 6, y = 18. Tentukan nilai y ketika x = 10.",
      "modelAnswer": "30",
      "marking": [
        "Menemukan konstanta dari 18 ÷ 6 = 3.",
        "Mengalikan konstanta dengan 10 untuk memperoleh 30."
      ],
      "check": {
        "accepted": [
          "30"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang peserta didik mengatakan bahwa y = 3x + 2 adalah perbandingan senilai karena melipatgandakan x akan melipatgandakan bagian 3x. Jelaskan mengapa hubungan tersebut bukan perbandingan senilai.",
      "modelAnswer": "Perbandingan senilai memerlukan hasil bagi y/x yang konstan dan grafik yang melalui titik asal. Untuk y = 3x + 2, ketika x = 1, y = 5 dan y/x = 5; ketika x = 2, y = 8 dan y/x = 4. Hasil bagi telah berubah, jadi hubungannya bukan perbandingan senilai. Melipatgandakan x melipatgandakan 3x, tetapi angka tetap 2 tetap ditambahkan sekali; 2(3x + 2) = 6x + 4, sedangkan menyubstitusikan 2x ke dalam aturan menghasilkan 6x + 2, sehingga hasilnya tidak berada dalam rasio yang sama. Garisnya lurus tetapi perpotongannya adalah 2, bukan 0.",
      "marking": [
        "Menyatakan bahwa perbandingan senilai memerlukan hasil bagi yang konstan dan grafik melalui titik asal.",
        "Menghitung dua hasil bagi, seperti 5/1 dan 8/2, dan menunjukkan bahwa keduanya berbeda.",
        "Menjelaskan bahwa angka tetap 2 tidak berskala dengan x, sehingga melipatgandakan x tidak melipatgandakan y."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "y berbanding terbalik dengan x. Ketika x = 3, y = 4. Tentukan nilai y ketika x = 6.",
      "modelAnswer": "2",
      "marking": [
        "Menemukan perkalian konstanta 3 × 4 = 12.",
        "Membagi 12 dengan x yang baru untuk memperoleh 2."
      ],
      "check": {
        "accepted": [
          "2"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Waktu perjalanan seorang pengendara sepeda berbanding terbalik dengan kecepatan rata-rata untuk rute yang tetap. Pada kecepatan 15 km/jam, perjalanan memakan waktu 40 menit. Berapa lama waktu yang dibutuhkan pada kecepatan 20 km/jam, dan berapa kecepatan rata-rata yang membuat perjalanan memakan waktu 30 menit?",
      "whyItTransfers": "Peserta didik harus memilih perbandingan terbalik dari situasi nyata, menemukan konstanta dari waktu dan kecepatan daripada dari jumlah pekerja, dan kemudian menggunakan konstanta yang sama ke dua arah. Satuannya berbeda dari contoh dalam pelajaran, sehingga nilai tetap harus dipahami daripada dicocokkan dengan tabel yang diingat.",
      "answer": "Konstantanya adalah 15 × 40 = 600 menit-kecepatan. Pada kecepatan 20 km/jam, waktunya adalah 600 ÷ 20 = 30 menit. Untuk perjalanan 30 menit, kecepatannya adalah 600 ÷ 30 = 20 km/jam, yang sesuai dengan hasil pertama. Perkaliannya tetap 600 karena rutenya sama; melipatgandakan kecepatan akan membagi dua waktu, tetapi hanya karena jaraknya tetap.",
      "marking": [
        "Mengalikan 15 dengan 40 untuk menemukan konstanta 600.",
        "Membagi 600 dengan 20 untuk mendapatkan 30 menit.",
        "Membagi 600 dengan 30 untuk mendapatkan 20 km/jam.",
        "Menjelaskan bahwa jarak yang tetap membuat perkalian konstan, sehingga hubungannya berbalik."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Jika y berbanding lurus dengan x dan y = 12 ketika x = 4, tentukan y ketika x = 7.",
      "answer": "21. Konstanta adalah 12 ÷ 4 = 3, sehingga y = 3 × 7 = 21; hasil baginya adalah 3 untuk kedua pasangan.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Jika y berbanding terbalik dengan x dan y = 5 ketika x = 6, tentukan y ketika x = 15.",
      "answer": "2. Perkaliannya adalah 30, sehingga y = 30 ÷ 15 = 2; perkaliannya adalah 30 untuk kedua pasangan.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Sebuah tabel memberikan x = 1, 2, 3 dan y = 4, 7, 10. Apakah y berbanding lurus dengan x? Jelaskan dalam satu kalimat.",
      "answer": "Tidak: hasil baginya adalah 4, 3,5, dan 3,33, jadi tidak konstan. Selisih yang sama yaitu 3 menunjukkan hubungan linear, bukan hubungan proporsional.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Dapatkah Anda menguji perbandingan senilai dengan memeriksa hasil bagi yang konstan dan titik asal?",
    "Dapatkah Anda menemukan konstanta perbandingan dan menggunakannya untuk menskalakan suatu besaran?",
    "Dapatkah Anda mengenali perbandingan berbalik nilai dari perkalian yang konstan dan menggunakan y = k/x?",
    "Dapatkah Anda membedakan hubungan proporsional dari garis yang sekadar naik atau turun?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap hubungan dibaca sebagai kalimat — y sama dengan k dikali x, atau x dikali k — dan setiap tabel dijelaskan oleh pasangan nilainya daripada posisi kolom saja."
    },
    {
      "need": "dyslexia",
      "alternative": "Ujian ditulis pada barisnya sendiri sebelum aljabar: bagi untuk perbandingan senilai, kali untuk perbandingan berbalik nilai, lalu tulis persamaannya."
    },
    {
      "need": "motor",
      "alternative": "Jawaban diketik sebagai nilai atau persamaan singkat; tidak diperlukan penggambaran grafik atau penyeretan untuk menunjukkan hubungan tersebut."
    },
    {
      "need": "colour-vision",
      "alternative": "Grafik dijelaskan oleh titik potong dan hasil bagi konstannya, sehingga perbedaan warna antar garis tidak pernah menjadi satu-satunya bukti."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, tabel, contoh terselesaikan, butir latihan, dan tugas transfer bersepeda adalah karya asli OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten matematika GCSE yang diterbitkan untuk rasio, proporsi, dan laju perubahan.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tim kurikulum OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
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

export const INDONESIAN_TITLE = "Proporsi";
