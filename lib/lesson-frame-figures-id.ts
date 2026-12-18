import type { FrameFigure } from "./lesson-frame-figures";

/** Indonesian frame drawings for the 24 Indonesian draft lessons. Labels and
 *  screen-reader descriptions use school Indonesian terms from the lesson set;
 *  geometry, weights and numbers match the English and Amharic frames exactly.
 *  Labels stay short so they fit inside a 320 px frame. */
export const INDONESIAN_FRAME_FIGURES: Record<string, FrameFigure> = {
  "place-value": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "ratusan",
          "value": "400",
          "weight": 1
        },
        {
          "label": "puluhan",
          "value": "50",
          "weight": 0.125
        },
        {
          "label": "satuan",
          "value": "2",
          "weight": 0.04
        }
      ]
    },
    "description": "Bilangan 452 diuraikan menurut nilai tempatnya. Ratusan berisi 400, puluhan berisi 50, dan satuan berisi 2. Setiap kolom bernilai sepuluh kali kolom di kanannya, sehingga 400 + 50 + 2 = 452."
  },
  "multiplication": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3 × 4",
          "value": "12",
          "weight": 0.6
        },
        {
          "label": "5 × 4",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Dua susunan yang sama-sama memakai baris berisi 4. Tiga baris berisi 4 menghasilkan 12. Lima baris berisi 4 menghasilkan 20. Setiap baris tambahan menambah 4 pada hasil kali."
  },
  "negatives": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "awal",
          "value": "5",
          "weight": 0.625
        },
        {
          "label": "hasil",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "5 − (−3) berarti bergerak dari 5 tiga langkah ke kanan, sehingga berhenti di 8. Mengurangi bilangan negatif sama dengan menambah nilainya: 5 + 3 = 8. Batang menunjukkan nilai awal dan hasil."
  },
  "fractions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3/4",
          "value": "9/12",
          "weight": 0.75
        },
        {
          "label": "2/3",
          "value": "8/12",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "Bandingkan 3/4 dengan 2/3 dalam perdua belas. 3/4 = 9/12 dan 2/3 = 8/12. Karena 9/12 lebih besar dari 8/12, 3/4 lebih besar."
  },
  "fraction-ops": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "1/6",
        "1/6",
        "1/6",
        "1/6"
      ],
      "weights": [
        1,
        1,
        1,
        1
      ],
      "total": "2/3"
    },
    "description": "2/3 dibagi 1/6 menanyakan berapa banyak seperenam dalam 2/3. Batang membagi 2/3 menjadi empat bagian sama besar berukuran 1/6. Empat kali 1/6 = 4/6 = 2/3, jadi jawabannya 4."
  },
  "factors-primes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "24",
          "value": "8",
          "weight": 0.8888888888888888
        },
        {
          "label": "36",
          "value": "9",
          "weight": 1
        }
      ]
    },
    "description": "Batang menunjukkan banyak faktor dari 24 dan 36. 24 punya 8 faktor dan 36 punya 9 faktor. Faktorisasi primanya 24 = 2³ × 3 dan 36 = 2² × 3². FPB = 2² × 3 = 12 dan KPK = 2³ × 3² = 72."
  },
  "decimals": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "pertama",
          "value": "0.45",
          "weight": 0.9
        },
        {
          "label": "kedua",
          "value": "0.50",
          "weight": 1
        }
      ]
    },
    "description": "Bandingkan 0.45 dengan 0.5. Tulis 0.5 sebagai 0.50 agar keduanya punya dua angka desimal. 0.45 adalah 4 persepuluhan dan 5 perseratusan; 0.50 adalah 5 persepuluhan dan 0 perseratusan. Karena 50 lebih besar dari 45 pada perseratusan, 0.5 lebih besar. Batang menunjukkan keduanya sesuai skala."
  },
  "percentages": {
    "spec": {
      "kind": "price-cards",
      "cards": [
        {
          "price": "£40",
          "reduced": "£34"
        },
        {
          "price": "£400",
          "reduced": "£340"
        }
      ]
    },
    "description": "Dua harga berdampingan. £40 menjadi £34, dan £400 menjadi £340. Potongannya adalah bagian yang sama dari setiap harga. Harga awalnya tidak sama."
  },
  "order-ops": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "seperti ditulis",
          "value": "14",
          "weight": 0.7
        },
        {
          "label": "kurung",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Pada 2 + 3 × 4, perkalian dikerjakan sebelum penjumlahan. Jadi 3 × 4 = 12 dan 2 + 12 = 14. Tanda kurung mengubah urutan: (2 + 3) × 4 = 5 × 4 = 20. Batang menunjukkan kedua hasil sesuai skala."
  },
  "indices-intro": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2⁹",
          "value": "512",
          "weight": 0.5
        },
        {
          "label": "2¹⁰",
          "value": "1024",
          "weight": 1
        }
      ]
    },
    "description": "Dua bilangan berpangkat dengan basis 2. 2⁹ = 512 dan 2¹⁰ = 1024. Setiap kenaikan satu pada indeks menggandakan nilai, karena 2 × 512 = 1024. Indeks menghitung banyak salinan basis, jadi 2¹⁰ berarti sepuluh faktor 2."
  },
  "algebra-expressions": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "4"
      ],
      "weights": [
        3,
        1
      ],
      "total": "3x + 4"
    },
    "description": "Satu batang dibagi menjadi dua bagian, 3x dan 4. Seluruh batang adalah 3x + 4, sehingga 4 adalah bagian dari panjang dan tidak bisa dihilangkan."
  },
  "algebra-expand": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8x − 20",
          "value": "20",
          "weight": 0.5714285714285714
        },
        {
          "label": "8x − 5",
          "value": "35",
          "weight": 1
        }
      ]
    },
    "description": "Uji penjabaran 4(2x − 5) pada x = 5. Bentuk benar 8x − 20 memberi 40 − 20 = 20. Bentuk salah 8x − 5 memberi 40 − 5 = 35. Hanya 8x − 20 yang sama dengan 4 kali 5, yaitu 20."
  },
  "linear-equations": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "5"
      ],
      "weights": [
        15,
        5
      ],
      "total": "20"
    },
    "description": "Satu batang untuk persamaan 3x + 5 = 20. Seluruh batang adalah 20. Satu bagian adalah 5, jadi sisanya, 3x, adalah 20 − 5 = 15. Bagi 15 dengan 3 untuk mendapat x = 5."
  },
  "coordinates": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 3",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "y = 4",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Titik (3, 4). Koordinat x adalah 3, jadi bergerak 3 satuan ke kanan. Koordinat y adalah 4, jadi bergerak 4 satuan ke atas. Menukar kedua angka memberi (4, 3): 4 ke kanan dan 3 ke atas, yaitu titik yang berbeda."
  },
  "straight-lines": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "ubah y",
          "value": "8",
          "weight": 1
        },
        {
          "label": "ubah x",
          "value": "4",
          "weight": 0.5
        }
      ]
    },
    "description": "Garis melalui (2, 5) dan (6, 13). Perubahan y adalah 13 − 5 = 8. Perubahan x adalah 6 − 2 = 4. Gradien adalah perubahan y dibagi perubahan x: 8 ÷ 4 = 2."
  },
  "quadratics": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2x",
        "3x"
      ],
      "weights": [
        2,
        3
      ],
      "total": "5x"
    },
    "description": "Suku tengah dari (x + 2)(x + 3) adalah 5x. Suku itu berasal dari x × 3 = 3x dan 2 × x = 2x. Batang membagi 5x menjadi 2x dan 3x, dan 2 + 3 = 5. Konstanta 6 adalah 2 × 3."
  },
  "surds": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "√36",
          "value": "6",
          "weight": 0.7071067811865476
        },
        {
          "label": "√72",
          "value": "6√2",
          "weight": 1
        }
      ]
    },
    "description": "Dua bentuk akar. √36 = 6. √72 = 6√2, karena 72 = 36 × 2. √72 kira-kira 8.49, jadi batangnya lebih panjang. Enam dibagi 8.49 kira-kira 0.707, yaitu 1/√2."
  },
  "completing-square": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "3x"
      ],
      "weights": [
        3,
        3
      ],
      "total": "6x"
    },
    "description": "Suku tengah dari (x + 3)² adalah 6x. Suku itu terbagi menjadi 3x dan 3x, satu dari setiap kurung. 3x + 3x = 6x. Konstantanya 3 × 3 = 9, jadi (x + 3)² = x² + 6x + 9."
  },
  "electricity-circuits": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "12 V",
          "value": "3 A",
          "weight": 1
        },
        {
          "label": "6 V",
          "value": "1.5 A",
          "weight": 0.5
        }
      ]
    },
    "description": "Sebuah resistor 4 ohm. Dengan sumber 12 volt, arusnya 12 ÷ 4 = 3 ampere. Dengan sumber 6 volt, arusnya 6 ÷ 4 = 1.5 ampere. Menggandakan tegangan menggandakan arus."
  },
  "moles-calcs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8.0 g",
          "value": "0.20 mol",
          "weight": 0.8
        },
        {
          "label": "10.0 g",
          "value": "0.25 mol",
          "weight": 1
        }
      ]
    },
    "description": "Massa rumus relatif natrium hidroksida, NaOH, adalah 40. Satu mol NaOH bermassa 40 g. Jadi 8.0 g adalah 8.0 ÷ 40 = 0.20 mol, dan 10.0 g adalah 10.0 ÷ 40 = 0.25 mol. Batang menunjukkan kedua massa sesuai skala."
  },
  "equations-stoich": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "H₂",
          "value": "2 mol",
          "weight": 0.66
        },
        {
          "label": "O₂",
          "value": "1 mol",
          "weight": 0.33
        },
        {
          "label": "H₂O",
          "value": "2 mol",
          "weight": 0.66
        }
      ]
    },
    "description": "Perbandingan 2H₂ + O₂ → 2H₂O. Dua mol hidrogen membutuhkan 1 mol oksigen dan menghasilkan 2 mol air. Koefisien adalah perbandingan jumlahnya."
  },
  "energy-changes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "diputus",
          "value": "679",
          "weight": 0.7858796296296297
        },
        {
          "label": "dibentuk",
          "value": "864",
          "weight": 1
        }
      ]
    },
    "description": "Energi ikatan untuk H₂ + Cl₂ → 2HCl, dalam kJ per mol. Ikatan diputus: 436 + 243 = 679. Ikatan dibentuk: 2 × 432 = 864. Lebih banyak energi dilepaskan daripada diserap, jadi ΔH = 679 − 864 = −185 kJ per mol."
  },
  "cells": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 cm",
          "value": "6 : 1",
          "weight": 1
        },
        {
          "label": "2 cm",
          "value": "3 : 1",
          "weight": 0.5
        }
      ]
    },
    "description": "Dua kubus dan perbandingan luas permukaan dengan volumenya. Kubus bersisi 1 cm punya luas permukaan 6 cm² dan volume 1 cm³, perbandingan 6 : 1. Kubus bersisi 2 cm punya luas 24 cm² dan volume 8 cm³, perbandingan 3 : 1. Kubus yang lebih besar punya luas permukaan lebih kecil untuk setiap satuan volume."
  },
  "photosynthesis": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "redup",
          "value": "lambat",
          "weight": 0.3
        },
        {
          "label": "terang",
          "value": "cepat",
          "weight": 0.7
        },
        {
          "label": "sangat terang",
          "value": "tetap",
          "weight": 0.7
        }
      ]
    },
    "description": "Laju fotosintesis terhadap kecerahan cahaya. Awalnya laju naik, lalu berhenti naik: faktor lain, seperti karbon dioksida atau suhu, kini menjadi faktor pembatas."
  }
};
