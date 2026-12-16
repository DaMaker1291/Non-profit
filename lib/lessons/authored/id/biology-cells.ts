import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Sel
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "cells",
  "version": "1.0.0",
  "subject": "biology",
  "curriculum": {
    "reference": "GCSE Biology, cell biology: cell structure, specialised cells and surface area",
    "level": "Key Stage 3 to GCSE",
    "note": "Scope cited against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Sebutkan struktur yang dimiliki sel-sel hewan, katakan apa yang dilakukan masing-masing untuk sel, dan jangan hanya menandai sel itu.",
      "evidence": "Siswa menggambarkan membran sebagai batas yang mengontrol apa yang masuk dan keluar, sitoplasma sebagai tempat reaksi terjadi, inti sebagai penyimpanan materi genetik, dan mitokondria sebagai tempat energi dilepaskan dari glukosa."
    },
    {
      "statement": "Jelaskan bagaimana bentuk sel khusus membantu ia melakukan satu pekerjaan.",
      "evidence": "Untuk sel rambut akar, siswa menghubungkan ekstensi panjang ke area permukaan yang lebih besar, dan oleh karena itu tingkat penyerapan air dan ion mineral yang lebih cepat."
    },
    {
      "statement": "Jelaskan mengapa sebagian besar sel kecil. Gunakan hubungan antara luas permukaan dan volume.",
      "evidence": "Siswa menyatakan bahwa seiring sel tumbuh, volume selnya meningkat lebih cepat daripada luas permukaan, sehingga membran tidak dapat lagi menyediakan oksigen yang cukup dan menghilangkan limbah yang cukup untuk seluruh sel."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [],
    "check": [
      {
        "id": "d1",
        "question": "Apa satuan terkecil yang terbuat dari makhluk hidup?",
        "answer": "Sel. Beberapa makhluk hidup adalah sel tunggal. Setiap makhluk hidup yang lebih besar dibangun dari banyak sel yang bekerja bersama.",
        "targets": [
          "cells"
        ]
      },
      {
        "id": "d2",
        "question": "Rumah memiliki dinding, kamar dan sistem pemanasan. Bagian mana dari sel yang mirip dengan dinding? Bagian mana yang mirip dengan sistem pemanasan?",
        "answer": "Membran sel seperti dinding, memisahkan bagian dalam dari luar, mitokondria seperti sistem pemanasan, mereka melepaskan energi.",
        "targets": [
          "cells"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Putuskan permukaan kulit Anda. Celah tersebut ditutup dalam beberapa hari. Tidak ada yang ditambahkan dari luar. Sel-sel di tepi potongan dibagi dan mengisi ruang. Sel dapat melakukan ini karena itu adalah bengkel yang dapat menyalin dirinya sendiri. Putus pada batang tanaman sembuh dengan cara yang sama. Begitu juga dengan goresan pada skala ikan, dan luka di daun.",
    "why": "Sel adalah unit terkecil yang dapat melakukan semua proses kehidupan. Ia mengambil materi. Ia melepaskan energi. Ia membangun molekul. Ia menyalin instruksi sendiri. Hampir setiap pertanyaan dalam biologi bertanya apa yang dilakukan sel. Itulah sebabnya bagian-bagian di dalamnya penting. Daftar nama bukanlah penjelasan. Setiap bagian ada karena pekerjaan. Bentuk sel adalah bukti pekerjaan yang ia lakukan."
  },
  "explanation": [
    {
      "heading": "Sel A adalah batas di sekitar bengkel kimia",
      "paragraphs": [
        "Setiap sel terbungkus dalam membran. Membran adalah lapisan tipis. Membran memisahkan bagian dalam dari luar. Hal ini juga mengontrol apa yang lewat. Kontrol itu adalah bagian penting. Sebuah dinding biasa tidak akan membiarkan apa pun masuk dan apa pun keluar. Sel tidak dapat mengambil glukosa atau oksigen. Tidak dapat menghilangkan limbah yang dihasilkannya. Di dalam membran adalah sitoplasma. Itu adalah larutan air. Sebagian besar reaksi sel terjadi di sana. Sitoplasma juga memegang materi genetik. Bahan itu membawa instruksi untuk membangun dan menjalankan sel. Setiap bagian di dalam sel dengan pekerjaan sendiri disebut organel.",
        "Sel-sel hewan menyimpan materi genetik mereka di dalam inti. Mereka juga mengandung mitokondria. Ini adalah tempat di mana energi dilepaskan dari glukosa. Pelepasan itu terjadi selama pernapasan. Sel-sel tumbuhan memiliki bagian dasar yang sama. Mereka menambahkan tiga lagi. Setiap penambahan menjawab masalah yang dimiliki tumbuhan. Hewan tidak memiliki masalah itu. Tumbuhan tidak dapat bergerak untuk menemukan cahaya atau air."
      ]
    },
    {
      "heading": "Sel tumbuhan menambahkan tiga struktur, masing-masing dengan alasan",
      "paragraphs": [
        "Sel tumbuhan memiliki dinding sel di luar membrannya. dindingnya terbuat dari selulosa. Selulosa adalah bahan yang kuat. Kekuatan itu memungkinkan tumbuhan berdiri tanpa tulang. Membran masih ada di sana, di dalam dinding. Hal ini masih mengendalikan apa yang masuk. Jadi sel tumbuhan tidak hanya kotak. Ketika sel tumbuhan mengambil air, vakum membengkak.",
        "Kloroplast mengandung klorofil. Klorophil adalah pigmen hijau. Hal ini mengambil cahaya. Tanaman kemudian membuat glukosa dari karbon dioksida dan air. Sel akar tidak memiliki kloroplas. Tidak ada cahaya yang mencapai di bawah tanah. Itulah sebabnya tanaman bergantung pada daunnya untuk gula. Vakuol permanen menyimpan air dan zat larut."
      ]
    },
    {
      "heading": "Spesialisasi adalah bentuk yang melakukan pekerjaan",
      "paragraphs": [
        "Sel-sel besar memiliki bentuk yang khusus. Hal ini berarti bentuknya dan bagian-bagiannya sesuai dengan satu tugas. Sel darah merah memiliki sel-sel yang berwarna kuning di setiap sisi. Bentuk itu disebut biconcave. Hal ini memberi sel-sel permukaan yang besar untuk volume. Jadi sel dapat menyerap dan melepaskan oksigen dengan cepat. Sel juga kehilangan inti saat matang. Hal ini meninggalkan lebih banyak ruang untuk hemoglobin.",
        "Sel rambut akar memiliki ekstensi panjang dan tipis ke dalam tanah. Ekstensi meningkatkan luas permukaan sel. Air dan ion mineral kemudian dapat melintasi membran lebih cepat. Sel sperma memiliki ekor untuk bergerak. Ia juga memiliki banyak mitokondria. Mitokondria tersebut melepaskan energi yang dibutuhkan gerakan. Sel saraf panjang. Satu sel dapat membawa sinyal jauh. Dalam setiap kasus bentuknya bukan dekorasi. Ini adalah bentuk fisik pekerjaan. Ion mineral juga dapat diambil oleh transportasi. Transportasi aktif adalah gerakan yang menggunakan energi, bukan difusi."
      ]
    },
    {
      "heading": "Mengapa sel tetap kecil",
      "paragraphs": [
        "Sel tumbuh lebih cepat dari luas permukaan. Volume tumbuh dengan kubus panjang. luas tumbuh dengan kuadrat panjang. Sel yang berlipat ganda lebar memiliki volume delapan kali lipat. Hanya memiliki empat kali membran. Oksigen dan glukosa masuk melalui membran. Limbah meninggalkan cara yang sama. Sel besar tidak dapat memasok interiornya cukup cepat. Membran yang lebih baik tidak akan memperbaiki itu.",
        "Sel-sel yang membutuhkan pertukaran cepat dibentuk untuk menambahkan permukaan. Mereka rata, memanjang atau dilipat. Sel rambut akar kecil, tetapi memiliki ekstensi yang panjang. Ia mendapatkan permukaan tanpa mendapatkan volume yang banyak. Lapisan usus kecil bekerja dengan cara yang sama. Ia memiliki proyeksi seperti jari bukan tabung halus."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "biology.structure-function",
      "body": "Sel hewan memiliki membran yang mengontrol apa yang masuk dan keluar. Sitoplasma adalah tempat reaksi terjadi. Inti memegang instruksi genetik. Mitokondria melepaskan energi dari glukosa. Ribosom mengumpulkan protein. Setiap bagian memiliki pekerjaan bukan nama, sehingga daftar berarti sesuatu.",
      "notation": "membrane · cytoplasm · nucleus · mitochondria · ribosomes",
      "caption": "Membran adalah batas. Ini bukan dinding ruangan, karena itu memilih apa yang melintasi. Sel yang kehilangan kontrol itu akan mengisi dengan apa pun di sekitarnya.",
      "figure": {
        "spec": {
          "kind": "venn",
          "labelA": "Sel hewan",
          "labelB": "Sel tumbuhan",
          "onlyA": 0,
          "onlyB": 3,
          "both": 4,
          "neither": 0
        },
        "caption": "Diagram Venn sel hewan dan sel tumbuhan: 4 bagian dipakai bersama; sel tumbuhan punya 3 bagian tambahan (dinding selulosa, kloroplas, vakuola besar)."
      }
    },
    {
      "id": "r2",
      "kind": "biology.process",
      "body": "Oksigen bergerak ke dalam sel karena konsentrasi di luar lebih tinggi daripada di dalam. Jadi menyebar ke bawah gradien itu. Karbon dioksida bergerak keluar untuk alasan yang sama kebalik. Pernafasan membuatnya lebih cepat daripada yang digunakan.",
      "notation": "oxygen: high outside → low inside · carbon dioxide: high inside → low outside",
      "caption": "Diffusi membutuhkan perbedaan konsentrasi. Ia juga membutuhkan jalur pendek. Sel datar mempertahankan keduanya. Itulah sebabnya bentuk sel darah merah adalah bagian dari fungsinya. Ini bukan kebetulan gambar."
    },
    {
      "id": "r3",
      "kind": "biology.structure-function",
      "body": "Sel rambut akar panjang dan tipis. Bentuk ini memberikan permukaan yang luas yang berhubungan dengan tanah. luas yang besar memungkinkan air dan ion mineral untuk menyeberangi lebih cepat. Sel pendek, bulat dengan volume yang sama tidak dapat menangani ini.",
      "notation": "long extension → large surface area → faster absorption",
      "caption": "Perpanjangan sedikit menambah volume sel. Jadi hampir semua keuntungan adalah di permukaan. Radiator melakukan perdagangan yang sama."
    },
    {
      "id": "r4",
      "kind": "biology.structure-function",
      "body": "Sel tumbuhan memiliki dinding selulosa di luar membrannya. dindingnya kuat dalam ketegangan. Kekuatan itu memungkinkan sel untuk mempertahankan bentuknya. Hal ini juga memungkinkan tumbuhan berdiri tegak tanpa kerangka. Vakuol menekan membran ke dinding, sehingga jaringan tetap kuat.",
      "notation": "cell wall: cellulose · vacuole: water storage and turgor",
      "caption": "Tanaman yang kehilangan air berkurang, vakumnya berkurang, membrannya tidak lagi ditekan ke dinding, dindingnya masih ada, itulah sebabnya tanaman tidak runtuh sepenuhnya."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Jelaskan bagaimana bentuk rambut akar memiliki ekstensi yang panjang dan tipis ke dalam tanah.",
      "steps": [
        {
          "move": "Sebutkan pekerjaan sel pertama. Ia menyerap air dan ion mineral dari tanah.",
          "why": "Bentuk tidak berarti apa-apa tanpa pekerjaan. Tanpa pekerjaan, ekstensi hanya fitur untuk diingat."
        },
        {
          "move": "Sambungkan ekstensi ke permukaan. Bentuk panjang dan tipis memberikan permukaan membran besar yang bersentuhan dengan tanah.",
          "why": "Absorpsi terjadi di seluruh membran. Jadi laju tergantung pada berapa banyak membran yang terpapar. Perpanjangan yang lebih panjang mengekspos lebih banyak membran untuk volume hampir sama."
        },
        {
          "move": "Hubungkan luas permukaan dengan kecepatan. Lebih permukaan berarti lebih banyak air dan ion melintasi setiap detik.",
          "why": "Diffusi dan transportasi aktif tergantung pada luas yang tersedia. Bentuknya tidak mengubah tanah atau kebutuhan tanaman."
        }
      ],
      "answer": "Perpanjangan panjang memberikan sel area permukaan yang besar dalam kontak dengan tanah. Jadi air dan ion mineral dapat melintasi membran lebih cepat. Sel pendek, bulat tidak bisa melakukan ini."
    },
    {
      "id": "w2",
      "prompt": "Sel darah merah tidak memiliki inti. Seorang siswa mengatakan ini berarti itu tidak bisa menjadi sel hidup.",
      "steps": [
        {
          "move": "Katakan apa yang biasanya dilakukan inti. Ini memegang instruksi genetik dan mengendalikan sel.",
          "why": "Klaim tergantung pada apa inti adalah untuk sel tanpa satu telah kehilangan sesuatu yang penting."
        },
        {
          "move": "Jelaskan apa yang diperoleh sel. Sel ini memiliki lebih banyak ruang untuk hemoglobin, sehingga setiap sel membawa lebih banyak oksigen.",
          "why": "Kekalahan adalah perdagangan, bukan kegagalan. Sel yang dikemas dengan hemoglobin membawa lebih banyak oksigen per sel. Itulah pekerjaan sel itu ada."
        },
        {
          "move": "Kesimpulan bahwa itu masih sel hidup, tetapi sel khusus yang tidak dapat dibagi.",
          "why": "Pada saat ini, sel induk masih melakukan pernapasan dan reaksi lainnya. Jadi, ia hidup dengan tes yang sama seperti sel lain. Ia tidak dapat memperbaiki diri atau membagi. Itulah sebabnya tubuh terus membuat sel induk baru. Sel induk tidak berspesialisasi. Ia dapat membagi dan menjadi jenis sel lain."
        }
      ],
      "answer": "Sel itu masih hidup, karena ia masih melakukan reaksi seperti pernapasan. Tapi ia kehilangan intinya sebagai imbalan lebih banyak hemoglobin. Jadi ia tidak dapat dibagi, dan ia hanya bertahan sekitar empat bulan."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Sel tanaman A memiliki dinding sel bukan membran.",
      "whyItFails": "dinding berada di luar membran. itu tidak menggantikannya. membran masih ada, dan masih mengendalikan apa yang masuk dan keluar. sel dengan hanya dinding akan menjadi kotak terbuka. dinding memberikan kekuatan. membran memberikan kontrol.",
      "correction": "Gambar dinding sebagai lapisan luar. Gambar membran sebagai lapisan dalam yang terpisah. Kemudian tanyakan apa yang dilakukan masing-masing. Kekuatan dan seleksi adalah pekerjaan yang berbeda, jadi sel tumbuhan membutuhkan keduanya.",
      "contrast": {
        "wrong": "dinding adalah lapisan luar, jadi membran tidak diperlukan",
        "right": "dinding berada di luar membran; membran masih mengendalikan apa yang melintasi"
      }
    },
    {
      "id": "m2",
      "belief": "Sel darah merah tidak memiliki inti karena mereka adalah sel sederhana.",
      "whyItFails": "Mereka mulai dengan inti dan kehilangannya saat mereka matang. Kehilangan adalah spesialisasi, karena itu membuat ruang untuk hemoglobin. Ini bukan tanda bahwa sel itu primitif. Sel yang tidak pernah memiliki inti tidak bisa memegang instruksi untuk membuat hemoglobin.",
      "correction": "Jelaskan bagaimana sel berkembang. Sel induk membagi dan mengisi dengan hemoglobin. Kemudian ia kehilangan inti. Sel matang adalah khusus, bukan sederhana.",
      "contrast": {
        "wrong": "Tidak ada inti berarti sel sederhana, awal",
        "right": "inti hilang selama kematangan sehingga sel dapat membawa lebih banyak oksigen"
      }
    },
    {
      "id": "m3",
      "belief": "Sel yang lebih besar lebih baik karena memiliki ruang lebih banyak untuk reaksi sel.",
      "whyItFails": "Sel yang lebih besar memiliki volume yang lebih besar. Tapi luas permukaan tumbuh lebih lambat daripada volume. Oksigen dan limbah melintasi membran. Jadi bagian dalam sel besar disuplai lebih lambat, bukan lebih cepat. Ukuran adalah perdagangan antara ruang dan pertukaran.",
      "correction": "Perbandingan luas permukaan dengan volume sel semakin besar. Jika pertukaran adalah batas, sel harus tetap kecil. Atau bentuknya harus berubah untuk menambah permukaan, bukan volume.",
      "contrast": {
        "wrong": "sel yang lebih besar, lebih banyak ruang, jadi bekerja lebih baik",
        "right": "sel yang lebih besar, lebih sedikit permukaan per satuan volume, jadi pertukaran menjadi membatasi"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sel sperma memiliki banyak mitokondria di bagian sel di belakang kepala.",
      "hint": "Apa yang dilepaskan mitokondrion, dan apa yang dibutuhkan ekor sel sperma untuk bergerak?",
      "answer": "Mitochondria melepaskan energi dari glukosa selama pernapasan, dan ekor membutuhkan energi untuk memindahkan sel sperma ke arah telur, jadi banyak mitochondria memasok energi itu dekat dengan tempatnya digunakan.",
      "feedback": {
        "correct": "Anda menghubungkan struktur dengan permintaan energi gerakan, yang alasan pertanyaan ini menguji.",
        "incorrect": "Mitokondria tidak menyimpan materi genetik sperma. Sebutkan proses yang melepaskan energi dan bagian sel yang menggunakannya."
      }
    },
    {
      "id": "p2",
      "prompt": "Sel dalam kolam memiliki diameter 1 mm, jauh lebih besar dari sel biasa.",
      "hint": "Bandingkan luas permukaan sel dengan volume, dan pikirkan bagaimana oksigen mencapai bagian dalam.",
      "answer": "Volumenya besar dibandingkan dengan luas permukaan, sehingga oksigen yang menyebar melalui membran tidak dapat mencapai bagian dalam dengan cukup cepat untuk memasok seluruh sel, dan limbah tidak dapat menyebar dengan cukup cepat.",
      "feedback": {
        "correct": "Anda menggunakan hubungan permukaan-area-to-volume daripada hanya mengatakan sel terlalu besar.",
        "incorrect": "Menjadi besar bukanlah masalah sendiri. Masalahnya adalah rasio permukaan ke volume dan apa yang terjadi pada difusi."
      }
    },
    {
      "id": "p3",
      "prompt": "Jelaskan apa yang terjadi di dalam sel-sel batang.",
      "hint": "Apa yang biasanya menekan membran ke dinding sel?",
      "answer": "Vakuol kehilangan air dan menyusut, sehingga mereka tidak lagi menekan membran terhadap dinding sel. Tanpa tekanan itu sel-sel kehilangan ketegasan dan batang jatuh.",
      "feedback": {
        "correct": "Anda menghubungkan kehilangan air ke vacuole, tekanan pada dinding, dan bentuk tanaman.",
        "incorrect": "Pikirkan apa yang mengisi vakum dan apa yang terjadi pada tekanan dalam sel."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Jelaskan mengapa sel sperma membutuhkan banyak mitokondria dan ekor.",
      "modelAnswer": "Kedua sel khusus untuk pekerjaan tertentu, sehingga struktur mereka berbeda. Sel sperma harus bepergian ke telur. Ia memiliki ekor untuk bergerak. Ia juga memiliki banyak mitokondria, untuk melepaskan energi yang dibutuhkan gerakan. Sel darah merah harus membawa oksigen. Ia memiliki bentuk bikonkav untuk area permukaan yang besar. Ia kehilangan inti untuk membuat ruang untuk hemoglobin. Ia tidak perlu bergerak sendiri atau membagi. Jadi ekor dan banyak mitokondrium akan mengambil ruang yang lebih baik digunakan untuk hemoglobin.",
      "marking": [
        "menyatakan bahwa kedua sel tersebut khusus untuk fungsi yang berbeda.",
        "Menghubungkan ekor sel sperma dengan gerakan dan mitokondria dengan pelepasan energi.",
        "Menghubungkan bentuk sel darah merah ke permukaan dan nukleusnya yang hilang ke kapasitas hemoglobin.",
        "Menjelaskan perbedaan sebagai perdagangan antara dua pekerjaan daripada sebagai satu sel yang lebih baik."
      ]
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Jelaskan satu perbedaan antara sel daun dan sel akar yang berasal dari tanaman yang sama, dan jelaskan mengapa ada.",
      "modelAnswer": "Sel daun mengandung kloroplas. Sel akar tidak. Cahaya mencapai daun tetapi tidak tanah. Jadi hanya daun yang dapat fotosintesis.",
      "marking": [
        "Nama perbedaan nyata, seperti kloroplas atau tidak adanya cahaya di bawah tanah.",
        "Menjelaskan perbedaan dalam hal fungsi sel dan lingkungan."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Organel mana yang melepaskan energi dari glukosa dalam sel hewan?",
      "modelAnswer": "Mitokondrion.",
      "marking": [
        "Nama mitokondrion.",
        "Membedakan dari inti, yang menyimpan instruksi daripada melepaskan energi."
      ],
      "check": {
        "accepted": [
          "mitochondrion",
          "mitochondria",
          "the mitochondrion",
          "the mitochondria"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Sel bola berukuran dua kali lipat, luas permukaannya empat kali lebih besar, tetapi volumenya delapan kali lebih besar.",
      "modelAnswer": "Difusi membawa oksigen masuk dan membawa limbah keluar di seluruh membran. Jadi tingkatnya tergantung pada luas permukaan yang tersedia. kebutuhan sel oksigen tergantung pada volume. Setiap bagian sitoplasma bernafas. Ketika diameter berlipat ganda, luas permukaan meningkat empat kali lipat. Volume meningkat delapan kali lipat. Jadi hanya ada setengah lebih luas membran untuk setiap unit volume. Membran tidak dapat lagi memasok oksigen yang cukup. Tidak dapat menghilangkan limbah cukup cepat juga. Jadi difusi saja tidak cukup. Sel harus tetap kecil, atau menjadi datar atau lipat.",
      "marking": [
        "menyatakan bahwa luas permukaan menjadi empat kali lebih besar sementara volume menjadi delapan kali lebih besar.",
        "Menghubungkan luas permukaan dengan tingkat pertukaran dan volume ke kebutuhan oksigen sel dan produksi limbah.",
        "Kesimpulan bahwa rasio permukaan-area-to-volume menjadi setengah, sehingga difusi saja tidak dapat melayani seluruh sel.",
        "Menggunakan gagasan untuk menjelaskan mengapa sebagian besar sel tetap kecil atau memiliki bentuk datar atau lipat."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Organisme sel tunggal hidup di kolam dan jauh lebih besar dari sel biasa. Ia memiliki bentuk datar, seperti piring dan banyak vacuoles kontraksi kecil yang memompa air keluar. Jelaskan bagaimana bentuk dan vacuoles membantu ia bertahan hidup. Gunakan luas permukaan dan volume dalam jawaban Anda.",
      "whyItTransfers": "Organisme ini bukan sel dari diagram buku teks, dan tidak ada struktur yang diberi label untuk siswa.",
      "answer": "Bentuk datar memberikan area permukaan yang lebih besar untuk volume, sehingga oksigen dapat menyebar dan limbah dapat menyebar cukup cepat untuk sel besar. Vakuol kontraksi memompa keluar air berlebihan yang masuk melalui osmosis, karena organisme air tawar menyerap air secara terus menerus dan sebaliknya akan bengkak dan meledak.",
      "marking": [
        "Menghubungkan bentuk yang rata dengan rasio permukaan-ke-volume yang lebih besar dan pertukaran yang lebih cepat.",
        "Menjelaskan bahwa air masuk melalui osmosis dari kolam.",
        "Menjelaskan bahwa vacuoles menghilangkan air yang berlebihan dan mencegah sel meledak."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Sebutkan tiga struktur yang ditemukan di sel tumbuhan tetapi tidak di sel hewan.",
      "answer": "dinding sel, kloroplas dan vakum permanen.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Mengapa sel rambut akar tidak memiliki kloroplas?",
      "answer": "Kloroplas menyerap cahaya untuk fotosintesis, dan tidak ada cahaya yang mencapai akar di bawah tanah, jadi sel tidak membutuhkannya.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Jelaskan mengapa sel yang tumbuh terlalu besar tidak dapat bergantung pada difusi saja.",
      "answer": "Volumenya meningkat lebih cepat dari luas permukaan, sehingga membran tidak dapat menyediakan oksigen yang cukup atau menghilangkan limbah dengan cukup cepat untuk seluruh sel.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Sel adalah unit yang terbungkus dalam membran. Reaksi kehidupan terjadi di dalamnya. Setiap struktur ada karena pekerjaan.",
    "Sel tumbuhan menambahkan dinding selulosa, kloroplas dan vakum permanen.",
    "Sel khusus dibentuk untuk satu pekerjaan.",
    "Sel tetap kecil, luas permukaan tumbuh lebih lambat daripada volume, dan itu membatasi pertukaran."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Setiap diagram sel digambarkan sebagai daftar struktur dengan fungsi dan posisi mereka, sehingga deskripsi membawa pengajaran bukan hanya label."
    },
    {
      "need": "colour-vision",
      "alternative": "Struktur dalam setiap diagram diberi label dengan nama mereka serta berbayar, jadi tidak ada bagian yang tergantung pada warna saja."
    },
    {
      "need": "dyslexia",
      "alternative": "Setiap struktur diperkenalkan dalam pola tiga bagian yang sama nama, pekerjaan, mengapa pekerjaan itu penting sehingga beban membaca dapat diprediksi."
    },
    {
      "need": "motor",
      "alternative": "Pelajaran membutuhkan ketik atau memilih, bukan menyeret; diagram dapat dibaca tanpa interaksi."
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
      "sourceId": "gcse-biology-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE biology subject content for cell biology.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-07",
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
