import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Bunyi
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "conceptId": "sound-acoustics",
  "subject": "physics",
  "curriculum": {
    "reference": "Fisika GCSE, gelombang: bunyi, gema, frekuensi dan resonansi",
    "level": "Tahap Kunci 4",
    "note": "Cakupan mengacu pada isi mata pelajaran fisika GCSE yang diterbitkan untuk gelombang bunyi dan gema. Contoh gema dan pipa adalah karya asli."
  },
  "objectives": [
    {
      "statement": "Jelaskan bahwa bunyi adalah gelombang longitudinal dan memerlukan medium.",
      "evidence": "Siswa menjelaskan bahwa partikel bergetar sejajar dengan arah rambat dan bahwa tanpa partikel tidak ada bunyi."
    },
    {
      "statement": "Gunakan hubungan gema untuk mencari jarak dari waktu yang terukur.",
      "evidence": "Untuk selang gema 0.6 s dan cepat rambat 340 m/s, siswa membagi dua dan menemukan dinding berjarak 102 m."
    },
    {
      "statement": "Gunakan v = fλ untuk menghubungkan cepat rambat, frekuensi dan panjang gelombang bunyi.",
      "evidence": "Untuk bunyi 170 Hz yang merambat pada 340 m/s, siswa menemukan panjang gelombang 2 m."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "waves-basics"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Apa perbedaan gelombang transversal dan gelombang longitudinal?",
        "answer": "Pada gelombang transversal, getaran tegak lurus terhadap arah rambat. Pada gelombang longitudinal, getaran searah dengan arah rambat.",
        "targets": [
          "waves-basics"
        ]
      },
      {
        "id": "d2",
        "question": "Apa yang diukur oleh frekuensi gelombang?",
        "answer": "Jumlah getaran lengkap per detik, dalam hertz.",
        "targets": [
          "waves-basics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Bunyi lonceng di dalam toples kaca makin melemah saat udara dipompa keluar. Lonceng masih bergetar, tetapi tidak ada yang meneruskan getaran ke telingamu. Bunyi adalah gelombang tekanan di dalam medium, bukan zat yang merambat sendiri. Di udara, bunyi merambat sekitar 340 m/s. Gema dari dinding yang berjarak 100 m kembali dalam waktu sekitar setengah detik.",
    "why": "Bunyi adalah topik gelombang tempat medium paling berpengaruh. Frekuensi menentukan nada, amplitudo menentukan kekerasan bunyi, dan medium menentukan cepat rambat. Gema mengubah cepat rambat itu menjadi pengukuran jarak. Gelombang berdiri pada pipa dan senar menjelaskan nada musik. Pelajaran ini menghubungkan gambaran partikel dengan pengukuran."
  },
  "explanation": [
    {
      "heading": "Bunyi adalah gelombang tekanan longitudinal",
      "paragraphs": [
        "Sumber yang bergetar mendorong dan menarik udara di sekitarnya. Partikel udara bergerak bolak-balik sepanjang garis yang sama dengan arah rambat bunyi. Ilmuwan menyebutnya gelombang longitudinal. Partikel yang bergerak berkumpul di beberapa tempat dan merenggang di tempat lain. Bagian yang berkumpul disebut rapatan. Bagian yang merenggang disebut renggangan. Partikel tidak berpindah dari lonceng ke telingamu. Mereka meneruskan dorongan kepada tetangganya. Itulah sebabnya bunyi dapat melintasi ruangan tanpa udara sampai ke telingamu.",
        "Bunyi memerlukan bahan untuk merambat. Bahan itu disebut medium. Di dalam ruang hampa tidak ada partikel yang dapat dimampatkan. Jadi lonceng di toples kosong tidak menghasilkan bunyi sama sekali. Lonceng tetap bergetar, tetapi tidak ada yang meneruskan getarannya. Cahaya dapat melintasi ruang hampa, itulah sebabnya film menampilkan ledakan yang senyap di angkasa. Model sederhana ini menganggap udara bersifat kontinu dan perubahan tekanannya kecil. Gas yang sangat tipis atau bunyi yang sangat keras memerlukan model yang lebih teliti."
      ],
      "taught": {
        "paragraphs": [
          "Sumber yang bergetar mendorong dan menarik udara di sekitarnya. Partikel udara bergerak bolak-balik sepanjang garis yang sama dengan arah rambat bunyi. Ilmuwan menyebutnya gelombang longitudinal.",
          "Partikel yang bergerak berkumpul di beberapa tempat dan merenggang di tempat lain. Bagian yang berkumpul disebut rapatan. Bagian yang merenggang disebut renggangan.",
          "Partikel tidak berpindah dari lonceng ke telingamu. Mereka meneruskan dorongan kepada tetangganya. Itulah sebabnya bunyi dapat melintasi ruangan tanpa udara sampai ke telingamu.",
          "Bunyi memerlukan bahan untuk merambat. Bahan itu disebut medium. Di dalam ruang hampa tidak ada partikel yang dapat dimampatkan. Jadi lonceng di toples kosong tidak menghasilkan bunyi sama sekali.",
          "Lonceng tetap bergetar, tetapi tidak ada yang meneruskan getarannya. Cahaya dapat melintasi ruang hampa, itulah sebabnya film menampilkan ledakan yang senyap di angkasa. Model sederhana ini menganggap udara bersifat kontinu dan perubahan tekanannya kecil. Gas yang sangat tipis atau bunyi yang sangat keras memerlukan model yang lebih teliti."
        ],
        "keyTerms": [
          "gelombang longitudinal",
          "rapatan",
          "renggangan",
          "medium"
        ],
        "question": "Mengapa bunyi tidak dapat merambat melalui ruang hampa?",
        "choices": [
          {
            "text": "Tidak ada partikel yang meneruskan getaran",
            "correct": true,
            "why": "Bunyi adalah gelombang mekanik; ruang hampa tidak memiliki medium untuk dimampatkan dan meneruskan gangguan."
          },
          {
            "text": "Karena bunyi bukan gelombang",
            "correct": false,
            "why": "Bunyi adalah gelombang tekanan longitudinal."
          },
          {
            "text": "Karena cahaya merambat lebih cepat",
            "correct": false,
            "why": "Cepat rambat cahaya tidak relevan; bunyi tetap memerlukan medium."
          },
          {
            "text": "Karena ruang hampa terlalu dingin",
            "correct": false,
            "why": "Suhu bukan alasannya; ketiadaan partikellah alasannya."
          }
        ],
        "why": "Bunyi memerlukan medium karena diteruskan oleh getaran partikel.",
        "rule": "Bunyi adalah gelombang tekanan longitudinal dan memerlukan medium untuk merambat.",
        "quickGo": {
          "prompt": "Pada gelombang bunyi di udara, bagaimana partikel udara bergerak?",
          "choices": [
            {
              "text": "Bolak-balik sepanjang arah rambat",
              "correct": true,
              "why": "Bunyi bersifat longitudinal, jadi partikel bergetar sepanjang garis rambat gelombang."
            },
            {
              "text": "Naik-turun melintangi arah rambat",
              "correct": false,
              "why": "Itu menggambarkan gelombang transversal, bukan bunyi di udara."
            },
            {
              "text": "Dari sumber sampai ke telingamu",
              "correct": false,
              "why": "Partikel meneruskan dorongan; mereka tidak menempuh seluruh jarak."
            },
            {
              "text": "Mereka tidak bergerak sama sekali",
              "correct": false,
              "why": "Partikel bergetar di sekitar posisi diamnya."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Frekuensi adalah nada, amplitudo adalah kekerasan bunyi",
      "paragraphs": [
        "Frekuensi adalah jumlah getaran udara setiap detik. Kita mengukurnya dalam hertz, yang berarti jumlah per detik. Frekuensi tinggi terdengar sebagai nada tinggi. Frekuensi rendah terdengar sebagai nada rendah. Sebagian besar orang mendengar dari sekitar 20 Hz sampai 20 kHz. Batas atas rentang itu menurun seiring bertambahnya usia. Infrasonik berada di bawah rentang yang dapat kita dengar. Ultrasonik berada di atasnya. Keduanya tetap gelombang bunyi, dan keduanya dapat diukur.",
        "Amplitudo adalah besar perubahan tekanan. Amplitudo yang lebih besar terdengar sebagai bunyi yang lebih keras. Kekerasan bunyi diukur dalam desibel, dengan skala yang bertambah cepat. Kenaikan kecil dalam desibel bisa berarti kenaikan energi yang besar. Menggandakan amplitudo tidak menggandakan angka desibel. Medium dan suhunya menentukan cepat rambat bunyi. Di udara pada suhu ruang, bunyi merambat sekitar 340 m/s. Bunyi merambat lebih cepat di air dan lebih cepat lagi di baja."
      ],
      "taught": {
        "paragraphs": [
          "Frekuensi adalah jumlah getaran udara setiap detik. Kita mengukurnya dalam hertz, yang berarti jumlah per detik. Frekuensi tinggi terdengar sebagai nada tinggi. Frekuensi rendah terdengar sebagai nada rendah.",
          "Sebagian besar orang mendengar dari sekitar 20 Hz sampai 20 kHz. Batas atas rentang itu menurun seiring bertambahnya usia. Infrasonik berada di bawah rentang yang dapat kita dengar. Ultrasonik berada di atasnya. Keduanya tetap gelombang bunyi, dan keduanya dapat diukur.",
          "Amplitudo adalah besar perubahan tekanan. Amplitudo yang lebih besar terdengar sebagai bunyi yang lebih keras. Kekerasan bunyi diukur dalam desibel, dengan skala yang bertambah cepat. Kenaikan kecil dalam desibel bisa berarti kenaikan energi yang besar. Menggandakan amplitudo tidak menggandakan angka desibel.",
          "Medium dan suhunya menentukan cepat rambat bunyi. Di udara pada suhu ruang, bunyi merambat sekitar 340 m/s. Bunyi merambat lebih cepat di air dan lebih cepat lagi di baja."
        ],
        "keyTerms": [
          "frekuensi",
          "nada",
          "amplitudo",
          "kekerasan bunyi",
          "desibel"
        ],
        "question": "Bunyi menjadi lebih keras tetapi nadanya tetap. Apa yang berubah?",
        "choices": [
          {
            "text": "Amplitudonya bertambah",
            "correct": true,
            "why": "Kekerasan bunyi ditentukan oleh amplitudo, jadi bunyi yang lebih keras memiliki amplitudo lebih besar."
          },
          {
            "text": "Frekuensinya bertambah",
            "correct": false,
            "why": "Frekuensi menentukan nada. Nadanya tetap, jadi frekuensinya tidak berubah."
          },
          {
            "text": "Cepat rambat bunyi bertambah",
            "correct": false,
            "why": "Medium yang menentukan cepat rambat, bukan kekerasan bunyi."
          },
          {
            "text": "Panjang gelombangnya menjadi dua kali",
            "correct": false,
            "why": "Perubahan kekerasan bunyi adalah perubahan amplitudo, bukan perubahan panjang gelombang."
          }
        ],
        "why": "Kekerasan bunyi ditentukan oleh amplitudo, sedangkan nada ditentukan oleh frekuensi.",
        "rule": "Frekuensi menentukan nada, amplitudo menentukan kekerasan bunyi, dan medium menentukan cepat rambat.",
        "quickGo": {
          "prompt": "Gelombang bunyi berfrekuensi 170 Hz merambat pada 340 m/s. Berapa panjang gelombangnya?",
          "choices": [
            {
              "text": "2 m",
              "correct": true,
              "why": "λ = v ÷ f = 340 m/s ÷ 170 Hz = 2 m."
            },
            {
              "text": "170 m",
              "correct": false,
              "why": "Bagi cepat rambat dengan frekuensi, jangan menjadikan frekuensi sebagai jawabannya."
            },
            {
              "text": "340 m",
              "correct": false,
              "why": "Itu cepat rambatnya, bukan panjang gelombangnya."
            },
            {
              "text": "0.5 m",
              "correct": false,
              "why": "Itu membagi frekuensi dengan cepat rambat, terbalik."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Gema dan gelombang berdiri",
      "paragraphs": [
        "Gema adalah pemantulan bunyi oleh permukaan keras. Bunyi merambat ke dinding lalu kembali lagi. Jika perjalanan bolak-balik memerlukan t detik, lintasan totalnya vt meter. Dinding berjarak setengahnya, jadi d = vt/2. Tepukan yang kembali setelah 0.6 s telah menempuh 204 m. Dinding berjarak 102 m. Lupa membagi dua adalah kesalahan yang sering terjadi. Itu menggandakan jawaban dan menempatkan dinding terlalu jauh.",
        "Bunyi dipantulkan di ujung pipa atau senar. Gelombang yang dipantulkan dapat bergabung membentuk gelombang berdiri. Gelombang berdiri memiliki titik-titik yang tetap diam, disebut simpul. Ia juga memiliki titik-titik yang bergerak paling besar, disebut perut. Pipa terbuka di kedua ujungnya memuat setengah panjang gelombang pada nada terendahnya. Jadi panjang gelombangnya dua kali panjang pipa, dan f = v/(2L). Pipa tertutup di salah satu ujungnya memuat seperempat panjang gelombang. Alat musik sungguhan bukan pipa sederhana. Bentuknya dan ujung terbukanya menggeser nada sedikit."
      ],
      "taught": {
        "paragraphs": [
          "Gema adalah pemantulan bunyi oleh permukaan keras. Bunyi merambat ke dinding lalu kembali lagi. Jika perjalanan bolak-balik memerlukan t detik, lintasan totalnya vt meter. Dinding berjarak setengahnya, jadi d = vt/2.",
          "Tepukan yang kembali setelah 0.6 s telah menempuh 204 m. Dinding berjarak 102 m. Lupa membagi dua adalah kesalahan yang sering terjadi. Itu menggandakan jawaban dan menempatkan dinding terlalu jauh.",
          "Bunyi dipantulkan di ujung pipa atau senar. Gelombang yang dipantulkan dapat bergabung membentuk gelombang berdiri. Gelombang berdiri memiliki titik-titik yang tetap diam, disebut simpul. Ia juga memiliki titik-titik yang bergerak paling besar, disebut perut.",
          "Pipa terbuka di kedua ujungnya memuat setengah panjang gelombang pada nada terendahnya. Jadi panjang gelombangnya dua kali panjang pipa, dan f = v/(2L). Pipa tertutup di salah satu ujungnya memuat seperempat panjang gelombang. Alat musik sungguhan bukan pipa sederhana. Bentuknya dan ujung terbukanya menggeser nada sedikit."
        ],
        "keyTerms": [
          "gema",
          "gelombang berdiri",
          "simpul",
          "perut"
        ],
        "question": "Gema kembali setelah 0.4 s. Jika bunyi merambat pada 340 m/s, berapa jarak pemantulnya?",
        "choices": [
          {
            "text": "68 m",
            "correct": true,
            "why": "d = v t / 2 = 340 × 0.4 / 2 = 68 m."
          },
          {
            "text": "136 m",
            "correct": false,
            "why": "Itu jarak bolak-balik. Pemantul berjarak setengahnya."
          },
          {
            "text": "340 m",
            "correct": false,
            "why": "Kalikan cepat rambat dengan waktu, lalu bagi dua."
          },
          {
            "text": "34 m",
            "correct": false,
            "why": "Itu membagi dengan 4, bukan 2."
          }
        ],
        "why": "Waktu gema adalah perjalanan bolak-balik, jadi jarak satu arah adalah setengah lintasan total.",
        "rule": "Jarak gema adalah d = vt/2 karena bunyi merambat ke pemantul dan kembali.",
        "quickGo": {
          "prompt": "Bunyi berfrekuensi 500 Hz memiliki panjang gelombang 0.68 m. Berapa cepat rambatnya?",
          "choices": [
            {
              "text": "340 m/s",
              "correct": true,
              "why": "v = f λ = 500 Hz × 0.68 m = 340 m/s."
            },
            {
              "text": "500 m/s",
              "correct": false,
              "why": "Kalikan frekuensi dengan panjang gelombang; jangan menjadikan frekuensi sebagai cepat rambat."
            },
            {
              "text": "0.68 m/s",
              "correct": false,
              "why": "Itu panjang gelombangnya, bukan cepat rambatnya."
            },
            {
              "text": "735 m/s",
              "correct": false,
              "why": "Itu membagi frekuensi dengan panjang gelombang, bukan mengalikan."
            }
          ],
          "why": ""
        },
        "formula": {
          "notation": "d = vt/2",
          "meaning": "d adalah jarak gema satu arah dalam meter, v adalah cepat rambat bunyi dalam meter per detik, dan t adalah waktu bolak-balik dalam detik.",
          "example": "Pada 340 m/s dengan perjalanan bolak-balik 0.6 s, d = 340 × 0.6 ÷ 2 = 102 m."
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "physics.equation",
      "body": "d adalah jarak gema satu arah dalam meter; v adalah cepat rambat bunyi dalam meter per detik; t adalah waktu bolak-balik dalam detik. Rumus d = vt/2 menunjukkan bahwa jarak sama dengan cepat rambat dikali waktu dibagi dua.",
      "notation": "d = vt/2",
      "caption": "Pada 340 m/s dengan perjalanan bolak-balik 0.6 s, jarak totalnya 204 m, jadi pemantul berjarak 102 m."
    },
    {
      "id": "r2",
      "kind": "physics.equation",
      "body": "v adalah cepat rambat gelombang dalam meter per detik; f adalah frekuensi dalam hertz; λ adalah panjang gelombang dalam meter. Persamaan gelombang menunjukkan bahwa cepat rambat sama dengan frekuensi dikali panjang gelombang untuk semua gelombang, termasuk bunyi.",
      "notation": "v = fλ",
      "caption": "Bunyi 170 Hz pada 340 m/s memiliki panjang gelombang 2 m. Menggandakan frekuensi akan membagi dua panjang gelombang jika cepat rambatnya tetap."
    },
    {
      "id": "r3",
      "kind": "physics.units",
      "body": "v adalah cepat rambat dalam meter per detik; f adalah frekuensi dalam hertz; λ dan d adalah panjang gelombang dan jarak dalam meter; t dan s adalah waktu dan detik; m adalah meter. Keterangan ini menunjukkan satuan untuk rumus-rumus tersebut.",
      "notation": "v: m/s · f: Hz · λ: m · t: s · d: m",
      "caption": "Hertz berarti per detik. Mengalikan hertz dengan meter menghasilkan meter per detik, jadi satuannya cocok dengan persamaan gelombang."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Sebuah tepukan kembali sebagai gema setelah 0.6 s. Jika bunyi merambat pada 340 m/s, berapa jarak dindingnya?",
      "steps": [
        {
          "move": "Gunakan jarak = cepat rambat × waktu untuk perjalanan bolak-balik: 340 m/s × 0.6 s = 204 m.",
          "why": "Bunyi merambat ke dinding dan kembali dalam waktu yang diukur, jadi lintasan totalnya adalah cepat rambat dikali waktu."
        },
        {
          "move": "Bagi dua jarak totalnya: 204 m / 2 = 102 m.",
          "why": "Dinding berada di titik balik perjalanan bolak-balik, jadi jarak satu arahnya setengah lintasan total."
        },
        {
          "move": "Dinding berjarak 102 m.",
          "why": "Hasilnya adalah jarak, jadi satuannya meter. Waktu yang diukur adalah perjalanan bolak-balik, bukan satu arah."
        }
      ],
      "answer": "Dinding berjarak 102 m."
    },
    {
      "id": "w2",
      "prompt": "Gelombang bunyi berfrekuensi 170 Hz merambat pada 340 m/s. Hitung panjang gelombangnya.",
      "steps": [
        {
          "move": "Susun ulang v = fλ menjadi λ = v/f.",
          "why": "Panjang gelombang adalah besaran yang dicari. Membagi cepat rambat dengan frekuensi mengisolasinya."
        },
        {
          "move": "Substitusikan λ = 340 m/s / 170 Hz.",
          "why": "Hertz berarti per detik, jadi meter per detik dibagi per detik menghasilkan meter."
        },
        {
          "move": "λ = 2 m.",
          "why": "Panjang gelombang adalah jarak antara rapatan yang berurutan. Frekuensi yang lebih rendah menghasilkan panjang gelombang lebih panjang pada cepat rambat yang sama."
        }
      ],
      "answer": "Panjang gelombangnya 2 m."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Bunyi dapat merambat melalui ruang hampa karena bunyi adalah gelombang.",
      "whyItFails": "Bunyi adalah gelombang mekanik yang diteruskan oleh interaksi partikel. Ruang hampa tidak memiliki partikel untuk dimampatkan, jadi tidak ada medium yang meneruskan gangguan. Menjadi gelombang saja tidak cukup; jenis gelombangnya penting.",
      "correction": "Tanyakan apakah gelombang itu memerlukan medium. Bunyi dan gelombang air memerlukannya; gelombang elektromagnetik seperti cahaya tidak.",
      "contrast": {
        "wrong": "Bunyi adalah gelombang, jadi dapat merambat di angkasa.",
        "right": "Bunyi memerlukan medium; di ruang hampa tidak ada yang meneruskan getaran."
      }
    },
    {
      "id": "m2",
      "belief": "Waktu gema dapat langsung dikalikan dengan cepat rambat untuk mendapatkan jarak ke dinding.",
      "whyItFails": "Waktu gema adalah perjalanan bolak-balik, jadi bunyi telah menempuh dua kali jarak ke dinding. Menggunakan waktu penuh menghasilkan dua kali jarak yang benar.",
      "correction": "Bagi dua jarak bolak-balik atau bagi dua waktunya sebelum mengalikan. Tulis d = vt/2 dan jaga faktor duanya tetap terlihat.",
      "contrast": {
        "wrong": "340 × 0.6 = 204 m ke dinding",
        "right": "340 × 0.6 / 2 = 102 m ke dinding"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Mengapa bunyi tidak dapat merambat dari lonceng ke telingamu melalui ruang hampa?",
      "hint": "Pikirkan apa yang diperlukan gelombang bunyi untuk meneruskan energi.",
      "answer": "Bunyi diteruskan oleh getaran partikel, dan ruang hampa tidak memiliki partikel yang dapat bergetar.",
      "feedback": {
        "correct": "Kamu menghubungkan kebutuhan medium dengan gambaran partikel.",
        "incorrect": "Ruang hampa tidak memiliki partikel, jadi tidak ada medium yang meneruskan rapatan dan renggangan gelombang bunyi."
      }
    },
    {
      "id": "p2",
      "prompt": "Gema kembali setelah 0.4 s. Jika bunyi merambat pada 340 m/s, berapa jarak pemantulnya?",
      "hint": "Bunyi menempuh perjalanan bolak-balik, jadi bagi dua jarak totalnya.",
      "answer": "340 × 0.4 / 2 = 68 m.",
      "feedback": {
        "correct": "Kamu membagi dua jarak bolak-balik.",
        "incorrect": "Lintasan totalnya 136 m, jadi pemantul berjarak 68 m. Lupa membagi dua menghasilkan dua kali jarak."
      }
    },
    {
      "id": "p3",
      "prompt": "Bunyi berfrekuensi 500 Hz memiliki panjang gelombang 0.68 m. Berapa cepat rambatnya?",
      "hint": "Susun ulang persamaan gelombang sehingga cepat rambat adalah frekuensi dikali panjang gelombang, lalu substitusikan kedua nilainya.",
      "answer": "v = 500 Hz × 0.68 m = 340 m/s.",
      "feedback": {
        "correct": "Kamu menggunakan v = fλ dan menjaga satuannya.",
        "incorrect": "Cepat rambatnya 500 × 0.68 = 340 m/s. Membagi akan menghasilkan panjang gelombang atau periode, bukan cepat rambat."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Gema kembali setelah 0.8 s. Jika bunyi merambat pada 340 m/s, berapa jarak dindingnya? Sertakan satuannya.",
      "modelAnswer": "136 m",
      "marking": [
        "Menghitung jarak bolak-balik sebagai 340 × 0.8 = 272 m.",
        "Membaginya dua untuk mendapatkan 136 m beserta satuannya."
      ],
      "check": {
        "accepted": [
          "136 m",
          "136m"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Bunyi 250 Hz merambat pada 340 m/s. Berapa panjang gelombangnya? Sertakan satuannya.",
      "modelAnswer": "1.36 m",
      "marking": [
        "Menyusun ulang v = fλ menjadi λ = v/f.",
        "Membagi 340 dengan 250 untuk mendapatkan 1.36 m beserta satuannya."
      ],
      "check": {
        "accepted": [
          "1.36 m",
          "1.36m"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Sebuah nada dibuat lebih keras tanpa mengubah nadanya. Sebutkan besaran gelombang mana yang bertambah dan mana yang tetap.\nKatakan apa yang terjadi pada panjang gelombang. Cepat rambat di udara tidak berubah.",
      "modelAnswer": "Amplitudonya bertambah, sehingga bunyi terdengar lebih keras. Frekuensinya tetap, jadi nadanya tidak berubah. Karena cepat rambat di udara yang sama tidak berubah dan v = fλ, panjang gelombangnya juga tidak berubah.",
      "marking": [
        "Mengidentifikasi amplitudo sebagai besaran yang bertambah.",
        "Mengidentifikasi frekuensi sebagai besaran yang tetap, sehingga nadanya tidak berubah.",
        "Menyatakan bahwa panjang gelombang tetap ketika frekuensi dan cepat rambat tidak berubah."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa bunyi tidak dapat merambat melalui ruang hampa. Jelaskan bagaimana gema mengukur jarak.\nKatakan mengapa waktu yang diukur harus dibagi dua.",
      "modelAnswer": "Bunyi adalah gelombang longitudinal yang diteruskan oleh getaran partikel, jadi bunyi memerlukan medium; ruang hampa tidak memiliki partikel. Gema adalah pemantulan, dan waktu yang diukur adalah waktu bunyi merambat ke pemantul dan kembali. Jadi jarak satu arahnya adalah cepat rambat dikali setengah waktu, d = vt/2.",
      "marking": [
        "Menjelaskan bahwa bunyi memerlukan medium berupa partikel.",
        "Menggambarkan gema sebagai gelombang bunyi yang dipantulkan.",
        "Menggunakan penalaran bolak-balik untuk membenarkan pembagian dua waktu."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Pipa terbuka di kedua ujung panjangnya 0.5 m. Cepat rambat bunyi di dalam pipa adalah 340 m/s. Tentukan frekuensi dasarnya. Jelaskan mengapa pipa menghasilkan nada tanpa senar. Nyatakan satu asumsi.",
      "whyItTransfers": "Pelajaran ini menggunakan waktu gema dan persamaan gelombang. Pipa memperkenalkan gelombang berdiri dengan syarat batas, jadi siswa harus menghubungkan panjang gelombang dengan panjang pipa sebelum menggunakan v = fλ.",
      "answer": "Untuk pipa terbuka di kedua ujung, nada terendah memiliki perut di setiap ujung. Ada satu simpul di tengahnya. Jadi panjang pipa sama dengan setengah panjang gelombang. Dengan demikian λ = 2L = 1.0 m. Lalu f = v/λ = 340/1.0 = 340 Hz. Kolom udara beresonansi karena pemantulan di ujung terbuka memperkuat frekuensi tertentu. Perhitungan ini mengasumsikan cepat rambat 340 m/s sepanjang pipa, pipa seragam, dan koreksi ujung dapat diabaikan.",
      "marking": [
        "Menghubungkan panjang gelombang dasar dengan dua kali panjang pipa.",
        "Menggunakan v = fλ untuk mendapatkan 340 Hz.",
        "Menjelaskan resonansi dan menyatakan asumsi tentang pipa atau cepat rambat."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Mengapa bunyi memerlukan medium?",
      "answer": "Bunyi diteruskan oleh getaran partikel, jadi tanpa partikel tidak ada yang meneruskan gangguan.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Apa yang ditentukan oleh frekuensi bunyi?",
      "answer": "Nadanya; frekuensi yang lebih tinggi terdengar sebagai nada yang lebih tinggi.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Bagaimana cara menghitung jarak ke pemantul dari waktu gema?",
      "answer": "Gunakan d = vt/2, karena bunyi merambat pergi dan kembali.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bisakah kamu menjelaskan mengapa bunyi memerlukan medium?",
    "Bisakah kamu membedakan nada dari kekerasan bunyi menggunakan frekuensi dan amplitudo?",
    "Bisakah kamu menghitung jarak gema dengan d = vt/2?",
    "Bisakah kamu menggunakan v = f λ untuk mencari panjang gelombang atau cepat rambat?"
  ],
  "contract": "openmind.lesson/1.0",
  "version": "1.0.0",
  "declaredStatus": "draft",
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap ekspresi, tabel, dan grafik juga dijelaskan dengan kata-kata, sehingga pembaca yang tidak dapat melihat tata letaknya tetap mendengar apa yang diwakili setiap bagian."
    },
    {
      "need": "motor",
      "alternative": "Jawaban diketik di kolom biasa atau dipilih dengan tombol standar; tidak diperlukan menyeret, menggambar, atau gerakan penunjuk yang dibatasi waktu."
    },
    {
      "need": "dyslexia",
      "alternative": "Pengerjaan dipecah menjadi baris-baris pendek berlabel, dan istilah baru dijelaskan saat pertama kali muncul, bukan di glosarium terpisah."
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
      "attribution": "Cakupan dikutip berdasarkan kurikulum GCSE Fisika yang diterbitkan, gelombang: bunyi, gema, frekuensi, dan resonansi.",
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

export const INDONESIAN_TITLE = "Bunyi";
