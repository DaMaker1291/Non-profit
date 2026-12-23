import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Rangkaian listrik
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "electricity-circuits",
  "version": "1.0.0",
  "subject": "physics",
  "curriculum": {
    "reference": "Fisika GCSE, listrik: arus, beda potensial dan hambatan",
    "level": "Tahap Kunci 3 menuju GCSE",
    "note": "Ruang lingkup yang dikutip dari isi subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Gunakan hubungan antara perbedaan potensial, arus dan resistensi. Cari salah satu dari tiga ketika dua lainnya diketahui.",
      "evidence": "Mengingat pasokan dua belas volt yang menggerakkan tiga amp, siswa mengatur ulang untuk resistensi sama dengan tegangan dibagi dengan arus dan menjawab empat ohm, dengan unit."
    },
    {
      "statement": "Prediksi apa yang dibagi dalam rangkaian serangkaian dan dalam rangkaian paralel. Katakan apakah itu arus atau perbedaan potensial.",
      "evidence": "Pelajar mengatakan arus adalah sama di setiap titik dalam loop seri karena muatan tidak dapat menumpuk, dan bahwa perbedaan potensial menambah karena energi per coulomb ditransfer dalam tahap."
    },
    {
      "statement": "Jelaskan mengapa bohlam kedua yang berparallel tetap terang seperti sebelumnya.",
      "evidence": "Pelajar mengaitkan kasus paralel ke setiap cabang yang memiliki tegangan pasokan penuh, dan kasus seri ke tegangan pasokan yang dibagi antara dua resistansi."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "energy-conservation"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Apa yang dilakukan baterai terhadap muatan yang mengalir melalui itu?",
        "answer": "Setiap coulomb meninggalkan dengan lebih banyak energi daripada yang tiba dengan itu energi per coulomb adalah perbedaan potensial.",
        "targets": [
          "energy-conservation"
        ]
      },
      {
        "id": "d2",
        "question": "Sebuah obor menggunakan 20 joule energi dalam empat detik. Apa dayanya, dan apa artinya angka itu?",
        "answer": "Lima watt, artinya lima joule energi ditransfer setiap detik.",
        "targets": [
          "energy-conservation"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Dua bohlam yang sama, satu baterai, kabel satu demi satu. Keduanya terlihat samar. Sekarang kabelkan mereka sisi-sisi. Beri setiap bohlam jalan sendiri kembali ke baterai. Keduanya terlihat cerah seperti satu bohlam saja.",
    "why": "Lampu tidak berubah. Baterai tidak berubah. Jadi perbedaan harus dalam apa yang setiap lampu mendapatkan. Sebuah sirkuit adalah cerita energi yang menceritakan dalam dua mata uang. muatan mengalir, dan tidak pernah habis. Energi per muatan ditransfer, dan digunakan. Pertahankan dua terpisah, dan topik ini sederhana."
  },
  "explanation": [
    {
      "heading": "Saat ini adalah muatan melewati, bukan muatan digunakan",
      "paragraphs": [
        "Sebuah sirkuit adalah jalur tertutup untuk muatan. arus adalah kecepatan di mana muatan melewati titik. kita mengukurnya dalam amper. satu ampere adalah satu coulomb setiap detik. coulomb adalah jumlah besar muatan. muatan tidak pernah dibuat dan tidak pernah hilang. jadi dalam satu loop, muatan yang sama melewati setiap titik. arus adalah sama sebelum bohlam dan setelahnya.",
        "Sebuah lampu tidak menggunakan arus. Ia mengambil energi dari muatan yang melewati. Itulah mengapa sebuah ammeter membaca yang sama di mana saja dalam sebuah loop seri. Ammeter adalah meter yang mengukur arus. Dua pembacaan di kedua sisi komponen tidak sebelumnya dan sesudah. Jika arus habis, muatan akan menumpuk di dalam lampu. Tidak ada dalam fisika yang memungkinkan itu."
      ]
    },
    {
      "heading": "Perbedaan potensial adalah energi per muatan, dan itu adalah apa yang dibagi",
      "paragraphs": [
        "Baterai memberikan setiap coulomb sejumlah energi. Ketika muatan melewati komponen, beberapa energi meninggalkan sebagai cahaya dan panas. Perbedaan potensial di seluruh komponen itu menghitung energi. Ini adalah energi yang ditransfer untuk setiap coulomb yang melewati. Satuannya adalah volt. Satu volt adalah satu joule per coulomb. Jadi angka dan satuannya adalah bagian dari jawaban.",
        "Dalam sebuah lingkaran seri, muatan melewati setiap komponen secara bergantian. Energi per coulomb dibagi dalam tahap. Jadi perbedaan potensial menambah tegangan pasokan. Dalam sirkuit paralel, setiap cabang duduk lurus di atas pasokan. Setiap cabang mendapatkan seluruh energi per coulomb. Jadi setiap cabang memiliki tegangan pasokan penuh. arus kemudian dibagi, karena muatan memiliki lebih dari satu rute. Voltmeter mengukur perbedaan potensial."
      ]
    },
    {
      "heading": "Resistance adalah oposisi yang mengatur arus",
      "paragraphs": [
        "Resistensi mengukur seberapa banyak komponen bertentangan dengan arus. Satuannya adalah ohm. Untuk komponen pada suhu yang stabil, arus adalah proporsional dengan perbedaan potensial. Proporsional berarti satu menggandakan ketika yang lain menggandakan. Konstan di tautan itu adalah resistensi. Jadi perbedaan potensial sama dengan arus kali resistensi. Peraturan ulang adalah keterampilan sehari-hari. Resistensi adalah tegangan dibagi oleh arus. arus adalah tegangan dibagi dengan resistensi.",
        "Aturan ini mengasumsikan suhu tetap sama. Lampu filamen panas saat bersinar. Resistansi meningkat saat menjadi lebih panas. Jadi grafik arusnya terhadap kurva tegangan. Garisnya tidak lurus. Menamakan asumsi adalah bagian dari menggunakan persamaan dengan jujur. Beberapa komponen melanggar asumsi dengan sengaja. Termistor mengubah resistansi dengan suhu. Dioda hanya membiarkan arus melewati satu arah."
      ]
    },
    {
      "heading": "Seri dan paralel adalah konsekuensi, bukan konvensi",
      "paragraphs": [
        "Dalam seri ada satu jalur. arus tidak memiliki tempat lain untuk pergi. Jadi itu sama di seluruh loop. resistansi ditambahkan, karena muatan mendorong melalui setiap rintangan berturut-turut. Pada saat paralel ada beberapa jalur. arus membagi antara mereka. resistansi total jatuh. jalur baru memudahkan muatan mengalir. jadi sirkuit paralel menarik lebih banyak arus dari sumber yang sama.",
        "Kedua aturan berasal dari dua fakta yang sama. Muatan disimpan di simpang. Energi per coulomb disimpan di sekitar loop. Seorang siswa yang dapat memperoleh aturan dapat memulai pertanyaan baru. Pertanyaan itu mungkin tidak pernah mereka lihat. Seorang siswa yang menghafal 'seri menambahkan' tidak memiliki apa-apa untuk kembali. Sebuah sirkuit kombinasi membutuhkan kedua aturan sekaligus."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "physics.equation",
      "body": "V adalah beda potensial dalam volt; I adalah arus dalam ampere; R adalah hambatan dalam ohm. Persamaan V = I R menunjukkan beda potensial sama dengan arus dikali hambatan.",
      "notation": "V = I R",
      "caption": "Jika arus 2 ampere dan hambatan 3 ohm, maka V = 2 × 3 = 6 volt. Persamaan ini berlaku untuk komponen pada suhu tetap.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "I (A)",
          "yLabel": "V (V)",
          "xMin": 0,
          "xMax": 1,
          "yMin": 0,
          "yMax": 16,
          "points": [
            {
              "x": 0.2,
              "y": 4
            },
            {
              "x": 0.4,
              "y": 8
            },
            {
              "x": 0.6,
              "y": 12
            }
          ],
          "line": {
            "gradient": 20,
            "intercept": 0
          }
        },
        "caption": "Hukum Ohm: grafik V terhadap I adalah garis lurus; di sini hambatannya 20 Ω karena V = 20I."
      }
    },
    {
      "id": "r2",
      "kind": "physics.units",
      "body": "V adalah tegangan dalam volt (V); I adalah arus dalam ampere (A); R adalah hambatan dalam ohm (Ω); P adalah daya dalam watt (W). Tabel satuan menunjukkan lambang setiap besaran dan satuannya.",
      "notation": "V dalam volt (V) · I dalam ampere (A) · R dalam ohm (Ω) · P dalam watt (W)",
      "caption": "V diukur dalam volt (V), I dalam ampere (A), R dalam ohm (Ω), dan P dalam watt (W). Satuan ini membuat jawaban dapat diperiksa dan dibandingkan."
    },
    {
      "id": "r3",
      "kind": "physics.model",
      "body": "Rangkaian seri menunjukkan satu jalur untuk arus yang sama melewati setiap komponen. Rangkaian paralel menunjukkan dua cabang dengan tegangan penuh yang sama, sehingga arus terbagi.",
      "notation": "seri: satu jalur · paralel: dua cabang melintasi pasokan yang sama",
      "caption": "Pada rangkaian seri, arus punya satu rute sehingga sama di setiap komponen. Pada rangkaian paralel, arus terbagi di titik cabang lalu bergabung kembali."
    },
    {
      "id": "r4",
      "kind": "physics.graph",
      "body": "Grafik menunjukkan arus terhadap beda potensial untuk resistor dan bola lampu. Resistor memberi garis lurus melalui titik asal, sedangkan bola lampu memberi kurva yang makin landai saat lampu panas.",
      "notation": "resistor: lurus melalui titik asal · bohlam: kurva menanjak lalu mendatar",
      "caption": "Gradien garis lurus adalah satu dibagi hambatan. Kurva bola lampu tidak salah; hambatannya naik saat suhu filamen naik."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Supply 12 volt menggerakkan arus 3 amp melalui resistansi.",
      "steps": [
        {
          "move": "Tulis persamaan. Perbaiki untuk jumlah yang diminta: R = V / I.",
          "why": "Pertanyaan memberikan V dan I. Ini meminta R. Jadi R harus sendirian sebelum ada angka masuk. Penggantian pertama dan rearrangement kemudian adalah tempat kesalahan dimulai."
        },
        {
          "move": "Tukarkan nilai: R = 12 / 3.",
          "why": "12 volt dan 3 amp sudah dalam unit yang tepat. jadi tidak perlu konversi. Menulis unit di samping angka menunjukkan apa artinya pembagian."
        },
        {
          "move": "Menghitung dan menyatakan unit: R = 4 Ω.",
          "why": "Volt dibagi dengan amp memberikan ohm. empat kosong tidak mengatakan unit mana itu."
        }
      ],
      "answer": "4 Ω"
    },
    {
      "id": "w2",
      "prompt": "Dua resistor enam ohm terhubung secara seri melalui pasokan dua belas volt. Cari arus melalui sirkuit dan perbedaan potensial di setiap resistor.",
      "steps": [
        {
          "move": "Temukan total resistensi: R = 6 + 6 = 12 Ω.",
          "why": "Dalam seri muatan melewati kedua resistansi berturut-turut sehingga dua rintangan ditambahkan arus yang sama mengalir melalui masing-masing."
        },
        {
          "move": "Perbaiki V = I R untuk mendapatkan arus sendiri. Lalu I = V / R = 12 / 12.",
          "why": "Tegangan pasokan bertindak di seluruh kombinasi seri. Jadi total resistance adalah pembagi yang tepat untuk total arus."
        },
        {
          "move": "Perhitungan: I = 1 A. Kemudian temukan setiap perbedaan potensial: V = I R = 1 × 6.",
          "why": "arus yang sama melalui kedua resistor. jadi masing-masing mengambil satu amp. setiap perbedaan potensial adalah enam volt. dua menambahkan ke pasokan dua belas volt. penambahan itu adalah pemeriksaan terhadap perhitungan energi."
        }
      ],
      "answer": "1 A, dengan 6 V di setiap resistor"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Saat arus mengalir di sekitar sirkuit, maka lampu menggunakan sebagian dari arus.",
      "whyItFails": "Jika sebuah bohlam menggunakan arus, maka akan terjadi pengumpulannya. Tidak ada yang memungkinkan itu dalam fisika. Apa yang dibutuhkan bohlam adalah energi, bukan muatan. Jadi arus setelah bohlam sama dengan arus sebelumnya.",
      "correction": "Perhatikan bahwa dua mata uang terpisah. Muatan mengalir di sekitar lingkaran dan tidak pernah habis. Energi per muatan ditransfer pada setiap komponen. Ammeter membaca nilai yang sama di seluruh lingkaran serangkaian.",
      "contrast": {
        "wrong": "arus setelah bola adalah lebih kecil karena bola menggunakan beberapa",
        "right": "arusnya sama; bohlam mentransfer energi dari muatan yang melewati melalui"
      }
    },
    {
      "id": "m2",
      "belief": "Tegangan sama di mana-mana dalam sirkuit serangkaian.",
      "whyItFails": "Perbedaan potensial adalah energi yang ditransfer per coulomb. Dalam sebuah loop seri setiap coulomb melewati setiap komponen secara bergantian. Misalkan setiap komponen mengambil tegangan pasokan penuh. Kemudian muatan akan mendapatkan energi yang tidak pernah diberikan. Jadi perbedaan potensial harus menambah tegangan pasokan.",
      "correction": "Dalam seri arus sama di mana-mana. perbedaan potensial ditambahkan. secara paralel perbedaan potensial sama di setiap cabang. arus ditambahkan. Dua aturan adalah gambar cermin satu sama lain.",
      "contrast": {
        "wrong": "seri: 12 V di setiap dua bohlam",
        "right": "seri: 6 V di setiap dua bohlam yang sama, menambah 12 V"
      }
    },
    {
      "id": "m3",
      "belief": "Menambahkan bohlam kedua secara paralel membuat sirkuit lebih sulit untuk mendorong arus melalui.",
      "whyItFails": "Sebuah cabang paralel memberikan muatan rute lain. Hal ini membuat aliran lebih mudah, bukan lebih sulit. Total resistensi jatuh, sehingga pasokan memberikan lebih banyak arus. Setiap cabang masih duduk lurus di atas pasokan. Jadi setiap bohlam mempertahankan tegangan penuh dan tetap terang seperti sebelumnya.",
      "correction": "Dalam seri resistansi ditambahkan. Setiap komponen berbagi tegangan, jadi keduanya dim. Secara paralel setiap cabang melihat tegangan pasokan penuh. Cahaya tidak berubah, dan baterai memasok arus total lebih banyak.",
      "contrast": {
        "wrong": "paralel: dua bohlam berbagi 12 V, jadi masing-masing mendapatkan 6 V",
        "right": "paralel: setiap cabang mendapatkan 12 V dan arus menambahkan"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sebuah resistansi 8 ohm membawa arus 2 amp. Apa perbedaan potensial di atasnya?",
      "hint": "Anda diminta untuk V, dan persamaan sudah memiliki V sendiri di kiri.",
      "answer": "16 V",
      "feedback": {
        "correct": "Anda menggantikan menjadi V = I R dan menjaga unit: dua amp dikalikan delapan ohm adalah 16 volt.",
        "incorrect": "Periksa berapa banyak yang Anda hitung. membagi alih-alih perkalian akan memberikan seperempat, yang merupakan jawaban seperti resistance untuk pertanyaan tegangan."
      }
    },
    {
      "id": "p2",
      "prompt": "Tiga bohlam yang sama terhubung secara berurutan ke pasokan dua belas volt. Apa perbedaan potensial di setiap bohlam, dan apa arus mengalir jika masing-masing memiliki resistensi empat ohm?",
      "hint": "Tegangan pasokan dibagi sama karena bohlamnya identik. Carilah total resistensi pertama, lalu arus.",
      "answer": "4 V di setiap bohlam, dan arus 1 A",
      "feedback": {
        "correct": "Dua belas volt dibagi antara tiga bohlam yang identik adalah empat volt masing-masing, dan dua belas volt di atas dua belas ohm adalah satu amp.",
        "incorrect": "Jika Anda memberi setiap bohlam dua belas volt, perbedaan potensial akan menambah tiga puluh enam volt dari pasokan dua belas volt."
      }
    },
    {
      "id": "p3",
      "prompt": "Dua bohlam terhubung secara paralel melalui pasokan enam volt. masing-masing memiliki resistensi tiga ohm. Cari arus di setiap cabang. Kemudian cari total arus dari pasokan.",
      "hint": "Setiap cabang berada tepat di atas suplai, jadi setiap cabang memiliki enam volt penuh.",
      "answer": "2 A di setiap cabang, jadi 4 A total",
      "feedback": {
        "correct": "Setiap cabang mengambil enam volt penuh dan menarik dua amp, dan arus menambah di simpul karena muatan terkonsentrasi.",
        "incorrect": "Jika Anda mengurangi tegangan setengah antara cabang, Anda memperlakukan sirkuit paralel seolah-olah itu seri."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa bohlam paralel kedua tidak memudarkan bohlam seri kedua.",
      "modelAnswer": "Pada saat yang sama, setiap cabang duduk lurus di atas pasokan. Jadi setiap bohlam memiliki perbedaan potensial pasokan penuh. Setiap bohlam mentransfer energi yang sama per koulomb seperti sebelumnya. Pasokan memberikan arus total lebih banyak karena ada dua rute. Dalam seri ada satu rute. Muatan melewati kedua bohlam. Perbedaan potensial pasokan dibagi antara mereka. Setiap bohlam menransfer energi kurang per koulomb. Jadi keduanya lebih samar.",
      "marking": [
        "menyatakan bahwa setiap cabang paralel memiliki perbedaan potensial pasokan penuh.",
        "menyatakan bahwa dalam seri perbedaan potensial dibagi antara komponen.",
        "Menghubungkan perbedaan potensial di seluruh bohlam dengan energi yang ditransfer per coulomb, dan oleh karena itu ke kecerahan.",
        "Menjelaskan perubahan arus total dalam kasus paralel sebagai rute tambahan, bukan sebagai perubahan pada setiap cabang."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Supply 12 volt disambung ke kombinasi seri dari resistor 4 ohm dan resistor 8 ohm. Cari arus dan perbedaan potensial di setiap resistor.",
      "modelAnswer": "Resistensi total adalah 12 ohm. Jadi arus adalah 1 amp. Resistensi 4 ohm membutuhkan 4 volt. Resistensi 8 ohm membutuhkan 8 volt. 4 dan 8 menambah pasokan 12 volt.",
      "marking": [
        "Tambahkan resistensi untuk kombinasi seri.",
        "Menggunakan I = V / R dengan total resistensi untuk menemukan satu amp.",
        "Menggunakan V = I R pada setiap resistor secara terpisah untuk mendapatkan empat volt dan delapan volt, dan memeriksa mereka menambahkan ke catu daya."
      ]
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Suplai 12 V terhubung melalui resistan 4 Ω. Jawabkan ketiga bagian, menunjukkan perhitungan untuk masing-masing.",
      "modelAnswer": "Bagian (a): I = V ÷ R = 12 ÷ 4 = 3 A. Bagian (b): V = I R = 0,50 × 4 = 2 V. Bagian (c): Q = I t = 3 × 20 = 60 C.",
      "marking": [
        "Menggunakan arus tegangan = ÷ untuk bagian (a).",
        "Berhasil 3 A dengan unit ampere untuk bagian (a).",
        "Menggunakan tegangan = arus × resistance untuk bagian (b).",
        "Berhasil 2 V dengan unit volt untuk bagian (b).",
        "Penggunaan biaya = saat × waktu untuk bagian (c).",
        "Berhasil 60 C dengan unit coulomb untuk bagian (c)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Perhitungkan arus melalui resistansi.",
            "marks": 2,
            "answer": 3,
            "unit": "A",
            "unitRequired": true,
            "accepted": [
              "3 A",
              "3A"
            ],
            "method": {
              "id": "a:M1",
              "marks": 1,
              "prompt": "Tampilkan perhitungan yang Anda gunakan",
              "accept": [
                "12 / 4",
                "12 ÷ 4",
                "12/4",
                "12 ÷ 4 = 3"
              ],
              "label": "tegangan ÷ resistance"
            },
            "explanation": "Saat ini adalah tegangan dibagi oleh resistensi. Jadi 12 V ÷ 4 Ω = 3 A. Satuan ampere milik jawaban. arus adalah jumlah yang dihitung, bukan tegangan."
          },
          {
            "id": "b",
            "prompt": "Sekarang, jika Anda ingin membuat sebuah resistensi, Anda harus menghitung perbedaan potensial di resistansi yang sama.",
            "marks": 2,
            "answer": 2,
            "unit": "V",
            "unitRequired": true,
            "accepted": [
              "2 V",
              "2V",
              "2.0 V"
            ],
            "method": {
              "id": "b:M1",
              "marks": 1,
              "prompt": "Tampilkan perhitungan yang Anda gunakan",
              "accept": [
                "0.5 × 4",
                "0.50 × 4",
                "0.5*4",
                "0.50*4",
                "0.5 x 4",
                "0.50 x 4"
              ],
              "label": "resistensi arus ×"
            },
            "explanation": "Perbedaan potensial adalah arus dikalikan dengan resistensi. jadi 0.50 A × 4 Ω = 2 V. arus yang lebih kecil memberikan perbedaan potensial yang lebih kecil di seluruh resistansi yang sama. itu adalah hubungan proporsional persamaan menggambarkan."
          },
          {
            "id": "c",
            "prompt": "3 A mengalir selama 20 detik. Perhitungkan muatan yang ditransfer. Beri jawaban Anda dalam C.",
            "marks": 2,
            "answer": 60,
            "unit": "C",
            "unitRequired": true,
            "accepted": [
              "60 C",
              "60C"
            ],
            "method": {
              "id": "c:M1",
              "marks": 1,
              "prompt": "Tampilkan perhitungan yang Anda gunakan",
              "accept": [
                "3 × 20",
                "3*20",
                "3 x 20",
                "3 × 20 = 60"
              ],
              "label": "waktu × saat ini"
            },
            "explanation": "Charge adalah arus dikalikan dengan waktu. jadi 3 A × 20 s = 60 C. Perkalian dengan waktu menambahkan biaya yang melewati setiap detik. jadi jawabannya adalah total biaya, bukan tingkat."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "diagram",
      "prompt": "Paskan setiap komponen sirkuit ke posisi di gambar.",
      "modelAnswer": "Baterai adalah pasangan garis paralel di sebelah kiri. Resistor adalah persegi panjang di kawat atas. Ammeter adalah lingkaran yang ditandai A di sebelah kanan. Kabel penghubung adalah garis yang menghubungkan komponen.",
      "marking": [
        "Mengenali simbol baterai.",
        "Mengenali simbol resistansi.",
        "Mengenali simbol ammeter.",
        "Mengidentifikasi kabel penghubung."
      ],
      "diagram": {
        "width": 380,
        "height": 190,
        "caption": "Baterai berada di kawat kiri. Resistor berada di kawat atas. Ammeter, yang ditandai dengan A, berada di kawat kanan. Posisi 1 menandai baterai di kawat kiri. Posisi 2 menandai resistor di kawat atas. Posisi 3 menandai ammeter, yang ditandakan dengan A, di kawat kanan.",
        "shapes": [
          {
            "kind": "line",
            "x1": 40,
            "y1": 40,
            "x2": 340,
            "y2": 40
          },
          {
            "kind": "line",
            "x1": 340,
            "y1": 40,
            "x2": 340,
            "y2": 140
          },
          {
            "kind": "line",
            "x1": 340,
            "y1": 140,
            "x2": 40,
            "y2": 140
          },
          {
            "kind": "line",
            "x1": 40,
            "y1": 140,
            "x2": 40,
            "y2": 40
          },
          {
            "kind": "line",
            "x1": 28,
            "y1": 78,
            "x2": 52,
            "y2": 78
          },
          {
            "kind": "line",
            "x1": 32,
            "y1": 92,
            "x2": 48,
            "y2": 92
          },
          {
            "kind": "rect",
            "x": 160,
            "y": 31,
            "width": 60,
            "height": 18
          },
          {
            "kind": "circle",
            "cx": 340,
            "cy": 90,
            "r": 16
          },
          {
            "kind": "text",
            "x": 335,
            "y": 96,
            "text": "A",
            "size": 15
          }
        ],
        "targets": [
          {
            "id": "battery",
            "x": 16,
            "y": 85
          },
          {
            "id": "resistor",
            "x": 190,
            "y": 22
          },
          {
            "id": "ammeter",
            "x": 365,
            "y": 120
          },
          {
            "id": "wire",
            "x": 100,
            "y": 40
          }
        ],
        "labels": [
          {
            "id": "l1",
            "text": "Baterai: komponen yang memberikan perbedaan potensial",
            "targetId": "battery"
          },
          {
            "id": "l2",
            "text": "Resistor: komponen yang menentang arus",
            "targetId": "resistor"
          },
          {
            "id": "l3",
            "text": "Ammeter: meter yang mengukur arus",
            "targetId": "ammeter"
          },
          {
            "id": "l4",
            "text": "Kawat penghubung: jalur yang membawa muatan di sekitar sirkuit",
            "targetId": "wire"
          }
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah mobil memiliki dua bohlam lampu depan yang sama. Dengan keduanya terhubung, baterai menyediakan lebih banyak arus daripada dengan satu. Seorang siswa mengatakan ini membuktikan bohlam kedua menggunakan energi tambahan yang tidak lagi diperoleh yang pertama. Gunakan aturan paralel untuk menjelaskan apa yang terjadi. Jelaskan mengapa bohlam pertama tidak terpengaruh.",
      "whyItTransfers": "Pengaturan adalah kendaraan bukan sirkuit yang ditarik, dan penjelasan yang salah masuk akal karena arus total benar-benar meningkat. Pelajar harus memisahkan jumlah cabang dari jumlah pasokan, yang merupakan penalaran yang sama dalam konteks tanpa diagram.",
      "answer": "Lampu-lampu paralel, sehingga setiap cabang memiliki tegangan baterai penuh dan menarik arus yang sama seperti yang dilakukan sendiri. Baterai memasok arus total lebih banyak karena ada dua cabang, bukan karena lampu pertama kehilangan apa pun. Energi per coulomb di seluruh lampu pertama tidak berubah, jadi kecerahannya tidak berubah.",
      "marking": [
        "Mengidentifikasi koneksi paralel dan menyatakan setiap cabang memiliki tegangan pasokan penuh.",
        "Membedakan arus total dari arus cabang.",
        "Kesimpulan bahwa perbedaan potensial dari bohlam pertama, dan karenanya kecerahannya, tidak berubah."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Sebuah resistor dua ohm dan enam ohm paralel di atas pasokan dua belas volt. Apa arus di setiap cabang?",
      "answer": "Enam amp di cabang dua ohm dan dua amp di cabang enam ohm.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Jelaskan, dalam hal energi per coulomb, apa yang berarti sebuah voltmeter membaca enam volt di seluruh bohlam.",
      "answer": "Enam joule energi ditransfer dari muatan ke lingkungan bohlam, per coulomb muatan melewati itu sebagai cahaya dan panas.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Grafik tegangan arus bola filamen melengkung ke atas. Apa yang mengatakan kepada Anda tentang resistansi saat ia memanas, dan asumsi di V = I R telah berhenti bertahan?",
      "answer": "Resistensi meningkat seiring pemanasan filamen, sehingga grafik tidak lurus. Asumsi bahwa suhu tetap konstan telah berhenti bertahan.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Charge dilestarikan dan mengalir. Energi per muatan ditransfer. arus dan potensi perbedaan adalah dua gagasan diukur.",
    "Dalam seri arus adalah sama di mana-mana. perbedaan potensial ditambahkan. secara paralel perbedaan potensial adalah sama di setiap cabang. arus ditambahkan.",
    "V = I R memegang untuk komponen pada suhu konstan.",
    "Cahaya mengikuti energi yang ditransfer per coulomb. Itu adalah perbedaan potensial di seluruh bohlam."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Diagram sirkuit digambarkan sebagai komponen yang terhubung dalam urutan bacaan, dengan label tegangan setiap cabang diumumkan sebelum komponen yang ia milik."
    },
    {
      "need": "low-vision",
      "alternative": "Model sirkuit dapat dilihat pada skala besar dengan panah kontras tinggi, dan setiap nilai juga dicetak sebagai teks di samping diagram."
    },
    {
      "need": "dyslexia",
      "alternative": "Dua aturan sirkuit diberikan sebagai sepasang kalimat pendek yang cocok, dan contoh yang bekerja mengikuti rearrange yang sama, pengganti, urutan satuan setiap kali."
    },
    {
      "need": "motor",
      "alternative": "Tidak diperlukan interaksi: kasus paralel dan seri ditampilkan berdekatan daripada dibangun oleh siswa."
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
      "sourceId": "gcse-physics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten fisika GCSE yang diterbitkan untuk listrik.",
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
      "translator": "OpenMind research-based Indonesian draft; machine-translated draft awaiting native Indonesian teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
