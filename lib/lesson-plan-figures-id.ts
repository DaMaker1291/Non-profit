import type { FigureSpec } from "./types";

/** Indonesian versions of the plan figure shown beside the Indonesian lesson
 *  audio. Geometry and numbers match the English and Amharic plan figures; only
 *  labels and captions are Indonesian. Labels stay short for 320 px. */
export const INDONESIAN_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  "multiplication": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 3,
          "label": "3"
        }
      ],
      "heightParts": [
        {
          "units": 4,
          "label": "4"
        }
      ],
      "emphasis": [
        "12"
      ]
    },
    "caption": "Empat baris berisi tiga kursi, digambar sebagai persegi panjang. Luasnya 3 × 4 = 12. Memutar persegi panjang yang sama menghasilkan 4 × 3 = 12 kursi yang sama, jadi urutan faktor tidak mengubah hasil kali."
  },
  "negatives": {
    "spec": {
      "kind": "number-line",
      "min": -6,
      "max": 10,
      "from": 5,
      "to": 8
    },
    "caption": "Mulai dari 5. Mengurangi −3 menghapus gerakan ke kiri, sehingga perjalanan justru bergerak ke kanan sampai 8 — tandanya membalik arah."
  },
  "fractions": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 270,
      "label": "3/4",
      "slices": 4
    },
    "caption": "Tiga perempat dari satu lingkaran utuh. Lingkaran utuh bernilai 1. Bagian yang diarsir adalah tiga dari empat irisan sama besar. Seperempat adalah satu irisan. Tiga irisan membentuk 3/4, dan empat irisan mengisi lingkaran."
  },
  "fraction-ops": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 240,
      "slices": 6,
      "label": "2/3 = 4/6",
      "showDegrees": false
    },
    "caption": "Dua pertiga, dipotong menjadi seperenam: luas yang diarsir sama dengan empat dari enam irisan sama besar, karena membagi dua setiap pertiga menjadi dua kali lipat jumlah bagian dan setengah ukurannya. Jadi 2/3 = 4/6, dan sekarang 5/6 bisa ditambahkan langsung karena keduanya dihitung dalam seperenam."
  },
  "factors-primes": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 6,
          "label": "6"
        }
      ],
      "heightParts": [
        {
          "units": 6,
          "label": "6"
        }
      ]
    },
    "caption": "Persegi panjang 6 × 6 memiliki luas 36: 6 × 6 = 36, jadi 6 adalah faktor dari 36. Pasangan faktor lain adalah 1 × 36, 2 × 18, 3 × 12, dan 4 × 9; setiap pasangan menghasilkan 36, dan faktorisasi primanya adalah 2² × 3²."
  },
  "order-ops": {
    "spec": {
      "kind": "flow",
      "nodes": [
        {
          "id": "expression",
          "label": "3 + 4 × 2²",
          "kind": "start"
        },
        {
          "id": "indices",
          "label": "indices pertama",
          "detail": "2² = 4"
        },
        {
          "id": "multiply",
          "label": "kemudian perkalian",
          "detail": "4 × 4 = 16"
        },
        {
          "id": "add",
          "label": "lalu tambahkan",
          "detail": "3 + 16 = 19",
          "kind": "end"
        }
      ],
      "edges": [
        {
          "from": "expression",
          "to": "indices"
        },
        {
          "from": "indices",
          "to": "multiply"
        },
        {
          "from": "multiply",
          "to": "add"
        }
      ]
    },
    "caption": "Urutan operasi bukan sekadar daftar rumus: ekspresi yang sama menghasilkan 19 jika pangkat dihitung dulu, lalu perkalian, terakhir penjumlahan. Mengubah urutan memberi jawaban berbeda, karena itu alurnya digambar dari atas ke bawah."
  },
  "indices-intro": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 2,
          "label": "x"
        }
      ],
      "heightParts": [
        {
          "units": 2,
          "label": "x"
        }
      ]
    },
    "caption": "Persegi dengan sisi x memiliki luas x²: x × x = x². Mengalikan bilangan berpangkat dengan basis sama menambahkan indeks, sedangkan pangkat dari pangkat mengalikan indeksnya."
  },
  "algebra-expressions": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 4,
          "label": "4"
        }
      ],
      "heightParts": [
        {
          "units": 3,
          "label": "3"
        }
      ]
    },
    "caption": "3(x + 4) sebagai luas: tiga baris, masing-masing berisi x dan 4. Luasnya 3x dan 12 — 12 adalah suku yang hilang bila ditulis 3x + 4."
  },
  "algebra-expand": {
    "spec": {
      "kind": "rectangle",
      "heightParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 2,
          "label": "2"
        }
      ]
    },
    "caption": "(x + 3)(x + 2) digambar sebagai empat bagian: x², 2x, 3x, dan 6. Suku tengah berasal dari dua bagian silang yang dijumlahkan; menjumlahkannya menghasilkan 5x, bukan 6x, sehingga hasilnya x² + 5x + 6."
  },
  "linear-equations": {
    "spec": {
      "kind": "balance",
      "left": {
        "bags": 3,
        "units": 5
      },
      "right": {
        "bags": 0,
        "units": 20
      }
    },
    "caption": "3x + 5 = 20 sebagai timbangan: tiga kantong dan lima beban di satu sisi, dua puluh beban di sisi lain. Ambil lima beban yang sama dari kedua sisi, lalu tiga kantong berisi lima belas, jadi satu kantong bernilai 5."
  },
  "coordinates": {
    "spec": {
      "kind": "axes",
      "xMin": -1,
      "xMax": 4,
      "yMin": -1,
      "yMax": 6,
      "points": [
        {
          "at": [
            0,
            1
          ]
        },
        {
          "at": [
            1,
            3
          ]
        },
        {
          "at": [
            2,
            5
          ]
        }
      ],
      "lines": [
        {
          "from": [
            -1,
            -1
          ],
          "to": [
            2.5,
            6
          ]
        }
      ]
    },
    "caption": "y = 2x + 1 digambar: dari (0, 1), setiap langkah 1 ke kanan naik 2, sehingga titik-titiknya terletak pada satu garis lurus. Garis yang bergoyang berarti salah hitung pada tabel, bukan penemuan baru."
  },
  "straight-lines": {
    "spec": {
      "kind": "axes",
      "xMin": -1,
      "xMax": 4,
      "yMin": -3,
      "yMax": 6,
      "lines": [
        {
          "from": [
            -1,
            -3
          ],
          "to": [
            3,
            5
          ]
        }
      ],
      "points": [
        {
          "at": [
            0,
            -1
          ],
          "label": "c"
        }
      ],
      "gradient": {
        "from": [
          1,
          1
        ],
        "to": [
          3,
          5
        ]
      }
    },
    "caption": "y = 2x − 1 dengan segitiga naik-bagi-turun: 4 ke atas untuk 2 ke kanan, jadi gradiennya 4 ÷ 2 = 2. Garis memotong sumbu vertikal di c = −1, satu langkah di bawah nol."
  },
  "quadratics": {
    "spec": {
      "kind": "axes",
      "xMin": -6,
      "xMax": 1,
      "yMin": -2,
      "yMax": 8,
      "curve": {
        "a": 1,
        "b": 5,
        "c": 6
      },
      "points": [
        {
          "at": [
            -2,
            0
          ]
        },
        {
          "at": [
            -3,
            0
          ]
        }
      ],
      "lines": [
        {
          "from": [
            -2.5,
            -2
          ],
          "to": [
            -2.5,
            8
          ],
          "dashed": true
        }
      ]
    },
    "caption": "y = x² + 5x + 6 digambar dari koefisiennya: kurva memotong sumbu mendatar di −2 dan −3, dua akar yang diberikan oleh faktorisasi, dan titik baliknya berada pada garis putus-putus tepat di tengah keduanya. Pasangan jawaban yang tidak memotong sumbu seperti itu berarti aljabarnya salah."
  },
  "surds": {
    "spec": {
      "kind": "surd-square",
      "total": 50,
      "parts": 25
    },
    "caption": "Persegi berluas 50 dipotong menjadi 25 persegi sama besar: setiap persegi kecil berluas 2, jadi sisinya √2, dan persegi besar terdiri dari lima persegi kecil di setiap tepi. Karena itu √50 = 5√2 — akar adalah panjang tepi persegi yang digambar."
  },
  "completing-square": {
    "spec": {
      "kind": "rectangle",
      "heightParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "emphasis": [
        "9"
      ]
    },
    "caption": "x² + 6x digambar sebagai bangun: persegi x kali x ditambah dua strip 3 kali x (masing-masing 3x), dengan celah di sudut tempat keduanya belum bertemu. Angka 9 yang ditandai adalah sudut yang menutupnya, jadi x² + 6x + 9 = (x + 3)²."
  },
  "electricity-circuits": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            4,
            8
          ]
        }
      ],
      "gradient": {
        "from": [
          0,
          0
        ],
        "to": [
          4,
          8
        ]
      }
    },
    "caption": "Grafik arus–tegangan untuk resistor tetap: garisnya lurus dan melalui titik asal, jadi V sebanding dengan I. Gradien garis ini adalah hambatan (8 V ÷ 4 A = 2 Ω)."
  },
  "moles-calcs": {
    "spec": {
      "kind": "chem",
      "variant": "mole"
    },
    "caption": "Satu mol air berisi 6.02 × 10²³ molekul dan bermassa 18 g. Mol adalah hitungan partikel, bukan massa; massa molar adalah jembatan antara hitungan dan neraca."
  },
  "equations-stoich": {
    "spec": {
      "kind": "particles",
      "left": [
        {
          "atoms": [
            "H",
            "H"
          ],
          "count": 2
        },
        {
          "atoms": [
            "O",
            "O"
          ],
          "count": 1
        }
      ],
      "right": [
        {
          "atoms": [
            "O",
            "H",
            "H"
          ],
          "count": 2
        }
      ]
    },
    "caption": "2H₂ + O₂ → 2H₂O sebagai partikel. Kiri: dua molekul hidrogen (empat atom H) dan satu molekul oksigen (dua atom O). Kanan: dua molekul air, masing-masing satu O dan dua H — kembali empat H dan dua O. Atom hanya ditata ulang, tidak diciptakan; koefisien 2 menggandakan jumlah MOLEKUL, sehingga jumlah atom tidak berubah."
  },
  "energy-changes": {
    "spec": {
      "kind": "energy-profile",
      "reaction": "H₂ + Cl₂ → 2HCl",
      "activation": 150,
      "delta": -185
    },
    "caption": "Profil reaksi untuk H₂ + Cl₂ → 2HCl, skema dan tidak sesuai skala. Sumbu vertikal adalah energi; R menandai reaktan dan P produk. Puncaknya adalah keadaan transisi, dan Eₐ adalah energi aktivasi — penghalang yang harus dilewati tumbukan. P berada di bawah R, jadi entalpi produk lebih kecil: ΔH negatif dan reaksinya eksoterm. Penghalang hanya digambar untuk menunjukkan gagasan, bukan nilai terukur."
  },
  "cells": {
    "spec": {
      "kind": "cell",
      "variant": "plant"
    },
    "caption": "Sel tumbuhan, skema dan tidak sesuai skala. 1 inti sel, berisi DNA; 2 sitoplasma, tempat banyak reaksi terjadi; 3 vakuola besar yang tetap, berisi cairan sel; 4 kloroplas, berisi klorofil; 5 mitokondria, tempat respirasi aerobik melepaskan energi; 6 dinding sel selulosa, di luar membran. Dinding memberi bentuk dan dukungan; membran di dalamnya adalah penghalang selektif yang mengatur apa yang masuk dan keluar."
  },
  "photosynthesis": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 10,
      "yMin": 0,
      "yMax": 8,
      "xLabel": "intensitas cahaya",
      "yLabel": "tingkat fotosintesis",
      "points": [
        {
          "at": [
            0,
            0
          ]
        },
        {
          "at": [
            2,
            3
          ]
        },
        {
          "at": [
            4,
            5
          ]
        },
        {
          "at": [
            6,
            6
          ]
        },
        {
          "at": [
            8,
            6
          ]
        },
        {
          "at": [
            10,
            6
          ]
        }
      ]
    },
    "caption": "Laju fotosintesis terhadap intensitas cahaya. Titik-titik naik selama cahaya menjadi faktor pembatas, lalu mendatar: setelah itu faktor lain, seperti karbon dioksida atau suhu, yang menentukan batas atas."
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "seperempat",
      "showDegrees": false
    },
    "caption": "Sektor adalah sebagian dari seluruh lingkaran. Sektor 90° adalah seperempat luas dan seperempat keliling: luas = (90/360)πr², panjang busur = (90/360) × 2πr."
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "waktu (s)",
      "yLabel": "usaha yang dilakukan (J)",
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            5,
            10
          ]
        }
      ]
    },
    "caption": "Daya adalah usaha yang dilakukan per detik. Garis ini menunjukkan 10 J dipindahkan dalam 5 s, jadi dayanya 2 W; gradien garis adalah daya, dan garis yang lebih curam berarti usaha yang sama dilakukan dalam waktu lebih singkat."
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "jarak",
      "yLabel": "tekanan",
      "markers": [
        {
          "at": 0.083,
          "label": "rapatan"
        },
        {
          "at": 0.25,
          "label": "regangan"
        }
      ]
    },
    "caption": "Bunyi adalah gelombang tekanan: partikel berkumpul di rapatan dan merenggang di regangan. Gelombang membawa energi melalui medium tanpa membawa partikelnya, itulah sebabnya polanya bergerak tetapi udaranya tidak."
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "Mulai dari 7 dan tambahkan 5. Panah bergerak lima tempat ke kanan dan mendarat di 12. Penjumlahan adalah gerakan di sepanjang garis, dan tanda angka menentukan arahnya."
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "Mulai dari 12 dan kurangi 5. Panah bergerak lima posisi ke kiri dan mendarat di angka 7. Mengurangi bilangan positif adalah pergerakan ke kiri, dan mengurangi bilangan negatif akan memutar arahnya."
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "Seluruh lingkaran bernilai 12, dipotong menjadi tiga bagian yang sama besar. Satu bagian bernilai 4, jadi 12 ÷ 3 = 4. Pembagian menanyakan berapa banyak isi dalam satu kelompok ketika keseluruhan dibagi sama rata."
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "Lingkaran ini adalah keseluruhan, dibagi menjadi lima bagian yang sama besar. Dua bagian diarsir dan tiga tidak diarsir, sehingga bagian yang diarsir dan tidak diarsir memiliki rasio 2:3."
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "27 berada tiga langkah dari 30 dan tujuh langkah dari 20, jadi dibulatkan menjadi 30. Puluhan terdekat adalah ujung interval yang lebih dekat, bukan sekadar angka berikutnya."
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"geser titik 4 tempat","detail":"pangkat sepuluh menunjukkan banyaknya tempat pergeseran"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "Satu bilangan, dua cara. Pangkat sepuluh menunjukkan seberapa jauh titik bergeser. Empat tempat positif mengubah 3.2 menjadi 32,000. Pangkat negatif menggeser titik ke kiri, dan itu menghasilkan bilangan kecil."
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "Anak panah ini menandai setiap nilai yang lebih besar dari 2. Lingkaran terbuka pada 2 menunjukkan bahwa 2 itu sendiri tidak termasuk dalam himpunan. Lingkaran penuh akan menyertakannya."
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "Dua garis yang berpotongan di (2, 3). Titik tersebut terletak pada kedua garis, sehingga x = 2 dan y = 3 menyelesaikan kedua persamaan sekaligus. Tidak ada titik lain yang berada pada kedua garis tersebut. Pasangan ini adalah satu-satunya penyelesaian."
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "Kurva y = x² − 4x + 3 dan garis y = x − 1. Keduanya berpotongan di dua titik, (1, 0) dan (4, 3). Kedua titik tersebut memenuhi kedua persamaan, jadi jawabannya adalah pasangan dari pasangan tersebut."
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "Grafik f(x) = 2x + 1 digambarkan terhadap x dan f(x). Pada x = 2 keluarannya adalah 5. Setiap masukan mempunyai tepat satu titik pada garis, yang menjadikan aturan tersebut berfungsi."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Segitiga siku-siku dengan kaki 3 dan 4 serta sisi miring 5. Berdiri pada sudut yang diberi tanda, sisi yang berhadapan adalah 3 dan sisi yang berdekatan adalah 4. Garis singgung sudut tersebut adalah 3/4."
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "Dua grafik sinus dan kosinus sudut yang sama. Mereka melintasi tempat sinθ = cosθ. Itu terjadi pada 45° di kuadran pertama. Persimpangan adalah sudut dimana kedua nilai sama besar. Ada satu penyeberangan di setiap putaran 360°."
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "Tali busur AB dengan dua jari-jari ke A dan B. Sudut di pusat O ditandai 2θ. Sudut di C, pada busur yang sama, ditandai dengan θ. Sudut tengahnya dua kali sudut tepinya."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Dua sisi yang lebih pendek adalah 3 dan 4. Sisi miring adalah sisi yang berhadapan dengan sudut siku-siku, dan 3² + 4² = 5², jadi panjangnya adalah 5. Gambar tersebut menandai sisi yang tidak diketahui daripada mencetak jawabannya."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"paralel"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"lintang"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "Sebuah garis memotong dua garis sejajar. Kedua sudut yang ditandai berada pada sudut yang sama pada setiap persimpangan, jadi keduanya adalah 45°. Sudut-sudut yang sama besar seperti ini merupakan bukti bahwa garis-garis tersebut tetap sejajar."
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "Persegi panjang berukuran 5 kali 3 mempunyai luas 15 satuan persegi, yang diperoleh dengan mengalikan baris dan kolomnya; kelilingnya adalah 5 + 3 + 5 + 3 = 16 satuan. Luas menghitung permukaan, keliling mengukur tepi, dan gambar memberi label keduanya."
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15 cm"},{"from":[4,0],"to":[4,3],"label":"15 cm"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15 cm"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "Sebuah balok yang ketiga rusuknya diberi tanda 4 cm, 2 cm, dan 3 cm. Mengalikannya menghasilkan 4 × 2 × 3 = 24 cm³, jumlah kubus 1 cm yang mengisinya. Hitungannya adalah ruang di dalam kotak."
  },
};

export function indonesianPlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return INDONESIAN_PLAN_FIGURES[conceptId] ?? figure;
}
