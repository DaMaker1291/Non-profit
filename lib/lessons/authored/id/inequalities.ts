import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "inequalities",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, aljabar: pertidaksamaan linear, himpunan penyelesaian pada garis bilangan, pertidaksamaan majemuk, dan penyelesaian bilangan bulat",
    "level": "Tahap Kunci 3 hingga GCSE",
    "note": "Cakupan mengacu pada konten mata pelajaran matematika GCSE yang telah diterbitkan. Semua penjelasan, contoh, latihan, asesmen, dan pemindahan dengan van pengiriman adalah karya asli. Tidak ada spesifikasi, buku teks, atau teks ujian yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Menyelesaikan pertidaksamaan linear dan menyatakan himpunan penyelesaiannya pada garis bilangan.",
      "evidence": "Peserta didik menyelesaikan 4x − 3 ≤ 17 menjadi x ≤ 5, menggambar lingkaran terisi penuh di 5 dengan panah ke kiri, dan memeriksa bahwa 5 memenuhi pertidaksamaan, sedangkan 6 tidak."
    },
    {
      "statement": "Menjelaskan alasan perkalian atau pembagian dengan bilangan negatif membalik pertidaksamaan, serta menerapkan aturan itu dengan benar.",
      "evidence": "Peserta didik menyelesaikan −3x + 2 > 11 menjadi x < −3, menyatakan bahwa membagi dengan −3 membalik urutan, dan menguji satu nilai di tiap sisi −3."
    },
    {
      "statement": "Menyelesaikan pertidaksamaan majemuk dan menuliskan penyelesaian bilangan bulatnya.",
      "evidence": "Peserta didik menyelesaikan −2 ≤ 2x + 4 < 10 menjadi −3 ≤ x < 3 dan menuliskan −3, −2, −1, 0, 1, dan 2, serta tidak menyertakan 3 karena batas atasnya ketat."
    },
    {
      "statement": "Mengubah kendala dalam kata-kata menjadi pertidaksamaan dan menafsirkan hasilnya dalam konteks.",
      "evidence": "Peserta didik memodelkan anggaran £20 dengan biaya masuk £5 dan tiket seharga £3 sebagai 3n + 5 ≤ 20, menyelesaikannya hingga n ≤ 5, dan menyatakan bahwa paling banyak lima tiket dapat dibeli."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Selesaikan 5x + 4 = 19, dengan menunjukkan setiap operasi invers.",
        "answer": "Kurangi 4 dari kedua ruas untuk memperoleh 5x = 15, lalu bagi kedua ruas dengan 5 untuk memperoleh x = 3. Operasi yang sama dikenakan pada kedua ruas agar persamaan tetap seimbang.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Pada garis bilangan, manakah yang lebih besar, −2 atau −5?",
        "answer": "−2 lebih besar karena terletak di sebelah kanan −5. Lebih besar berarti lebih ke kanan, jadi bilangan negatif yang lebih dekat ke nol lebih besar daripada bilangan yang lebih jauh dari nol.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Apa arti ≤, dan apa bedanya dengan <?",
        "answer": "≤ berarti kurang dari atau sama dengan, sehingga batasnya termasuk. < berarti kurang dari secara ketat, sehingga batasnya tidak termasuk. Perbedaan itu menentukan apakah lingkarannya diisi penuh atau dibiarkan kosong.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah lift dapat mengangkut paling banyak 400 kg. Setiap peti berbobot 25 kg dan petugas lift berbobot 80 kg. Jika petugas itu ikut naik, berapa peti utuh yang dapat diangkut lift?",
    "why": "Sebuah persamaan menanyakan satu nilai, sedangkan pertidaksamaan menanyakan rentang nilai yang memenuhi suatu batas. Menyelesaikannya mirip menyelesaikan persamaan, kecuali saat mengalikan atau membagi dengan bilangan negatif, yang membalik urutan dan mencerminkan posisinya pada garis bilangan."
  },
  "explanation": [
    {
      "heading": "Penyelesaiannya berupa rentang, bukan satu bilangan",
      "paragraphs": [
        "Pertidaksamaan membandingkan dua ekspresi, bukan menyatakan bahwa keduanya sama. x > 3 benar untuk setiap bilangan yang lebih dari 3. Jadi, penyelesaiannya adalah sekumpulan bilangan. Pada garis bilangan, gambar lingkaran kosong di 3. Lingkaran itu menunjukkan bahwa 3 tidak termasuk. Panah ke kanan menunjukkan nilai yang memenuhi. Untuk x ≥ 3, isi lingkarannya karena 3 termasuk. Batas dan arah adalah dua hal yang berbeda. Tunjukkan keduanya.",
        "Selesaikan pertidaksamaan dengan langkah yang sama seperti persamaan. Ambil 4x − 3 ≤ 17. Tambahkan 3 pada kedua ruas: 4x ≤ 20. Bagi dengan 4: x ≤ 5. Menambahkan atau mengurangi bilangan yang sama akan mengubah kedua ruas secara seimbang. Urutannya tidak berubah. Mengalikan atau membagi dengan bilangan positif akan mengalikan kedua ruas dengan faktor yang sama. Itu juga menjaga urutannya. Langkah-langkah ini aman karena alasan yang sama seperti pada persamaan.",
        "Periksa jawaban dengan menyubstitusikan nilai. Jangan hanya membaca ulang pekerjaanmu. Untuk x ≤ 5, coba 5 dan 6. Pada x = 5, ruas kiri adalah 17, dan 17 ≤ 17. Pada x = 6, ruas kirinya 21, dan itu tidak memenuhi. Satu nilai di dalam dan satu nilai di luar menguji batas serta arah panah. Jawaban yang hanya lolos uji batas mungkin mengarah ke arah yang salah."
      ],
      "taught": {
        "paragraphs": [
          "Sebuah pertidaksamaan membandingkan dua ekspresi alih-alih menyatakan keduanya sama. Pernyataan x > 3 benar untuk setiap angka di atas 3, sehingga himpunan penyelesaiannya adalah seluruh rentang. Pada garis bilangan, lingkaran terbuka di angka 3 menandai batas yang tidak disertakan, sedangkan panah ke kanan menunjukkan nilai mana saja yang memenuhi. Untuk x ≥ 3, lingkaran diisi penuh karena 3 disertakan.",
          "Selesaikan pertidaksamaan dengan langkah-langkah yang sama seperti persamaan: 4x − 3 ≤ 17 menjadi 4x ≤ 20 dan kemudian x ≤ 5. Menambah atau mengurangi jumlah yang sama menggeser kedua sisi secara setara, dan mengalikan atau membagi dengan bilangan positif menskalakan kedua sisi secara setara, sehingga arah pertidaksamaan tetap. Periksa dengan nilai tertentu daripada membaca ulang: x = 5 memberikan 17 ≤ 17, yang benar, sedangkan x = 6 memberikan 21, yang salah."
        ],
        "keyTerms": [
          "pertidaksamaan",
          "himpunan penyelesaian",
          "batas"
        ],
        "question": "Selesaikan 4x − 3 ≤ 17.",
        "choices": [
          {
            "text": "x ≤ 5",
            "correct": true,
            "why": "Tambahkan 3 untuk mendapatkan 4x ≤ 20, lalu bagi dengan 4 untuk mendapatkan x ≤ 5."
          },
          {
            "text": "x ≥ 5",
            "correct": false,
            "why": "Pertidaksamaan menunjuk ke arah sebaliknya. Membagi dengan 4 yang positif mempertahankan x ≤ 5; uji x = 0: −3 ≤ 17 adalah benar."
          },
          {
            "text": "x ≤ 20",
            "correct": false,
            "why": "Ini berhenti sebelum membagi dengan 4. Dari 4x ≤ 20, bagi kedua sisi dengan 4 untuk mendapatkan x ≤ 5."
          },
          {
            "text": "x ≥ 20",
            "correct": false,
            "why": "20 harus dibagi dengan 4 dan arahnya tetap. Penyelesaiannya adalah x ≤ 5."
          }
        ],
        "why": "Tambahkan 3 ke kedua sisi: 4x ≤ 20. Bagi dengan 4: x ≤ 5.",
        "rule": "Menambah atau mengurangi jumlah yang sama, atau mengalikan atau membagi dengan bilangan positif, menjaga arah pertidaksamaan, jadi selesaikan seperti persamaan.",
        "formula": {
          "notation": "4x − 3 ≤ 17\n+3: 4x ≤ 20\n÷4: x ≤ 5\nperiksa x = 5: 4(5) − 3 = 17 ✓\nperiksa x = 6: 4(6) − 3 = 21 ✗",
          "meaning": "Penyelesaiannya adalah setiap nilai di satu sisi batas. Lingkaran penuh di angka 5 dengan panah ke kiri menunjukkan x ≤ 5, sedangkan lingkaran terbuka menunjukkan batas tidak disertakan.",
          "example": "Pada x = 5 sisi kiri sama dengan 17, jadi batasnya memenuhi. Pada x = 6 hasilnya 21, yang lebih besar dari 17, jadi nilai di atas 5 tidak memenuhi."
        },
        "quickGo": {
          "prompt": "Selesaikan 7x + 2 < 30.",
          "choices": [
            {
              "text": "x < 4",
              "correct": true,
              "why": "Kurangi 2 untuk mendapatkan 7x < 28, lalu bagi dengan 7 untuk mendapatkan x < 4."
            },
            {
              "text": "x > 4",
              "correct": false,
              "why": "Membagi dengan 7 yang positif mempertahankan arahnya. Uji x = 0: 2 < 30 adalah benar, jadi panah menunjuk ke kiri: x < 4."
            },
            {
              "text": "x < 28",
              "correct": false,
              "why": "Ini berhenti sebelum membagi dengan 7. Dari 7x < 28, bagi kedua sisi dengan 7 untuk mendapatkan x < 4."
            },
            {
              "text": "x ≤ 4",
              "correct": false,
              "why": "Tandanya tegas (kurang dari), jadi 4 tidak disertakan. Penyelesaiannya adalah x < 4 dengan lingkaran terbuka di angka 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Mengalikan dengan bilangan negatif mencerminkan garis bilangan",
      "paragraphs": [
        "Urutan dua bilangan akan terbalik saat Anda mengalikan keduanya dengan bilangan negatif. Pada garis bilangan, 2 terletak di sebelah kanan 1. Namun, −2 terletak di sebelah kiri −1. Setiap titik mencerminkan melintasi nol, sehingga seluruh garis berputar. Itulah sebabnya −3x > 9 menjadi x < −3. Membagi dengan −3 membalikkan urutan. Mengalikan dengan −1 melakukan hal yang sama.",
        "Aturan ini mencakup perkalian dan pembagian dengan bilangan negatif. Aturan ini tidak mencakup penjumlahan atau pengurangan. Menambahkan −5 ke kedua sisi menggeser garis. Aturan ini tidak membalikkannya. Ambil −3x + 2 > 11. Kurangi 2 untuk mendapatkan −3x > 9. Bagi dengan −3 dan balikkan: x < −3. Langkah pertama mempertahankan urutan. Langkah kedua membalikkannya. Kedua langkah harus benar agar arah tanda pertidaksamaan benar.",
        "Kesalahan tanda mudah dibuat dan sulit terlihat. Jadi, uji nilai di kedua sisi. Coba x = −4, yang seharusnya berhasil untuk x < −3. Sisi kiri adalah 12 + 2 = 14, dan 14 > 11 adalah benar. Coba x = 0, yang seharusnya gagal. Sisi kiri adalah 2, dan 2 > 11 adalah salah. Jawaban yang salah x > −3 langsung gagal dalam pengujian di −4."
      ],
      "taught": {
        "paragraphs": [
          "Mengalikan atau membagi kedua sisi pertidaksamaan dengan bilangan negatif menyebabkan pencerminan: urutannya berbalik karena setiap titik merefleksikan melewati nol. Pada garis bilangan, 2 terletak di sebelah kanan 1, tetapi −2 terletak di sebelah kiri −1, sehingga seluruh garis berbalik arah dan Anda harus membalik tanda pertidaksamaannya. Itulah sebabnya −3x > 9 menjadi x < −3 setelah dibagi dengan −3.",
          "Pembalikan ini hanya berlaku saat mengalikan atau membagi dengan bilangan negatif, tidak pernah saat menjumlahkan atau mengurangi. Untuk −3x + 2 > 11, pengurangan dengan 2 mempertahankan urutan dan menghasilkan −3x > 9; pembagian dengan −3 kemudian membalikkannya menjadi x < −3. Uji x = −4: −3(−4) + 2 = 14 > 11 bernilai benar, sedangkan x = 0 menghasilkan 2 > 11, yang bernilai salah."
        ],
        "keyTerms": [
          "balik tanda pertidaksamaan",
          "pencerminan",
          "bilangan negatif"
        ],
        "question": "Selesaikan −3x + 2 > 11.",
        "choices": [
          {
            "text": "x < −3",
            "correct": true,
            "why": "Kurangi 2: −3x > 9. Bagi dengan −3 dan balik tandanya: x < −3."
          },
          {
            "text": "x > −3",
            "correct": false,
            "why": "Pembagian dengan −3 harus membalik tandanya. Solusinya adalah x < −3; uji x = −4 menghasilkan 14 > 11, yang benar."
          },
          {
            "text": "x < 3",
            "correct": false,
            "why": "9 ÷ (−3) = −3, bukan 3. Batasnya adalah −3, dan tandanya berbalik menjadi x < −3."
          },
          {
            "text": "x > 3",
            "correct": false,
            "why": "Pembagian menghasilkan −3 dan tandanya berbalik. Solusinya adalah x < −3."
          }
        ],
        "why": "Kurangi 2 untuk mendapatkan −3x > 9, lalu bagi dengan −3 dan balik tanda pertidaksamaannya untuk mendapatkan x < −3.",
        "rule": "Kalikan atau bagi kedua sisi pertidaksamaan dengan bilangan negatif hanya setelah membalik tanda pertidaksamaan; penjumlahan atau pengurangan sama sekali tidak membalikkannya.",
        "formula": {
          "notation": "−3x + 2 > 11\n−2: −3x > 9   (urutan tetap)\n÷ (−3): x < −3   (urutan berbalik)\nuji x = −4: −3(−4) + 2 = 14 > 11 ✓\nrefleksi: 1 < 2 → ×(−1) → −1 > −2",
          "meaning": "Membagi atau mengalikan dengan bilangan negatif merefleksikan semua nilai melewati nol, sehingga sisi yang lebih besar dan lebih kecil bertukar posisi. Penjumlahan atau pengurangan hanya menggeser garis bilangan.",
          "example": "Dalam −3x + 2 > 11, langkah pertama mengurangi 2 dan mempertahankan tandanya; langkah kedua membagi dengan −3 dan membalikkannya. Pengujian x = −4 mengonfirmasi bahwa sisi yang benar berada di bawah −3."
        },
        "quickGo": {
          "prompt": "Selesaikan −2x ≥ 10.",
          "choices": [
            {
              "text": "x ≤ −5",
              "correct": true,
              "why": "Bagi dengan −2 dan balik tandanya: x ≤ −5."
            },
            {
              "text": "x ≥ −5",
              "correct": false,
              "why": "Pembagian dengan −2 membalik tandanya. Uji x = −6: −2(−6) = 12 ≥ 10 benar, jadi x ≤ −5."
            },
            {
              "text": "x ≤ 5",
              "correct": false,
              "why": "10 ÷ (−2) = −5, bukan 5. Solusinya adalah x ≤ −5."
            },
            {
              "text": "x ≥ 5",
              "correct": false,
              "why": "Pembagian menghasilkan −5 dan tandanya berbalik. Solusinya adalah x ≤ −5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Pertidaksamaan majemuk adalah satu interval dengan dua batas",
      "paragraphs": [
        "Ambil −2 ≤ 2x + 4 < 10. Ini menyatakan bagian tengah setidaknya −2 dan kurang dari 10. Ini adalah satu rentang, bukan dua masalah. Terapkan setiap langkah pada ketiga bagian. Kurangi 4: −6 ≤ 2x < 6. Bagi dengan 2: −3 ≤ x < 3. Batas bawah disertakan dan batas atas tidak. Jadi bilangan bulatnya berhenti di 2, bukan 3.",
        "Kedua ujung dapat mengikuti aturan yang berbeda. Perbedaan itu adalah bagian dari jawaban. Isi lingkaran di −3 dan biarkan terbuka di 3. Itu sesuai dengan simbolnya. Seandainya pertanyaan menyatakan −2 < 2x + 4 ≤ 10. Maka −3 akan keluar dan 3 akan masuk. Baca simbol dengan cermat. Mereka mengubah nilai mana yang dihitung.",
        "Saat variabel berada di tengah, ubah ketiga bagian. Jika Anda membagi dengan bilangan negatif, kedua tanda akan berbalik. Jadi −6 ≤ −2x < 4 menjadi 3 ≥ x > −2. Tulis itu sebagai −2 < x ≤ 3. Rentangnya sama. Setiap batas dan setiap panah telah berbalik arah."
      ],
      "taught": {
        "paragraphs": [
          "Pertidaksamaan majemuk seperti −2 ≤ 2x + 4 < 10 mendeskripsikan satu interval dengan dua batas. Terapkan setiap operasi pada ketiga bagian: kurangi 4 untuk mendapatkan −6 ≤ 2x < 6, kemudian bagi dengan 2 untuk mendapatkan −3 ≤ x < 3. Batas bawah disertakan dan batas atas tidak, sehingga solusi bilangan bulat berhenti di 2.",
          "Kedua ujung bisa mengikuti aturan yang berbeda: −2 < 2x + 4 ≤ 10 menghasilkan −3 < x ≤ 3, dengan −3 tidak disertakan dan 3 disertakan. Jika Anda membagi dengan bilangan negatif, balikkan kedua tanda; contohnya −6 ≤ −2x < 4 menjadi 3 ≥ x > −2, yang berarti −2 < x ≤ 3. Setiap batas dibalik bersamaan."
        ],
        "keyTerms": [
          "pertidaksamaan majemuk",
          "interval",
          "solusi bilangan bulat"
        ],
        "question": "Selesaikan −2 ≤ 2x + 4 < 10.",
        "choices": [
          {
            "text": "−3 ≤ x < 3",
            "correct": true,
            "why": "Kurangi 4 dari ketiga bagian: −6 ≤ 2x < 6. Bagi dengan 2: −3 ≤ x < 3."
          },
          {
            "text": "−3 < x ≤ 3",
            "correct": false,
            "why": "Ini menukar ujung mana yang disertakan. Tanda asli memberikan ≤ pada −3 dan < pada 3."
          },
          {
            "text": "−3 ≤ x ≤ 3",
            "correct": false,
            "why": "Tanda atas bersifat ketat <, jadi 3 tidak disertakan. Solusinya adalah −3 ≤ x < 3."
          },
          {
            "text": "−3 ≤ x < 6",
            "correct": false,
            "why": "Ini hanya membagi bagian tengah dan kanan dengan 2. Bagi ketiga bagian: −3 ≤ x < 3."
          }
        ],
        "why": "Kurangi 4 dari ketiga bagian, lalu bagi ketiga bagian dengan 2: −3 ≤ x < 3.",
        "rule": "Terapkan setiap operasi pada ketiga bagian dari pertidaksamaan majemuk, dan balikkan kedua tanda pertidaksamaan jika Anda mengalikan atau membagi dengan bilangan negatif.",
        "formula": {
          "notation": "−2 ≤ 2x + 4 < 10\n−4: −6 ≤ 2x < 6\n÷2: −3 ≤ x < 3\nbilangan bulat: −3, −2, −1, 0, 1, 2\nterbuka di 3, tertutup di −3",
          "meaning": "Ketiga bagian berubah bersamaan, menjaga ekspresi tengah di antara kedua ujung. Setiap titik ujung disertakan hanya jika tandanya memungkinkan kesamaan.",
          "example": "Untuk −3 ≤ x < 3, bilangan bulat −3 berlaku karena adanya ≤, dan 3 tidak berlaku karena adanya <. Bilangan bulatnya adalah −3, −2, −1, 0, 1 dan 2."
        },
        "quickGo": {
          "prompt": "Selesaikan 1 < 3x − 5 ≤ 13 dan daftarkan solusi bilangan bulatnya.",
          "choices": [
            {
              "text": "2 < x ≤ 6, jadi 3, 4, 5, 6",
              "correct": true,
              "why": "Tambahkan 5 ke ketiga bagian: 6 < 3x ≤ 18. Bagi dengan 3: 2 < x ≤ 6, jadi bilangan bulatnya adalah 3, 4, 5 dan 6."
            },
            {
              "text": "2 ≤ x < 6, jadi 2, 3, 4, 5",
              "correct": false,
              "why": "Tanda ujung tertukar. Soal asli memberikan < pada 2 dan ≤ pada 6, jadi 2 tidak disertakan dan 6 disertakan."
            },
            {
              "text": "2 < x ≤ 6, jadi 3, 4, 5",
              "correct": false,
              "why": "6 disertakan karena adanya ≤, jadi daftar bilangan bulatnya adalah 3, 4, 5 dan 6."
            },
            {
              "text": "6 < x ≤ 18, jadi 7 sampai 18",
              "correct": false,
              "why": "Ini berhenti sebelum membagi dengan 3. Membagi ketiga bagian dengan 3 menghasilkan 2 < x ≤ 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Situasi menentukan nilai yang masuk akal",
      "paragraphs": [
        "Sebuah pertidaksamaan memberikan rentang matematika. Masalah nyata mungkin hanya memperbolehkan sebagian darinya. Tiket harus berupa bilangan bulat. Panjang harus positif. Waktu tidak boleh negatif. Lift memberikan c ≤ 12,8. Peti harus berupa bilangan bulat, jadi yang paling banyak adalah 12. Aljabar menemukan batasnya. Situasi menentukan cara membacanya.",
        "Jawaban yang baik melakukan tiga tugas. Jawaban tersebut menuliskan pertidaksamaan, menyelesaikannya, dan menyatakan arti jawabannya. 'c ≤ 12,8' saja membuat pembaca harus memutuskan sendiri mengenai 0,8 bagian peti. 'Paling banyak 12 peti' menjawab pertanyaan tersebut. Akhiri dengan menyebutkan kuantitas dan arah batasnya.",
        "Perhatikan batas itu sendiri. Mencapai batas secara persis dapat dihitung atau tidak. 'Tidak lebih dari 400 kg' mencakup 400. 'Kurang dari 400 kg' tidak. Cocokkan simbol dengan kata-kata sebelum Anda menyelesaikannya. Perhitungan yang benar dari pertidaksamaan yang salah tetaplah jawaban yang salah."
      ],
      "taught": {
        "paragraphs": [
          "Sebuah pertidaksamaan memberikan rentang matematis, namun situasi nyata mungkin hanya mengizinkan sebagian di antaranya: kendala seperti tiket yang harus berupa bilangan bulat, panjang yang positif, atau waktu yang tidak negatif memotong rentang tersebut. Untuk lift, 25c + 80 ≤ 400 menghasilkan c ≤ 12.8; peti adalah bilangan bulat, jadi maksimalnya adalah 12 dan 13 akan terlalu berat. Aljabar menemukan batasnya, dan situasi menyatakan cara membacanya.",
          "Jawaban lengkap menulis pertidaksamaan, menyelesaikannya, dan menyatakan apa artinya, seperti 'paling banyak 12 peti' daripada 'c ≤ 12.8'. Perhatikan kata-kata batas: 'tidak lebih dari 400 kg' termasuk 400, sedangkan 'kurang dari 400 kg' tidak. Cocokkan simbol dengan kata-kata sebelum menyelesaikan, karena perhitungan yang benar dari pertidaksamaan yang salah tetap saja salah."
        ],
        "keyTerms": [
          "kendala",
          "bilangan bulat",
          "batas"
        ],
        "question": "Sebuah lift dapat mengangkut paling banyak 400 kg. Peti beratnya 25 kg dan kuli beratnya 80 kg. Berapakah jumlah peti paling banyak dalam bilangan bulat?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "25c + 80 ≤ 400 menghasilkan c ≤ 12.8, dan peti harus berupa bilangan bulat, jadi maksimalnya adalah 12."
          },
          {
            "text": "13",
            "correct": false,
            "why": "13 peti beratnya 325 + 80 = 405 kg, melebihi batas 400 kg. Maksimalnya adalah 12."
          },
          {
            "text": "12.8",
            "correct": false,
            "why": "12.8 adalah batas aljabar, bukan jumlah peti bilangan bulat. Peti bilangan bulat paling banyak adalah 12."
          },
          {
            "text": "16",
            "correct": false,
            "why": "16 berasal dari 400 ÷ 25 dan mengabaikan berat kuli 80 kg. Menyertakan kuli memberikan c ≤ 12.8, jadi 12 peti."
          }
        ],
        "why": "Selesaikan 25c + 80 ≤ 400 untuk mendapatkan c ≤ 12.8, lalu ambil bilangan bulat terbesar, 12.",
        "rule": "Sebuah pertidaksamaan memberikan rentang matematis, kemudian situasi nyata memutuskan nilai mana yang masuk akal, seperti bilangan bulat atau jumlah yang tidak negatif.",
        "formula": {
          "notation": "25c + 80 ≤ 400\n−80: 25c ≤ 320\n÷25: c ≤ 12.8\npeti bilangan bulat: c ≤ 12\ncek c = 12: 25(12) + 80 = 380 ≤ 400\ncek c = 13: 25(13) + 80 = 405 > 400",
          "meaning": "Pertidaksamaan yang diselesaikan memberikan rentang, dan konteks mungkin memotongnya lebih lanjut, misalnya dengan mengharuskan bilangan bulat. Periksa nilai batas dalam situasi aslinya.",
          "example": "Paling banyak 400 kg mencakup 400 kg, jadi ≤ adalah tepat. Jawaban c ≤ 12.8 dibulatkan ke bawah menjadi 12 karena 13 peti akan melebihi batas."
        },
        "quickGo": {
          "prompt": "Biaya masuk perjalanan sekolah adalah £5 per pelajar dan biaya bus adalah £40. Anggarannya adalah £160. Berapakah jumlah pelajar terbanyak?",
          "choices": [
            {
              "text": "24",
              "correct": true,
              "why": "Selesaikan 5n + 40 ≤ 160: maka 5n ≤ 120 dan n ≤ 24, jadi paling banyak 24 pelajar."
            },
            {
              "text": "32",
              "correct": false,
              "why": "32 berasal dari 160 ÷ 5 dan mengabaikan bus £40. Mengurangi biaya bus memberikan 5n ≤ 120, jadi n ≤ 24."
            },
            {
              "text": "25",
              "correct": false,
              "why": "25 pelajar biayanya 125 + 40 = 165, melebihi anggaran £160. Jumlah terbanyak adalah 24."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 adalah sisa uang untuk tiket setelah dikurangi bus. Bagi 120 dengan 5 untuk mendapatkan 24 pelajar."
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
      "kind": "maths.number-line",
      "body": "x adalah bilangan yang belum diketahui, tanpa satuan. Lingkaran terisi di 5 dengan panah ke kiri menunjukkan x ≤ 5; lingkaran kosong di 3 dengan panah ke kanan menunjukkan x > 3.",
      "notation": "x ≤ 5: lingkaran terisi di 5, panah ke kiri   ·   x > 3: lingkaran kosong di 3, panah ke kanan",
      "caption": "Lingkaran dan panah adalah dua pernyataan yang terpisah. Lingkaran terisi dengan panah yang menunjuk ke arah yang salah menggambarkan himpunan yang berbeda. Bacalah keduanya dari simbol-simbolnya."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x adalah bilangan yang belum diketahui, tanpa satuan. Menyelesaikan −3x + 2 > 11 menghasilkan x < −3: mengurangi 2 tidak mengubah tanda pertidaksamaan, sedangkan membagi dengan −3 membaliknya.",
      "notation": "−3x + 2 > 11   →   −3x > 9   →   x < −3",
      "caption": "Mengurangi 2 tidak mengubah arah. Membagi dengan −3 membaliknya, karena setiap titik berpindah ke sisi lain dari nol."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x adalah bilangan yang belum diketahui, tanpa satuan. Pertidaksamaan majemuk −2 ≤ 2x + 4 < 10 menghasilkan −3 ≤ x < 3: kurangi 4 dari ketiga bagian, lalu bagi dengan 2.",
      "notation": "−2 ≤ 2x + 4 < 10   →   −6 ≤ 2x < 6   →   −3 ≤ x < 3",
      "caption": "Bilangan bulatnya adalah −3, −2, −1, 0, 1, dan 2. Tiga tidak termasuk karena tanda pada batas atas bersifat ketat. −3 termasuk karena tanda pada batas bawah mengizinkan kesamaan."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "Garis bilangan menunjukkan aturan pembalikan: mengalikan 1 < 2 dengan −1 mencerminkan kedua bilangan terhadap nol dan menghasilkan −1 > −2.",
      "notation": "1 < 2   ·   kalikan dengan −1   ·   −1 > −2",
      "caption": "Bilangan yang lebih kecil menjadi lebih besar setelah pencerminan. Setiap pasangan nilai tercermin dengan cara yang sama. Itulah sebabnya tanda pertidaksamaan berbalik ketika kamu mengalikan atau membagi dengan bilangan negatif."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tentukan penyelesaian 4x − 3 ≤ 17 dan gambarkan penyelesaiannya pada garis bilangan.",
      "steps": [
        {
          "move": "Tambahkan 3 pada kedua ruas: 4x ≤ 20.",
          "why": "Menambahkan nilai yang sama pada kedua ruas menggeser keduanya dengan jarak yang sama. Urutannya tidak berubah."
        },
        {
          "move": "Bagi kedua ruas dengan 4: x ≤ 5.",
          "why": "Membagi dengan bilangan positif mempertahankan arah pertidaksamaan. Kedua ruas mengecil dengan faktor yang sama."
        },
        {
          "move": "Gambar lingkaran terisi di 5 dengan panah yang menunjuk ke kiri.",
          "why": "Lingkaran terisi menunjukkan bahwa 5 memenuhi. Panah menunjukkan bahwa nilai yang lebih kecil juga memenuhi."
        },
        {
          "move": "Periksa 5 dan 6. 4 × 5 − 3 = 17 memenuhi. 4 × 6 − 3 = 21 tidak memenuhi.",
          "why": "Satu nilai di dalam dan satu nilai di luar menguji batas dan arah panahnya."
        }
      ],
      "answer": "x ≤ 5"
    },
    {
      "id": "w2",
      "prompt": "Tentukan penyelesaian −3x + 2 > 11.",
      "steps": [
        {
          "move": "Kurangi kedua ruas dengan 2: −3x > 9.",
          "why": "Pengurangan sama dengan menambahkan bilangan negatif. Ini tidak membalik urutan, jadi tandanya tetap."
        },
        {
          "move": "Bagi kedua ruas dengan −3 dan balik tanda pertidaksamaannya: x < −3.",
          "why": "Membagi dengan bilangan negatif mencerminkan setiap titik. Jadi arah perbandingannya juga harus dibalik."
        },
        {
          "move": "Periksa x = −4: 12 + 2 = 14. Dan 14 > 11 benar. Periksa x = 0: 2 > 11 salah. Batasnya adalah x = −3, dan sisi yang benar berada di bawahnya.",
          "why": "Nilai di setiap sisi batas memastikan arah dan posisinya."
        }
      ],
      "answer": "x < −3"
    },
    {
      "id": "w3",
      "prompt": "Sebuah kunjungan sekolah memerlukan biaya masuk £5 per siswa. Biaya bus £40. Total anggarannya £160. Tuliskan pertidaksamaan untuk banyak siswa n. Selesaikan. Sebutkan jumlah siswa paling banyak yang mungkin.",
      "steps": [
        {
          "move": "Tuliskan total biaya sebagai 5n + 40 dan syaratkan tidak lebih dari 160: 5n + 40 ≤ 160.",
          "why": "Biaya masuk bertambah seiring banyaknya siswa. Biaya bus tetap. Anggaran menentukan batas atas."
        },
        {
          "move": "Kurangi kedua ruas dengan 40: 5n ≤ 120.",
          "why": "Ini menghilangkan biaya tetap. Sisanya untuk membayar tiket siswa. Pengurangan tidak mengubah tanda pertidaksamaan."
        },
        {
          "move": "Bagi dengan 5: n ≤ 24.",
          "why": "Membagi dengan bilangan positif mempertahankan arah pertidaksamaan. Hasilnya adalah jumlah tiket siswa terbanyak."
        },
        {
          "move": "Banyak siswa terbanyak dalam bilangan bulat adalah 24, dengan total biaya 5 × 24 + 40 = 160.",
          "why": "Banyak siswa berupa bilangan bulat. Pemeriksaan pada batas menunjukkan anggaran terpakai tepat habis."
        }
      ],
      "answer": "5n + 40 ≤ 160, jadi n ≤ 24; paling banyak 24 siswa."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tanda pertidaksamaan hanya berbalik jika variabelnya negatif.",
      "whyItFails": "Tanda pertidaksamaan berbalik ketika kamu mengalikan atau membagi dengan bilangan negatif. Tidak penting apakah variabelnya negatif. Membagi 4x ≤ 20 dengan 4 yang positif mempertahankan arah. Membagi −4x ≤ 20 dengan −4 membaliknya menjadi x ≥ −5. Perhatikan bilangan yang kamu gunakan untuk membagi, bukan jawabannya.",
      "correction": "Perhatikan bilangan yang kamu gunakan untuk mengalikan atau membagi kedua ruas. Bilangan negatif membalik tanda. Bilangan positif membiarkannya tetap. Penjumlahan dan pengurangan tidak pernah membaliknya.",
      "contrast": {
        "wrong": "−4x ≤ 20 menjadi x ≤ −5 karena jawabannya negatif",
        "right": "−4x ≤ 20 menjadi x ≥ −5 karena kedua ruas dibagi dengan −4"
      }
    },
    {
      "id": "m2",
      "belief": "Lingkarannya selalu kosong, karena pernyataannya adalah pertidaksamaan.",
      "whyItFails": "Lingkaran menunjukkan apakah batas itu sendiri termasuk. Lingkaran tidak menunjukkan bahwa pernyataannya adalah pertidaksamaan. Untuk x ≤ 5, batas 5 memenuhi pertidaksamaan, jadi lingkarannya terisi. Untuk x < 5, batas 5 tidak memenuhi, jadi lingkarannya kosong. Lingkaran kosong akan mengecualikan 5 padahal 5 seharusnya termasuk.",
      "correction": "Sesuaikan lingkaran dengan simbolnya. Isi lingkarannya untuk ≤ atau ≥. Biarkan kosong untuk < atau >. Lalu uji nilai batas pada pertidaksamaan aslinya.",
      "contrast": {
        "wrong": "x ≤ 5 digambar dengan lingkaran kosong di 5",
        "right": "x ≤ 5 digambar dengan lingkaran terisi di 5 dan panah ke kiri"
      }
    },
    {
      "id": "m3",
      "belief": "Pertidaksamaan majemuk dapat diselesaikan dengan mengubah bagian tengah saja.",
      "whyItFails": "Dua perbandingan mengaitkan bagian tengah dengan kedua bagian luar. Mengubah bagian tengah saja memutus kaitan itu. Pertidaksamaannya lalu menggambarkan rentang yang berbeda. Mengurangi 4 hanya dari 2x dalam −2 ≤ 2x + 4 < 10 membandingkan hal yang salah.",
      "correction": "Terapkan setiap langkah pada ketiga bagian. Jika kamu membagi dengan bilangan negatif, balik kedua tanda pertidaksamaan. Kedua perbandingan telah dicerminkan.",
      "contrast": {
        "wrong": "−2 ≤ 2x + 4 < 10 diselesaikan dengan mengurangi 4 hanya dari 2x",
        "right": "−2 ≤ 2x + 4 < 10 menjadi −6 ≤ 2x < 6, lalu −3 ≤ x < 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tentukan penyelesaian 7x + 2 < 30.",
      "hint": "Kurangi kedua ruas dengan 2. Lalu bagi dengan 7 yang positif. Arah pertidaksamaan tidak boleh berubah.",
      "answer": "x < 4",
      "feedback": {
        "correct": "Kurangi 2: 7x < 28. Bagi dengan 7: x < 4. Batas 4 kosong karena tandanya ketat.",
        "incorrect": "Langkahnya menghasilkan 7x < 28, lalu x < 4. Membagi dengan 7 yang positif tidak membalik tanda pertidaksamaan. Lingkaran di 4 kosong karena tandanya <, bukan ≤."
      }
    },
    {
      "id": "p2",
      "prompt": "Tentukan penyelesaian −2x ≥ 10.",
      "hint": "Bagi kedua ruas dengan −2. Tentukan arahnya sebelum kamu menulis jawaban.",
      "answer": "x ≤ −5",
      "feedback": {
        "correct": "Membagi dengan bilangan negatif membalik urutan. Jadi −2x ≥ 10 menjadi x ≤ −5. Periksa x = −6. −2 × −6 = 12, dan 12 ≥ 10 benar.",
        "incorrect": "Membagi dengan −2 membalik tanda pertidaksamaan. Jawabannya x ≤ −5, bukan x ≥ −5. Pemeriksaan pada x = −6 berhasil. Pemeriksaan pada x = 0 gagal."
      }
    },
    {
      "id": "p3",
      "prompt": "Tentukan penyelesaian 1 < 3x − 5 ≤ 13. Daftarkan penyelesaian bilangan bulatnya.",
      "hint": "Tambahkan 5 pada ketiga bagian. Lalu bagi ketiganya dengan 3. Perhatikan ujung mana yang termasuk.",
      "answer": "2 < x ≤ 6, jadi penyelesaian bilangan bulatnya adalah 3, 4, 5, dan 6.",
      "feedback": {
        "correct": "Menambahkan 5 menghasilkan 6 < 3x ≤ 18. Membagi dengan 3 menghasilkan 2 < x ≤ 6. Ujung bawah tidak termasuk dan ujung atas termasuk.",
        "incorrect": "Setiap bagian harus diubah. 1 + 5 < 3x ≤ 13 + 5 menghasilkan 6 < 3x ≤ 18. Lalu 2 < x ≤ 6. Bilangan bulatnya dimulai dari 3, karena 2 tidak termasuk. Bilangan itu mencakup 6, karena ≤ memasukkannya."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Selesaikan −5x ≥ 20.",
      "modelAnswer": "x ≤ −4",
      "marking": [
        "Membagi kedua sisi dengan −5 dan membalik tanda pertidaksamaan.",
        "Menyatakan solusi sebagai x ≤ −4 dan mempertahankan batas negatif."
      ],
      "check": {
        "accepted": [
          "x ≤ −4",
          "x<=-4",
          "x ≤ -4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang pelajar menyelesaikan −4x + 3 < 19 dan menulis x < −4. Jelaskan apa yang salah. Berikan solusi yang benar. Gunakan nilai uji untuk membenarkan arahnya.",
      "modelAnswer": "Pelajar tersebut mengurangkan 3 dengan benar untuk mendapatkan −4x < 16, tetapi kemudian membagi dengan −4 tanpa membalik pertidaksamaan. Solusi yang benar adalah x > −4. Menguji x = 0 menghasilkan 3 < 19, yang benar, dan 0 lebih besar dari −4. Menguji x = −5 menghasilkan 23 < 19, yang salah, dan −5 kurang dari −4. Oleh karena itu, arahnya harus lebih besar dari, bukan kurang dari.",
      "marking": [
        "Mengidentifikasi kurangnya pembalikan saat membagi dengan −4.",
        "Memberikan solusi yang benar x > −4.",
        "Menggunakan nilai uji di dalam dan di luar rentang untuk membenarkan arah."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Berapa banyak nilai bilangan bulat yang memenuhi −1 ≤ 2x + 3 < 9?",
      "modelAnswer": "5",
      "marking": [
        "Menyelesaikan pertidaksamaan majemuk untuk mendapatkan −2 ≤ x < 3.",
        "Menghitung bilangan bulat −2, −1, 0, 1 dan 2, memberikan 5 nilai setelah mengecualikan 3."
      ],
      "check": {
        "accepted": [
          "5",
          "five"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah van pengiriman dapat membawa paling banyak 900 kg. Van tersebut sudah membawa pengemudi dan peralatan seberat 150 kg. Setiap kotak memiliki massa 32 kg. Tulis dan selesaikan pertidaksamaan untuk b. Nyatakan jumlah terbanyak yang dapat dimuat. Kemudian jelaskan bagaimana jawabannya berubah dengan kotak seberat 35 kg.",
      "whyItTransfers": "Pelajar harus menyusun pertidaksamaan dari batasan kapasitas, menyelesaikannya dengan koefisien positif, dan membulatkan ke bawah karena kotak adalah benda utuh. Bagian kedua mengubah satu parameter dan meminta perbandingan, menguji apakah pelajar memahami batasan daripada sekadar mengingat jawaban pertama.",
      "answer": "Muatannya adalah 150 + 32b, jadi 150 + 32b ≤ 900. Kurangi 150: 32b ≤ 750. Bagi dengan 32: b ≤ 23.4375, jadi paling banyak 23 kotak. Dengan kotak 35 kg, 150 + 35b ≤ 900 menghasilkan 35b ≤ 750 dan b ≤ 21.428..., jadi paling banyak 21 kotak. Kotak yang lebih berat mengurangi maksimum sebanyak dua karena masing-masing menggunakan lebih banyak kapasitas yang tersisa.",
      "marking": [
        "Menulis 150 + 32b ≤ 900 dan menyelesaikannya dengan benar.",
        "Membulatkan ke bawah menjadi 23 kotak utuh dan menjelaskan mengapa pecahan kotak tidak diperbolehkan.",
        "Mengulangi perhitungan untuk 35 kg dan mendapatkan 21 kotak.",
        "Membandingkan kedua jawaban dan menjelaskan perubahan dalam hal kapasitas per kotak."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Selesaikan 2x + 7 > 15.",
      "answer": "x > 4, karena mengurangkan 7 memberikan 2x > 8 dan membagi dengan 2 mempertahankan arahnya.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Kapan arah pertidaksamaan berbalik?",
      "answer": "Ketika kedua sisi dikalikan atau dibagi dengan bilangan negatif. Menambah atau mengurangi bilangan negatif tidak membaliknya, dan mengalikan atau membagi dengan bilangan positif juga tidak membaliknya.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Selesaikan −3 ≤ x + 2 < 5 dan tuliskan solusi bilangan bulatnya.",
      "answer": "Kurangi 2 dari semua bagian untuk mendapatkan −5 ≤ x < 3. Bilangan bulatnya adalah −5, −4, −3, −2, −1, 0, 1 dan 2; 3 dikecualikan.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Dapatkah Anda menyelesaikan pertidaksamaan linear dan menunjukkan himpunan solusinya pada garis bilangan?",
    "Dapatkah Anda menjelaskan mengapa mengalikan atau membagi dengan bilangan negatif membalik pertidaksamaan?",
    "Dapatkah Anda menyelesaikan pertidaksamaan majemuk dan menuliskan solusi bilangan bulatnya?",
    "Dapatkah Anda memeriksa solusi pertidaksamaan dengan nilai di dalam dan di luar rentang?",
    "Dapatkah Anda mengubah batasan nyata menjadi pertidaksamaan dan menginterpretasikan jawabannya dalam konteks?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap solusi garis bilangan juga dinyatakan dengan kata-kata, seperti semua nilai kurang dari atau sama dengan lima, dan setiap simbol pertidaksamaan dibacakan dengan namanya, bukan sebagai karakter."
    },
    {
      "need": "colour-vision",
      "alternative": "Batasan yang termasuk dan dikecualikan dibedakan dengan lingkaran penuh versus terbuka dan dengan kata-kata dalam keterangan, bukan hanya dengan warna."
    },
    {
      "need": "dyslexia",
      "alternative": "Aturan pembalikan tanda ditampilkan sebagai baris sebelum-dan-sesudah dengan operasi yang diberi nama di antara keduanya, sehingga pembalikan tidak terkubur dalam paragraf."
    },
    {
      "need": "motor",
      "alternative": "Solusi diketik; tidak diperlukan penyeretan titik di sepanjang garis bilangan."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua prosa pengajaran, contoh, latihan, asesmen, dan transfer van pengiriman adalah asli untuk OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Ruang lingkup dikutip terhadap konten subjek matematika GCSE yang diterbitkan untuk pertidaksamaan.",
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

export const INDONESIAN_TITLE = "Pertidaksamaan";
