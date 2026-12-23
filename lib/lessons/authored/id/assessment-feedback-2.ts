import type { IndonesianFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Indonesian item feedback, batch 2: circuits, chemical calculations, energy, cells, sound and ratio. */
export const ID_ASSESSMENT_FEEDBACK_2: Record<string, IndonesianFeedbackPair> = {
  "electricity-circuits:a2": [
    "Pada rangkaian seri, R total = 4 + 8 = 12 Ω. I = V / R = 12 / 12 = 1 A. Pada tiap resistor, V = IR: 4 Ω → 4 V dan 8 Ω → 8 V; 4 + 8 = 12 V.",
    "Pada rangkaian seri, hambatan dijumlahkan (12 Ω) dan arusnya sama di semua resistor: I = 12 ÷ 12 = 1 A. Lalu V = IR memberi 4 V dan 8 V. Membagi 12 V dengan tiap resistor secara terpisah memberi tegangan penuh pada masing-masing, sehingga jumlah tegangannya tidak lagi 12 V.",
  ],
  "moles-calcs:a1": [
    "n = massa ÷ massa molar = 5,0 g ÷ 100 g/mol = 0,050 mol.",
    "Bagi massa dengan massa molar: 5,0 g ÷ 100 g/mol = 0,050 mol. Mengalikan memberi 500; satuan mol menunjukkan bahwa harus membagi.",
  ],
  "moles-calcs:a2": [
    "40,0 cm³ = 0,0400 dm³. Lalu n = c × V = 0,250 × 0,0400 = 0,0100 mol.",
    "Ubah dulu volumenya ke dm³: 40,0 ÷ 1.000 = 0,0400 dm³. Lalu n = cV = 0,250 × 0,0400 = 0,0100 mol. Memakai 40,0 langsung membuat hasilnya 1.000 kali lebih besar.",
  ],
  "moles-calcs:a5": [
    "m = n × M = 0,25 × 44 = 11 g.",
    "Massa adalah mol dikali massa molar: 0,25 × 44 = 11 g. Membagi 0,25 dengan 44 memberi angka sangat kecil dan satuan yang salah.",
  ],
  "equations-stoich:a2": [
    "8,8 g propana = 8,8 ÷ 44 = 0,2 mol. Persamaan memberi 3 mol CO₂ per mol propana: 0,2 × 3 = 0,6 mol. Dengan M(CO₂) = 44 g/mol: 0,6 × 44 = 26,4 g.",
    "Ubah dulu ke mol: 8,8 ÷ 44 = 0,2 mol. Perbandingan persamaan adalah 3 mol CO₂ untuk 1 mol propana, jadi terbentuk 0,6 mol, bukan 0,2. Lalu kalikan 44: 0,6 × 44 = 26,4 g.",
  ],
  "equations-stoich:a3": [
    "32 g metana = 32 ÷ 16 = 2 mol. Persamaan memberi 1 mol CO₂ per mol CH₄, jadi 2 mol. Lalu 2 × 44 = 88 g.",
    "Ubah metana ke mol (32 ÷ 16 = 2 mol). Perbandingannya 1:1, jadi terbentuk 2 mol CO₂; dikalikan 44 menjadi 88 g. Mengalikan lagi dengan 2 (176 g) atau menghitung 32 × 44 lupa mengubah ke mol dan memakai perbandingan.",
  ],
  "energy-changes:a1": [
    "Ikatan putus: 436 + 193 = 629 kJ/mol. Ikatan terbentuk: 2 × 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol (eksoterm).",
    "Pakai ΔH = energi ikatan putus − energi ikatan terbentuk: (436 + 193) − (2 × 366) = 629 − 732 = −103 kJ/mol. Membalik pengurangan memberi +103; tanda negatif berarti energi dilepaskan. Lupa angka 2 pada dua H–Br membuat nilainya salah.",
  ],
  "energy-changes:a2": [
    "q = m c ΔT = 50,0 × 4,18 × 4,0 = 836 J.",
    "Kalikan massa dalam gram, kalor jenis, dan perubahan suhu: 50,0 × 4,18 × 4,0 = 836 J. Lupa 4,0 atau mengubah massa ke kg sebelum memakai 4,18 J/g °C memberi hasil salah; satuannya J, bukan kJ.",
  ],
  "cells:a3": [
    "Mitokondria melepaskan energi dari glukosa melalui respirasi sel.",
    "Respirasi sel yang melepaskan energi dari glukosa terjadi di mitokondria. Inti sel menyimpan instruksi dan tidak melepaskan energi; menyebut organel lain salah fungsi.",
  ],
  "photosynthesis:a5": [
    "Di atas 20 satuan cahaya tidak lagi membatasi: lajunya tidak naik lagi. Faktor lain, seperti konsentrasi CO₂ atau suhu, menetapkan dataran; cahaya tambahan tidak dapat menaikkan laju keseluruhan.",
    "Bagian datar berarti variabel sumbu (cahaya) sudah bukan faktor pembatas. Sebut faktor lain (CO₂ atau suhu) dan jelaskan bahwa faktor itu jenuh atau langka. Mengatakan cahaya lebih banyak menaikkan laju bertentangan dengan dataran pada grafik.",
  ],
  "sound-acoustics:a1": [
    "Bunyi menempuh perjalanan bolak-balik: 340 × 0,8 = 272 m. Jarak ke dinding setengahnya: 136 m.",
    "Gema pergi ke dinding lalu kembali, jadi 340 × 0,8 = 272 m adalah jarak total. Bagi 2 untuk mendapat jarak ke dinding: 136 m. Menjawab 272 m lupa perjalanan pulang.",
  ],
  "sound-acoustics:a2": [
    "Dari v = fλ, λ = v ÷ f = 340 ÷ 250 = 1,36 m.",
    "Tulis ulang v = fλ sebagai λ = v ÷ f: 340 ÷ 250 = 1,36 m. Mengalikan 340 × 250 memberi angka sangat besar; panjang gelombang adalah jarak yang ditempuh dalam satu siklus dan harus kecil.",
  ],
  "circle-area-arc:a1": [
    "Juringnya 60/360 = 1/6 dari lingkaran penuh: (1/6) × πr² = (1/6) × 36π = 6π cm².",
    "Pakai pecahan sudutnya: 60/360 = 1/6 luas lingkaran. (1/6) × 36π = 6π cm². Memakai rumus keliling (12π) atau lupa pecahannya memberi luas yang salah.",
  ],
  "circle-area-arc:a2": [
    "Panjang busur = (60/360) × 2πr = (1/6) × 12π = 2π cm.",
    "Pecahannya tetap 1/6, tetapi sekarang dari keliling 2πr = 12π: 12π ÷ 6 = 2π cm. Memakai πr² (luas juring) sebagai ganti keliling menukar dua rumus.",
  ],
  "work-power:a1": [
    "Beratnya 5 × 9,8 = 49 N. Usaha = gaya × jarak = 49 × 2,0 = 98 J.",
    "Hitung dulu beratnya dengan g: 5 × 9,8 = 49 N. Lalu kalikan dengan tinggi: 49 × 2,0 = 98 J. Memakai massa 5 kg sebagai gaya lupa mengalikan 9,8; satuan usaha adalah joule (J).",
  ],
  "work-power:a2": [
    "P = W ÷ t = 900 J ÷ 6,0 s = 150 W.",
    "Daya adalah energi yang dipindahkan dibagi waktu: 900 ÷ 6,0 = 150 W. Mengalikan 900 × 6 memberi angka terlalu besar; satuan daya adalah watt (W).",
  ],
  "work-power:a4": [
    "Efisiensi = keluaran berguna ÷ masukan total = 375 ÷ 500 = 0,75 (atau 75%), dan 0,75 < 1 karena sebagian energi hilang.",
    "Bagi keluaran berguna dengan masukan total: 375 ÷ 500 = 0,75. Efisiensi selalu kurang dari 1 (atau 100%) karena energi berguna tidak bisa melebihi energi yang masuk. Membalik pecahan (500/375) memberi lebih dari 1, yang mustahil.",
  ],
  "addition:a1": [
    "6 + 8 = 14: tulis 4 dan simpan 1 puluhan. 7 + 4 + 1 = 12 puluhan. Hasilnya: 124.",
    "Di satuan, 6 + 8 = 14: tulis 4 dan pindahkan 1 ke puluhan. Lalu 7 + 4 + 1 = 12: hasilnya 124. Lupa menyimpan memberi 114; menghitung 76 + 8 = 84 lupa angka 40.",
  ],
  "subtraction:a1": [
    "400 − 86: pinjam satu ratusan (10 puluhan), lalu satu puluhan (10 satuan). 10 − 6 = 4; 9 − 8 = 1; 3 − 0 = 3. Hasilnya: 314.",
    "Di satuan 0 − 6 tidak bisa, jadi kamu meminjam: 400 menjadi 3 ratusan, 9 puluhan, dan 10 satuan. Maka 10 − 6 = 4 dan 9 − 8 = 1; sisanya 314. Menulis 6 untuk 0 − 6 atau lupa mengurangi pinjaman membuat hasil salah.",
  ],
  "division:a1": [
    "252 ÷ 7: 25 puluhan ÷ 7 = 3 puluhan dan sisa 4 puluhan; 42 satuan ÷ 7 = 6. Hasilnya: 36.",
    "Bagikan ratusan dan puluhan: 252 adalah 25 puluhan. 25 ÷ 7 = 3 puluhan dan sisa 4 puluhan, yang menjadi 40 satuan: 42 ÷ 7 = 6. Hasilnya 36. Kalau sisanya dibuang dan tidak diubah ke satuan, hasilnya salah.",
  ],
  "division:a4": [
    "263 ÷ 6: 26 puluhan ÷ 6 = 4 puluhan (sisa 2); 23 satuan ÷ 6 = 3 dan sisa 5. Hasil bagi 43, sisa 5. Periksa: 43 × 6 + 5 = 263.",
    "Bagikan puluhannya (26 ÷ 6 = 4, sisa 2 puluhan yang menjadi 23 satuan), lalu satuannya (23 ÷ 6 = 3, sisa 5). Hasil bagi 43 dan sisa 5. Sisa harus lebih kecil dari pembagi 6; kalau mendapat 8, masih muat satu angka 6 lagi.",
  ],
  "ratio:a1": [
    "Bagi kedua bagian dengan 15: 45 ÷ 15 = 3 dan 60 ÷ 15 = 4. Rasionya 3 : 4.",
    "Menyederhanakan berarti membagi kedua bagian dengan angka yang sama, di sini 15: 45 : 60 = 3 : 4. Mengurangi satu bagian dengan yang lain atau membagi satu bagian saja mengubah nilai rasionya.",
  ],
  "ratio:a3": [
    "5 + 4 = 9 bagian sama. Satu bagian = 72 ÷ 9 = 8. Maka 5 × 8 = 40 dan 4 × 8 = 32.",
    "Jumlahkan angka rasionya (5 + 4 = 9), bagi 72 dengan 9 untuk mendapat satu bagian (8), lalu kalikan: 40 dan 32. Membagi 72 dengan 5 atau 4 terpisah memberi bagian yang jumlahnya tidak 72.",
  ],
};
