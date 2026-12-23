import type { AuthoredLesson } from "../../../lesson-contract";

export const INDONESIAN_LESSON: AuthoredLesson = {
  "conceptId": "work-power",
  "subject": "physics",
  "curriculum": {
    "reference": "Fisika GCSE, energi: usaha, daya dan efisiensi",
    "level": "Tahap Kunci 4",
    "note": "Cakupan mengacu pada isi mata pelajaran fisika GCSE yang diterbitkan untuk usaha, daya dan efisiensi. Contoh mengangkat beban dan mesin adalah contoh asli."
  },
  "objectives": [
    {
      "statement": "Menghitung usaha yang dilakukan ketika sebuah gaya memindahkan benda sejauh jarak tertentu dalam arah gaya.",
      "evidence": "Untuk massa 2 kg yang diangkat 1.5 m, siswa menghitung usaha melawan gravitasi sebesar 29.4 J."
    },
    {
      "statement": "Menghitung daya sebagai usaha dibagi waktu dan menyebutkan satuannya.",
      "evidence": "Siswa menemukan bahwa melakukan usaha 29.4 J dalam 0.5 s memerlukan daya 58.8 W."
    },
    {
      "statement": "Menghitung efisiensi sebagai keluaran berguna dibagi masukan total dan menjelaskan ke mana energi yang tersisa pergi.",
      "evidence": "Siswa menemukan efisiensi 0.75 untuk sebuah motor yang memakai 200 J untuk menghasilkan 150 J kerja berguna dan menjelaskan 50 J yang berpindah ke lingkungan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "energy-conservation"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Apa prinsip kekekalan energi?",
        "answer": "Energi tidak dapat diciptakan atau dimusnahkan; energi berpindah antar penyimpanan, dengan jumlah totalnya tetap.",
        "targets": [
          "energy-conservation"
        ]
      },
      {
        "id": "d2",
        "question": "Apa itu energi potensial gravitasi, dan bagaimana cara menghitungnya?",
        "answer": "Energi yang tersimpan pada benda yang dinaikkan dalam medan gravitasi; di dekat Bumi besarnya mgh.",
        "targets": [
          "energy-conservation"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Mengangkat kotak ke rak dan membawanya naik tangga dapat melakukan usaha yang sama melawan gravitasi, tetapi tangga membutuhkan waktu lebih lama. Usaha mengukur energi yang dipindahkan oleh gaya; daya mengukur seberapa cepat perpindahan itu terjadi. Lampu 60 W memindahkan 60 J setiap sekon, sedangkan ketel listrik 1,200 W memindahkan 60 J yang sama dalam seperdua puluh sekon.",
    "why": "Usaha dan daya sering dianggap sinonim untuk 'tenaga', dan itu menyembunyikan fisikanya. Usaha adalah gaya dikali perpindahan searah gaya, jadi membawa kotak secara mendatar tidak melakukan usaha melawan gravitasi walaupun melelahkan. Daya adalah laju perpindahan energi, dan efisiensi membandingkan keluaran berguna dengan masukan total."
  },
  "explanation": [
    {
      "heading": "Usaha adalah gaya dikali perpindahan searah gaya",
      "paragraphs": [
        "Sebuah gaya melakukan usaha ketika gaya itu memindahkan sesuatu sepanjang garis kerjanya. Persamaannya W = Fs. F adalah gaya dalam newton, dan s adalah perpindahan dalam meter. Perpindahan harus diukur sepanjang arah gaya. Satuannya joule, yaitu satu newton meter. Angkat massa 2 kg setinggi 1.5 m. Beratnya 2 × 9.8 = 19.6 N. Maka usahanya 19.6 × 1.5 = 29.4 J. Usaha itu adalah energi yang berpindah ke penyimpanan gravitasi. Turunkan massa sejauh jarak yang sama dan penyimpanan itu mengembalikan energinya.",
        "Gaya dan perpindahan harus searah agar seluruh jarak dihitung. Kotak yang dibawa mendatar melintasi ruangan tidak bertambah tingginya. Beratnya menarik lurus ke bawah, sedangkan geraknya ke samping. Keduanya tegak lurus, jadi berat tidak melakukan usaha. Rumus ini menganggap gaya tetap konstan. Rumus ini juga menganggap gaya mengarah sepanjang gerak. Bila tidak, gunakan hanya bagian gaya yang searah garis itu. Troli yang didorong di lantai adalah kasus sederhana. Dorongan bekerja searah gerak, jadi seluruh dorongan dihitung. Gesekan bekerja ke arah sebaliknya, jadi gesekan melakukan usaha negatif. Pembawa kotak tetap lelah. Serat otot melakukan usaha internal, dan itu adalah gaya yang berbeda."
      ],
      "taught": {
        "paragraphs": [
          "Sebuah gaya melakukan usaha ketika gaya itu memindahkan sesuatu sepanjang garis kerjanya. Persamaannya W = Fs. F adalah gaya dalam newton, dan s adalah perpindahan dalam meter. Perpindahan harus diukur sepanjang arah gaya. Satuannya joule, yaitu satu newton meter.",
          "Angkat massa 2 kg setinggi 1.5 m. Beratnya 2 × 9.8 = 19.6 N. Maka usahanya 19.6 × 1.5 = 29.4 J. Usaha itu adalah energi yang berpindah ke penyimpanan gravitasi. Turunkan massa sejauh jarak yang sama dan penyimpanan itu mengembalikan energinya.",
          "Gaya dan perpindahan harus searah agar seluruh jarak dihitung. Kotak yang dibawa mendatar melintasi ruangan tidak bertambah tingginya. Beratnya menarik lurus ke bawah, sedangkan geraknya ke samping. Keduanya tegak lurus, jadi berat tidak melakukan usaha.",
          "Rumus ini menganggap gaya tetap konstan. Rumus ini juga menganggap gaya mengarah sepanjang gerak. Bila tidak, gunakan hanya bagian gaya yang searah garis itu. Troli yang didorong di lantai adalah kasus sederhana. Dorongan bekerja searah gerak, jadi seluruh dorongan dihitung. Gesekan bekerja ke arah sebaliknya, jadi gesekan melakukan usaha negatif.",
          "Pembawa kotak tetap lelah. Serat otot melakukan usaha internal, dan itu adalah gaya yang berbeda."
        ],
        "keyTerms": [
          "usaha",
          "perpindahan",
          "joule"
        ],
        "question": "Sebuah gaya 50 N memindahkan peti 4 m searah gaya. Berapa usaha yang dilakukan?",
        "choices": [
          {
            "text": "200 J",
            "correct": true,
            "why": "W = F s = 50 N × 4 m = 200 J."
          },
          {
            "text": "54 J",
            "correct": false,
            "why": "Kalikan gaya dengan jarak; jangan dijumlahkan."
          },
          {
            "text": "12.5 J",
            "correct": false,
            "why": "Itu membagi gaya dengan jarak, bukan mengalikannya."
          },
          {
            "text": "200 N",
            "correct": false,
            "why": "Usaha diukur dalam joule, bukan newton."
          }
        ],
        "why": "Usaha adalah gaya dikali perpindahan searah gaya.",
        "rule": "Usaha adalah W = Fs, diukur dalam joule, dan hanya perpindahan searah gaya yang dihitung.",
        "quickGo": {
          "prompt": "Sebuah kotak dibawa mendatar melintasi ruangan pada ketinggian tetap. Berapa usaha yang dilakukan gravitasi pada kotak itu?",
          "choices": [
            {
              "text": "Nol, karena gravitasi tegak lurus terhadap gerak",
              "correct": true,
              "why": "Berat mengarah ke bawah dan geraknya ke samping, jadi tidak ada perpindahan searah gaya."
            },
            {
              "text": "m g h, karena kotak memiliki berat",
              "correct": false,
              "why": "Ketinggiannya tidak berubah, jadi perpindahan vertikalnya nol."
            },
            {
              "text": "Sama dengan gaya dikali panjang ruangan",
              "correct": false,
              "why": "Gaya dan perpindahan tegak lurus, jadi hasil kalinya searah gaya adalah nol."
            },
            {
              "text": "Usaha negatif",
              "correct": false,
              "why": "Gravitasi melakukan usaha nol di sini, bukan usaha negatif."
            }
          ],
          "why": ""
        },
        "formula": {
          "notation": "W = Fs",
          "meaning": "W adalah usaha dalam joule, F adalah gaya dalam newton, dan s adalah perpindahan dalam meter searah gaya.",
          "example": "Berat 19.6 N yang diangkat 1.5 m menghasilkan W = 19.6 × 1.5 = 29.4 J."
        }
      }
    },
    {
      "heading": "Daya adalah laju melakukan usaha",
      "paragraphs": [
        "Daya adalah P = W/t, dan diukur dalam watt. Satu watt adalah satu joule per sekon. Lakukan usaha 29.4 J dalam 0.5 s maka kamu memerlukan 58.8 W. Lakukan usaha yang sama dalam 2 s maka kamu hanya memerlukan 14.7 W. Energi yang dipindahkan sama. Hanya lajunya yang berubah. Lampu 60 W memindahkan 60 J setiap sekon. Ketel 1,200 W memindahkan 60 J dalam seperdua puluh sekon. Mesin yang lebih berdaya tidak selalu melakukan usaha lebih banyak. Mesin itu melakukan usaha yang sama lebih cepat. Usaha total adalah daya dikali waktu, jadi W = Pt.",
        "Gagasan ini berlaku untuk penyimpanan atau perpindahan apa pun. Daya listrik adalah P = VI. Daya mekanik untuk gaya tetap adalah P = Fv. Gagasan umumnya adalah energi per sekon. Perhitungan ini menganggap lajunya tetap. Lift yang naik dengan kecepatan tetap memiliki daya tetap. Lift yang mulai dari diam tidak. Bila lajunya berubah, gunakan daya rata-rata. Kamu juga bisa menghitung energi tiap bagian lalu menjumlahkannya."
      ],
      "taught": {
        "paragraphs": [
          "Daya adalah P = W/t, dan diukur dalam watt. Satu watt adalah satu joule per sekon. Lakukan usaha 29.4 J dalam 0.5 s maka kamu memerlukan 58.8 W. Lakukan usaha yang sama dalam 2 s maka kamu hanya memerlukan 14.7 W.",
          "Energi yang dipindahkan sama. Hanya lajunya yang berubah. Lampu 60 W memindahkan 60 J setiap sekon. Ketel 1,200 W memindahkan 60 J dalam seperdua puluh sekon. Mesin yang lebih berdaya tidak selalu melakukan usaha lebih banyak. Mesin itu melakukan usaha yang sama lebih cepat.",
          "Usaha total adalah daya dikali waktu, jadi W = Pt. Gagasan ini berlaku untuk penyimpanan atau perpindahan apa pun. Daya listrik adalah P = VI. Daya mekanik untuk gaya tetap adalah P = Fv. Gagasan umumnya adalah energi per sekon.",
          "Perhitungan ini menganggap lajunya tetap. Lift yang naik dengan kecepatan tetap memiliki daya tetap. Lift yang mulai dari diam tidak. Bila lajunya berubah, gunakan daya rata-rata. Kamu juga bisa menghitung energi tiap bagian lalu menjumlahkannya."
        ],
        "keyTerms": [
          "daya",
          "watt",
          "daya rata-rata"
        ],
        "question": "Sebuah mesin melakukan usaha 600 J dalam 3 s. Berapa dayanya?",
        "choices": [
          {
            "text": "200 W",
            "correct": true,
            "why": "P = W ÷ t = 600 J ÷ 3 s = 200 W."
          },
          {
            "text": "1,800 W",
            "correct": false,
            "why": "Kalikan usaha dengan waktu hanya jika kamu ingin energi dari daya; di sini bagilah."
          },
          {
            "text": "600 W",
            "correct": false,
            "why": "Bagilah dengan 3 s, bukan hanya memakai 600 J."
          },
          {
            "text": "200 J",
            "correct": false,
            "why": "Daya diukur dalam watt, bukan joule."
          }
        ],
        "why": "Daya adalah usaha dibagi waktu.",
        "rule": "Daya adalah P = W/t, diukur dalam watt, dan mengukur laju perpindahan energi.",
        "quickGo": {
          "prompt": "Motor 2,000 W menyala 1 s. Motor 100 W menyala 100 s. Mana yang melakukan usaha lebih banyak?",
          "choices": [
            {
              "text": "Motor 100 W, yaitu 10,000 J",
              "correct": true,
              "why": "W = P t: 2,000 × 1 = 2,000 J, sedangkan 100 × 100 = 10,000 J."
            },
            {
              "text": "Motor 2,000 W, karena lebih berdaya",
              "correct": false,
              "why": "Daya adalah laju. Usaha total juga bergantung pada berapa lama motor menyala."
            },
            {
              "text": "Keduanya melakukan usaha yang sama",
              "correct": false,
              "why": "2,000 J dan 10,000 J tidak sama."
            },
            {
              "text": "Keduanya tidak melakukan usaha",
              "correct": false,
              "why": "Keduanya memindahkan energi, jadi keduanya melakukan usaha."
            }
          ],
          "why": ""
        },
        "formula": {
          "notation": "P = W/t",
          "meaning": "P adalah daya dalam watt, W adalah usaha dalam joule, dan t adalah waktu dalam sekon.",
          "example": "29.4 J dipindahkan dalam 0.5 s menghasilkan 58.8 W."
        }
      }
    },
    {
      "heading": "Efisiensi membandingkan keluaran berguna dengan masukan total",
      "paragraphs": [
        "Efisiensi membandingkan keluaran berguna dengan masukan total. Bagilah energi berguna dengan energi yang dipasok. Sebuah motor menarik 200 J dan menghasilkan 150 J kerja berguna. Efisiensinya 150/200 = 0.75. Kalikan 100 untuk menulis 75%. Sisanya 50 J tidak hilang. Energi itu berpindah ke lingkungan, sebagian besar sebagai panas dan bunyi. Mesin nyata tidak dapat melebihi 1.",
        "Model ini menganggap masukan dan keluaran mencakup waktu yang sama. Model ini juga menganggap kita menghitung setiap penyimpanan. Cas ponsel dan pengisinya menghangat. Jadi bagian berguna dari masukan kurang dari 1. Energi juga bisa tertinggal di dalam mesin untuk sementara. Pengukuran singkat lalu bisa tampak lebih dari 1, yang seolah mustahil. Hukumnya tidak rusak. Energi yang hilang ada di penyimpanan yang kita lewatkan. Ukurlah cukup lama, dan jumlahnya seimbang lagi."
      ],
      "taught": {
        "paragraphs": [
          "Efisiensi membandingkan keluaran berguna dengan masukan total. Bagilah energi berguna dengan energi yang dipasok. Sebuah motor menarik 200 J dan menghasilkan 150 J kerja berguna. Efisiensinya 150/200 = 0.75. Kalikan 100 untuk menulis 75%.",
          "Sisanya 50 J tidak hilang. Energi itu berpindah ke lingkungan, sebagian besar sebagai panas dan bunyi. Mesin nyata tidak dapat melebihi 1.",
          "Model ini menganggap masukan dan keluaran mencakup waktu yang sama. Model ini juga menganggap kita menghitung setiap penyimpanan. Cas ponsel dan pengisinya menghangat. Jadi bagian berguna dari masukan kurang dari 1.",
          "Energi juga bisa tertinggal di dalam mesin untuk sementara. Pengukuran singkat lalu bisa tampak lebih dari 1, yang seolah mustahil. Hukumnya tidak rusak. Energi yang hilang ada di penyimpanan yang kita lewatkan. Ukurlah cukup lama, dan jumlahnya seimbang lagi."
        ],
        "keyTerms": [
          "efisiensi",
          "keluaran berguna",
          "masukan total"
        ],
        "question": "Sebuah motor memakai 200 J dan menghasilkan 150 J kerja berguna. Berapa efisiensinya?",
        "choices": [
          {
            "text": "75%",
            "correct": true,
            "why": "Efisiensi = 150 ÷ 200 = 0.75, atau 75%."
          },
          {
            "text": "50%",
            "correct": false,
            "why": "Itu memakai 50 J yang terbuang, bukan 150 J keluaran berguna."
          },
          {
            "text": "133%",
            "correct": false,
            "why": "Efisiensi tidak dapat melebihi 100%; bagilah keluaran berguna dengan masukan total."
          },
          {
            "text": "150%",
            "correct": false,
            "why": "Bagilah dengan masukan total 200 J, jangan biarkan keluaran berguna sebagai persentase."
          }
        ],
        "why": "Efisiensi adalah keluaran berguna dibagi masukan total.",
        "rule": "Efisiensi membandingkan keluaran berguna dengan masukan total dan tidak dapat melebihi 1.",
        "quickGo": {
          "prompt": "Sebuah lampu memakai 100 J energi listrik dan menghasilkan 20 J cahaya berguna. Berapa efisiensinya?",
          "choices": [
            {
              "text": "20%",
              "correct": true,
              "why": "20 ÷ 100 = 0.2, atau 20%."
            },
            {
              "text": "80%",
              "correct": false,
              "why": "80% adalah bagian yang berpindah ke lingkungan, bukan bagian berguna."
            },
            {
              "text": "5%",
              "correct": false,
              "why": "Itu membagi masukan total dengan keluaran berguna, terbalik."
            },
            {
              "text": "100%",
              "correct": false,
              "why": "Hanya 20 J dari 100 J yang menjadi cahaya berguna."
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
      "kind": "physics.equation",
      "body": "W adalah usaha dalam joule; F adalah gaya dalam newton; s adalah jarak dalam meter. Persamaan W = Fs menunjukkan bahwa usaha sama dengan gaya dikali jarak.",
      "notation": "W = Fs",
      "caption": "Berat 19.6 N yang diangkat 1.5 m menghasilkan W = 19.6 × 1.5 = 29.4 J. Perpindahannya harus searah gaya."
    },
    {
      "id": "r2",
      "kind": "physics.equation",
      "body": "P adalah daya dalam watt; W adalah usaha dalam joule; t adalah waktu dalam detik. Persamaan P = W/t menunjukkan bahwa daya sama dengan usaha dibagi waktu.",
      "notation": "P = W/t",
      "caption": "29.4 J dipindahkan dalam 0.5 s menghasilkan 58.8 W. Usaha yang sama dalam 2 s menghasilkan 14.7 W, karena lajunya lebih rendah."
    },
    {
      "id": "r3",
      "kind": "physics.units",
      "body": "W adalah usaha dalam J; P adalah daya dalam W; F adalah gaya dalam N; s adalah jarak dalam m; t adalah waktu dalam s. Kunci ini menunjukkan satuan tersebut dalam W = Fs dan P = W/t.",
      "notation": "W: J · P: W · F: N · s: m · t: s",
      "caption": "Satu joule adalah satu newton meter, dan satu watt adalah satu joule per sekon. Membagi joule dengan sekon menghasilkan watt; mengalikan newton dengan meter menghasilkan joule."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Massa 2 kg diangkat vertikal sejauh 1.5 m. Hitung usaha melawan gravitasi, dengan g = 9.8 N/kg.",
      "steps": [
        {
          "move": "Hitung beratnya: W = mg = 2 kg × 9.8 N/kg = 19.6 N.",
          "why": "Gaya angkat harus menyeimbangkan berat agar massa naik dengan kecepatan tetap, jadi gaya yang diperlukan adalah beratnya."
        },
        {
          "move": "Gunakan usaha = gaya × jarak: W = 19.6 N × 1.5 m.",
          "why": "Perpindahannya vertikal, searah gaya angkat, jadi seluruh jaraknya dihitung."
        },
        {
          "move": "Substitusi: W = 29.4 J.",
          "why": "Joule adalah satuan energi yang dipindahkan. Usaha itu tersimpan sebagai energi potensial gravitasi."
        }
      ],
      "answer": "Usaha melawan gravitasi adalah 29.4 J."
    },
    {
      "id": "w2",
      "prompt": "Sebuah motor memakai 200 J energi listrik dan menghasilkan 150 J kerja mekanik berguna. Hitung efisiensinya dan energi yang terbuang.",
      "steps": [
        {
          "move": "Gunakan efisiensi = keluaran berguna / masukan total = 150 J / 200 J.",
          "why": "Efisiensi membandingkan energi berguna dengan energi total yang dipasok. Kedua besaran harus bersatuan sama."
        },
        {
          "move": "Bagi: efisiensi = 0.75, atau 75%.",
          "why": "Rasio ini tidak bersatuan. Mengalikannya dengan 100 menyatakannya sebagai persentase."
        },
        {
          "move": "Energi terbuang = 200 J − 150 J = 50 J.",
          "why": "Kekekalan energi berarti energi yang tidak terhitung berpindah ke lingkungan, biasanya sebagai panas dan bunyi, bukan dimusnahkan."
        }
      ],
      "answer": "Efisiensinya 0.75, dan 50 J berpindah ke lingkungan."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Membawa kotak secara mendatar melakukan usaha melawan gravitasi karena pembawanya lelah.",
      "whyItFails": "Berat bekerja ke bawah sedangkan perpindahannya mendatar, jadi gaya dan perpindahan tegak lurus dan usaha melawan gravitasi nol. Kelelahan muncul karena otot melakukan usaha internal serta karena mempercepat dan menopang kotak, bukan karena mengangkatnya.",
      "correction": "Gunakan hanya komponen gaya searah perpindahan. Untuk membawa mendatar pada ketinggian tetap, berat vertikal tidak memiliki perpindahan searahnya.",
      "contrast": {
        "wrong": "Membawa kotak melintasi ruangan melakukan usaha mgh.",
        "right": "Membawanya pada ketinggian tetap tidak melakukan usaha melawan gravitasi; mengangkatnya barulah melakukan usaha."
      }
    },
    {
      "id": "m2",
      "belief": "Mesin yang lebih berdaya selalu melakukan usaha lebih banyak.",
      "whyItFails": "Daya adalah laju usaha, bukan totalnya. Motor 2,000 W yang menyala 1 s melakukan 2,000 J, sedangkan motor 100 W yang menyala 100 s melakukan 10,000 J. Mesin yang lebih berdaya dapat melakukan usaha lebih cepat, tetapi totalnya juga bergantung pada waktu.",
      "correction": "Kalikan daya dengan waktu untuk membandingkan usaha total. Gunakan P = W/t dan ubah menjadi W = Pt bila laju dan durasinya diketahui.",
      "contrast": {
        "wrong": "Motor 2,000 W melakukan usaha lebih banyak karena dayanya lebih tinggi.",
        "right": "Usaha total bergantung pada daya dan waktu; motor 100 W yang menyala lebih lama bisa melakukan lebih banyak."
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sebuah gaya 50 N memindahkan peti 4 m searah gaya. Hitung usaha yang dilakukan.",
      "hint": "Kalikan gaya dalam newton dengan jarak dalam meter.",
      "answer": "W = 50 N × 4 m = 200 J.",
      "feedback": {
        "correct": "Kamu mengalikan gaya dengan perpindahan dan menyatakan energinya dalam joule.",
        "incorrect": "Usahanya 50 × 4 = 200 J. Membagi dengan jarak akan menghasilkan gaya, bukan usaha."
      }
    },
    {
      "id": "p2",
      "prompt": "Sebuah mesin melakukan usaha 600 J dalam 3 s. Hitung dayanya.",
      "hint": "Bagilah usaha dalam joule dengan waktu dalam sekon.",
      "answer": "P = 600 J / 3 s = 200 W.",
      "feedback": {
        "correct": "Kamu membagi usaha dengan waktu dan tetap memakai satuan watt.",
        "incorrect": "Dayanya 600/3 = 200 W. Mengalikan akan menghasilkan 1,800 J s, yang bukan daya."
      }
    },
    {
      "id": "p3",
      "prompt": "Sebuah lampu memakai 100 J energi listrik dan menghasilkan 20 J cahaya berguna. Berapa efisiensinya?",
      "hint": "Bagilah keluaran berguna dengan masukan total, lalu kalikan 100 jika ingin persentase.",
      "answer": "20/100 = 0.2, atau 20%.",
      "feedback": {
        "correct": "Kamu membandingkan keluaran berguna dengan masukan total.",
        "incorrect": "Efisiensinya 20 J / 100 J = 0.2. Sisa 80 J berpindah sebagai panas."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Hitung usaha untuk mengangkat 5 kg setinggi 2.0 m. Gunakan g = 9.8 N/kg. Sebutkan satuannya.",
      "modelAnswer": "98 J",
      "marking": [
        "Menghitung berat sebagai 5 × 9.8 = 49 N.",
        "Mengalikan dengan 2.0 m sehingga mendapat 98 J beserta satuannya."
      ],
      "check": {
        "accepted": [
          "98 J",
          "98J"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Sebuah mesin memindahkan 900 J energi dalam 6.0 s. Hitung dayanya dan sebutkan satuannya.",
      "modelAnswer": "150 W",
      "marking": [
        "Menggunakan P = W/t.",
        "Membagi 900 dengan 6.0 sehingga mendapat 150 W beserta satuannya."
      ],
      "check": {
        "accepted": [
          "150 W",
          "150W"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Sebuah motor memakai 500 J energi listrik dan menghasilkan 375 J kerja mekanik berguna. Hitung efisiensinya sebagai pecahan dan sebutkan apakah nilainya di bawah 1.",
      "modelAnswer": "0.75, yang berarti di bawah 1",
      "marking": [
        "Menggunakan efisiensi = keluaran berguna / masukan total.",
        "Membagi 375 dengan 500 sehingga mendapat 0.75 dan menyatakan bahwa 0.75 < 1."
      ],
      "check": {
        "accepted": [
          "0.75, which is below 1",
          "0.75 (below 1)",
          "75%, below 1",
          "0.75",
          "75%",
          "0.75 (75%)"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa membawa kotak secara mendatar tidak melakukan usaha melawan gravitasi. Jelaskan mengapa efisiensi tidak dapat melebihi 1.",
      "modelAnswer": "Berat bekerja vertikal sedangkan perpindahannya mendatar, jadi gaya tidak memiliki komponen searah perpindahan dan usaha melawan gravitasi nol. Efisiensi adalah keluaran berguna dibagi masukan total. Energi kekal, jadi keluaran berguna tidak dapat melebihi masukan total; selisih apa pun berpindah ke lingkungan, dan efisiensi di atas 1 berarti energi diciptakan.",
      "marking": [
        "Menjelaskan bahwa gaya dan perpindahan tegak lurus saat membawa mendatar.",
        "Mendefinisikan efisiensi sebagai keluaran berguna dibagi masukan total.",
        "Menggunakan kekekalan energi untuk menyingkirkan efisiensi di atas 1."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah pompa mengangkat 30 kg air setinggi 5 m setiap 10 s. Hitung usaha yang dilakukan setiap sekon dan daya berguna pompa. Temukan efisiensinya jika pompa menarik 200 W. Sebutkan satu asumsi.",
      "whyItTransfers": "Pelajaran ini menghitung usaha dan daya untuk satu kali angkat. Pompa mengulangi angkatan itu terus-menerus, jadi siswa harus menggabungkan mgh dengan laju lalu membandingkan daya berguna dengan daya masukan.",
      "answer": "Usaha per angkatan = mgh = 30 × 9.8 × 5 = 1,470 J. Melakukannya setiap 10 s menghasilkan daya berguna 147 W. Efisiensi = 147/200 = 0.735, atau 73.5%. Perhitungan ini menganggap air diangkat dengan laju tetap, semua air yang diangkat mencapai ketinggian yang sama, dan kerugian selain selisih masukan–keluaran diabaikan.",
      "marking": [
        "Menghitung usaha per angkatan sebagai 1,470 J.",
        "Membaginya dengan 10 s sehingga mendapat 147 W.",
        "Membagi daya berguna dengan daya masukan untuk sekitar 73.5% dan menyebutkan satu asumsi."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Apa itu usaha, dan apa satuannya?",
      "answer": "Usaha adalah gaya dikali perpindahan searah gaya, diukur dalam joule.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Apa itu daya, dan bagaimana cara menghitungnya?",
      "answer": "Daya adalah laju perpindahan energi, P = W/t, diukur dalam watt.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Bagaimana efisiensi dihitung?",
      "answer": "Energi keluaran berguna dibagi energi masukan total, sering dinyatakan sebagai persentase.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bisakah kamu menghitung usaha dengan W = Fs dan menjelaskan mengapa membawa mendatar tidak melakukan usaha melawan gravitasi?",
    "Bisakah kamu menghitung daya dengan P = W/t?",
    "Bisakah kamu menjelaskan mengapa mesin yang lebih berdaya tidak selalu melakukan usaha lebih banyak?",
    "Bisakah kamu menghitung efisiensi dan menyebutkan ke mana energi yang terbuang pergi?"
  ],
  "contract": "openmind.lesson/1.0",
  "version": "1.0.0",
  "declaredStatus": "draft",
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap ekspresi, tabel dan grafik juga dinyatakan dalam kata-kata, sehingga pembaca yang tidak dapat melihat tata letaknya tetap mendengar apa yang diwakili setiap bagian."
    },
    {
      "need": "motor",
      "alternative": "Jawaban diketik ke kolom biasa atau dipilih dengan tombol standar; tidak perlu menyeret, menggambar atau menggerakkan penunjuk dengan batas waktu."
    },
    {
      "need": "dyslexia",
      "alternative": "Pengerjaan dipecah menjadi baris pendek berlabel, dan istilah baru dijelaskan saat pertama muncul, bukan di daftar istilah terpisah."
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
      "attribution": "Cakupan dikutip berdasarkan kurikulum GCSE Fisika yang diterbitkan, energi: usaha, daya, dan efisiensi.",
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

export const INDONESIAN_TITLE = "Usaha, daya dan efisiensi";
