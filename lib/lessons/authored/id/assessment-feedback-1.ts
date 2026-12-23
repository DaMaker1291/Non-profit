/** Round-14 Indonesian item feedback, batch 1: number, fractions, algebra and graphs. */
export type IndonesianFeedbackPair = [correct: string, incorrect: string];

export const ID_ASSESSMENT_FEEDBACK_1: Record<string, IndonesianFeedbackPair> = {
  "place-value:a1": [
    "3.040 punya angka 3 di tempat ribuan, angka 4 di tempat puluhan, dan 0 di tempat ratusan, jadi ditulis 3040.",
    "Angka 4 ada di tempat puluhan, bukan ratusan: ada nol di antara 3 dan 4. Kalau nol itu lupa ditulis dan kamu menulis 340, angka 4 pindah ke ratusan dan nilainya berubah.",
  ],
  "multiplication:a1": [
    "36 × 17 = 36 × 10 + 36 × 7 = 360 + 252 = 612.",
    "Saat mengalikan dengan angka puluhan, angka 1 pada 17 bernilai 10: 36 × 10 = 360, bukan 36. Jumlahkan 360 + 252 = 612. Kalau 36 kamu tulis di kolom satuan, hasilnya 288.",
  ],
  "multiplication:a4": [
    "43 = 40 + 3, jadi 27 × 40 = 1.080 dan 27 × 3 = 81. Jumlahnya: 1.080 + 81 = 1.161.",
    "Angka 4 pada 43 bernilai 40, bukan 4. Hitung 27 × 40 = 1.080 dan 27 × 3 = 81; kalau hanya menambahkan 27 × 4 = 108, hasilnya 189, terlalu kecil.",
  ],
  "negatives:a1": [
    "Dari −6, bergerak 9 langkah ke kanan: −6 + 9 = 3.",
    "Jangan menjumlahkan besar angkanya tanpa melihat tanda: 6 dan 9 tandanya berbeda. Hitung 9 − 6 = 3 dan pakai tanda bilangan yang lebih besar, yaitu positif. 6 + 9 = 15 sama saja menganggap −6 sebagai +6.",
  ],
  "negatives:a6": [
    "Pada garis bilangan, −9 ada di kiri −4 dan keduanya di kiri 0: −9, −4, 0, 2.",
    "Untuk bilangan negatif urutannya terbalik: −9 lebih kecil dari −4 walaupun 9 lebih besar dari 4. Menulis −4, −9, 0, 2 melihat besar angka, bukan letaknya di garis bilangan. Negatif ditulis dulu, dari yang terjauh dari nol.",
  ],
  "fractions:a4": [
    "Kalikan pembilang dan penyebut dengan 4: (2 × 4)/(3 × 4) = 8/12.",
    "Untuk mengubah 3 menjadi 12, penyebut dikali 4, jadi pembilang juga harus dikali 4: 2 × 4 = 8. Menambah 4 pada kedua bagian (6/7) mengubah nilai; mengalikan penyebut saja juga tidak menghasilkan pecahan senilai.",
  ],
  "fraction-ops:a1": [
    "Penyebut bersama 10: 2/5 = 4/10 dan 1/2 = 5/10. Jadi 4/10 + 5/10 = 9/10.",
    "Menjumlahkan pembilang dan penyebut (2/5 + 1/2 = 3/7) adalah kesalahan umum: ukuran bagiannya berbeda. Samakan penyebut menjadi 10, ubah ke 4/10 dan 5/10, lalu jumlahkan pembilang saja: 9/10.",
  ],
  "fraction-ops:a3": [
    "Ubah ke pecahan tidak sebenarnya: 21/5 dan 11/4. Dengan penyebut 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
    "Ubah tiap pecahan campuran ke pecahan tidak sebenarnya (21/5 dan 11/4) sebelum mengurang; kalau bagian dan bilangan bulat dikurangi terpisah, 1/5 − 3/4 menjadi negatif dan peminjamannya hilang. Dengan penyebut 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
  ],
  "factors-primes:a1": [
    "36 = 2 × 18 = 2 × 2 × 9 = 2 × 2 × 3 × 3. Keempat faktornya bilangan prima dan hasil kalinya 36.",
    "Hasil kali hanya boleh berisi faktor prima: kalau masih ada 4, 6, atau 9, faktor itu bilangan komposit dan harus diuraikan lagi. 36 = 2 × 2 × 3 × 3; berhenti di 2 × 2 × 9 belum lengkap.",
  ],
  "factors-primes:a2": [
    "36 = 2 × 2 × 3 × 3 = 2² × 3².",
    "Kelompokkan pengulangan dengan pangkat: dua angka 2 ditulis 2² dan dua angka 3 ditulis 3². Menulis 2×2×3×3 tidak memakai bentuk pangkat yang diminta; 6² juga salah karena basisnya harus prima.",
  ],
  "factors-primes:a4": [
    "Faktor dari 9 adalah 1, 3, dan 9; faktor dari 12 adalah 1, 2, 3, 4, 6, dan 12. Yang sama adalah 1 dan 3.",
    "Faktor persekutuan harus membagi 9 dan 12 sekaligus. 9 membagi 9 tetapi tidak membagi 12, dan 2 membagi 12 tetapi tidak membagi 9, jadi keduanya tidak termasuk. Yang tersisa 1 dan 3.",
  ],
  "decimals:a1": [
    "Kalikan angkanya: 3 × 2 = 6. Tiap faktor punya satu angka desimal, jadi hasilnya dua angka desimal: 0,06.",
    "Hasil 0,3 kali 0,2 lebih kecil dari tiap faktornya: 3 × 2 = 6 dengan dua angka desimal menjadi 0,06. Menulis 0,6 atau 6 berarti salah menaruh koma; jumlahkan banyak angka desimal kedua faktor.",
  ],
  "percentages:a1": [
    "18% dari 50 = 0,18 × 50 = 9. (Atau: 10% adalah 5 dan 8% adalah 4; 5 + 4 = 9.)",
    "Persen adalah bagian dari 50, bukan bilangan yang ditambahkan: 18% dari 50 adalah 9, bukan 68. Kalikan 50 dengan 0,18 atau jumlahkan 10% (5) dan 8% (4); hasilnya lebih kecil dari 50.",
  ],
  "percentages:a4": [
    "£68 adalah 85% dari harga awal, karena diskonnya 15%. Harga awal = 68 ÷ 0,85 = £80. Periksa: 80 × 0,85 = 68.",
    "Harga setelah diskon bukan 100%, melainkan 85% dari harga awal. Menambahkan 15% dari £68 (£10,20) memberi £78,20, terlalu kecil, karena diskon dihitung dari £80. Bagi 68 dengan 0,85 untuk mendapat £80.",
  ],
  "order-ops:a1": [
    "Pembagian dikerjakan sebelum penjumlahan: 6 ÷ 2 = 3, lalu 4 + 3 = 7.",
    "Hasil 5 muncul karena 4 + 6 dijumlahkan lebih dulu: pembagian lebih kuat daripada penjumlahan. Kerjakan 6 ÷ 2 = 3 lalu 4 + 3 = 7.",
  ],
  "order-ops:a3": [
    "Pangkat dulu: 2² = 4. Lalu perkalian: 3 × 4 = 12. Terakhir penjumlahan: 5 + 12 = 17.",
    "Kuadratkan angka 2 saja, bukan 3: 2² = 4. Kalau menjumlah sebelum mengalikan atau menghitung 3², hasilnya berbeda. Urutannya pangkat, perkalian, penjumlahan: 5 + 12 = 17.",
  ],
  "indices-intro:a2": [
    "Kalikan koefisien (4 × 3 = 12) dan jumlahkan pangkat dengan basis sama (2 + 5 = 7): 12x⁷.",
    "Pada perkalian, pangkat dengan basis sama dijumlahkan: x² × x⁵ = x⁷, bukan x¹⁰. Koefisien dikalikan (4 × 3 = 12), bukan dijumlahkan. Hasilnya 12x⁷.",
  ],
  "indices-intro:a3": [
    "27^(2/3) berarti akar pangkat tiga lalu dikuadratkan: 27^(1/3) = 3 dan 3² = 9.",
    "Penyebut 3 adalah akar pangkat tiga dan pembilang 2 adalah kuadrat: mula-mula 27^(1/3) = 3, lalu 3² = 9. Mengalikan 27 dengan 2/3 atau menghitung 27² = 729 tidak memakai arti pangkat pecahan.",
  ],
  "algebra-expressions:a2": [
    "Kelompokkan sejenis: 8x − 3x = 5x dan 5 + 2 = 7. Hasilnya: 5x + 7.",
    "Suku dengan x dikelompokkan sendiri, begitu pula angkanya: 8x − 3x = 5x dan 5 + 2 = 7. Menulis 11x + 7 berarti menjumlahkan 8 dan 3 bukan mengurang; 5x + 5 + 2 belum disederhanakan.",
  ],
  "algebra-expressions:a3": [
    "Kalikan 4 dengan tiap suku: 4 × 2x = 8x dan 4 × (−3) = −12. Hasilnya: 8x − 12.",
    "Angka 4 mengalikan kedua suku: 4 × 2x = 8x dan 4 × (−3) = −12. Menulis 8x − 3 lupa mengalikan −3; 8x + 12 menghilangkan tanda negatif.",
  ],
  "algebra-expand:a1": [
    "Kalikan semua suku: x² − 3x + 7x − 21 = x² + 4x − 21.",
    "Kalikan tiap suku kurung pertama dengan tiap suku kurung kedua: x² − 3x + 7x − 21. Suku tengahnya menjadi +4x. x² − 21 lupa suku dengan x; x² + 21 salah tanda untuk 7 × (−3).",
  ],
  "algebra-expand:a3": [
    "25x² − 49 adalah selisih dua kuadrat: (5x)² − 7² = (5x + 7)(5x − 7).",
    "Kedua sukunya kuadrat: (5x)² dan 7². Selisih kuadrat difaktorkan menjadi jumlah kali selisih: (5x + 7)(5x − 7). (5x − 7)² tidak bisa karena hasil penjabarannya memuat −70x.",
  ],
  "linear-equations:a2": [
    "Tambahkan 5 pada kedua ruas: 6x = 30. Bagi dengan 6: x = 5.",
    "Untuk menghilangkan −5, tambahkan 5 pada kedua ruas: 6x = 30. Kalau dikurangi 5, hasilnya 6x = 20 dan x ≈ 3,33. Lalu bagi dengan 6: x = 5.",
  ],
  "linear-equations:a3": [
    "Kurangi 2x pada kedua ruas: 2x + 7 = 19. Kurangi 7: 2x = 12. Bagi dengan 2: x = 6.",
    "Kumpulkan x di satu ruas: 4x − 2x = 2x, dan angkanya di ruas lain: 19 − 7 = 12. Jadi 2x = 12 dan x = 6. Kalau memindahkan suku tanpa mengubah tandanya, hasilnya 6x = 26 atau x = 1,5.",
  ],
  "coordinates:a2": [
    "Pertama gerakan mendatar (3), lalu tegak (4 ke bawah = −4): (3, −4).",
    "Koordinat menulis gerakan mendatar dulu, lalu tegak: 3 ke kanan adalah x = 3, 4 ke bawah adalah y = −4. Menulis (−4, 3) menukar sumbu; (3, 4) lupa tanda untuk arah bawah.",
  ],
  "coordinates:a3": [
    "Garis x = −2 tegak dan sumbu x punya y = 0, jadi titik potongnya (−2, 0).",
    "Garis x = −2 memotong sumbu x di tempat y = 0: titiknya (−2, 0). Menaruh 0 di depan, (0, −2), mencari titik potong dengan sumbu y, bukan sumbu x.",
  ],
  "straight-lines:a1": [
    "Gradien = perubahan y ÷ perubahan x = (12 − 4) ÷ (3 − (−1)) = 8 ÷ 4 = 2.",
    "Kurangkan dengan urutan yang sama: Δy = 12 − 4 = 8 dan Δx = 3 − (−1) = 4, jadi gradiennya 8 ÷ 4 = 2. Membalik pembagian memberi 0,5; lupa dua tanda minus pada 3 − (−1) membuat penyebutnya salah.",
  ],
  "straight-lines:a3": [
    "Garis sejajar punya gradien sama, −2. Substitusi (1, 1): 1 = −2(1) + c, jadi c = 3 dan y = −2x + 3.",
    "Sejajar berarti gradiennya sama −2. Dengan (1, 1): 1 = −2 + c, jadi c = 3, dan persamaannya y = −2x + 3. Menyalin +5 dari garis lain atau membalik gradien memberi garis yang tidak lewat (1, 1).",
  ],
  "quadratics:a2": [
    "Faktorkan: (x − 2)(x − 5) = 0. Tiap faktor bisa nol: x = 2 atau x = 5.",
    "Cari dua angka yang hasil kalinya 10 dan jumlahnya −7: −2 dan −5. Jadi (x − 2)(x − 5) = 0 dan penyelesaiannya x = 2 atau x = 5. Menjawab −2 dan −5 menukar faktor dengan akar; 7 dan 10 memakai koefisien langsung.",
  ],
  "quadratics:a3": [
    "Diskriminannya b² − 4ac = (−4)² − 4 × 1 × 5 = 16 − 20 = −4. Karena negatif, tidak ada akar real.",
    "Substitusi a = 1, b = −4, c = 5: 16 − 20 = −4. Diskriminan negatif berarti tidak ada penyelesaian real karena akar kuadrat bilangan negatif tidak real. Menjawab dua akar salah membaca tanda diskriminan.",
  ],
  "surds:a1": [
    "98 = 49 × 2 dan √49 = 7, jadi √98 = 7√2.",
    "Cari faktor kuadrat terbesar: 98 = 49 × 2, jadi √98 = √49 × √2 = 7√2. Membiarkan √49 belum disederhanakan berarti belum lengkap; 98 bukan kuadrat sempurna.",
  ],
  "surds:a3": [
    "Kalikan atas dan bawah dengan √5: (10√5)/(√5 × √5) = 10√5/5 = 2√5.",
    "Untuk menghilangkan akar di penyebut, kalikan pembilang dan penyebut dengan √5: 10√5/5 = 2√5. Mengkuadratkan 10 atau membiarkan akar di penyebut tidak merasionalkan bentuknya.",
  ],
  "completing-square:a1": [
    "Bagi koefisien 12 dengan 2 untuk mendapat 6, lalu kuadratkan 6: 36.",
    "Bilangan yang melengkapkan kuadrat adalah setengah koefisien x, dikuadratkan: (12 ÷ 2)² = 6² = 36. Mengkuadratkan 12 (144) atau memakai 6 tanpa dikuadratkan melewatkan langkah terakhir.",
  ],
  "completing-square:a2": [
    "Lengkapkan kuadrat: (x − 5)² − 25 + 27 = (x − 5)² + 2. Nilai minimumnya 2.",
    "Ambil setengah dari −10 (−5), kuadratkan (25), lalu sesuaikan: (x − 5)² − 25 + 27 = (x − 5)² + 2. Nilai minimum adalah konstanta yang tersisa setelah kuadrat, yaitu 2; menjawab 27 atau −25 membaca angka sebelum melengkapkan kuadrat.",
  ],
};
