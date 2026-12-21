import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "subtraction",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: subtraction and written methods",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "Tujuan dirumuskan berdasarkan konten mata pelajaran yang dipublikasikan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Mengurangkan satu bilangan bulat dari bilangan lain dengan metode tertulis, melakukan pertukaran sepuluh saat suatu kolom tidak dapat dikurangi.",
      "evidence": "Pembelajar mengerjakan 63 dikurangi 28 menjadi 35 dan menunjukkan sepuluh yang dipertukarkan di kolom satuan, daripada membalik digit untuk menghindari pertukaran."
    },
    {
      "statement": "Menyebutkan jawaban pengurangan, serta memilih antara pengurangan (taking away) dan mencari selisih.",
      "evidence": "Pembelajar menjawab pertanyaan 'berapa sisa' dan 'berapa selisihnya' dengan perhitungan yang sama, serta menyebutkan jenis pertanyaan yang diminta."
    },
    {
      "statement": "Memeriksa pengurangan dengan menambahkan kembali jawabannya, dan dengan melakukan estimasi terlebih dahulu.",
      "evidence": "Pembelajar memeriksa 300 dikurangi 47 menjadi 253 dengan menambahkan 253 dan 47, serta menolak jawaban yang lebih besar dari jumlah awal."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "addition"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Pada bilangan 63, berapa nilai angka 6 dan berapa nilai angka 3?",
        "answer": "Angka 6 bernilai enam puluh dan angka 3 bernilai tiga, berdasarkan kolomnya.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Jika Anda memecah satu puluhan menjadi satuan, berapa banyak satuan yang Anda buat?",
        "answer": "Sepuluh satuan, karena satu puluhan adalah sepuluh satuan yang ditulis dalam satu simbol.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Berapa 35 ditambah 28?",
        "answer": "63. Pemeriksaan di akhir pengurangan menambahkan kembali jawabannya, jadi fakta ini harus tersedia. Jika belum, tambahkan puluhan dan satuan secara terpisah dengan alat bantu atau penjumlahan tertulis, kemudian kembali ke pengurangan.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah stoples berisi 63 kelereng: 40 merah dan 23 biru. Satu pertanyaan menanyakan berapa banyak kelereng yang bukan biru. Pertanyaan lainnya menanyakan berapa banyak selisih kelereng merah dibandingkan kelereng biru. Keduanya menggunakan pengurangan, tetapi apa yang Anda mulai dan apa arti jawabannya berbeda.",
    "why": "Pengurangan membalikkan penjumlahan, jadi menambahkan kembali jawabannya akan memeriksa hasil kerja tersebut. Metode tertulis adalah metode kolom dengan satu langkah baru: saat suatu kolom tidak dapat dikurangi oleh digitnya, tukarkan satu dari kolom berikutnya menjadi sepuluh satuan. Menamai kedua jumlah terlebih dahulu akan memberi tahu Anda pembacaan perhitungan mana yang Anda perlukan."
  },
  "explanation": [
    {
      "heading": "Dua pertanyaan, satu perhitungan",
      "paragraphs": [
        "Pengurangan menjawab dua jenis pertanyaan, dan keduanya menggunakan tanda kurang yang sama. Yang pertama menanyakan apa yang tersisa setelah sebagian diambil. Dari kantong berisi 63 kelereng, mengambil 23 kelereng menyisakan 40 kelereng. Yang kedua menanyakan selisih antara dua jumlah. Skor merah 40 poin dan biru 23 poin. Selisihnya adalah 17 poin. Pada pertanyaan pertama, bilangan awalnya adalah 63, yaitu keseluruhan (whole). Pada pertanyaan kedua, bilangan awalnya adalah 40, yaitu bagian yang lebih besar. Putuskan pertanyaan mana yang ditanyakan sebelum memilih angkanya. Kata-kata di sekitar angka biasanya menyatakan yang mana.",
        "Dua contoh lagi menunjukkan dua pembacaan yang sama. Sebuah bus mengangkut 52 orang dan 19 orang turun di halte. Itu adalah 52 − 19 = 33 orang yang masih ada di dalam bus. Sam telah menabung 52 pound dan Tom telah menabung 19 pound. Itu adalah 52 − 19 = 33 pound lebih banyak. Angka dan jawabannya sama, tetapi pertanyaannya berbeda. Pertanyaan 'berapa sisanya' menghapus bagian dari keseluruhan. Pertanyaan 'berapa selisihnya' mengukur jarak di sepanjang garis. Menamai kedua jumlah terlebih dahulu mencegah pembacaan kedua terlewatkan."
      ],
      "taught": {
        "paragraphs": [
          "Pengurangan menjawab dua pertanyaan dengan tanda kurang yang sama. Pertanyaan 'pengurangan' (take-away) dimulai dengan keseluruhan dan menghapus sebagian: 52 orang di bus, 19 turun, dan 52 − 19 = 33 tersisa. Pertanyaan 'selisih' membandingkan dua jumlah dan menemukan jaraknya: 52 pound ditabung dibandingkan 19 pound ditabung adalah 52 − 19 = 33 pound lebih banyak.",
          "Angkanya bisa sama sementara maknanya berubah. Pada pertanyaan pengurangan, angka awal adalah keseluruhannya. Pada pertanyaan selisih, angka awal adalah bagian yang lebih besar. Baca kata-kata di sekitar angka dan sebutkan apa yang sedang dihapus atau dibandingkan sebelum menghitung."
        ],
        "keyTerms": [
          "pengurangan",
          "selisih",
          "keseluruhan"
        ],
        "question": "Sebuah bus mengangkut 52 orang dan 19 orang turun. Perhitungan mana yang menemukan berapa banyak yang tersisa?",
        "choices": [
          {
            "text": "52 − 19",
            "correct": true,
            "why": "Memulai dengan keseluruhan 52 dan menghapus 19 menyisakan 33 orang di bus."
          },
          {
            "text": "52 + 19",
            "correct": false,
            "why": "Menambahkan akan meningkatkan jumlah orang. 19 orang turun, jadi mereka harus dihapus."
          },
          {
            "text": "19 − 52",
            "correct": false,
            "why": "Ini mengurangkan keseluruhan dari bagian dan memberikan bilangan negatif. Keseluruhan 52 harus didahulukan."
          },
          {
            "text": "52 ÷ 19",
            "correct": false,
            "why": "Pembagian membagi atau mengelompokkan jumlah. Pertanyaan ini menghapus bagian dari keseluruhan."
          }
        ],
        "why": "Pertanyaan pengurangan mengurangkan bagian dari keseluruhan; pertanyaan selisih mengurangkan jumlah yang lebih kecil dari yang lebih besar.",
        "rule": "Pengurangan menemukan apa yang tersisa setelah bagian dihapus atau selisih antara dua jumlah, dan kata-katanya memberi tahu Anda mana yang diinginkan.",
        "formula": {
          "notation": "pengurangan: 52 − 19 = 33 tersisa\nselisih: 52 − 19 = 33 lebih banyak\n52 orang di bus, 19 turun\nSam punya £19, Tom punya £52: selisih £33",
          "meaning": "Satu pengurangan melayani kedua pembacaan. Dalam pembacaan pengurangan, keseluruhan didahulukan; dalam pembacaan selisih, jumlah yang lebih besar didahulukan.",
          "example": "Tom telah menabung £52 dan Sam £19. Selisihnya adalah £52 − £19 = £33, jadi Tom punya £33 lebih banyak."
        },
        "quickGo": {
          "prompt": "Sebuah stoples memiliki 63 kelereng, 23 di antaranya berwarna biru. Perhitungan mana yang memberikan berapa banyak yang bukan biru?",
          "choices": [
            {
              "text": "63 − 23",
              "correct": true,
              "why": "Keseluruhannya adalah 63 dan bagian biru adalah 23, jadi bagian yang bukan biru adalah 63 − 23 = 40."
            },
            {
              "text": "23 − 63",
              "correct": false,
              "why": "Ini mengurangkan keseluruhan dari bagian. Keseluruhan 63 harus didahulukan."
            },
            {
              "text": "63 + 23",
              "correct": false,
              "why": "Menambahkan memberikan total yang lebih besar daripada stoples. Kelereng bukan biru adalah bagian yang tersisa, jadi kurangi."
            },
            {
              "text": "63 ÷ 23",
              "correct": false,
              "why": "Ini menanyakan berapa banyak kelompok 23 yang muat dalam 63, bukan berapa banyak kelereng yang tersisa."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Pertukaran adalah kebalikan dari menyimpan",
      "paragraphs": [
        "Untuk angka yang lebih besar, sejajarkan digit dalam kolom berdasarkan nilai tempat. Mulailah dengan kolom satuan di sebelah kanan. Pada 63 − 28, digit satuan adalah 3 dan harus kehilangan 8. Anda tidak dapat mengambil 8 satuan dari 3 satuan. Tukarkan satu puluhan dari kolom puluhan menjadi sepuluh satuan. Kolom puluhan turun dari 6 menjadi 5. Kolom satuan naik dari 3 menjadi 13. Sekarang kurangi: 13 − 8 = 5. Kemudian 5 − 2 = 3 puluhan. Jadi 63 − 28 = 35. Periksa dengan menambahkan kembali: 35 + 28 = 63.",
        "Pertukaran mengubah bentuk angka, bukan ukurannya. Satu puluhan dan sepuluh satuan bernilai sama. Jadi 6 puluhan dan 3 satuan sama dengan 5 puluhan dan 13 satuan. Angka 1 kecil yang ditulis di samping kolom satuan menandai pertukaran. Ini menunjukkan kepada pembaca berikutnya dari mana asal satuan tambahan itu. Metode kolom mengasumsikan setiap digit tetap di kolom nilai tempatnya sendiri. Metode ini juga mengasumsikan setiap kolom menyimpan (carry) hanya setelah melewati sembilan. Saat kolom puluhan nol, lihat satu tempat lebih jauh ke kiri. Pada 300 − 47 tidak ada puluhan untuk ditukar. Ubah satu ratusan menjadi sepuluh puluhan, lalu satu puluhan menjadi sepuluh satuan. Kolom ratusan kemudian memegang 2 dan puluhan memegang 9. Kemudian 10 − 7 = 3 di satuan. Puluhan memberikan 9 − 4 = 5. Jadi 300 − 47 = 253.",
        "Desimal menggunakan kolom yang sama, dengan persepuluhan dan perseratusan ditambahkan di sebelah kanan. Beri kedua angka jumlah tempat desimal yang sama terlebih dahulu. Tulis 4.2 sebagai 4.20 sebelum Anda mengurangkan 1.65. Kolom perseratusan memegang 0 dan harus kehilangan 5. Tukarkan satu persepuluhan menjadi sepuluh perseratusan. Kolom persepuluhan turun dari 2 menjadi 1. Perseratusan menjadi 10. Berikutnya kolom persepuluhan memegang 1 dan harus kehilangan 6. Tukarkan satu satuan menjadi sepuluh persepuluhan. Satuan turun dari 4 menjadi 3. Persepuluhan menjadi 11. Jadi 10 − 5 = 5. Kemudian 11 − 6 = 5. Dan 3 − 1 = 2. Jadi 4.20 − 1.65 = 2.55. Sejajarkan titik desimal dan jawabannya tetap pada tempatnya."
      ],
      "taught": {
        "paragraphs": [
          "Tulis angka yang lebih besar dalam kolom berdasarkan nilai tempat dan mulailah dengan satuan. Pada 63 − 28, kolom satuan tidak dapat mengambil 8 dari 3. Tukarkan satu puluhan dari kolom puluhan menjadi sepuluh satuan. Kolom puluhan turun dari 6 menjadi 5 dan kolom satuan naik dari 3 menjadi 13. Sekarang 13 − 8 = 5 satuan dan 5 − 2 = 3 puluhan, menghasilkan 35.",
          "Pertukaran menjaga nilai tetap sama karena satu puluhan sama dengan sepuluh satuan. Ini adalah kebalikan dari langkah menyimpan yang digunakan dalam penjumlahan. Saat kolom bernilai nol, lihat satu tempat lebih jauh ke kiri: pada 300 − 47, ubah satu ratusan menjadi sepuluh puluhan, lalu satu puluhan menjadi sepuluh satuan, menghasilkan 253. Desimal menggunakan kolom yang sama setelah menyejajarkan titik desimal, jadi 4.20 − 1.65 = 2.55."
        ],
        "keyTerms": [
          "pertukaran",
          "kebalikan",
          "kolom"
        ],
        "question": "Pada 63 − 28, mengapa Anda harus bertukar sebelum mengurangkan?",
        "choices": [
          {
            "text": "Kolom satuan tidak dapat mengambil 8 dari 3",
            "correct": true,
            "why": "Satu puluhan ditukarkan menjadi sepuluh satuan, jadi satuan menjadi 13 dan 13 − 8 dapat dilakukan."
          },
          {
            "text": "Karena digit puluhan lebih besar",
            "correct": false,
            "why": "Puluhan baik-baik saja. Masalahnya ada di kolom satuan, di mana 3 kurang dari 8."
          },
          {
            "text": "Untuk membuat jawabannya lebih besar",
            "correct": false,
            "why": "Pertukaran tidak mengubah nilai 63. Ini hanya mengubah bentuk tertulis menjadi 5 puluhan dan 13 satuan."
          },
          {
            "text": "Karena pengurangan selalu dimulai dengan digit yang lebih besar",
            "correct": false,
            "why": "Mengambil digit yang lebih kecil dari yang lebih besar memberikan jawaban yang salah. Tukarkan dari kolom berikutnya sebagai gantinya."
          }
        ],
        "why": "Saat digit atas lebih kecil, tukarkan satu unit dari kolom di sebelah kiri menjadi sepuluh di kolom saat ini.",
        "rule": "Saat suatu kolom tidak dapat dikurangi, tukarkan satu dari kolom berikutnya di sebelah kiri menjadi sepuluh dari kolom saat ini.",
        "formula": {
          "notation": "63 − 28:\n6 puluhan 3 satuan = 5 puluhan 13 satuan\n13 − 8 = 5 satuan\n5 − 2 = 3 puluhan\n63 − 28 = 35\nperiksa: 35 + 28 = 63",
          "meaning": "Satu puluhan menjadi sepuluh satuan, jadi jumlahnya tetap 63 sementara kolom satuan memiliki cukup untuk dikurangkan.",
          "example": "Untuk 300 − 47, tukarkan satu ratusan menjadi sepuluh puluhan, lalu satu puluhan menjadi sepuluh satuan: 10 − 7 = 3 satuan dan 9 − 4 = 5 puluhan, menghasilkan 253."
        },
        "quickGo": {
          "prompt": "Kerjakan 52 − 37.",
          "choices": [
            {
              "text": "15",
              "correct": true,
              "why": "Tukarkan satu puluhan: 4 puluhan dan 12 satuan. Kemudian 12 − 7 = 5 satuan dan 4 − 3 = 1 puluhan, menghasilkan 15."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Ini mengambil digit yang lebih kecil dari yang lebih besar di setiap kolom: 7 − 2 = 5 dan 5 − 3 = 2. Kurangi dalam urutan sebaliknya setelah bertukar."
            },
            {
              "text": "115",
              "correct": false,
              "why": "Pertukaran mengubah 52 menjadi 4 puluhan dan 12 satuan, bukan menjadi 115. Kemudian 12 − 7 = 5 dan 4 − 3 = 1."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Periksa satuannya: 12 − 7 = 5, bukan 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Jawabannya dapat diperiksa, karena operasi ini memiliki kebalikan",
      "paragraphs": [
        "Garis bilangan mengubah pengurangan menjadi lompatan. Untuk 40 − 23, mulailah dari 23 dan lompat ke atas menuju 40. Lompat 7 untuk mencapai 30, kemudian 10 lagi untuk mencapai 40. Kedua lompatan tersebut menghasilkan 17, yaitu selisihnya. Menghitung ke atas mengasumsikan kedua bilangan berada pada garis bilangan yang sama. Ini berhasil untuk selisih dan untuk uang kembalian dari pembelian. Sebuah toko mengambil 23 pound dari uang kertas 40 pound. Hitung ke atas dari 23 ke 40 dan kembalikan 17 pound.",
        "Pengurangan adalah kebalikan dari penjumlahan. Menambahkan kembali jawabannya harus kembali ke awal. Jika 300 − 47 = 253, maka 253 + 47 = 300. Pemeriksaan yang meleset dari awal menunjukkan adanya kesalahan di satu kolom. Estimasi memberikan jaring pengaman kedua. Bulatkan terlebih dahulu: 300 − 50 = 250. Jawaban di dekat 250 memiliki ukuran yang tepat. Jawaban yang lebih besar dari jumlah awal tidak mungkin benar. Itu benar ketika jumlah positif diambil. Mengambil lebih banyak daripada yang Anda miliki memberikan jawaban negatif. Misalnya, 12 − 20 = −8. Itu diperbolehkan, dan itu berarti keseluruhannya terlalu kecil. Baca pertanyaannya lagi sebelum menerimanya. Periksa tandanya secermat digitnya."
      ],
      "taught": {
        "paragraphs": [
          "Pengurangan adalah kebalikan dari penjumlahan. Tambahkan kembali jawabannya ke jumlah yang dihapus dan Anda harus kembali ke awal. Jika 300 − 47 = 253, maka 253 + 47 = 300, jadi perhitungannya benar. Garis bilangan menunjukkan hal yang sama seperti menghitung ke atas dari jumlah yang lebih kecil ke yang lebih besar.",
          "Estimasi memberikan pemeriksaan kedua pada ukuran. Untuk 300 − 47, bulatkan menjadi 300 − 50 = 250, jadi jawaban di dekat 250 masuk akal. Saat jumlah positif diambil dari awal yang positif, jawabannya harus lebih kecil dari awal. Mengambil lebih banyak daripada yang Anda miliki memberikan hasil negatif, seperti 12 − 20 = −8, yang diperbolehkan dan berarti keseluruhannya terlalu kecil."
        ],
        "keyTerms": [
          "kebalikan",
          "estimasi",
          "negatif"
        ],
        "question": "Penjumlahan mana yang memeriksa 300 − 47 = 253?",
        "choices": [
          {
            "text": "253 + 47 = 300",
            "correct": true,
            "why": "Menambahkan jumlah yang dihapus kembali ke jawaban mengembalikan awal, jadi pengurangan tersebut benar."
          },
          {
            "text": "300 + 47 = 347",
            "correct": false,
            "why": "Ini menambahkan 47 ke awal, bukan ke jawaban. Ini tidak memeriksa pengurangan."
          },
          {
            "text": "253 − 47 = 300",
            "correct": false,
            "why": "Ini mengurangkan 47 lagi, bukan menambahkannya kembali. 253 − 47 adalah 206, bukan 300."
          },
          {
            "text": "300 + 253 = 47",
            "correct": false,
            "why": "Baik operasi maupun angkanya tidak diatur untuk mengembalikan awal."
          }
        ],
        "why": "Menambahkan jumlah yang dihapus ke jawaban harus mengembalikan bilangan awal.",
        "rule": "Tambahkan kembali jawaban ke jumlah yang dihapus untuk memeriksa pengurangan, dan gunakan estimasi untuk menolak jawaban dengan ukuran yang salah.",
        "formula": {
          "notation": "300 − 47 = 253\nperiksa: 253 + 47 = 300\nestimasi: 300 − 50 = 250\n4.20 − 1.65 = 2.55\nperiksa: 2.55 + 1.65 = 4.20",
          "meaning": "Operasi kebalikan mengembalikan awal. Pembulatan ke bilangan terdekat memeriksa bahwa jawabannya memiliki ukuran yang tepat.",
          "example": "Jawaban di atas 300 untuk 300 − 47 tidak mungkin benar, karena jumlah positif dihapus. Estimasi 250 menunjukkan jawaban di dekat 253."
        },
        "quickGo": {
          "prompt": "Penjumlahan mana yang membuktikan bahwa 81 − 46 = 35?",
          "choices": [
            {
              "text": "35 + 46 = 81",
              "correct": true,
              "why": "Menambahkan jumlah yang dihapus 46 ke jawaban 35 mengembalikan awal 81."
            },
            {
              "text": "35 + 81 = 46",
              "correct": false,
              "why": "Ini menambahkan jawaban ke awal. Pemeriksaan harus menambahkan jawaban ke jumlah yang dihapus."
            },
            {
              "text": "46 − 35 = 81",
              "correct": false,
              "why": "Mengurangkan jawaban tidak membatalkan pengurangan. Tambahkan kembali jawaban sebagai gantinya."
            },
            {
              "text": "81 + 46 = 127",
              "correct": false,
              "why": "Ini menambahkan dua angka asli. Ini tidak menggunakan jawaban untuk memeriksa pengurangan."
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
      "body": "Pengurangan tertulis menukarkan satu puluhan menjadi sepuluh satuan, jadi 63 menjadi lima puluhan dan tiga belas satuan. Persamaan tersebut menunjukkan tiga belas satuan dikurangi delapan menyisakan lima, dan lima puluhan dikurangi dua menyisakan tiga: tiga puluh lima.",
      "notation": "63 − 28 = 35",
      "caption": "Tiga belas satuan dikurangi delapan menyisakan lima. Lima puluhan dikurangi dua menyisakan tiga. Jawabannya adalah 35. Pertukaran satu puluhan menjadi sepuluh satuan adalah satu-satunya langkah baru."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Blok sepuluh menunjukkan 63 sebagai lima puluhan dan tiga belas satuan setelah satu batang dipecah menjadi sepuluh kubus. Gambar menunjukkan delapan kubus dihapus, menyisakan tiga puluhan dan lima satuan, yaitu tiga puluh lima.",
      "notation": "5 puluhan + 13 satuan  −  2 puluhan + 8 satuan  =  3 puluhan + 5 satuan",
      "caption": "Gambar menunjukkan pertukaran. Satu batang menjadi sepuluh kubus. Hitungan puluhan turun satu dan hitungan satuan naik sepuluh. Jumlah total tetap 63, dan delapan kubus sekarang dapat diambil."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Garis bilangan menghitung dari 28 ke 63 dalam dua lompatan: pertama ke 35, kemudian ke 63. Lompatan menunjukkan selisihnya adalah 35, jadi pengurangan mengukur selisih antara kedua bilangan.",
      "notation": "28 → 35 → 63",
      "caption": "Hitung dari 28 ke 63 dan selisihnya adalah 35. Ambil 28 dari 63 dan jawabannya juga 35. Pengurangan mengukur selisih antara kedua bilangan. Kedua pembacaan setuju, jadi pemeriksaannya sederhana."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Kerjakan 300 dikurangi 47.",
      "steps": [
        {
          "move": "Tulis angka dalam kolom: 3 ratusan, 0 puluhan, 0 satuan, dikurangi 4 puluhan dan 7 satuan.",
          "why": "Kolom harus terlihat terlebih dahulu. Hanya dengan begitu Anda dapat melihat bahwa penjumlahan ini memerlukan dua pertukaran."
        },
        {
          "move": "Kolom satuan tidak dapat kehilangan 7 dan kolom puluhan kosong. Tukarkan satu ratusan menjadi sepuluh puluhan terlebih dahulu.",
          "why": "Pertukaran membutuhkan kolom yang berisi sesuatu. Memperbaiki kolom puluhan yang kosong terlebih dahulu membuat pertukaran berikutnya dimungkinkan."
        },
        {
          "move": "Tukarkan satu dari puluhan itu menjadi sepuluh satuan. Kemudian 10 − 7 = 3.",
          "why": "Kolom puluhan sekarang memegang 10. Mengambil satu menyisakan 9 puluhan dan 10 satuan, dan jumlahnya tetap 300."
        },
        {
          "move": "Kurangi puluhan: 9 − 4 = 5. Jawabannya adalah 253.",
          "why": "Sembilan puluhan dikurangi empat menyisakan lima. Jawabannya di bawah 300, yang merupakan arah yang diberikan estimasi."
        }
      ],
      "answer": "253"
    },
    {
      "id": "w2",
      "prompt": "Kerjakan 63 dikurangi 28, kemudian periksa jawabannya.",
      "steps": [
        {
          "move": "Tukarkan satu puluhan menjadi sepuluh satuan. Kolom satuan memegang 13 dan kolom puluhan memegang 5.",
          "why": "Tiga satuan tidak dapat kehilangan delapan. Pertukaran menjaga total pada 63 dan memberi kolom satuan cukup."
        },
        {
          "move": "Kurangi: 13 − 8 = 5, dan 5 − 2 = 3.",
          "why": "Kedua kolom sekarang dapat dikurangi secara langsung, jadi tidak diperlukan pertukaran lebih lanjut."
        },
        {
          "move": "Periksa dengan menambahkan: 35 + 28 = 63, bilangan yang Anda mulai.",
          "why": "Pemeriksaan mengembalikan awal, seperti yang dijanjikan kebalikan. Jawaban yang salah biasanya gagal di langkah ini."
        }
      ],
      "answer": "35"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Di setiap kolom, ambil digit yang lebih kecil dari yang lebih besar.",
      "whyItFails": "Aturan itu memberikan jawaban yang sama bagaimanapun urutannya. Maka 63 − 28 dan 28 − 63 akan cocok. Pengurangan tidak komutatif: urutan menamai apa yang dihapus. Membaliknya mengubah jawaban dan maknanya.",
      "correction": "Saat suatu kolom tidak dapat dikurangi, tukarkan satu dari kolom di sebelah kiri. Jangan menukar digitnya. 13 − 8 = 5, dan lima puluhan tersisa.",
      "contrast": {
        "wrong": "63 − 28 = 45, dengan mengambil 3 dari 8 di kolom satuan",
        "right": "63 − 28 = 35, dengan menukarkan satu puluhan menjadi sepuluh satuan"
      }
    },
    {
      "id": "m2",
      "belief": "Menghitung ke atas dapat membuat jawaban lebih besar dari awal.",
      "whyItFails": "Menghitung ke atas menemukan selisihnya. Ini tidak menambahkan jumlah kedua. Selisih tidak bisa lebih besar dari bilangan yang lebih besar. Jadi jawaban di atas awal adalah mustahil, bukan kesalahan kecil.",
      "correction": "Estimasi terlebih dahulu. 300 dikurangi sekitar 50 adalah sekitar 250. Jawabannya harus di bawah 300. Jawaban di atas awal berarti kolom-kolomnya dijumlahkan.",
      "contrast": {
        "wrong": "300 − 47 = 347, karena 300 dan 47 digabungkan",
        "right": "300 − 47 = 253, yang di bawah 300 seperti seharusnya hasil pengurangan"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Kerjakan 52 dikurangi 37.",
      "hint": "Kolom satuan tidak dapat kehilangan 7. Putuskan apa yang akan ditukar sebelum Anda mengurangkan.",
      "answer": "15, karena satu puluhan ditukarkan menjadi dua belas satuan",
      "feedback": {
        "correct": "Anda bertukar terlebih dahulu, sehingga kedua kolom dapat dikurangkan.",
        "incorrect": "12 − 7 = 5 dan 4 − 3 = 1. Jawabannya adalah 15, jadi periksa ke mana pertukarannya pergi."
      }
    },
    {
      "id": "p2",
      "prompt": "Sebuah toko memiliki 250 kotak dan menjual 76. Kira-kira berapa yang tersisa, dan apakah 326 jawaban yang mungkin?",
      "hint": "Bulatkan kedua angka terlebih dahulu. Kemudian sebutkan ke arah mana jawabannya harus bergerak.",
      "answer": "Sekitar 170, jadi 326 tidak mungkin: menjual kotak tidak bisa menyisakan lebih dari yang Anda miliki",
      "feedback": {
        "correct": "Estimasi menyingkirkan jawaban yang tidak dapat dihasilkan oleh pengurangan.",
        "incorrect": "250 dikurangi sekitar 80 menyisakan sekitar 170. Itu tidak mungkin 326, karena menjual tidak bisa menyisakan lebih dari yang Anda miliki."
      }
    },
    {
      "id": "p3",
      "prompt": "Periksa apakah 81 dikurangi 46 sama dengan 35 dengan menambahkan kembali.",
      "hint": "Tambahkan jawaban ke bilangan yang dikurangkan.",
      "answer": "Ya: 35 ditambah 46 adalah 81, jadi pengurangan tersebut benar",
      "feedback": {
        "correct": "Menambahkan kembali mengembalikan awal, yang merupakan tujuan pemeriksaan.",
        "incorrect": "35 + 46 = 81, jadi pengurangan tersebut benar. Periksa kolom puluhan Anda lagi."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Kerjakan 400 dikurangi 86.",
      "modelAnswer": "314",
      "marking": [
        "Menukarkan satu ratusan menjadi sepuluh puluhan, lalu satu puluhan menjadi sepuluh satuan, sebelum mengurangi kolom satuan.",
        "Memberikan jawaban di bawah empat ratus, seperti seharusnya hasil pengurangan."
      ],
      "check": {
        "accepted": [
          "314"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang pembelajar mengerjakan 63 dikurangi 28 dan menulis 45, menjelaskan bahwa mereka mengambil 3 dari 8 di kolom satuan. Jelaskan apa yang salah dan jawaban yang benar. Rujuk pada jumlahnya, bukan pada aturan.",
      "modelAnswer": "Mengambil 3 dari 8 telah membalikkan pengurangan di kolom itu, yang membuat jawaban sama bagaimanapun angka mana yang di atas, jadi itu tidak mungkin benar. Tiga satuan tidak dapat kehilangan delapan, jadi salah satu dari enam puluhan ditukarkan menjadi sepuluh satuan: kolom puluhan turun menjadi lima dan kolom satuan menjadi tiga belas. Tiga belas dikurangi delapan adalah lima, lima puluhan dikurangi dua puluhan adalah tiga puluhan, dan jawabannya adalah 35. Menambahkan 35 dan 28 mengembalikan 63, yang memeriksanya.",
      "marking": [
        "Mengidentifikasi bahwa membalik digit dalam kolom mengubah jumlah mana yang sedang dikurangkan.",
        "Menjelaskan pertukaran satu puluhan menjadi sepuluh satuan, dengan hitungan puluhan turun satu.",
        "Memberikan 35 dan mendukungnya dengan pemeriksaan penjumlahan."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Sebuah stoples memiliki 74 kelereng merah dan 58 kelereng biru. (a) Tulis pengurangan yang menjawab 'berapa lebih banyak merah daripada biru?' (b) Selesaikan.",
      "modelAnswer": "(a) 74 dikurangi 58. Perbandingan dimulai dari kelompok merah, bukan dari keseluruhan. (b) 16 kelereng merah lebih banyak. Tukarkan satu puluhan menjadi sepuluh satuan: 14 dikurangi 8 adalah 6, dan 6 puluhan dikurangi 5 puluhan adalah 1 puluhan, menghasilkan 16.",
      "marking": [
        "Memilih 74 dikurangi 58, bukan 74 dikurangi 16 atau 132 dikurangi 74.",
        "Menjelaskan bahwa perbandingan menggunakan kedua kelompok, bukan keseluruhan dan satu kelompok.",
        "Memberikan 16 dan memeriksanya dengan menambahkan 16 dan 58 untuk mendapatkan 74."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Seorang pembelajar mengatakan 402 dikurangi 158 adalah 444. Jelaskan mengapa jawaban tersebut mustahil, kemudian berikan jawaban yang benar.",
      "modelAnswer": "Mengambil 158 dari 402 harus menyisakan kurang dari 402, karena suatu jumlah sedang dihapus. 444 lebih besar dari bilangan awal, jadi itu tidak mungkin hasil pengurangan di sini. Jawaban yang benar adalah 244: tukarkan satu ratusan menjadi sepuluh puluhan dan satu puluhan menjadi sepuluh satuan, kemudian kurangi.",
      "marking": [
        "Menyatakan bahwa pengurangan harus mengurangi jumlah awal saat jumlah positif dihapus.",
        "Menolak 444 karena lebih besar dari 402.",
        "Memberikan 244 dan mendukungnya dengan menambahkan 244 dan 158 untuk mendapatkan 402."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Dua kota berjarak 147 km. Seorang pengemudi telah menempuh jarak 89 km. Kerjakan jarak yang tersisa. Jelaskan mengapa menghitung ke atas dari 89 cocok dengan 147 dikurangi 89.",
      "whyItTransfers": "Pertanyaan tersebut dirumuskan sebagai jarak yang tersisa daripada sebagai pengurangan, dan meminta pembelajar untuk membenarkan metode daripada hanya menghasilkan angka. Memilih pembacaan operasi adalah tindakan yang dapat ditransfer.",
      "answer": "58 km tersisa. Menghitung ke atas dari 89 ke 147 melewati 100 dan kemudian 47 lagi, jadi selisihnya adalah 58; mengambil 89 dari 147 menghapus jarak yang sama, jadi kedua metode mengukur selisih yang sama.",
      "marking": [
        "Memberikan 58 km.",
        "Menjelaskan bahwa kedua metode mengukur selisih antara kedua jumlah tersebut.",
        "Menunjukkan langkah-langkah menghitung ke atas atau pengurangan tertulis secara konsisten."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Kerjakan 74 dikurangi 38.",
      "answer": "36, karena menukarkan satu puluhan membuat empat belas satuan dan empat belas dikurangi delapan adalah enam.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Apa yang harus ditambahkan ke 47 untuk membuat 100?",
      "answer": "53, karena 47 ditambah 53 adalah 100.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Kerjakan 500 dikurangi 268, dan jelaskan pertukaran yang Anda butuhkan.",
      "answer": "232. Tukarkan satu ratusan menjadi sepuluh puluhan, lalu satu puluhan menjadi sepuluh satuan, sehingga kolom satuan dapat dikurangi delapan; jawabannya benar karena 232 ditambah 268 adalah 500.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bisakah Anda membedakan pertanyaan pengurangan (take-away) dari pertanyaan selisih?",
    "Bisakah Anda menukarkan satu puluhan menjadi sepuluh satuan saat kolom tidak dapat dikurangi?",
    "Bisakah Anda memeriksa pengurangan dengan menambahkan kembali dan dengan melakukan estimasi?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Kolom yang dipertukarkan diumumkan dengan nilai sebelum dan sesudahnya, sehingga perubahan bentuk terdengar daripada disimpulkan dari angka yang mengambang."
    },
    {
      "need": "dyslexia",
      "alternative": "Kolom diberi aturan dan label, dan pertukaran ditunjukkan sebagai sepuluh yang dicoret dengan sepuluh satuan yang ditulis di kolom di sampingnya."
    },
    {
      "need": "colour-vision",
      "alternative": "Jumlah yang dipertukarkan ditandai dengan bentuk dan label, tidak pernah hanya dengan perubahan warna."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, latihan, dan penilaian dalam pelajaran ini asli untuk OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip terhadap konten mata pelajaran matematika GCSE yang dipublikasikan untuk angka.",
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

export const INDONESIAN_TITLE = "Pengurangan";
