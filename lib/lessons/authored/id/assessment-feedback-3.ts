import type { IndonesianFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Indonesian item feedback, batch 3: proportion, rounding, algebra, functions, trigonometry and ecology. */
export const ID_ASSESSMENT_FEEDBACK_3: Record<string, IndonesianFeedbackPair> = {
  "proportion:a1": [
    "Pada perbandingan senilai rasionya tetap: k = 18 ÷ 6 = 3. Untuk x = 10, y = 3 × 10 = 30.",
    "Cari pengalinya dari pasangan yang diketahui: 18 ÷ 6 = 3. Jadi y = 3x, dan untuk x = 10, y = 30. Menambahkan selisih (10 − 6 = 4) pada 18 memberi 22, yang menganggap selisih tetap bukan rasio tetap.",
  ],
  "proportion:a3": [
    "Pada perbandingan berbalik nilai hasil kalinya tetap: k = 3 × 4 = 12. Untuk x = 6, y = 12 ÷ 6 = 2.",
    "Pada perbandingan berbalik nilai x × y tidak berubah: 3 × 4 = 12, jadi untuk x = 6, y = 12 ÷ 6 = 2. Menganggapnya senilai lalu menggandakan y menjadi 8 lupa bahwa saat x naik, y harus turun.",
  ],
  "rounding:a1": [
    "Pada dua angka desimal, 0,649 dibulatkan ke atas karena angka ketiga adalah 9: 0,65.",
    "Angka desimal ketiga adalah 9, lebih dari 5, jadi perseratusannya naik: 0,65. Menulis 0,6 hanya satu desimal; 0,64 salah membaca angka ketiga; 0,650 punya tiga desimal.",
  ],
  "standard-form:a1": [
    "Geser koma tujuh tempat untuk mendapat 8,2: 0,00000082 = 8,2 × 10⁻⁷.",
    "Angka penting pertamanya 8,2 dan koma bergeser 7 tempat, jadi pangkatnya −7. Pangkat positif menunjukkan bilangan besar; menghitung 8 tempat memberi pangkat yang salah.",
  ],
  "standard-form:a3": [
    "Kalikan koefisien (2,4 × 5 = 12) dan jumlahkan pangkat (10³ × 10⁴ = 10⁷). Lalu 12 × 10⁷ = 1,2 × 10⁸.",
    "Kalikan angkanya (12) dan jumlahkan pangkatnya (10⁷). Karena koefisien harus antara 1 dan 10, tulis ulang 12 × 10⁷ menjadi 1,2 × 10⁸. Membiarkan 12 × 10⁷ bukan notasi ilmiah; mengalikan pangkat bukan menjumlahkannya memberi 10¹².",
  ],
  "inequalities:a1": [
    "Bagi kedua ruas dengan −5 dan balik tandanya: −5x ≥ 20 menjadi x ≤ −4.",
    "Saat pertidaksamaan dibagi bilangan negatif, tandanya dibalik: −5x ≥ 20 menjadi x ≤ −4. Kalau ≥ dipertahankan, hasilnya x ≥ −4, tetapi coba x = −5: 25 ≥ 20 benar, jadi penyelesaiannya harus memuat bilangan di bawah −4.",
  ],
  "inequalities:a3": [
    "Selesaikan rantainya: kurangi 3 (−4 ≤ 2x < 6), bagi 2 (−2 ≤ x < 3). Bilangan bulat −2, −1, 0, 1, 2 memberi 5 nilai.",
    "Kerjakan ketiga bagian: −1 − 3 = −4 dan 9 − 3 = 6, jadi −4 ≤ 2x < 6 lalu −2 ≤ x < 3. Hitung bilangan bulat dari −2 sampai 3 tidak termasuk: 5 nilai. Memasukkan 3 atau mulai dari −1 memberi hitungan salah.",
  ],
  "simultaneous:a1": [
    "Jumlahkan kedua persamaan: y dan −y saling menghapus, tersisa 2x = 14, jadi x = 7. Dari x + y = 12, y = 5. Periksa: 7 + 5 = 12 dan 7 − 5 = 2.",
    "Menjumlahkan menghapus y karena +y dan −y saling meniadakan: 2x = 14 dan x = 7. Setelah disubstitusi, y = 5. Mengurangi menghapus x (2y = 10, y = 5) dan masih perlu substitusi; kesalahan tanda saat menghapus adalah kekeliruan umum.",
  ],
  "simultaneous:a3": [
    "Substitusi y = x + 2 ke 2x + y = 11: 3x + 2 = 11, jadi 3x = 9, x = 3 dan y = 5.",
    "Ganti y dengan x + 2 pada persamaan kedua: 2x + x + 2 = 11, jadi 3x = 9 dan x = 3. Lalu y = 3 + 2 = 5. Substitusi ke persamaan yang salah atau lupa angka 2 memberi x yang lain.",
  ],
  "sequences:a1": [
    "Substitusi n = 12 ke 5n − 2: 5 × 12 − 2 = 60 − 2 = 58.",
    "Suku ke-12 memakai n = 12, bukan n = 10: 5 × 12 − 2 = 58. Menghitung 5 × 10 − 2 memberi 48, yaitu suku ke-10.",
  ],
  "sequences:a3": [
    "Tiap suku setengah suku sebelumnya: rasio 1/2, jadi 10 × 1/2 = 5.",
    "Barisan ini geometri dengan rasio 1/2, bukan aritmetika: 80 → 40 → 20 → 10 selalu dibagi 2, jadi suku berikutnya 10 ÷ 2 = 5, bukan 0 (yang berasal dari mengurangi 10).",
  ],
  "sim-equations-quad:a1": [
    "Substitusi y = x + 6: x² − x − 6 = 0, atau (x − 3)(x + 2) = 0. x = 3 atau −2; garisnya memberi y = 9 dan 4: (3, 9) dan (−2, 4).",
    "Di titik potong kedua ungkapan memberi y yang sama: x + 6 = x², jadi x² − x − 6 = 0. Faktorkan menjadi (x − 3)(x + 2) untuk x = 3 dan −2, lalu pakai y = x + 6. Lupa memasangkan tiap x dengan y dari garis adalah kesalahan umum.",
  ],
  "sim-equations-quad:a3": [
    "Nilai y diambil dari garis y = x + 1: x = 1 memberi y = 2 dan x = 4 memberi y = 5, jadi (1, 2) dan (4, 5).",
    "Siswa menyalin x menjadi y. Substitusi tiap x ke y = x + 1: 1 + 1 = 2 dan 4 + 1 = 5, jadi (1, 2) dan (4, 5). Periksa juga titiknya pada kurva; (1, 1) tidak terletak pada garis.",
  ],
  "functions:a1": [
    "Ganti x dengan tiap nilai: f(3) = 4 × 3 − 1 = 11 dan f(−1) = 4 × (−1) − 1 = −5.",
    "Ganti x dengan nilai yang diminta: 4 × 3 − 1 = 11 dan 4 × (−1) − 1 = −5. Lupa bahwa 4 × (−1) negatif atau mengkuadratkan masukannya memberi nilai salah untuk f(−1).",
  ],
  "functions:a3": [
    "(a) Penyebut tidak boleh nol, jadi x ≠ 5. (b) Akar memerlukan bentuk tidak negatif: x + 3 ≥ 0, yaitu x ≥ −3.",
    "Untuk (a), selesaikan x − 5 = 0 untuk nilai yang dikecualikan x = 5. Untuk (b), isi akar harus minimal nol: x + 3 ≥ 0, jadi x ≥ −3. Menulis x ≤ −3 membalik pertidaksamaan; mengabaikan syarat membuat daerah asal tidak lengkap.",
  ],
  "trig-ratios:a1": [
    "Dengan hipotenusa 20 cm: depan = 20 × sin 28° ≈ 9,39 cm dan samping = 20 × cos 28° ≈ 17,66 cm.",
    "Pakai SOH dan CAH dengan hipotenusa: depan = 20 sin 28° ≈ 9,39 cm, samping = 20 cos 28° ≈ 17,66 cm. Menukar sinus dan kosinus atau memakai tangen tanpa hipotenusa memberi sisi yang salah; di sini sisi depan adalah yang terpendek.",
  ],
  "trig-ratios:a3": [
    "tan θ = depan ÷ samping = 9/40 = 0,225. Untuk sudutnya, pakai tangen invers dalam derajat: θ ≈ 12,68°.",
    "TOA memberi tan θ = 9/40 = 0,225. Tangen invers (tan⁻¹) dalam mode derajat mengubah angka itu menjadi sudut: θ ≈ 12,68°. Membagi 40 dengan 9 memberi 79,7° dan lupa inversnya menyisakan 0,225, yang bukan sudut.",
  ],
  "trig-identity:a1": [
    "cos²θ = 1 − sin²θ = 1 − 49/625 = 576/625, jadi cos θ = 24/25 (positif karena θ lancip). Lalu tan θ = sin θ ÷ cos θ = (7/25) ÷ (24/25) = 7/24.",
    "Pakai sin²θ + cos²θ = 1: cos²θ = 1 − 49/625 = 576/625, jadi cos θ = 24/25 untuk sudut lancip. Lalu tan θ = sin θ ÷ cos θ = 7/24. Kosinus negatif atau tan θ = 24/7 berasal dari kuadran yang salah atau membagi kosinus dengan sinus.",
  ],
  "trig-identity:a3": [
    "Sudut acuannya 60°. Kosinus negatif di kuadran kedua dan ketiga: θ = 180° − 60° = 120° atau θ = 180° + 60° = 240°.",
    "Cari sudut acuan dengan cos 60° = 1/2. Kosinus negatif di kuadran kedua dan ketiga, jadi θ = 180° − 60° = 120° dan θ = 180° + 60° = 240°. Memberi 60° atau 300° saja memakai tanda yang salah; hanya 120° melupakan penyelesaian kedua.",
  ],
  "circle-theorems:a1": [
    "Sudut pusat dua kali sudut keliling pada busur yang sama: 146° = 2 × ∠ACB, jadi ∠ACB = 73°.",
    "∠AOB (pusat) = 2 × ∠ACB (keliling), jadi bagi 146° dengan 2 untuk mendapat 73°. Menggandakan menjadi 292° memakai teorema terbalik; sudut kelilingnya yang lebih kecil.",
  ],
  "circle-theorems:a3": [
    "Sudut berhadapan pada segi empat tali busur berjumlah 180°: 4x + 2x + 30 = 180, jadi 6x = 150 dan x = 25. Sudutnya 4 × 25 = 100° dan 2 × 25 + 30 = 80°.",
    "Sudut berhadapan pada segi empat tali busur berjumlah 180: 4x + (2x + 30) = 180. Selesaikan 6x = 150, x = 25, lalu substitusi: 100° dan 80°, yang berjumlah 180°. Menyamakan jumlahnya dengan 360 atau lupa +30 memberi x yang salah.",
  ],
  "biodiversity:a2": [
    "Bagi hitungan dengan luas kuadrat: 18 ÷ 0,25 = 72 bunga per meter persegi.",
    "Kuadrat sampelnya 0,25 m², jadi bagi hitungan dengan luas itu: 18 ÷ 0,25 = 72 per m². Mengalikan 18 dengan 0,25 memberi 4,5, lebih kecil dari 18 bunga yang dihitung, jadi itu bukan kepadatan.",
  ],
  "biodiversity:a3": [
    "Kedua hutan punya kekayaan sama (enam spesies). Hutan X lebih beragam karena individunya tersebar lebih merata; hutan Y didominasi satu spesies.",
    "Kekayaannya sama (enam spesies masing-masing), jadi jawabannya bergantung pada kemerataan. Hutan X punya jumlah yang mirip untuk tiap spesies, jadi lebih beragam; hutan Y didominasi satu spesies. Memilih Y atau menyebut kekayaan salah alasan.",
  ],
};
