import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Busur, juring dan lingkaran
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "conceptId": "circle-area-arc",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, geometri dan pengukuran: busur, juring dan lingkaran",
    "level": "Tahap Kunci 4",
    "note": "Cakupan mengacu pada isi mata pelajaran matematika GCSE yang diterbitkan untuk lingkaran, busur dan juring. Contoh-contohnya orisinal."
  },
  "objectives": [
    {
      "statement": "Tentukan luas juring. Tentukan panjang busurnya. Lakukan keduanya sebagai pecahan dari lingkaran penuh.",
      "evidence": "Untuk juring berjari-jari 6 cm dan sudut 60°, siswa menghitung luasnya 6π cm² dan panjang busurnya 2π cm."
    },
    {
      "statement": "Tentukan keliling juring. Tambahkan dua jari-jari pada busur.",
      "evidence": "Siswa menghitung keliling juring 60° sebagai 12 + 2π cm, bukan 2π saja."
    },
    {
      "statement": "Jelaskan mengapa pecahan θ/360 berlaku untuk luas dan untuk keliling lingkaran. Gunakan pecahan itu untuk memeriksa setiap jawaban terhadap lingkaran penuh.",
      "evidence": "Siswa menyatakan bahwa juring adalah pecahan yang sama dari luas dan tepi lingkaran, lalu memeriksa bahwa setiap jawaban juring lebih kecil daripada lingkaran penuh."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "area-perimeter"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Apa rumus luas lingkaran? Jari-jarinya r.",
        "answer": "πr². Jari-jari dikuadratkan, bukan dikalikan dua. Jari-jari adalah garis dari pusat ke tepi.",
        "targets": [
          "area-perimeter"
        ]
      },
      {
        "id": "d2",
        "question": "Apa rumus keliling lingkaran berjari-jari r?",
        "answer": "2πr. Bisa juga πd. Keliling adalah jarak mengelilingi lingkaran. Diameter adalah dua kali jari-jari.",
        "targets": [
          "area-perimeter"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah pizza dipotong menjadi enam bagian sama besar. Setiap potongan adalah seperenam pizza, jadi ia memiliki seperenam luas dan seperenam pinggiran. Sudut pusatnya 60°. Bagaimana satu pecahan itu bisa memberikan luas potongan sekaligus panjang pinggirannya?",
    "why": "Dua rumus juring terlihat mirip, sehingga siswa tertukar rumus mana yang memakai jari-jari dikuadratkan. Gagasan pecahan menghilangkan kebingungan itu. Juring adalah potongan dari lingkaran yang sama, jadi pecahan yang sama berlaku untuk luas dan tepinya. Pelajaran ini juga membedakan panjang busur dari keliling juring."
  },
  "explanation": [
    {
      "heading": "Sudut pusat menentukan pecahannya",
      "paragraphs": [
        "Satu putaran penuh adalah 360 derajat. Juring adalah potongan yang dibatasi dua jari-jari. Sudut pusatnya menunjukkan seberapa besar potongan itu. Bagi sudut tersebut dengan 360. Hasilnya adalah pecahan lingkaran yang diambil juring. Pada 60° pecahannya seperenam. Pada 90° seperempat. Pada 180° setengah. Potongan 30° adalah seperdua belas. Potongan 120° adalah sepertiga. Pecahan ini membandingkan dua sudut, jadi tidak bersatuan. Pecahan ini berlaku untuk setiap bagian dari lingkaran yang sama.",
        "Busur adalah bagian tepi yang melengkung. Panjangnya adalah pecahan itu dari keliling lingkaran. Keliling lingkaran adalah 2πr, jadi panjang busur adalah (θ/360) × 2πr. Luas juring adalah pecahan yang sama dari luas lingkaran. Luas lingkaran adalah πr², jadi luas juring adalah (θ/360) × πr². Kedua rumus terlihat mirip. Yang berbeda hanya keseluruhan yang diambil pecahannya. π kira-kira 3.14 untuk setiap lingkaran."
      ],
      "taught": {
        "paragraphs": [
          "Satu putaran penuh adalah 360 derajat. Juring adalah potongan yang dibatasi dua jari-jari, dan sudut pusatnya menunjukkan seberapa besar potongan itu. Bagi sudut tersebut dengan 360, dan hasilnya adalah pecahan lingkaran yang diambil juring: pada 60° pecahannya seperenam, pada 90° seperempat, pada 180° setengah. Pecahan ini membandingkan dua sudut, jadi tidak bersatuan.",
          "Busur adalah bagian tepi yang melengkung, dan panjangnya adalah pecahan itu dari keliling lingkaran: busur = (θ/360) × 2πr. Luas juring adalah pecahan yang sama dari luas lingkaran: luas = (θ/360) × πr². Kedua rumus terlihat mirip; yang berbeda hanya keseluruhan yang diambil pecahannya. π kira-kira 3.14 untuk setiap lingkaran."
        ],
        "keyTerms": [
          "juring",
          "jari-jari",
          "busur",
          "keliling lingkaran"
        ],
        "question": "Berapa pecahan lingkaran penuh untuk juring dengan sudut pusat 120°?",
        "choices": [
          {
            "text": "1/3",
            "correct": true,
            "why": "Pecahannya adalah θ ÷ 360 = 120 ÷ 360 = 1/3."
          },
          {
            "text": "1/6",
            "correct": false,
            "why": "Ini adalah 60 ÷ 360. Untuk 120°, pecahannya 120 ÷ 360 = 1/3."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Ini adalah 180 ÷ 360. Untuk 120°, pecahannya 1/3."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Ini adalah 90 ÷ 360. Untuk 120°, pecahannya 1/3."
          }
        ],
        "why": "Pecahannya adalah θ ÷ 360 = 120 ÷ 360 = 1/3.",
        "rule": "Juring mengambil θ/360 dari lingkaran penuh, sehingga luasnya θ/360 dari πr² dan busurnya θ/360 dari 2πr.",
        "formula": {
          "notation": "pecahan = θ/360\npanjang busur = (θ/360) × 2πr\nluas juring = (θ/360) × πr²\nθ = 60°, r = 6: pecahan 1/6, busur (1/6) × 12π = 2π, luas (1/6) × 36π = 6π",
          "meaning": "Pecahan sudut mengalikan keliling penuh untuk menghasilkan busur, dan mengalikan luas penuh untuk menghasilkan luas juring.",
          "example": "Untuk juring 90° berjari-jari 8: pecahan 1/4, busur 1/4 × 16π = 4π cm, luas 1/4 × 64π = 16π cm²."
        },
        "quickGo": {
          "prompt": "Sebuah lingkaran berjari-jari 10 cm. Berapa luas juring 90°?",
          "choices": [
            {
              "text": "25π cm²",
              "correct": true,
              "why": "Pecahan 90/360 = 1/4, dan 1/4 × π × 10² = 25π cm²."
            },
            {
              "text": "100π cm²",
              "correct": false,
              "why": "Ini adalah luas seluruh lingkaran πr². Juring 90° adalah seperempatnya: 25π cm²."
            },
            {
              "text": "50π cm²",
              "correct": false,
              "why": "Ini adalah setengah lingkaran. Juring 90° adalah seperempat, yaitu 25π cm²."
            },
            {
              "text": "5π cm²",
              "correct": false,
              "why": "Ini memakai r, bukan r². Luasnya 1/4 × π × 100 = 25π cm²."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Keliling juring bukanlah panjang busur",
      "paragraphs": [
        "Tepi juring terdiri dari tiga bagian. Satu bagian adalah busur. Dua bagian lainnya adalah jari-jari dari pusat. Setiap jari-jari membentang dari pusat ke ujung busur. Jadi kelilingnya adalah busur ditambah 2r. Juring 60° berjari-jari 6 cm memiliki busur 2π cm. Kelilingnya 2π + 12 cm. Siswa yang menulis 2π cm hanya mengukur bagian yang melengkung. Sisi lurus tetap merupakan bagian dari jarak mengelilingi bangun. Bayangkan sepotong pizza. Pinggirannya adalah busur. Dua sisi potongannya adalah jari-jari.",
        "Setengah lingkaran adalah cara yang baik untuk memeriksa aturan ini. Sudutnya 180°, jadi pecahannya setengah. Busurnya adalah setengah keliling, yaitu πr. Sisi lurusnya adalah diameter, yaitu 2r. Jadi kelilingnya πr + 2r. Lingkaran penuh tidak memiliki jari-jari lurus pada tepinya. Itulah sebabnya kelilingnya hanya 2πr. Aturan pecahan tetap berlaku dalam setiap kasus. Yang berubah adalah bentuk di ujung-ujungnya."
      ],
      "taught": {
        "paragraphs": [
          "Tepi juring terdiri dari tiga bagian: satu busur dan dua jari-jari dari pusat ke ujung busur. Panjang busur hanyalah bagian yang melengkung; keliling juring adalah busur ditambah 2r. Juring 60° berjari-jari 6 cm memiliki busur (1/6) × 2π × 6 = 2π cm, jadi kelilingnya 2π + 12 cm. Siswa yang menulis 2π cm hanya mengukur bagian yang melengkung; sisi lurus tetap bagian dari jarak mengelilingi bangun.",
          "Setengah lingkaran adalah pemeriksaan yang baik. Sudutnya 180°, jadi pecahannya setengah; busurnya setengah keliling, πr, dan sisi lurusnya diameter, 2r, sehingga kelilingnya πr + 2r. Lingkaran penuh tidak memiliki jari-jari lurus pada tepinya, jadi kelilingnya hanya 2πr. Aturan pecahan berlaku dalam setiap kasus; yang berubah hanya apa yang menutup ujung-ujungnya."
        ],
        "keyTerms": [
          "keliling",
          "panjang busur",
          "setengah lingkaran",
          "diameter"
        ],
        "question": "Sebuah juring berjari-jari 5 cm dan panjang busur 4 cm. Berapa kelilingnya?",
        "choices": [
          {
            "text": "14 cm",
            "correct": true,
            "why": "Keliling = busur + 2r = 4 + 2 × 5 = 14 cm."
          },
          {
            "text": "4 cm",
            "correct": false,
            "why": "4 cm hanya busurnya. Keliling menambahkan dua jari-jari: 4 + 5 + 5 = 14 cm."
          },
          {
            "text": "9 cm",
            "correct": false,
            "why": "Ini menambahkan satu jari-jari ke busur. Juring memiliki dua jari-jari lurus, jadi 4 + 2 × 5 = 14 cm."
          },
          {
            "text": "10 cm",
            "correct": false,
            "why": "Ini hanya 2r dan mengabaikan busur. Keliling = 4 + 10 = 14 cm."
          }
        ],
        "why": "Keliling = busur + 2r = 4 + 2 × 5 = 14 cm.",
        "rule": "Keliling juring adalah panjang busurnya ditambah dua jari-jari, bukan busurnya saja.",
        "formula": {
          "notation": "keliling juring = busur + 2r\nbusur untuk θ = 60°, r = 6: (1/6) × 12π = 2π cm\nkeliling = 2π + 12 cm ≈ 18.28 cm\nsetengah lingkaran: busur πr + diameter 2r\nlingkaran penuh: hanya 2πr",
          "meaning": "Dua jari-jari lurus menutup potongan, jadi keduanya termasuk kelilingnya. Lingkaran penuh tidak memiliki sisi lurus seperti itu.",
          "example": "Juring 90° berjari-jari 10 memiliki busur 1/4 × 20π = 5π cm dan keliling 5π + 20 cm, sedangkan luasnya 1/4 × 100π = 25π cm²."
        },
        "quickGo": {
          "prompt": "Sebuah juring berjari-jari 4 cm dan sudut pusat 90°. Berapa kelilingnya?",
          "choices": [
            {
              "text": "2π + 8 cm",
              "correct": true,
              "why": "Busur = 1/4 × 8π = 2π, dan menambahkan dua jari-jari menghasilkan 2π + 8 cm."
            },
            {
              "text": "2π cm",
              "correct": false,
              "why": "Ini hanya busurnya. Keliling juga mencakup dua jari-jari lurus, menambah 8 cm: 2π + 8 cm."
            },
            {
              "text": "8π + 8 cm",
              "correct": false,
              "why": "Ini memakai keliling penuh 8π. Busur 90° adalah seperempatnya, 2π, jadi keliling = 2π + 8 cm."
            },
            {
              "text": "π + 8 cm",
              "correct": false,
              "why": "Ini membagi dua busur: 1/4 × 8π = 2π, bukan π. Keliling = 2π + 8 cm."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Periksa setiap juring terhadap lingkaran penuh",
      "paragraphs": [
        "Setiap jawaban juring harus lebih kecil daripada lingkaran penuh. Luasnya kurang dari πr². Busurnya lebih pendek dari 2πr. Itu berlaku untuk setiap sudut di bawah 360°. Luas yang lebih besar dari πr² tidak mungkin benar. Busur yang lebih panjang dari keliling juga tidak mungkin benar. Jawaban yang sama dengan lingkaran penuh berarti pecahannya menjadi 1. Periksa sudut yang dimasukkan. Seperenam dari 36π adalah 6π. Itu jauh di bawah 36π, jadi jawabannya lolos. Potongan 300° memang besar, tetapi luasnya tetap di bawah πr².",
        "Satuannya mengikuti perhitungannya. Luas mengalikan dua panjang, jadi memakai satuan persegi. Panjang busur dan keliling adalah panjang, jadi memakai satuan jari-jari. Jari-jari 6 cm menghasilkan luas dalam cm². Jari-jari itu menghasilkan busur dan keliling dalam cm. Perhatikan satuannya saat memeriksa jawaban. Luas juring dalam cm berarti 2πr dipakai secara keliru. Jika soal meminta cm², yang diminta adalah luas, bukan busur. Cocokkan satuan dalam soal dengan satuan dalam jawabanmu."
      ],
      "taught": {
        "paragraphs": [
          "Setiap jawaban juring harus lebih kecil daripada lingkaran penuh: luasnya kurang dari πr² dan busurnya lebih pendek dari 2πr. Seperenam dari 36π adalah 6π, jauh di bawah 36π, jadi jawabannya lolos; potongan 300° memang besar, tetapi luasnya tetap di bawah πr². Jawaban yang sama dengan lingkaran penuh berarti pecahannya menjadi 1, jadi periksa sudut yang dimasukkan.",
          "Satuannya mengikuti perhitungannya. Luas mengalikan dua panjang, jadi memakai satuan persegi; panjang busur dan keliling adalah panjang, jadi memakai satuan jari-jari. Jari-jari 6 cm menghasilkan luas dalam cm² serta busur dan keliling dalam cm. Jika soal meminta cm², yang diminta adalah luas, bukan busur. Cocokkan satuan dalam soal dengan satuan dalam jawabanmu."
        ],
        "keyTerms": [
          "satuan persegi",
          "pecahan",
          "jari-jari"
        ],
        "question": "Seorang siswa menghitung luas juring sebagai 2π cm untuk lingkaran berjari-jari 6 cm. Apa kemungkinan kesalahannya?",
        "choices": [
          {
            "text": "Mereka memakai 2πr, yaitu keliling, bukan πr².",
            "correct": true,
            "why": "Luas harus dalam cm², jadi hasil dalam cm menunjukkan rumus panjang 2πr dipakai, bukan πr²."
          },
          {
            "text": "Mereka memakai pecahan sudut yang salah.",
            "correct": false,
            "why": "Pecahan yang salah akan mengubah angkanya, tetapi tidak satuannya. cm (bukan cm²) menunjukkan rumus panjang, 2πr, dipakai, bukan πr²."
          },
          {
            "text": "Mereka lupa menambahkan dua jari-jari.",
            "correct": false,
            "why": "Menambahkan dua jari-jari berlaku untuk keliling, bukan luas. Satuan cm menunjukkan kesalahannya: keliling 2πr dipakai, bukan πr²."
          },
          {
            "text": "Mereka mengkuadratkan jari-jari dua kali.",
            "correct": false,
            "why": "Mengkuadratkan dua kali tetap menghasilkan satuan persegi, bukan cm. Satuan cm menunjukkan rumus panjang, 2πr, dipakai."
          }
        ],
        "why": "Luas harus dalam cm² dan memakai πr²; hasil dalam cm dari 2πr adalah panjang busur.",
        "rule": "Periksa bahwa luas juring di bawah πr², busurnya di bawah 2πr, dan satuan jawabannya sesuai luas (satuan persegi) atau panjang.",
        "formula": {
          "notation": "periksa: luas juring < πr², busur < 2πr\nr = 6, θ = 60°: busur 2π cm, luas 6π cm²\nsatuan luas: cm²\nsatuan busur dan keliling: cm\nluas juring 300° = (5/6)πr² < πr²",
          "meaning": "Juring selalu bagian dari lingkarannya, jadi luas dan busurnya harus lebih kecil daripada keseluruhan. Satuan menunjukkan apakah suatu jawaban adalah luas atau panjang.",
          "example": "Untuk r = 6 dan θ = 60°, luas seluruhnya 36π cm² dan luas juringnya 6π cm², seperenam darinya. Busurnya 2π cm, seperenam dari keliling 12π cm."
        },
        "quickGo": {
          "prompt": "Sebuah juring berjari-jari 8 cm dan sudut 45°. Manakah luas juring yang benar beserta satuannya?",
          "choices": [
            {
              "text": "8π cm²",
              "correct": true,
              "why": "(45/360) × π × 8² = 1/8 × 64π = 8π cm²."
            },
            {
              "text": "2π cm²",
              "correct": false,
              "why": "2π adalah panjang busur, dalam cm, bukan luas. Luas = 1/8 × 64π = 8π cm²."
            },
            {
              "text": "8π cm",
              "correct": false,
              "why": "Ini bersatuan panjang, tetapi luas memerlukan satuan persegi. Angka 8π benar untuk luasnya: 8π cm²."
            },
            {
              "text": "64π cm²",
              "correct": false,
              "why": "Ini luas seluruh lingkaran. Juring 45° adalah seperdelapan: 8π cm²."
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
      "body": "r adalah jari-jari dalam cm; θ adalah sudut juring dalam derajat; π adalah pi, rasio lingkaran yang tidak bersatuan. Rumusnya menunjukkan θ/360 dari πr² (r dikuadratkan, r × r) untuk luas dan 2πr untuk panjang busur.",
      "notation": "Luas juring = (θ/360) × πr²\nPanjang busur = (θ/360) × 2πr",
      "caption": "Di sini θ = 60° dan r = 6. Pecahannya seperenam. Luasnya 6π cm². Busurnya 2π cm. Masing-masing seperenam dari ukuran penuh."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "r adalah jari-jari dalam cm; θ adalah sudut juring dalam derajat; π adalah pi, rasio lingkaran yang tidak bersatuan. Rumusnya menunjukkan bahwa keliling menjumlahkan busur (θ/360 × 2πr) dengan dua jari-jari.",
      "notation": "Keliling juring = panjang busur + 2r = (θ/360) × 2πr + 2r",
      "caption": "Juring 60° berjari-jari 6 memiliki keliling 2π + 12 cm. Angka 12 berasal dari dua sisi lurus. Itu bukan dari busurnya."
    },
    {
      "id": "r3",
      "kind": "maths.graph",
      "body": "Sudut juring adalah pecahan dari satu putaran penuh. Gambar ini menunjukkan bahwa pecahan itu menghubungkan sudut dengan panjang dan dengan luas.",
      "notation": "60° / 360° = 1/6; 90° / 360° = 1/4; 180° / 360° = 1/2",
      "caption": "Pecahan ini tidak bersatuan. Ia mengalikan panjang atau luas lingkaran penuh tanpa mengubah nilainya. Itulah sebabnya satu gagasan ini mencakup kedua rumus."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tentukan luas juring berjari-jari 6 cm dengan sudut pusat 60°. Berikan jawaban dalam bentuk π.",
      "steps": [
        {
          "move": "Tulis pecahannya: 60/360 = 1/6.",
          "why": "Sudutnya seperenam putaran penuh. Jadi luasnya seperenam dari luas lingkaran."
        },
        {
          "move": "Hitung luas seluruh lingkaran: π × 6² = 36π cm².",
          "why": "Jari-jari dikuadratkan, bukan dikalikan dua. Luas penuh itulah yang diperkecil oleh pecahan."
        },
        {
          "move": "Kalikan: (1/6) × 36π = 6π cm².",
          "why": "Jawabannya lebih kecil dari 36π, seperti seharusnya juring. Satuannya sentimeter persegi, karena ini luas."
        }
      ],
      "answer": "6π cm², kira-kira 18.85 cm²."
    },
    {
      "id": "w2",
      "prompt": "Tentukan keliling juring yang sama. Jari-jarinya 6 cm dan sudutnya 60°.",
      "steps": [
        {
          "move": "Tentukan panjang busur: (1/6) × 2π × 6 = 2π cm.",
          "why": "Busur adalah pecahan yang sama dari keliling. Kelilingnya 12π, jadi seperenamnya 2π."
        },
        {
          "move": "Tambahkan dua jari-jari: 2π + 6 + 6.",
          "why": "Tepinya mencakup dua sisi lurus dari pusat. Bukan hanya bagian yang melengkung."
        },
        {
          "move": "Kelilingnya 12 + 2π cm. Itu kira-kira 18.28 cm.",
          "why": "Sisi lurus memberikan 12 cm. Busurnya memberikan kira-kira 6.28 cm. Totalnya lebih besar dari kedua bagian itu."
        }
      ],
      "answer": "12 + 2π cm, kira-kira 18.28 cm."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Luas juring adalah (θ/360) × 2πr.",
      "whyItFails": "2πr adalah keliling. Itu adalah panjang. Pecahan dari panjang tetap panjang, bukan luas. Luas memerlukan dua faktor panjang. Jadi rumus luas memakai πr². Kedua rumus terlihat mirip karena keduanya memakai pecahan yang sama. Keseluruhan yang diambil berbeda.",
      "correction": "Tentukan dulu apa yang diminta soal. Soal meminta jarak mengelilingi tepi atau permukaan di dalam. Pakai 2πr untuk busur dan πr² untuk luas. Lalu pasang satuan yang tepat.",
      "contrast": {
        "wrong": "Luas juring = (60/360) × 2π × 6 = 2π cm",
        "right": "Luas juring = (60/360) × π × 6² = 6π cm²"
      }
    },
    {
      "id": "m2",
      "belief": "Keliling juring hanyalah panjang busurnya.",
      "whyItFails": "Busur hanyalah bagian tepi yang melengkung. Juring juga memiliki dua jari-jari lurus. Keduanya membentang dari pusat ke ujung busur. Melaporkan busur saja akan mengurangi jarak mengelilingi bangun.",
      "correction": "Tambahkan busur dengan 2r. Juring 60° berjari-jari 6 memiliki keliling 2π + 12 cm. Bukan 2π cm.",
      "contrast": {
        "wrong": "Keliling = 2π cm",
        "right": "Keliling = 2π + 12 cm"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sebuah juring berjari-jari 4 cm dan sudut 90°. Tentukan luasnya.",
      "hint": "Seperempat dari luas lingkaran, πr².",
      "answer": "Seperempat dari 16π adalah 4π cm².",
      "feedback": {
        "correct": "Kamu memakai pecahan seperempat dan rumus luas.",
        "incorrect": "90° adalah seperempat dari 360°, dan luas seluruhnya 16π. Luas juringnya 4π cm²."
      }
    },
    {
      "id": "p2",
      "prompt": "Sebuah juring berjari-jari 10 cm dan sudut 36°. Tentukan panjang busurnya.",
      "hint": "36° adalah sepersepuluh putaran penuh; kelilingnya 20π.",
      "answer": "Sepersepuluh dari 20π adalah 2π cm.",
      "feedback": {
        "correct": "Kamu menerapkan pecahan pada keliling, bukan pada luas.",
        "incorrect": "Kelilingnya 2π × 10 = 20π. Sepersepuluh dari itu adalah 2π cm, sebuah panjang."
      }
    },
    {
      "id": "p3",
      "prompt": "Sebuah juring berjari-jari 5 cm dan sudut 180°. Berapa kelilingnya?",
      "hint": "Batas setengah lingkaran adalah busur ditambah diameter.",
      "answer": "Busur = 5π cm; keliling = 5π + 10 cm.",
      "feedback": {
        "correct": "Kamu menambahkan diameter, yaitu dua jari-jari yang disatukan.",
        "incorrect": "Busurnya setengah keliling, 5π. Sisi lurusnya diameter, 10 cm, jadi kelilingnya 5π + 10 cm."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tentukan luas juring berjari-jari 6 cm. Sudutnya 60°. Berikan jawaban dalam bentuk π.",
      "modelAnswer": "6π",
      "marking": [
        "Menggunakan pecahan 60/360 = 1/6.",
        "Mengalikan dengan πr² = 36π sehingga mendapat 6π."
      ],
      "check": {
        "accepted": [
          "6π",
          "6 pi",
          "6π cm²",
          "6 pi cm²"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Tentukan panjang busur juring yang sama. Jari-jarinya 6 cm dan sudutnya 60°. Berikan jawaban dalam bentuk π.",
      "modelAnswer": "2π",
      "marking": [
        "Menggunakan pecahan yang sama, 1/6, pada keliling.",
        "Mengalikan 1/6 dengan 12π sehingga mendapat 2π."
      ],
      "check": {
        "accepted": [
          "2π",
          "2 pi",
          "2π cm",
          "2 pi cm"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa pecahan θ/360 berlaku untuk luas dan untuk panjang busur. Jelaskan mengapa keliling juring bukan hanya panjang busurnya.",
      "modelAnswer": "Juring adalah bagian lingkaran yang disapu oleh sudut θ. Jadi juring adalah θ/360 dari lingkaran penuh. Pecahan itu berlaku untuk luas πr². Pecahan itu juga berlaku untuk keliling 2πr. Keduanya adalah sifat dari keseluruhan yang sama. Busur hanyalah bagian tepi yang melengkung. Keliling juga mencakup dua jari-jari. Keduanya membentang dari pusat ke ujung busur. Jadi kelilingnya adalah busur ditambah 2r.",
      "marking": [
        "Menjelaskan juring sebagai pecahan yang sama dari lingkaran penuh pada kedua ukuran.",
        "Menyebut πr² dan 2πr sebagai dua keseluruhan yang dikalikan pecahan.",
        "Membedakan busur dari dua jari-jari lurus dalam keliling."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah lintasan lari memiliki dua bagian lurus sepanjang 80 m dan dua ujung setengah lingkaran berjari-jari 30 m. Hitung panjang total satu putaran. Tentukan luas yang dilingkupinya. Sebutkan bagian mana yang memakai rumus lingkaran dan mana yang tidak.",
      "whyItTransfers": "Pelajaran ini membahas satu juring. Lintasan menggabungkan bagian lurus dan melengkung serta meminta batas dan luas, sehingga siswa harus menguraikan bangunnya dan tidak menerapkan rumus juring pada persegi panjang.",
      "answer": "Dua setengah lingkaran membentuk satu lingkaran penuh berjari-jari 30: keliling 60π m, luas 900π m². Dua bagian lurus menambah 160 m pada batas. Persegi panjang di antaranya berukuran 80 m kali 60 m, luas 4800 m². Total satu putaran = 160 + 60π m; total luas = 4800 + 900π m².",
      "marking": [
        "Menggabungkan dua setengah lingkaran menjadi satu lingkaran dan memakai keliling serta luas yang benar.",
        "Menambahkan kedua bagian lurus pada batas.",
        "Memisahkan luas persegi panjang dari luas lingkaran."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Berapa pecahan lingkaran untuk juring 90°?",
      "answer": "Seperempat, karena 90/360 = 1/4.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Apa rumus panjang busur juring?",
      "answer": "(θ/360) × 2πr, pecahan yang sama dari keliling.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Dua bagian apa yang membentuk keliling juring?",
      "answer": "Busur dan dua jari-jari, jadi keliling = busur + 2r.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bisakah kamu memakai θ/360 untuk menentukan pecahan lingkaran yang diambil juring?",
    "Bisakah kamu menghitung panjang busur dengan θ/360 × 2πr dan luas juring dengan θ/360 × πr²?",
    "Bisakah kamu menentukan keliling juring dengan menambahkan busurnya pada dua jari-jari?",
    "Bisakah kamu memeriksa jawaban juring terhadap lingkaran penuh dan memakai satuan yang benar?"
  ],
  "contract": "openmind.lesson/1.0",
  "version": "1.0.0",
  "declaredStatus": "draft",
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap ekspresi, tabel dan jejak juga dinyatakan dalam kata-kata, sehingga pembaca yang tidak dapat melihat tata letaknya tetap mendengar apa yang diwakili setiap bagian."
    },
    {
      "need": "motor",
      "alternative": "Jawaban diketik di kolom biasa atau dipilih dengan tombol standar; tidak diperlukan menyeret, menggambar atau gerakan penunjuk yang dibatasi waktu."
    },
    {
      "need": "dyslexia",
      "alternative": "Pengerjaan dipecah menjadi baris-baris pendek berlabel, dan istilah baru dijelaskan saat pertama muncul, bukan di daftar istilah terpisah."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Ditulis untuk OpenMind.",
      "reproduction": "none",
      "note": "Penjelasan, contoh, latihan, penilaian, tugas transfer, dan pertanyaan pengambilan kembali adalah karya asli OpenMind."
    },
    {
      "sourceId": "curriculum-citation",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan kurikulum GCSE Matematika yang diterbitkan, geometri dan ukuran: busur, sektor, dan lingkaran.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Tim kurikulum OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-12",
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

export const INDONESIAN_TITLE = "Busur, juring dan lingkaran";
