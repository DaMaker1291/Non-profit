import { c, q } from "../taught";
import type { TaughtLesson } from "../taught";

export const INDONESIAN_TAUGHT_10: Record<string, TaughtLesson> = {
  "electricity-circuits": {
    "hook": "dua bola lampu yang identik satu baterai pasang satu per satu keduanya terlihat redup sekarang pasang dua sisi berikan setiap bola lampu itu sendiri jalan kembali ke baterai keduanya terlihat seterang satu bola lampu saja",
    "why": "Lampu tidak berubah. baterai tidak berubah. jadi perbedaan harus ada di setiap bola lampu. sirkuit adalah sebuah cerita energi yang diceritakan dalam dua mata uang. arus yang tidak pernah habis. energi per muatan diserahkan, dan digunakan. tetap terpisah, dan topik ini sederhana.",
    "sections": [
      {
        "heading": "Saat ini adalah biaya yang lewat, tidak biaya digunakan",
        "paragraphs": [
          "sirkuit adalah jalur tertutup untuk muatan arus adalah tingkat yang melewati titik kita mengukurnya dalam amper satu amper adalah satu coulomb setiap detik",
          "Sebuah coulomb adalah jumlah besar biaya. Charge tidak pernah dibuat dan tidak pernah hilang. jadi dalam satu lingkaran, muatan yang sama melewati setiap titik. arus adalah sama sebelum bola lampu sebagai setelah itu.",
          "Sebuah bola lampu tidak menggunakan arus. Ia mengambil energi dari muatan yang melewati. itulah mengapa sebuah amperemeter membaca yang sama di mana saja dalam lingkaran seri.",
          "Ammeter adalah meteran yang mengukur arus. Kedua sisi komponen bukan sebelumnya dan setelahnya. Jika saat ini digunakan, muatan akan menumpuk di dalam bola lampu."
        ],
        "keyTerms": [
          "muatan",
          "ampere",
          "amperemeter"
        ],
        "question": "Bola lampu berada dalam lingkaran seri.",
        "choices": [
          {
            "text": "Hal ini sama",
            "correct": true,
            "why": "Biayanya dikucilkan, jadi muatan yang sama melewati setiap titik dalam rangkaian lingkaran."
          },
          {
            "text": "Ini lebih kecil, karena bola lampu menggunakan beberapa up",
            "correct": false,
            "why": "Lampu mentransfer energi, bukan biaya."
          },
          {
            "text": "Ini lebih besar, karena bola lampu menambahkan muatan",
            "correct": false,
            "why": "Lampu tidak menciptakan muatan; muatan ditampung."
          },
          {
            "text": "Ini adalah nol setelah bola lampu",
            "correct": false,
            "why": "Lingkaran ditutup, sehingga arus terus setelah bola lampu."
          }
        ],
        "why": "Biaya terus dipertahankan, sehingga arus adalah sama semua putaran putaran serangkaian.",
        "rule": "Arus adalah tingkat aliran muatan, dan muatan tidak pernah digunakan dalam sirkuit.",
        "quickGo": {
          "prompt": "Apa yang harus dilakukan dengan lampu yang melewati itu?",
          "choices": [
            {
              "text": "Energi",
              "correct": true,
              "why": "Lampu mentransfer energi dari muatan ke cahaya dan panas."
            },
            {
              "text": "Serang!",
              "correct": false,
              "why": "Biaya tidak digunakan; muatan yang sama terus putaran loop."
            },
            {
              "text": "Kini",
              "correct": false,
              "why": "Saat ini adalah tingkat aliran muatan dan tetap sama dalam seri."
            },
            {
              "text": "Perlawanan",
              "correct": false,
              "why": "Perlawanan adalah properti bohlam, bukan sesuatu biaya menyerah."
            }
          ],
          "why": "Biaya terus dipertahankan, sehingga arus adalah sama semua putaran putaran serangkaian."
        }
      },
      {
        "heading": "Perbedaan potensial adalah energi per muatan, dan itu adalah apa yang akan dibagi",
        "paragraphs": [
          "baterai memberikan setiap coulomb sejumlah energi tertentu. sebagai muatan melewati komponen, beberapa energi daun sebagai cahaya dan panas. perbedaan potensial di komponen itu menghitung energi.",
          "energi yang ditransfer untuk setiap coulomb yang berlalu unitnya adalah volt. satu volt adalah satu joule per coulomb. jadi jumlah dan unitnya adalah bagian dari jawabannya.",
          "Dalam lingkaran seri, muatan melewati setiap komponen pada gilirannya energi per coulomb diberikan dalam tahap sehingga perbedaan potensial ditambahkan ke tegangan pasokan.",
          "Setiap cabang mendapat seluruh energi per coulomb. setiap cabang memiliki tegangan pasokan penuh. karena muatannya memiliki lebih dari satu rute.",
          "Sebuah voltmeter mengukur perbedaan potensial. Hal ini terhubung di komponen, tidak sejalan dengan itu."
        ],
        "keyTerms": [
          "perbedaan potensial",
          "volt",
          "voltmeter"
        ],
        "question": "Dua bola lampu identik adalah dalam seri di seluruh 12 V Apa perbedaan potensial di setiap bola lampu?",
        "choices": [
          {
            "text": "6 V",
            "correct": true,
            "why": "Tegangan pasokan dibagi sama, sehingga setiap bola lampu mendapat 12 ÷ 2 = 6 V."
          },
          {
            "text": "12 V",
            "correct": false,
            "why": "Dalam seri tegangan dibagikan; setiap bola lampu tidak mendapatkan pasokan penuh."
          },
          {
            "text": "24 V",
            "correct": false,
            "why": "Tegangan menambah pasokan, sehingga masing-masing lebih kecil dari 12 V, tidak lebih besar."
          },
          {
            "text": "0 V",
            "correct": false,
            "why": "Kedua bola lampu berada di seberang pasokan dan masing-masing mengambil beberapa tegangan."
          }
        ],
        "why": "Dalam seri perbedaan potensial menambah tegangan pasokan.",
        "rule": "Perbedaan potensialnya adalah energi per coulomb; dalam seri, bersama, dan secara paralel setiap cabang memperoleh pasokan penuh.",
        "quickGo": {
          "prompt": "Dua bola lampu sejajar di a 6 V Apa perbedaan potensial di setiap bola lampu?",
          "choices": [
            {
              "text": "6 V",
              "correct": true,
              "why": "Setiap cabang paralel berada lurus di seluruh pasokan, sehingga masing-masing mendapat penuh 6 V."
            },
            {
              "text": "3 V",
              "correct": false,
              "why": "Itu akan benar dalam seri dengan bola lampu identik, tidak secara paralel."
            },
            {
              "text": "12 V",
              "correct": false,
              "why": "Cabang - cabang paralel tidak menambahkan tegangan; masing - masing mendapat tegangan pasokan."
            },
            {
              "text": "0 V",
              "correct": false,
              "why": "Setiap cabang terhubung di seluruh pasokan."
            }
          ],
          "why": "Dalam seri perbedaan potensial menambah tegangan pasokan."
        }
      },
      {
        "heading": "Perlawanan adalah oposisi yang menetapkan saat",
        "paragraphs": [
          "Resistance mengukur seberapa banyak komponen menentang arus. unitnya adalah ohm. untuk sebuah komponen pada suhu yang stabil, arusnya proporsional terhadap perbedaan potensial.",
          "Proportional berarti satu ganda ketika yang lain ganda. konstanta dalam link itu adalah hambatan. jadi potensi perbedaan sama dengan hambatan saat ini.",
          "Resistance dibagi oleh saat ini tegangan saat ini dibagi dengan hambatan.",
          "Aturan itu mengasumsikan suhu tetap sama. filament bola lampu panas menyala. hambatannya meningkat karena panas. jadi grafik arusnya melawan kurva tegangan. garadalah ini tidak lurus.",
          "Menamakan asumsi adalah bagian dari menggunakan persamaan dengan jujur beberapa komponen mematahkan asumsi dengan sengaja sebuah termistor mengubah hambatan dengan suhu sebuah dioda memungkinkan hanya melewati satu cara"
        ],
        "keyTerms": [
          "hambatan",
          "ohm",
          "dioda"
        ],
        "question": "A 12 V menyuplai kandar 3 A Melalui resistor.",
        "choices": [
          {
            "text": "4 Ω",
            "correct": true,
            "why": "R = V ÷ I = 12 V ÷ 3 A = 4 Ω."
          },
          {
            "text": "36 Ω",
            "correct": false,
            "why": "Kalikan hanya jika Anda ingin tegangan dari saat ini dan hambatan; di sini membagi."
          },
          {
            "text": "0.25 Ω",
            "correct": false,
            "why": "Yang membagi arus dengan tegangan, cara yang salah."
          },
          {
            "text": "4 V",
            "correct": false,
            "why": "Perlawanan diukur dalam ohms, tidak volt."
          }
        ],
        "why": "Rerange V = I R ke R = V ÷ I.",
        "rule": "V = I R memegang komponen pada suhu konstan, dan hambatan diukur dalam ohm.",
        "quickGo": {
          "prompt": "Mengapa bola lampu filamen saat ini kurva grafikvoltage?",
          "choices": [
            {
              "text": "Perlawanannya meningkat saat memanas",
              "correct": true,
              "why": "Filamennya semakin panas, sehingga daya tahannya meningkat dan grafiknya bukan garadalah lurus."
            },
            {
              "text": "Its perlawanan tetap konstan",
              "correct": false,
              "why": "Sebuah perlawanan konstan akan memberikan garadalah lurus melalui asal."
            },
            {
              "text": "Tegangannya selalu nol",
              "correct": false,
              "why": "Lampu memiliki tegangan di atasnya, kurva karena pemanas."
            },
            {
              "text": "Hal ini berhenti mematuhi biaya konservasi",
              "correct": false,
              "why": "Biaya masih dipertahankan; hanya konstan-suhu asumsi gagal."
            }
          ],
          "why": "Rerange V = I R ke R = V ÷ I."
        },
        "formula": {
          "notation": "V = I R",
          "meaning": "V adalah perbedaan potensial pada volt, saya saat ini dalam amperes, dan R adalah hambatan dalam ohms.",
          "example": "A 12 V menyuplai drive 3 A Melalui resistor memberikan R = 12 ÷ 3 = 4 Ω."
        }
      },
      {
        "heading": "Seri dan paralel adalah konsekuensi, bukan konvensi",
        "paragraphs": [
          "Dalam seri ada satu jalan. arus tidak memiliki tempat lain untuk pergi. jadi sama saja dengan putaran putaran. perlawanan ditambahkan, karena muatan didorong melalui setiap hambatan pada gilirannya.",
          "Pada paralel ada beberapa jalur. Arus terbelah di antaranya. Total hambatan jatuh. Jalur baru membuat muatan mengalir lebih mudah. Sirkuit paralel menarik lebih banyak arus dari pasokan yang sama.",
          "Kedua aturan berasal dari dua fakta yang sama.",
          "Seorang pelajar yang dapat memperoleh aturan dapat memulai pertanyaan baru. pertanyaan itu mungkin adalah salah satu yang belum pernah mereka lihat. seorang pelajar yang mengingat 'seeries menambahkan' tidak ada yang bisa mundur. sirkuit kombinasi membutuhkan kedua aturan sekaligus."
        ],
        "keyTerms": [
          "seri",
          "paralel"
        ],
        "question": "Dua 6 resistor adalah dalam seri melintasi 12 V Suplai.",
        "choices": [
          {
            "text": "1 A",
            "correct": true,
            "why": "Total hambatan = 6 + 6 = 12 Ω; I = V ÷ R = 12 ÷ 12 = 1 A."
          },
          {
            "text": "2 A",
            "correct": false,
            "why": "Itu hanya memakai satu resistor 6 Ω, bukan total 12 Ω."
          },
          {
            "text": "0.5 A",
            "correct": false,
            "why": "Itu memakai 24 Ω, padahal hambatan seri berjumlah 12 Ω."
          },
          {
            "text": "12 A",
            "correct": false,
            "why": "Membagi 12 V oleh 12 Jangan tinggalkan tegangannya seperti arus."
          }
        ],
        "why": "Dalam seri, perlawanan ditambahkan, kemudian gunakan I = V ÷ R.",
        "rule": "Dalam seri arus adalah sama dan hambatan ditambahkan; dalam tegangan paralel adalah sama dan arus ditambahkan.",
        "quickGo": {
          "prompt": "Dua bohlam 3 Ω dipasang paralel pada sumber 6 V. Berapa arus total dari sumber?",
          "choices": [
            {
              "text": "4 A",
              "correct": true,
              "why": "Setiap cabang mengambil 6 ÷ 3 = 2 A, jadi totalnya adalah 2 + 2 = 4 A."
            },
            {
              "text": "1 A",
              "correct": false,
              "why": "Yang menggunakan perlawanan total 6 Tapi perlawanan paralel lebih rendah."
            },
            {
              "text": "2 A",
              "correct": false,
              "why": "Itu adalah arus dalam satu cabang, bukan total."
            },
            {
              "text": "12 A",
              "correct": false,
              "why": "Bagi setiap cabang tegangan oleh daya tahannya sebelum menambahkan."
            }
          ],
          "why": "Dalam seri, perlawanan ditambahkan, kemudian gunakan I = V ÷ R."
        }
      }
    ],
    "summary": [
      "Bisa kau jelaskan kenapa arusnya tidak digunakan dalam bohlam?",
      "Bisa kau jelaskan apa kemungkinan perbedaan langkah?",
      "Bisa kau pakai V? = I R dan nama asumsinya?",
      "Bisakah kau mengerjakan rangkaian arus paralel dan tegangan?"
    ]
  },
  "moles-calcs": {
    "hook": "Anda tidak dapat menghitung 6.02 × 10²³ partikel satu per satu. Anda dapat menimbang sebuah contoh. mol bergabung dengan dua aksi tersebut. ini adalah jumlah partikel tetap. massa satu mol dalam satu gram sama dengan massa rumus relatif dari substansi. massa itu adalah massa molar, dalam gram per mol. jadi ahli kimia dapat mengubah pembacaan pada keseimbangan menjadi hitungan partikel, kemudian mengubah jumlah kembali menjadi massa hasil kali.",
    "why": "Setiap perhitungan kimia membuat langkah yang sama. mendapatkan jumlah mol terlebih dahulu. kemudian gunakan rasio. massa, volume solusi dan persamaan yang seimbang tidak dapat dibandingkan dengan mereka. mol memberi mereka satu unit umum. ia juga memutuskan apa reaksi dapat membuat: reaktif yang keluar pertama cap hasil kali.",
    "sections": [
      {
        "heading": "mol adalah hitungan yang dapat ditimbang",
        "paragraphs": [
          "Ada banyak sekali bahan yang tersimpan di dalamnya. 6.02 × 10²³ partikel. angka itu adalah konstanta Avogadro. mol bukan massa atau volume; itu adalah hitungan.",
          "Massa satu mol dalam gram sama dengan massa rumus relatif. carbon-12 adalah 12 g, satu mol air adalah tentang 18 g, dan satu mol natrium hidroksida adalah 40 Setiap sampel memiliki jumlah yang sama dari unit formula.",
          "Massa formula relatif, Mr, ditemukan dengan menambahkan massa atom relatif setiap atom dalam formula. = 23 + 16 + 1 = 40. Untuk CO₂, Tuan = 12 + 2 × 16 = 44. Massa molar M adalah massa dari satu mol di g/mol, dan n = m ÷ M."
        ],
        "keyTerms": [
          "mol",
          "konstanta Avogadro",
          "massa rumus relatif"
        ],
        "question": "Apa massa geraham CO₂? (C = 12, O = 16)",
        "choices": [
          {
            "text": "44 g/mol",
            "correct": true,
            "why": "Tuan = 12 + 2 × 16 = 44. Massa molar memiliki bilangan yang sama tetapi unit g/mol."
          },
          {
            "text": "12 g/mol",
            "correct": false,
            "why": "12 hanya merupakan kontribusi karbon. 12 + 32 = 44."
          },
          {
            "text": "32 g/mol",
            "correct": false,
            "why": "32 hanya dua atom oksigen. 12 + 32 = 44."
          },
          {
            "text": "28 g/mol",
            "correct": false,
            "why": "28 karbon dioksida memiliki dua oksigen: 44."
          }
        ],
        "why": "Tuan = 12 + 2 × 16 = 44. Massa molar memiliki bilangan yang sama tetapi unit g/mol.",
        "rule": "Satu mol 6.02 × 10²³ partikel, dan massa dalam gram sama dengan massa rumus relatif; n = m ÷ M.",
        "quickGo": {
          "prompt": "Berapa banyak mol yang ada di 10.0 g dari CaCO₃? (M = 100 g/mol)",
          "choices": [
            {
              "text": "0.100 mol",
              "correct": true,
              "why": "n = m ÷ M = 10.0 ÷ 100 = 0.100 mol."
            },
            {
              "text": "0.0100 mol",
              "correct": false,
              "why": "Yang membagi dengan 1000 bukan 100. n = 10.0 ÷ 100 = 0.100 mol."
            },
            {
              "text": "1.00 mol",
              "correct": false,
              "why": "Salah satu mol CaCO₃ adalah 100 g. 10.0 g adalah sepersepuluh dari itu, 0.100 mol."
            },
            {
              "text": "10.0 mol",
              "correct": false,
              "why": "Yang memperlakukan gram sebagai mol. 100 g/mol: 0.100 mol."
            }
          ],
          "why": "Tuan = 12 + 2 × 16 = 44. Massa molar memiliki bilangan yang sama tetapi unit g/mol."
        },
        "formula": {
          "notation": "n = m ÷ M",
          "meaning": "n adalah mol, m massa dalam gram dan M adalah massa molar di g/mol. Massa formula relatif Mr tidak memiliki unit; M memiliki unit g/mol.",
          "example": "Naoh: 8.0 g ÷ 40 g/mol = 0.20 Molly, aku harus pergi. 0.20 mol × 40 g/mol = 8.0 g."
        }
      },
      {
        "heading": "Bekerja dalam mol, kemudian mengkonversi kembali ke unit diminta untuk",
        "paragraphs": [
          "Kebanyakan pertanyaan memberikan satu kuantitas dan meminta yang lain. kemudian gunakan link kimia. kemudian ubah jawaban ke unit yang diminta.",
          "Ambil 8.0 g natrium hidroksida. = 40, Jadi massa molar M = 40 g/mol. Kemudian = 8.0 ÷ 40 = 0.20 Kembali ke arah lain: m = 0.20 × 40 = 8.0 g. Langkah mundur adalah cek.",
          "Sebuah pertanyaan solusi memberikan konsentrasi dan volume bukan massa. Konsentrasi adalah jumlah zat terlarut dalam satu sumbu kubik solusi, dalam mol/dm³. Satu sumbu kubik adalah 1000 cm³, Jadi bagilah volumenya. cm³ oleh 1000 pertama. lalu gunakan n = c × V."
        ],
        "keyTerms": [
          "konsentrasi",
          "massa molar"
        ],
        "question": "Berapa jumlah yang masuk 25.0 cm³ dari 0.100 mol/dm³ natrium hidroksida?",
        "choices": [
          {
            "text": "0.00250 mol",
            "correct": true,
            "why": "V = 25.0 ÷ 1000 = 0.0250 dm³. Kemudian = c × V = 0.100 × 0.0250 = 0.00250 mol."
          },
          {
            "text": "2.50 mol",
            "correct": false,
            "why": "Yang menggunakan 25 dm³ bukan 0.0250 dm³. Membagi cm³ oleh 1000 pertama. = 0.00250 mol."
          },
          {
            "text": "0.250 mol",
            "correct": false,
            "why": "Yang membagi dengan 100 bukan 1000. 25.0 cm³ adalah 0.0250 dm³, jadi n = 0.00250 mol."
          },
          {
            "text": "0.0250 mol",
            "correct": false,
            "why": "0.0250 adalah volume dalam dm³, bukan jumlah. 0.100 mol/dm³ untuk mendapatkan 0.00250 mol."
          }
        ],
        "why": "V = 25.0 ÷ 1000 = 0.0250 dm³. Kemudian = c × V = 0.100 × 0.0250 = 0.00250 mol.",
        "rule": "Ubah kuantitas yang diberikan ke mol pertama, kemudian menerapkan link kimia, kemudian mengkonversi ke unit yang diminta.",
        "quickGo": {
          "prompt": "Apa massa 0.250 mol CaCO₃? (M = 100 g/mol)",
          "choices": [
            {
              "text": "25.0 g",
              "correct": true,
              "why": "m = n × M = 0.250 × 100 = 25.0 g."
            },
            {
              "text": "0.00250 g",
              "correct": false,
              "why": "Yang membagi dengan 100 bukan mengalikan. m = 0.250 × 100 = 25.0 g."
            },
            {
              "text": "250 g",
              "correct": false,
              "why": "Itu adalah sepuluh kali terlalu besar. m = 0.250 × 100 = 25.0 g."
            },
            {
              "text": "100 g",
              "correct": false,
              "why": "100 g adalah satu mol. 0.250 mol adalah seperempat itu, 25.0 g."
            }
          ],
          "why": "V = 25.0 ÷ 1000 = 0.0250 dm³. Kemudian = c × V = 0.100 × 0.0250 = 0.00250 mol."
        },
        "formula": {
          "notation": "n = c × V",
          "meaning": "n adalah mol, c adalah konsentrasi dalam mol/dm³ dan V adalah volume dalam dm³. Ubah cm³ ke dm³ dengan membagi dengan 1000.",
          "example": "25.0 cm³ = 0.0250 dm³. 0.100 mol/dm³ × 0.0250 dm³ = 0.00250 mol."
        }
      },
      {
        "heading": "Persamaan seimbang memberikan perbandingan mol",
        "paragraphs": [
          "Koefisien persamaan setara memberikan perbandingan mol di mana partikel bereaksi. 2H₂ + O₂ → 2H₂O, dua mol hidrogen bereaksi dengan satu mol oksigen untuk membuat dua mol air.",
          "Koefisiennya bukan massa. H₂ memiliki massa tentang 4 g, dan satu mol O₂ memiliki massa tentang 32 g. Mengubah setiap massa menjadi mol pertama.",
          "Membakar propana adalah contoh lengkap. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Ambil 4.4 g propana, dengan M = 44 g/mol. Kemudian = 4.4 ÷ 44 = 0.10 mol. rasio memberikan 0.40 mol air. massanya 0.40 × 18 = 7.2 g."
        ],
        "keyTerms": [
          "perbandingan mol",
          "koefisien",
          "persamaan setara"
        ],
        "question": "Masuk C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, berapa banyak mol bentuk air dari 0.10 mol propana?",
        "choices": [
          {
            "text": "0.40 mol",
            "correct": true,
            "why": "Rasio mol adalah 1 Propana: 4 Air. 0.10 mol × 4 = 0.40 mol air."
          },
          {
            "text": "0.10 mol",
            "correct": false,
            "why": "Itu jumlah propana. 4 air untuk masing-masing 1 propana, jadi itu 0.40 mol."
          },
          {
            "text": "0.30 mol",
            "correct": false,
            "why": "Koefisien air adalah 4, tidak 3. 0.10 × 4 = 0.40 mol."
          },
          {
            "text": "0.020 mol",
            "correct": false,
            "why": "Yang membagi dengan rasio bukannya mengalikan. 0.10 × 4 = 0.40 mol."
          }
        ],
        "why": "Rasio mol adalah 1 Propana: 4 Air. 0.10 mol × 4 = 0.40 mol air.",
        "rule": "Gunakan koefisien persamaan setara sebagai perbandingan mol, tidak pernah sebagai rasio massa.",
        "quickGo": {
          "prompt": "Apa massa karbon dioksida bentuk dari 0.30 mol? = 44 g/mol)",
          "choices": [
            {
              "text": "13.2 g",
              "correct": true,
              "why": "m = n × M = 0.30 × 44 = 13.2 g."
            },
            {
              "text": "0.0068 g",
              "correct": false,
              "why": "Yang membagi dengan 44 bukan mengalikan. m = 0.30 × 44 = 13.2 g."
            },
            {
              "text": "1.32 g",
              "correct": false,
              "why": "Yang mengalikan oleh 4.4 bukan 44. m = 0.30 × 44 = 13.2 g."
            },
            {
              "text": "44 g",
              "correct": false,
              "why": "44 g adalah satu mol. 0.30 mol kurang dari satu mol, jadi massa adalah 13.2 g."
            }
          ],
          "why": "Rasio mol adalah 1 Propana: 4 Air. 0.10 mol × 4 = 0.40 mol air."
        },
        "formula": {
          "notation": "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
          "meaning": "Koefisien memberikan perbandingan mol: 1 mol propana: 5 mol oksigen: 3 mol karbon dioksida: 4 mol air.",
          "example": "4.4 g C₃H₈ ÷ 44 g/mol = 0.10 mol. 0.10 × 4 = 0.40 mol H₂O. 0.40 × 18 = 7.2 g."
        }
      },
      {
        "heading": "Batas reaktifnya akan habadalah lebih dulu.",
        "paragraphs": [
          "Reaktan seringkali tidak diberikan dalam rasio yang tepat. Salah satunya digunakan terlebih dahulu. Reaktan itu adalah batas reaktif. Ini akan menutup jumlah hasil kali. reaktif lainnya adalah kelebihan.",
          "Bagilah jumlah reaktif dengan koefisiennya tanda hasil bagi terkecil untuk mempereaksi pembatas. 2H₂ + O₂ → 2H₂O dengan 4.0 mol H₂ dan 1.0 mol O₂, hidrogen memberikan 4.0 ÷ 2 = 2.0 dan oksigen memberi 1.0 ÷ 1 = 1.0. Oksigen memiliki hasil bagi yang lebih kecil, sehingga membatasi reaksi.",
          "Produknya adalah 2.0 mol air, dan 2.0 mol hidrogen tersisa. Setelah anda memiliki batas reaktif, gunakan jumlah dengan rasio. Jangan gunakan jumlah yang berlebihan seolah-olah semua itu bereaksi."
        ],
        "keyTerms": [
          "pereaksi pembatas",
          "kelebihan",
          "hasil bagi"
        ],
        "question": "Masuk 2H₂ + O₂ → 2H₂O dengan 4.0 mol H₂ dan 1.0 mol O₂, reaktif apa yang membatasi?",
        "choices": [
          {
            "text": "Oksigen",
            "correct": true,
            "why": "Bagi setiap jumlah dengan koefisiennya: H₂ memberi 4.0 ÷ 2 = 2.0, O₂ memberi 1.0 ÷ 1 = 1.0. Hasil terkecil adalah oksigen, sehingga oksigen membatasi reaksi."
          },
          {
            "text": "Hidrogen",
            "correct": false,
            "why": "Hidrogen memberikan 4.0 ÷ 2 = 2.0 dan oksigen memberi 1.0 ÷ 1 = 1.0. Oksigen memiliki hasil bagi yang lebih kecil, sehingga oksigen membatasi."
          },
          {
            "text": "Air",
            "correct": false,
            "why": "Air adalah hasil kali, bukan reaktif, reaktan terbatas adalah oksigen."
          },
          {
            "text": "Baik adalah membatasi",
            "correct": false,
            "why": "Jumlah yang tidak dalam 2:1 Rasio oksigen habadalah lebih dulu, jadi membatasi."
          }
        ],
        "why": "Bagi setiap jumlah dengan koefisiennya: H₂ memberi 4.0 ÷ 2 = 2.0, O₂ memberi 1.0 ÷ 1 = 1.0. Hasil terkecil adalah oksigen, sehingga oksigen membatasi reaksi.",
        "rule": "Reaksi yang membatasi memiliki jumlah terkecil yang dibagi dengan koefisiennya, dan itu menutup hasil kalinya.",
        "quickGo": {
          "prompt": "Berapa banyak mol bentuk air dari 2.0 mol H₂ dan 2.0 mol O₂?",
          "choices": [
            {
              "text": "2.0 mol",
              "correct": true,
              "why": "H₂ memberi 2.0 ÷ 2 = 1.0 dan O₂ memberi 2.0 ÷ 1 = 2.0. Hidrogen membatasi rasio 2.0 ÷ 2 × 2 = 2.0 mol air."
            },
            {
              "text": "4.0 mol",
              "correct": false,
              "why": "Hidrogen membatasi: 2.0 mol H₂ membuat 2.0 mol H₂O."
            },
            {
              "text": "1.0 mol",
              "correct": false,
              "why": "Per air hanya menggunakan satu hidrogen. H₂ per O₂, memberikan 2.0 mol air."
            },
            {
              "text": "3.0 mol",
              "correct": false,
              "why": "Itu menambah reaktannya daripada mempereaksi pembatas. 2.0 mol H₂ memberi 2.0 mol air."
            }
          ],
          "why": "Bagi setiap jumlah dengan koefisiennya: H₂ memberi 4.0 ÷ 2 = 2.0, O₂ memberi 1.0 ÷ 1 = 1.0. Hasil terkecil adalah oksigen, sehingga oksigen membatasi reaksi."
        },
        "formula": {
          "notation": "membatasi = terkecil (mol ÷ koefisien)",
          "meaning": "Bagi setiap mol reaktif dengan koefisien dalam persamaan setara.",
          "example": "H₂: 4.0 ÷ 2 = 2.0; O₂: 1.0 ÷ 1 = 1.0. Oksigen membatasi."
        }
      },
      {
        "heading": "Periksa unit, besarnya dan perhitungan terbalik",
        "paragraphs": [
          "Tiga cek menangkap kesalahan terbesar. Pertama, unit: gram ÷ massa molar memberikan mol, konsentrasi × volume dalam dm³ memberikan mol, dan mol × massa molar memberikan gram kedua, ukuran: beberapa gram senyawa biasanya sebagian kecil dari mol ketiga, kebalikannya: kalikan jawabanmu kembali dan lihat apakah nilai awal kembali.",
          "Jaga konversi volume diluar rasio. Mengubah 25.0 cm³ ke 0.0250 dm³ adalah langkah pengukuran. menerapkan koefisien adalah langkah kimia.",
          "Putaran hanya di akhir, dan memberikan unit pertanyaan yang diminta. mol/dm³, a jawaban massal membutuhkan gram, dan jawaban jumlah membutuhkan mol. terakhir, tanyakan apakah jawabannya masuk akal kimia: reaksi tidak dapat membuat lebih banyak hasil kali daripada batas reaktif yang memungkinkan."
        ],
        "keyTerms": [
          "massa molar",
          "konsentrasi"
        ],
        "question": "Seorang siswa menghitung 0.0025 untuk jumlah mol tapi tidak menuladalah unit. mengapa unit dibutuhkan?",
        "choices": [
          {
            "text": "Tanpa unit, jumlah bisa massa, volume atau jumlah",
            "correct": true,
            "why": "Unit memberitahu Anda apa langkah-langkah angka. 0.0025 mol adalah jumlah, sementara 0.0025 g adalah massa dan 0.0025 dm³ adalah volume."
          },
          {
            "text": "Unit tidak peduli dalam kimia",
            "correct": false,
            "why": "Unit penting karena mereka menunjukkan berapa jumlah yang diukur. tanpa mereka, jumlahnya ambigu."
          },
          {
            "text": "Unit mengubah bilangan",
            "correct": false,
            "why": "Unit tidak mengubah bilangan; ini memberi label apa yang diukur oleh angka."
          },
          {
            "text": "Sebuah unit membuat jawaban rasio",
            "correct": false,
            "why": "Perbandingan tidak memiliki unit. dm³ adalah unit jumlah, massa dan volume."
          }
        ],
        "why": "Unit memberitahu Anda apa langkah-langkah angka. 0.0025 mol adalah jumlah, sementara 0.0025 g adalah massa dan 0.0025 dm³ adalah volume.",
        "rule": "Periksa unit, ukuran dan perhitungan terbalik, dan bulat hanya di akhir.",
        "quickGo": {
          "prompt": "Perhitungan mana yang diberikan mol dari massa?",
          "choices": [
            {
              "text": "Nenek ÷ massa molar",
              "correct": true,
              "why": "n = m ÷ Nenek dibagi gram per mol daun mol."
            },
            {
              "text": "Nenek × massa molar",
              "correct": false,
              "why": "Dibagi massa oleh massa molar."
            },
            {
              "text": "Tikus × massa molar",
              "correct": false,
              "why": "Itu memberikan massa dalam gram. untuk mendapatkan mol dari massa, dibagi dengan massa molar."
            },
            {
              "text": "Konsentrasi ÷ volume",
              "correct": false,
              "why": "Yang memberikan mol/dm⁶, Bukan mol. = konsentrasi × volume."
            }
          ],
          "why": "Unit memberitahu Anda apa langkah-langkah angka. 0.0025 mol adalah jumlah, sementara 0.0025 g adalah massa dan 0.0025 dm³ adalah volume."
        }
      }
    ],
    "summary": [
      "Bisakah kau ubah massa menjadi mol dan kembali?",
      "Dapatkah Anda mengubah konsentrasi dan volume ke mol?",
      "Dapatkah Anda menggunakan persamaan yang seimbang sebagai perbandingan mol dan menunjukkan bekerja?",
      "Dapatkah Anda mengenali batas reaktif?"
    ]
  }
};
