import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Operasi pecahan
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "fraction-ops",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: penjumlahan, pengurangan, perkalian dan pembagian pecahan, termasuk pecahan biasa dan bilangan campuran",
    "level": "Tahap Kunci 2 hingga Tahap Kunci 3",
    "note": "Ungkapan obyektif terhadap konten subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tambahkan dan kurangi pecahan dengan dasar yang berbeda. Tulis ulang mereka ke penyebut umum terlebih dahulu. Katakan mengapa puncak tidak dapat ditambahkan sampai ukuran yang cocok.",
      "evidence": "Pelajar menulis ulang satu pertiga dan satu perempat sebagai empat dua belas dan tiga dua belas, memberikan tujuh dua belas, dan mengatakan bahwa ukuran harus cocok sebelum jumlah dapat ditambahkan."
    },
    {
      "statement": "Perkalikan dua pecahan positif. Sebuah pecahan yang tepat memiliki bagian atas yang lebih kecil dari bagian bawahnya. Baca perkalian sebagai kuantitas. Katakan mengapa jawabannya lebih kecil dari salah satu pecahan. Kemudian katakan mengapa faktor di atas satu membuatnya lebih besar.",
      "evidence": "Siswa bekerja dua pertiga dari tiga perlima sebagai enam perlima, menyederhanakan menjadi dua perlima, dan menjelaskan bahwa bagian dari bagian yang lebih kecil. Mereka juga menghitung tiga setengah kali delapan pertiga sebagai empat dan menjelaskan bahwa faktor di atas satu membuat produk lebih besar dari delapan pertiga."
    },
    {
      "statement": "Pembagian dengan pecahan. tanya berapa banyak pembagi yang cocok. gunakan itu untuk mengatakan mengapa Anda membalikkan pecahan kedua dan perkalian.",
      "evidence": "Siswa menjawab dua pertiga dibagi satu per enam menjadi 4, mengatakan empat per enam cocok dalam dua pertiga, dan mengkonfirmasi dengan dua pertiga dikalikan dengan enam di atas satu."
    },
    {
      "statement": "Mengubah bilangan campuran menjadi pecahan yang tidak tepat. Sebuah bilangan campuran adalah bilangan bulat dan pecahan. Sebuah pecahan yang tidak tepat memiliki bagian atas setidaknya sebesar bagian bawahnya. Mengubah bilangan campuran sebelum Anda menambahkan, mengurangi, perkalian atau membagi.",
      "evidence": "Pelajar mengubah 2 3/4 menjadi 11/4, menambahkan 1 1/2 sebagai 6/4 untuk mendapatkan 17/4 = 4 1/4, dan menjelaskan mengapa seluruh bagian tidak dapat digabungkan dengan bagian pecahan yang tidak tepat dan ditinggalkan di sana."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions"
    ],
    "check": [
      {
        "id": "f1",
        "question": "Apa yang dikatakan 4 dalam 3⁄4?",
        "answer": "Bahwa keseluruhan dipotong menjadi empat bagian yang sama, dan setiap bagian adalah seperempat.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "f2",
        "question": "Apakah satu setengah dan tiga enam sama?",
        "answer": "Ya, karena perkalian bagian atas dan bawah dengan tiga mengubah cara tulisannya, bukan nilai.",
        "targets": [
          "fractions"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Resep meminta dua pertiga cangkir. jug ditandai dalam dua belas. Tidak ada yang salah. Dua pertiga tidak jumlah yang berbeda dalam dua belas. Ini adalah jumlah yang sama dalam ukuran bagian yang berbeda. Kebanyakan kesalahan pecahan adalah tentang ukuran bagian. Mereka tidak tentang aritmatika.",
    "why": "Dalam hal ini, jika Anda memiliki satu bagian, maka Anda dapat menambahkan satu bagian. 3 meter ditambah 4 meter adalah 7 meter. 3 meter ditambah empat sentimeter belum menjadi 7 dari apa pun."
  },
  "explanation": [
    {
      "heading": "A denominator adalah ukuran",
      "paragraphs": [
        "Sebuah pecahan membawa dua bagian informasi. Angka bawah, yang disebut penyebut, menunjukkan seberapa besar satu bagian. Kuartal lebih besar dari enam, karena keseluruhan yang sama dipotong menjadi lebih sedikit bagian. Angka atas, yang disebut pemhitung, menghitung berapa banyak bagian yang Anda miliki. Tiga kuartal ditambah satu kuartal mudah. Kedua bilangan menggunakan ukuran yang sama, jadi empat kuartal membuat satu keseluruhan. Satu pertiga ditambah satu kuartal bukanlah jumlah seperti itu. Bagian yang dihitung adalah ukuran yang berbeda.",
        "Pengukuran bekerja dengan cara yang sama. Tiga meter ditambah empat meter adalah tujuh meter. Tiga meter ditambah keempat sentimeter tidak tujuh dari apa pun sampai Anda mengubah satu. Jumlah seperti seperti satu pertiga ditambah satu perempat harus ditulis ulang terlebih dahulu. Sampai saat itu hitungan tidak berarti hal yang sama. melihat bahwa ukuran berbeda adalah bagian yang sulit. aritmatika setelah itu adalah hitungan biasa."
      ]
    },
    {
      "heading": "A pengutus umum mengubah nama, bukan jumlah",
      "paragraphs": [
        "Perkalikan bagian atas dan bawah dengan angka yang sama. Ukuran dan jumlah berubah bersama. Nilai tidak berubah. Satu pertiga menjadi empat per dua belas ketika Anda perkalikan kedua angka dengan empat. Bagian-bagian itu empat kali lebih kecil. Ada empat kali lebih banyak dari mereka. Satu perempat menjadi tiga per dua belas ketika anda perkalikan kedua nomor dengan tiga. Sekarang kedua pecahan menghitung dua belas. Bagian bawah yang dibagi disebut penyebut umum.",
        "Setiap ganda umum akan berhasil. ganda umum terendah membuat angka kecil. Ini adalah jumlah terkecil yang dibagi kedua bagian bawah. Dua belas melayani sepertiga dan seperempat. Dua puluh empat juga berfungsi, tetapi Anda harus menyederhanakan pada akhirnya. Pengurangan membutuhkan penulisan ulang yang sama. Mengurangi jumlah bagian membutuhkan bagian yang sama ukuran. Jangan pernah menambahkan bagian bawah bersama. Dua ukuran yang ditambahkan membuat ukuran yang tidak termasuk dalam pecahan."
      ]
    },
    {
      "heading": "Perkalian berarti berapa banyak yang cocok.",
      "paragraphs": [
        "Dua pertiga dari tiga perlima berarti bagian dari bagian. Kedua adalah pecahan yang tepat, jadi jawabannya harus lebih kecil dari salah satu. Perkalian jumlah, dan perkalian ukuran. Enam perlima mempermudah menjadi dua perlima. Gambar adalah segi empat yang dipotong menjadi lima kolom dan tiga baris. Dua kolom dan tiga baris ditayangan. Penumpukan itu adalah enam perlima. Membacanya menunjukkan mengapa jawabannya bisa kecil. Setengah setengah adalah seperempat, bukan satu. Aturan memiliki kondisi. Jika salah satu faktor lebih dari satu, hasilnya lebih besar dari faktor lain. Tiga setengah delapan kali tiga adalah empat. Empat lebih besar dari delapan pertiga. Tiga setengah berarti satu setengah salinan, bukan satu bagian.",
        "Divisi mengajukan pertanyaan yang berbeda. Berapa banyak pembagi yang cocok di dalam dividen? Dua pertiga dibagi satu per enam bertanya berapa banyak perenam yang cocok di dua pertiga. Jawaban adalah empat, karena dua pertiga adalah empat perenam. Itulah sebabnya membalikkan pecahan kedua dan perkalian memberi jumlah yang sama. Membalikkan disebut perkalian oleh yang berupa. Perkalian dengan enam di atas satu menghitung enam langsung. Membagi dengan pecahan di bawah satu memberikan jawaban yang lebih besar dari dividen. Periksa itu sebelum Anda mempercayai aritmatika."
      ]
    },
    {
      "heading": "A nomor campuran dan nama pecahan yang tidak tepat jumlah yang sama",
      "paragraphs": [
        "Dua dan tiga perempat berarti dua bulat ditambah tiga perempat. Itu adalah bilangan campuran. Setiap bulat adalah empat perempat. Dua bulat adalah delapan perempat. Delapan perempat ditambah tiga perempat adalah sebelas perempat. Itu merupakan pecahan yang tidak tepat. Bagian atas lebih besar dari bagian bawah. Bentuk campuran menunjukkan ukuran dengan sekilas. Bentuk yang tidak tepat memberikan satu hitungan dari satu ukuran bagian. Empat operasi membutuhkan itu. Tidak ada bentuk yang lebih tepat. Perubahan di antara mereka tidak mengubah jumlah.",
        "Tambahkan dua dan tiga perempat ke satu setengah. Perubahan kedua pertama. Dua dan tiga perempat adalah sebelas perempat. Satu dan setengah adalah tiga setengah, yang merupakan enam perempat. Jumlahnya adalah tujuh belas perempat. Enam belas perempat membuat empat keseluruhan. Satu perempat tersisa. Jadi jawabannya adalah empat dan empat. Tambahkan keseluruhan dan pecahan secara terpisah memberikan tiga dan lima perempat. Itu juga empat dan lima perempat, tetapi hanya setelah Anda mengubah lima perempat. Berhenti pada tiga dan lima per empat meninggalkan pecahan yang tidak tepat di dalam bilangan campuran.",
        "Perkalian dan pembagian juga dimulai dari bentuk yang tidak tepat. Satu setengah kali dua dan dua pertiga adalah tiga setengah kali delapan pertiga. Itu adalah dua puluh empat enam, atau empat. Perkalian keseluruhan dan pecahan secara terpisah memberikan dua dan satu pertiga. Itu bukan empat. Bilangan campuran adalah satu angka. Anda tidak dapat mengalikan bagian-bagiannya sendiri."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Pecahan 1/3 dan 1/4 diubah menjadi 4/12 dan 3/12 agar penyebutnya sama. Penjumlahan menunjukkan 4/12 + 3/12 = 7/12.",
      "notation": "1/3 + 1/4 = 4/12 + 3/12 = 7/12",
      "caption": "Kalikan pembilang dan penyebut dengan bilangan yang sama agar penyebut menjadi 12. Nilai pecahan tidak berubah, hanya jumlah bagiannya."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Model luas menunjukkan perkalian 2/3 × 3/5 sebagai bagian yang bertumpuk. Bagian itu berukuran 6 dari 15 kotak, yang disederhanakan menjadi 2/5.",
      "notation": "2/3 × 3/5 = 6/15 = 2/5",
      "caption": "Kotak dibagi menjadi 3 baris dan 5 kolom, sehingga ada 15 bagian. Ambil 2 dari 3 baris dan 3 dari 5 kolom; daerah tumpang tindih berisi 6 bagian."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Garis bilangan menunjukkan berapa banyak 1/6 yang muat dalam 2/3. Ada 4 potongan 1/6, sehingga 2/3 ÷ 1/6 = 4.",
      "notation": "2/3 ÷ 1/6 = 4",
      "caption": "Setiap 1/3 sama dengan 2/6, jadi 2/3 sama dengan 4/6. Ada empat potongan 1/6 di dalamnya.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0,
          "max": 1,
          "ticks": [
            {
              "value": 0,
              "label": "0"
            },
            {
              "value": 0.16666666666666666,
              "label": "1/6"
            },
            {
              "value": 0.3333333333333333,
              "label": "2/6"
            },
            {
              "value": 0.5,
              "label": "3/6"
            },
            {
              "value": 0.6666666666666666,
              "label": "4/6"
            },
            {
              "value": 0.8333333333333334,
              "label": "5/6"
            },
            {
              "value": 1,
              "label": "1"
            }
          ],
          "marks": [
            {
              "value": 0.6666666666666666,
              "label": "2/3"
            }
          ],
          "jump": {
            "from": 0,
            "to": 0.6666666666666666,
            "label": "empat per enam"
          }
        },
        "caption": "Arrow count sixths dari 0 sampai 2/3. empat dari mereka cocok persis. tanda di 2/3 mendarat pada tik keempat. Jadi hitungan menjawab 2/3 ÷ 1/6. Anda mengukur jarak. Anda tidak membalik apa pun."
      }
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Berlatih 1/3 + 1/4.",
      "steps": [
        {
          "move": "Ukuran bagian berbeda.",
          "why": "Angka hanya berarti sesuatu ketika ukuran yang cocok. Tulis ulang jumlah sebelum Anda menambahkan."
        },
        {
          "move": "Tulis ulang keduanya dalam dua belas. 1/3 = 4/12, setelah dikalikan atas dan bawah dengan 4. 1/4 = 3/12, setelah dikali dengan 3.",
          "why": "Faktor yang sama mengubah ukuran dan jumlah bersama. Nilai tidak berubah."
        },
        {
          "move": "Tambahkan hitungan dua belas. 4/12 + 3/12 = 7/12. Periksa apakah jawaban berada antara satu pertiga dan satu setengah.",
          "why": "Dua belas sekarang ukuran yang sama, jadi ini adalah penjumlahan biasa. Perkiraan mengkonfirmasi ukuran hasil."
        }
      ],
      "answer": "7/12"
    },
    {
      "id": "w2",
      "prompt": "Cari 2/3 ÷ 1/6, dan jelaskan mengapa jawabannya lebih besar dari 2/3.",
      "steps": [
        {
          "move": "Baca pembagian sebagai pertanyaan berapa banyak enam yang cocok di dalam dua pertiga?",
          "why": "Bacaan yang cocok mengubah aturan menjadi hitungan. Ini menunjukkan apa jawaban ukuran sebelum Anda memindahkan simbol."
        },
        {
          "move": "Tulis ulang dua pertiga dalam enam. 2/3 = 4/6, karena setiap tiga adalah dua enam.",
          "why": "Pengutus umum membuat hitungan dapat dibandingkan."
        },
        {
          "move": "Berhitunglah. Empat per enam cocok, jadi jawabannya adalah 4.",
          "why": "Mengbalikkan pembagi dikalikan dengan jumlah enam dalam satu keseluruhan. Itu adalah jumlah yang sama, dicapai langsung."
        }
      ],
      "answer": "4"
    },
    {
      "id": "w3",
      "prompt": "Berlatih 3 1/3 + 2 1/2.",
      "steps": [
        {
          "move": "Mengubah kedua bilangan campuran menjadi pecahan yang tidak tepat. 3 1/3 = 10/3 dan 2 1/2 = 5/2.",
          "why": "Setiap keseluruhan menambahkan dasar yang sama dengan bagian pecahan. Tiga keseluruhan adalah sembilan pertiga. Dua keseluruhan adalah empat setengah. Satu hitungan dari setiap ukuran bagian memungkinkan penjumlahan."
        },
        {
          "move": "Gunakan sebutan umum enam. 10/3 = 20/6 dan 5/2 = 15/6. Jumlahnya adalah 35/6.",
          "why": "Pertiga dan setengahnya berbeda ukuran. Anda hanya bisa menambahkan jumlah yang sama ukuran. 6 adalah jumlah terkecil kedua bagian bawah dibagi menjadi."
        },
        {
          "move": "Mengubah 35/6 kembali ke angka campuran. 35 ÷ 6 = 5 sisa 5. Jawaban adalah 5 5/6.",
          "why": "6/6 adalah satu keseluruhan. 36/6 adalah 6 keseluruhan. 35/6 adalah 5 keseluruhan dan 5/6 adalah jumlah yang sama dalam bentuk pertanyaan yang digunakan."
        }
      ],
      "answer": "5 5/6"
    },
    {
      "id": "w4",
      "prompt": "Bandingkan dua produk: 2/3 × 3/5 dan 3/2 × 8/3. Katakan mana yang lebih besar sebelum Anda menghitung. Kemudian hitung kedua, dan jelaskan perbedaannya.",
      "steps": [
        {
          "move": "Lihat faktor pertama. di 2/3 × 3/5 keduanya adalah pecahan yang tepat di bawah satu. di 3/2 × 8/3 faktor 3/2 adalah di atas satu.",
          "why": "Aturan ukuran tergantung pada faktor, bukan pada kata perkalian. Sebuah pecahan yang tepat mengambil bagian. Faktor di atas satu mengambil lebih dari satu salinan keseluruhan."
        },
        {
          "move": "Untuk 2/3 × 3/5, perkalikan hitungan dan ukuran. 2 × 3 di atas 3 × 5 memberikan 6/15.",
          "why": "Dua pertiga dari tiga perlima adalah bagian dari tiga perlima. Bagian itu juga kurang dari dua pertiga, karena tiga perlima adalah kurang dari satu. Kedua perbandingan berlaku ketika kedua faktor adalah kurang dari satu"
        },
        {
          "move": "Untuk 3/2 × 8/3, perkali. 3 × 8 di atas 2 × 3 memberikan 24/6, yang merupakan 4. Ini lebih besar dari 8/3, tidak lebih kecil.",
          "why": "Tiga setengah adalah satu setengah. Satu setengah salinan dari delapan pertiga harus lebih dari delapan pertiga. Produk ini bukan bagian dari bagian di sini."
        },
        {
          "move": "Tuliskan aturan dengan kondisinya. Dua pecahan positif sendiri dikalikan menjadi produk yang lebih kecil dari salah satu faktor. Faktor di atas satu dapat membuat produk lebih besar.",
          "why": "Kondisi ini adalah bagian dari aturan. Mengatakan perkalian selalu membuat pecahan lebih kecil akan bertentangan dengan hasil kedua. Maka seorang siswa tidak dapat mengatakan jawaban yang harus dipercaya."
        }
      ],
      "answer": "2/3 × 3/5 = 2/5, di bawah kedua faktor; 3/2 × 8/3 = 4, di atas 8/3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tambahkan bagian atas dan bawah: satu pertiga ditambah satu perempat adalah dua ketujuh.",
      "whyItFails": "Dalam hal ini, jumlah bilangan bulat yang dihitung dalam bilangan bulat adalah satu. Dalam hal ini, bilangan bulat adalah satu, dan bilangan bulat adalah satu dan bilangan bulat adalah dua.",
      "correction": "Tulis ulang kedua pecahan ke penyebut umum pertama. Kemudian tambahkan hanya penghitung. Satu pertiga dan satu perempat menjadi empat per dua belas dan tiga per dua belas. Mereka menambahkan tujuh per dua belas.",
      "contrast": {
        "wrong": "1/3 + 1/4 = 2/7, menambahkan penghitung dan penyebut",
        "right": "1/3 + 1/4 = 4/12 + 3/12 = 7/12, menghitung dua belas"
      }
    },
    {
      "id": "m2",
      "belief": "Pembagian atas dan bawah juga. Dua pertiga dibagi satu per enam adalah dua per delapan belas.",
      "whyItFails": "Perhitungan itu menjawab pertanyaan yang berbeda. Ia membutuhkan dua belas delapan dari pecahan pertama. Ia tidak menghitung berapa banyak enam yang cocok dengannya. Dua pertiga memiliki empat enam. Jawaban harus lebih besar dari dua pertiga, karena pembagiannya di bawah satu. Dua belas delapan lebih kecil dari kedua angka dalam pertanyaan. Itu adalah tanda bahwa operasi itu dibaca dengan salah.",
      "correction": "Baca pembagian sesuai dengan jumlah pembagi yang cocok. Hitung mereka pada penyebut umum. Atau membalik pembagi dan perkali. Dua pertiga dikalikan enam di atas satu adalah empat.",
      "contrast": {
        "wrong": "2/3 ÷ 1/6 = 2/18, membagi bagian atas dan bagian bawah",
        "right": "2/3 ÷ 1/6 = 4, karena empat per enam cocok dalam dua pertiga"
      }
    },
    {
      "id": "m3",
      "belief": "Kalikan seluruh bagian, lalu bagian pecahan. Jadi 1 1/2 × 2 2/3 = 2 1/3.",
      "whyItFails": "Sebuah bilangan campuran adalah satu bilangan. Ini bukan bilangan bulat ditambah pecahan terpisah untuk dikalikan sendiri. Satu setengah adalah tiga setengah. Dua dan dua pertiga adalah delapan pertiga. Hasilnya adalah dua puluh empat keenam, yang adalah empat. Mengganda satu dengan dua, dan setengah dengan dua pertiga, memberi dua dan satu pertiga. Itu jauh lebih kecil, karena sebagian besar dari setiap faktor ditinggalkan.",
      "correction": "Perbaiki setiap bilangan campuran menjadi pecahan yang tidak tepat terlebih dahulu kemudian perkalikan bagian atas dan bawah. Sederhanakan. Perbaiki kembali hanya jika pertanyaan meminta bilangan campuran.",
      "contrast": {
        "wrong": "1 1/2 × 2 2/3 = 2 1/3, perkalian keseluruhan dan pecahan secara terpisah",
        "right": "1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Berlatih 1/2 + 1/5.",
      "hint": "Setengah dan kelima adalah ukuran yang berbeda; carilah ukuran yang dapat ditulis dalam keduanya.",
      "answer": "7/10, karena setengahnya adalah lima persepuluh dan satu perlima adalah dua persepuluh",
      "feedback": {
        "correct": "Kedua pecahan ditulis ulang menjadi persepuluh sebelum ada hitungan yang ditambahkan.",
        "incorrect": "Sepuluh melayani kedua setengah dan seperlima: satu setengah adalah lima persepuluh dan satu persepuluh adalah dua persepuluh, jadi total tujuh persepuluh."
      }
    },
    {
      "id": "p2",
      "prompt": "Berlatih 2/3 × 3/4.",
      "hint": "Baca sebagai dua pertiga dari tiga perempat, jadi jawaban harus lebih kecil dari keduanya.",
      "answer": "1/2, karena enam per dua belas menyederhanakan menjadi setengah",
      "feedback": {
        "correct": "Jumlahnya dikalikan dan hasilnya disederhanakan, dan ukuran diperiksa terhadap kedua pecahan.",
        "incorrect": "Perkalian jumlah memberikan enam per dua belas, yang menyederhanakan menjadi setengah, dan setengah lebih kecil dari kedua pecahan."
      }
    },
    {
      "id": "p3",
      "prompt": "Berlatih 3/4 ÷ 1/8.",
      "hint": "Tanyakan berapa kali delapan bisa masuk ke dalam tiga suku.",
      "answer": "6, karena tiga perempat adalah enam per delapan",
      "feedback": {
        "correct": "Pembagian dijawab sebagai hitungan delapan, jadi aturan tidak diperlukan.",
        "incorrect": "Setiap kuartal memiliki dua perempat, jadi tiga perempat memiliki enam, dan enam perempat adalah keseluruhan tiga perempat."
      }
    },
    {
      "id": "p4",
      "prompt": "Berlatih 2 1/4 × 1 1/3.",
      "hint": "Mengubah kedua bilangan campuran menjadi pecahan yang tidak tepat sebelum dikalikan. Dua dan seperempat adalah sembilan perempat, dan satu dan pertiga adalah empat pertiga.",
      "answer": "3, karena 9/4 × 4/3 = 36/12 = 3",
      "feedback": {
        "correct": "Kedua bilangan campuran dikonversi terlebih dahulu, sehingga seluruh bagian tidak dapat dikalikan secara terpisah secara tidak sengaja.",
        "incorrect": "Dua dan seperempat adalah 9/4 dan satu dan satu adalah 4/3. Perkalian memberi 36/12, yang menyederhanakan menjadi 3; perkalian seluruh bagian dan bagian pecahan secara terpisah memberi 2 1/12 dan tidak merupakan angka yang sama."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Berlatih 2/5 + 1/2.",
      "modelAnswer": "9/10",
      "marking": [
        "Menulis ulang kedua pecahan ke penyebut umum sepuluh daripada menambahkan penghitung dan penyebut.",
        "Berikan sembilan persepuluh, yang lebih besar dari setengahnya."
      ],
      "check": {
        "accepted": [
          "9/10",
          "0.9"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang siswa menuliskan satu pertiga ditambah satu perempat sama dengan dua ketujuh dan mengatakan mereka menambahkan bagian atas dan bawah. Jelaskan mengapa jawaban itu tidak bisa benar, kemudian berikan jumlah yang benar.",
      "modelAnswer": "Penjumlahan denominator menambahkan dua ukuran bagian, yang menghasilkan ukuran bagian satu ketujuh yang tidak termasuk dalam pecahan. Jumlah dua pecahan positif harus lebih besar dari salah satu dari adend, dan dua ketujuh lebih kecil dari satu pertiga, sehingga gagal cek yang tidak membutuhkan aritmatika.",
      "marking": [
        "menyatakan bahwa denominator menamakan ukuran bagian dan tidak dapat ditambahkan.",
        "Menggunakan pemeriksaan ukuran: jumlah harus melebihi salah satu pecahan.",
        "Menulis ulang kedua pecahan dalam dua belas dan memberikan tujuh dua belas."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Tentukan 4 1/5 − 2 3/4. Beri jawaban Anda sebagai bilangan campuran.",
      "modelAnswer": "1 9/20",
      "marking": [
        "Mengubah kedua bilangan campuran menjadi pecahan yang tidak tepat: 21/5 dan 11/4.",
        "Menggunakan pengutus umum 20 dan mengurangi 55/20 dari 84/20 untuk mendapatkan 29/20.",
        "Mengubah 29/20 kembali ke 1 9/20."
      ],
      "check": {
        "accepted": [
          "1 9/20",
          "29/20",
          "1.45"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "structured",
      "prompt": "Seorang tukang roti memiliki tepung 3 3/4 kg. Setiap tumpukan kue penuh menggunakan 2/3 kg. Periksa jumlah tumpukan penuh. Cari tahu berapa banyak tepung yang tersisa.",
      "modelAnswer": "3 3/4 = 15/4. Pembagian dengan 2/3 sama dengan perkalian dengan 3/2: 15/4 × 3/2 = 45/8 = 5 5/8. Jadi 5 batch penuh dapat dibuat. Lima batch menggunakan 5 × 2/3 = 10/3 kg.",
      "marking": [
        "Mengubah 3 3/4 menjadi pecahan 15/4 yang tidak tepat (M1).",
        "Mengganti pembagian dengan 2/3 dengan perkalian dengan 3/2 yang saling berupa, atau menggunakan pembagian denominator umum yang setara (M1).",
        "Berhasil 45/8 atau 5 5/8 (A1).",
        "Menginterpretasikan kuos sebagai 5 batch penuh (A1).",
        "Menemukan massa yang tersisa sebagai 5/12 kg, membedakan dari bagian pecahan dari jumlah batch (A1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tulis 3 3/4 sebagai pecahan yang tidak tepat.",
            "marks": 1,
            "answer": 3.75,
            "accepted": [
              "15/4",
              "3.75"
            ],
            "explanation": "Tiga bilangan bulat adalah dua belas suku, dan tiga suku tambahan menjadi lima belas suku. Jadi 3 3/4 = 15/4. Penamaan tetap empat karena potongan masih suku."
          },
          {
            "id": "b",
            "prompt": "Berikan hasil kerja 3 3/4 ÷ 2/3. Tunjukkan hasil kerja dan berikan jawaban sebagai bilangan campuran.",
            "marks": 2,
            "answer": 5.625,
            "accepted": [
              "45/8",
              "5 5/8",
              "5.625"
            ],
            "method": {
              "id": "b:M1",
              "marks": 1,
              "prompt": "Tunjukkan pembagian yang berubah menjadi perkalian oleh pembagian komunan-denominator yang saling berupa atau setara.",
              "accept": [
                "15/4 × 3/2",
                "15/4 * 3/2",
                "15/4 ÷ 2/3",
                "45/12 ÷ 8/12",
                "45/12 / 8/12",
                "45 ÷ 8",
                "3 3/4 ÷ 2/3"
              ],
              "label": "pembagian yang benar dengan 2/3 (perkalian dengan 3/2 atau pembagian perempat delapan menjadi dua belas)"
            },
            "explanation": "15/4 ÷ 2/3 berarti berapa banyak dua pertiga yang cocok menjadi lima belas perempat. Pembagian dengan pecahan dikalikan dengan balasannya: 15/4 × 3/2 = 45/8. 45 per delapan adalah lima bilangan bulat dan lima per delapan, jadi 5 5/8. Metode denominator umum memberikan hitungan yang sama: 45/12 ÷ 8/12 = 45 ÷ 8 = 5 5/8."
          },
          {
            "id": "c",
            "prompt": "Berapa banyak batch FULL yang bisa dibuat oleh tukang roti?",
            "marks": 1,
            "answer": 5,
            "accepted": [
              "5",
              "5 batches",
              "five"
            ],
            "explanation": "Bagian ini memberikan 5 5/8 batch. Lima batch penuh menggunakan 5 × 2/3 = 10/3 = 3 1/3 kg, dan tepung yang tersisa tidak cukup untuk batch 2/3 kg lainnya. Jadi tukang roti dapat membuat 5 batch penuh. Bagian pecahan dari kuos adalah pecahan batch, bukan jumlah kilogram."
          },
          {
            "id": "d",
            "prompt": "Berapa banyak tepung yang tersisa? Beri jawabanmu dalam kilogram.",
            "marks": 1,
            "answer": 0.4166666666666667,
            "tolerance": {
              "abs": 0.0001
            },
            "accepted": [
              "5/12",
              "5/12 kg",
              "5/12kg",
              "0.4167",
              "0.417"
            ],
            "unit": "kg",
            "explanation": "Lima seri menggunakan 5 × 2/3 = 10/3 kg. Kurangi bahwa dari tepung yang dimulainya pembuat roti dengan: 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. 5/8 dalam 5 5/8 adalah lima per delapan dari seri, bukan lima per delapan dari kilogram. Satu seri adalah 2/3 kg, jadi bagian yang tersisa adalah 5/8 × 2/3 = 5/12 kg, yang setuju dengan pengurangan."
          }
        ]
      }
    },
    {
      "id": "a5",
      "kind": "structured",
      "prompt": "Tunjukkan hasil kerja Anda. Beri jawaban Anda sebagai bilangan campuran dalam bentuk termudah.",
      "modelAnswer": "2 1/3 = 7/3. Perkalian numerator dan denominator menghasilkan 7/3 × 3/4 = 21/12. Faktor umum dari 3 membatalkan: 21/12 = 7/4, yang merupakan 1 3/4. Jawaban lebih besar dari 3/4, karena dikalikan dengan angka yang lebih besar dari satu harus, dan lebih kecil dari 2 1/3, karena dikalikan dengan jumlah yang kurang dari satu harus.",
      "marking": [
        "Mengubah 2 1/3 menjadi pecahan 7/3 yang tidak tepat (M1).",
        "Mengganda penumper dan penamaan, kemudian menyederhanakan 21/12 menjadi 7/4 atau 1 3/4 (A1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tulis 2 1/3 sebagai pecahan yang tidak tepat.",
            "marks": 1,
            "answer": 2.3333333333333335,
            "tolerance": {
              "abs": 0.0001
            },
            "accepted": [
              "7/3",
              "2.3333",
              "2.333"
            ],
            "explanation": "Dua bilangan bulat adalah enam pertiga, karena setiap bilangan bulat berisi tiga pertiga. Tambahkan ketiga tambahan: enam pertiga ditambah satu pertiga adalah tujuh pertiga, jadi 2 1/3 = 7/3. Penamaan tetap tiga karena potongan masih tiga."
          },
          {
            "id": "b",
            "prompt": "Tentukan 2 1/3 × 3/4. Beri jawaban Anda sebagai bilangan campuran dalam bentuknya yang paling sederhana.",
            "marks": 1,
            "answer": 1.75,
            "accepted": [
              "7/4",
              "1 3/4",
              "1.75"
            ],
            "explanation": "Gunakan pecahan yang tidak tepat: 7/3 × 3/4 = 21/12. Kedua 21 dan 12 dibagi tiga, jadi 21/12 = 7/4. Tujuh perempat adalah satu bulat dan tiga perempat, ditulis 1 3/4. Tiga di numerator dan tiga di penyebut membatalkan sebelum perkalian, yang merupakan penyederhanakan yang sama yang dilakukan sebelumnya."
          }
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Seorang tukang roti memiliki 4 cangkir tepung dan setiap roti membutuhkan 2/3 cangkir. Seorang murid bekerja 4 × 2/3 = 8/3 dan mengatakan mereka dapat bakar dua dan sedikit roti. Beri jumlah roti yang benar. Jelaskan operasi yang ditanyakan pertanyaan.",
      "whyItTransfers": "Siswa harus memutuskan apakah situasi adalah bagian dari atau pertanyaan berapa banyak-fit, kemudian memilih operasi yang cocok. aritmatika dalam kedua pembacaan mudah; pembacaan adalah konsep, dan tidak terlihat dalam perhitungan telanjang.",
      "answer": "6 roti, karena 4 ÷ 2/3 = 4 × 3/2 = 12/2 = 6: pertanyaan ini bertanya berapa banyak dua pertiga cocok dalam empat cangkir, jadi itu adalah pembagian.",
      "marking": [
        "Dia memberikan 6 roti.",
        "Menulis divisi 4 ÷ 2/3 dan mengevaluasinya, atau menghitung dua pertiga hingga empat.",
        "Menjelaskan bahwa perkalian akan menjawab berapa banyak tepung yang digunakan, bukan berapa banyak roti yang cocok."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Berlatih 1/4 + 1/8.",
      "answer": "3/8, karena satu perempat adalah dua per delapan dan satu per delapan lebih membuat tiga.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Berlatih 3/5 × 5/6.",
      "answer": "1/2, karena 15ths mempermudah menjadi setengah.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Carilah 5/6 − 1/3, dan jelaskan mengapa enam adalah penyebut umum yang berguna.",
      "answer": "1/2. Satu pertiga adalah dua enam, dan lima enam dikurangi dua enam adalah tiga enam, yang menyederhanakan menjadi satu setengah.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Mengubah 3 2/5 menjadi pecahan yang tidak tepat, lalu perkalikannya dengan 5/17 dan menyederhanakan.",
      "answer": "3 2/5 = 17/5. Perkalian dengan 5/17 menghasilkan 85/85, yaitu 1. Mengubah pertama kali mengekspos faktor umum 17 dan 5.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Penamaan nama bagian ukuran dan penghitung menghitung bagian itu.",
    "Tambahkan atau kurangi hanya jika ukuran yang cocok. Tulis ulang ke pengutus umum pertama.",
    "Perkalian dua pecahan yang tepat menemukan bagian dari bagian. Produknya lebih kecil dari salah satu faktor. Faktor di atas satu dapat membuatnya lebih besar.",
    "Pembagian bertanya berapa banyak pembagi yang cocok. Itulah mengapa membalik pembagi dan perkalian memberikan jumlah yang sama.",
    "Angka campuran adalah bilangan bulat ditambah pecahan. Ubahnya menjadi pecahan yang tidak tepat sebelum Anda menambahkan, mengurangi, perkalian atau membagi."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap pecahan dibaca sebagai jumlah dan ukuran dalam kata-kata serta dalam notasi, sehingga penyebut tidak pernah terdengar sebagai angka kedua untuk ditambahkan."
    },
    {
      "need": "dyslexia",
      "alternative": "Langkah penyebut umum ditulis sebagai dua baris terpisah sebelum jumlah, sehingga penulisan ulang dan penjumlahan tidak pernah pada satu baris penuh."
    },
    {
      "need": "motor",
      "alternative": "Jawaban dapat dimasukkan sebagai pemutar dan penyebut secara terpisah, sehingga tidak ada pecahan yang ditumpuk yang harus ditarik dalam satu bidang."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice and assessments in this lesson are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for number.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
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
      "translator": "OpenMind research-based Indonesian draft; machine-translated draft awaiting native Indonesian teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
