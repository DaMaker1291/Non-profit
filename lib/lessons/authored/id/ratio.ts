import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "ratio",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, perbandingan, proporsi, dan tingkat perubahan: notasi perbandingan, menyederhanakan dan mencari perbandingan yang senilai, membagi suatu jumlah dalam perbandingan tertentu, dan perbandingan dalam konteks",
    "level": "Tahap kunci 3 hingga GCSE Foundation",
    "note": "Cakupan dirujuk terhadap konten subjek yang diterbitkan. Pelajaran ini membedakan bagian-bagian dengan bagian terhadap keseluruhan, dan memperlakukan perbandingan sebagai perbandingan alih-alih pecahan. Tidak ada spesifikasi atau teks buku teks yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Menafsirkan perbandingan sebagai perbandingan antarbagian, dan menyatakan jumlah keseluruhan saat bagian-bagian tersebut digabungkan.",
      "evidence": "Untuk perbandingan 3 : 2, pembelajar mengidentifikasi tiga bagian dari satu jenis dan dua bagian dari jenis lainnya, menyatakan bahwa ada lima bagian secara keseluruhan, dan menulis kedua bagian tersebut sebagai 3/5 dan 2/5 dari keseluruhan alih-alih sebagai 3/2 dan 2/3."
    },
    {
      "statement": "Menyederhanakan perbandingan dan membentuk perbandingan senilai dengan mengalikan atau membagi setiap bagian dengan bilangan bukan nol yang sama.",
      "evidence": "Pembelajar menyederhanakan 18 : 24 menjadi 3 : 4 dengan membagi kedua bagian dengan 6, dan menjelaskan mengapa menambahkan 1 pada kedua bagian dari 3 : 2 menghasilkan 4 : 3, yang tidak senilai."
    },
    {
      "statement": "Membagi suatu kuantitas dalam perbandingan tertentu, termasuk perbandingan yang bagian-bagiannya memiliki satuan berbeda, dan memeriksa bahwa bagian-bagian tersebut menyusun kembali keseluruhan.",
      "evidence": "Pembelajar membagikan £84 dalam perbandingan 5 : 2 menjadi £60 dan £24, dan mengonversi 1,5 m : 50 cm menjadi 150 : 50 sebelum menyederhanakannya menjadi 3 : 1."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions",
      "division",
      "multiplication"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Sebuah kelas memiliki 12 anak perempuan dan 18 anak laki-laki. Pecahan berapa dari kelas tersebut yang merupakan anak perempuan?",
        "answer": "12/30, yang disederhanakan menjadi 2/5. Penyebutnya adalah seluruh kelas, 12 + 18 = 30, bukan jumlah anak laki-laki.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d2",
        "question": "Sederhanakan 15/20 dan sebutkan bilangan yang Anda gunakan untuk membagi kedua bagian tersebut.",
        "answer": "3/4, setelah membagi pembilang dan penyebut dengan 5. Nilainya tetap tidak berubah karena kedua bagian dibagi dengan bilangan yang sama.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d3",
        "question": "Berapakah 84 dibagi 7?",
        "answer": "12. Pembagian dalam perbandingan membagi kuantitas dengan total jumlah bagian, sehingga pembagian ini diasumsikan. Jika belum lancar, gunakan pelajaran pembagian untuk membangun kembali metode nilai tempat sebelum melanjutkan.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d4",
        "question": "Berapakah 5 dikali 12?",
        "answer": "60. Setiap bagian adalah nilai satu bagian dikalikan dengan jumlah bagiannya. Jika belum lancar, pisahkan 12 menjadi 10 dan 2, lalu kalikan setiap bagian dengan 5.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah botol sari buah menyatakan satu bagian jus untuk empat bagian air. Jika Anda mengartikannya sebagai satu perempat jus, apakah minuman tersebut akan menjadi lebih kuat atau lebih lemah dari yang dimaksudkan?",
    "why": "Perbandingan membandingkan suatu bagian dengan bagian lainnya, sedangkan pecahan membandingkan suatu bagian dengan keseluruhan. Menjumlahkan bagian-bagian terlebih dahulu menunjukkan keseluruhannya, dan model yang sama menyederhanakan, membagikan, serta mengonversi satuan."
  },
  "explanation": [
    {
      "heading": "Rasio membandingkan bagian dengan bagian",
      "paragraphs": [
        "Sebuah rasio menempatkan dua jumlah secara berdampingan, seperti 3 : 2. Ini memberi tahu Anda bahwa ada tiga bagian dari satu jenis, dan ada dua bagian dari jenis lainnya. Tanda titik dua hanya menunjukkan bahwa jumlah-jumlah tersebut sedang dibandingkan. Tanda itu tidak berarti pembagian, dan juga bukan pecahan. Rasio menghitung berapa banyak bagian dari masing-masing jenis yang ada, namun tidak pernah menyatakan seberapa besar satu bagian tersebut. Jadi, 3 : 2, 6 : 4, dan 30 : 20 semuanya menyatakan campuran yang sama. Setiap versi memiliki pola tiga banding dua yang serupa. Sekbotol sari buah mungkin menyatakan satu bagian jus berbanding empat bagian air. Itu adalah rasio, bukan seperempat bagian jus. Jus tersebut berbagi minuman dengan empat bagian air.",
        "Begitu Anda ingin mengetahui bagian dari keseluruhan, jumlahkan terlebih dahulu bagian-bagian tersebut. Campuran 3 : 2 memiliki lima bagian secara keseluruhan. Jumlah pertama adalah 3/5 dari campuran tersebut, sedangkan jumlah kedua adalah 2/5-nya. Menulis 3/2 berarti membandingkan satu bagian dengan bagian lainnya, dan itu bukan bagian dari keseluruhan. Sebaliknya, letakkan setiap bagian di atas jumlah total keseluruhan bagian. Kedua pecahan tersebut harus berjumlah satu, karena bersama-sama keduanya membentuk keseluruhan. Periksa: 3/5 + 2/5 = 5/5 = 1. Jumlahkan bagian-bagian dari setiap rasio sebelum Anda menuliskan pecahan. Langkah inilah yang menjadi awal dari sebagian besar kesalahan rasio. Pelajar sering kali meletakkan satu bagian di atas bagian yang lain. Menggunakan keseluruhan yang salah akan mengubah setiap bagian selanjutnya."
      ],
      "taught": {
        "paragraphs": [
          "Rasio menempatkan dua jumlah secara berdampingan, seperti 3 : 2. Artinya ada tiga bagian dari satu jenis dan dua bagian dari jenis lainnya. Tanda titik dua membandingkan jumlah-jumlah tersebut; tanda ini tidak berarti pembagian atau pecahan. Jadi, 3 : 2, 6 : 4, dan 30 : 20 semuanya menyatakan campuran yang sama.",
          "Untuk menuliskan bagian dari keseluruhan, jumlahkan bagian-bagian tersebut terlebih dahulu. Campuran 3 : 2 memiliki total lima bagian, sehingga jumlah pertama adalah 3/5 dari keseluruhan dan jumlah kedua adalah 2/5. Penulisan 3/2 membandingkan satu bagian dengan bagian lainnya, bukan dengan keseluruhannya. Kedua bagian tersebut jika dijumlahkan harus menghasilkan 1."
        ],
        "keyTerms": [
          "rasio",
          "bagian",
          "keseluruhan"
        ],
        "question": "Suatu minuman dicampur dengan rasio 1 : 4 (jus : air). Pecahan berapa dari minuman tersebut yang berupa jus?",
        "choices": [
          {
            "text": "1/5",
            "correct": true,
            "why": "Rasio tersebut memiliki total 1 + 4 = 5 bagian, sehingga jus merupakan 1 dari 5 bagian tersebut: 1/5."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Ini hanya membandingkan jus dengan air. Seluruh minuman mencakup kedua bagian, sehingga bagian jus adalah 1/5."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Ini adalah bagian air. Jus adalah 1 bagian dari 5, jadi 1/5."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Kedua jumlah berada dalam rasio 1 : 4, tidak sama. Jus adalah 1/5 dari minuman."
          }
        ],
        "why": "Jumlahkan bagian-bagiannya: 1 + 4 = 5. Jus adalah satu bagian dari lima, sehingga pecahan bagiannya adalah 1/5.",
        "rule": "Rasio membandingkan bagian dengan bagian, jadi jumlahkan bagian-bagian tersebut untuk menentukan keseluruhannya sebelum menuliskan suatu bagian sebagai pecahan.",
        "formula": {
          "notation": "1 : 4 jus : air\nbagian = 1 + 4 = 5\nbagian jus = 1/5\nbagian air = 4/5\ncek: 1/5 + 4/5 = 1",
          "meaning": "Rasio menghitung bagian, sehingga keseluruhannya adalah jumlah dari bagian-bagian tersebut. Setiap bagian dinyatakan sebagai jumlah bagiannya dibagi dengan total jumlah bagian.",
          "example": "Campuran 3 : 2 memiliki lima bagian, sehingga bagian-bagiannya adalah 3/5 dan 2/5, bukan 3/2 dan 2/3. Pecahan-pecahan tersebut jika dijumlahkan bernilai 1."
        },
        "quickGo": {
          "prompt": "Campuran cat menggunakan warna merah dan putih dengan rasio 3 : 5. Pecahan berapa dari campuran tersebut yang berwarna merah?",
          "choices": [
            {
              "text": "3/8",
              "correct": true,
              "why": "Campuran tersebut memiliki 3 + 5 = 8 bagian, dan 3 di antaranya berwarna merah, sehingga bagian merah adalah 3/8."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Ini hanya membandingkan merah dengan putih. Seluruh campuran memiliki 8 bagian, sehingga bagian merah adalah 3/8."
            },
            {
              "text": "5/8",
              "correct": false,
              "why": "Ini adalah bagian putih. Merah adalah 3 dari 8 bagian, jadi 3/8."
            },
            {
              "text": "5/3",
              "correct": false,
              "why": "Ini membandingkan putih dengan merah dan bernilai lebih dari satu keseluruhan. Merah adalah 3/8 dari campuran."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Rasio yang senilai dibuat dengan menskalakan setiap bagian",
      "paragraphs": [
        "Kalikan setiap bagian dengan angka yang sama dan perbandingannya tetap sama. Mulai dari 3 : 2, mengalikan kedua bagian dengan empat menghasilkan 12 : 8. Adonannya lebih banyak, tetapi campurannya identik. Untuk menyederhanakan rasio, bagilah setiap bagian dengan faktor persekutuan. Ambil 18 : 24. Kedua bagian dapat dibagi 6, sehingga bentuk paling sederhananya adalah 3 : 4. Demikian pula, 6 : 9 disederhanakan menjadi 2 : 3 setelah dibagi 3. Rasio dalam bentuk paling sederhana tidak memiliki bilangan bulat lain yang dapat membagi setiap bagian. Aturan ini mengasumsikan setiap bagian disekalakan dengan faktor yang sama. Menskalakan kedua bagian tidak mengubah perbandingan tersebut.",
        "Menambahkan jumlah yang sama ke setiap bagian bukanlah penskalaan. Dari 3 : 2, menambahkan satu ke kedua bagian menghasilkan 4 : 3. Itu adalah campuran yang berbeda. Tiga bagian berbanding dua tidak sama dengan empat berbanding tiga. Resep yang digandakan dengan menambahkan satu cangkir ke setiap bahan akan terasa salah. Hanya mengalikan atau membagi setiap bagian dengan satu angka yang sama yang dapat mempertahankan perbandingan. Mengurangkan jumlah yang sama juga tidak boleh dilakukan, dengan alasan yang sama. Ambil 6 : 4. Kurangi 2 dari setiap bagian. Itu menghasilkan 4 : 2, yaitu 2 : 1. Bagiannya telah berubah, sehingga rasionya pun berubah."
      ],
      "taught": {
        "paragraphs": [
          "Mengalikan setiap bagian suatu perbandingan dengan angka yang sama akan mempertahankan perbandingannya. Mulai dari 3 : 2, jika kedua bagian dikalikan 4, hasilnya 12 : 8: jumlahnya lebih besar, tetapi campurannya tetap sama. Untuk menyederhanakan perbandingan, bagilah setiap bagian dengan faktor persekutuan, misalnya 18 : 24 dibagi 6 menjadi 3 : 4. Perbandingan dalam bentuk paling sederhana tidak memiliki bilangan bulat di atas 1 yang dapat membagi setiap bagian.",
          "Menambahkan atau mengurangi jumlah yang sama pada setiap bagian tidak akan mempertahankan perbandingan. Dari 3 : 2, menambahkan 1 pada kedua bagian menghasilkan 4 : 3, campuran yang berbeda; dari 6 : 4, mengurangi 2 pada setiap bagian menghasilkan 4 : 2 = 2 : 1, juga berbeda. Hanya mengalikan atau membagi setiap bagian dengan bilangan bukan nol yang sama yang menghasilkan perbandingan ekuivalen."
        ],
        "keyTerms": [
          "perbandingan ekuivalen",
          "menyederhanakan",
          "bentuk paling sederhana"
        ],
        "question": "Perbandingan manakah yang ekuivalen dengan 3 : 2?",
        "choices": [
          {
            "text": "12 : 8",
            "correct": true,
            "why": "Mengalikan 3 dan 2 dengan 4 menghasilkan 12 : 8, yang merupakan perbandingan 3 banding 2 yang sama."
          },
          {
            "text": "4 : 3",
            "correct": false,
            "why": "Ini menambahkan 1 pada setiap bagian. Menambahkan mengubah perbandingan; 3 : 2 yang dikalikan 4 adalah 12 : 8."
          },
          {
            "text": "9 : 4",
            "correct": false,
            "why": "Ini mengkuadratkan setiap bagian. Mengkuadratkan bukan mengalikan dengan faktor yang sama: 3 : 2 menjadi 9 : 6 jika dikalikan 3."
          },
          {
            "text": "6 : 5",
            "correct": false,
            "why": "Ini menambahkan 3 pada setiap bagian. Hanya mengalikan atau membagi setiap bagian yang membuat perbandingan tetap ekuivalen."
          }
        ],
        "why": "Mengalikan kedua bagian 3 : 2 dengan 4 menghasilkan 12 : 8, sehingga perbandingannya tetap sama.",
        "rule": "Mengalikan atau membagi setiap bagian perbandingan dengan bilangan bukan nol yang sama menghasilkan perbandingan ekuivalen, tetapi menambahkan atau mengurangi jumlah yang sama akan mengubahnya.",
        "formula": {
          "notation": "3 : 2 × 4 = 12 : 8\n18 : 24 ÷ 6 = 3 : 4\n3 : 2 tambah 1 pada setiap bagian = 4 : 3   (campuran berbeda)\n6 : 4 kurangi 2 = 4 : 2 = 2 : 1   (campuran berbeda)",
          "meaning": "Mengalikan setiap bagian dengan faktor yang sama mempertahankan perbandingan yang sama. Menambahkan atau mengurangi mengubah ukuran relatifnya, sehingga campurannya berubah.",
          "example": "18 : 24 disederhanakan menjadi 3 : 4 dengan membagi kedua bagian dengan 6. Bentuk paling sederhana tidak memiliki faktor bilangan bulat persekutuan lagi."
        },
        "quickGo": {
          "prompt": "Manakah bentuk paling sederhana dari 24 : 36?",
          "choices": [
            {
              "text": "2 : 3",
              "correct": true,
              "why": "Bagilah kedua bagian dengan faktor persekutuan terbesarnya, 12: 24 ÷ 12 = 2 dan 36 ÷ 12 = 3."
            },
            {
              "text": "4 : 6",
              "correct": false,
              "why": "Kedua bagian masih dapat dibagi 2, jadi ini belum dalam bentuk paling sederhana. Membagi dengan 12 menghasilkan 2 : 3."
            },
            {
              "text": "3 : 2",
              "correct": false,
              "why": "Ini membalik urutan perbandingan. 24 : 36 disederhanakan menjadi 2 : 3."
            },
            {
              "text": "12 : 18",
              "correct": false,
              "why": "Kedua bagian masih dapat dibagi 6, jadi ini belum dalam bentuk paling sederhana. Membagi dengan 12 menghasilkan 2 : 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Membagi suatu kuantitas berarti memberikan nilai pada setiap bagian",
      "paragraphs": [
        "Untuk membagi suatu jumlah, pertama-tama jumlahkan bagian-bagian rasio tersebut. Untuk rasio 3 : 5, totalnya adalah delapan bagian. Bagilah jumlah tersebut dengan delapan untuk menemukan nilai satu bagian. Kemudian kalikan dengan jumlah setiap bagian. Sekarang bagilah £80 dalam rasio 3 : 5. Satu bagian adalah £80 ÷ 8 = £10. Bagian pertama adalah 3 × £10 = £30. Bagian kedua adalah 5 × £10 = £50. Periksa: £30 + £50 = £80. Pemeriksaan ini penting karena dapat mendeteksi jika perhitungan bagian salah. Jika pembagian tersebut tidak kembali ke jumlah semula, periksa kembali total bagiannya.",
        "Model batang menunjukkan penalaran yang sama dengan kotak. Gambarlah delapan kotak yang sama besar, tiga untuk bagian pertama dan lima untuk bagian kedua. Tandai satu kotak dengan nilainya. Jika Anda membagi dengan tiga atau lima alih-alih delapan, akan ada kotak yang tersisa. Jumlah kotak selalu merupakan jumlah dari bagian-bagiannya. Ubahlah satuan sebelum Anda membagi atau membandingkan. Satu setengah meter adalah 150 sentimeter. Jadi, 1,5 m : 50 cm menjadi 150 : 50. Rasio tersebut disederhanakan menjadi 3 : 1. Membiarkan meter dibandingkan dengan sentimeter berarti membandingkan hal yang berbeda. Metode ini mengasumsikan setiap bagian memiliki nilai yang sama."
      ],
      "taught": {
        "paragraphs": [
          "Untuk membagi suatu jumlah dengan rasio, jumlahkan bagian-bagiannya untuk mendapatkan total bagian, bagi jumlah tersebut dengan totalnya untuk mendapatkan nilai satu bagian, lalu kalikan dengan jumlah setiap bagian. Untuk 3 : 5, totalnya adalah 8 bagian; membagi £80 menghasilkan £10 per bagian, maka menjadi £30 dan £50. Periksa kembali apakah pembagian tersebut jika dijumlahkan kembali menjadi £80.",
          "Model batang menunjukkan penalaran yang sama dengan kotak-kotak yang sama besar, kotak total digambar dan diarsir untuk setiap bagian. Konversikan satuan sebelum membandingkan atau membagi: 1,5 m : 50 cm menjadi 150 cm : 50 cm, memberikan 150 : 50 = 3 : 1. Membiarkan meter dibandingkan dengan sentimeter berarti membandingkan satuan yang berbeda. Metode ini mengasumsikan setiap bagian memiliki nilai satuan yang sama."
        ],
        "keyTerms": [
          "membagi",
          "model batang",
          "satuan"
        ],
        "question": "Bagilah £80 dengan rasio 3 : 5. Berapakah nilai bagiannya?",
        "choices": [
          {
            "text": "£30 dan £50",
            "correct": true,
            "why": "Terdapat 3 + 5 = 8 bagian, jadi satu bagian adalah £80 ÷ 8 = £10. Bagian-bagiannya adalah 3 × £10 = £30 dan 5 × £10 = £50."
          },
          {
            "text": "£50 dan £30",
            "correct": false,
            "why": "Ini menukar urutan bagiannya. 3 bagian ada di urutan pertama: £30, lalu 5 bagian: £50."
          },
          {
            "text": "£3 dan £5",
            "correct": false,
            "why": "Ini adalah jumlah bagian, bukan nilai uangnya. Satu bagian adalah £10, sehingga menjadi £30 dan £50."
          },
          {
            "text": "£15 dan £25",
            "correct": false,
            "why": "Ini menggunakan nilai bagian £5. Delapan bagian membagi £80, jadi satu bagian adalah £10."
          }
        ],
        "why": "Ada 8 bagian secara keseluruhan, jadi satu bagian adalah £80 ÷ 8 = £10, memberikan 3 bagian = £30 dan 5 bagian = £50.",
        "rule": "Untuk membagi suatu jumlah, jumlahkan bagian-bagiannya, bagi jumlah tersebut dengan total bagian, lalu kalikan dengan setiap bagian.",
        "formula": {
          "notation": "£80 dalam 3 : 5\nbagian = 3 + 5 = 8\nsatu bagian = £80 ÷ 8 = £10\nbagian = 3 × £10 = £30 dan 5 × £10 = £50\ncek: £30 + £50 = £80\n1,5 m : 50 cm = 150 : 50 = 3 : 1",
          "meaning": "Jumlah tersebut dibagi rata di antara total jumlah bagian. Setiap bagian dibentuk dari hitungan bagiannya.",
          "example": "Model batang dengan delapan kotak yang sama besar menunjukkan tiga kotak bernilai £30 dan lima kotak bernilai £50. Setiap kotak bernilai £10."
        },
        "quickGo": {
          "prompt": "Bagilah 45 dengan rasio 4 : 5.",
          "choices": [
            {
              "text": "20 dan 25",
              "correct": true,
              "why": "Terdapat 4 + 5 = 9 bagian, jadi satu bagian adalah 45 ÷ 9 = 5. Bagian-bagiannya adalah 4 × 5 = 20 dan 5 × 5 = 25."
            },
            {
              "text": "25 dan 20",
              "correct": false,
              "why": "Ini menukar urutan bagiannya. 4 bagian ada di urutan pertama: 20, lalu 5 bagian: 25."
            },
            {
              "text": "4 dan 5",
              "correct": false,
              "why": "Ini adalah jumlah bagian, bukan nilai bagiannya. Satu bagian bernilai 5, sehingga menjadi 20 dan 25."
            },
            {
              "text": "22 dan 23",
              "correct": false,
              "why": "Ini membagi 45 hampir sama rata dan mengabaikan rasio 4 : 5. Satu bagian adalah 5, sehingga menjadi 20 dan 25."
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
      "body": "Rasio 3 : 2 membandingkan tiga bagian dengan dua bagian, sehingga totalnya ada lima bagian yang sama. Rasio ini menunjukkan bahwa bagian-bagiannya adalah 3/5 dan 2/5 dari keseluruhan, bukan 3/2 atau 2/3.",
      "notation": "3 : 2   →   3 bagian dengan 2 bagian   →   3 + 2 = 5 bagian total   →   3/5 dan 2/5 dari keseluruhan",
      "caption": "Rasio 3 : 2 memiliki lima bagian secara keseluruhan. Bagian pertama adalah tiga dari lima bagian tersebut. Bagian kedua adalah dua bagian. Pecahan dari keseluruhan adalah 3/5 dan 2/5. Ini bukan 3/2 dan 2/3."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Batang tersebut dibagi menjadi lima kotak yang sama: tiga kotak diarsir untuk 3 dan dua kotak kosong untuk 2. Diagram tersebut menunjukkan rasio 3 : 2 sebagai tiga bagian dan dua bagian dari satu kesatuan.",
      "notation": "3 : 2   →   [ ][ ][ ] | [ ][ ]   →   lima bagian yang sama",
      "caption": "Batang tersebut memiliki lima kotak karena 3 + 2 = 5. Tiga kotak yang diarsir adalah tiga perlima dari batang tersebut. Dua kotak kosong adalah dua perlima. Hanya tiga kotak saja akan salah, karena bagian kedua memerlukan dua kotak.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "3 bagian",
              "units": 3,
              "shade": true
            },
            {
              "label": "2 bagian",
              "units": 2
            }
          ],
          "totalLabel": "5 bagian yang sama"
        },
        "caption": "Batang yang dibagi menjadi lima kotak yang sama: tiga diarsir dan dua kosong. Keseluruhannya adalah lima bagian. Bagian yang diarsir adalah 3/5. Bagian yang kosong adalah 2/5."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Perhitungan menunjukkan 1,5 m : 50 cm diubah ke satuan yang sama: 150 cm : 50 cm, kemudian 150 : 50, yang disederhanakan menjadi 3 : 1.",
      "notation": "1,5 m : 50 cm   →   150 cm : 50 cm   →   150 : 50   →   3 : 1",
      "caption": "Satu setengah meter adalah 150 sentimeter. Perbandingannya adalah 150 berbanding 50. Itu disederhanakan menjadi 3 : 1. Menulis 1,5 : 50 membandingkan meter dengan sentimeter. Ini memberikan rasio yang tidak bermakna."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Sederhanakan 18 : 24 dan tulis setiap bagian sebagai pecahan dari keseluruhan.",
      "steps": [
        {
          "move": "Cari bilangan yang dapat membagi kedua bagian. Enam membagi 18 dan 24, jadi bagi keduanya dengan 6.",
          "why": "Membagi setiap bagian dengan bilangan yang sama membuat perbandingannya tetap sama. Bagian-bagian tersebut dikelompokkan ke dalam grup yang lebih besar. Campurannya tidak berubah."
        },
        {
          "move": "Rasio yang disederhanakan adalah 3 : 4. Jumlahkan bagian-bagian tersebut untuk menemukan keseluruhannya: 3 + 4 = 7.",
          "why": "Keseluruhan adalah jumlah dari bagian-bagiannya. Rasio yang disederhanakan memiliki tujuh bagian yang sama secara total. Menggabungkan kedua bagian menjadikannya satu kesatuan."
        },
        {
          "move": "Bagian pertama adalah 3 dari 7 bagian. Bagian kedua adalah 4 dari 7. Pecahannya adalah 3/7 dan 4/7. Periksa bahwa 3/7 + 4/7 = 1.",
          "why": "Pecahan dari keseluruhan menggunakan total sebagai penyebutnya. Kedua bagian harus berjumlah satu. Bersama-sama mereka adalah keseluruhannya. Jadi 3 : 4 berarti 3/7 dan 4/7, bukan 3/4 dan 4/3."
        }
      ],
      "answer": "3 : 4; bagian-bagiannya adalah 3/7 dan 4/7 dari keseluruhan"
    },
    {
      "id": "w2",
      "prompt": "Bagikan £84 dalam rasio 5 : 2.",
      "steps": [
        {
          "move": "Jumlahkan bagian-bagiannya: 5 + 2 = 7 bagian yang sama secara keseluruhan.",
          "why": "Rasio menyatakan berapa banyak bagian yang didapat setiap bagian. Itu tidak menyatakan berapa nilai satu bagian. Menjumlahkan bagian-bagian memberikan jumlah kotak yang sama."
        },
        {
          "move": "Bagi £84 dengan 7 untuk menemukan nilai satu bagian. 84 ÷ 7 = £12.",
          "why": "Tujuh bagian yang sama membentuk £84. Jadi satu bagian adalah £84 dibagi tujuh. Setiap bagian dibangun dari nilai unit ini."
        },
        {
          "move": "Kalikan setiap bagian rasio dengan £12. 5 × 12 = £60 dan 2 × 12 = £24. Periksa £60 + £24 = £84.",
          "why": "Bagian pertama mendapatkan lima dari tujuh bagian. Bagian kedua mendapatkan dua. Jadi bagian-bagian tersebut adalah lima dan dua kali nilai unit. Pemeriksaan menunjukkan bagian-bagian tersebut menyusun kembali £84 tanpa ada yang hilang."
        }
      ],
      "answer": "£60 dan £24"
    },
    {
      "id": "w3",
      "prompt": "Tulis rasio 1,5 m : 50 cm dalam bentuk yang paling sederhana.",
      "steps": [
        {
          "move": "Ubah kedua besaran ke satuan yang sama. 1,5 m adalah 150 cm, jadi rasionya menjadi 150 cm : 50 cm.",
          "why": "Rasio membandingkan besaran dari jenis yang sama. Meter dan sentimeter adalah satuan dengan ukuran berbeda. Mengonversi terlebih dahulu menempatkan kedua bilangan dalam satu satuan. Itulah yang dibutuhkan oleh perbandingan."
        },
        {
          "move": "Hapus satuan yang sama. Bagi kedua bagian dengan 50. 150 ÷ 50 = 3 dan 50 ÷ 50 = 1.",
          "why": "Kedua besaran sekarang dalam sentimeter. Satuan yang sama dapat dihilangkan dari rasio. Membagi kedua bilangan dengan faktor yang sama menyederhanakan perbandingan."
        },
        {
          "move": "Bentuk paling sederhana adalah 3 : 1. Panjang pertama adalah tiga kali panjang kedua.",
          "why": "Rasio yang disederhanakan menyatakan 150 cm adalah tiga kali 50 cm. 3 dan 1 adalah perbandingannya. Itu bukan ukuran aslinya. Periksa: 3 × 50 = 150."
        }
      ],
      "answer": "3 : 1"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Rasio 3 : 2 berarti bagian pertama adalah 3/2 dari keseluruhan.",
      "whyItFails": "Pecahan 3/2 membandingkan bagian pertama dengan bagian kedua. Ini tidak membandingkan bagian dengan keseluruhan. Keseluruhan menampung kedua bagian, jadi ada 3 + 2 = 5 bagian. Bagian pertama adalah 3/5. Bagian kedua adalah 2/5. Bagian sebesar 3/2 akan lebih dari satu keseluruhan. Bahan kedua tidak akan memiliki ruang.",
      "correction": "Jumlahkan bagian-bagiannya terlebih dahulu untuk menemukan keseluruhan. Kemudian letakkan setiap bagian di atas total tersebut. Untuk 3 : 2, bagian-bagiannya adalah 3/5 dan 2/5. Kedua pecahan itu jika dijumlahkan hasilnya 1.",
      "contrast": {
        "wrong": "3 : 2 berarti 3/2 dari campuran adalah bahan pertama",
        "right": "3 : 2 membagi campuran menjadi lima bagian. Bagian pertama adalah 3/5 dan bagian kedua adalah 2/5"
      }
    },
    {
      "id": "m2",
      "belief": "Menambahkan jumlah yang sama ke kedua bagian menjaga rasio tetap ekuivalen.",
      "whyItFails": "Penambahan mengubah ukuran bagian-bagian tersebut. Itu tidak mengubah skalanya bersama-sama. Dari 3 : 2, menambahkan satu memberikan 4 : 3. Empat berbanding tiga adalah perbandingan yang berbeda dari tiga berbanding dua. Bagian pertama tumbuh dari tiga perlima menjadi empat per tujuh. Hanya mengalikan atau membagi setiap bagian yang menjaga perbandingannya.",
      "correction": "Ubah skala dengan perkalian atau pembagian, bukan dengan penambahan. Kalikan kedua bagian dengan faktor yang sama untuk kumpulan yang lebih besar. Bagi keduanya dengan faktor persekutuan untuk menyederhanakan. Menambahkan bilangan mengubah rasio.",
      "contrast": {
        "wrong": "Menambahkan 1 ke kedua bagian menjaga campuran tetap sama. 3 : 2 menjadi 4 : 3",
        "right": "Mengalikan kedua bagian dengan 2 memberikan 6 : 4, yang masih tiga berbanding dua"
      }
    },
    {
      "id": "m3",
      "belief": "Rasio dapat disederhanakan tanpa mengubah satuan yang berbeda terlebih dahulu.",
      "whyItFails": "Rasio hanya membandingkan besaran dalam satuan yang sama. Rasio 1,5 m : 50 cm bukan 1,5 : 50. Bilangan pertama menghitung meter. Bilangan kedua menghitung sentimeter. Membaginya membandingkan meter dengan sentimeter. Hasilnya menjadi seratus kali terlalu kecil.",
      "correction": "Ubah kedua besaran ke satuan yang sama sebelum Anda menyederhanakan. 1,5 m menjadi 150 cm. Jadi rasionya adalah 150 : 50, yang disederhanakan menjadi 3 : 1.",
      "contrast": {
        "wrong": "1,5 m : 50 cm disederhanakan menjadi 1,5 : 50",
        "right": "1,5 m : 50 cm adalah 150 cm : 50 cm. Itu disederhanakan menjadi 3 : 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sederhanakan rasio 24 : 36.",
      "hint": "Cari bilangan terbesar yang dapat membagi kedua bagian. Keduanya adalah kelipatan dua belas. Bagi setiap bagian dengan dua belas.",
      "answer": "2 : 3. Kedua bagian dibagi dengan 12. 24 ÷ 12 = 2 dan 36 ÷ 12 = 3",
      "feedback": {
        "correct": "Kedua bagian dibagi dengan faktor yang sama. Perbandingan tidak berubah. Rasio berada dalam bentuk paling sederhana.",
        "incorrect": "Faktor persekutuan terbesar adalah 12. 24 dibagi 12 adalah 2 dan 36 dibagi 12 adalah 3. Jadi bentuk paling sederhana adalah 2 : 3. Membagi hanya satu bagian akan mengubah perbandingan."
      }
    },
    {
      "id": "p2",
      "prompt": "Bagikan 45 dalam rasio 4 : 5.",
      "hint": "Jumlahkan bagian-bagiannya terlebih dahulu. Empat bagian ditambah lima bagian membentuk sembilan bagian yang sama. Satu bagian adalah 45 dibagi sembilan.",
      "answer": "20 dan 25. 4 + 5 = 9, jadi satu bagian adalah 45 ÷ 9 = 5. Kemudian 4 × 5 = 20 dan 5 × 5 = 25",
      "feedback": {
        "correct": "Bagian-bagian dijumlahkan untuk menemukan keseluruhan. Satu bagian dinilai. Kedua bagian diperiksa terhadap 45.",
        "incorrect": "Ada sembilan bagian yang sama, jadi satu bagian adalah 5. Bagian-bagiannya adalah empat bagian dan lima bagian: 20 dan 25. Membagi 45 dengan empat atau lima akan menggunakan bagian sebagai keseluruhan."
      }
    },
    {
      "id": "p3",
      "prompt": "Tepung dan gula dicampur dalam rasio 5 : 2. Resep menggunakan 300 g tepung. Berapa banyak gula yang dibutuhkan? Berapa massa totalnya?",
      "hint": "Lima bagian tepung adalah 300 g. Cari massa satu bagian terlebih dahulu. Kemudian gunakan dua bagian untuk gula.",
      "answer": "120 g gula, dan 420 g total. Satu bagian adalah 300 ÷ 5 = 60 g. Jadi gula adalah 2 × 60 = 120 g. Totalnya adalah 300 + 120 = 420 g.",
      "feedback": {
        "correct": "Anda menilai satu bagian dari tepung. Anda menggunakannya untuk gula dan totalnya. Rasio diterapkan dengan cara yang sama setiap saat.",
        "incorrect": "Lima bagian tepung adalah 300 g, jadi satu bagian adalah 60 g. Gula adalah dua bagian, 120 g. Totalnya adalah 300 + 120 = 420 g. Membagi 300 dengan 2 akan membalikkan rasio."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Sederhanakan rasio 45 : 60.",
      "modelAnswer": "3 : 4",
      "marking": [
        "Membagi kedua bagian dengan faktor persekutuan yang sama, yaitu 15.",
        "Memberikan rasio dalam bentuk paling sederhana sebagai 3 : 4."
      ],
      "check": {
        "accepted": [
          "3 : 4",
          "3:4",
          "3 to 4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang pelajar mengatakan bahwa 3 : 2 berarti bagian pertama adalah 3/2 dari keseluruhan. Jelaskan apa yang salah. Tulis kedua bagian tersebut sebagai pecahan dari keseluruhan.",
      "modelAnswer": "Rasio 3 : 2 membandingkan bagian pertama dengan bagian kedua, bukan dengan keseluruhan. Keseluruhan berisi kedua bagian, jadi ada 3 + 2 = 5 bagian yang sama. Oleh karena itu, bagian pertama adalah 3/5 dari keseluruhan dan bagian kedua adalah 2/5. Pecahan 3/2 membandingkan bagian pertama dengan bagian kedua, dan nilainya lebih besar dari satu keseluruhan karena bagian pertama lebih besar dari bagian kedua; ini tidak bisa menjadi bagian dari keseluruhan jika bagian kedua juga harus muat di dalamnya. Pengecekannya adalah 3/5 + 2/5 = 1, jadi kedua bagian tersebut membentuk campuran secara keseluruhan.",
      "marking": [
        "Mengidentifikasi bahwa rasio membandingkan bagian dengan bagian, sedangkan pecahan dari keseluruhan membandingkan bagian dengan total.",
        "Menjumlahkan bagian-bagian untuk mendapatkan keseluruhan sebanyak lima bagian.",
        "Memberikan 3/5 dan 2/5 serta memeriksa bahwa keduanya berjumlah satu."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Bagikan 72 dengan rasio 5 : 4.",
      "modelAnswer": "40 dan 32",
      "marking": [
        "Menjumlahkan bagian-bagian untuk mendapatkan sembilan bagian yang sama dan membagi 72 dengan 9.",
        "Mengalikan 5 dan 4 dengan nilai satu bagian, yaitu 8."
      ],
      "check": {
        "accepted": [
          "40 and 32",
          "40:32",
          "40,32",
          "40 and 32 pounds"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Sederhanakan rasio 1.5 m : 50 cm. Jelaskan mengapa satuan harus diubah sebelum rasio disederhanakan.",
      "modelAnswer": "1.5 m adalah 150 cm, jadi rasionya adalah 150 cm : 50 cm. Satuannya sekarang sama, jadi kedua bagian bisa dibagi dengan 50 untuk menghasilkan 3 : 1. Tanpa mengubahnya, 1.5 : 50 akan membandingkan meter dengan sentimeter, dan kedua angka tersebut menghitung satuan dengan ukuran yang berbeda; rasio tersebut tidak akan menggambarkan perbandingan yang sama.",
      "marking": [
        "Mengubah 1.5 m menjadi 150 cm.",
        "Menyederhanakan 150 : 50 menjadi 3 : 1.",
        "Menjelaskan bahwa rasio membandingkan jumlah satuan yang sama, jadi satuannya harus disamakan terlebih dahulu."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Campuran cat menggunakan warna biru dan putih dengan rasio 2 : 5. Seorang dekorator memiliki 1.2 liter cat biru dan 4 liter cat putih. Jika semua cat biru digunakan, berapa banyak cat putih yang dibutuhkan dan berapa sisanya? Jika semua cat putih digunakan, berapa banyak cat biru yang dibutuhkan? Warna mana yang membatasi campuran tersebut?",
      "modelAnswer": "Untuk setiap 2 liter cat biru, campuran membutuhkan 5 liter cat putih, jadi 1.2 liter cat biru membutuhkan 1.2 × 5/2 = 3 liter cat putih. Itu menyisakan 4 − 3 = 1 liter cat putih. Menggunakan semua 4 liter cat putih akan membutuhkan 4 × 2/5 = 1.6 liter cat biru, yaitu 0.4 liter lebih banyak daripada yang dimiliki dekorator. Oleh karena itu, warna biru adalah warna pembatas: stok putih lebih dari cukup untuk semua cat biru, tetapi cat biru tidak cukup untuk semua cat putih.",
      "marking": [
        "Menskalakan rasio dari 2 bagian biru menjadi 1.2 liter, bukan dengan menambahkan jumlah yang sama ke kedua sisi.",
        "Menemukan 3 liter putih dibutuhkan dan 1 liter tersisa.",
        "Menemukan 1.6 liter biru dibutuhkan untuk semua cat putih dan mengidentifikasi biru sebagai pembatas."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Campuran beton menggunakan semen dan pasir dengan rasio 1 : 4 berdasarkan massa. Seorang tukang bangunan memiliki 150 kg semen dan 750 kg pasir. Jika tukang tersebut menggunakan semua 150 kg semen, berapa banyak pasir yang dibutuhkan, berapa banyak pasir yang tersisa, dan apa yang akan dibutuhkan untuk menggunakan semua 750 kg pasir sebagai gantinya?",
      "whyItTransfers": "Pelajar harus memilih keseluruhan dari stok nyata daripada membagi total yang telah diberikan. Rasionya tidak berubah, tetapi pertanyaannya menanyakan bahan mana yang membatasi campuran, jadi aritmatika harus dikaitkan dengan sebuah keputusan. Itu adalah tugas yang berbeda dari membagi kuantitas yang dinyatakan, meskipun menggunakan bagian yang sama.",
      "answer": "Dengan 150 kg semen, rasio 1 : 4 membutuhkan 4 × 150 = 600 kg pasir, jadi 750 − 600 = 150 kg pasir tersisa. Untuk menggunakan semua 750 kg pasir dengan rasio yang sama, semen yang dibutuhkan adalah 750 ÷ 4 = 187.5 kg, yang mana 37.5 kg lebih banyak daripada yang dimiliki tukang tersebut. Oleh karena itu, semen adalah bahan pembatas; menggunakan semua pasir akan membutuhkan lebih banyak semen, bukan rasio yang berbeda.",
      "marking": [
        "Menggunakan rasio untuk menghitung 600 kg pasir untuk 150 kg semen.",
        "Melakukan pengurangan untuk menemukan 150 kg pasir tersisa.",
        "Membagi 750 dengan 4 untuk menemukan 187.5 kg semen dan menyatakan bahwa tukang tersebut kekurangan 37.5 kg.",
        "Menjelaskan bahwa rasionya tetap 1 : 4; hanya kuantitas yang tersedia yang menentukan bahan mana yang membatasi takaran."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Sederhanakan 16 : 24.",
      "answer": "2 : 3, karena kedua bagian bisa dibagi dengan 8. Perbandingannya tidak berubah; bagian-bagian tersebut hanya dikelompokkan menjadi satuan yang lebih besar.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Bagikan 35 dengan rasio 2 : 5.",
      "answer": "10 dan 25. Ada tujuh bagian, satu bagian adalah 5, dan bagian-bagiannya adalah 2 × 5 dan 5 × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Rasio adalah 4 : 5 dan keseluruhannya adalah 63. Berapakah kedua bagian tersebut?",
      "answer": "28 dan 35. Ada sembilan bagian, 63 ÷ 9 = 7, dan 4 × 7 = 28 sedangkan 5 × 7 = 35.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bisakah Anda menjelaskan rasio sebagai perbandingan bagian-bagian dan menemukan keseluruhannya?",
    "Bisakah Anda menulis setiap bagian sebagai pecahan dari keseluruhan?",
    "Bisakah Anda menyederhanakan rasio dan membuat rasio ekuivalen dengan penskalaan?",
    "Bisakah Anda membagikan jumlah dalam rasio tertentu dan memeriksa bagian-bagiannya?",
    "Bisakah Anda mengubah satuan sebelum menyederhanakan rasio seperti 1.5 m : 50 cm?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap rasio dibaca sebagai kata — tiga banding dua — dan model batang dijelaskan sebagai tiga kotak yang diarsir dari lima kotak yang sama, jadi tanda titik dua tidak pernah menjadi satu-satunya petunjuk."
    },
    {
      "need": "dyslexia",
      "alternative": "Bagian-bagian dicantumkan pada baris terpisah sebelum notasi rasio muncul, dan setiap contoh pembagian mengulangi tiga langkah yang sama: jumlahkan bagian-bagian, nilai satu bagian, kalikan setiap bagian."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban diketik sebagai angka atau frasa pendek; tidak ada aktivitas menyeret atau mewarnai yang diperlukan untuk mendemonstrasikan metode rasio."
    },
    {
      "need": "colour-vision",
      "alternative": "Label model batang setiap kelompok dengan jumlah bagian dan bagiannya, sehingga kedua kelompok tidak mengandalkan perbedaan warna."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, latihan, penilaian, dan transfer campuran beton adalah asli dari OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip terhadap konten mata pelajaran matematika GCSE yang dipublikasikan untuk rasio, proporsi, dan laju perubahan.",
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

export const INDONESIAN_TITLE = "Perbandingan";
