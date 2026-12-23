import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (id). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "standard-form",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: bentuk standar, mengubah antara bentuk biasa dan bentuk standar, membandingkan besaran, dan menghitung dengan angka dalam bentuk standar",
    "level": "Key Stage 3 hingga GCSE",
    "note": "Cakupan disitasi terhadap konten mata pelajaran matematika GCSE yang dipublikasikan. Semua penjelasan, contoh, butir latihan, penilaian, dan tugas transfer data adalah asli. Tidak ada teks spesifikasi, kutipan buku teks, atau pertanyaan ujian yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tuliskan angka besar atau kecil dalam bentuk standar dan jelaskan tanda eksponen dari arah pergeseran titik desimal.",
      "evidence": "Pembelajar menulis 3.600.000 sebagai 3,6 × 10⁶ dan 0,00042 sebagai 4,2 × 10⁻⁴, menyatakan bahwa enam tempat ke kiri memberikan eksponen positif dan empat tempat ke kanan memberikan eksponen negatif."
    },
    {
      "statement": "Ubah angka dari bentuk standar kembali ke bentuk biasa tanpa menghilangkan atau menambahkan nol.",
      "evidence": "Pembelajar menulis 5,08 × 10³ sebagai 5.080 dan 2,7 × 10⁻² sebagai 0,027, menempatkan digit dari koefisien alih-alih menebak jumlah nol."
    },
    {
      "statement": "Kalikan dan bagi angka dalam bentuk standar dengan menggabungkan koefisien dan menerapkan aturan indeks pada pangkat sepuluh.",
      "evidence": "Pembelajar menghitung (3 × 10⁵) × (4 × 10⁻²) sebagai 1,2 × 10⁴ dan (6 × 10⁷) ÷ (3 × 10³) sebagai 2 × 10⁴, menyesuaikan koefisien ketika nilainya di luar rentang 1 hingga 10."
    },
    {
      "statement": "Bandingkan dua angka dalam bentuk standar berdasarkan orde besaran, dan gunakan perbandingan tersebut untuk menilai klaim tentang skala.",
      "evidence": "Pembelajar menyatakan bahwa 3,4 × 10⁴ adalah sepuluh kali 3,4 × 10³ karena eksponennya berbeda satu, tanpa menjabarkan kedua angka tersebut."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro",
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dalam angka 4072, apa nilai dari 4, dan apa nilai dari 7?",
        "answer": "4 bernilai empat ribu, karena berada empat tempat di sebelah kiri satuan. 7 bernilai tujuh puluh, karena berada satu tempat di sebelah kiri satuan. Bergeser satu tempat ke kiri mengalikan nilai digit dengan sepuluh.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Berapa 10³ × 10², dan apa yang terjadi pada indeks saat pangkat dengan basis yang sama dikalikan?",
        "answer": "10³ × 10² = 10⁵. Indeks dijumlahkan karena faktor pertama menyumbang tiga puluh dan faktor kedua menyumbang dua lagi, membuat total lima puluh dikalikan bersama.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "Berapa 10⁻² sebagai pecahan, dan mengapa indeks negatif menghasilkan pecahan bukan angka negatif?",
        "answer": "10⁻² = 1 ÷ 10² = 1/100. Indeks negatif mencatat pembagian dengan jumlah faktor sepuluh tersebut, bukan nilai negatif; hasilnya positif dan lebih kecil dari satu.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Matahari berjarak sekitar 150.000.000 km dari Bumi. Lebar rambut manusia sekitar 0,00007 m. Bagaimana cara menuliskan keduanya dengan koefisien singkat dan pangkat sepuluh?",
    "why": "Sains menggunakan ukuran yang berbeda dalam banyak pangkat sepuluh, di mana satu nol yang hilang mengubah jawaban dengan faktor sepuluh. Bentuk standar menyimpan digit dalam koefisien dan mencatat skala sebagai pangkat sepuluh."
  },
  "explanation": [
    {
      "heading": "Koefisien memuat angka; pangkat memuat skala",
      "paragraphs": [
        "Suatu bilangan dalam bentuk standar terlihat seperti A × 10ⁿ. A bernilai paling sedikit 1 dan kurang dari 10. n adalah bilangan bulat. A memuat angka-angkanya dan 10ⁿ memuat ukurannya. Angka-angka dari 3.600.000 adalah 3 dan 6, jadi A adalah 3.6. Dalam 3.6 tanda koma desimal terletak setelah 6. Dalam 3.600.000 tanda tersebut terletak enam posisi ke kanan. Geser enam posisi ke kiri dan Anda mendapatkan 3.6. Jadi 3.600.000 adalah 3.6 × 10⁶. Eksponennya positif karena bilangannya lebih besar dari 3.6.",
        "Bilangan yang lebih kecil dari satu digeser ke arah sebaliknya. Angka bukan nol pertama dari 0.00042 adalah 4. Tanda koma desimal harus digeser empat posisi ke kanan agar terletak setelah angka tersebut, sehingga menjadi 4.2. Koefisiennya sekarang lebih besar daripada bilangan aslinya. Pangkat sepuluh harus membuatnya menjadi kecil kembali: 4.2 × 10⁻⁴. Eksponen negatif bukanlah nilai negatif. Ini mencatat pembagian oleh empat puluh. Jadi 4.2 × 10⁻⁴ bernilai positif, sedangkan −4.2 × 10⁴ bernilai negatif.",
        "Rentang 1 ≤ A < 10 membuat bentuknya menjadi unik. Tanpanya, 36 × 10⁵ dan 0.36 × 10⁷ keduanya bisa memenuhi. Satu kuantitas akan memiliki dua jawaban yang terlihat berbeda. Menetapkan A di antara 1 dan 10 memberikan setiap bilangan bukan nol satu bentuk standar. Nol adalah pengecualiannya. Ia tidak memiliki angka depan bukan nol, jadi ditulis sebagai 0."
      ],
      "taught": {
        "paragraphs": [
          "Suatu bilangan dikatakan dalam bentuk standar jika ditulis sebagai A × 10ⁿ, dengan A bernilai paling sedikit 1 dan kurang dari 10, serta n adalah bilangan bulat. Koefisien A memuat angka-angkanya dan 10ⁿ menunjukkan ukurannya. Angka-angka pada 3.600.000 adalah 3 dan 6, jadi A adalah 3,6; titik desimal bergeser enam posisi ke kiri, menghasilkan 3,6 × 10⁶. Eksponennya positif karena bilangannya lebih besar dari 3,6.",
          "Bilangan yang lebih kecil dari satu menggeser titik desimal ke arah sebaliknya. Pada 0,00042, angka bukan nol pertama adalah 4, dan titik desimal bergeser empat posisi ke kanan menghasilkan 4,2, sehingga bilangannya menjadi 4,2 × 10⁻⁴. Eksponen negatif menunjukkan pembagian dengan sepuluh; ini tidak membuat nilainya menjadi negatif. Rentang 1 ≤ A < 10 menjadikan bentuk ini unik, dan nol adalah pengecualian, yang ditulis sebagai 0."
        ],
        "keyTerms": [
          "bentuk standar",
          "koefisien",
          "eksponen"
        ],
        "question": "Manakah bilangan yang ditulis dalam bentuk standar?",
        "choices": [
          {
            "text": "3,6 × 10⁶",
            "correct": true,
            "why": "Koefisien 3,6 terletak di antara 1 dan 10 dan eksponen 6 adalah bilangan bulat, jadi ini adalah bentuk standar."
          },
          {
            "text": "36 × 10⁵",
            "correct": false,
            "why": "36 tidak kurang dari 10. Membagi koefisien dengan 10 dan menambah 1 pada eksponen menghasilkan 3,6 × 10⁶."
          },
          {
            "text": "0,36 × 10⁷",
            "correct": false,
            "why": "0,36 kurang dari 1. Mengalikannya dengan 10 dan mengurangi eksponen dengan 1 menghasilkan 3,6 × 10⁶."
          },
          {
            "text": "10 × 10⁶",
            "correct": false,
            "why": "10 tidak kurang dari 10. Koefisien harus memenuhi 1 ≤ A < 10, jadi tulis sebagai 1 × 10⁷."
          }
        ],
        "why": "Bentuk standar memerlukan koefisien mulai dari 1 sampai kurang dari 10, jadi hanya 3,6 × 10⁶ yang memenuhi.",
        "rule": "Suatu bilangan dalam bentuk standar ditulis sebagai A × 10ⁿ dengan 1 ≤ A < 10 dan n adalah bilangan bulat.",
        "formula": {
          "notation": "3.600.000 = 3,6 × 10⁶\n0,00042 = 4,2 × 10⁻⁴\nrentang: 1 ≤ A < 10\n−4,2 × 10⁴ bernilai negatif, sedangkan 4,2 × 10⁻⁴ bernilai positif",
          "meaning": "Koefisien menjaga angka-angka di antara 1 dan 10. Eksponen positif membuat bilangan lebih besar; eksponen negatif membuatnya lebih kecil dari koefisien.",
          "example": "Menggeser titik desimal ke kiri dari 3.600.000 menjadi 3,6 memerlukan enam posisi, jadi eksponennya +6. Menggesernya ke kanan dari 0,00042 menjadi 4,2 memerlukan empat posisi, jadi eksponennya −4."
        },
        "quickGo": {
          "prompt": "Tulis 0,00063 dalam bentuk standar.",
          "choices": [
            {
              "text": "6,3 × 10⁻⁴",
              "correct": true,
              "why": "Letakkan titik desimal setelah angka bukan nol pertama, yaitu 6, menghasilkan 6,3. Titik bergeser empat posisi ke kanan, jadi eksponennya −4."
            },
            {
              "text": "6,3 × 10⁻³",
              "correct": false,
              "why": "Titik desimal bergeser empat posisi dari 0,00063 menjadi 6,3, bukan tiga. Eksponennya −4."
            },
            {
              "text": "63 × 10⁻⁵",
              "correct": false,
              "why": "63 tidak kurang dari 10, jadi ini bukan bentuk standar. Bilangan ini sama dengan 6,3 × 10⁻⁴."
            },
            {
              "text": "6,3 × 10⁴",
              "correct": false,
              "why": "Bilangan aslinya lebih kecil dari 1, jadi eksponennya harus negatif: 6,3 × 10⁻⁴."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Mengubah kembali adalah menempatkan digit, bukan menghitung nol",
      "paragraphs": [
        "Ubah 5,08 × 10³ kembali menjadi bilangan biasa. Geser titik tiga tempat ke kanan: 5,08, 50,8, 508, lalu 5080. Digit 5, 0, dan 8 tetap pada urutannya. Hanya titiknya yang bergeser. Jawabannya adalah 5.080, bukan 508.000 dan bukan 5.008. Menghitung nol dengan mata adalah sumber kesalahan. Koefisiennya mungkin sudah mengandung nol. Tempatkan digit dari koefisiennya saja.",
        "Eksponen negatif menggeser titik ke kiri. Untuk 2,7 × 10⁻², geser dua tempat ke kiri: 0,27, lalu 0,027. Nol sebelum titik bukanlah digit penting. Nol tersebut menandai letak titiknya. Aturannya sama untuk setiap koefisien. Eksponen memberikan jumlah tempatnya. Tandanya memberikan arahnya. Tulis langkah tengah sekali untuk menangkap titik yang bergeser terlalu jauh.",
        "Periksa ukuran jawabannya terhadap eksponennya. Eksponen positif memberikan bilangan yang setidaknya sebesar koefisiennya. Eksponen negatif memberikan bilangan yang lebih kecil dari satu. Jika 2,7 × 10⁻² menghasilkan 270, arahnya salah. Digitnya mungkin masih benar. Pemeriksaan ini hanya butuh sedetik dan menangkap apa yang disembunyikan oleh halaman yang penuh angka nol."
      ],
      "taught": {
        "paragraphs": [
          "Untuk mengubah 5.08 × 10³ menjadi bilangan biasa, geser titik desimal tiga tempat ke kanan: 5.08, 50.8, 508, lalu 5,080. Angka 5, 0, dan 8 tetap dalam urutan yang sama; hanya titiknya yang bergeser. Koefisien dapat memuat angka nol, jadi letakkan angka-angkanya sesuai urutan, bukan sekadar menghitung banyaknya nol.",
          "Pangkat negatif menggeser titik ke kiri: 2.7 × 10⁻² menjadi 0.027 setelah dua tempat ke kiri. Nol di depan titik menandai nilai tempat, bukan angka penting. Periksa ukurannya berdasarkan pangkat: pangkat positif menghasilkan bilangan yang minimal sebesar koefisiennya, sedangkan pangkat negatif menghasilkan bilangan yang lebih kecil dari satu."
        ],
        "keyTerms": [
          "titik desimal",
          "bilangan biasa",
          "nilai tempat"
        ],
        "question": "Tuliskan 5.08 × 10³ sebagai bilangan biasa.",
        "choices": [
          {
            "text": "5,080",
            "correct": true,
            "why": "Geser titik desimal tiga tempat ke kanan: 5.08 → 50.8 → 508 → 5,080."
          },
          {
            "text": "5,008",
            "correct": false,
            "why": "Pilihan ini menganggap angka nol pada 5.08 sebagai tempat yang ikut digeser. Menggeser tiga tempat menghasilkan 5,080."
          },
          {
            "text": "508",
            "correct": false,
            "why": "Ini hanya menggeser titik dua tempat. Tiga tempat ke kanan dari 5.08 menghasilkan 5,080."
          },
          {
            "text": "50,800",
            "correct": false,
            "why": "Ini menggeser titik empat tempat. Pangkatnya adalah 3, jadi jawabannya 5,080."
          }
        ],
        "why": "Pangkat 3 menggeser titik tiga tempat ke kanan, sehingga 5.08 menjadi 5,080.",
        "rule": "Untuk mengubah dari bentuk baku, geser titik desimal sebanyak tempat yang ditunjukkan oleh pangkat: ke kanan untuk pangkat positif dan ke kiri untuk pangkat negatif.",
        "formula": {
          "notation": "5.08 × 10³: geser 3 ke kanan → 5,080\n2.7 × 10⁻²: geser 2 ke kiri → 0.027\n4.07 × 10³: geser 3 ke kanan → 4,070",
          "meaning": "Pangkat menunjukkan berapa tempat titik harus digeser, dan tandanya menunjukkan ke arah mana. Pertahankan urutan angka pada koefisien saat menggesernya.",
          "example": "Dalam 5.08 × 10³, angka nol berada di antara 5 dan 8, jadi jawabannya 5,080, bukan 5,008. Pemeriksaannya adalah menggeser titik kembali tiga tempat untuk memperoleh 5.08."
        },
        "quickGo": {
          "prompt": "Tuliskan 3.4 × 10⁻³ sebagai bilangan biasa.",
          "choices": [
            {
              "text": "0.0034",
              "correct": true,
              "why": "Geser titik desimal tiga tempat ke kiri dari 3.4: 0.34, 0.034, 0.0034."
            },
            {
              "text": "0.034",
              "correct": false,
              "why": "Ini menggeser titik dua tempat ke kiri. Pangkatnya adalah −3, jadi geser tiga tempat menjadi 0.0034."
            },
            {
              "text": "3,400",
              "correct": false,
              "why": "Ini menggeser titik ke arah yang salah. Pangkat negatif membuat bilangan lebih kecil dari 1, sehingga hasilnya 0.0034."
            },
            {
              "text": "0.00034",
              "correct": false,
              "why": "Ini menggeser titik empat tempat ke kiri. Pangkatnya adalah −3, sehingga hasilnya 0.0034."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Perkalian dan pembagian memisahkan angka dari pangkat",
      "paragraphs": [
        "Perkalian dapat diatur ulang. (3 × 10⁵) × (4 × 10⁻²) sama dengan (3 × 4) × (10⁵ × 10⁻²). Koefisiennya menghasilkan 12. Pangkatnya menghasilkan 10³. Hasilnya adalah 12 × 10³, yang bukan bentuk baku. 12 tidak kurang dari 10. Tulis 12 sebagai 1.2 × 10¹ lalu jumlahkan pangkatnya: 1.2 × 10⁴. Penyesuaian itu bukan sekadar merapikan. Penyesuaian itu mengembalikan rentang yang diizinkan.",
        "Pembagian mengurangkan indeks. Pisahkan pengerjaan menjadi koefisien dan pangkat: (6 ÷ 3) × (10⁷ ÷ 10³). Hasilnya 2 × 10⁴. Koefisien di bawah 1 memerlukan satu faktor sepuluh untuk dipindahkan kembali. (2 × 10³) ÷ (8 × 10⁵) menghasilkan 0.25 × 10⁻². Pindahkan satu sepuluh dari pangkat untuk memperoleh 2.5 × 10⁻³. Eksponennya turun satu karena koefisiennya membesar sepuluh kali lipat.",
        "Penjumlahan dan pengurangan memerlukan pangkat yang sama terlebih dahulu. 4.2 × 10⁵ + 3.5 × 10⁴ bukan 7.7 × 10⁹. Samakan pangkat yang lebih kecil: 3.5 × 10⁴ = 0.35 × 10⁵. Lalu jumlahkan 4.2 + 0.35 = 4.55, sehingga jawabannya 4.55 × 10⁵. Eksponennya tetap pada skala yang lebih besar. Koefisiennya mungkin perlu ditulis ulang sesudahnya. Pisahkan ketiga metode itu."
      ],
      "taught": {
        "paragraphs": [
          "Untuk perkalian dalam bentuk baku, susun ulang bagian-bagiannya: (3 × 10⁵) × (4 × 10⁻²) = (3 × 4) × (10⁵ × 10⁻²) = 12 × 10³. Koefisien 12 tidak kurang dari 10, jadi tulis 12 = 1.2 × 10¹ dan tambahkan pangkatnya untuk memperoleh 1.2 × 10⁴. Hukum indeks menggabungkan pangkat sepuluh, sedangkan koefisiennya dikalikan.",
          "Untuk pembagian, bagilah koefisien dan kurangi indeksnya: (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴. Jika koefisiennya menjadi kurang dari 1, pindahkan satu faktor sepuluh: (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³. Untuk penjumlahan atau pengurangan, tulis ulang kedua bilangan dengan pangkat sepuluh yang sama terlebih dahulu: 4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵."
        ],
        "keyTerms": [
          "hukum indeks",
          "pangkat sepuluh",
          "bentuk baku"
        ],
        "question": "Hitunglah (3 × 10⁵) × (4 × 10⁻²) dalam bentuk baku.",
        "choices": [
          {
            "text": "1.2 × 10⁴",
            "correct": true,
            "why": "Kalikan koefisien: 3 × 4 = 12. Jumlahkan indeks: 5 + (−2) = 3, sehingga diperoleh 12 × 10³ = 1.2 × 10⁴."
          },
          {
            "text": "12 × 10³",
            "correct": false,
            "why": "Nilai ini sama, tetapi belum dalam bentuk baku karena 12 tidak kurang dari 10. Bentuk bakunya menjadi 1.2 × 10⁴."
          },
          {
            "text": "1.2 × 10³",
            "correct": false,
            "why": "Mengubah 12 menjadi 1.2 mengurangi satu faktor sepuluh dari koefisien, jadi pangkatnya harus naik menjadi 10⁴."
          },
          {
            "text": "1.2 × 10⁷",
            "correct": false,
            "why": "Indeks 5 + (−2) adalah 3, bukan 7. Menjumlahkan 5 dan 2 mengabaikan tanda negatif pada −2."
          }
        ],
        "why": "Kalikan 3 dan 4 untuk memperoleh 12, jumlahkan indeks untuk memperoleh 10³, lalu tulis 12 × 10³ sebagai 1.2 × 10⁴.",
        "rule": "Untuk mengalikan atau membagi bilangan dalam bentuk baku, gabungkan koefisiennya dan terapkan hukum indeks pada pangkat sepuluh, lalu sesuaikan koefisien kembali ke rentang 1 sampai 10.",
        "formula": {
          "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴\n(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴\n(2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³\n4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵",
          "meaning": "Koefisien dikalikan atau dibagi seperti bilangan biasa. Pangkat sepuluh mengikuti hukum indeks, dan koefisien disesuaikan jika keluar dari rentang 1 sampai 10.",
          "example": "Membagi 2 dengan 8 menghasilkan 0.25, yang kurang dari 1. Menulis 0.25 sebagai 2.5 × 10⁻¹ menambah satu pada pangkat, sehingga diperoleh 2.5 × 10⁻³."
        },
        "quickGo": {
          "prompt": "Hitunglah (8 × 10⁶) ÷ (2 × 10²) dalam bentuk baku.",
          "choices": [
            {
              "text": "4 × 10⁴",
              "correct": true,
              "why": "Bagilah koefisien: 8 ÷ 2 = 4. Kurangi indeks: 6 − 2 = 4, jadi jawabannya 4 × 10⁴."
            },
            {
              "text": "4 × 10⁸",
              "correct": false,
              "why": "Ini menjumlahkan indeks, bukan menguranginya. Pembagian mengurangi indeks: 6 − 2 = 4."
            },
            {
              "text": "4 × 10³",
              "correct": false,
              "why": "Mengurangi indeks menghasilkan 6 − 2 = 4, bukan 3. Jawabannya 4 × 10⁴."
            },
            {
              "text": "16 × 10⁴",
              "correct": false,
              "why": "Ini mengalikan 8 dengan 2, bukan membaginya. Koefisiennya adalah 8 ÷ 2 = 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Eksponen adalah label orde besaran",
      "paragraphs": [
        "Bandingkan eksponen sebelum koefisien. 3.4 × 10⁴ dan 3.4 × 10³ memiliki koefisien yang sama. Bilangan pertama sepuluh kali bilangan kedua karena eksponennya lebih besar satu. 9 × 10³ lebih kecil daripada 1.1 × 10⁴, meskipun 9 lebih besar daripada 1.1. Eksponen yang menentukan, karena mengalikan dengan sepuluh lagi. Jika eksponennya sama, koefisien yang menentukan.",
        "Inilah bahasa orde besaran. Satu langkah pada eksponen berarti faktor sepuluh. Tiga langkah berarti faktor seribu. Mengatakan suatu besaran dua orde lebih besar merupakan pernyataan tentang eksponen. Itu tidak mengatakan apa pun tentang koefisien persisnya. Pernyataan itu sengaja bersifat perkiraan. Hal itu cocok untuk pengukuran dengan hanya satu atau dua angka penting.",
        "Label itu juga mengungkap ketelitian semu. Menulis 150,000,000 km memberi kesan bahwa setiap angka nol telah diukur. Padahal tidak. Menulis 1.5 × 10⁸ km menyatakan dua angka penting dan skala. Jumlah digit dalam koefisien merupakan pernyataan tentang ketelitian. Bentuk baku membuat pernyataan itu terlihat. Peserta didik yang membaca eksponen melihat ukuran sekaligus kejujurannya."
      ],
      "taught": {
        "paragraphs": [
          "Bandingkan pangkat sebelum koefisien. 3.4 × 10⁴ sepuluh kali 3.4 × 10³ karena pangkatnya lebih besar satu. 9 × 10³ lebih kecil daripada 1.1 × 10⁴ meskipun 9 lebih besar daripada 1.1, karena pangkatnya mengalikan dengan sepuluh lagi. Jika pangkatnya sama, koefisien yang menentukan.",
          "Satu langkah pada pangkat berarti faktor sepuluh, dan tiga langkah berarti faktor seribu, sehingga orde besaran adalah perbandingan skala secara perkiraan. Bentuk baku juga membuat angka penting terlihat: menulis 150,000,000 km menyiratkan setiap nol telah diukur, sedangkan 1.5 × 10⁸ km menyatakan dua angka penting dan skala."
        ],
        "keyTerms": [
          "orde besaran",
          "pangkat",
          "angka penting"
        ],
        "question": "Bilangan mana yang lebih besar: 9 × 10³ atau 1.1 × 10⁴?",
        "choices": [
          {
            "text": "1.1 × 10⁴, karena pangkatnya lebih besar.",
            "correct": true,
            "why": "9 × 10³ = 9,000 dan 1.1 × 10⁴ = 11,000. Pangkat yang lebih besar lebih menentukan daripada koefisien yang lebih kecil."
          },
          {
            "text": "9 × 10³, karena 9 lebih besar daripada 1.1.",
            "correct": false,
            "why": "Koefisien tidak dapat dibandingkan secara langsung jika pangkatnya berbeda. 9 × 10³ adalah 9,000, sedangkan 1.1 × 10⁴ adalah 11,000."
          },
          {
            "text": "Keduanya sama.",
            "correct": false,
            "why": "9 × 10³ adalah 9,000 dan 1.1 × 10⁴ adalah 11,000, jadi keduanya tidak sama."
          },
          {
            "text": "9 × 10³, karena 10³ memiliki tiga nol.",
            "correct": false,
            "why": "1.1 × 10⁴ memiliki pangkat sepuluh yang lebih besar, yaitu 10,000, sehingga bilangan itu yang lebih besar."
          }
        ],
        "why": "Pangkat menentukan lebih dahulu: 10⁴ sepuluh kali 10³, sehingga 1.1 × 10⁴ = 11,000 lebih besar daripada 9 × 10³ = 9,000.",
        "rule": "Bandingkan bilangan dalam bentuk baku berdasarkan pangkatnya terlebih dahulu, karena satu langkah pada pangkat berarti faktor sepuluh; hanya jika pangkatnya sama koefisien perlu dibandingkan.",
        "formula": {
          "notation": "9 × 10³ = 9,000\n1.1 × 10⁴ = 11,000\njadi 1.1 × 10⁴ > 9 × 10³\npangkat lebih besar satu = ×10\n3.4 × 10⁴ = 34,000; 3.4 × 10³ = 3,400",
          "meaning": "Pangkat yang lebih besar selalu membuat bilangan lebih besar, berapa pun koefisiennya, karena setiap kenaikan satu pangkat mengalikan dengan sepuluh. Jika pangkatnya sama, bandingkan koefisiennya.",
          "example": "Lompatan dari 10² ke 10³ berarti faktor sepuluh, sama seperti dari 10⁰ ke 10¹. Itulah sebabnya satu langkah pangkat dalam bentuk baku jauh lebih berpengaruh daripada perubahan koefisien yang kecil."
        },
        "quickGo": {
          "prompt": "Mana yang lebih besar: 4.8 × 10⁵ atau 8.1 × 10⁴?",
          "choices": [
            {
              "text": "4.8 × 10⁵, karena pangkatnya lebih besar.",
              "correct": true,
              "why": "Bandingkan pangkat terlebih dahulu: 10⁵ sepuluh kali 10⁴, jadi 4.8 × 10⁵ = 480,000 lebih besar daripada 8.1 × 10⁴ = 81,000."
            },
            {
              "text": "8.1 × 10⁴, karena 8.1 lebih besar daripada 4.8.",
              "correct": false,
              "why": "Jika pangkatnya berbeda, pangkat menentukan lebih dahulu. 8.1 × 10⁴ adalah 81,000, sedangkan 4.8 × 10⁵ adalah 480,000."
            },
            {
              "text": "Keduanya sama.",
              "correct": false,
              "why": "480,000 dan 81,000 tidak sama. Pangkat yang lebih besar menghasilkan bilangan yang lebih besar."
            },
            {
              "text": "8.1 × 10⁴, karena 10⁴ adalah pangkat yang lebih besar daripada 10⁵.",
              "correct": false,
              "why": "10⁵ lebih besar daripada 10⁴, bukan lebih kecil. Pangkat yang lebih besar dimiliki oleh 4.8 × 10⁵."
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
      "body": "Bentuk baku menuliskan suatu bilangan sebagai koefisien antara 1 dan 10 dikali pangkat sepuluh. Persamaan berikut menunjukkan 3,600,000 = 3.6 × 10⁶ dan 0.00042 = 4.2 × 10⁻⁴.",
      "notation": "3,600,000 = 3.6 × 10⁶   ·   0.00042 = 4.2 × 10⁻⁴",
      "caption": "Pada 3,600,000, titik desimal bergeser enam tempat ke kiri, jadi indeksnya positif enam. Pada 0.00042, titik desimal bergeser empat tempat ke kanan, jadi indeksnya negatif empat. Angka-angkanya tidak pernah berubah. Hanya skalanya yang dicatat."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Untuk mengalikan bilangan dalam bentuk baku, kalikan koefisiennya dan jumlahkan pangkat sepuluhnya. Perhitungannya menunjukkan (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³, lalu 12 = 1.2 × 10¹ menghasilkan 1.2 × 10⁴.",
      "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴",
      "caption": "Koefisiennya menghasilkan 12 dan pangkatnya menghasilkan 10³. Tulis 12 sebagai 1.2 × 10¹, yang menambah satu pada indeks. Jawabannya adalah 1.2 × 10⁴, bukan 12 × 10³."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Untuk membagi bilangan dalam bentuk baku, bagilah koefisiennya dan kurangkan pangkat sepuluhnya. Perhitungannya menunjukkan (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴ dan (2 × 10³) ÷ (8 × 10⁵) = 2.5 × 10⁻³.",
      "notation": "(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴   ·   (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³",
      "caption": "Pembagian pertama menghasilkan koefisien yang sudah berada dalam rentang. Pembagian kedua menghasilkan 0.25. Kalikan dengan sepuluh dan turunkan indeksnya satu. Nilainya tidak berubah."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "Pada skala logaritmik, setiap pangkat sepuluh berjarak sama dari pangkat berikutnya, karena jarak yang sama berarti faktor yang sama. Garis bilangan menunjukkan 10⁰ ke 10¹ adalah faktor sepuluh, sama seperti 10² ke 10³.",
      "notation": "10⁰ —— 10¹ —— 10² —— 10³   ·   setiap langkah adalah ×10",
      "caption": "Lompatan dari 10² ke 10³ adalah faktor sepuluh. Begitu juga lompatan dari 10⁰ ke 10¹. Itulah sebabnya membandingkan indeks berarti membandingkan orde besaran. Ini juga menjelaskan mengapa satu langkah indeks jauh lebih besar daripada perubahan kecil pada koefisien."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tulis 0.000072 dalam bentuk baku dan jelaskan tanda indeksnya.",
      "steps": [
        {
          "move": "Temukan angka pertama yang bukan nol, yaitu 7. Letakkan titik desimal tepat setelahnya untuk membentuk 7.2.",
          "why": "Koefisien harus berada antara 1 dan 10. Jadi titik desimal diletakkan setelah angka pertama yang bukan nol, bukan setelah angka nol."
        },
        {
          "move": "Hitung banyak tempat titik desimal bergeser dari 0.000072 ke 7.2. Titik itu bergeser lima tempat ke kanan.",
          "why": "Setiap tempat merupakan faktor sepuluh. Banyaknya pergeseran menjadi besar indeksnya."
        },
        {
          "move": "Bilangan asalnya lebih kecil dari satu, jadi indeksnya negatif: 7.2 × 10⁻⁵.",
          "why": "Menggeser titik ke kanan membuat koefisien menjadi lebih besar. Pangkat sepuluh harus membagi nilai dengan lima faktor sepuluh untuk mengembalikan ukurannya."
        },
        {
          "move": "Periksa dengan menggeser titik desimal lima tempat ke kiri dari 7.2. Hasilnya kembali 0.000072.",
          "why": "Gerakan sebaliknya harus menghasilkan bilangan awal. Jika tidak, indeks atau tandanya salah."
        }
      ],
      "answer": "7.2 × 10⁻⁵"
    },
    {
      "id": "w2",
      "prompt": "Hitung (3 × 10⁵) × (4 × 10⁻²) dan berikan jawabannya dalam bentuk baku.",
      "steps": [
        {
          "move": "Kalikan koefisiennya: 3 × 4 = 12.",
          "why": "Koefisien adalah bilangan biasa. Keduanya dikalikan tersendiri, terpisah dari pangkat sepuluh."
        },
        {
          "move": "Jumlahkan indeksnya: 10⁵ × 10⁻² = 10³, karena 5 + (−2) = 3.",
          "why": "Mengalikan pangkat dengan basis yang sama berarti menjumlahkan indeksnya. Indeks negatif mengurangi faktor sepuluh."
        },
        {
          "move": "Gabungkan untuk memperoleh 12 × 10³, lalu tulis 12 sebagai 1.2 × 10¹.",
          "why": "12 berada di luar rentang yang diizinkan. Koefisien harus berada dari 1 sampai 10. Sisanya adalah pangkat sepuluh."
        },
        {
          "move": "Jumlahkan pangkat tambahan itu: 1.2 × 10¹ × 10³ = 1.2 × 10⁴.",
          "why": "Faktor sepuluh yang diambil dari koefisien dikembalikan ke indeks. Nilainya tetap sama."
        }
      ],
      "answer": "1.2 × 10⁴"
    },
    {
      "id": "w3",
      "prompt": "Sebuah bakteri memiliki massa sekitar 9.5 × 10⁻¹³ kg. Sebutir pasir memiliki massa sekitar 2.5 × 10⁻⁵ kg. Berapa kali lebih berat sebutir pasir itu?",
      "steps": [
        {
          "move": "Bagilah kedua massa itu: (2.5 × 10⁻⁵) ÷ (9.5 × 10⁻¹³).",
          "why": "Perbandingan dua massa menunjukkan berapa kali satu massa terkandung dalam massa lainnya. Pembagian adalah operasi yang membandingkan ukuran."
        },
        {
          "move": "Bagilah koefisiennya: 2.5 ÷ 9.5 ≈ 0.263.",
          "why": "Bilangan-bilangannya dihitung terpisah dari skalanya. Setiap bagian kemudian dapat diperiksa."
        },
        {
          "move": "Kurangkan indeksnya: −5 − (−13) = 8, jadi pangkatnya adalah 10⁸.",
          "why": "Membagi pangkat berarti mengurangkan indeks. Mengurangkan indeks negatif berarti menambahkan besarnya, sehingga menghasilkan pangkat positif yang besar."
        },
        {
          "move": "Perbandingannya sekitar 0.263 × 10⁸, yang menjadi 2.63 × 10⁷ setelah satu pergeseran.",
          "why": "Koefisien harus paling sedikit 1. Kalikan dengan sepuluh dan turunkan indeksnya satu. Ukurannya tetap sama."
        }
      ],
      "answer": "sekitar 2.6 × 10⁷ kali lebih berat"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Indeks negatif membuat seluruh bilangan menjadi negatif.",
      "whyItFails": "Indeks mencatat pembagian oleh pangkat sepuluh. Indeks tidak mengatakan apa pun tentang tanda koefisien. 4.2 × 10⁻⁴ berarti 4.2 dibagi 10,000. Hasilnya 0.00042 dan bernilai positif. Tanda minus di depan, seperti pada −4.2 × 10⁴, adalah keterangan yang terpisah. Mencampuradukkan keduanya mengubah pengukuran positif yang sangat kecil menjadi negatif.",
      "correction": "Bacalah indeks sebagai petunjuk pergeseran. Indeks positif berarti bilangan dalam bentuk biasa lebih besar daripada koefisiennya. Indeks negatif berarti bilangan dalam bentuk biasa lebih kecil. Koefisien yang membawa tanda nilai, bukan indeksnya.",
      "contrast": {
        "wrong": "4.2 × 10⁻⁴ adalah bilangan negatif karena indeksnya negatif",
        "right": "4.2 × 10⁻⁴ bernilai positif dan sama dengan 0.00042; indeks negatif mencatat pembagian oleh sepuluh ribu"
      }
    },
    {
      "id": "m2",
      "belief": "Untuk mengubah kembali, hitung banyaknya angka nol yang tampak lalu tuliskan sejumlah itu angka.",
      "whyItFails": "Indeks menghitung banyak tempat yang digeser. Indeks tidak menghitung angka nol yang tampak pada koefisien. 5.08 × 10³ memiliki satu angka nol di dalam koefisiennya. Indeksnya tiga dan bentuk biasa bilangan itu adalah 5,080. Menghitung angka nol dapat menghasilkan 5,008 atau 500,800. Tempatkan angka-angka dari koefisien lalu geser titik desimalnya.",
      "correction": "Geser titik desimal satu tempat untuk setiap satuan indeks. Tulis angka-angkanya secara berurutan. Indeks menghitung pergeseran, bukan angka nol.",
      "contrast": {
        "wrong": "5.08 × 10³ memiliki satu angka nol, jadi hasilnya 5,008",
        "right": "5.08 × 10³ menggeser titik desimal tiga tempat, sehingga menghasilkan 5,080"
      }
    },
    {
      "id": "m3",
      "belief": "Perkalian dalam bentuk baku juga mengalikan pangkat sepuluhnya.",
      "whyItFails": "Mengalikan 10⁵ dengan 10⁻² menghasilkan 10³, bukan 10⁻¹⁰. Indeksnya dijumlahkan. Mengalikan pangkatnya berarti mencampuradukkan dua hukum indeks. Satu hukum menjumlahkan indeks dan hukum lain mengalikan pangkat. Koefisien dikalikan, tetapi pangkat digabungkan dengan cara menjumlahkan.",
      "correction": "Gunakan dua langkah. Kalikan koefisiennya, lalu jumlahkan indeksnya. Periksa ukurannya. Hasil kali 10⁵ dan 10⁻² seharusnya mendekati 10³.",
      "contrast": {
        "wrong": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10⁻¹⁰",
        "right": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tulis 0.00063 dalam bentuk baku.",
      "hint": "Temukan angka pertama yang bukan nol dan letakkan titik desimal setelahnya. Hitung banyak tempat titik desimal bergeser. Bilangan itu kurang dari satu, jadi tandanya mengikuti hal tersebut.",
      "answer": "6.3 × 10⁻⁴. Titik desimal bergeser empat tempat ke kanan dan bilangan itu kurang dari satu.",
      "feedback": {
        "correct": "Koefisiennya berada antara 1 dan 10. Indeksnya menghitung empat tempat. Tanda minus mencatat bahwa bilangan asalnya lebih kecil dari satu.",
        "incorrect": "Angka pertama yang bukan nol adalah 6, jadi koefisiennya 6.3. Titik desimal bergeser empat tempat dari 0.00063 ke 6.3. Bilangan asalnya kurang dari satu, jadi indeksnya negatif empat."
      }
    },
    {
      "id": "p2",
      "prompt": "Tulis 4.07 × 10³ sebagai bilangan biasa.",
      "hint": "Geser titik desimal tiga tempat ke kanan. Pertahankan urutan angka 4, 0, dan 7. Jangan menghitung angka nol di dalam koefisien.",
      "answer": "4,070",
      "feedback": {
        "correct": "Kamu telah menggeser titik desimal tiga tempat dan mempertahankan angka nol di dalam koefisien. Bilangan dalam bentuk biasa adalah 4,070, bukan 4,007.",
        "incorrect": "Indeks 3 berarti tiga tempat ke kanan: 4.07, lalu 40.7, lalu 407, lalu 4,070. Angka nol itu berada di antara 4 dan 7. Angka nol tersebut bagian dari koefisien."
      }
    },
    {
      "id": "p3",
      "prompt": "Hitung (5 × 10⁶) ÷ (2 × 10²). Berikan jawabannya dalam bentuk baku.",
      "hint": "Bagilah koefisiennya dan kurangkan indeksnya. Jika koefisiennya berada antara 1 dan 10, berhenti di situ.",
      "answer": "2.5 × 10⁴",
      "feedback": {
        "correct": "Pembagian koefisien menghasilkan 2.5 dan pengurangan indeks menghasilkan 10⁴. Jawabannya sudah dalam bentuk baku.",
        "incorrect": "Bagi 5 dengan 2 untuk memperoleh 2.5. Lalu kurangkan indeksnya: 6 − 2 = 4. Jawabannya adalah 2.5 × 10⁴, bukan 2.5 × 10³ atau 2.5 × 10⁸."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tuliskan 0.00000082 dalam bentuk baku.",
      "modelAnswer": "8.2 × 10⁻⁷",
      "marking": [
        "Menempatkan titik desimal setelah angka bukan nol pertama untuk memperoleh koefisien antara 1 dan 10.",
        "Menghitung tujuh tempat pergeseran dan menggunakan pangkat negatif karena bilangan asal kurang dari satu."
      ],
      "check": {
        "accepted": [
          "8.2 × 10⁻⁷",
          "8.2 x 10^-7",
          "8.2*10^-7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang peserta didik menuliskan 0.00036 sebagai 36 × 10⁻⁵. Jelaskan mengapa ini bukan bentuk baku. Berikan jawaban bentuk baku yang benar.",
      "modelAnswer": "Koefisien 36 tidak berada antara 1 dan 10, sehingga representasi ini bukan bentuk baku meskipun nilainya benar. Tulis ulang 36 sebagai 3.6 × 10¹ dan gabungkan pangkatnya: 3.6 × 10¹ × 10⁻⁵ = 3.6 × 10⁻⁴. Nilainya tidak berubah, tetapi koefisiennya sekarang berada dalam rentang yang disyaratkan. Ini juga menunjukkan mengapa 36 × 10⁻⁵ dan 3.6 × 10⁻⁴ adalah bilangan yang sama yang ditulis dengan dua cara.",
      "marking": [
        "Menyatakan bahwa koefisien harus paling sedikit 1 dan kurang dari 10, sehingga 36 berada di luar rentang yang diizinkan.",
        "Menulis ulang 36 sebagai 3.6 × 10¹ dan menggabungkan pangkatnya dengan benar.",
        "Memberikan 3.6 × 10⁻⁴ dan menjelaskan bahwa nilainya tidak berubah."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Hitung (2.4 × 10³) × (5 × 10⁴). Berikan jawabannya dalam bentuk baku.",
      "modelAnswer": "1.2 × 10⁸",
      "marking": [
        "Mengalikan koefisien untuk memperoleh 12 dan menjumlahkan pangkat untuk memperoleh 10⁷.",
        "Menulis ulang 12 × 10⁷ sebagai 1.2 × 10⁸ agar koefisiennya berada antara 1 dan 10."
      ],
      "check": {
        "accepted": [
          "1.2 × 10⁸",
          "1.2 x 10^8",
          "1.2*10^8"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah perusahaan penyimpanan data mengiklankan pusat data yang mampu menyimpan 8.4 × 10¹⁵ bita. Sebuah ponsel pintar menyimpan 1.28 × 10¹¹ bita. Perusahaan tersebut mengklaim pusat datanya menyimpan sekitar 10,000 kali lebih banyak data daripada ponsel tersebut. Ujilah klaim itu menggunakan bentuk baku. Nyatakan rasionya hingga dua angka penting.",
      "whyItTransfers": "Peserta didik harus memilih pembagian, bukan perkalian, mengurangkan pasangan pangkat yang keduanya tidak negatif dengan benar, lalu menafsirkan hasilnya sebagai klaim orde besaran. Situasinya baru, tetapi strukturnya sama dengan perbandingan yang digunakan dalam pelajaran: bagi koefisien, kurangkan pangkat, dan baca faktor sepuluh yang tersisa sebagai skala.",
      "answer": "Rasionya adalah (8.4 × 10¹⁵) ÷ (1.28 × 10¹¹). Koefisiennya memberikan 8.4 ÷ 1.28 = 6.5625, dan pangkatnya memberikan 10⁴, sehingga rasionya adalah 6.5625 × 10⁴, atau sekitar 6.6 × 10⁴. Itu sekitar 66,000 kali, bukan 10,000 kali. Klaim perusahaan terlalu rendah dengan faktor sekitar 6.6; dalam orde besaran, nilainya lebih dekat ke lima orde besaran daripada empat.",
      "marking": [
        "Menyiapkan pembagian dua besaran dalam bentuk baku.",
        "Membagi koefisien dan mengurangkan pangkat dengan benar untuk memperoleh 6.5625 × 10⁴.",
        "Mengubah hasilnya menjadi sekitar 66,000 dan membandingkannya dengan klaim 10,000, serta mencatat bahwa klaim itu terlalu rendah.",
        "Menyatakan rasio hingga dua angka penting sebagai 6.6 × 10⁴."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tuliskan 7,200,000 dalam bentuk baku.",
      "answer": "7.2 × 10⁶, karena titik desimal bergeser enam tempat ke kiri dari 7,200,000 menjadi 7.2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Manakah yang lebih besar, 9.1 × 10³ atau 1.2 × 10⁴? Jelaskan tanpa menjabarkan salah satu bilangan tersebut.",
      "answer": "1.2 × 10⁴ lebih besar. Pangkatnya lebih besar satu, sehingga dikalikan faktor sepuluh tambahan; 1.2 × 10⁴ = 12,000, sedangkan 9.1 × 10³ = 9,100. Pangkat menentukan lebih dahulu daripada koefisien.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hitung (8 × 10⁻³) ÷ (4 × 10⁻⁶) dan berikan jawabannya dalam bentuk baku.",
      "answer": "Bagi koefisien untuk mendapatkan 2 dan kurangkan pangkat: −3 − (−6) = 3. Jawabannya adalah 2 × 10³, yaitu 2,000.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Dapatkah kamu menuliskan bilangan besar dan kecil dalam bentuk baku serta menjelaskan tanda pangkatnya?",
    "Dapatkah kamu mengubah bilangan dari bentuk baku kembali ke bentuk biasa tanpa kehilangan angka nol?",
    "Dapatkah kamu mengalikan dan membagi bilangan dalam bentuk baku serta menyesuaikan koefisiennya?",
    "Dapatkah kamu menjumlahkan atau mengurangkan bilangan dalam bentuk baku dengan menyamakan pangkat sepuluh?",
    "Dapatkah kamu membandingkan bilangan dalam bentuk baku berdasarkan pangkatnya dan menjelaskan orde besaran?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap pangkat sepuluh dibacakan sebagai kalimat, misalnya tiga koma enam kali sepuluh pangkat enam, dan setiap pergeseran dijelaskan sebagai tempat ke kiri atau ke kanan, bukan sebagai pergeseran titik secara visual."
    },
    {
      "need": "low-vision",
      "alternative": "Notasi ditampilkan dalam teks yang diperbesar sama seperti prosa, dan pangkatnya diucapkan dalam nama yang dapat diakses sekaligus digambar sebagai superskrip sehingga tidak bergantung pada huruf kecil yang dinaikkan."
    },
    {
      "need": "dyslexia",
      "alternative": "Metode konversi disajikan sebagai tiga tindakan bernomor — temukan angka pertama, geser titiknya, hitung pergeserannya — dengan satu baris untuk setiap tindakan, bukan paragraf yang padat."
    },
    {
      "need": "motor",
      "alternative": "Semua jawaban diketik; tidak perlu menyeret titik desimal atau menggunakan penggeser interaktif."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, butir latihan, perintah penilaian, dan transfer pusat data merupakan karya asli OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan materi dikutip dari konten mata pelajaran matematika GCSE yang telah diterbitkan untuk bentuk baku.",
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

export const INDONESIAN_TITLE = "Bentuk standar";
