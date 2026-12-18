import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_11: Record<string, TaughtLesson> = {
  "equations-stoich": {
    "hook": "Kompor gas membakar metana dengan nyala biru bersih. Ketel yang rusak membakar metana yang sama dengan nyala kuning. Nyala itu menghasilkan gas yang dapat membunuh orang dalam tidur. Bahannya sama; pasokan udaranya tidak. Jumlah oksigen yang mencapai nyala mengubah hasilnya.",
    "why": "Kimia memiliki satu klaim pusat tentang atom reaksi tidak pernah menciptakan mereka dan tidak pernah menghancurkan mereka. hanya menyusun ulang mereka. sebuah persamaan harus mencatatnya. setelah catatan benar persamaan juga mengatakan berapa banyak dari setiap substansi yang dibutuhkan dan dibuat.",
    "sections": [
      {
        "heading": "Persamaan yang seimbang mencatat konservasi atom",
        "paragraphs": [
          "Sebuah persamaan simbol yang seimbang menunjukkan jumlah atom yang sama dari setiap elemen sebelum dan setelah reaksi. atom hanya diatur ulang. CH₄ + 2O₂ → CO₂ + 2H₂O memiliki satu karbon, empat hidrogen dan empat atom oksigen di setiap sisi.",
          "Hitung setiap elemen secara terpisah di kedua sisi. jika satu jumlah berbeda, persamaan telah menemukan atau kehilangan materi. tidak ada reaksi nyata yang melakukan itu. inilah mengapa persamaan yang seimbang adalah catatan konservasi, bukan deskripsi tentang bagaimana reaksi terjadi.",
          "Koefisien juga merencanakan proses nyata. Kompor gas membakar metana dengan udara cukup dan memberi nyala biru. Ketel rusak membakar metana yang sama dengan udara terlalu sedikit dan menghasilkan karbon monoksida, yang dapat membunuh orang dalam tidur."
        ],
        "keyTerms": [],
        "question": "Metana terbakar sebagai CH₄ + 2O₂ → CO₂ + 2H₂O. Berapa banyak atom oksigen di setiap sisi?",
        "choices": [
          {
            "text": "Empat di setiap sisi",
            "correct": true,
            "why": "2O₂ memberikan empat atom oksigen, dan CO₂ + 2H₂O Persamaan ini menghemat oksigen."
          },
          {
            "text": "Dua di setiap sisi",
            "correct": false,
            "why": "2O₂ berarti dua molekul oksigen, yang empat atom oksigen, bukan dua."
          },
          {
            "text": "Tiga di setiap sisi",
            "correct": false,
            "why": "Hitung oksigennya. CO₂ dan dalam 2H₂O: dua ditambah dua memberi empat."
          },
          {
            "text": "Enam di setiap sisi",
            "correct": false,
            "why": "Hitung oksigennya. 2O₂ Di sebelah kiri dan dalam CO₂ + 2H₂O di kanan: empat di setiap sisi, bukan enam."
          }
        ],
        "why": "2O₂ memberikan empat atom oksigen, dan CO₂ + 2H₂O Persamaan ini menghemat oksigen.",
        "rule": "Persamaan seimbang memiliki jumlah atom yang sama dari setiap elemen pada kedua sisi, karena reaksi hanya mengatur ulang atom.",
        "quickGo": {
          "prompt": "Propane burns sebagai C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Berapa banyak atom oksigen di sebelah kanan?",
          "choices": [
            {
              "text": "Sepuluh",
              "correct": true,
              "why": "3CO₂ memberikan enam atom oksigen dan 4H₂O memberi empat, jadi sisi kanan memiliki sepuluh. lima O₂ Di sebelah kiri juga memberi sepuluh."
            },
            {
              "text": "Delapan",
              "correct": false,
              "why": "Hitung oksigennya. 3CO₂ dan 4H₂O: enam ditambah empat memberi sepuluh, bukan delapan."
            },
            {
              "text": "Lima",
              "correct": false,
              "why": "Lima adalah jumlah O₂ molekul di kiri, bukan jumlah atom oksigen di sebelah kanan."
            },
            {
              "text": "Tiga belas",
              "correct": false,
              "why": "Hitung oksigennya. 3CO₂ dan 4H₂O: enam ditambah empat memberi sepuluh, bukan tiga belas."
            }
          ],
          "why": "2O₂ memberikan empat atom oksigen, dan CO₂ + 2H₂O Persamaan ini menghemat oksigen."
        },
        "formula": {
          "notation": "CH₄ + 2O₂ → CO₂ + 2H₂O",
          "meaning": "CH₄ adalah metana, O₂ oksigen, CO₂ adalah karbon dioksida dan H₂O Koefisien menghitung molekul, dan setiap elemen memiliki atom yang sama menghitung di kedua sisi.",
          "example": "Satu karbon, empat hidrogen dan empat atom oksigen muncul di setiap sisi."
        }
      },
      {
        "heading": "Koefisien mengubah jumlah; sebuah subskrip mengubah substansi",
        "paragraphs": [
          "Sejumlah di depan formula adalah koefisien, dan berlipat gandakan seluruh spesies. O₂ berarti empat atom oksigen, bukan dua. sebuah angka kecil di dalam formula adalah subskrip, dan itu milik substansi itu sendiri.",
          "H₂O adalah air, sementara H₂O₂ hidrogen peroksida, pemutih keduanya adalah bahan kimia yang nyata, jadi subskrip tidak pernah Anda untuk berubah. H₂O ke H₂O₂ mungkin menyeimbangkan atom, tetapi menggambarkan reaksi yang berbeda.",
          "Satu-satunya gerakan yang diperbolehkan adalah menempatkan koefisien di depan seluruh formula atau mengubah satu. terus sampai setiap elemen cocok di kedua sisi. Seluruh bilangan terkecil set adalah jawaban yang diharapkan seorang pemeriksa."
        ],
        "keyTerms": [
          "koefisien",
          "subskrip"
        ],
        "question": "Masuk 2H₂ + O₂ → 2H₂O, apa yang 2 di depan H₂ Maksud?",
        "choices": [
          {
            "text": "Dua molekul hidrogen",
            "correct": true,
            "why": "Koefisien gandakan seluruh formula. 2H₂ berarti dua molekul hidrogen, yang adalah empat atom hidrogen."
          },
          {
            "text": "Dua atom hidrogen dalam setiap molekul",
            "correct": false,
            "why": "Itu akan dituladalah H₂, dengan 2 sebagai subskrip. 2 di depan menghitung molekul seluruh."
          },
          {
            "text": "Hidrogen memiliki massa 2",
            "correct": false,
            "why": "Koefisien menghitung partikel."
          },
          {
            "text": "Ada dua atom oksigen",
            "correct": false,
            "why": "Angka 2 ada di depan H₂, sehingga menghitung molekul hidrogen, bukan oksigen."
          }
        ],
        "why": "Koefisien gandakan seluruh formula. 2H₂ berarti dua molekul hidrogen, yang adalah empat atom hidrogen.",
        "rule": "Sebuah perubahan koefisien berapa banyak partikel ada; subskrip adalah bagian dari rumus substansi dan tidak harus diubah untuk menyeimbangkan.",
        "quickGo": {
          "prompt": "Yang mengubah keseimbangan H₂ + O₂ → H₂O tanpa mengubah substansi?",
          "choices": [
            {
              "text": "2H₂ + O₂ → 2H₂O",
              "correct": true,
              "why": "Menempatkan 2 di depan H₂ dan H₂O memberikan empat hidrogen dan dua atom oksigen di setiap sisi. H₂O ke H₂O₂ Mengubah substansi."
            },
            {
              "text": "H₂ + O₂ → H₂O₂",
              "correct": false,
              "why": "H₂O₂ Hidrogen peroksida, bukan air, subskrip yang mengubah zat."
            },
            {
              "text": "H₂ + O₂ → 2H₂O",
              "correct": false,
              "why": "Ini memberikan empat atom hidrogen di sebelah kanan tetapi hanya dua di sebelah kiri."
            },
            {
              "text": "H₂ + 2O₂ → H₂O",
              "correct": false,
              "why": "Ini memberikan empat atom oksigen di sebelah kiri tetapi hanya satu di sebelah kanan."
            }
          ],
          "why": "Koefisien gandakan seluruh formula. 2H₂ berarti dua molekul hidrogen, yang adalah empat atom hidrogen."
        },
        "formula": {
          "notation": "2H₂ + O₂ → 2H₂O",
          "meaning": "Koefisien 2 dua molekul hidrogen dan satu molekul oksigen membuat dua molekul air.",
          "example": "Empat atom hidrogen dan dua atom oksigen muncul di setiap sisi."
        }
      },
      {
        "heading": "Persamaan seimbang memberikan perbandingan mol, bukan massa",
        "paragraphs": [
          "Koefisien memberikan rasio di mana partikel bereaksi. H₂ molekul bereaksi dengan satu O₂ molekul untuk membuat dua H₂O jumlah mol, dan rasio identik, karena mol adalah jumlah tetap partikel.",
          "Rasio adalah rasio jumlah, tidak pernah rasio massa. satu mol molekul oksigen memiliki massa 32 g, sementara satu mol molekul hidrogen memiliki massa 2 perbandingan mol dan rasio massa adalah bilangan yang berbeda.",
          "Rasio mengasumsikan reaktan keduanya ada dalam jumlah yang tepat. Reaktan yang keluar pertama adalah batas reaktif, dan menentukan berapa banyak hasil kali yang dapat terbentuk. reaktif lainnya adalah kelebihan dan beberapa dari itu tersisa."
        ],
        "keyTerms": [
          "mol",
          "kelebihan"
        ],
        "question": "2H₂ + O₂ → 2H₂O. Jika kau punya. 2 mol H₂ dan 1 mol O₂, berapa banyak mol H₂O formulir?",
        "choices": [
          {
            "text": "2 mol",
            "correct": true,
            "why": "Persamaan ini memberikan dua mol air untuk setiap dua mol hidrogen, jadi 2 mol H₂ membuat 2 mol H₂O."
          },
          {
            "text": "1 mol",
            "correct": false,
            "why": "Salah satu mol O₂ bereaksi dengan dua mol dari H₂, dan persamaannya membuat dua mol air."
          },
          {
            "text": "3 mol",
            "correct": false,
            "why": "Tambahkan mol hanya jika persamaan mengatakan demikian. H₂ memberikan dua mol H₂O."
          },
          {
            "text": "4 mol",
            "correct": false,
            "why": "Koefisien dari H₂O adalah 2, tidak 4. Rasionya adalah 2: 1: 2."
          }
        ],
        "why": "Persamaan ini memberikan dua mol air untuk setiap dua mol hidrogen, jadi 2 mol H₂ membuat 2 mol H₂O.",
        "rule": "Koefisien persamaan yang seimbang memberikan perbandingan mol, dan batas reaktan memutuskan berapa banyak hasil kali yang terbentuk.",
        "quickGo": {
          "prompt": "2H₂ + O₂ → 2H₂O. Reaktan mana yang membatasi bila Anda mencampur 2 mol H₂ dengan 2 mol O₂?",
          "choices": [
            {
              "text": "H₂",
              "correct": true,
              "why": "2 mol H₂ hanya perlu 1 mol O₂, sehingga H₂ habadalah pertama. tambahan O₂ kelebihannya."
            },
            {
              "text": "O₂",
              "correct": false,
              "why": "Ada lagi O₂ dari H₂ kebutuhan, jadi O₂ kelebihan, bukan membatasi."
            },
            {
              "text": "Keduanya membatasi",
              "correct": false,
              "why": "Hanya satu reaktan habadalah pertama. H₂ kebutuhan 1 mol O₂ dan 2 mol sekarang."
            },
            {
              "text": "Baik adalah membatasi",
              "correct": false,
              "why": "Satu reaktan selalu berjalan keluar pertama dalam rasio tetap."
            }
          ],
          "why": "Persamaan ini memberikan dua mol air untuk setiap dua mol hidrogen, jadi 2 mol H₂ membuat 2 mol H₂O."
        },
        "formula": {
          "notation": "2H₂ + O₂ → 2H₂O",
          "meaning": "Koefisien 2, 1 dan 2 adalah perbandingan mol: 2 mol H₂ bereaksi dengan 1 mol O₂ untuk membuat 2 mol H₂O.",
          "example": "2 mol H₂ dan 1 mol O₂ membuat 2 mol H₂O."
        }
      },
      {
        "heading": "Mass dan mol bergabung oleh satu divisi",
        "paragraphs": [
          "Sebuah mol memegang jumlah Avogadro's partikel, jumlah yang tetap dan sangat besar. massa satu mol dalam gram adalah massa rumus relatif. 18, jadi satu mol air berat 18 g.",
          "Mol sama massa dibagi dengan massa rumus relatif. rasio persamaan kemudian membawa Anda ke substansi lain, dan satu perkalian membawa Anda kembali ke gram. 4.4 g propana, dibagi 44 untuk mendapatkan 0.1 mol.",
          "Persamaan ini memberikan empat mol air untuk setiap mol propana, jadi 0.1 mol propana membuat 0.4 mol air. 18 untuk mendapatkan 7.2 g. Tuladalah tiga langkah ke bawah sebelum Anda mengganti bilangan, sehingga unit tetap jujur."
        ],
        "keyTerms": [
          "mol"
        ],
        "question": "Berapa banyak mol yang ada di 18 g (Mr. Water? = 18)",
        "choices": [
          {
            "text": "1 mol",
            "correct": true,
            "why": "Tikus = massa ÷ massa rumus relatif = 18 ÷ 18 = 1 mol."
          },
          {
            "text": "18 mol",
            "correct": false,
            "why": "Bagi massa oleh massa rumus relatif. 18 ÷ 18 = 1, tidak 18."
          },
          {
            "text": "0.5 mol",
            "correct": false,
            "why": "0.5 mol akan 9 g dari air, bukan 18 g."
          },
          {
            "text": "324 mol",
            "correct": false,
            "why": "Itu massa ganda oleh Mr Aturan adalah massa dibagi oleh Mr"
          }
        ],
        "why": "Tikus = massa ÷ massa rumus relatif = 18 ÷ 18 = 1 mol.",
        "rule": "Untuk beralih dari massa ke massa, mengubah massa menjadi mol, menerapkan perbandingan mol, kemudian mengubah mol kembali ke massa.",
        "quickGo": {
          "prompt": "4.4 g Propana (Mr. = 44) Berapa banyak mol propana itu?",
          "choices": [
            {
              "text": "0.1 mol",
              "correct": true,
              "why": "Tikus = massa ÷ Mᵣ = 4.4 ÷ 44 = 0.1 mol."
            },
            {
              "text": "4.4 mol",
              "correct": false,
              "why": "Bagi massanya oleh Tn. 4.4 ÷ 44 adalah 0.1, tidak 4.4."
            },
            {
              "text": "44 mol",
              "correct": false,
              "why": "44 adalah massa rumus relatif, bukan jumlah mol."
            },
            {
              "text": "0.01 mol",
              "correct": false,
              "why": "4.4 ÷ 44 = 0.1. Periksa angka desimal."
            }
          ],
          "why": "Tikus = massa ÷ massa rumus relatif = 18 ÷ 18 = 1 mol."
        },
        "formula": {
          "notation": "n = m / Mᵣ",
          "meaning": "n adalah jumlah mol, m massa dalam gram dan Mr adalah massa rumus relatif, yang tidak memiliki unit.",
          "example": "4.4 g propana dengan Mr = 44 gives n = 4.4 / 44 = 0.1 mol."
        }
      }
    ],
    "summary": [
      "Dapatkah Anda menjelaskan mengapa persamaan yang seimbang memiliki atom yang sama di kedua sisi?",
      "Dapatkah Anda memberitahu koefisien dari subscript?",
      "Dapatkah Anda menggunakan persamaan yang seimbang untuk menemukan perbandingan mol antara dua zat?",
      "Bisakah kau ubah massa menjadi mol, menerapkan rasio dan mengubah kembali ke massa?"
    ]
  },
  "energy-changes": {
    "hook": "Buka tangan yang lebih hangat dan panas. buka bungkus dingin dan dingin keduanya tidak ditancapkan. perbedaannya adalah arah energi. di tangan lebih hangat, hasil kalinya tidak memegang ettlepy daripada reaktif. sisa energi daun sebagai panas. dalam kemasan dingin, hasil kalinya lebih kuat. energi tambahan itu berasal dari tangan Anda.",
    "why": "perubahan energi adalah bagaimana kimia membayar dirinya sendiri bahan bakar berguna karena membakar energinya paket dingin berguna karena membagi larutan garam menyerap energi akuntannya menjelaskan sebuah reaksi profil dan mengapa kataladalah membuat reaksi lebih cepat tanpa mengubah energi yang dilepaskan",
    "sections": [
      {
        "heading": "Tanda ΔH mengatakan arah mana energi pergi",
        "paragraphs": [
          "Entalpy adalah energi yang digunakan sistem dengan tekanan konstan. Reaksi dapat mengubah pegangannya. hasil kalinya mungkin berada lebih rendah dari reaktan, atau lebih tinggi. ΔH adalah hasil kali minus reaktan.",
          "Ketika hasil kali kurang memegang, ΔH negatif reaksi itu eksoterm energi yang membuat sistem menghangatkan lingkungan ketika hasil kalinya terus bertahan ΔH Reaksi itu adalah endoterm, sehingga dibutuhkan energi dari lingkungan dan mereka dingin.",
          "Termometer membaca lingkungan, bukan sistem. itu sebabnya tanda bisa merasakan mundur. reaksi eksotermik negatif ΔH Tapi membuat solusi lebih hangat. reaksi endoterm positif ΔH dan membuat solusi lebih dingin."
        ],
        "keyTerms": [
          "eksoterm",
          "endoterm",
          "ΔH"
        ],
        "question": "Sebuah reaksi telah ΔH = −120 kJ/mol. Apa artinya ini?",
        "choices": [
          {
            "text": "Ini adalah eksotermik dan melepaskan energi ke lingkungan",
            "correct": true,
            "why": "ΔH Sebuah nilai negatif berarti hasil kali yang kurang wenthalpy, sehingga energi meninggalkan sistem dan menghangatkan lingkungan."
          },
          {
            "text": "Ini adalah endoterm dan mengambil energi",
            "correct": false,
            "why": "Reaksi endotermic positif ΔH. A negatif ΔH berarti eksoterm."
          },
          {
            "text": "Itu membuat lingkungan lebih dingin",
            "correct": false,
            "why": "Reaksi eksotermik menghangatkan lingkungan. ΔH tidak membuat mereka lebih dingin."
          },
          {
            "text": "Tidak memiliki perubahan energi",
            "correct": false,
            "why": "ΔH = −120 kJ/mol energi dilepaskan."
          }
        ],
        "why": "ΔH Sebuah nilai negatif berarti hasil kali yang kurang wenthalpy, sehingga energi meninggalkan sistem dan menghangatkan lingkungan.",
        "rule": "ΔH adalah hasil kali minus reaktan; negatif berarti eksoterm dan positif berarti endoterm.",
        "quickGo": {
          "prompt": "Reaksi endotermic memiliki tanda untuk ΔH?",
          "choices": [
            {
              "text": "Positif",
              "correct": true,
              "why": "Dalam reaksi endoterm hasil kali memegang lebih entalpi dari reaktan, jadi ΔH positif."
            },
            {
              "text": "Negatif",
              "correct": false,
              "why": "A negatif ΔH adalah eksoterm. endoterm positif."
            },
            {
              "text": "Nol",
              "correct": false,
              "why": "Nol berarti tidak ada perubahan, artinya energi endoterm sudah diambil."
            },
            {
              "text": "Tidak ada tanda-tanda",
              "correct": false,
              "why": "ΔH selalu memiliki tanda yang menunjukkan arah transfer energi."
            }
          ],
          "why": "ΔH Sebuah nilai negatif berarti hasil kali yang kurang wenthalpy, sehingga energi meninggalkan sistem dan menghangatkan lingkungan."
        }
      },
      {
        "heading": "Melanggar obligasi membutuhkan energi; membuat obligasi membayar kembali",
        "paragraphs": [
          "ikatan kovalen adalah pengaturan stabil elektron bersama. menarik atom mengambil energi, sehingga setiap ikatan yang rusak di regangan adalah biaya. membentuk ikatan baru melepaskan energi, sehingga setiap ikatan yang dibuat dalam hasil kali adalah pembayaran.",
          "Reaksinya sangat eksotermadalah ketika pembayarannya lebih besar dari biaya, dan endoterm ketika biayanya lebih besar. melanggar ikatan tidak melepaskan energi; buku besar secara keseluruhan hanya memiliki lebih banyak yang datang daripada keluar.",
          "Bond enthalpies adalah rata-rata, diukur untuk obligasi dalam keadaan gas, sehingga total adalah perkiraan daripada nilai yang tepat. Metode memprediksi tanda dan ukuran kasar baik, tetapi calorimeter dibutuhkan untuk nilai yang akurat."
        ],
        "keyTerms": [
          "endoterm"
        ],
        "question": "Mengapa melanggar ikatan mengambil energi?",
        "choices": [
          {
            "text": "Obligasi adalah pengaturan yang stabil, sehingga menarik atom-atom terpisah biaya energi",
            "correct": true,
            "why": "Ikatan kovalen adalah susunan yang stabil elektron bersama. menarik atom mengambil energi; membentuk ikatan baru melepaskan itu."
          },
          {
            "text": "Melanggar ikatan melepaskan energi",
            "correct": false,
            "why": "Membentuk ikatan baru melepaskan energi."
          },
          {
            "text": "Ikatan lemah",
            "correct": false,
            "why": "memutuskan mereka membutuhkan energi, apakah mereka kuat atau tidak."
          },
          {
            "text": "Merusak ikatan membuat lingkungan lebih dingin",
            "correct": false,
            "why": "Lingkungannya dingin hanya jika reaksi keseluruhan endoterm, memutuskan ikatan selalu membutuhkan energi."
          }
        ],
        "why": "Ikatan kovalen adalah susunan yang stabil elektron bersama. menarik atom mengambil energi; membentuk ikatan baru melepaskan itu.",
        "rule": "Melanggar obligasi membutuhkan energi dan membuat obligasi melepaskan itu; ΔH adalah obligasi rusak dikurangi obligasi terbentuk.",
        "quickGo": {
          "prompt": "Dalam reaksi eksotermik, apa yang benar tentang ikatan?",
          "choices": [
            {
              "text": "Lebih banyak energi dilepaskan membuat obligasi daripada diambil dalam melanggar obligasi",
              "correct": true,
              "why": "Eksotermic berarti energi yang dilepaskan ketika bentuk obligasi baru lebih besar daripada energi yang diperlukan untuk mematahkan ikatan lama."
            },
            {
              "text": "Lebih banyak energi yang diambil dalam melanggar obligasi daripada dilepaskan membuat obligasi",
              "correct": false,
              "why": "Itu akan endoterm."
            },
            {
              "text": "Tidak ada obligasi yang rusak",
              "correct": false,
              "why": "Obligasi rusak dalam reaktan dalam reaksi apapun."
            },
            {
              "text": "Melanggar obligasi melepaskan energi",
              "correct": false,
              "why": "Melanggar ikatan membutuhkan energi panas datang dari membentuk obligasi baru."
            }
          ],
          "why": "Ikatan kovalen adalah susunan yang stabil elektron bersama. menarik atom mengambil energi; membentuk ikatan baru melepaskan itu."
        },
        "formula": {
          "notation": "ΔH = Σ(ikatan diputus) − Σ(ikatan dibentuk)",
          "meaning": "ΔH adalah perubahan entalpi di kJ/mol; Melanggar obligasi adalah biaya, membentuk obligasi adalah pembayaran.",
          "example": "Jika obligasi melanggar biaya 2,000 kJ/mol dan demi yang mengatur dan menjalankan segala macam urusan dengan kelebihan yang ada pada dirinya, sungguh hari kiamat itu pasti datang. Saat seluruh makhluk digoncangkan oleh tiupan sangkakala pertama, kemudian diikuti oleh tiupan kedua yang dibarengi dengan kebangkitan. 2,400 kJ/mol, ΔH = 2,000 − 2,400 = −400 kJ/mol."
        }
      },
      {
        "heading": "Calorimetri mengukur panas, maka mol membagi itu",
        "paragraphs": [
          "Sebuah percobaan kalorimetri memungkinkan reaksi panas atau dingin massa yang dikenal air. = m × c × ΔT. Di sini m adalah massa air dalam gram, c adalah kapasitas panas tertentu, tentang 4.18 J/g°C untuk minum dan untuk minum air yang mengalir, ΔT adalah perubahan suhu.",
          "hasilnya, q, adalah panas untuk jumlah yang bereaksi dalam percobaan itu. ΔH per mol, membagi q dengan jumlah mol yang bereaksi.",
          "Ubah joule ke kilojoules sebelum anda melaporkan kilojoules per mol. kemudian pilih tanda dari perubahan suhu. jika air hangat, reaksi dilepaskan panas, jadi ΔH negatif."
        ],
        "keyTerms": [
          "kalorimetri",
          "ΔH"
        ],
        "question": "Reaksi yang hangat 100 g dari air di 5.0 Apa itu q? = 4.18 J/g°C.",
        "choices": [
          {
            "text": "2,090 J",
            "correct": true,
            "why": "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J."
          },
          {
            "text": "418 J",
            "correct": false,
            "why": "Yang membagi dengan 5 bukannya mengalikan. q = 100 × 4.18 × 5.0 = 2,090 J."
          },
          {
            "text": "20,900 J",
            "correct": false,
            "why": "Itu adalah sepuluh kali terlalu besar. Periksa perkalian: 100 × 4.18 × 5.0 = 2,090 J."
          },
          {
            "text": "0.0209 J",
            "correct": false,
            "why": "Yang dibagi dengan angka-angka bukannya mengalikan. q = 2,090 J."
          }
        ],
        "why": "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J.",
        "rule": "Calorimetri memberikan q = m × c × ΔT untuk jumlah yang bereaksi; membagi dengan mol dan mengkonversi ke kJ/mol untuk ΔH.",
        "quickGo": {
          "prompt": "Mengapa q harus dibagi dengan jumlah mol?",
          "choices": [
            {
              "text": "Untuk menemukan perubahan entalpi per mol daripada panas total untuk percobaan itu",
              "correct": true,
              "why": "q adalah total panas untuk jumlah yang bereaksi. Dividing oleh mol memberikan energi per mol, yang adalah apa yang ΔH Laporan."
            },
            {
              "text": "Untuk mengubah joule menjadi kilojoules",
              "correct": false,
              "why": "Dividing oleh mol tidak mengubah satuan. Untuk mengubah joule ke kilojoules, bagi dengan 1,000."
            },
            {
              "text": "Untuk membuat tanda negatif",
              "correct": false,
              "why": "Tandanya berasal dari perubahan suhu, bukan dari membagi dengan mol."
            },
            {
              "text": "Untuk mengukur perubahan suhu",
              "correct": false,
              "why": "Perubahan suhu diukur sebelum perhitungan, Dividing oleh mol memberikan energi per mol."
            }
          ],
          "why": "q = m × c × ΔT = 100 × 4.18 × 5.0 = 2,090 J."
        },
        "formula": {
          "notation": "q = m × c × ΔT",
          "meaning": "q adalah panas dalam joules; m adalah massa air dalam gram; c adalah kapasitas panas spesifik dalam J/g°C; ΔT adalah perubahan suhu dalam °C.",
          "example": "100 g × 4.18 J/g°C × 5.0 °C = 2,090 J."
        }
      },
      {
        "heading": "Profil menunjukkan penghalang dan perbedaan",
        "paragraphs": [
          "Sebuah profile berisi energi terhadap kemajuan reaksi. reaktannya berada pada satu tingkat dan hasil kali di tempat lain. antara mereka adalah puncak. naik dari reaktan ke puncak adalah energi aktivasi.",
          "Perbedaan antara dua tingkat adalah ΔH. Mereka adalah dua ketinggian yang berbeda. membingungkan mereka adalah kesalahan diagram terbaik mengekspos.",
          "kataladalah membuka rute lain. semakin banyak tabrakan memiliki energi yang cukup dan tingkat meningkat. kataladalah tidak memindahkan reaktif atau tingkat hasil kali, jadi ΔH tidak berubah."
        ],
        "keyTerms": [
          "energi aktivasi",
          "ΔH"
        ],
        "question": "Pada profil reaksi, apa yang tinggi dari reaktan ke puncak pertunjukan?",
        "choices": [
          {
            "text": "Energi aktivasi",
            "correct": true,
            "why": "Naik dari reaktan ke puncak adalah energi aktivasi. ΔH perbedaan antara level reaktan dan hasil kali."
          },
          {
            "text": "Perubahan entalpi",
            "correct": false,
            "why": "ΔH perbedaan antara reaktan dan tingkat hasil kali. naik ke puncak adalah energi aktivasi."
          },
          {
            "text": "Jumlah hasil kali",
            "correct": false,
            "why": "Profilnya adalah sketsa energi, bukan jumlah hasil kali."
          },
          {
            "text": "Tingkat reaksi",
            "correct": false,
            "why": "Profil menunjukkan energi penghalang, bukan tingkat langsung."
          }
        ],
        "why": "Naik dari reaktan ke puncak adalah energi aktivasi. ΔH perbedaan antara level reaktan dan hasil kali.",
        "rule": "Pada profil, energi aktivasi adalah mendaki ke puncak dan ΔH adalah perbedaan antara reaktan dan tingkat hasil kali; kataladalah menurunkan hanya puncak.",
        "quickGo": {
          "prompt": "Apa kataladalah berubah pada profil reaksi?",
          "choices": [
            {
              "text": "Ini menurunkan puncak energi aktivasi tapi daun ΔH sama",
              "correct": true,
              "why": "Kataladalah menyediakan rute energi yang lebih rendah, sehingga puncaknya lebih rendah. ΔH tidak berubah."
            },
            {
              "text": "Ini mengubah tingkat reaktan dan hasil kali",
              "correct": false,
              "why": "Kataladalah tidak mengubah energi reaktan atau hasil kali."
            },
            {
              "text": "Itu membuat ΔH lebih negatif",
              "correct": false,
              "why": "Kataladalah daun ΔH Tidak berubah, hanya menurunkan energi aktivasi."
            },
            {
              "text": "Ini menghapus energi aktivasi sepenuhnya",
              "correct": false,
              "why": "Kataladalah menurunkan energi aktivasi tapi tidak menghapusnya."
            }
          ],
          "why": "Naik dari reaktan ke puncak adalah energi aktivasi. ΔH perbedaan antara level reaktan dan hasil kali."
        }
      }
    ],
    "summary": [
      "Bisa kau jelaskan apa negatif ΔH Artinya?",
      "Bisa kau jelaskan kenapa melanggar obligasi membutuhkan energi?",
      "Dapatkah Anda menggunakan q = m × c × ΔT dan dibagi dengan mol?",
      "Dapatkah Anda membaca aktivasi energi dan ΔH dari profil reaksi?"
    ]
  }
};
