import type { AuthoredLesson } from "../../../lesson-contract";

// Indonesian draft lesson: Nilai tempat
// Machine draft awaiting a native Indonesian-speaking teacher check. No reviewer yet.
export const INDONESIAN_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "place-value",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Matematika GCSE, bilangan: nilai tempat dan sistem bilangan",
    "level": "Tahap Kunci 2 hingga Tahap Kunci 3",
    "note": "Ungkapan obyektif terhadap konten subjek yang diterbitkan; tidak ada teks spesifikasi yang direproduksi."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Baca nilai digit dari kolomnya. Bandingkan dua angka dengan kolom tertinggi yang berbeda, bukan dengan panjangnya.",
      "evidence": "Diberi 3,040 dan 3,400, siswa mengatakan 3,400 lebih besar karena angka ratusan adalah 4 daripada 0, dan tidak membandingkan 3040 dengan 3400 digit digit dari kiri seolah-olah digit itu independen."
    },
    {
      "statement": "Tuliskan angka dalam bentuk diperluas.",
      "evidence": "Pelajar menulis 3.040 sebagai 3.000 + 40 dan menjelaskan bahwa nol dalam kolom ratusan membuat kolom itu kosong daripada tidak menambahkan apa-apa."
    },
    {
      "statement": "Jelaskan mengapa menggeser angka satu ke kiri mengalikan nilainya dengan sepuluh.",
      "evidence": "Pelajar mengatakan setiap kolom adalah sepuluh kali kolom di sebelah kanannya, jadi digit yang sama di kolom berikutnya sepanjang bernilai sepuluh dari apa yang itu."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [],
    "check": [
      {
        "id": "d1",
        "question": "Berhitung dari 8 dengan satu. Apa yang datang setelah 9?",
        "answer": "Sepuluh: hitungan sepuluh ditulis sebagai 1 di kolom berikutnya. Jika menghitung sampai sepuluh tidak aman, hitungan sepuluh hitungan keras sebelum memulai pelajaran.",
        "targets": []
      },
      {
        "id": "d2",
        "question": "Yang mana lebih, 7 atau 2?",
        "answer": "Tujuh. Jika membandingkan jumlah satu digit tidak aman, letakkan tujuh penghitung di samping dua dan paskan satu untuk satu; lima yang tidak tertandingi menunjukkan bahwa tujuh lebih.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Seorang asisten toko membaca label harga dengan keras: empat puluh lima, bukan empat dan lima. Dua digitnya berbentuk sama di kartu. Hanya posisi mereka mengubahnya menjadi harga.",
    "why": "Angka tertulis bukanlah daftar digit. Setiap posisi adalah kolom dengan nilai tetap. Angka di dalamnya mengatakan berapa banyak kolom itu ada. Satu aturan itu memungkinkan sepuluh simbol untuk menulis nomor apa pun. Itu juga memungkinkan angka yang sama bernilai empat atau empat ratus. Dua cek pembukaan bukanlah tes. Jika menghitung sampai sepuluh tidak aman, lakukan jembatan pendek terlebih dahulu. Jika membandingkan dua kelompok kecil tidak aman, lakukan jambatan itu terlebih dahulu. Kemudian kembali ke penjelasan pertama. Tidak ada yang tergantung pada kecepatan. Ini tergantung pada menghitung kelompok dan mengatakan kelompok mana yang lebih besar."
  },
  "explanation": [
    {
      "heading": "Setiap kolom memiliki nilai tersendiri",
      "paragraphs": [
        "Angka 4 tidak mewakili empat ratus, karena itu adalah kolomnya. 5 mewakili lima puluh, yang merupakan lima puluh. 2 mewakili dua satu, yang merupakan dua. Tambahkan tiga jumlahnya bersama dan Anda mendapatkan angka itu sendiri. Itulah mengapa digit yang sama mengubah nilainya ketika bergerak. Angka yang ditulis adalah hitungan sesuatu. Kolom memberitahu Anda apa yang dihitung. Kolom ditetapkan sebelum setiap digit tiba. Tidak ada yang menentukan tentang digit itu sendiri. Itulah sebabnya sepuluh tanda dapat menulis jumlah yang Anda inginkan. 7 yang tertanam di tempat sepuluh menghitung tujuh puluh. Bentuk yang sama di tempat ribuan menghitung tujuh ribu. pembaca yang lupa ini seringkali nilai angka dengan digit. Mereka mengatakan, dua ratus, bukan empat puluh empat. Baca dengan kebiasaan bahwa lima puluh poin dan nomornya di tempat lima puluh. Anda mengatakan bahwa setiap kolom memiliki lima puluh dua poin.",
        "Pembagian membagi angka menjadi jumlah kolom tersebut. Empat ratus lima membagi menjadi empat ratus lima. Tulisnya sebagai 400 + 5, dan Anda telah menunjukkan nilai tempat. Bangun kembali dengan menambahkan bagian kembali bersama. Itu memberi 405 lagi. Sebuah kolom nol tidak menambahkan apa-apa ke jumlah, jadi orang sering meninggalkan di luar sana. Meninggalkannya dari nomor tertulis adalah masalah yang berbeda. Jumlah dapat melewatkan kolom kosong; angka tidak dapat."
      ]
    },
    {
      "heading": "Setiap kolom adalah sepuluh dari satu di sebelah kanannya",
      "paragraphs": [
        "Kelompok sepuluh dan Anda membuat satu sepuluh Kelompok sepuluh sepuluh dan Anda memiliki seratus Kelompok sepuluh ratus dan Anda memiliki seribu Jadi setiap kolom bernilai sepuluh salinan tetangganya di sebelah kanan. Slide satu digit satu kolom ke kiri dan nilainya menjadi sepuluh kali lebih besar. Slide satu kolom ke kanan dan nilainya dibagi dengan sepuluh. Angka tetap sama bentuk sepanjang. Hanya alamatnya berubah. Aturan ini adalah apa yang membuat membawa bekerja ketika kolom melewati sembilan.",
        "Pada kanan titik desimal aturan terbalik. Setiap kolom baru ada sepersepuluh dari yang sebelumnya. Jadi 5 tepat setelah titik menghitung lima persepuluh. Tidak menghitung lima. Titik adalah penanda antara dua kolom tetangga. Ini bukan dinding antara dua angka terpisah. Angka seperti 3.5 adalah satu baris kolom. Seluruh bagian dan bagian desimal milik angka yang sama. Itulah sebabnya 3.50 dan 3.5 nama jumlah yang sama. Nol belakang tidak menambahkan nilai di sana, meskipun itu dilakukan di tempat lain."
      ]
    },
    {
      "heading": "A nol memegang kolom terbuka",
      "paragraphs": [
        "Sekarang lihat tiga ribu empat puluh. Sifar duduk di tempat yang seharusnya ratusan. Kolom itu tidak menyimpan apa-apa. Sifar bukan hanya absen, meskipun. Ini menjaga angka-angka lain di tempat yang tepat. Hapus sifar itu dan setiap digit ke kiri itu bergeser ke kanan. Tiga ribu empat puluh akan berubah menjadi tiga ratus empat. Itu adalah jumlah yang sangat berbeda. Ide ini berasumsi Anda membaca angka kiri ke kanan di kolom tetap. Sifar adalah pengendali tempat, dan itu bekerja nyata. Angka tanpa itu adalah angka baru. itu tidak pernah bentuk yang disingkat dari yang lama.",
        "Telah ditemukan bahwa angka yang lebih banyak berarti jumlah yang lebih besar. sembilan ratus sembilan puluh sembilan memiliki tiga digit. Satu ribu memiliki empat, dan lebih besar. Sekarang cobalah ke arah lain dengan nomor yang lebih pendek. sembilan puluh sembilan lebih pendek dari seratus dan lebih kecil. Panjang saja tidak pernah menyelesaikan perbandingan. Temukan kolom di kiri yang tidak kosong. Bandingkan angka di sana terlebih dahulu. Hanya jika mereka cocok Anda melangkah ke kanan ke kolom berikutnya. Kolom tunggal itu bernilai lebih dari semua kolom ke kanannya bersama-sama. Jadi ia menyelesaikan sebagian besar perbandingan segera."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Bentuk diperluas menunjukkan bahwa 452 sama dengan 400 + 50 + 2. Angka 4 menempati ratusan, 5 puluhan, dan 2 satuan.",
      "notation": "452 = 400 + 50 + 2",
      "caption": "4 bernilai 400, 5 bernilai 50, dan 2 bernilai 2. Jika ketiga bagian dijumlahkan, hasilnya kembali 452."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Model nilai tempat menunjukkan 4 ratus, 5 puluhan, dan 2 satuan. Sepuluh satuan membentuk 1 puluhan, dan sepuluh puluhan membentuk 1 ratusan.",
      "notation": "4 ratusan + 5 puluhan + 2 satuan",
      "caption": "Setiap kelompok berisi sepuluh unit dari kolom di kanannya. Itulah sebabnya nilai setiap kolom sepuluh kali lebih besar."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Garis bilangan menunjukkan dua angka dengan digit depan yang sama, yaitu 3,040 dan 3,400. Kolom ratusan berbeda: 0 pada 3,040 dan 4 pada 3,400, jadi 3,400 lebih besar.",
      "notation": "3,040 — 3,400",
      "caption": "Bandingkan kolom paling kiri yang berbeda. Di sini kolom ratusan langsung menentukan angka mana yang lebih besar.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 3000,
          "max": 3500,
          "ticks": [
            {
              "value": 3000,
              "label": "3,000"
            },
            {
              "value": 3500,
              "label": "3,500"
            }
          ],
          "marks": [
            {
              "value": 3040,
              "label": "3,040"
            },
            {
              "value": 3400,
              "label": "3,400"
            }
          ]
        },
        "caption": "3,040 berada di sebelah kanan 3.000. 3,400 adalah empat ratus ke kanan 3.000 yang sama. Kedua angka memiliki empat digit. Menghitung digit tidak dapat memutuskan mana yang lebih besar. Kolom ratusan memang. 40 versus empat ratus adalah perbedaan yang menempatkan mereka."
      }
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Yang mana yang lebih besar, 452 atau 425?",
      "steps": [
        {
          "move": "Mengurutkan dua angka dengan kolom. Jangan mengikuti urutan digit.",
          "why": "Perbandingan kiri ke kanan hanya bekerja ketika kolom berbaris. Tuliskan satu angka di bawah yang lain. Tempatkan yang di bawah yang satu. Kemudian setiap digit menghadapkan digit di kolom yang sama."
        },
        {
          "move": "Perbandingan kolom tertinggi pertama. keduanya memiliki 4 ratus. jadi ratusan tidak memutuskan.",
          "why": "Kolom tertinggi yang berbeda menyelesaikan perbandingan. itu bernilai lebih dari semua kolom di bawahnya. sama ratusan berarti Anda memindahkan satu kolom ke kanan."
        },
        {
          "move": "Perbandingan 10 dengan 5 10 dengan 2 10 jadi 452 lebih besar",
          "why": "50 adalah lebih dari 20. kolom satu tidak dapat membuat perbedaan tiga puluh. jadi 452 mengalahkan 425, meskipun angka berikutnya menunjukkan sebaliknya."
        }
      ],
      "answer": "452 lebih besar, karena 5 sepuluh lebih dari 2 sepuluh"
    },
    {
      "id": "w2",
      "prompt": "Tulis 3,040 dalam bentuk diperluas. Katakan apa yang dilakukan nol.",
      "steps": [
        {
          "move": "Baca setiap kolom berturut-turut. Ada 3 ribu, 0 ratus, 4 puluhan dan 0 satu.",
          "why": "Bentuk yang diperluas bekerja kolom demi kolom dari kiri. Baca digit dalam urutan. Hal ini mencegah kolom dari geser."
        },
        {
          "move": "Tuliskan hanya jumlah yang tidak nol: 3,000 + 40.",
          "why": "0 ratus tidak menambah apa-apa pada jumlah. Jadi tinggalkan mereka dari penjumlahan. Tinggalkan mereka dari angka tertulis dan Anda memiliki kesalahan yang berbeda."
        },
        {
          "move": "Simpan nol dalam angka asli: 3,040. Ini menjaga kolom ratusan terbuka antara 3 dan 4.",
          "why": "Tanpa nol itu angka bergeser ke kanan. Angka membaca sebagai tiga ratus empat. Nol melakukan pekerjaan. Ini tidak mewakili jumlah."
        }
      ],
      "answer": "3,040 = 3,000 + 40, dan nol menjaga kolom ratusan terbuka"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Jumlah yang lebih panjang selalu menjadi yang lebih besar.",
      "whyItFails": "Panjang menghitung kolom. Sebuah kolom bisa kosong atau kecil. Sembilan ratus sembilan puluh sembilan memiliki tiga digit. Ribu memiliki empat. Namun seribu lebih besar. Panjang mengabaikan apa nilai setiap kolom.",
      "correction": "Perbandingan kolom paling kiri yang tidak kosong. Itu lebih berat dari setiap kolom ke kanan. Jadi itu memutuskan sebelum Anda membaca angka lain.",
      "contrast": {
        "wrong": "999 lebih besar dari 1000 karena memiliki lebih banyak digitnya yang diisi",
        "right": "1,000 lebih besar karena kolom tertinggi adalah ribuan"
      }
    },
    {
      "id": "m2",
      "belief": "A nol tidak menambahkan apa-apa, jadi bisa ditinggalkan dari angka.",
      "whyItFails": "Sifar tidak memiliki nilai tersendiri. Tapi ia memegang kolom terbuka. Hapus dan setiap digit ke kanan dia geser satu kolom ke kiri. Lalu setiap digit bernilai sesuatu yang lain. Tiga ribu empat puluh menjadi tiga ratus empat.",
      "correction": "Baca angka nol sebagai instruksi tentang kolom. Ini bukan jumlah. Katanya kolom ini kosong. Tidak mengatakan Anda dapat menghapus kolom.",
      "contrast": {
        "wrong": "3,040 = 340",
        "right": "3,040 = 3,000 + 40, dengan kolom ratusan kosong"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Berapa nilai digit 7 di 5,720?",
      "hint": "Sebutkan kolom yang 7 duduk di sebelum Anda mengatakan nilainya.",
      "answer": "700, karena itu duduk di kolom ratusan",
      "feedback": {
        "correct": "Anda menamakan kolom pertama, yang membuat nilai mengikuti.",
        "incorrect": "7 tidak bernilai tujuh. Hitung kolom dari kanan: satu, sepuluh, ratusan."
      }
    },
    {
      "id": "p2",
      "prompt": "Tulis 6,005 dalam bentuk diperluas.",
      "hint": "Ada dua kolom kosong. Sebutkan setiap kolom sebelum Anda menambahkan apa pun.",
      "answer": "6,000 + 5",
      "feedback": {
        "correct": "Enam ribu lima, dengan ratusan dan puluhan kolom kosong.",
        "incorrect": "Periksa kolom: 6 di ribuan, 0 ratusan, 0 puluhan, 5 satu."
      }
    },
    {
      "id": "p3",
      "prompt": "Yang lebih besar, 4,099 atau 4,100? Katakan kolom mana yang memutuskan.",
      "hint": "Pergilah satu kolom ke kanan dan bandingkan lagi.",
      "answer": "4,100 lebih besar; kolom ratusan memutuskan itu",
      "feedback": {
        "correct": "Kedua angka memiliki empat ribu. 4099 tidak memiliki ratusan dan 4.100 memiliki seratus, jadi kolom ratusan menentukan.",
        "incorrect": "Bandingkan kolom dengan kolom dari kiri, bukan digit dengan digit dalam angka."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tulis 3,040 sebagai angka.",
      "modelAnswer": "3040",
      "marking": [
        "Menulis empat digit, dengan kolom yang sama dengan 3,040.",
        "Menjaga nol antara 3 dan 4, jadi 4 tetap di kolom puluhan daripada meluncur ke ratusan."
      ],
      "check": {
        "accepted": [
          "3040",
          "3,040"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Seorang siswa mengatakan 999 lebih besar dari 1.000 karena memiliki tiga digitnya yang penuh dan 1.000 hanya memiliki satu. Jelaskan apa yang salah dengan penalaran itu.",
      "modelAnswer": "Menghitung digit yang diisi membandingkan kolom seolah-olah semuanya bernilai sama. kolom tidak sama: 1 dari 1.000 bernilai seribu, yang lebih dari 999 sembilan ratus, sembilan puluhan dan sembilan yang ditambahkan bersama.",
      "marking": [
        "menyatakan bahwa kolom memiliki nilai yang berbeda daripada semuanya menghitung sama.",
        "Mengidentifikasi kolom ribuan sebagai lebih berat dari ratusan, puluhan dan satu bersama-sama.",
        "Kesimpulan bahwa 1.000 lebih besar, konsisten dengan penalaran."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Pada 452, 5 dipindahkan satu tempat ke kiri. Katakan nilai baru. Jelaskan mengapa nilai berubah dengan faktor itu.",
      "modelAnswer": "5 bergerak dari kolom puluhan ke kolom ratusan. Setiap kolom adalah sepuluh kali kolom di sebelah kanannya, jadi digit yang sama di kolom sebelah kiri bernilai sepuluh kali lebih banyak: lima puluh menjadi lima ratus.",
      "marking": [
        "Berikan 500, bukan 50 atau 5.",
        "Menjelaskan perubahan sebagai pergeseran dari kolom puluhan ke kolom ratusan.",
        "menyatakan hubungan sepuluh-ke-satu antara kolom yang berdekatan."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Apa yang lebih besar, 6.084 atau 6.408? Jelaskan dengan menamakan kolom tertinggi yang berbeda, bukan dengan menghitung digit.",
      "modelAnswer": "6.408 lebih besar. Kedua angka memiliki 6.000, jadi kolom ribuan tidak memutuskan. Angka ratusan berbeda: 4 ratus melawan 0 ratus, dan 400 lebih dari 80 + 4.",
      "marking": [
        "Mengurutkan angka-angka per kolom dan mencatat bahwa ribuan sama.",
        "Mengidentifikasi kolom ratusan sebagai kolom tertinggi yang berbeda.",
        "Mengakhiri 6,408 dan mengesampingkan hitungan digit sebagai alasan."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sebuah kotak berisi 1.050 dan sebuah risit mencetak 1.500. Seorang pelanggan mengatakan bahwa risit itu pasti salah karena kedua angka memiliki empat digit dan dua digit pertama yang sama. Gunakan nilai tempat untuk mengatakan mana yang lebih besar. Jelaskan mengapa angka saja tidak menyelesaikan itu.",
      "whyItTransfers": "Setelan adalah kuitansi bukan lembar kerja dan kedua angka berbeda dalam kolom yang mudah dilewatkan. Pelajar harus menerapkan aturan kolom untuk perbandingan nyata bukan latihan tertulis.",
      "answer": "1500 lebih besar, karena angka ratusan adalah 5 daripada 0. Keduanya memiliki 1 ribu, jadi keputusan bergerak ke kolom ratusan.",
      "marking": [
        "Mengurutkan angka menurut kolom.",
        "Mengidentifikasi kolom ratusan sebagai yang berbeda.",
        "Kesimpulan bahwa 1.500 lebih besar, mengacu pada kolom daripada jumlah digit."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Berapa nilai digit 8 di 2,806?",
      "answer": "800, karena itu berada di kolom ratusan.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tuliskan empat ribu enam digit.",
      "answer": "4,006, dengan ratusan dan puluhan kolom kosong.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tuliskan tiga puluh ribu empat ratus tujuh digit, dan katakan nilai dari 3.",
      "answer": "30,407. 3 berada di kolom sepuluh ribu, jadi itu bernilai tiga puluh ribu; nol memegang kolom ribuan terbuka dan 4 adalah empat ratus.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Nilai digit berasal dari kolomnya. kolom berjalan kiri dan kanan dari satu.",
    "Setiap kolom bernilai sepuluh dari yang di sebelah kanannya.",
    "0 membuat kolom terbuka. Hapus dan digitnya geser. Kemudian angka berubah."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Judul kolom diumumkan sebelum digit di bawahnya, sehingga digit dan kolomnya terdengar bersama-sama bukan sebagai rangkaian simbol."
    },
    {
      "need": "dyslexia",
      "alternative": "Angka panjang dikelompokkan oleh kolom dengan jarak yang terlihat, dan bentuk yang diperluas ditulis satu kolom per baris."
    },
    {
      "need": "colour-vision",
      "alternative": "Blok dasar sepuluh dibedakan oleh bentuk dan jumlah cetak, tidak pernah hanya oleh warna."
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
