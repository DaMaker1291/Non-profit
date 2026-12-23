import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "division",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: pembagian, sisa, dan metode tertulis",
    "level": "Tahap kunci 2 hingga Tahap kunci 3",
    "note": "Tujuan dirumuskan berdasarkan konten mata pelajaran yang diterbitkan; tidak ada teks spesifikasi yang disalin."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Membagi bilangan bulat dengan bilangan satu digit menggunakan metode tertulis, dengan membawa sisa antarkolom.",
      "evidence": "Peserta didik menghitung 156 dibagi 4 sebagai 39 dan membawa sisa dari ratusan ke puluhan, bukan mengabaikannya."
    },
    {
      "statement": "Membedakan berbagi dari pengelompokan, serta menyebutkan tafsiran mana yang diminta oleh soal cerita.",
      "evidence": "Peserta didik menjawab 'berapa banyak kelompok berisi 4 yang muat dalam 156' dan 'berapa besar setiap bagian jika 156 dibagi menjadi 4 bagian' dengan pembagian yang sama, lalu menjelaskan mengapa tafsirannya mengubah makna sisa."
    },
    {
      "statement": "Menyebutkan kapan hasil bagi lebih besar daripada bilangan yang dibagi, dan memeriksa pembagian dengan mengalikan.",
      "evidence": "Peserta didik menyatakan bahwa membagi dengan setengah menggandakan bilangan, sehingga 47 dibagi 0.5 adalah 94, lalu memeriksa pembagian dengan mengalikan jawaban dengan pembaginya."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "multiplication",
      "subtraction"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dalam 156, berapa nilai angka 5?",
        "answer": "Lima puluh, karena angka itu berada di kolom puluhan.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Apa artinya menukar satu puluhan dengan sepuluh satuan?",
        "answer": "Nilainya tetap sama meskipun bentuknya berubah, jadi satu puluhan menjadi sepuluh satuan.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Berapa hasil 4 dikalikan 39?",
        "answer": "156. Pemeriksaan pembagian mengalikan hasil bagi dengan pembagi, jadi hasil kali ini diasumsikan. Jika belum kuat, uraikan 39 menjadi 30 dan 9: empat kali tiga puluh adalah 120 dan empat kali sembilan adalah 36, sehingga hasilnya 156.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "d4",
        "question": "Berapa 15 dikurangi 12?",
        "answer": "3. Metode tertulis mengurangkan bagian yang dibagi dari setiap kolom untuk menemukan sisa. Jika belum kuat, ambil dua belas kancing dari lima belas dan hitung sisanya sebelum kembali.",
        "targets": [
          "subtraction"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Seorang pelatih memiliki 156 pemain dan empat minibus berukuran sama. Satu pertanyaan menanyakan berapa pemain yang muat di setiap bus. Pertanyaan lain menanyakan berapa kelompok berisi empat pemain yang dapat dibuat. Keduanya menggunakan 156 ÷ 4, tetapi apa yang dijelaskan oleh jawabannya?",
    "why": "Pembagian adalah kebalikan dari perkalian, jadi mengalikan jawaban dengan pembagi akan memeriksa pekerjaan. Berbagi dan pengelompokan adalah dua tafsiran dari perhitungan yang sama, dan keduanya memberi makna berbeda pada sisa. Metode tertulis membagi mulai dari kiri dan membawa setiap sisa ke kolom berikutnya sebagai sepuluh."
  },
  "explanation": [
    {
      "heading": "Dua cara membaca, satu perhitungan",
      "paragraphs": [
        "Membagi berarti memecah suatu jumlah menjadi sejumlah bagian yang sama banyak. Kamu tahu berapa banyak bagiannya dan ingin mengetahui ukuran setiap bagian. Mengelompokkan bekerja dengan cara sebaliknya. Kamu tahu ukuran setiap kelompok dan ingin mengetahui banyak kelompoknya. Keduanya adalah pembagian dan keduanya menggunakan perhitungan yang sama. Karena itu, kedua cara membaca ini diajarkan berdampingan. Dengan 156 pemain dan 4 minibus, cara membagi menghasilkan 39 pemain per minibus. Cara mengelompokkan mengajukan pertanyaan yang berbeda: berapa kelompok berisi 4 pemain yang dapat dibentuk dari para pemain itu? Operasi hitungnya tetap 156 ÷ 4. Namun, apa yang digambarkan oleh jawabannya tidak sama.",
        "Sisa membuat perbedaannya lebih jelas. Misalkan 13 permen dibagikan kepada 4 anak. Setiap anak mendapat 3 permen dan tersisa 1 permen. Dalam cara membagi, sisanya adalah permen yang tidak dapat dibagi rata tanpa dipotong. Sekarang, kemas permen yang sama ke dalam kantong berisi 4 permen. Kamu mengisi 3 kantong dan tersisa 1 permen. Di sini, sisanya adalah kantong yang belum penuh. Hanya cara membaca soal yang menunjukkan apa arti sisa itu. Perhitungannya tidak pernah berubah dalam kedua kasus ini. Pertanyaannya yang menentukan apakah sisanya adalah jumlah yang masih dapat dipakai atau kelompok yang belum selesai."
      ],
      "taught": {
        "paragraphs": [
          "Membagi berarti memecah suatu jumlah menjadi sejumlah bagian yang sama banyak dan menanyakan ukuran setiap bagian. Mengelompokkan berarti mengetahui ukuran setiap kelompok dan menanyakan berapa banyak kelompok yang dapat dibuat. Keduanya menggunakan perhitungan yang sama. Tiga belas permen yang dibagi kepada empat anak menggunakan 13 ÷ 4, dan memasukkannya ke dalam kelompok berisi empat juga menggunakan 13 ÷ 4.",
          "Sisa memiliki arti yang berbeda pada masing-masing cara membaca. Dalam pembagian, 13 ÷ 4 = 3 sisa 1 berarti setiap anak mendapat 3 permen dan 1 permen tidak dapat dibagi tanpa memotongnya. Dalam pengelompokan, artinya 3 kelompok penuh berisi empat dapat dibuat dan 1 permen tersisa. Hasil bagi adalah jawaban dari perhitungan tersebut; kata-kata di sekitarnya memberi tahu Anda apa yang dihitung oleh hasil bagi itu."
        ],
        "keyTerms": [
          "pembagian",
          "pengelompokan",
          "sisa",
          "hasil bagi"
        ],
        "question": "13 permen dibagi rata kepada 4 anak. Apa arti sisa 1?",
        "choices": [
          {
            "text": "Satu permen tersisa yang tidak dapat dibagi secara adil",
            "correct": true,
            "why": "Pembagian memberi setiap anak 3 permen dengan 1 tersisa, dan permen itu tidak dapat dibagi tanpa memotongnya."
          },
          {
            "text": "Setiap anak mendapat 1 permen",
            "correct": false,
            "why": "Hasil bagi 3 menyatakan setiap anak mendapat 3 permen. Sisa adalah yang tidak terbagi."
          },
          {
            "text": "Ada 1 anak lagi",
            "correct": false,
            "why": "Jumlah anak tetap 4. Sisa menghitung permen, bukan anak."
          },
          {
            "text": "Jawabannya adalah 1",
            "correct": false,
            "why": "Hasil baginya adalah 3 dengan sisa 1. Satu adalah jumlah yang tersisa, bukan bagian yang diterima setiap anak."
          }
        ],
        "why": "Dalam pembagian, sisa adalah bagian yang tersisa dan tidak dapat membentuk bagian sama besar lagi.",
        "rule": "Pembagian menanyakan ukuran setiap bagian dan pengelompokan menanyakan banyaknya kelompok; sisa memiliki arti yang berbeda pada masing-masing cara membaca.",
        "formula": {
          "notation": "13 ÷ 4 = 3 sisa 1\nmembagi: masing-masing 3, 1 permen tersisa\nmengelompokkan menjadi 4-an: 3 kelompok penuh, 1 tersisa\n156 ÷ 4 = 39",
          "meaning": "Pembagian yang sama menghasilkan hasil bagi dan sisa yang sama. Cara membaca menentukan apakah hasil bagi menghitung ukuran bagian atau banyaknya kelompok.",
          "example": "156 pemain dalam 4 minibus menghasilkan 39 pemain per minibus. Mengelompokkan 156 pemain ke dalam kelompok berisi 4 menghasilkan 39 kelompok berisi 4."
        },
        "quickGo": {
          "prompt": "Seorang pelatih memiliki 96 pemain dan mengisi bus yang masing-masing memuat 24 pemain. Cara membaca mana ini?",
          "choices": [
            {
              "text": "Pengelompokan, karena ukuran kelompok diketahui",
              "correct": true,
              "why": "Ukuran setiap kelompok tetap 24, dan pertanyaannya menanyakan berapa banyak kelompok atau bus yang diperlukan."
            },
            {
              "text": "Pembagian, karena jumlahnya dibagi",
              "correct": false,
              "why": "Pembagian memiliki banyak bagian yang diketahui dan menanyakan ukuran setiap bagian. Di sini ukuran bagiannya yang diketahui."
            },
            {
              "text": "Pengurangan, karena pemain pergi",
              "correct": false,
              "why": "Pengurangan berulang dapat memodelkan pengelompokan, tetapi cara membaca langsung di sini adalah pembagian dengan ukuran kelompok yang diketahui."
            },
            {
              "text": "Perkalian, karena kelompoknya sama banyak",
              "correct": false,
              "why": "Perkalian akan menghitung total dari banyaknya kelompok yang diketahui. Di sini banyaknya kelompok tidak diketahui."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Metode bersusun membagi per kolom dan menyimpan sisanya",
      "paragraphs": [
        "Kerjakan 156 ÷ 4 dengan metode bersusun. Mulailah dari kolom ratusan. Satu ratusan tidak dapat dibagi menjadi empat ratusan utuh, jadi ubahlah menjadi sepuluh puluhan. Sekarang Anda memiliki lima belas puluhan untuk dibagikan. Lima belas puluhan dibagi empat menghasilkan tiga puluhan untuk setiap bagian. Tiga puluhan tersisa, jadi simpanlah ke kolom satuan sebagai tiga puluh satuan. Puluhan yang terbuang akan membuat jawabannya menjadi terlalu kecil. Tambahkan enam satuan yang sudah ada di sana, dan Anda memiliki tiga puluh enam satuan. Tiga puluh enam satuan dibagi empat menghasilkan sembilan satuan untuk setiap bagian. Setiap bagian adalah tiga puluh sembilan.",
        "Setiap langkah menjaga nilainya tetap sama sambil mengubah bentuknya. Penjumlahan dan pengurangan menggunakan pertukaran yang sama persis. Sisa dari satu kolom tidak pernah dibuang. Sisa tersebut menjadi sepuluh dari kolom di bawahnya, seperti aturan nilai tempat. Membuang digit tersebut adalah kesalahan paling umum dalam metode ini. Metode bersusun mengasumsikan setiap digit tetap berada di kolom nilai tempatnya sendiri. Metode ini juga mengasumsikan sisa dihitung kembali pada kolom di bawahnya. Periksa jawabannya dengan mengalikannya dengan pembagi. Jika hasil kalinya menghasilkan kembali angka awal Anda, pengerjaannya sudah benar."
      ],
      "taught": {
        "paragraphs": [
          "Dalam metode bersusun, mulailah dari kolom paling kiri. Untuk 156 ÷ 4, satu ratusan tidak dapat membuat empat ratusan utuh, jadi tukarkan dengan sepuluh puluhan. Sekarang 15 puluhan dibagikan ke dalam empat kelompok. Setiap kelompok mendapat 3 puluhan, dan tersisa 3 puluhan. Anda menyimpan sisa tersebut ke kolom satuan sebagai 30 satuan; tambahkan 6 satuan yang sudah ada di sana untuk mendapatkan 36 satuan. Membagikan 36 satuan ke dalam empat kelompok menghasilkan masing-masing 9, jadi hasil baginya adalah 39.",
          "Setiap langkah mengubah bentuk angka tanpa mengubah nilainya. Pembaginya adalah 4, yaitu jumlah bagian yang sama. Membuang sisa akan membuat jawaban menjadi terlalu kecil, karena bagian yang dibuang masih memiliki nilai. Periksa dengan mengalikan: 39 × 4 = 156. Jika hasil kali mengembalikan angka yang dibagi 156, pembagian tersebut benar."
        ],
        "keyTerms": [
          "metode bersusun",
          "sisa",
          "menyimpan",
          "pembagi"
        ],
        "question": "Dalam 156 ÷ 4, setelah membagikan 15 puluhan dan mendapatkan 3 puluhan dengan sisa 3 puluhan, apa yang terjadi pada 3 puluhan tersebut?",
        "choices": [
          {
            "text": "Mereka menjadi 30 satuan dan bergabung dengan 6 satuan",
            "correct": true,
            "why": "Tiga puluhan adalah 30 satuan. Menambahkan 6 satuan menghasilkan 36 satuan, yang dibagi menjadi empat kelompok menghasilkan masing-masing 9."
          },
          {
            "text": "Mereka dibuang sebagai sisa",
            "correct": false,
            "why": "Membuangnya menghilangkan 30 dari nilai dan membuat hasil bagi menjadi terlalu kecil."
          },
          {
            "text": "Mereka ditulis di samping jawaban",
            "correct": false,
            "why": "Sisa dari satu kolom harus disimpan ke kolom berikutnya, bukan diletakkan di samping jawaban."
          },
          {
            "text": "Mereka menjadi 3 satuan",
            "correct": false,
            "why": "Tiga puluhan sama dengan 30 satuan, bukan 3 satuan. Nilai tempat membuat setiap puluhan bernilai sepuluh satuan."
          }
        ],
        "why": "Sisa 3 puluhan adalah 30 satuan, sehingga bergabung dengan kolom satuan sebelum pembagian berikutnya.",
        "rule": "Dalam pembagian bersusun, simpan sisa ke kolom berikutnya di sebelah kanan sebagai sepuluh kali nilainya dan periksa dengan mengalikan hasil bagi dengan pembagi.",
        "formula": {
          "notation": "156 ÷ 4:\n1 ratusan = 10 puluhan; 10 + 5 = 15 puluhan\n15 puluhan ÷ 4 = 3 puluhan, sisa 3 puluhan\n3 puluhan = 30 satuan; + 6 = 36 satuan\n36 ÷ 4 = 9\nhasil bagi: 39\ncek: 39 × 4 = 156",
          "meaning": "Setiap kolom dibagikan dari kiri, dan setiap sisa diubah menjadi sepuluh dari kolom di bawahnya sebelum dilanjutkan.",
          "example": "Untuk 96 ÷ 8, 9 puluhan ÷ 8 menghasilkan 1 puluhan dengan sisa 1 puluhan. Itu menjadi 10 satuan, ditambah 6 menjadi 16 satuan, dan 16 ÷ 8 = 2. Hasil baginya adalah 12."
        },
        "quickGo": {
          "prompt": "Kerjakan 85 ÷ 5.",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "8 puluhan ÷ 5 = 1 puluhan dengan sisa 3 puluhan. Lalu 30 satuan + 5 satuan = 35 satuan, dan 35 ÷ 5 = 7, menghasilkan 17."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Ini membagi setiap digit secara terpisah: 8 ÷ 5 dan 5 ÷ 5. Ini mengabaikan 3 puluhan yang disimpan."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Periksa satuannya: 35 ÷ 5 = 7, bukan 6."
            },
            {
              "text": "15",
              "correct": false,
              "why": "Periksa perkaliannya: 15 × 5 = 75, bukan 85."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Pembagian tidak selalu menghasilkan yang lebih kecil",
      "paragraphs": [
        "Membagi dengan angka yang lebih besar dari satu akan memperkecil jumlahnya. Membagi dengan angka di bawah satu akan memperbesarnya. Tanyakan berapa banyak setengah yang pas dalam 47. Setiap bilangan utuh memiliki dua setengah, jadi 47 bilangan utuh memiliki 94 setengah. Hasil bagi 94 lebih besar dari 47 yang Anda mulai, dan itu benar. Sebaliknya, mengurangi bilangan positif selalu mengurangi bilangan positif. Pembagian bergantung pada ukuran pembagi. Bandingkan pembagi dengan satu sebelum Anda memutuskan ukuran apa yang diharapkan. Kebiasaan itu mengubah tebakan menjadi prediksi yang dapat Anda uji.",
        "Uang menunjukkan bagaimana proses lanjutan berlanjut ke desimal. Bagikan tiga pon di antara empat orang. Setiap orang mendapat tujuh puluh lima pen, bukan tiga pon. Pon menjadi per seratus, dan metode tertulis berlanjut melewati titik desimal. Ingatlah bahwa membagi dengan 0,5 tidak sama dengan membagi dua. Membagi dua 47 menghasilkan 23,5, sedangkan 47 ÷ 0,5 menghasilkan 94. Hasil bagi dengan sisa belum tentu menjadi desimal. Untuk memeriksa pembagian apa pun, kalikan hasil bagi dengan pembagi. Tambahkan sisa jika ada. Hasilnya harus mengembalikan angka awal Anda."
      ],
      "taught": {
        "paragraphs": [
          "Membagi dengan angka yang lebih besar dari 1 membuat jumlahnya lebih kecil. Membagi dengan angka di bawah 1 membuatnya lebih besar, karena lebih dari satu pembagi pas di setiap bilangan utuh. Dalam 47 ÷ 0,5, setiap bilangan utuh menampung dua setengah, jadi 47 menampung 94 setengah. Hasil baginya lebih besar dari yang dibagikan 47, dan itu benar.",
          "Bandingkan pembagi dengan 1 sebelum memprediksi ukurannya. Sisa belum menjadi desimal: 13 ÷ 4 = 3 sisa 1 sama dengan 3,25 karena sisa 1 menjadi 10 per sepuluh, dibagi empat menjadi 2 per sepuluh, dan sisa 2 per sepuluh menjadi 20 per seratus, dibagi empat menjadi 5 per seratus. Periksa pembagian dengan mengalikan hasil bagi dengan pembagi (dan menambahkan sisa jika ada)."
        ],
        "keyTerms": [
          "hasil bagi",
          "pembagi",
          "yang dibagikan",
          "sisa"
        ],
        "question": "Berapa 47 ÷ 0,5?",
        "choices": [
          {
            "text": "94",
            "correct": true,
            "why": "Setiap bilangan utuh berisi dua setengah, jadi 47 bilangan utuh berisi 47 × 2 = 94 setengah."
          },
          {
            "text": "23.5",
            "correct": false,
            "why": "Ini membagi dua 47. Membagi dengan 0,5 menanyakan berapa banyak setengah yang pas, yang merupakan kebalikan dari membagi dua."
          },
          {
            "text": "47.5",
            "correct": false,
            "why": "Ini menambahkan 0,5 ke 47. Pembagian dengan 0,5 menghitung setengah, bukan menambahkan setengah."
          },
          {
            "text": "9.4",
            "correct": false,
            "why": "Ini membagi dengan 5 alih-alih 0,5. Membagi dengan 0,5 adalah mengalikan dengan 2, menghasilkan 94."
          }
        ],
        "why": "Membagi dengan 0,5 sama dengan mengalikan dengan 2, karena setiap bilangan utuh menampung dua setengah.",
        "rule": "Membagi dengan angka di bawah 1 menghasilkan hasil bagi yang lebih besar daripada yang dibagikan; bandingkan pembagi dengan 1 sebelum Anda memprediksi.",
        "formula": {
          "notation": "47 ÷ 0,5 = 47 ÷ 1/2 = 47 × 2 = 94\nperiksa: 94 × 0,5 = 47\n13 ÷ 4 = 3 sisa 1 = 3,25\n3 ÷ 4 = 0,75",
          "meaning": "Membagi dengan setengah adalah mengalikan dengan kebalikannya 2. Sisa berlanjut ke kolom desimal dengan membawa sepuluh dari kolom berikutnya.",
          "example": "Tiga pon yang dibagikan kepada empat orang menghasilkan tujuh puluh lima pen per orang, 0,75, bukan tiga pon. Sisanya dibawa ke per sepuluh dan per seratus."
        },
        "quickGo": {
          "prompt": "Tanpa menghitung, apakah 80 ÷ 0,4 lebih besar atau lebih kecil dari 80?",
          "choices": [
            {
              "text": "Lebih besar",
              "correct": true,
              "why": "Pembagi 0,4 berada di bawah 1, sehingga lebih dari satu pembagi pas di setiap bilangan utuh. Hasil baginya lebih besar dari 80."
            },
            {
              "text": "Lebih kecil",
              "correct": false,
              "why": "Membagi memperkecil jumlah hanya ketika pembagi di atas 1. Di sini 0,4 berada di bawah 1."
            },
            {
              "text": "Sama",
              "correct": false,
              "why": "Membagi dengan 0,4 mengubah jumlahnya. Hanya membagi dengan 1 yang membuatnya tetap sama."
            },
            {
              "text": "Tidak dapat ditentukan tanpa menghitung",
              "correct": false,
              "why": "Bandingkan pembagi 0,4 dengan 1: di bawah 1 berarti hasil bagi lebih besar."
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
      "body": "Perhitungan menunjukkan 156 dibagi menjadi empat kelompok sama besar, menghasilkan 39 di setiap kelompok tanpa sisa; metode susun memindahkan sisa dari ratusan ke puluhan.",
      "notation": "156 ÷ 4 = 39",
      "caption": "Satu ratus menjadi sepuluh puluhan, yang menghasilkan lima belas puluhan. Membagi lima belas puluhan menyisakan tiga puluhan. Puluhan tersebut menjadi tiga puluh satuan dan bergabung dengan angka enam, menghasilkan tiga puluh enam satuan untuk dibagi menjadi empat."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Gambar ini menunjukkan persegi panjang berisi 156 kotak, dipotong menjadi empat kolom sama besar. Setiap kolom berisi tiga puluh sembilan kotak.",
      "notation": "4 × 39 = 156",
      "caption": "Gambar tersebut menunjukkan hubungan kebalikan. Empat kolom berisi tiga puluh sembilan menghasilkan 156 yang menjadi titik awal pembagian. Pembagian dan perkalian menggambarkan persegi panjang yang sama dari dua arah."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Garis bilangan menunjukkan empat lompatan sama besar sebesar 39 dari 0 hingga 156; pembaginya adalah 4 dan setiap lompatan adalah 39, sehingga hasil baginya adalah 39.",
      "notation": "0 → 39 → 78 → 117 → 156",
      "caption": "Setiap lompatan adalah satu kelompok yang terdiri dari tiga puluh sembilan, dan empat lompatan sama besar mencapai 156. Jumlah lompatan adalah pembagi 4, dan ukuran setiap lompatan adalah hasil bagi 39. Pengecekan 4 × 39 = 156 menggunakan keduanya."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Hitung 156 dibagi 4.",
      "steps": [
        {
          "move": "Mulai dari ratusan. Satu ratus tidak dapat dibagi menjadi empat ratus utuh. Ubah menjadi sepuluh puluhan.",
          "why": "Pembagian dilakukan satu kolom dalam satu waktu, dari sebelah kiri. Kolom yang tidak dapat dibagi akan ditukar, bukan dilewati. Melewatinya akan secara diam-diam menghilangkan satu ratus."
        },
        {
          "move": "Bagi lima belas puluhan menjadi empat. Setiap bagian mendapat tiga puluhan. Tiga puluhan tersisa.",
          "why": "Tiga puluhan dikali empat adalah dua belas puluhan. Tiga puluhan tersisa. Sisa tersebut adalah puluhan, jadi ubah satuannya sebelum kolom satuan."
        },
        {
          "move": "Ubah tiga puluhan menjadi tiga puluh satuan. Tambahkan enam satuan. Bagi tiga puluh enam menjadi empat, yang menghasilkan sembilan.",
          "why": "Tiga puluh enam satuan dalam empat bagian sama besar menghasilkan sembilan di setiap bagian. Mengubah sisa menjaga digit terakhir tetap benar, bukan kurang tiga."
        },
        {
          "move": "Jawabannya adalah 39. Periksa dengan mengalikan 39 dengan 4, yang menghasilkan 156.",
          "why": "Pengecekan mengembalikan nilai awal. Itulah yang dijanjikan oleh hubungan kebalikan ketika cara kerjanya benar."
        }
      ],
      "answer": "39"
    },
    {
      "id": "w2",
      "prompt": "Hitung 47 dibagi 0,5, dan jelaskan mengapa jawabannya lebih besar dari 47.",
      "steps": [
        {
          "move": "Baca pembagian sebagai pengelompokan. Berapa banyak setengah yang pas di dalam 47?",
          "why": "Pembacaan pengelompokan menunjukkan besar jawaban sebelum perhitungan apa pun. Membagi dengan setengah bukan berarti memotong 47 menjadi setengah."
        },
        {
          "move": "Setiap bilangan utuh berisi dua setengah. Jadi 47 bilangan utuh berisi 47 kelompok yang masing-masing terdiri dari dua setengah.",
          "why": "Hubungan antara bilangan utuh dan pecahannya adalah tepat. Tidak perlu meminjam. Mengalikan dengan dua adalah penjumlahan yang sama yang ditulis dengan cara lain."
        },
        {
          "move": "Jawabannya adalah 94. Periksa dengan mengalikan 94 dengan 0,5, yang menghasilkan 47.",
          "why": "Pengecekan mengembalikan nilai awal. Ini juga mengonfirmasi arahnya: pembagi di bawah satu menghasilkan jawaban yang lebih besar."
        }
      ],
      "answer": "94"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Pembagian selalu membuat bilangan menjadi lebih kecil. Jadi jawaban yang lebih besar dari awal pasti salah.",
      "whyItFails": "Pembagian menanyakan berapa banyak pembagi yang pas di dalam jumlah tersebut. Ketika pembagi berada di bawah satu, lebih dari satu masuk ke dalam setiap bilangan utuh. Jadi jawabannya lebih besar dari jumlah tersebut. 47 dibagi 0,5 adalah 94, karena setiap bilangan utuh berisi dua setengah. Menolak jawaban tersebut berarti membuang hasil yang benar.",
      "correction": "Bandingkan pembagi dengan satu sebelum Anda memperkirakan. Di atas satu, jawabannya lebih kecil. Di bawah satu, jawabannya lebih besar. Sama dengan satu, nilainya tidak berubah. Perkiraan tersebut kemudian memeriksa penjumlahan alih-alih melawannya.",
      "contrast": {
        "wrong": "47 ÷ 0,5 harus kurang dari 47, jadi jawabannya adalah 23,5",
        "right": "47 ÷ 0,5 = 94, karena setiap bilangan utuh berisi dua setengah"
      }
    },
    {
      "id": "m2",
      "belief": "Sisa pembagian dapat diabaikan. Atau sisa dapat diletakkan setelah tanda koma, sehingga 13 dibagi 4 adalah 3,1.",
      "whyItFails": "Sisa menghitung satuan, bukan persepuluhan. Satu sisa dari tiga belas yang dibagi menjadi empat bagian adalah seperempat. Itu adalah seperempat dari bilangan utuh berikutnya. Jadi jawaban persisnya adalah 3,25, bukan 3,1. Mengabaikannya menghilangkan seperempat dari jumlah tersebut.",
      "correction": "Ubah sisa menjadi kolom berikutnya ke bawah. Satu bilangan utuh menjadi sepuluh persepuluhan. Dibagi menjadi empat, itu menghasilkan dua persepuluhan dan sisa dua persepuluhan. Lanjutkan, dan jawabannya adalah 3,25.",
      "contrast": {
        "wrong": "13 ÷ 4 = 3,1, menuliskan sisa 1 sebagai persepuluhan",
        "right": "13 ÷ 4 = 3 sisa 1 = 3,25, karena sisa tersebut adalah satu bilangan utuh"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Hitung 96 dibagi 8.",
      "hint": "Mulai dari puluhan. Dapatkah 9 puluhan dibagi menjadi 8 bagian sama besar?",
      "answer": "12, karena 8 puluhan menghasilkan masing-masing 1 puluhan dengan sisa 1 puluhan, yang menjadi 16 satuan",
      "feedback": {
        "correct": "Sisa dari kolom puluhan diubah, bukan diabaikan.",
        "incorrect": "Sembilan puluhan dibagi delapan menghasilkan masing-masing satu puluhan. Satu puluhan tersisa, yaitu enam belas satuan."
      }
    },
    {
      "id": "p2",
      "prompt": "Tiga belas permen dibagikan kepada empat anak. Berapa bagian masing-masing, dan apa yang terjadi dengan sisanya?",
      "hint": "Tentukan apakah pertanyaan tersebut tentang pembagian rata atau pengelompokan. Kemudian tangani sisanya.",
      "answer": "Tiga permen untuk masing-masing anak dengan satu sisa; sisa tidak dapat dibagikan tanpa memotongnya",
      "feedback": {
        "correct": "Sisa dibaca, bukan sekadar dihitung.",
        "incorrect": "Empat kali tiga adalah dua belas. Satu permen tersisa, dan pertanyaannya adalah apa artinya di sini."
      }
    },
    {
      "id": "p3",
      "prompt": "Tanpa menghitung, apakah 250 dibagi 5 lebih besar atau lebih kecil dari 250?",
      "hint": "Bandingkan pembagi dengan satu sebelum Anda memperkirakan.",
      "answer": "Lebih kecil, karena pembagi lebih besar dari satu dan jumlahnya dipotong menjadi lima bagian",
      "feedback": {
        "correct": "Perkiraan memberikan ukuran untuk mencocokkan jawaban.",
        "incorrect": "Membagi dengan lima memotong 250 menjadi lima bagian. Jawabannya pasti lebih kecil."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Hitunglah 252 dibagi 7.",
      "modelAnswer": "36",
      "marking": [
        "Menukar dua ratus menjadi dua puluh puluhan, sehingga ada dua puluh lima puluhan yang akan dibagi.",
        "Mengubah sisa dari kolom puluhan menjadi satuan alih-alih mengabaikannya."
      ],
      "check": {
        "accepted": [
          "36"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang peserta didik mengatakan bahwa 36 dibagi 0,5 pasti lebih kecil dari 36, karena pembagian membuat angka menjadi lebih kecil, lalu ia menulis 18. Jelaskan apa yang keliru dan berikan jawaban yang benar.",
      "modelAnswer": "Pembagian menanyakan berapa banyak pembagi yang termuat dalam jumlah tersebut, sehingga hasil bagi hanya akan lebih kecil jika pembiginya lebih besar dari satu. Setengah termuat dua kali dalam setiap bilangan bulat, sehingga 36 bilangan bulat memuat 72 setengah, dan jawabannya adalah 72. Peserta didik tersebut telah membagi dua angka 36 alih-alih menghitung jumlah setengahnya, dan perkalian 72 dengan 0,5 menghasilkan 36, yang membuktikan kebenaran jawaban tersebut.",
      "marking": [
        "Menyatakan bahwa pembagian dengan angka di bawah satu menghasilkan hasil bagi yang lebih besar.",
        "Menjelaskan pemaknaan pengelompokan: dua setengah termuat dalam setiap bilangan bulat.",
        "Memberikan angka 72 dan membuktikannya dengan mengalikannya dengan 0,5."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Sebuah kelas memiliki 96 pensil. Satu murid berkata 'bagikan ke dalam 8 wadah yang sama rata' dan murid lainnya berkata 'buat kemasan berisi masing-masing 8 pensil'. Keduanya sama-sama mendapatkan 12. Jelaskan arti dari masing-masing pertanyaan tersebut. Jelaskan pula bagaimana sisa pembagian dibaca pada masing-masing kasus.",
      "modelAnswer": "Pembagian ke dalam 8 wadah menanyakan berapa banyak pensil yang masuk ke dalam setiap wadah: 12 per wadah. Pembuatan kemasan berisi 8 menanyakan berapa banyak kemasan yang dapat diisi: 12 kemasan. Jika terdapat 100 pensil, pembagian ke dalam 8 wadah akan menghasilkan masing-masing 12 dengan sisa 4 untuk dibagikan, sementara kemasan berisi 8 akan menghasilkan 12 kemasan penuh dengan 4 pensil yang tidak cukup untuk membuat satu kemasan lagi. Perhitungannya sama, tetapi arti sisa pembagiannya berbeda.",
      "marking": [
        "Membedakan antara pembagian sama rata (jumlah bagian diketahui) dengan pengelompokan (ukuran bagian diketahui).",
        "Memberikan angka 12 pada kedua pembacaan.",
        "Menafsirkan sisa pembagian secara berbeda: jumlah sisa versus kelompok yang tidak penuh."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Hitunglah 263 dibagi 6, dengan menyertakan hasil bagi dan sisa pembagiannya.",
      "modelAnswer": "43 sisa 5",
      "marking": [
        "Membagi puluhan dan mengubah sisanya menjadi satuan.",
        "Memberikan 43 dengan sisa 5, dan memeriksa bahwa 43 × 6 + 5 = 263."
      ],
      "check": {
        "accepted": [
          "43 remainder 5",
          "43 r 5",
          "43r5"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah sekolah memiliki 1.250 lembar kertas dan mesin fotokopi yang menghabiskan 25 lembar untuk setiap buku kecil. Staf sekolah juga ingin membagi kertas tersebut secara merata ke dalam lima tingkat kelas. Pertanyaan manakah yang tidak dapat dijawab dua kali oleh kertas tersebut, dan apa arti sisa pembagian pada masing-masing kasus?",
      "whyItTransfers": "Peserta didik harus memilih di antara dua pemaknaan pembagian untuk jumlah yang sama, dan menafsirkan sisa pembagian secara berbeda pada masing-masing kasus. Keputusan tersebut adalah konsep utamanya, dan hal itu tidak terlihat pada perhitungan mentah semata.",
      "answer": "Kertas tersebut habis dibagi pada kedua cara: 1.250 dibagi 25 adalah 50 buku kecil, dan 1.250 dibagi 5 adalah 250 lembar per tingkat kelas. Jika angka-angka tersebut tidak habis dibagi, sisa satu lembar akan menjadi bagian yang tidak dapat digunakan dari sebuah buku kecil pada pembacaan pertama, dan lembar yang masih dapat dibagikan pada pembacaan kedua.",
      "marking": [
        "Memberikan kedua hasil bagi, yaitu 50 dan 250.",
        "Menyebutkan pembacaan yang digunakan pada masing-masing kasus, yaitu pengelompokan dan pembagian sama rata.",
        "Menjelaskan apa arti sisa pembagian pada masing-masing pembacaan."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Hitunglah 84 dibagi 7.",
      "answer": "12, karena tujuh kali dua belas adalah delapan puluh empat.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Berapakah 13 dibagi 4, dalam bentuk desimal?",
      "answer": "3,25, karena sisa satu merupakan seperempat dari bilangan bulat berikutnya.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "257 buku dikemas ke dalam kotak-kotak yang masing-masing berisi 6 buku. Hitunglah jumlah kotak penuh dan jelaskan arti sisa pembagian di sini.",
      "answer": "42 kotak penuh dengan sisa 5 buku: 42 dikali 6 adalah 252. Sisa tersebut tidak dapat membentuk satu kotak penuh lagi, tetapi itu tetaplah 5 buku nyata yang perlu ditaruh di suatu tempat.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Dapatkah Anda menjelaskan pembagian sama rata dan pengelompokan serta menafsirkan sisa pembagian pada masing-masing kasus?",
    "Dapatkah Anda menggunakan pembagian bersusun dan menyimpan setiap sisa ke kolom berikutnya?",
    "Dapatkah Anda memperkirakan apakah suatu hasil bagi lebih besar atau lebih kecil berdasarkan pembaginya?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Bagian hasil dan sisa dari setiap kolom diumumkan bersama-sama, sehingga jumlah yang disimpan terdengar sebagai bagian dari kolom berikutnya alih-alih sebagai digit yang hilang."
    },
    {
      "need": "dyslexia",
      "alternative": "Metode bersusun disajikan dalam kolom-kolom yang diberi label dengan sisa yang telah dikonversi dan dituliskan pada kolom berikutnya, yang selaras dengan model luas di sampingnya."
    },
    {
      "need": "motor",
      "alternative": "Soal pembagian dapat dijawab dengan memasukkan hasil bagi dan sisa dari setiap kolom secara terpisah, sehingga tata letak pembagian panjang tunggal tidak diwajibkan."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, latihan, dan penilaian dalam pelajaran ini adalah karya asli OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten matematika GCSE yang diterbitkan untuk bilangan.",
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

export const INDONESIAN_TITLE = "Pembagian";
