import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Pecahan
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "fractions",
  "version": "1.1.1",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: fractions",
    "level": "Key Stage 3 to Foundation GCSE",
    "note": "Objective phrased against the published subject content. No specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tentukan bagian mana yang lebih besar, dan katakan mengapa, menggunakan ukuran potongan.",
      "evidence": "Diberi tiga delapan dan dua perlima, siswa menulis bahwa tiga delapan lebih kecil karena lima belas empat puluh lebih kecil dari enam belas empat puluh atau membandingkan masing-masing dengan setengah daripada karena delapan lebih besar dari empat."
    },
    {
      "statement": "Tulis pecahan setara. Katakan mengapa nilainya tetap sama.",
      "evidence": "Pelajar menghasilkan lima belas puluh untuk tiga perempat dan mengatakan bahwa perkalian bagian atas dan bawah dengan jumlah yang sama menamakan kembali potongan tanpa mengubah berapa banyaknya."
    },
    {
      "statement": "Tempatkan pecahan pada garis bilangan dari nol ke satu. Baca tempatnya sebagai ukurannya.",
      "evidence": "Pelajar menempatkan lima per delapan ke kanan dari satu setengah dan kiri dari satu, dan mengatakan mengapa itu lebih dekat ke satu setengah daripada satu."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "division",
      "multiplication"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Sebuah batang cokelat dipotong menjadi empat bagian yang sama dan Anda makan satu. Sebuah batang yang sama kedua dipotong menjadi delapan bagian yang sama dan anda makan satu dari mereka. Bagian mana yang lebih besar, dan mengapa?",
        "answer": "Potong bar yang sama menjadi lebih banyak potongan membuat setiap potongan lebih kecil, jadi yang ke-8 adalah setengah ukuran dari seperempat.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d2",
        "question": "Apa yang berarti dua belas dibagi tiga, dalam kata-kata?",
        "answer": "Atau berapa banyak kelompok tiga yang cocok dalam dua belas, atau berapa besar setiap bagian ketika dua belas dibagi menjadi tiga bagian yang sama.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d3",
        "question": "Apa yang 3 dikalikan 4 dan apa yang 2 dikalikan 4?",
        "answer": "12 dan 8. Mengulangi penghitung dan penyebut dengan jumlah yang sama adalah bagaimana membuat pecahan setara. Jika fakta-fakta ini tidak pasti, bangun mereka dengan kelompok yang sama sebelum melanjutkan.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Dua teman memesan pizza ukuran yang sama. Salah satu memotong pizza ke empat potong dan makan satu. yang lain memotongnya ke delapan potong dan makan satu, keduanya mengatakan mereka memiliki potong. Salah satu dari mereka makan dua kali lebih banyak pizza.",
    "why": "Kedua hal ini dapat benar sekaligus. Sebuah pecahan adalah dua angka dengan dua pekerjaan yang berbeda. Angka bawah adalah ukuran setiap bagian. Ini mengatakan berapa banyak bagian yang dipotong. Angka atas menghitung bagian yang Anda miliki. Kebanyakan kesalahan pecahan berasal dari pertukaran kedua pekerjaan. Pelajaran ini juga menggunakan perkalian untuk membuat pecahan yang sama. Jika perkalian tidak aman, bangunlah terlebih dahulu dengan kelompok yang sama."
  },
  "explanation": [
    {
      "heading": "Sebuah pecahan menghitung potongan satu ukuran",
      "paragraphs": [
        "Tulislah pecahan sebagai dua bilangan bulat yang ditumpuk dengan garis di antara mereka. Dalam lima delapan, jumlah yang lebih rendah disebut denominator. Ini mencatat berapa banyak potongan yang sama seluruh dipotong ke dalam. Angka atas disebut numerator. Ini menghitung berapa banyak dari potongan yang Anda ambil. Setiap potongan adalah kelima di sini, jadi lima dari mereka membuat lima delapan. Garis berarti keluar, bukan pengurangan. Baca pecahan sebagai lima potongan, masing-masing dari satu delapan.",
        "Sebuah pecahan satuan memiliki penghitung satu. Perlima adalah pecahan satuan, dan kedelapan adalah yang lain. Pengarang yang lebih besar berarti potongan yang lebih kecil. Potong satu kue menjadi lima bagian yang sama dan setiap bagian adalah kelima. Potong kek yang sama menjadi delapan bagian dan setiap bagian lebih kecil. Setiap bagian harus berkurangan ketika keseluruhan dibagi lebih banyak. Kue itu sendiri tidak tumbuh. Jadi satu per delapan kurang dari seperlima, meskipun delapan lebih dari lima. Angka bawah memberi tahu Anda ukuran potongan. Tidak pernah memberi tahu Anda berapa banyak potongan yang Anda miliki."
      ]
    },
    {
      "heading": "Satu jumlah, banyak nama",
      "paragraphs": [
        "Perkalian numerator dan denominator dengan angka yang sama membuat pecahan setara. Ambil setengah dan perkalian kedua angka dengan tiga. Anda mendapatkan tiga keenam. Bagian-bagian sekarang lebih kecil dan ada lebih dari mereka. Jumlah total tetap sama persis. Itulah mengapa tanda setara cocok antara dua pecahan. Anda mengubah nama, bukan nilai. Dua pertiga menjadi empat keenam, kemudian enam sembilan, kemudian delapan dua belas. Setiap langkah tetap nilai yang sama. Aturan asumsikan Anda perkalian kedua bilangan dengan nilai non-nol yang sama.",
        "Untuk membandingkan dua pecahan, berikan mereka denominator yang sama. Tiga perempat dan dua pertiga tidak dapat dibandingkan dengan angka atas mereka saja. Tulis ulang tiga perempat sebagai sembilan perempat. Tulis ulang dua perempat sebagai delapan perempat. Sekarang potongan-potongan yang sesuai dalam ukuran, sehingga hitungan memutuskan. Sembilan lebih dari delapan, jadi tiga perempat lebih besar. Gagasan yang sama menyederhanakan pecahan. Carilah faktor umum dari kedua angka. Dua belas atas delapan belas membagi atas dan bawah dengan enam, memberikan dua pertiga. Hentikan ketika tidak ada faktor di atas satu yang tersisa. Batalkan asumsi faktor yang Anda hapus tidak nol."
      ]
    },
    {
      "heading": "Fraksi A adalah satu angka pada garis",
      "paragraphs": [
        "Setiap pecahan adalah satu titik pada garis bilangan. Tiga perempat terletak di antara nol dan satu. Ini lebih dekat dengan satu daripada nol. Setelah Anda melihat pecahan sebagai titik, membandingkan dan menambahkan menjadi lebih mudah. Anda membandingkan posisi, bukan melakukan jongling aturan. Sebuah pecahan yang tidak tepat seperti tujuh perempat juga merupakan titik. tujuh perempat lebih dari satu. Tuliskan sebagai satu keseluruhan dan tiga perempat, yang kita sebut satu dan tiga perempat. tujuh perempat dibagi empat untuk memberi satu dengan tiga tersisa.",
        "Garis bilangan memberikan tes cepat terhadap setengah. Perkalian numerator dan bandingkan dengan penyebut. Jika ganda lebih kecil, pecahan berada di bawah setengah. Tiga per delapan memberi enam, yang kurang dari delapan. Jadi tiga per delapan adalah di bawah setengah. Dua per lima memberi empat, yang kurang dari lima. Jadi dua per lima juga di bawah setengah. Untuk memilih di antara mereka, tulis ulang keduanya dengan penyebut umum. Tes ini masih berasumsi penyebut positif."
      ]
    },
    {
      "heading": "Desimal dan persentase menamakan angka yang sama",
      "paragraphs": [
        "Tiga perempat dapat ditulis sebagai nol poin tujuh lima. Jumlah yang sama juga tujuh puluh lima persen. Mengubah bentuk tidak pernah mengubah ukuran angka. Sebuah pecahan, desimal dan persentase adalah tiga cara untuk menulis satu nilai. Melihat tiga perempat jelas membuat kedua topik kemudian lebih sederhana. Tanpa gambar itu, persentase dapat terasa seperti seperangkat trik. Kesenjangan benar-benar akan berada dalam gagasan pecahan. Menggembalakan gambar mental yang sama di semua tiga bentuk."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Jumlah yang sama, ditulis tiga cara. Setiap baris adalah satu angka.",
      "notation": "3/4 = 0.75 = 75%",
      "caption": "Tiga perempat, nol poin tujuh lima dan tujuh puluh lima persen. ketiga duduk di satu titik di garis. tanda-tanda sama benar. hanya nama berubah."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Dua bar berukuran yang sama. Bar atas memiliki empat bagian, dan tiga berbayar. Bar bawah memiliki delapan bagian, dan enam berbayar. Kedua bar menunjukkan jumlah berbayar yang sama. Itu adalah apa yang berarti tiga perempat sama dengan enam per delapan.",
      "notation": "3/4 = 6/8",
      "caption": "Potong setiap seperempat menjadi dua, Anda mendapatkan dua kali lebih banyak potongan. Setiap potongan setengah besar. Jumlah yang berbayar tidak bergerak. Itulah mengapa perkalian kedua bagian mempertahankan nilai.",
      "figure": {
        "spec": {
          "kind": "bar",
          "rows": [
            {
              "parts": [
                {
                  "label": "1/4",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "1/4",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "1/4",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "1/4",
                  "units": 1
                }
              ],
              "totalLabel": "4 bagian · 3 berbayar = 3/4"
            },
            {
              "parts": [
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1
                },
                {
                  "label": "",
                  "units": 1
                }
              ],
              "totalLabel": "8 bagian · 6 berbayar = 6/8"
            }
          ]
        },
        "caption": "Bar atas memiliki tiga dari empat perempatnya yang ditayangi. Memotong setiap perempat menjadi dua bagian menghasilkan bar bawah: enam dari delapan potongan yang sama yang ditayangi, jumlah yang sama dalam dua kali lebih banyak potongan."
      }
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "garis dari nol ke satu. itu menandakan setengah, kemudian seperempat, kemudian perempat. tiga perempat berada di tiga perempat jalan sepanjang. lima perempat berada di sebelah tengah.",
      "caption": "Posisi adalah ukuran. Lima per delapan adalah lebih dari setengah. Lima lebih dari setengah dari delapan. Anda dapat melihat itu tanpa angka bawah umum.",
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
              "value": 0.125,
              "label": "1/8"
            },
            {
              "value": 0.25,
              "label": "1/4"
            },
            {
              "value": 0.375,
              "label": "3/8"
            },
            {
              "value": 0.5,
              "label": "1/2"
            },
            {
              "value": 0.625,
              "label": "5/8"
            },
            {
              "value": 0.75,
              "label": "3/4"
            },
            {
              "value": 0.875,
              "label": "7/8"
            },
            {
              "value": 1,
              "label": "1"
            }
          ],
          "marks": [
            {
              "value": 0.75,
              "label": "3/4 = 6/8",
              "tone": "accent"
            }
          ]
        },
        "caption": "Tiga perempat dan enam perempat mendarat di titik yang sama, karena memotong setiap perempat menjadi setengah menggandakan hitungan tanpa mengubah jumlah. Lima perempat adalah di sebelah kiri dari titik itu dan ke kanan dari satu setengah."
      }
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Yang lebih besar, tiga per delapan atau dua per lima?",
      "steps": [
        {
          "move": "Lihatlah ukuran potongan pertama. Satu pecahan menghitung delapan. yang lain menghitung lima. Anda tidak dapat membandingkan angka atas belum.",
          "why": "Tiga dan dua hanya dapat dibandingkan jika kedua hitungan menggunakan potongan ukuran yang sama."
        },
        {
          "move": "Tulis ulang kedua pecahan dengan empat puluh di bagian bawah. Tiga delapan menjadi lima belas empat puluh. Dua perlima menjadi enam belas empat puluh.",
          "why": "Empat puluh adalah angka terkecil yang dibagi dua delapan dan lima."
        },
        {
          "move": "Perbandingan hitungan empat puluh. 15 adalah kurang dari 16. Jadi tiga per delapan adalah pecahan yang lebih kecil.",
          "why": "Setelah potongan-potongan memiliki ukuran yang sama, angka atas adalah hitungan biasa. 15 dari ukuran adalah kurang dari 16 dari ukuran yang sama."
        }
      ],
      "answer": "tiga perempat delapan lebih kecil dari dua perlima (15/40 vs 16/40, jadi 3/8 < 2/5)"
    },
    {
      "id": "w2",
      "prompt": "Satu resep menggunakan tiga perempat tas tepung, yang lain menggunakan lima per enam.",
      "steps": [
        {
          "move": "Carilah dasar umum untuk seperempat dan keenam.",
          "why": "Sekarang potongan-potongan itu berbeda ukuran. Anda tidak bisa membandingkannya atau mengurangi sampai mereka cocok. 12 adalah jumlah terkecil yang dibagi empat dan enam keduanya."
        },
        {
          "move": "Konversi keduanya. Tiga perempat adalah sembilan per dua belas. Lima per enam adalah sepuluh per dua belas.",
          "why": "Setiap langkah mengalikan bagian atas dan bawah dengan jumlah yang sama. Jumlah tepung tidak berubah. Hanya jumlah yang berubah."
        },
        {
          "move": "Bandingkan sepuluh per dua belas dengan sembilan per dua belas. sepuluh minus sembilan adalah satu per dua belas.",
          "why": "Bagian yang sama berarti Anda dapat mengurangi jumlah langsung. Jawaban adalah satu dua belas dari sebuah tas. Ini bukan satu dua belas dari resep."
        }
      ],
      "answer": "lima per enam lebih besar, dengan 1/12 dari kantong"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Satu per delapan lebih besar dari seperempat, karena delapan lebih besar dari empat.",
      "whyItFails": "Angka bawah menghitung potongan. Angka bawah yang lebih besar berarti setiap potongan lebih kecil. Potong satu bar menjadi delapan, bukan empat. Setiap potongan setengah dari ukuran itu. Angka bawah menggambarkan potongan. Mereka tidak menggambarkan jumlahnya.",
      "correction": "Baca bagian bawah sebagai ukuran dan bagian atas sebagai hitungan. Sebuah batang dipotong menjadi delapan memiliki potongan yang lebih kecil daripada batang yang sama dipotong menjadi empat. Lebih banyak potongan berbagi keseluruhan yang sama.",
      "contrast": {
        "wrong": "1/8 > 1/4 karena 8 > 4",
        "right": "1/8 < 1/4 karena delapan adalah setengah dari ukuran kuartal"
      }
    },
    {
      "id": "m2",
      "belief": "Dua pecahan dengan nomor bawah yang berbeda dapat dibandingkan dengan melihat angka atas mereka.",
      "whyItFails": "Angka atas menghitung potongan. Sebuah potongan besar dan potongan kecil tidak sama. Dua potongan besar dan tiga potongan kecil tidak dapat dihitung satu sama lain. Buat potongan ukuran yang sama terlebih dahulu. Membandingkan bagian atas saja menjawab pertanyaan yang berbeda.",
      "correction": "Buatlah potongan-potongan yang sama ukuran pertama, carilah dasar umum, lalu bandingkan jumlahnya atau bandingkan setiap pecahan dengan setengah.",
      "contrast": {
        "wrong": "3/8 > 2/5 karena 3 > 2",
        "right": "3/8 < 2/5 karena 15/40 < 16/40"
      }
    },
    {
      "id": "m3",
      "belief": "Menambahkan dua pecahan berarti menambahkan bagian atas dan bagian bawah.",
      "whyItFails": "Jika Anda menambahkan bagian bawah, maka jumlahnya tidak akan dibuat dari bagian yang Anda mulai dengan. Satu setengah ditambah setengah akan menjadi dua perempat. Tapi dua setengah adalah satu keseluruhan.",
      "correction": "Tambahkan jumlah potongan yang sudah ukuran yang sama. Jika bagian bawahnya cocok, tambahkan hanya bagian atasnya. Jika tidak cocok, ubah dulu. Kemudian tambahkan bagian atasnya.",
      "contrast": {
        "wrong": "1/2 + 1/2 = 2/4",
        "right": "1/2 + 1/2 = 2/2 = 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Yang mana yang lebih besar, dua pertiga atau tiga perlima? Tunjukkan penyebut umum yang Anda gunakan.",
      "hint": "Angka terkecil yang dibagi tiga dan lima menjadi lima belas. Ubah kedua pecahan menjadi lima belas sebelum membandingkan.",
      "answer": "dua pertiga lebih besar: 2/3 = 10/15 dan 3/5 = 9/15",
      "feedback": {
        "correct": "Anda mengubah keduanya menjadi 15 dan membandingkan 10 dengan 9.",
        "incorrect": "Periksa nomor yang Anda ubah. Jika puncak dibandingkan langsung, potongan masih berbeda ukuran mengubah kedua menjadi lima belas pertama."
      }
    },
    {
      "id": "p2",
      "prompt": "Tuliskan pecahan setara dengan tiga perempat dengan denominator dua puluh.",
      "hint": "Tanyakan berapa empat dikalikan menjadi dua puluh, lalu dikalikan puncak dengan jumlah yang sama.",
      "answer": "lima belas puluh",
      "feedback": {
        "correct": "Empat kali lima adalah dua puluh, jadi tiga kali lima adalah lima belas.",
        "incorrect": "Jika Anda menulis tiga puluh, hanya bagian bawah yang berubah yang membuat pecahan lima kali lebih kecil."
      }
    },
    {
      "id": "p3",
      "prompt": "Tuliskan lima delapan, satu setengah dan sembilan belas urutan, terkecil pertama.",
      "hint": "16th adalah sebutan umum untuk ketiga.",
      "answer": "Setengah, kemudian sembilan belas, kemudian lima delapan",
      "feedback": {
        "correct": "Dalam 16th tiga adalah delapan, sembilan dan sepuluh, jadi urutan adalah satu setengah, sembilan 16th, lima delapan.",
        "incorrect": "Periksa konversi lima delapan: delapan kali dua adalah enam belas, jadi bagian atas juga harus berlipat ganda menjadi sepuluh."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa satu per delapan lebih kecil dari seperempat.",
      "modelAnswer": "Angka bawah menunjukkan berapa banyak potongan yang sama seluruhnya dipotong, jadi menggambarkan ukuran setiap potongan bukan berapa banyak yang Anda miliki. Memotong keseluruhan yang sama menjadi delapan bagian daripada empat membuat setiap bagian setengah lebih besar, jadi satu per delapan adalah setengah dari seperempat.",
      "marking": [
        "menyatakan bahwa denominator menggambarkan jumlah (atau ukuran) potongan, bukan jumlah yang diambil.",
        "Menggunakan keseluruhan yang sama dipotong menjadi lebih banyak potongan, jadi setiap potongan harus lebih kecil.",
        "Kesimpulan bahwa satu per delapan lebih kecil dari seperempat, sesuai dengan alasan."
      ]
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Sam menuliskan satu setengah ditambah satu setengah sama dengan dua suku. Jelaskan apa yang salah dan berikan jawaban yang benar.",
      "modelAnswer": "Sam menambahkan denominator, yang mengubah ukuran potongan dalam jawaban. Setengah dan setengah sudah ukuran yang sama, jadi hanya angka atas yang harus ditambahkan: satu ditambah satu adalah dua setengah, yang merupakan satu keseluruhan. Jawaban adalah satu, bukan dua suku.",
      "marking": [
        "Mengidentifikasi bahwa menambahkan denominator mengubah ukuran potongan.",
        "menyatakan bahwa pecahan dengan sebutan yang sama ditambahkan dengan menambahkan penghitung hanya.",
        "Memberikan jawaban yang benar dari satu keseluruhan."
      ]
    },
    {
      "id": "a3",
      "kind": "diagram",
      "prompt": "Bar dibagi menjadi empat bagian yang sama dan tiga dari mereka berbayar.",
      "modelAnswer": "Setiap dari empat bagian yang sama adalah seperempat. Tiga dari mereka berbayar, jadi pecahan berbayar adalah tiga perempat. Penamaan adalah empat karena keseluruhan dipotong menjadi empat bagian yang sama, sedangkan penghitung adalah tiga karena tiga dari bagian itu berbayar.",
      "marking": [
        "Mengakui satu bagian yang sama sebagai seperempat dari keseluruhan.",
        "Mengenali bagian yang tidak berbayar sebagai suku yang tersisa.",
        "Menghubungkan tiga suku yang berbayar dengan pecahan tiga suku.",
        "Menghubungkan penyebut empat dengan jumlah bagian yang sama dalam keseluruhan."
      ],
      "diagram": {
        "width": 360,
        "height": 150,
        "caption": "Sebuah segi empat dibagi menjadi empat bagian vertikal yang sama. Tiga bagian kiri berbayar dan bagian kanan tidak berbayar. Posisi 1 menandai satu bagian berbayar (seperempat dari batang). Posisi 2 menandai bagian yang tidak berbayar (empat terakhir). Posisi 3 menandai bagian bawah batang (keseluruhan dipotong menjadi empat bagian yang sama, penamaan). Posisi 4 menandai bagian atas batang (bagian berbayar dihitung, tiga, pemutar).",
        "shapes": [
          {
            "kind": "rect",
            "x": 20,
            "y": 30,
            "width": 80,
            "height": 70,
            "filled": true
          },
          {
            "kind": "rect",
            "x": 100,
            "y": 30,
            "width": 80,
            "height": 70,
            "filled": true
          },
          {
            "kind": "rect",
            "x": 180,
            "y": 30,
            "width": 80,
            "height": 70,
            "filled": true
          },
          {
            "kind": "rect",
            "x": 260,
            "y": 30,
            "width": 80,
            "height": 70
          }
        ],
        "targets": [
          {
            "id": "t1",
            "x": 60,
            "y": 65
          },
          {
            "id": "t2",
            "x": 300,
            "y": 65
          },
          {
            "id": "t3",
            "x": 180,
            "y": 125
          },
          {
            "id": "t4",
            "x": 140,
            "y": 18
          }
        ],
        "labels": [
          {
            "id": "l1",
            "text": "Bagian berbayar tunggal A: seperempat dari batang",
            "targetId": "t1"
          },
          {
            "id": "l2",
            "text": "Bagian yang tidak berbayar: kuartal terakhir",
            "targetId": "t2"
          },
          {
            "id": "l3",
            "text": "Di bawah batang: seluruh dipotong menjadi empat bagian yang sama, sebutan",
            "targetId": "t3"
          },
          {
            "id": "l4",
            "text": "Di atas bar: bagian berbayar dihitung, tiga, penghitung",
            "targetId": "t4"
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Tuliskan pecahan setara dengan dua pertiga dengan denominator dua belas.",
      "modelAnswer": "8/12",
      "marking": [
        "Mengulangi penyebut dengan empat sampai 12.",
        "Perkalikan numerator dengan faktor yang sama, empat, untuk mendapatkan delapan.",
        "menyatakan bahwa nilai tidak berubah karena kedua bagian diukur dengan angka yang sama."
      ],
      "check": {
        "accepted": [
          "8/12",
          "eight twelfths",
          "eight-twelfths"
        ]
      }
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Tempatkan lima delapan di garis bilangan antara nol dan satu. Apakah lebih dekat ke setengah atau ke satu? Jelaskan menggunakan posisi, bukan desimal.",
      "modelAnswer": "Lima delapan adalah setengah, karena lima lebih dari setengah dari delapan. Satu setengah adalah empat delapan, jadi lima delapan adalah satu delapan di atas setengah. Itu adalah tiga delapan di bawah satu. Satu delapan adalah jarak yang lebih kecil dari tiga delapan, jadi lima lapan lebih dekat dengan setengah daripada satu.",
      "marking": [
        "Menemukan lima per delapan antara satu setengah dan satu, tidak di bawah satu setengah.",
        "Menggunakan delapan sebagai unit umum: satu setengah adalah empat delapan.",
        "Membandingkan jarak satu delapan dan tiga delapan dan menyimpulkan bahwa itu lebih dekat setengah."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Dua kelas yang sama ukuran mengikuti tes yang sama. Tiga perlima lulus kelas A dan lima per delapan lulus kelas B. Kelas mana yang memiliki pass saham yang lebih besar?",
      "whyItTransfers": "Perbandingan adalah yang sama dengan contoh yang dibuat, tetapi model bar yang akrab hilang dan jumlahnya digambarkan sebagai bagian dari kelompok dan bukan bagian dari bentuk.",
      "answer": "Kelas B: lima delapan lebih besar dari tiga perlima, karena di empat puluh mereka adalah dua puluh lima empat puluh versus dua puluh empat empat.",
      "marking": [
        "Memilih metode perbandingan yang valid (penyebut umum atau perbandingan dengan setengah).",
        "Menampilkan nilai yang dikonversi atau alasan yang menetapkan urutan.",
        "Nama Kelas B dan menghubungkan kesimpulan dengan perbandingan."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tanpa kalkulator, katakan yang lebih besar: tujuh belas atau empat tujuh.",
      "answer": "Tujuh belas: dalam delapan puluh empat mereka adalah empat puluh sembilan delapan puluh empat melawan empat puluh delapan delapan empat. Tujuh belas adalah satu delapan puluh empat lebih besar, jadi penyebut umum memutuskan meskipun perbedaan kecil.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tulis nol poin enam sebagai pecahan dalam bentuknya yang paling sederhana, dan jelaskan hubungan dengan persepuluh.",
      "answer": "Tiga perlima, karena nol poin enam adalah enam per sepuluh dan kedua bagian dibagi dua.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Seorang siswa mengatakan satu sembilan lebih besar dari satu sepuluh karena sembilan lebih besar dari sepuluh. Apa yang akan Anda katakan kepada mereka?",
      "answer": "Angka bawah adalah jumlah potongan seluruhnya dipotong, jadi angka sembilan adalah potongan yang lebih besar dari angka sepuluh di sini siswa memiliki urutan yang benar secara kebetulan dan alasan yang salah, yang akan gagal pada pertanyaan berikutnya.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Angka bawah adalah ukuran setiap bagian. Ini disebut penamaan. Angka atas menghitung bagian, dan itu adalah penghitung.",
    "Lebih banyak potongan berarti potongan yang lebih kecil.",
    "Kalikan bagian atas dan bawah dengan angka yang sama, ganti nama, jumlahnya tetap sama.",
    "Sebuah pecahan adalah satu angka di satu tempat di garis. Desimal dan persentase adalah tempat yang sama dalam notasi lain."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap pecahan diumumkan sebagai kata tiga per delapan dan model bar digambarkan sebagai jumlah bagian yang berbayar dari jumlah bagian yang sama."
    },
    {
      "need": "dyslexia",
      "alternative": "Paragraf pendek dan setiap contoh yang digarap mengulangi tiga langkah yang sama dalam urutan yang sama, sehingga struktur dapat diprediksi bahkan ketika angka berubah."
    },
    {
      "need": "motor",
      "alternative": "Tidak ada yang perlu ditarik dalam pelajaran. Jawaban ditik atau dipilih, dan baris angka dapat dibaca tanpa interaksi."
    },
    {
      "need": "colour-vision",
      "alternative": "Bagian yang berbayar dari model bar dibedakan oleh pola dan jumlah tertulis, bukan hanya oleh warna."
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
      "attribution": "Objective phrased against the published GCSE mathematics subject content for number.",
      "reproduction": "none",
      "note": "Cited for scope only. No specification or textbook text is reproduced, and no question is copied."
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
      "lessonVersion": "1.1.1"
    }
  ]
};
