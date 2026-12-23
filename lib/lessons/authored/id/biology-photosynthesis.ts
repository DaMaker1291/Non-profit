import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Fotosintesis
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "photosynthesis",
  "version": "1.0.0",
  "subject": "biology",
  "curriculum": {
    "reference": "Biologi GCSE, bioenergi: fotosintesis dan faktor pembatas",
    "level": "Tahap Kunci 3 menuju GCSE",
    "note": "Cakupan yang dikutip terhadap isi subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Sebutkan apa yang diambil oleh fotosintesis, apa yang dihasilkan dan di mana itu terjadi. Katakan apa yang dilakukan tanaman dengan setiap produk.",
      "evidence": "Siswa menyebut karbon dioksida dan air sebagai reaktan, glukosa dan oksigen sebagai produk, menempatkan proses di kloroplas, dan mengatakan glukosa digunakan untuk pertumbuhan, penyimpanan sebagai pati atau pernapasan, sementara oksigen meninggalkan daun."
    },
    {
      "statement": "Baca laju terhadap grafik cahaya. Katakan faktor mana yang membatasi kecepatan pada suatu titik.",
      "evidence": "Pada bagian curve yang curam, siswa menyebut intensitas cahaya sebagai pembatasan; di dataran tinggi, siswa mengatakan faktor lain, seperti konsentrasi karbon dioksida atau suhu, telah mengambil alih dan mengusulkan bagaimana untuk menguji itu."
    },
    {
      "statement": "Jelaskan mengapa tanaman membuat makanan dan bernapas. Katakan mengapa pertukaran gas daun berputar.",
      "evidence": "Siswa menyatakan bahwa pernapasan berjalan sepanjang waktu di setiap sel hidup, sedangkan fotosintesis hanya berjalan di dalam cahaya, jadi di dalam kegelapan daun mengambil oksigen dan melepaskan karbon dioksida dan di dalam cahaya terang sebaliknya adalah net."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "enzymes"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Apa yang dilakukan enzim, dan apa yang terjadi padanya ketika terlalu panas?",
        "answer": "Ini mengkatalisis reaksi dengan menahan substratnya di situs aktif. terlalu panas dan situs aktif berubah bentuk, sehingga enzim denaturasi dan laju turun.",
        "targets": [
          "enzymes"
        ]
      },
      {
        "id": "d2",
        "question": "Mengapa reaksi di dalam sel berhenti meningkat seiring dengan jenuh enzim?",
        "answer": "Setiap situs aktif ditempati, jadi menambahkan lebih banyak substrat tidak dapat meningkatkan laju.",
        "targets": [
          "enzymes"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Kentang duduk di lemari gelap selama sebulan. Kentang tumbuh berwarna pucat dan tipis. Kentang yang sama di jendela tumbuh berwarna hijau pendek. Kentang memiliki energi yang sama yang tersimpan di kedua tempat. Di lemari tidak ada cahaya.",
    "why": "Fotosintesis mengubah energi cahaya menjadi energi kimia dalam glukosa. Semua yang dibuat oleh tanaman dimulai di sana. Setiap rantai makanan dimulai di sana juga. Tapi tanaman bukanlah panel surya yang hanya berjalan di cahaya. Ia juga bernapas sepanjang waktu, di setiap sel. Keseimbangan antara kedua tingkat ini menjelaskan pertukaran gas daun. Ia mengambil satu gas di siang hari dan yang lain di malam hari."
  },
  "explanation": [
    {
      "heading": "Reaksi, dan di mana itu terjadi",
      "paragraphs": [
        "Foto sintesis mengambil karbon dioksida dan air. Ini menggunakan energi dari cahaya. Hal ini membangun glukosa dan melepaskan oksigen. Kata persamaan mengatakan semua ini dalam satu baris. karbon dioksida ditambah air memberikan glukosa ditambah oksigen. persamaan simbol seimbang menggunakan enam dari masing-masing. enam karbon dioksida ditambah enam air memberikan satu glukosa dan enam oksigen. Reaksi terjadi di dalam kloroplasta.",
        "Glucose bukan hanya bahan bakar. Beberapa glukosa digunakan sekaligus dalam pernapasan. Beberapa diubah menjadi pati dan disimpan. Starch adalah bagaimana tanaman menyimpan gula untuk malam hari. Beberapa menjadi selulosa untuk dinding sel. Beberapa bergabung dengan nitrogen untuk membuat asam amino. Oksigen meninggalkan tanaman sebagai gas. Oksigen berasal dari pemisahan air. Tidak berasal dari karbon dioksida. Detail itu membawa tanda dalam pemeriksaan. Oksigen keluar daun dengan difusi. Konsentrasi di dalam daun lebih tinggi daripada di luar. Diffusi membawa oksigen turun gradien itu."
      ]
    },
    {
      "heading": "Faktor terlambat menentukan tingkat",
      "paragraphs": [
        "Lebih banyak cahaya biasanya meningkatkan tingkat fotosintesis. kenaikan tidak terus selamanya. Pada grafik kecepatan terhadap intensitas cahaya, garis naik. Bagian mendaki berarti cahaya membatasi. Cahaya paling sedikit, jadi lebih banyak cahaya menambahkan lebih banyak fotosintesis. Kemudian garis menyempit. Pada bagian datar, cahaya tidak lagi membatasi. Konsentrasi karbon dioksida atau suhu telah mengambil alih. Faktor pasokan terpendek adalah satu membatasi. Hanya faktor itu yang dapat meningkatkan tingkat sekarang. Enzim menunjukkan pola jenuh yang sama.",
        "Karbon dioksida bekerja dengan cara yang sama dengan cahaya. Tingkatkan konsentrasi karbon dioksida dan laju meningkat. Lalu garis level off lagi. Sebuah rumah kaca menambahkan karbon dioksida untuk alasan ini. Suhu berperilaku berbeda. Panas mempercepat reaksi enzim di dalam kloroplast. Untuk sementara laju naik dengan suhu. Setelah optimum enzim denatur. Bentuk mereka hancur dan mereka berhenti bekerja. Laju kemudian jatuh tajam, dan cahaya tidak dapat menyelamatkan. tanaman yang terlalu panas memiliki masalah yang lebih besar daripada cahaya yang lemah."
      ]
    },
    {
      "heading": "Tanaman juga bernapas, sepanjang waktu",
      "paragraphs": [
        "Respirasi melepaskan energi dari glukosa. Hal ini terjadi di setiap sel hidup. Hal ini terjadi dalam gelap dan di cahaya. Fotosintesis membutuhkan klorofil dan cahaya. Jadi daun di siang hari menjalankan kedua proses sekaligus. Pada malam hari daun hanya bernapas. Kedua proses menggunakan dua gas yang sama, dalam arah yang berlawanan. arah pertukaran gas mengikuti dari dua tingkat ini. Di gelap, oksigen masuk dan karbon dioksida keluar. Dalam cahaya terang, fotosintesis biasanya lebih cepat. Kemudian karbon dioksida masuk dan oksigen keluar. Pada titik kompensasi kedua tingkat sama. Tidak ada pertukaran gas bersih sama sekali."
      ]
    },
    {
      "heading": "Uji klaim, jangan hanya menyatakan",
      "paragraphs": [
        "Pondweed dalam air mengeluarkan gelembung oksigen. Pindahkan lampu lebih jauh dan lebih sedikit gelembung datang. Tingkat plot terhadap jarak dan kurva jatuh. Gelembung hanya merupakan proxy untuk tingkat. Mereka menghitung satu produk fotosintesis. Jumlah itu berarti sesuatu hanya jika tidak ada yang lain berubah. Suhu, karbon dioksida dan kesehatan tanaman harus tetap konstan. Ulangi setiap hitungan, dan biarkan tanaman beristirahat antara pembacaan. Pernyataan tentang faktor pembatasan adalah klaim tentang tes yang adil. Mengubah satu faktor, tahan sisanya, dan temukan di mana tingkat berhenti merespon. Tanpa kontrol itu, perubahan dalam tingkat penyebab dapat memiliki kesalahan. Ini adalah kelemahan paling umum dalam jawaban ujian."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "biology.process",
      "body": "C adalah karbon, H adalah hidrogen, dan O adalah oksigen, semuanya tanpa satuan. Persamaan menunjukkan 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, yaitu cahaya mengubah karbon dioksida dan air menjadi glukosa dan oksigen.",
      "notation": "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      "caption": "Klorofil menyerap energi cahaya untuk memecah air dan membentuk glukosa dari karbon dioksida. Oksigen lalu keluar dari daun melalui difusi.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "Cahaya",
          "yLabel": "Laju",
          "xMin": 0,
          "xMax": 10,
          "yMin": 0,
          "yMax": 12,
          "points": [
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 4,
              "y": 8
            },
            {
              "x": 6,
              "y": 10
            },
            {
              "x": 8,
              "y": 11
            }
          ]
        },
        "caption": "Saat intensitas cahaya naik, laju fotosintesis naik, tetapi setelah batas tertentu tidak lagi naik — faktor pembatas lain menjadi penghambat."
      }
    },
    {
      "id": "r2",
      "kind": "biology.structure-function",
      "body": "Diagram menunjukkan sel palisade di lapisan atas daun yang padat kloroplas. Posisi tinggi ini membuat sel menangkap cahaya paling dulu.",
      "notation": "mesofil palisade: padat kloroplas, lapisan atas",
      "caption": "Sel palisade tersusun rapat di bagian atas daun, dekat cahaya. Jika kloroplas berada di lapisan bawah, jumlah cahaya yang ditangkap jauh lebih sedikit."
    },
    {
      "id": "r3",
      "kind": "biology.structure-function",
      "body": "Diagram menunjukkan stomata di bagian bawah daun dan ruang udara di antara sel spons. Gas mendapat jalur pendek yang lembap untuk berdifusi masuk dan keluar daun.",
      "notation": "stoma + ruang udara: jalur difusi pendek, luas permukaan besar",
      "caption": "Difusi memerlukan gradien dan jalur pendek. Struktur daun menyediakan keduanya, sehingga daun yang tebal dan kering berfotosintesis lebih buruk."
    },
    {
      "id": "r4",
      "kind": "biology.experiment",
      "body": "Eksperimen menunjukkan pengaruh jarak lampu: tanaman air diletakkan pada 10, 20, 30, dan 40 cm, lalu gelembung oksigen dihitung per menit. Suhu dan karbon dioksida dijaga tetap, dan tanaman beristirahat sebelum setiap hitungan.",
      "notation": "jarak 10, 20, 30, 40 cm · gelembung per menit dicatat · faktor lain dikendalikan",
      "caption": "Jumlah gelembung per menit menunjukkan laju fotosintesis. Mengubah suhu atau karbon dioksida juga akan mengubah hasil, jadi faktor itu harus dijaga tetap."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Seorang siswa mengukur laju fotosintesis pondweed intensitas cahaya naik laju meningkat, kemudian level off jelaskan apa yang terjadi di setiap bagian grafik katakan bagaimana siswa bisa menguji penjelasan",
      "steps": [
        {
          "move": "Pada bagian naik, sebutlah cahaya sebagai faktor pembatasan. Lebih banyak cahaya memberikan lebih banyak kecepatan.",
          "why": "Faktor pembatasan ketika mengubahnya mengubah laju. kenaikan adalah bukti langsung. cahaya paling kekurangan pada titik-titik itu."
        },
        {
          "move": "Di dataran tinggi, cahaya tidak lagi membatasi. Faktor lain telah mengambil alih. karbon dioksida atau suhu mungkin satu.",
          "why": "Tingkat telah berhenti menjawab perubahan yang Anda lakukan. Itu hanya terjadi ketika faktor lain menjadi tenggorokan botol."
        },
        {
          "move": "Ujilah, lakukan lagi dengan lebih banyak karbon dioksida, tetaplah cahaya, suhu dan tanaman sama, lihat apakah dataran tinggi naik.",
          "why": "Klaimnya adalah karbon dioksida sekarang membatasi laju. Tes yang adil hanya mengubah faktor itu. Jika dataran tinggi, klaim itu berlaku. Jika tidak, suhu adalah jawaban yang lebih baik."
        }
      ],
      "answer": "Cahaya membatasi bagian yang naik karbon dioksida atau suhu membatasi dataran tinggi angkat karbon dioksida dan tahan semua hal lain jika itu faktor pembatas, dataran tinggi"
    },
    {
      "id": "w2",
      "prompt": "Sebuah daun disegel di ruang transparan. Pada cahaya terang konsentrasi karbon dioksida di ruang itu menurun; di gelapnya meningkat. Jelaskan kedua pengamatan menggunakan dua proses yang terjadi di daun.",
      "steps": [
        {
          "move": "Fotosintesis mengambil karbon dioksida, napas mengeluarkannya. Keduanya terjadi di daun.",
          "why": "Satu proses saja tidak dapat menjelaskan pengamatan. Keduanya selalu ada. Cahaya mengubah laju fotosintesis."
        },
        {
          "move": "Di bawah cahaya terang, fotosintesis lebih cepat dari pernapasan. Efek bersih adalah karbon dioksida masuk.",
          "why": "Pertukaran bersih adalah perbedaan antara dua tingkat. Ini bukan pergeseran. Fotosintesis menggunakan karbon dioksida lebih cepat daripada pernapasan membuatnya."
        },
        {
          "move": "Di gelap, fotosintesis berhenti, pernapasan terus berlanjut, efek bersih adalah karbon dioksida keluar.",
          "why": "Dengan fotosintesis di nol, hanya pernapasan yang memindahkan karbon dioksida."
        }
      ],
      "answer": "Di dalam cahaya, fotosintesis lebih cepat daripada pernapasan. Daun mengambil karbon dioksida. Di dalam kegelapan, fotosintesis berhenti dan pernapasan terus berlanjut. Daun melepaskan karbon dioksida."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tanaman fotosintesis bukan bernapas, jadi mereka hanya mengonsumsi karbon dioksida.",
      "whyItFails": "Respirasi terjadi di setiap sel hidup, sepanjang waktu. Itu termasuk tanaman, dan itu termasuk cahaya siang. Respirasi adalah serangkaian reaksi terkontrol, dalam langkah-langkah. Fotosintesis adalah proses tambahan. Ini tidak menggantikan pernapasan. Tanpa pernapasan, tanaman tidak bisa melepaskan energi dalam glukosa yang baru saja dibuat.",
      "correction": "Keduanya berjalan di siang hari, hanya pernapasan yang berjalan di malam hari, yang Anda ukur adalah net dari dua kecepatan.",
      "contrast": {
        "wrong": "tanaman mengambil karbon dioksida dan mengeluarkan oksigen, berhenti penuh",
        "right": "tanaman selalu bernapas dan fotosintesis dalam cahaya; pertukaran gas bersih tergantung pada tingkat yang lebih tinggi"
      }
    },
    {
      "id": "m2",
      "belief": "Bagian datar dari grafik intensitas cahaya berarti fotosintesis telah berhenti.",
      "whyItFails": "Plateau adalah tingkat yang berhenti naik. Ini bukan tingkat di nol. Fotosintesis masih terjadi di dataran tinggi. Seringkali lebih cepat di sana daripada di manapun sebelumnya. Apa yang berhenti adalah respons terhadap cahaya.",
      "correction": "Baca dataran tinggi sebagai perubahan faktor pembatasan sesuatu yang lain mengatur laju sekarang lebih banyak cahaya tidak akan membantu",
      "contrast": {
        "wrong": "tingkatnya adalah nol, jadi fotosintesis telah berhenti",
        "right": "tingkatnya konstan dan tinggi, jadi faktor lain telah menjadi membatasi"
      }
    },
    {
      "id": "m3",
      "belief": "Tanaman A mendapatkan makanan dari tanah.",
      "whyItFails": "Tanah memberikan air dan mineral. Tanah tidak memberikan energi. Sebagian besar massa pohon berasal dari karbon dioksida di udara. Fotosintesis memperbaiki karbon itu menjadi glukosa. Tanaman dalam air, udara dan cahaya dapat tumbuh. Tanaman di tanah tanpa cahaya tidak dapat.",
      "correction": "Jaga bahan baku terpisah dari energi. Akar mengambil air dan mineral. Cahaya dan udara memberikan energi dan karbon. Glukosa adalah makanan tanaman, dan tanaman membuatnya.",
      "contrast": {
        "wrong": "tanaman memakan nutrisi dari tanah",
        "right": "tanaman membangun glukosa dari karbon dioksida dan air menggunakan cahaya, dan mengambil mineral dari tanah"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Jika rumah kaca tetap hangat dan terang, namun tanaman tumbuh perlahan, sarankanlah perubahan yang dapat meningkatkan laju fotosintesis. Jelaskan alasan Anda.",
      "hint": "Panas dan terang baik berarti dua faktor sudah disediakan.",
      "answer": "Tingkatkan konsentrasi karbon dioksida, misalnya dengan pembakar parafin atau sistem pengayaan CO₂, karena cahaya dan suhu sudah cukup sehingga karbon dioksida adalah faktor pembatasan yang mungkin.",
      "feedback": {
        "correct": "Anda mengidentifikasi faktor yang belum diberikan dan menggunakan gagasan faktor pembatasan untuk membenarkan perubahan.",
        "incorrect": "Tambahkan lebih banyak cahaya atau panas tidak akan membantu jika mereka sudah cukup. Cari bahan reaktif atau kondisi yang tidak disebutkan dalam perintah."
      }
    },
    {
      "id": "p2",
      "prompt": "Kedua daunnya sama ukuran. Daun berwarna-warni memiliki tepi putih.",
      "hint": "Apa yang kurang dari bagian putih, dan apa gunanya?",
      "answer": "Daerah putih tidak mengandung klorofil, sehingga mereka tidak dapat menyerap energi cahaya dan tidak dapat melakukan fotosintesis, meninggalkan area efektif yang lebih kecil untuk ukuran daun yang sama.",
      "feedback": {
        "correct": "Anda menghubungkan pigmen yang hilang dengan fungsi yang hilang, yang merupakan struktur-ke-fungsi penalaran topik ini membutuhkan.",
        "incorrect": "Daun tidak kekurangan air atau karbon dioksida. Periksa apa yang tidak ada di daerah putih."
      }
    },
    {
      "id": "p3",
      "prompt": "Ternyata daun yang bercahaya lebih tinggi konsentrasi oksigen di dalam daripada di luar.",
      "hint": "Diffusi memindahkan partikel dari tempat yang lebih banyak ke tempat yang lebih sedikit.",
      "answer": "Fotosintesis menghasilkan oksigen lebih cepat daripada pernapasan menggunakannya, sehingga konsentrasi di dalam daun lebih tinggi daripada di luar dan oksigen menyebar ke bawah gradien.",
      "feedback": {
        "correct": "Anda menggabungkan kedua tingkat dengan arah difusi, yang merupakan penjelasan penuh.",
        "incorrect": "Daun tidak mendorong oksigen keluar. Sebutkan proses yang memindahkannya dan gradien yang mendorongnya."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa pertukaran gas bersih daun berubah dari siang ke malam.",
      "modelAnswer": "Respirasi terjadi secara terus menerus di semua sel hidup dan melepaskan karbon dioksida saat mengambil oksigen. Fotosintesis hanya terjadi di cahaya, dan mengambil karbon dioksida saat melepaskan oksigen. Selama siang fotosintesis biasanya lebih cepat daripada pernapasan, sehingga pertukaran bersih adalah penyerapan karbon dioksida dan pelepasan oksigen. Pada malam hari fotosintesis berhenti sementara pernapasan terus, sehingga pertukaran bersih terbalik.",
      "marking": [
        "menyatakan bahwa pernapasan terjadi sepanjang waktu dan fotosintesis hanya dalam cahaya.",
        "Mengatakan arah gas untuk setiap proses dengan benar.",
        "Menjelaskan pertukaran bersih sebagai perbedaan antara dua tingkat daripada sebagai pergeseran antara proses.",
        "Menggunakan alasan untuk kasus siang dan malam."
      ]
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang mahasiswa mengklaim bahwa tanaman yang dimasukkan ke dalam wadah yang tertutup akan akhirnya berhenti fotosintesis karena itu menghabiskan semua karbon dioksida. Jelaskan apa yang sebenarnya akan terjadi. Katakan mengapa klaim itu hanya sebagian benar.",
      "modelAnswer": "Saat konsentrasi karbon dioksida menurun, fotosintesis akan melambat, karena karbon dioksida menjadi faktor pembatas. Tanaman juga bernapas dan melepaskan karbon dioksida, sehingga konsentrasi kecil tetap di dalam wadah yang tertutup.",
      "marking": [
        "Mengidentifikasi karbon dioksida sebagai faktor yang menjadi pembatasan.",
        "menyatakan bahwa pernapasan terus dan melepaskan karbon dioksida.",
        "Kesimpulan bahwa tingkat jatuh ke nilai rendah daripada berhenti tiba-tiba."
      ]
    },
    {
      "id": "a3",
      "kind": "gap-fill",
      "prompt": "Tuliskan ringkasan fotosintesis. Setiap celah ditandai sebagai jawaban keseluruhan, dan kata bank berisi lebih banyak kata daripada celah.",
      "modelAnswer": "Di dalam klorofil, klorofil menyerap energi cahaya. Produknya adalah glukosa, yang digunakan tanaman untuk bernapas atau disimpan sebagai pati, dan oksigen, yang meninggalkan daun dengan difusi.",
      "marking": [
        "Nama karbon dioksida sebagai gas yang diambil.",
        "Nama air sebagai reaktan lainnya.",
        "Nama chloroplast sebagai organel.",
        "Nama glukosa sebagai produk karbohidrat.",
        "Nama oksigen sebagai gas yang dilepaskan."
      ],
      "gaps": {
        "template": "Fotosintesis mengambil [[g1]] dari udara dan [[g2]] dari tanah. Hal ini terjadi di [[g3]], di mana klorofil menyerap cahaya. Tanaman membuat [[g4]] dan melepaskan [[g5]].",
        "wordBank": [
          "karbon dioksida",
          "air",
          "kloroplas",
          "glukosa",
          "oksigen",
          "nitrogen",
          "mitokondria"
        ],
        "gaps": [
          {
            "id": "g1",
            "label": "Gas yang diambil dari udara",
            "accepted": [
              "carbon dioxide",
              "CO2",
              "carbon dioxide gas",
              "karbon dioksida",
              "karbon dioksida gas",
              "gas karbon dioksida"
            ]
          },
          {
            "id": "g2",
            "label": "Reaktan yang diambil dari tanah",
            "accepted": [
              "water",
              "H2O",
              "air"
            ]
          },
          {
            "id": "g3",
            "label": "Organelle di mana fotosintesis terjadi",
            "accepted": [
              "chloroplast",
              "chloroplasts",
              "kloroplas"
            ]
          },
          {
            "id": "g4",
            "label": "Produk karbohidrat",
            "accepted": [
              "glucose",
              "sugar",
              "glukosa",
              "gula"
            ]
          },
          {
            "id": "g5",
            "label": "Gas yang dilepaskan",
            "accepted": [
              "oxygen",
              "O2",
              "oxygen gas",
              "oksigen",
              "oksigen gas",
              "gas oksigen"
            ]
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "matching",
      "prompt": "Persamaan setiap struktur atau zat dengan pekerjaan yang dilakukan dalam fotosintesis.",
      "modelAnswer": "Klorofil menyerap energi cahaya; stomata membiarkan karbon dioksida masuk; kloroplast adalah organel yang mengandung klorofil; xylem mengangkut air ke daun; dan glukosa adalah produk karbohidrat yang digunakan untuk pernapasan atau disimpan sebagai pati.",
      "marking": [
        "Cocok dengan klorofil dengan penyerapan cahaya.",
        "Stomatanya cocok dengan pertukaran gas.",
        "Cocok dengan kloroplas dengan lokasi fotosintesis.",
        "Cocok dengan xylem dengan transportasi air.",
        "Cocok dengan glukosa dengan produk karbohidrat."
      ],
      "matching": {
        "leftHeading": "Struktur atau zat",
        "rightHeading": "Fungsi dalam fotosintesis",
        "left": [
          {
            "id": "m1",
            "text": "Klorofil"
          },
          {
            "id": "m2",
            "text": "Stomata"
          },
          {
            "id": "m3",
            "text": "Kloroplast"
          },
          {
            "id": "m4",
            "text": "Xilem"
          },
          {
            "id": "m5",
            "text": "Glukosa"
          }
        ],
        "right": [
          {
            "id": "r1",
            "text": "Menyerap energi cahaya"
          },
          {
            "id": "r2",
            "text": "Memungkinkan karbon dioksida masuk ke daun"
          },
          {
            "id": "r3",
            "text": "Organel tempat fotosintesis berlangsung"
          },
          {
            "id": "r4",
            "text": "Mengangkut air ke daun"
          },
          {
            "id": "r5",
            "text": "Produk karbohidrat yang dipakai untuk respirasi atau disimpan sebagai pati"
          }
        ],
        "pairs": {
          "m1": "r1",
          "m2": "r2",
          "m3": "r3",
          "m4": "r4",
          "m5": "r5"
        }
      }
    },
    {
      "id": "a5",
      "kind": "short-answer",
      "prompt": "Grafik kecepatan versus intensitas cahaya naik tajam pada cahaya rendah dan kemudian menjadi datar pada 12 mm³ oksigen per menit di atas 20 unit cahaya sewenang-wenang. Katakan faktor mana yang membatasi kecepatan di atas 20 unit. Jelaskan mengapa lebih banyak cahaya tidak menaikkannya.",
      "modelAnswer": "Di atas 20 unit, cahaya tidak lagi menjadi faktor pembatasan; dataran tinggi ditetapkan oleh faktor lain seperti konsentrasi karbon dioksida atau suhu. Reaksi menangkap cahaya sudah menyediakan sebanyak reaksi yang menggunakan produk mereka dapat menangani, sehingga cahaya tambahan tidak dapat meningkatkan tingkat keseluruhan.",
      "marking": [
        "Membaca dataran tinggi sebagai cahaya tidak lagi membatasi kecepatan.",
        "Nama faktor pembatasan lain, seperti konsentrasi karbon dioksida atau suhu.",
        "Menjelaskan bahwa faktor lain jenuh atau kekurangan, sehingga lebih banyak cahaya tidak dapat meningkatkan laju."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah danau menjadi mendung karena tumbuhnya ganggang di dekat permukaan. Tumbuhan yang hidup di dasar danau, beberapa meter di bawah, mati. Gunakan faktor-faktor membatasi untuk menjelaskan mengapa tanaman mati. Tunjukkan mengapa menambahkan nutrisi bisa memperburuknya.",
      "whyItTransfers": "Seting adalah ekosistem bukan daun, dan rantai penyebab berjalan melalui penetrasi cahaya, fotosintesis di dasar danau dan kompetisi di permukaan.",
      "answer": "Tumbuhan yang terendam dalam air dapat mengkonsumsi cahaya di dekat permukaan, sehingga cahaya yang lebih sedikit mencapai dasar dan cahaya menjadi faktor pembatas bagi tumbuhan yang terendam, yang fotosintesis terlalu lambat untuk bertahan hidup.",
      "marking": [
        "Mengidentifikasi cahaya sebagai faktor pembatasan untuk tanaman yang terendam.",
        "Menghubungkan cahaya yang berkurang dengan tingkat fotosintesis yang lebih rendah dan kematian tumbuhan.",
        "Menjelaskan bahwa nutrisi tambahan meningkatkan pertumbuhan ganggang dan lebih mengurangi penetrasi cahaya."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Sebutkan reaktan dan produk fotosintesis dan organel di mana terjadi.",
      "answer": "Reaktan karbon dioksida dan air; produk glukosa dan oksigen; dalam kloroplas.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Mengapa menaikkan suhu tanaman fotosintesis meningkatkan laju hingga satu titik dan kemudian menurunnya secara tajam?",
      "answer": "Kondisi yang lebih hangat meningkatkan laju reaksi yang dikendalikan enzim hingga optimal; di luar itu enzim denatur dan laju menurun.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Jelaskan mengapa daunnya masih menghasilkan karbon dioksida.",
      "answer": "Pernafasan terus berlanjut di semua sel hidup terlepas dari cahaya, melepaskan karbon dioksida, sementara fotosintesis berhenti.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Fotosintesis menggunakan energi cahaya. Membangun glukosa dari karbon dioksida dan air di kloroplas.",
    "Faktor terlambat menentukan laju. Plateau berarti faktor yang berbeda membatasi.",
    "Tanaman bernapas sepanjang waktu.",
    "Struktur berfungsi. Chloroplast, stomata dan ruang udara membuat proses ini efisien."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Diagram proses digambarkan sebagai daftar langkah yang tertib dengan driver setiap langkah yang dinamai, dan grafik diberikan sebagai tabel nilai di samping deskripsi."
    },
    {
      "need": "colour-vision",
      "alternative": "Kasus terang dan gelap dalam grafik dibedakan oleh gaya garis dan label, bukan oleh warna."
    },
    {
      "need": "dyslexia",
      "alternative": "Kedua proses tersebut diatur dalam perbandingan dua kolom sehingga kasus siang dan malam dapat dibaca di seluruh daripada diekstrak dari prosa."
    },
    {
      "need": "low-vision",
      "alternative": "Semua diagram dapat diperbesar, dan setiap label tersedia sebagai teks dengan ukuran yang sama dengan salinan tubuh."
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
      "sourceId": "gcse-biology-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Cakupan dikutip berdasarkan konten biologi GCSE yang diterbitkan untuk bioenergetika.",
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
