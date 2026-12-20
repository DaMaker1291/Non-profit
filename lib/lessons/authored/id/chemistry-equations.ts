import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Persamaan kimia dan stoikiometri
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "equations-stoich",
  "version": "1.0.0",
  "subject": "chemistry",
  "curriculum": {
    "reference": "Kimia GCSE, kimia kuantitatif: persamaan kimia dan mol",
    "level": "Tahap Kunci 3 menuju GCSE",
    "note": "Cakupan yang dikutip terhadap isi subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Timbang persamaan simbol dengan mengubah hanya angka di depan. Katakan mengapa angka kecil dalam rumus mungkin tidak pernah berubah.",
      "evidence": "Mengingat pembakaran propana, siswa menulis C₃H₈ + 5O₂ → 3CO₂ + 4H₂O dan mengatakan bahwa mengubah H₂O menjadi H₂O₂ akan menemukan zat yang berbeda daripada menyeimbangkan reaksi yang sama."
    },
    {
      "statement": "Baca persamaan seimbang sebagai rasio jumlah dalam mol. Ini bukan resep dalam gram.",
      "evidence": "Siswa menyatakan bahwa dua mol hidrogen menghasilkan dua mol air, dan bahwa rasio adalah dua ke dua terlepas dari berapa gram yang digunakan."
    },
    {
      "statement": "Cari massa suatu produk dari massa suatu reaktan. Gunakan rumus massa relatif dan rasio jumlah.",
      "evidence": "Dari 4,4 g propane, siswa menemukan 0,1 mol, skala menjadi 0,4 mol air dengan rasio, dan menjawab 7,2 g daripada 4,4 g dikalikan."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "atoms-elements",
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Dalam reaksi kimia, apa yang terjadi pada atom?",
        "answer": "Mereka diatur kembali ke dalam kelompok baru. Tidak ada atom yang dibuat. Tidak ada atom dihancurkan. Jadi setiap elemen harus cocok di kedua sisi persamaan.",
        "targets": [
          "atoms-elements"
        ]
      },
      {
        "id": "d2",
        "question": "Solusikan 3x = 12 untuk x. Katakan apa yang Anda lakukan pada kedua sisi.",
        "answer": "Kedua sisi dibagi tiga.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sebuah gas hob membakar metana dengan api biru bersih. boiler yang rusak membakar metana yang sama dengan api kuning. Api itu membuat gas yang dapat membunuh orang dalam tidur mereka. bahan bakarnya sama. pasokan udara tidak. jumlah oksigen yang mencapai api mengubah produk.",
    "why": "Kimia memiliki satu klaim utama tentang atom. Reaksi tidak pernah menciptakan mereka. Tidak pernah menghancurkan mereka. Itu hanya mengatur ulang mereka. Sebuah persamaan harus mencatat itu. Setelah catatan benar, persamaan mengatakan lebih banyak. Itu mengatakan berapa banyak dari setiap zat yang dibutuhkan dan dibuat. Sebuah pabrik, boiler dan paru-paru semua tergantung pada itu."
  },
  "explanation": [
    {
      "heading": "Persamaan mencatat konservasi.",
      "paragraphs": [
        "Persamaan lambang yang setara menunjukkan atom yang sama sebelum dan sesudah reaksi. Jumlahnya tidak berubah. Hanya susunan atomnya yang berubah. Pembakaran metana ditulis CH₄ + 2O₂ → CO₂ + 2H₂O. Hitung karbon: satu atom di setiap sisi. Hitung hidrogen: empat atom di setiap sisi. Hitung oksigen: empat atom di setiap sisi. Jadi persamaan mencatat aturan tentang materi. Materi tidak pernah diciptakan dalam reaksi. Materi juga tidak pernah dimusnahkan. Jadi Anda dapat memeriksa persamaan tanpa mengetahui bagaimana reaksi terjadi. Hitung setiap unsur di kedua sisi, satu unsur setiap kali. Jika ada satu hitungan yang berbeda, persamaan itu menciptakan atau menghilangkan materi. Tidak ada reaksi nyata yang melakukan itu. Pemeriksaan ini juga cara penguji menilai jawaban penyetaraan. Propana, C₃H₈, membutuhkan lima O₂ untuk menghasilkan tiga CO₂ dan empat H₂O. Karbon tiga dan tiga. Hidrogen delapan dan delapan. Oksigen sepuluh dan sepuluh.",
        "Angka dalam persamaan juga merupakan rencana untuk proses nyata. Sebuah gas hob membakar metana dalam banyak udara dan memberikan api biru. Sebuah boiler yang rusak membakar metana yang sama dalam terlalu sedikit udara. Api kuning itu membuat karbon monoksida, yang dapat membunuh orang dalam tidur mereka. Bahan bakar tidak berubah. Jumlah oksigen yang mencapai api berubah. Persamaan seimbang adalah catatan. Ini memberi tahu Anda produk mana yang dapat dibuat pasokan udara tertentu."
      ]
    },
    {
      "heading": "Sebuah angka di depan mengubah jumlahnya.",
      "paragraphs": [
        "Bilangan di depan rumus disebut koefisien. Koefisien mengalikan seluruh zat. Dua O₂ berarti empat atom oksigen, bukan dua. Bilangan kecil di dalam rumus adalah subskrip. Bilangan itu milik zat itu sendiri. H₂O adalah air. H₂O₂ adalah hidrogen peroksida, yaitu pemutih. Keduanya bahan kimia nyata, jadi subskrip tidak boleh Anda ubah. Ubah H₂O menjadi H₂O₂ dan Anda telah menyetimbangkan reaksi yang berbeda. Jumlah atomnya cocok tetapi kimianya salah. Tersisa satu langkah yang diperbolehkan, dan hanya satu. Letakkan koefisien di depan seluruh rumus, atau ubah satu koefisien. Teruskan sampai setiap unsur cocok di kedua sisi. Anggap ini aljabar dengan atom. Anda mencari pengali bilangan bulat. Himpunan bilangan bulat terkecil adalah jawaban yang diharapkan penguji. Koefisien yang tidak mau tetap bulat biasanya berarti persamaan perlu digandakan. Ubah O₂ menjadi O₃ dan Anda punya ozon, bukan oksigen. Hitungannya bisa cocok. Zatnya salah."
      ]
    },
    {
      "heading": "Persamaan seimbang A adalah rasio jumlah",
      "paragraphs": [
        "Koefisien memberi rasio di mana partikel bereaksi. Dua H₂ ditambah satu O₂ memberi dua H₂O. Dua molekul bertemu satu molekul, dan dua molekul air dibuat. Hitung dalam mol, dan rasio adalah identik. Mole adalah jumlah partikel yang tetap dan sangat besar. Rasio adalah rasio jumlah. Rasio itu tidak pernah rasio massa. Satu molekul molekul oksigen memiliki massa 32 g. Satu molekul hidrogen memiliki massa 2 g. Jadi rasio molekul dan rasio massa adalah angka yang sama sekali berbeda. Menggabungkannya adalah kesalahan paling umum dalam topik ini.",
        "Rasio ini juga mengasumsikan bahwa kedua reaktan hadir dalam jumlah yang tepat. Reaktan yang habis pertama adalah reaktan yang membatasi. Ini memutuskan berapa banyak produk yang dapat terbentuk. Reaktan lain berlebihan, dan sebagian tersisa. Baca pertanyaan untuk frasa itu sebelum Anda menghitung. Sebuah pertanyaan dapat memberikan jumlah dua reaktan."
      ]
    },
    {
      "heading": "Massa dan mol digabungkan oleh satu divisi",
      "paragraphs": [
        "Mol memiliki jumlah partikel Avogadro. Jumlah itu tetap dan sangat besar. Massa satu mole, dalam gram, adalah massa rumus relatif. Air memiliki massa rumus relatif 18. Jadi satu mole air berat 18 g. Satu pembagian membawa Anda dari massa ke jumlah. Mol massa sama dibagi dengan massa rumus relatif. Rasio persamaan kemudian membawa Anda ke zat lain. Satu perkalian membawa Anda kembali ke gram. Ambil 4.4 g propan. Pembagian dengan 44 g dan Anda memegang 0,1 mol. Persamaan memberikan empat mol air untuk setiap mole propan. Jadi Anda memegang 0,4 mol air. Perkalian dengan 18 dan jawabannya adalah 7,2 g. Mengganda 4,4 g akan salah, karena rasio partikel gram. Tulis tiga langkah sebelum Anda menggantikan satu unit. Kemudian tetaplah membagi rasio. Jika Anda tidak perlu jujur, Anda masih tidak pernah memegang rasio."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "chemistry.equation",
      "body": "C adalah karbon, H adalah hidrogen, dan O adalah oksigen, semuanya tanpa satuan. Persamaan menunjukkan CH₄ + 2O₂ → CO₂ + 2H₂O: satu atom karbon, empat atom hidrogen, dan empat atom oksigen ada di kedua sisi.",
      "notation": "CH₄ + 2O₂ → CO₂ + 2H₂O",
      "caption": "Metana terbakar sempurna menjadi karbon dioksida dan air. Jumlah setiap jenis atom sama di kiri dan di kanan, jadi persamaannya sudah seimbang.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "2 H₂",
              "units": 2
            },
            {
              "label": "1 O₂",
              "units": 1
            }
          ],
          "totalLabel": "2 : 1"
        },
        "caption": "Dalam persamaan 2H₂ + O₂ → 2H₂O, perbandingan mol H₂ dan O₂ adalah 2 : 1."
      }
    },
    {
      "id": "r2",
      "kind": "chemistry.equation",
      "body": "C adalah karbon, H adalah hidrogen, dan O adalah oksigen, semuanya tanpa satuan. Persamaan menunjukkan C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, dengan 3 karbon, 8 hidrogen, dan 10 oksigen di kedua sisi.",
      "notation": "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      "caption": "Setarakan karbon lebih dulu dengan 3 CO₂, lalu hidrogen dengan 4 H₂O. Oksigen di kanan berjumlah 10 atom, sehingga dibutuhkan 5 molekul O₂."
    },
    {
      "id": "r3",
      "kind": "chemistry.particle-model",
      "body": "C adalah karbon, H adalah hidrogen, dan O adalah oksigen, semuanya tanpa satuan. Model partikel menunjukkan 1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O, dengan atom yang sama ditata ulang.",
      "notation": "1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (particle counts)",
      "caption": "Gambar partikel menunjukkan satu molekul metana dan dua molekul oksigen di kiri. Di kanan ada satu molekul karbon dioksida dan dua molekul air; semua atom hanya berpindah susunan."
    },
    {
      "id": "r4",
      "kind": "chemistry.calculation",
      "body": "Mᵣ adalah massa rumus relatif, tanpa satuan; m adalah massa dalam gram; n adalah jumlah zat dalam mol. Urutan perhitungan menunjukkan n = m ÷ Mᵣ untuk mencari mol, lalu rasio persamaan yang setara, lalu m = n × Mᵣ untuk mencari massa zat lain.",
      "notation": "n = m / Mᵣ → rasio dari persamaan setara → m = n × Mᵣ",
      "caption": "Bagi massa zat pertama dengan Mᵣ untuk mendapat n. Gunakan perbandingan mol dari persamaan, lalu kalikan dengan Mᵣ zat kedua untuk mendapat massa dalam gram."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Persamaan untuk pembakaran propan: C₃H₈ + O₂ → CO₂ + H₂O.",
      "steps": [
        {
          "move": "Persimbangan karbon pertama. Tiga karbon di kiri membutuhkan tiga CO₂ di kanan.",
          "why": "Karena karbon hanya muncul dalam satu produk, maka koefisiennya dapat ditetapkan sekaligus. Memulai dengan elemen di beberapa tempat membuat setiap langkah selanjutnya bersifat sementara."
        },
        {
          "move": "8 hidrogen di kiri membutuhkan 4 H₂O.",
          "why": "Setiap molekul air memiliki dua atom hidrogen, empat molekul air memiliki delapan, hidrogen juga muncul dalam satu produk, jadi koefisien ini juga tetap."
        },
        {
          "move": "Berhitung oksigen terakhir. Tiga CO₂ berisi enam atom. Empat H₂O berisi empat lagi. Sepuluh dibutuhkan, jadi lima O₂.",
          "why": "Oksigen muncul di kedua produk. jadi bisa dihitung hanya setelah yang lain diatur. lima O₂ menyediakan sepuluh atom. yang cocok dengan sisi kanan."
        }
      ],
      "answer": "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O"
    },
    {
      "id": "w2",
      "prompt": "Seberapa banyak air yang dihasilkan ketika 4,4 g propan terbakar sepenuhnya?",
      "steps": [
        {
          "move": "Mengubah massa propane menjadi mol. 4.4 dibagi 44 adalah 0,1 mol.",
          "why": "Rasio adalah rasio jumlah, bukan gram. Jadi tugas pertama selalu mencapai mol. Pembagian dengan rumus massa relatif adalah satu-satunya rute dari gram."
        },
        {
          "move": "Gunakan rasio. Satu mol propan menghasilkan empat mol air. Jadi 0,1 mol menghasilkan 0,4 mol.",
          "why": "Koefisien air adalah empat. Propane adalah satu. Jadi setiap mol propane menghasilkan empat mol air. Rasio tidak tergantung pada jumlah awal Anda."
        },
        {
          "move": "Kembali ke massa. 0.4 mol dikalikan 18 adalah 7.2 g.",
          "why": "Mol dikalikan massa rumus relatif memberikan gram. Mengulangi 4,4 g dengan empat akan salah. Empat adalah rasio jumlah. Molekul air lebih ringan daripada molekul propana."
        }
      ],
      "answer": "7.2 g air"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Anda menyeimbangkan persamaan dengan mengubah bilangan kecil dalam rumus.",
      "whyItFails": "Subskrip adalah bagian dari identitas zat. H₂O berubah menjadi H₂O₂ menyeimbangkan hidrogen. Ia juga berhenti menggambarkan air. Hidrogen peroksida adalah senyawa yang berbeda dengan sifat yang berbeda. Persamaan akan seimbang dan salah.",
      "correction": "keseimbangan dengan koefisien di depan rumus keseluruhan zat memperbaiki rumus Anda hanya memilih berapa banyak dari itu Anda memiliki",
      "contrast": {
        "wrong": "CH₄ + O₂ → CO₂ + H₂O₂ (diimbangi dengan mengedit subskrip)",
        "right": "CH₄ + 2O₂ → CO₂ + 2H₂O (diimbangi dengan koefisien)"
      }
    },
    {
      "id": "m2",
      "belief": "Persamaan seimbang jika kedua sisi memiliki jumlah molekul yang sama.",
      "whyItFails": "Menghitung molekul tidak menghitung atom. Satu molekul propan dan lima molekul oksigen membuat delapan molekul produk. Penghitungan atom masih seimbang. Kesalahan terbalik sama mudah. Penghitungan molekul yang sama dapat menyembunyikan jumlah atom yang tidak sama. Molekul berbeda dalam ukuran.",
      "correction": "Hitung setiap elemen secara terpisah di kedua sisi.",
      "contrast": {
        "wrong": "satu molekul di setiap sisi, sehingga itu menyeimbangkan",
        "right": "satu karbon, empat hidrogen dan empat oksigen di setiap sisi, sehingga itu menyeimbangkan"
      }
    },
    {
      "id": "m3",
      "belief": "Koefisien adalah massa, jadi 4,4 g propan menghasilkan empat kali lebih banyak air.",
      "whyItFails": "Koefisien menghitung partikel. partikel yang berbeda memiliki massa yang berbeda. Empat mol air berat 72 gram. Satu mol propan berat 44 gram. Jadi rasio massa tidak empat ke satu. Mengobati rasio mol sebagai rasio massa memberikan ukuran dan satuan yang salah.",
      "correction": "Pergantian ke mol pertama. Gunakan rasio. Kemudian ganti kembali ke massa. Tiga langkah tidak opsional. Setiap satu mengubah mata uang yang Anda pegang.",
      "contrast": {
        "wrong": "4.4 g × 4 = 17.6 g air",
        "right": "4.4 g → 0.1 mol → 0.4 mol → 7.2 g air"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Saldo: H₂ + O₂ → H₂O",
      "hint": "Hitung atom oksigen di kiri dulu: ada dua dalam satu molekul O₂, jadi sisi kanan perlu memasok dua juga.",
      "answer": "2H₂ + O₂ → 2H₂O",
      "feedback": {
        "correct": "Dua molekul air merupakan atom oksigen, dan empat atom hidrogen di kanan dilampirkan oleh dua H₂ di kiri.",
        "incorrect": "Jika Anda menulis H₂ + O₂ → H₂O, jumlah oksigen adalah dua di kiri dan satu di kanan. Hanya koefisien yang dapat berubah."
      }
    },
    {
      "id": "p2",
      "prompt": "Berapa banyak mol air yang dihasilkan ketika 4 mol hidrogen terbakar dalam kelebihan oksigen?",
      "hint": "Gunakan persamaan seimbang 2H₂ + O₂ → 2H₂O dan bandingkan koefisien hidrogen dan air.",
      "answer": "4 mol air",
      "feedback": {
        "correct": "Koefisien hidrogen dan air adalah dua, jadi rasio adalah satu ke satu dan empat mol memberi empat mol.",
        "incorrect": "Jika Anda menjawab delapan, Anda menggandakan dengan koefisien alih-alih menggunakan rasio. Koefisien memberi tahu Anda proporsi, bukan perkalian untuk diterapkan dua kali."
      }
    },
    {
      "id": "p3",
      "prompt": "Seberapa banyak karbon dioksida yang dihasilkan ketika 12 g karbon terbakar sepenuhnya?",
      "hint": "Karbon adalah 12 g per mol. Carilah mol karbon, lalu gunakan C + O₂ → CO₂ untuk rasio.",
      "answer": "44 g karbon dioksida",
      "feedback": {
        "correct": "Dua belas gram karbon adalah satu mol, rasio adalah satu ke satu, dan satu mol karbon dioksida memiliki massa empat puluh empat gram.",
        "incorrect": "Periksa apakah Anda menambahkan massa oksigen ke massa karbon secara tidak sengaja dan kemudian juga dikalikan. Rute adalah gram ke mol, rasio, mol ke gram."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Seorang siswa menyeimbangkan pembakaran metana sebagai CH₄ + O₂ → CO₂ + H₂O₂.",
      "modelAnswer": "Perubahan subskrip mengubah air menjadi hidrogen peroksida. Itu adalah zat yang berbeda. Keseimbangan tidak boleh mengubah bahan kimia yang ada. Jadi rumus tetap H₂O. Koefisien di depannya naik menjadi dua. Persamaan yang diperbaiki adalah CH₄ + 2O₂ → CO₂ + 2H₂O.",
      "marking": [
        "menyatakan bahwa subskrip merupakan bagian dari identitas zat dan H₂O₂ merupakan senyawa yang berbeda.",
        "menyatakan bahwa hanya koefisien yang dapat diubah saat menyeimbangkan.",
        "Memberikan persamaan seimbang yang benar dengan koefisien dua di depan H₂O dan O₂."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "8,8 g propane terbakar sepenuhnya. massa karbon dioksida yang dihasilkan? massa formula relatif propane adalah 44.",
      "modelAnswer": "8,8 g propane adalah 0,2 mol. Persamaan C₃H₈ + 5O₂ → 3CO₂ + 4H₂O memberikan tiga mol karbon dioksida per mol propane, sehingga 0,6 mol karbon dioksida diproduksi. Pada 44 g per mol itu adalah 26,4 g.",
      "marking": [
        "Mengubah massa propane menjadi mol dengan membagi dengan 44.",
        "Menggunakan rasio koefisien tiga ke satu dari persamaan seimbang.",
        "Mengubah mol karbon dioksida kembali menjadi massa dan menyatakan unit."
      ],
      "check": {
        "accepted": [
          "26.4 g",
          "26.4g",
          "26.40 g",
          "26.40g",
          "8,8 g propane adalah 0,2 mol. Persamaan C₃H₈ + 5O₂ → 3CO₂ + 4H₂O memberikan tiga mol karbon dioksida per mol propane, sehingga 0,6 mol karbon dioksida diproduksi. Pada 44 g per mol itu adalah 26,4 g.",
          "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g."
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Jika 32 gram metana dibakar habis, berapa gram karbon dioksida yang dihasilkan? Massa rumus relatif metana 16, dan CO₂ 44.",
      "modelAnswer": "32 gram metana = 32 ÷ 16 = 2 mol. Persamaan setara CH₄ + 2O₂ → CO₂ + 2H₂O menunjukkan perbandingan 1 : 1 antara metana dan CO₂, jadi 2 mol CO₂ dihasilkan. Karena satu mol 44 gram, massanya 2 × 44 = 88 gram.",
      "marking": [
        "Membagi massa metana dengan 16 untuk mendapat 2 mol.",
        "Mengambil perbandingan 1 : 1 dari persamaan setara.",
        "Mengubah mol menjadi massa dan menulis 88 gram."
      ],
      "check": {
        "accepted": [
          "88 g",
          "88g",
          "88.0 g",
          "88.0g",
          "88",
          "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g."
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Di ruangan yang kurang berventilasi, pemanas membakar metana dengan pasokan udara yang terbatas, menghasilkan karbon monoksida dan air daripada karbon dioksida dan air. Tuliskan persamaan seimbang untuk pembakaran metana ke karbon monoksida. Jelaskan mengapa satu bahan bakar dapat menghasilkan dua produk.",
      "whyItTransfers": "Pelajar harus membangun persamaan untuk reaksi yang tidak ditunjukkan dalam pelajaran, dan menjelaskan perubahan produk dalam hal jumlah reaktan yang berubah. Ini adalah alasan konservasi yang sama yang diterapkan pada kasus yang tidak dikenal, yang persis apa yang dibutuhkan keselamatan pembakaran.",
      "answer": "2CH₄ + 3O₂ → 2CO + 4H₂O. Dengan oksigen yang kurang tersedia, setiap karbon hanya dapat mencapai karbon monoksida daripada karbon dioksida, sehingga produk berbeda sementara atom masih terpelihara.",
      "marking": [
        "Memberikan persamaan seimbang dengan jumlah yang sama dari setiap elemen di kedua sisi.",
        "menyatakan bahwa produk tergantung pada jumlah oksigen yang tersedia.",
        "Menjelaskan perbedaan dalam hal pasokan oksigen, bukan dalam hal perubahan bahan bakar."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Saldo: Fe + O₂ → Fe₂O₃.",
      "answer": "4Fe + 3O₂ → 2Fe₂O₃",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Jelaskan mengapa koefisien dalam persamaan seimbang tidak dapat digunakan sebagai rasio massa.",
      "answer": "Mereka menghitung partikel atau mol, dan partikel yang berbeda memiliki massa yang berbeda, jadi rasio massa berbeda dari rasio mol kecuali zat yang terjadi memiliki massa formula relatif yang sama.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "24 g magnesium terbakar dalam oksigen. massa magnesium oksida terbentuk berapa? magnesium adalah 24 dan magnesium oksida adalah 40.",
      "answer": "Satu mol magnesium menghasilkan satu mol magnesium oksida, jadi 40 g.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Persamaan menyeimbangkan atom, karena reaksi menghematnya.",
    "Koefisien mengubah jumlahnya. Subskrip mengubah zat.",
    "Persamaan seimbang adalah rasio mol, bukan rasio massa.",
    "Kerja kuantitatif memiliki tiga langkah: massa ke mol, rasio, mol ke massa."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Rumus diumumkan elemen demi elemen dengan subscript mereka dibaca sebagai kata C H empat dan koefisien diumumkan sebagai 'dua molekul dari'."
    },
    {
      "need": "low-vision",
      "alternative": "Persamaan menghasilkan ukuran besar dengan koefisien dan subscript yang dipisahkan secara visual, sehingga koefisien tidak pernah salah untuk subscript."
    },
    {
      "need": "dyslexia",
      "alternative": "Metode keseimbangan diberikan sebagai urutan tetap karbon, kemudian hidrogen, kemudian oksigen diulang dalam setiap contoh yang bekerja."
    },
    {
      "need": "colour-vision",
      "alternative": "Model partikel menandai setiap atom dengan simbolnya daripada mengandalkan kode warna."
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
      "sourceId": "gcse-chemistry-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE chemistry subject content for quantitative chemistry.",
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
