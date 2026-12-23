import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Faktor, kelipatan, dan bilangan prima
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "factors-primes",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: bilangan prima, faktor, kelipatan, faktor persekutuan, kelipatan persekutuan, KPK, KPK dan faktorisasi prima",
    "level": "Tahap Kunci 2 hingga Tahap Kunci 3",
    "note": "Ungkapan obyektif terhadap konten subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tentukan apakah angka adalah faktor atau ganda. Cari semua pasangan faktor dari bilangan bulat.",
      "evidence": "Pelajar mencantumkan 1 × 36, 2 × 18, 3 × 12, 4 × 9 dan 6 × 6 untuk 36, dan menjelaskan bahwa 36 adalah kelipatan 6 sementara 6 adalah faktor 36."
    },
    {
      "statement": "Tuliskan bilangan bulat sebagai hasil dari faktor prima. Gunakan notasi indeks untuk pengulangan.",
      "evidence": "Pelajar memecah 36 menjadi 2 × 2 × 3 × 3 dan menuliskan hasil yang sama dengan 2² × 3², mengatakan bahwa setiap faktor yang tersisa adalah prima."
    },
    {
      "statement": "Temukan faktor umum tertinggi (HCF) dan ganda umum terendah (LCM) dari faktor prima.",
      "evidence": "Pelajar menggunakan 24 = 2³ × 3 dan 36 = 2² × 3² untuk mendapatkan HCF = 2² × 3 = 12 dan LCM = 2³ × 3² = 72, dan menjelaskan pangkat yang dipilih dalam setiap kasus."
    },
    {
      "statement": "Jelaskan mengapa bilangan yang lebih besar dari 1 hanya memiliki satu faktorisasi prima.",
      "evidence": "Pelajar mengatakan bahwa memecah komposit menjadi faktor yang lebih kecil harus berhenti pada bilangan prima, dan bahwa dua produk prima yang berbeda untuk jumlah yang sama akan bertentangan dengan fakta bahwa bilangan prima tidak dapat dibangun dari bilangan prima lainnya."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "multiplication",
      "division"
    ],
    "check": [
      {
        "id": "f1",
        "question": "Apa artinya 7 × 8, dan apa jawabannya?",
        "answer": "Tujuh kelompok delapan, atau delapan kelompok tujuh; keduanya memberikan 56.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "f2",
        "question": "Pertanyaan apa yang menjawab 56 ÷ 7?",
        "answer": "Berapa banyak kelompok 7 yang cocok dengan 56, yang merupakan 8; itu juga membagi 56 menjadi 7 bagian yang sama dengan 8.",
        "targets": [
          "division"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah tile memiliki 36 ubin persegi. Dia ingin persegi panjang tanpa celah. Dia dapat membuat 1 baris 36. Dia dapat membuat 2 baris 18. Dia juga dapat membuat 3 baris 12. atau 4 baris 9. atau 6 baris 6. 36 ubin yang sama memberikan persegi panjang yang berbeda. Setiap adalah pasangan faktor. Jumlah ubin tidak pernah berubah.",
    "why": "Faktor dan perkalian adalah dua arah dari satu fakta perkalian. 6 × 6 = 36. Jadi 6 adalah faktor 36. Dan 36 adalah ganda dari 6. Setelah Anda melihat kedua arah, HCF dan LCM bukan aturan baru. Mereka bertanya faktor prima mana dua angka berbagi. Dan bilangan prima mana yang diperlukan untuk membangun keduanya."
  },
  "explanation": [
    {
      "heading": "Faktor A dibagi, ganda dibuat dengan perkalian",
      "paragraphs": [
        "Faktor dari bilangan bulat membagi dengan tepat. Tidak ada sisa. Faktor 36 adalah 1, 2, 3, 4, 6, 9, 12, 18 dan 36. Mereka datang dalam pasangan. Fakta pembagian dan fakta perkalian menggambarkan hubungan yang sama. 4 × 9 = 36, jadi 4 dan 9 adalah kedua faktor. Mulai dengan 1 × 36. Kemudian 2 × 18. Kemudian 3 × 12, 4 × 9 dan 6 × 6. pasangan 6 × 6 muncul sekali. Kedua faktor adalah jumlah yang sama.",
        "Sebuah kelipatan 6 adalah 6 kali bilangan bulat. kelipatan adalah 6, 12, 18, 24, 30 dan sebagainya, selamanya. 36 adalah kelipatan 6, karena 6 × 6 = 36. Dan 6 adalah faktor 36. Kedua kata ini tidak sama. Sebuah angka adalah faktor 36 hanya jika membagi 36 persis. Ini adalah kelipatan 6 hanya jika 6 membagi itu persis. Jadi 'apakah 9 adalah kelipatan 36?' adalah pertanyaan yang berbeda. Jawaban untuk itu salah. 'Apakah 9 adalah faktor 36?' adalah benar.",
        "Setiap bilangan bulat yang lebih besar dari 1 memiliki setidaknya dua faktor. Mereka adalah 1 dan bilangan itu sendiri. Sebuah bilangan prima memiliki dua faktor tersebut. Tidak ada yang lain. 2, 3, 5, 7, 11 dan 13 adalah bilangan prima. 1 bukan bilangan prima, karena hanya memiliki satu faktor. 4 bukan bilangan prima, sebab 2 × 2 = 4 menambahkan faktor ketiga. 9 bukan bilangan prima, kerana 3 × 3 = 9."
      ]
    },
    {
      "heading": "Faktorisasi prima memecah bilangan menjadi bilangan prima",
      "paragraphs": [
        "Sebuah pohon faktor dimulai dengan angka. Anda membagi itu menjadi pasangan faktor. Kemudian Anda membagi setiap faktor komposit lagi. Anda berhenti ketika hanya tersisa bilangan prima. Untuk 36: dibagi menjadi 4 × 9. Pembagian 4 menjadi 2 × 2. Pembagian 9 menjadi 3 × 3. Daunnya adalah 2, 2, 3 dan 3. Jadi 36 = 2 × 2 × 3 × 3. Pembagian pertama yang berbeda memberikan daun yang sama. Cobalah 6 × 6. 6 = 2 × 3.",
        "Notasi indeks menghitung faktor berulang. 2 × 2 × 3 × 3 = 2² × 3². Indeks bukanlah dekorasi. Ini bukan angka yang berbeda. Ini adalah cara singkat untuk menulis perkalian berulang. Ini adalah ide yang sama dengan 4³, yang berarti 4 × 4 × 4. Faktorisasi prima hanya selesai ketika setiap faktor adalah prima. 2 × 2 x 9 tidak selesai, karena 9 adalah komposit. 3 × 12 tidak selesai, karena 12 adalah komposit.",
        "Unikitas adalah mesin yang tenang dari topik ini. Misalkan 36 memiliki dua set bilangan prima yang benar-benar berbeda. Pembagi bilangan prima yang dibagi. Anda akan memiliki dua produk yang berbeda sama dengan jumlah yang sama. Dan tidak ada bilangan prima yang akan tersisa bersama. Itu tidak mungkin, karena bilangan prima tidak dapat dibagi menjadi bilangan prima lainnya. Jadi pohon faktor dapat memulai berbagai cara. Itu selalu berakhir dengan bilangan prima yang sama. Itu juga mengapa Anda dapat membaca HCF dan LCM dari faktorisasi prima sekali. Anda tidak perlu mencantumkan setiap faktor."
      ]
    },
    {
      "heading": "HCF mengambil bilangan prima bersama, LCM mengambil pangkat tertinggi",
      "paragraphs": [
        "Tuliskan kedua bilangan sebagai produk prima. Perurutkan bilangan prima. Ambil 24 dan 36. Untuk 24: 2 × 2 × 2 × 3 = 2³ × 3. Untuk 36: 2 × 2 × 4 × 3 = 2² × 3². Faktor umum hanya dapat menggunakan bilangan prima di kedua daftar. Tidak dapat menggunakan lebih banyak salinan dari bilangan dengan lebih sedikit. bilangan prima yang dibagi adalah dua 2 dan satu 3. Jadi faktor umum tertinggi (HCF) adalah 2² × 3 = 12. HCF adalah bilangan terbesar yang membagi kedua 24 dan 36 dengan tepat.",
        "Untuk membangun 24 Anda perlu tiga 2 dan satu 3. Untuk membangun 36 Anda perlu dua 2 dan dua 3s. Ambil pangkat tertinggi dari setiap bilangan prima. Itu memberikan 2³ × 3² = 8 × 9 = 72. Itu adalah bilangan biasa terendah (LCM). LCM adalah bilangan terkecil kedua 24 dan 36 dibagi menjadi. Produk 24 × 36 = 864 juga adalah bilangan biasa. Tapi memiliki salinan tambahan dari bilangan prima yang dibagi. Jadi itu bukan yang terendah.",
        "Untuk dua angka, HCF × LCM = hasil dari angka. Di sini 12 × 72 = 864 = 24 × 36. Identitas itu adalah cek. Ini bukan metode untuk menghafal. Ini bekerja karena HCF menyimpan bilangan prima yang dibagikan. LCM menyimpan setiap bilangan prima pada pangkat tertinggi. Antara mereka, setiap bilangan prima dihitung seseringnya. Identitas tidak bekerja untuk tiga angka. Itulah sebabnya metode faktor prima adalah yang dapat diandalkan."
      ]
    },
    {
      "heading": "Konteks mengatakan pertanyaan faktor atau pertanyaan ganda",
      "paragraphs": [
        "Paket kotak yang sama dari dua jumlah adalah pertanyaan faktor. Angka dalam setiap kotak harus membagi kedua jumlah. 'Sebesar mungkin' meminta HCF. Dua peristiwa yang berulang dan bertemu lagi adalah pertanyaan ganda. Peranti harus beberapa dari kedua interval. 'Next together' meminta LCM. Aritmatika dapat sama. Keputusan adalah konsep.",
        "Cek selalu sama. jawaban HCF harus membagi kedua angka. Tidak harus lebih besar dari keduanya. jawaban LCM harus setidaknya sebesar keduanya. Dan kedua angka harus membagi itu. Satu siswa menulis 864 untuk LCM dari 24 dan 36. Itu adalah kelipatan umum, bukan yang terendah. Yang lain menulis 6 untuk HCF. Itu adalah faktor umum, bukan yang tertinggi. Kata 'tinggi' dan 'terendah' bekerja nyata. Jawaban yang hanya memenuhi kondisi yang lebih lemah tidak selesai."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Daftar itu menunjukkan pasangan faktor 36 yang hasil kalinya 36. Pasangan berhenti di 6 × 6 karena faktor yang lebih besar akan mengulang pasangan yang sama.",
      "notation": "1 × 36 = 36\n2 × 18 = 36\n3 × 12 = 36\n4 × 9 = 36\n6 × 6 = 36",
      "caption": "1 × 36, 2 × 18, 3 × 12, 4 × 9, dan 6 × 6 semuanya bernilai 36. Pasangan 6 × 6 hanya muncul sekali karena kedua faktornya sama.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0,
          "max": 12,
          "marks": [
            {
              "value": 3,
              "label": "3"
            },
            {
              "value": 6,
              "label": "6"
            },
            {
              "value": 9,
              "label": "9"
            },
            {
              "value": 12,
              "label": "12"
            }
          ]
        },
        "caption": "Kelipatan 3 adalah 3, 6, 9, dan 12; di antaranya 6 dan 12 juga kelipatan 2. Garis bilangan menunjukkan setiap kelipatan sekaligus."
      }
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Model luas menunjukkan persegi panjang berukuran 4 kali 9 berisi 36 kotak. Persegi panjang 9 kali 4 adalah pasangan faktor yang sama dengan urutan berbeda.",
      "notation": "4 × 9 = 36",
      "caption": "Luas persegi panjang adalah hasil kali kedua sisinya. Setiap pasangan faktor 36 membentuk persegi panjang dengan luas yang sama."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Pohon faktor memecah 36 menjadi 4 × 9, lalu 4 = 2² dan 9 = 3². Persamaan menunjukkan 36 = 2 × 2 × 3 × 3 = 2² × 3², yaitu dua kuadrat dikali tiga kuadrat.",
      "notation": "36 = 4 × 9\n4 = 2 × 2\n9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²",
      "caption": "Pohon faktor selesai ketika semua daunnya bilangan prima. Jika mulai dari 6 × 6, hasil akhirnya tetap 2 × 2 × 3 × 3."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "LCM(6, 8) adalah kelipatan persekutuan terkecil dari 6 dan 8, yaitu 24, tanpa satuan. Garis bilangan menunjukkan kelipatan 6 dan kelipatan 8; titik pertama yang sama ada di 24.",
      "notation": "6: 6, 12, 18, 24, 30, ...\n8: 8, 16, 24, 32, ...\nLCM(6, 8) = 24",
      "caption": "Kelipatan 6 adalah 6, 12, 18, 24, dan seterusnya; kelipatan 8 adalah 8, 16, 24, 32, dan seterusnya. 24 adalah bilangan pertama yang muncul di kedua daftar."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tulis 36 sebagai hasil dari faktor prima, kemudian dalam bentuk indeks.",
      "steps": [
        {
          "move": "Pembagian 36 menjadi pasangan faktor: 4 × 9.",
          "why": "Setiap pasangan faktor adalah awal yang valid. Metode tidak membutuhkan pembagian yang paling cerdas."
        },
        {
          "move": "Pisahkan 4 menjadi 2 × 2. Pisah 9 menjadi 3 × 3.",
          "why": "4 dan 9 adalah komposit. masing-masing harus dipecah lebih lanjut. 2 dan 3 adalah prima, sehingga mereka tidak dapat dibagi."
        },
        {
          "move": "Mengumpulkan daun utama: 2 × 2 × 3 × 3. Jadi 36 = 2² × 3².",
          "why": "Indeks menghitung berapa kali setiap prime muncul. ada dua 2 dan dua 3s. jadi kedua indeks adalah 2."
        }
      ],
      "answer": "36 = 2 × 2 × 3 × 3 = 2² × 3²"
    },
    {
      "id": "w2",
      "prompt": "Temukan HCF dan LCM dari 24 dan 36.",
      "steps": [
        {
          "move": "Tuliskan keduanya sebagai produk utama. 24 = 2³ × 3. Dan 36 = 2² × 3².",
          "why": "Faktorisasi prima adalah bahasa umum. Dalam hal ini, dua angka dapat dibandingkan."
        },
        {
          "move": "Untuk HCF, ambil bilangan prima yang dibagi pada pangkat yang lebih rendah. Itu memberi 2² × 3 = 12.",
          "why": "Faktor umum tidak dapat menggunakan bilangan prima yang hilang dari satu angka. Tidak dapat menggunakan lebih banyak salinan dari bilangan dengan lebih sedikit. Daya yang lebih rendah adalah jumlah yang paling besar dibagi."
        },
        {
          "move": "Untuk LCM, ambil setiap prime pada pangkat tertinggi. yang menghasilkan 2³ × 3² = 8 × 9 = 72.",
          "why": "Sebuah kelipatan umum harus memiliki bilangan prima yang cukup untuk membangun setiap bilangan."
        },
        {
          "move": "Periksa: 12 × 72 = 864 = 24 × 36.",
          "why": "Untuk dua angka, HCF dikalikan LCM sama dengan produk. cek menangkap pangkat yang salah sebelum Anda menggunakan jawaban."
        }
      ],
      "answer": "HCF = 12; LCM = 72"
    },
    {
      "id": "w3",
      "prompt": "Pada pukul 09:00 dua lonceng berdering bersama. Satu berdering setiap 18 menit dan yang lain setiap 24 menit. Kapan mereka berdering bersama berikutnya?",
      "steps": [
        {
          "move": "Tunggu harus dikalikan dari 18 dan 24.",
          "why": "Kunci pertama berdering pada kelipatan 18 menit setelah sembilan. Kunci kedua berdering pada kelipat 24. Mereka hanya bertemu pada angka kedua daftar mencapai."
        },
        {
          "move": "LCM(18, 24). 18 = 2 × 3² dan 24 = 2³ × 3. Jadi LCM adalah 2³ × 3² = 72.",
          "why": "Pangkat tertinggi dari 2 adalah 2³. Pangkat tertinggi 3 adalah 3². Pangkat rendah tidak akan membangun salah satu dari angka."
        },
        {
          "move": "Tambahkan 72 menit ke 09:00. Waktu berikutnya adalah 10:12.",
          "why": "LCM adalah menunggu dalam beberapa menit. Ini bukan waktu jam. 60 menit membawa jam ke 10."
        }
      ],
      "answer": "10:12"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "1 adalah bilangan prima, karena tidak memiliki faktor lain selain 1 dan dirinya sendiri.",
      "whyItFails": "A prime memiliki dua faktor yang berbeda. Mereka adalah 1 dan angka itu sendiri. Untuk 1, itu adalah faktor yang sama. Jadi 1 memiliki satu faktor, bukan dua. Mengobati 1 sebagai prime juga melanggar keunikan. 36 kemudian bisa menjadi 2² × 3². atau 1 × 2² × 3². atau 1 × 1 × 2² × 3². Faktorisasi tidak akan lagi unik.",
      "correction": "Bilangan prima dimulai pada 2. Bilangan prima memiliki dua faktor yang berbeda, 1 dan dirinya sendiri. 1 bukan bilangan prima dan bukan komposit.",
      "contrast": {
        "wrong": "1 adalah prima karena tidak ada yang membagi",
        "right": "2, 3, 5, 7, 11, ... adalah prima; 1 bukan prima"
      }
    },
    {
      "id": "m2",
      "belief": "9 adalah kelipatan 36 karena 36 lebih besar dari 9.",
      "whyItFails": "Karena jumlahnya lebih kecil, maka jumlahnya tidak menjadi ganda. Karakter ganda 36 adalah 36 kali bilangan bulat. Itu adalah 36, 72, 108 dan sebagainya. Semua jumlahnya setidaknya 36. 9 adalah faktor 36, karena 9 × 4 = 36.",
      "correction": "Tanyakan angka mana yang dikalikan. 9 × 4 = 36 membuat 9 menjadi faktor 36. Dan 36 adalah kelipatan 9.",
      "contrast": {
        "wrong": "9 adalah kelipatan 36",
        "right": "9 adalah faktor 36; 36 adalah kelipatan 9"
      }
    },
    {
      "id": "m3",
      "belief": "HCF dari 24 dan 36 adalah 6 karena 6 adalah faktor umum.",
      "whyItFails": "6 memang membagi kedua angka. Jadi itu adalah faktor umum. Tapi pertanyaan meminta faktor umum tertinggi. 12 juga membagi keduanya: 24 ÷ 12 = 2 dan 36 ÷ 12 = 3. Dan 12 lebih besar dari 6. Jadi 6 tidak bisa menjadi faktor tertinggi. Berhenti pada faktor umum pertama adalah pencarian yang belum selesai.",
      "correction": "Gunakan faktorisasi prima: 24 = 2³ × 3 dan 36 = 2² × 3². Ambil bilangan prima yang dibagi pada pangkat bawah mereka. Itu memberi 2² × 3 = 12. Periksa bahwa 12 membagi keduanya. Dan periksa bahwa tidak ada faktor umum yang lebih besar.",
      "contrast": {
        "wrong": "HCF(24, 36) = 6 karena keduanya genap dan habis dibagi dengan 6",
        "right": "HCF(24, 36) = 12 = 2² × 3"
      }
    },
    {
      "id": "m4",
      "belief": "LCM dari 24 dan 36 adalah 864 karena 24 × 36 = 864.",
      "whyItFails": "864 adalah kelipatan umum. Kedua 24 dan 36 membagi. Tapi itu tidak terendah. Produk selalu memiliki salinan tambahan dari bilangan prima yang dibagi. Di sini 24 × 36 menghitung dibagi 2² × 3 dua kali. LCM membutuhkan setiap bilangan prima hanya pada pangkat tertinggi.",
      "correction": "Ambil pangkat tertinggi dari setiap present prime: 2³ × 3² = 72. Periksa bahwa 72 ÷ 24 = 3 dan 72 ÷ 36 = 2. Produk adalah batas atas.",
      "contrast": {
        "wrong": "LCM(24, 36) = 24 × 36 = 864",
        "right": "LCM(24, 36) = 2³ × 3² = 72"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Daftarkan semua pasangan faktor 40.",
      "hint": "Mulailah dengan 1 × 40 dan bekerja ke atas. Hentikan ketika faktor yang Anda uji akan mengulangi pasangan yang sudah Anda miliki.",
      "answer": "1 × 40, 2 × 20, 4 × 10 dan 5 × 8. Calon berikutnya adalah 8, yang akan mengulangi 5 × 8.",
      "feedback": {
        "correct": "Pasangan-pasangan itu selesai dan pencarian berhenti di batas akar persegi, di mana pasangan mulai mengulangi.",
        "incorrect": "Uji setiap bilangan bulat dari 1 ke atas: 1 × 40, 2 × 20, 3 tidak membagi 40, 4 × 10, 5 × 8, dan 6, 7 tidak membagi 40. Pasangan 8 × 5 mengulangi 5 × 8, jadi daftar lengkap."
      }
    },
    {
      "id": "p2",
      "prompt": "Tulis 60 sebagai hasil dari faktor prima dalam bentuk indeks.",
      "hint": "Mulailah dengan 6 × 10, lalu pecah kedua faktor menjadi bilangan prima.",
      "answer": "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5",
      "feedback": {
        "correct": "Setiap faktor kiri adalah prime, dan 2 yang berulang ditulis dengan indeks.",
        "incorrect": "6 × 10 = (2 × 3) × (2 × 5) = 2 × 2 × 3 × 5. Dua 2s membuat 2², dan 3 dan 5 masing-masing muncul sekali, jadi 60 = 2² × 3 × 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Temukan HCF dan LCM dari 18 dan 30.",
      "hint": "18 = 2 × 3² dan 30 = 2 × 3 × 5. Untuk HCF ambil bilangan prima yang dibagi pada pangkat yang lebih rendah; untuk LCM ambil setiap bilangan prima pada pangkat tertinggi.",
      "answer": "HCF = 6; LCM = 90",
      "feedback": {
        "correct": "HCF menggunakan 2 × 3, dan LCM menggunakan 2 × 3² × 5; kedua cek membagi dengan benar.",
        "incorrect": "bilangan prima yang dibagi adalah satu 2 dan satu 3, jadi HCF = 6. LCM membutuhkan pangkat tertinggi dari setiap bilangan prima: 2 × 3² × 5 = 90. Periksa 90 ÷ 18 = 5 dan 90 ÷ 30 = 3."
      }
    },
    {
      "id": "p4",
      "prompt": "Seorang guru memiliki 24 kepala dan 36 pensil. Mereka dibagi menjadi paket yang sama tanpa ada barang yang tersisa, setiap paket berisi hanya satu jenis item dan setiap paket memiliki jumlah item yang sama.",
      "hint": "Jumlah dalam setiap kemasan harus dibagi menjadi 24 dan 36. \"Yang terbesar\" berarti HCF.",
      "answer": "12 barang per kemasan, karena HCF ((24, 36) = 12; yang membuat 2 paket rule dan 3 paket pensil.",
      "feedback": {
        "correct": "Konteks dibaca sebagai pertanyaan faktor umum dan faktor HIGHEST dipilih, bukan hanya faktor umum.",
        "incorrect": "Ukuran kemasan harus dibagi 24 dan 36, jadi itu adalah faktor umum. Faktor umum terbesar adalah 12: 24 ÷ 12 = 2 dan 36 ÷ 12 = 3, tanpa sisa. 6 adalah faktor umum tetapi tidak terbesar, jadi tidak menggunakan paket terbesar yang mungkin."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tulis 36 sebagai hasil dari faktor prima. Jangan menggunakan notasi indeks.",
      "modelAnswer": "2 × 2 × 3 × 3",
      "marking": [
        "Semua empat faktor adalah prima; tidak ada faktor komposit yang tersisa.",
        "Empat faktor dikalikan menjadi 36. Kedua kondisi diperlukan untuk tanda tunggal."
      ],
      "check": {
        "accepted": [
          "2 × 2 × 3 × 3",
          "2*2*3*3",
          "2 x 2 x 3 x 3",
          "2x2x3x3",
          "2, 2, 3, 3"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Tulis 36 sebagai hasil dari faktor prima. Gunakan bentuk indeks, dengan indeks yang ditingkatkan untuk pengulangan.",
      "modelAnswer": "2² × 3²",
      "marking": [
        "Menulis dua 2 berulang dan dua 3 berulang menggunakan indeks, bukan sebagai empat faktor terpisah.",
        "Ekspresi ini persis 2² × 3² dan masih sama dengan 36. Kedua kondisi diperlukan untuk tanda tunggal."
      ],
      "check": {
        "accepted": [
          "2^2 × 3^2",
          "2^2*3^2",
          "2^2 x 3^2",
          "2^2x3^2",
          "2² × 3²",
          "2²*3²",
          "2²x3²"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Isi tabel dengan satu jawaban yang benar di setiap baris.",
      "modelAnswer": "Faktor 36 lebih besar dari 10: 12 (18 dan 36 juga benar).",
      "marking": [
        "Memilih angka yang membagi 36 dengan tepat dan lebih besar dari 10 (1 tanda).",
        "Memilih angka yang 7 kali bilangan bulat dan berada di antara 20 dan 30 (1 tanda)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tuliskan faktor 36 yang lebih besar dari 10.",
            "marks": 1,
            "answer": 0,
            "response": "table",
            "table": {
              "columns": [
                "Jawabanmu"
              ],
              "rows": [
                {
                  "label": "Faktor A 36 lebih besar dari 10",
                  "cells": [
                    {
                      "answer": 12,
                      "accepted": [
                        "18",
                        "36"
                      ]
                    }
                  ]
                }
              ]
            },
            "explanation": "Faktor 36 harus membagi 36 dengan tepat: 12 × 3 = 36, 18 × 2 = 36 dan 36 × 1 = 36, jadi 12, 18 atau 36 semua bekerja. 9 adalah di bawah 10, dan 8 tidak membagi 36 dengan persis karena 36 ÷ 8 meninggalkan sisa dari 4."
          },
          {
            "id": "b",
            "prompt": "Tuliskan kelipatan 7 yang antara 20 dan 30.",
            "marks": 1,
            "answer": 0,
            "response": "table",
            "table": {
              "columns": [
                "Jawabanmu"
              ],
              "rows": [
                {
                  "label": "A kelipatan 7 antara 20 dan 30",
                  "cells": [
                    {
                      "answer": 21,
                      "accepted": [
                        "28"
                      ]
                    }
                  ]
                }
              ]
            },
            "explanation": "Karakter ganda dari 7 adalah 7 kali bilangan bulat: 7, 14, 21, 28, 35, ... Antara 20 dan 30 satu-satunya kelipatan adalah 21 (7 × 3) dan 28 (7 × 4). 24 bukanlah kelipatan dari 7, dan 14 adalah di bawah 20."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Tuliskan semua faktor umum dari 9 dan 12.",
      "modelAnswer": "1 dan 3",
      "marking": [
        "Berikan 1 dan 3.",
        "Tidak termasuk angka yang gagal membagi 9 atau 12; kedua kondisi diperlukan untuk tanda tunggal."
      ],
      "check": {
        "accepted": [
          "1 and 3",
          "1, 3",
          "1,3",
          "3 and 1",
          "1 and 3 only"
        ]
      }
    },
    {
      "id": "a5",
      "kind": "structured",
      "prompt": "Untuk angka 9 dan 12, periksa HCF dan LCM.",
      "modelAnswer": "HCF = 3 dan LCM = 36, karena 3 adalah faktor berbagi terbesar dan 36 adalah multipel pertama yang dibagikan.",
      "marking": [
        "HCF adalah angka terbesar yang membagi 9 dan 12 (1 tanda).",
        "LCM adalah angka terkecil yang dibagi menjadi 9 dan 12 menjadi (1 tanda)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tentukan faktor umum tertinggi (HCF) dari 9 dan 12.",
            "marks": 1,
            "answer": 3,
            "explanation": "Faktor 9 adalah 1, 3 dan 9; faktor 12 adalah 1, 2, 3, 4, 6 dan 12. Faktor bersama adalah 1 dan 3, dan yang tertinggi adalah 3. Jadi HCF ((9, 12) = 3."
          },
          {
            "id": "b",
            "prompt": "Tentukan kelipatan umum terendah (LCM) dari 9 dan 12.",
            "marks": 1,
            "answer": 36,
            "explanation": "Karakter utama dari 9 adalah 9, 18, 27, 36, ... dan karakter utama dari 12 adalah 12, 24, 36, ... Angka pertama dalam kedua daftar adalah 36, jadi LCM(9, 12) = 36."
          }
        ]
      }
    },
    {
      "id": "a6",
      "kind": "structured",
      "prompt": "Temukan HCF dan LCM dari 24 dan 36. Gunakan faktorisasi prima.",
      "modelAnswer": "24 = 2³ × 3 36 = 2² × 3² HCF = 2² × 3 = 12 LCM = 2³ × 3² = 72",
      "marking": [
        "HCF adalah hasil dari bilangan prima yang dibagi pada pangkat rendah (1 tanda).",
        "LCM adalah produk dari setiap prime pada pangkat tertinggi (1 poin)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Perbaiki HCF dari 24 dan 36.",
            "marks": 1,
            "answer": 12,
            "explanation": "24 = 2 × 2 × 2 × 3 dan 36 = 2 × 2 x 3 × 3. bilangan prima yang dibagi adalah dua 2s dan satu 3, jadi HCF adalah 2 × 2 ×3 = 12. Periksa: 24 ÷ 12 = 2 dan 36 ÷ 12 = 3."
          },
          {
            "id": "b",
            "prompt": "Perbaiki LCM dari 24 dan 36.",
            "marks": 1,
            "answer": 72,
            "explanation": "Ambil setiap bilangan prima pada pangkat tertinggi: 2³ × 3² = 8 × 9 = 72. Cek: 72 ÷ 24 = 3 dan 72 ÷ 36 = 2. Hasil 24 × 36 = 864 adalah kelipatan umum, tetapi tidak terendah karena menghitung bilangan prima yang dibagi dua kali."
          }
        ]
      }
    },
    {
      "id": "a7",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa bilangan bulat di atas 1 hanya memiliki satu faktorisasi prima. Katakan mengapa urutan faktor tidak menghitung. Gunakan 36 = 2² × 3² sebagai contoh.",
      "modelAnswer": "Bilangan komposit dapat dipecah menjadi faktor-faktor yang lebih kecil sampai setiap faktor menjadi bilangan prima; proses itu harus berhenti karena faktornya makin kecil dan tidak dapat turun di bawah 2. Jika 36 memiliki faktorisasi prima yang berbeda, membagi keluar bilangan prima yang dimiliki kedua hasil kali akan meninggalkan dua hasil kali prima yang berbeda yang sama dengan bilangan yang sama tanpa faktor prima bersama. Itu tidak mungkin: sebuah bilangan prima tidak dapat dibangun dengan mengalikan bilangan prima lain, jadi hasil kali yang tersisa harus sama. Jadi bilangan prima dalam 2² × 3² adalah satu-satunya bilangan prima yang hasil kalinya 36; mengubah urutannya tidak mengubah hasil kalinya.",
      "marking": [
        "Menjelaskan bahwa faktorisasi berulang harus berakhir dengan bilangan prima (1 poin).",
        "Menjelaskan mengapa dua produk prima yang berbeda tidak dapat mewakili angka yang sama, atau menggunakan argumen pembagian prima untuk 36 (1 tanda)."
      ]
    },
    {
      "id": "a8",
      "kind": "constructed-response",
      "prompt": "Dua peristiwa berulang setiap 15 menit dan setiap 20 menit, dimulai bersama pada 08:00. Seorang siswa mengatakan kebetulan berikutnya pada 08:35 karena 15 + 20 = 35. Jelaskan mengapa 35 bukan kelipatan umum. Beri tiga kelipatan umum pertama dari 15 dan 20.",
      "modelAnswer": "Dalam jadwal 15 menit ada 15, 30, 45, 60, 75, 90; jadwal 20 menit ada 20, 40, 60, 80, 100. 35 muncul dalam kedua acara, jadi tidak bisa menjadi waktu ketika kedua peristiwa terjadi. Tiga kali ganda umum pertama adalah 60, 120 dan 180 menit, yang adalah 09:00, 10:00 dan 11:00.",
      "marking": [
        "menyatakan bahwa beberapa umum harus menjadi beberapa dari kedua angka, dan 35 tidak.",
        "Daftar jadwal atau perkalian untuk menunjukkan 35 tidak ada.",
        "Berikan 60, 120 dan 180 sebagai tiga kelipatan umum pertama."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah sekolah membeli 48 pena merah dan 60 pena biru. Pen-pen dikemas dalam kotak yang sama. Setiap kotak berisi pena hanya satu warna, setiap kotak memiliki jumlah pena yang sama, dan tidak ada pena yang tersisa. Berapa jumlah pena yang paling besar setiap kotak dapat berisi, dan berapa banyak kotak yang dibutuhkan?",
      "whyItTransfers": "Siswa harus memutuskan bahwa ukuran kotak adalah faktor umum dari 48 dan 60, pilih yang terbesar, dan kemudian membagi kedua jumlah untuk mendapatkan jumlah kotak.",
      "answer": "12 pens per kotak. 48 ÷ 12 = 4 kotak pens merah dan 60 ÷ 12 = 5 kotak pens biru, jadi 9 kotak total. HCF adalah 12; 6 adalah faktor umum tetapi tidak terbesar, jadi akan membutuhkan lebih banyak kotak daripada yang diperlukan.",
      "marking": [
        "Mengakui ukuran kotak sebagai faktor umum dan memilih HCF.",
        "Berikan 12 pena per kotak.",
        "Pembagian kedua kuantitas dengan 12 dan memberikan 9 kotak total."
      ]
    },
    {
      "id": "t2",
      "prompt": "Dua bus meninggalkan stasiun setiap 15 menit dan setiap 20 menit. Mereka pergi bersama pada 08:00. Kapan mereka akan pergi bersama berikutnya, dan mengapa jawabannya tidak 35 menit kemudian?",
      "whyItTransfers": "Situasi ini adalah pertanyaan umum-multiple, tetapi langkah yang salah yang menggoda adalah menambahkan interval. Pelajar harus menjelaskan mengapa penjumlahan tidak memodelkan dua jadwal berulang independen.",
      "answer": "Pada pukul 09:00, karena LCM ((15, 20) = 60 menit. Bus pertama berangkat pada pukul 08:15, 08:30, 08:45 dan 09:00; yang kedua pada pukul 08:20, 08:40 dan 09:00. Perangkat umum pertama setelah pukul 08:00 adalah 09:00. Menambahkan 15 + 20 = 35 sama sekali tidak menggambarkan keberangkatan: pada pukul 08:35 tidak ada bus yang berangkat, dan bus-bus tersebut telah melakukan dua dan satu perjalanan masing-masing. 35 adalah jumlah satu interval dari masing-masing jadwal, bukan waktu yang muncul dalam kedua jadwal.",
      "marking": [
        "Berhasil 09:00 atau 60 menit setelah 08:00.",
        "Menggunakan LCM bukan jumlah.",
        "Menjelaskan bahwa 35 bukan keberangkatan yang biasa: pada 08:35 tidak ada bus yang berangkat, dan kedua jadwal belum memenuhi."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Daftarkan pasangan faktor dari 28.",
      "answer": "1 × 28, 2 × 14 dan 4 × 7.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tulis 45 sebagai hasil dari faktor prima dalam bentuk indeks.",
      "answer": "45 = 3 × 3 × 5 = 3² × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Temukan HCF dan LCM dari 16 dan 24. Periksa jawaban Anda dengan HCF × LCM = 16 × 24.",
      "answer": "16 = 2⁴ dan 24 = 2³ × 3, jadi HCF = 2³ = 8 dan LCM = 2⁴ × 3 = 48. Periksa: 8 × 48 = 384 = 16 × 24.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Sebuah toko memiliki 30 buku catatan dan 42 folder. Mereka dikemas dalam kotak yang sama tanpa ada barang yang tersisa dan hanya satu jenis barang dalam setiap kotak.",
      "answer": "6, karena HCF(30, 42) = 6. 30 ÷ 6 = 5 kotak dan 42 ÷ 6 = 7 kotak, jadi total 12 kotak.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Faktor membagi bilangan dengan tepat.",
    "Sebuah bilangan prima memiliki dua faktor yang berbeda, 1 dan dirinya sendiri. 1 bukan bilangan prima.",
    "Faktorisasi prima memecah bilangan sampai setiap faktor adalah prima. Notasi indeks menghitung bilangan prima berulang.",
    "HCF menggunakan bilangan prima bersama pada pangkat bawah. LCM menggunakan setiap bilangan prima pada pangkat tertinggi.",
    "Kontext menentukan. Kelompok yang sama menggunakan HCF. Ulangi peristiwa yang bertemu lagi menggunakan LCM."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Pohon faktor ditulis sebagai urutan garis perkalian, sehingga struktur dibaca dalam urutan daripada menyimpulkan dari gambar."
    },
    {
      "need": "dyslexia",
      "alternative": "Metode HCF dan LCM dipisahkan menjadi dua blok berlabel, dan bilangan prima yang dibagi tercantum sebelum perkalian, sehingga kedua prosedur tidak dicampur dalam satu paragraf."
    },
    {
      "need": "motor",
      "alternative": "Faktor dan jawaban ganda dapat ditik sebagai digit atau sebagai produk dengan ruang; bentuk yang diterima mencakup × dan * sehingga keyboard tidak memutuskan tanda."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Semua penjelasan, contoh, latihan, dan butir penilaian dalam pelajaran ini adalah karya asli OpenMind."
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
      "authoredAt": "2026-11-26",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "id",
      "status": "machine",
      "translator": "OpenMind research-based Indonesian draft; machine-translated draft awaiting native Indonesian teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
