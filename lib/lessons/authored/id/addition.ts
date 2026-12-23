import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "addition",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: penjumlahan dan metode tertulis",
    "level": "Tahap kunci 2 hingga Tahap kunci 3",
    "note": "Tujuan dirumuskan berdasarkan konten mata pelajaran yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Menjumlahkan dua bilangan bulat dengan metode tertulis yang menyejajarkan nilai tempat, menyimpan satu kelompok sepuluh ke kolom berikutnya.",
      "evidence": "Pembelajar menghitung 47 ditambah 25 sebagai 72 dan menunjukkan sepuluh satuan ditukar dengan satu puluhan, alih-alih menulis total dua digit dalam satu kolom."
    },
    {
      "statement": "Menjelaskan mengapa penjumlahan memberikan total yang sama dalam urutan apa pun, dan menggunakannya untuk memilih urutan yang lebih mudah.",
      "evidence": "Pembelajar menyusun ulang 198 ditambah 203 sebagai 200 ditambah 201, atau menambahkan 2 ke satu bilangan dan menguranginya dari yang lain, dan menyatakan bahwa totalnya tidak berubah."
    },
    {
      "statement": "Memeriksa hasil penjumlahan dengan melakukan estimasi terlebih dahulu dan dengan menjumlahkan balik.",
      "evidence": "Pembelajar mengestimasi 47 ditambah 25 sebagai sekitar 75, menolak jawaban 612 sebagai tidak mungkin, dan memeriksa pengurangan dengan menambahkan bagian-bagiannya."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Pada bilangan 47, berapa nilai 4, dan berapa nilai 7?",
        "answer": "4 bernilai empat puluh dan 7 bernilai tujuh, berdasarkan kolom tempat mereka berada.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Berapa banyak satuan yang membentuk satu puluhan?",
        "answer": "Sepuluh satuan membentuk satu puluhan, itulah sebabnya kolom yang mencapai sepuluh dapat ditukar.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Berapakah 7 ditambah 5, dan berapakah 8 ditambah 7?",
        "answer": "7 ditambah 5 adalah 12; 8 ditambah 7 adalah 15. Fakta satu digit ini dianggap sudah dipahami, bukan diajarkan di sini. Jika salah satu belum dikuasai, bangunlah dengan penghitung atau bingkai sepuluh: isi sepuluh, lalu hitung sisanya. Kembali ke jumlah kolom setelah fakta dapat diingat tanpa menghitung setiap penghitung.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Pintu putar stadion menghitung 47 orang melewati satu gerbang dan 25 melalui gerbang lainnya. Antrean dihitung sebagai jumlah: empat puluh tujuh dan dua puluh lima. Menambahkan digit 4, 7, 2, dan 5 berturut-turut tidak akan menggambarkan kedua antrean tersebut. Bagaimana seharusnya kedua jumlah tersebut digabungkan?",
    "why": "Penjumlahan menggabungkan dua jumlah dari jenis yang sama. Metode tertulis menjaga jenisnya tetap terpisah: satuan dengan satuan, puluhan dengan puluhan. Ketika suatu kolom mencapai sepuluh, sepuluh dari mereka ditukar dengan satu di kolom berikutnya. Melihat penyimpanan sebagai pertukaran membuat metode ini andal dan mudah diperiksa."
  },
  "explanation": [
    {
      "heading": "Anda hanya dapat menambahkan hal-hal dari jenis yang sama",
      "paragraphs": [
        "Bayangkan menyatukan dua tumpukan koin di atas meja. Satu tumpukan berisi empat puluh tujuh koin, dan yang lainnya berisi dua puluh lima. Tugasnya adalah menghitung seluruh koleksi sekali. Kelompokkan koin sebelum Anda menghitungnya. Puluhan dengan puluhan, dan satuan dengan satuan. Penjumlahan tertulis melakukan pekerjaan ini persis. Setiap kolom mengumpulkan jumlah yang serupa, sehingga jawabannya menggambarkan satu jumlah nyata.",
        "Inilah sebabnya Anda menumpuk angka secara vertikal sebelum menambahkannya. Digit satuan harus berada tepat di atas satu sama lain. Misalkan angka 7 dan 5 berada di kolom terpisah. Jumlahnya akan menggabungkan hal-hal yang tidak serupa. Hasilnya akan menggambarkan jumlah yang tidak ada. Menyejajarkan kolom bukanlah tentang kerapian semata. Ini adalah bagian yang membuat metode ini benar.",
        "Membaca melintasi kolom dari kiri ke kanan mengasumsikan setiap digit mempertahankan nilai tempatnya di seluruh proses. Judul kolom tidak berubah saat digit berpindah. Hanya posisinya yang berubah. Jadi kolom satuan tidak pernah menjadi kolom puluhan dengan sendirinya. Setiap perubahan ukuran harus berasal dari pertukaran yang Anda lakukan dengan sengaja."
      ],
      "taught": {
        "paragraphs": [
          "Penjumlahan menggabungkan hitungan dengan ukuran yang sama. Satuan harus ditambahkan ke satuan, puluhan ke puluhan, dan ratusan ke ratusan. Inilah sebabnya penjumlahan tertulis disejajarkan berdasarkan nilai tempat, dengan digit di kolom yang cocok. Digit membawa nilainya bersamanya, sehingga kolom tidak pernah mengubah apa yang dihitungnya dengan sendirinya.",
          "Menyejajarkan kolom bukan sekadar untuk kerapian. Ini adalah aturan yang membuat jawabannya menggambarkan jumlah yang nyata. Jika digit satuan ditambahkan ke digit puluhan, jumlahnya menggabungkan jumlah yang tidak serupa. Menambahkan 52 dan 31 berarti lima puluhan ditambah tiga puluhan dan dua satuan ditambah satu satuan, memberikan delapan puluhan dan tiga satuan."
        ],
        "keyTerms": [
          "nilai tempat",
          "kolom",
          "digit"
        ],
        "question": "Mengapa 47 + 25 harus ditulis dengan digit satuan di bawah satu sama lain?",
        "choices": [
          {
            "text": "Agar satuan ditambahkan ke satuan dan puluhan ke puluhan",
            "correct": true,
            "why": "Setiap kolom menampung satu nilai tempat, jadi kolom yang cocok menambahkan hitungan dengan ukuran yang sama."
          },
          {
            "text": "Hanya untuk menjaga halaman tetap rapi",
            "correct": false,
            "why": "Pensejajaran bukan sekadar dekorasi. Kolom yang tidak sejajar menambahkan digit dengan nilai tempat berbeda secara bersamaan."
          },
          {
            "text": "Karena angka yang lebih besar harus ada di atas",
            "correct": false,
            "why": "Urutan mana pun memberikan total yang sama. Yang penting adalah kolom nilai tempat sejajar."
          },
          {
            "text": "Karena penyimpanan membutuhkan baris kosong di atas",
            "correct": false,
            "why": "Penyimpanan menandai pertukaran di dalam kolom. Ini tidak memutuskan bagaimana digit disejajarkan."
          }
        ],
        "why": "Kolom adalah hitungan dengan ukuran yang sama, jadi digit harus berada di bawah digit dengan nilai tempat yang sama.",
        "rule": "Hanya jumlah dengan nilai tempat yang sama yang dapat ditambahkan, jadi sejajarkan kolom sebelum menambahkan.",
        "formula": {
          "notation": "47 + 25\n= (4 puluhan + 7 satuan) + (2 puluhan + 5 satuan)\n= 6 puluhan + 12 satuan\n= 72",
          "meaning": "Menyejajarkan puluhan dengan puluhan dan satuan dengan satuan menjaga setiap kolom sebagai hitungan dengan satu ukuran. Dua belas satuan kemudian ditukar menjadi satu puluhan dan dua satuan.",
          "example": "53 + 24 menambahkan 50 + 20 = 70 dan 3 + 4 = 7 menjadi 77. Tidak perlu pertukaran karena total satuan di bawah sepuluh."
        },
        "quickGo": {
          "prompt": "Berapakah 52 + 31?",
          "choices": [
            {
              "text": "83",
              "correct": true,
              "why": "5 puluhan + 3 puluhan = 8 puluhan dan 2 satuan + 1 satuan = 3 satuan, memberikan 83."
            },
            {
              "text": "82",
              "correct": false,
              "why": "Ini benar di puluhan tetapi salah di satuan: 2 + 1 = 3, bukan 2."
            },
            {
              "text": "93",
              "correct": false,
              "why": "Ini memiliki kelebihan satu puluhan. Lima puluhan ditambah tiga puluhan adalah delapan puluhan, memberikan 83."
            },
            {
              "text": "73",
              "correct": false,
              "why": "Ini menggunakan 50 + 20 untuk puluhan alih-alih 50 + 30. Total puluhan adalah 80, memberikan 83."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Penyimpanan adalah pertukaran, bukan trik",
      "paragraphs": [
        "Sekarang kerjakan 47 ditambah 25. Di kolom satuan, 7 dan 5 menghasilkan 12. Dua belas satuan tidak akan tetap berada di satu kolom. Sepuluh di antaranya ditukar dengan satu puluhan di kolom berikutnya. Itu menyisakan 2 satuan di tempatnya sendiri. Angka 1 kecil yang ditulis di atas kolom puluhan mencatat perdagangan tersebut. Ini menandai puluhan yang datang dari kanan.",
        "Karena ini adalah pertukaran, jumlahnya tetap sama. Hanya bentuk tertulisnya yang berubah. Sepuluh satuan ditambah dua sisanya sama dengan satu puluhan dan dua satuan. Pembelajar yang melihat itu dapat menyimpan di kolom mana pun dengan percaya diri. Mereka juga dapat menjelaskan mengapa total kolom di bawah sepuluh tidak perlu disimpan. Tidak ada yang perlu ditukar. Ide ini juga bekerja di kolom ratusan dan ribuan.",
        "Penyimpanan mudah dilupakan setelah puluhan ditambahkan. Pembelajar yang menulis 1 kecil tetapi mengabaikannya kehilangan tepat sepuluh. Metodenya masih terlihat selesai, itulah sebabnya kesalahan tersebut tersembunyi. Selalu tambahkan puluhan yang disimpan ke dalam kolom puluhan. Kemudian periksa jawabannya terhadap estimasi kasar. Estimasi tidak bisa membuktikan total, tetapi bisa menangkap puluhan yang hilang seketika."
      ],
      "taught": {
        "paragraphs": [
          "Di kolom yang mencapai sepuluh atau lebih, sepuluh satuan ditukar dengan satu satuan di kolom berikutnya ke kiri. Dalam 47 + 25, satuan ditambahkan menjadi 12. Dua belas satuan adalah satu puluhan dan dua satuan, jadi tulis 2 di kolom satuan dan simpan puluhan ke kolom puluhan. Jumlahnya belum berubah; hanya bentuk tertulisnya yang berubah.",
          "Penyimpanan kemudian harus ditambahkan dengan puluhan lainnya. Mengabaikannya akan kehilangan tepat sepuluh sementara pekerjaannya masih terlihat selesai. Estimasi cepat menangkap kesalahan semacam itu: 47 + 25 sekitar 50 + 30 = 80, jadi 72 memiliki ukuran yang tepat sedangkan jawaban yang kehilangan puluhan tidak."
        ],
        "keyTerms": [
          "simpan",
          "tukar",
          "estimasi"
        ],
        "question": "Ketika 7 + 5 satuan menjadi 12 di kolom satuan, apa yang Anda lakukan?",
        "choices": [
          {
            "text": "Tulis 2 satuan dan simpan 1 puluhan",
            "correct": true,
            "why": "Sepuluh dari dua belas satuan ditukar menjadi satu puluhan, menyisakan dua satuan di kolom satuan."
          },
          {
            "text": "Tulis 12 di kolom satuan",
            "correct": false,
            "why": "Satu kolom menampung satu digit. Menulis 12 di sana akan mengklaim dua belas satuan dan tidak ada puluhan."
          },
          {
            "text": "Tulis 1 satuan dan simpan 2 puluhan",
            "correct": false,
            "why": "Pertukarannya adalah sepuluh satuan untuk satu puluhan, bukan satu satuan untuk dua puluhan. Dua belas satuan adalah satu puluhan dan dua satuan."
          },
          {
            "text": "Simpan semua 12 satuan ke kolom puluhan",
            "correct": false,
            "why": "Hanya kelompok penuh sepuluh yang ditukar. Dua satuan tetap di kolom satuan."
          }
        ],
        "why": "Sepuluh satuan membentuk satu puluhan, jadi dua belas satuan adalah dua satuan ditambah puluhan yang disimpan.",
        "rule": "Ketika kolom mencapai sepuluh atau lebih, pertahankan digit satuan di sana dan simpan setiap kelompok sepuluh ke kolom berikutnya ke kiri.",
        "formula": {
          "notation": "47 + 25:\nsatuan: 7 + 5 = 12 = 1 puluhan + 2 satuan\ntulis 2, simpan 1 puluhan\npuluhan: 4 + 2 + 1 = 7\n47 + 25 = 72",
          "meaning": "Pertukaran sepuluh satuan untuk satu puluhan menjaga total tidak berubah. Puluhan yang disimpan bergabung dengan kolom puluhan.",
          "example": "Untuk 68 + 27, satuan menjadi 15: tulis 5 dan simpan 1 puluhan. Kemudian 6 + 2 + 1 = 9 puluhan, memberikan 95."
        },
        "quickGo": {
          "prompt": "Hitung 58 + 36.",
          "choices": [
            {
              "text": "94",
              "correct": true,
              "why": "8 + 6 = 14, jadi tulis 4 dan simpan 1 puluhan. Kemudian 5 + 3 + 1 = 9 puluhan, memberikan 94."
            },
            {
              "text": "84",
              "correct": false,
              "why": "Ini melupakan puluhan yang disimpan. Puluhannya adalah 5 + 3 + 1 = 9, bukan 8."
            },
            {
              "text": "814",
              "correct": false,
              "why": "Ini menulis dua total kolom berdampingan tanpa menukar puluhan."
            },
            {
              "text": "96",
              "correct": false,
              "why": "Periksa satuannya: 8 + 6 = 14, jadi digit satuannya 4, bukan 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Urutan tidak mengubah total, dan itu berguna",
      "paragraphs": [
        "Menyatukan dua tumpukan dalam urutan sebaliknya memberikan koleksi yang sama. Jadi penjumlahan bersifat komutatif. Empat puluh tujuh ditambah dua puluh lima dan dua puluh lima ditambah empat puluh tujuh keduanya menghasilkan tujuh puluh dua. Mengelompokkan tiga angka dengan cara yang berbeda juga membuat totalnya tetap sama. Sifat itu disebut asosiatif. Daftar panjang karenanya dapat ditambahkan dalam urutan apa pun yang terasa paling mudah.",
        "Kebebasan itu adalah alat, bukan sekadar aturan untuk dikutip. Dua ratus tiga ditambah seratus sembilan puluh delapan itu canggung di kolom. Dilihat dengan cara lain, itu adalah dua ratus ditambah dua ratus satu. Itu menjadi empat ratus satu dalam satu langkah. Menemukan angka yang dekat dengan angka bulat sangat berguna. Sesuaikan, lalu tambahkan bagian bulatnya.",
        "Estimasi menggunakan kebebasan yang sama secara terbalik. Bulatkan setiap angka, tambahkan pasangan yang dibulatkan, lalu nilai jawaban tertulis Anda terhadapnya. Total kolom yang jauh dari estimasi menandakan kesalahan. Pintasan ini mengasumsikan angka yang dibulatkan tetap dekat dengan aslinya. Jika ya, jawaban yang salah sulit untuk dilewatkan. Ini adalah tes kasar, bukan bukti. Kerjakan kolom lagi sebelum Anda mempercayai angkanya."
      ],
      "taught": {
        "paragraphs": [
          "Penjumlahan bersifat komutatif: 47 + 25 dan 25 + 47 memberikan total yang sama. Penjumlahan juga bersifat asosiatif, yang berarti mengelompokkan tiga angka secara berbeda tidak mengubah totalnya. Sifat-sifat ini memungkinkan Anda menyusun ulang penjumlahan ke dalam urutan yang lebih mudah tanpa mengubah jawabannya.",
          "Salah satu strategi yang berguna adalah menyesuaikan angka yang mendekati nilai bulat. Ganti 198 dengan 200 − 2 dan 203 dengan 200 + 3, tambahkan bagian bulatnya, lalu gabungkan penyesuaian kecilnya. Estimasi bekerja dengan cara yang sama: bulatkan terlebih dahulu, tambahkan, dan gunakan hasilnya untuk menilai ukuran jawaban yang tepat."
        ],
        "keyTerms": [
          "komutatif",
          "asosiatif",
          "estimasi"
        ],
        "question": "Perhitungan penyesuaian mana yang paling mudah menghitung 198 + 203?",
        "choices": [
          {
            "text": "(200 − 2) + (200 + 3)",
            "correct": true,
            "why": "Kedua angka dekat dengan 200, jadi penyesuaian hanya membutuhkan −2 + 3 = 1."
          },
          {
            "text": "(190 − 2) + (200 + 3)",
            "correct": false,
            "why": "190 tidak sedekat 200 ke 198, jadi penyesuaiannya lebih besar dan lebih sulit."
          },
          {
            "text": "(200 − 2) + (200 − 3)",
            "correct": false,
            "why": "203 adalah 3 lebih dari 200, bukan 3 kurang, jadi tanda penyesuaiannya salah."
          },
          {
            "text": "400 + 2 + 3",
            "correct": false,
            "why": "Ini menambahkan penyesuaian tanpa mempertahankan −2. Totalnya akan menjadi lima terlalu besar."
          }
        ],
        "why": "Membulatkan setiap angka ke 200 menyisakan penyesuaian yang mudah digabungkan di kepala.",
        "rule": "Penjumlahan dapat disusun ulang atau dikelompokkan tanpa mengubah total, dan angka di dekat nilai bulat dapat disesuaikan sebelum ditambahkan.",
        "formula": {
          "notation": "198 + 203\n= (200 − 2) + (200 + 3)\n= 400 + 1\n= 401\n47 + 25 = 25 + 47 = 72",
          "meaning": "Sifat komutatif dan asosiatif memungkinkan pengelompokan yang lebih sederhana. Menyesuaikan di dekat angka bulat menjaga aritmatika tetap kecil.",
          "example": "Untuk 203 + 198, penyesuaian +3 dan −2 digabungkan menjadi +1, jadi 400 + 1 = 401."
        },
        "quickGo": {
          "prompt": "Hitung 297 + 305 dengan menyesuaikan ke 300.",
          "choices": [
            {
              "text": "602",
              "correct": true,
              "why": "297 = 300 − 3 dan 305 = 300 + 5. Maka 600 − 3 + 5 = 602."
            },
            {
              "text": "592",
              "correct": false,
              "why": "Ini mengurangkan kedua penyesuaian. Angka kedua adalah 5 di atas 300, jadi penyesuaiannya adalah +5."
            },
            {
              "text": "612",
              "correct": false,
              "why": "Ini menambahkan kedua penyesuaian sebagai positif. Angka pertama adalah 3 di bawah 300, jadi penyesuaiannya adalah −3."
            },
            {
              "text": "605",
              "correct": false,
              "why": "Ini mempertahankan +5 tetapi meninggalkan penyesuaian −3."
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
      "body": "Penjumlahan tertulis menunjukkan empat puluh tujuh ditambah dua puluh lima. Satuan ditambahkan menjadi dua belas, jadi dua satuan tetap dan satu puluhan disimpan ke kolom puluhan.",
      "notation": "47 + 25 = 72",
      "caption": "Tujuh satuan dan lima satuan membuat dua belas satuan. Dua satuan tetap di kolom satuan. Satu puluhan disimpan ke kolom puluhan. Kolom menjaga jenisnya tetap terpisah, jadi puluhan tidak pernah bercampur dengan satuan."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Empat puluhan dan tujuh satuan ditambah dua puluhan dan lima satuan membuat tujuh puluhan dan dua satuan. Gambar menunjukkan sepuluh satuan ditukar untuk satu batang, jadi totalnya tetap sama.",
      "notation": "4 puluhan + 7 satuan + 2 puluhan + 5 satuan = 7 puluhan + 2 satuan",
      "caption": "Sepuluh kubus satuan menjadi satu batang, jadi gambar tersebut adalah pertukaran. Angka satu yang disimpan milik kolom puluhan. Ini adalah puluhan, bukan satuan tunggal, jadi bergabung dengan puluhan lainnya."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Garis bilangan menambahkan dua puluh lima dalam dua lompatan: pertama empat puluh tujuh ditambah dua puluh menjadi enam puluh tujuh, kemudian ditambah lima menjadi tujuh puluh dua. Lompatan menunjukkan penjumlahan sebagai gerakan sepanjang garis.",
      "notation": "47 → 67 → 72",
      "caption": "Empat puluh tujuh ditambah dua puluh adalah enam puluh tujuh. Lalu ditambah lima lagi menjadi tujuh puluh dua. Lompatan pada garis menunjukkan penjumlahan sebagai gerakan dan sebagai metode mental yang ditulis."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Hitung 68 ditambah 27 menggunakan metode tertulis.",
      "steps": [
        {
          "move": "Tulis angka satu di atas yang lain, dengan satuan di bawah satuan.",
          "why": "Metode ini hanya menambahkan yang serupa dengan yang serupa jika kolom disejajarkan. Menyejajarkan berdasarkan kolom mengubah dua angka menjadi dua koleksi dari jenis yang sama."
        },
        {
          "move": "Tambahkan satuan: 8 dan 7 membuat 15, jadi tulis 5 dan simpan satu puluhan.",
          "why": "Lima belas satuan adalah satu puluhan dan lima satuan. Hanya lima yang bisa tinggal di kolom satuan. Puluhan ditukar ke kolom tempat puluhan dihitung."
        },
        {
          "move": "Tambahkan puluhan, termasuk puluhan yang disimpan: 6 dan 2 dan 1 membuat 9.",
          "why": "Puluhan yang disimpan adalah puluhan, jadi ia milik puluhan lainnya. Mengabaikannya adalah kesalahan yang paling umum. Ini menghilangkan sepuluh dari jawaban."
        },
        {
          "move": "Baca total sebagai 95, dan periksa terhadap estimasi kasar.",
          "why": "Tujuh puluh ditambah tiga puluh adalah sekitar seratus, jadi sembilan puluh lima adalah ukuran yang tepat. Estimasi tidak bisa membuktikan jawaban. Itu bisa menolak jawaban yang sangat salah."
        }
      ],
      "answer": "95"
    },
    {
      "id": "w2",
      "prompt": "Hitung 198 ditambah 203 tanpa metode kolom tertulis.",
      "steps": [
        {
          "move": "Perhatikan bahwa kedua angka dekat dengan angka bulat.",
          "why": "Angka dua di bawah dua ratus mudah disesuaikan di kepala. Pekerjaan kolom akan lebih lambat. Memilih metode adalah bagian dari mengerjakan penjumlahan."
        },
        {
          "move": "Tulis 198 sebagai 200 minus 2, dan 203 sebagai 200 ditambah 3.",
          "why": "Kedua bentuk menggambarkan jumlah yang sama. Cara ini menyatukan bagian bulatnya. Hanya penyesuaian kecil yang tersisa."
        },
        {
          "move": "Tambahkan 200 dan 200 untuk mendapatkan 400, lalu ambil 2 dan tambahkan 3, memberikan 401.",
          "why": "Penyesuaian adalah kebalikan, jadi mereka sebagian membatalkan. Lakukan setelah bagian bulat. Aritmatika tetap cukup kecil untuk dipercaya."
        }
      ],
      "answer": "401"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tambahkan setiap kolom dan tulis seluruh total dua digit di kolom itu. Jadi 47 ditambah 25 menjadi 612.",
      "whyItFails": "Menulis 12 di kolom satuan menempatkan puluhan di mana satuan dihitung. Jawaban kemudian mengklaim dua belas satuan dan tidak ada puluhan. Total 612 adalah jumlah yang berbeda, bukan sekadar tidak rapi. Setiap kolom menampung satu digit. Sisanya harus ditukar.",
      "correction": "Ketika suatu kolom mencapai sepuluh atau lebih, simpan satu digit di sana. Tukar setiap puluhan untuk satu di kolom berikutnya ke kiri. Dua belas satuan menjadi dua satuan dan satu puluhan. Puluhan ditambahkan dengan puluhan.",
      "contrast": {
        "wrong": "47 + 25 = 612, dengan 12 ditulis di kolom satuan",
        "right": "47 + 25 = 72, dengan 12 satuan ditukar menjadi satu puluhan dan dua satuan"
      }
    },
    {
      "id": "m2",
      "belief": "Puluhan yang disimpan terpisah dari puluhan lainnya. Ia bisa ditulis di samping jawaban alih-alih ditambahkan.",
      "whyItFails": "Simpanan adalah puluhan yang telah bergabung dengan kolom puluhan. Jadi itu adalah bagian dari total kolom tersebut. Mencatatnya secara terpisah akan menghilangkannya dari jumlah. 68 ditambah 27 akan terbaca sebagai 85 alih-alih 95. Puluhan yang hilang adalah tepat kelompok yang ditukar.",
      "correction": "Tambahkan puluhan yang disimpan dalam langkah yang sama dengan puluhan lainnya. Angka kecil di atas kolom adalah pengingat. Itu bukan tempat untuk meninggalkan puluhan.",
      "contrast": {
        "wrong": "68 + 27 = 85, dengan satu yang disimpan dicatat tetapi tidak ditambahkan",
        "right": "68 + 27 = 95, dengan 6 dan 2 dan 1 yang disimpan membuat 9 puluhan"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Hitung 36 ditambah 48.",
      "hint": "Mulai dengan kolom satuan, lalu putuskan apakah perlu pertukaran.",
      "answer": "84, karena 6 dan 8 membuat 14, memberikan 4 satuan dan satu puluhan yang disimpan",
      "feedback": {
        "correct": "Pertukaran dilakukan sebelum puluhan ditambahkan. Itu adalah urutan yang berhasil.",
        "incorrect": "Periksa satuannya: 6 ditambah 8 adalah 14. Jadi 4 tetap dan satu puluhan disimpan ke kolom puluhan."
      }
    },
    {
      "id": "p2",
      "prompt": "Estimasi 397 ditambah 205. Katakan apakah 6.020 masuk akal.",
      "hint": "Bulatkan kedua angka ke ratusan terdekat sebelum memutuskan.",
      "answer": "Sekitar 600, jadi 6.020 sepuluh kali terlalu besar",
      "feedback": {
        "correct": "Estimasi cukup untuk menolak jawaban dengan ukuran yang salah.",
        "incorrect": "Empat ratus ditambah dua ratus adalah enam ratus. Bukan enam ribu."
      }
    },
    {
      "id": "p3",
      "prompt": "Hitung 199 ditambah 201 dengan menyesuaikan angka bulat.",
      "hint": "Satu angka satu di bawah dua ratus dan yang lain satu di atas.",
      "answer": "400, karena kedua penyesuaian saling membatalkan",
      "feedback": {
        "correct": "Penyesuaian saling membatalkan, jadi total bulat tetap tepat.",
        "incorrect": "Coba 200 ditambah 200, lalu ambil satu dan tambahkan satu. Totalnya tidak berubah."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Hitung 76 ditambah 48.",
      "modelAnswer": "124",
      "marking": [
        "Menambahkan satuan (6 + 8 = 14) dan menukar sepuluh di antaranya untuk satu puluhan.",
        "Menambahkan puluhan yang disimpan dengan puluhan lainnya, memberikan dua belas puluhan dan kemudian seratus dua puluh empat."
      ],
      "check": {
        "accepted": [
          "124"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang pembelajar menghitung 47 ditambah 25 dan menulis 612 sebagai jawabannya. Jelaskan apa yang mereka lakukan dan jawaban yang benar. Katakan mengapa penyimpanan ada.",
      "modelAnswer": "Mereka menambahkan setiap kolom dan menulis seluruh total di kolom, jadi dua belas satuan ditulis sebagai 12 di kolom yang hanya bisa menampung satu digit. Dua belas satuan adalah satu puluhan dan dua satuan, jadi dua tetap di kolom satuan dan puluhan ditukar ke kolom puluhan, di mana ia ditambahkan ke 4 dan 2 untuk memberikan 7 puluhan. Jawabannya adalah 72, dan penyimpanan adalah catatan dari pertukaran tersebut.",
      "marking": [
        "Mengidentifikasi bahwa total kolom satuan ditulis sebagai dua digit dalam satu kolom.",
        "Menjelaskan pertukaran sepuluh satuan untuk satu puluhan, alih-alih menjelaskan aturan untuk dihafal.",
        "Memberikan 72 dan menunjukkan puluhan yang disimpan ditambahkan ke kolom puluhan."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Hitung 198 ditambah 205 dengan menyesuaikan angka bulat. Tunjukkan penyesuaiannya dan katakan mengapa totalnya tidak berubah.",
      "modelAnswer": "200 ditambah 205 adalah 405. Tapi 198 adalah 2 kurang dari 200, jadi total sebenarnya adalah 2 kurang: 403. Penyesuaian sah karena memindahkan 2 dari satu angka ke angka lain, atau mengurangkan 2 ekstra setelah pembulatan, tidak mengubah jumlah gabungan.",
      "marking": [
        "Menggunakan angka bulat seperti 200 alih-alih jumlah kolom.",
        "Memperhitungkan penyesuaian ke arah yang benar: 405 dikurangi 2, bukan 405 ditambah 2.",
        "Memberikan 403 dan menjelaskan mengapa totalnya tidak berubah."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Seorang pembelajar mengatakan 397 ditambah 205 adalah 5.092. Gunakan estimasi untuk menunjukkan mengapa 5.092 tidak mungkin. Kemudian berikan total yang benar.",
      "modelAnswer": "397 sekitar 400 dan 205 sekitar 200, jadi totalnya sekitar 600. 5.092 lebih dari delapan kali estimasi tersebut dan tidak mungkin berasal dari penjumlahan dua angka dengan ukuran ini. Total yang benar adalah 602.",
      "marking": [
        "Mengestimasi kedua angka ke ratusan terdekat.",
        "Membandingkan estimasi sekitar 600 dengan 5.092 dan menolak jawaban sebagai ukuran yang salah.",
        "Memberikan 602, konsisten dengan estimasi."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Tiga koleksi klub menampung 198, 205, dan 197 lencana. Hitung totalnya tanpa menulis jumlah kolom. Jelaskan penyesuaian yang Anda buat.",
      "whyItTransfers": "Angka dipilih sehingga tiga jumlah berada di kedua sisi angka bulat, dan pembelajar harus memutuskan metode sebelum menghitung. Mengenali kapan tidak menggunakan metode tertulis adalah keterampilan yang diuji.",
      "answer": "600 lencana. Bulatkan kedua jumlah akhir ke 200: 200 + 205 + 200 = 605. Tapi 198 adalah 2 di bawah 200 dan 197 adalah 3 di bawah 200, jadi totalnya 2 + 3 = 5 terlalu tinggi. Kurangi 5: 605 - 5 = 600.",
      "marking": [
        "Menggunakan angka bulat dan menyesuaikan, alih-alih menambahkan digit demi digit.",
        "Memperhitungkan setiap penyesuaian yang dibuat, ke arah yang benar.",
        "Memberikan 600 dengan penalaran yang terlihat jelas untuk diperiksa."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Hitung 58 ditambah 36.",
      "answer": "94, karena 8 dan 6 membuat 14 dan puluhan yang disimpan membuat 9 puluhan.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Berapakah 199 ditambah 205?",
      "answer": "404, karena 200 ditambah 205 adalah 405 dan mengambil satu menyisakan 404.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hitung 276 ditambah 158, dan katakan kolom mana yang memerlukan pertukaran.",
      "answer": "434. Satuan membuat empat belas, jadi sepuluh satuan menjadi satu puluhan; puluhan kemudian membuat tiga belas, jadi sepuluh puluhan menjadi satu ratusan. Kolom ratusan menampung ratusan yang baru.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Dapatkah Anda menjelaskan mengapa digit harus disejajarkan berdasarkan nilai tempat sebelum ditambahkan?",
    "Dapatkah Anda menyimpan puluhan sebagai pertukaran dan menunjukkan ke mana ia pergi?",
    "Dapatkah Anda menggunakan urutan yang mudah atau penyesuaian angka bulat untuk menambahkan secara mental?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Jumlah tertulis diumumkan kolom demi kolom, dengan angka yang disimpan disebut sebagai bagian dari kolom puluhan alih-alih sebagai angka terpisah."
    },
    {
      "need": "dyslexia",
      "alternative": "Kolom digaris dan diberi label (ratusan, puluhan, satuan), dan angka yang disimpan ditempatkan dalam kotak bertanda di atas kolomnya alih-alih mengambang."
    },
    {
      "need": "motor",
      "alternative": "Pertukaran dapat dicatat dengan memilih tombol simpan alih-alih menulis angka kecil di atas kolom."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, praktik, dan penilaian dalam pelajaran ini asli untuk OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip terhadap konten mata pelajaran matematika GCSE yang diterbitkan untuk bilangan.",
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

export const INDONESIAN_TITLE = "Penjumlahan";
