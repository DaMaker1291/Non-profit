import type { VietnameseFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Vietnamese item feedback, batch 2: circuits, chemical calculations, energy, cells, sound and ratio. */
export const VI_ASSESSMENT_FEEDBACK_2: Record<string, VietnameseFeedbackPair> = {
  "electricity-circuits:a2": [
    "Mắc nối tiếp, R tổng = 4 + 8 = 12 Ω. I = U / R = 12 / 12 = 1 A. Trên mỗi điện trở, U = IR: 4 Ω → 4 V và 8 Ω → 8 V; 4 + 8 = 12 V.",
    "Mắc nối tiếp thì điện trở cộng lại (12 Ω) và cường độ dòng điện như nhau ở mọi chỗ: I = 12 ÷ 12 = 1 A. Sau đó U = IR cho 4 V và 8 V. Chia 12 V cho từng điện trở riêng lẻ là đặt toàn bộ hiệu điện thế lên mỗi điện trở, nên tổng các độ giảm không còn bằng 12 V.",
  ],
  "moles-calcs:a1": [
    "n = khối lượng ÷ khối lượng mol = 5,0 g ÷ 100 g/mol = 0,050 mol.",
    "Chia khối lượng cho khối lượng mol: 5,0 g ÷ 100 g/mol = 0,050 mol. Nhân sẽ cho 500; đơn vị mol cho biết phải chia.",
  ],
  "moles-calcs:a2": [
    "40,0 cm³ = 0,0400 dm³. Sau đó n = c × V = 0,250 × 0,0400 = 0,0100 mol.",
    "Đổi thể tích sang dm³ trước: 40,0 ÷ 1 000 = 0,0400 dm³. Rồi n = cV = 0,250 × 0,0400 = 0,0100 mol. Dùng thẳng 40,0 làm kết quả lớn gấp 1 000 lần.",
  ],
  "moles-calcs:a5": [
    "m = n × M = 0,25 × 44 = 11 g.",
    "Khối lượng bằng số mol nhân khối lượng mol: 0,25 × 44 = 11 g. Chia 0,25 cho 44 cho số rất nhỏ với đơn vị sai.",
  ],
  "equations-stoich:a2": [
    "8,8 g propan = 8,8 ÷ 44 = 0,2 mol. Phương trình cho 3 mol CO₂ mỗi mol propan: 0,2 × 3 = 0,6 mol. Với M(CO₂) = 44 g/mol: 0,6 × 44 = 26,4 g.",
    "Đổi sang mol trước: 8,8 ÷ 44 = 0,2 mol. Tỉ lệ phương trình là 3 mol CO₂ cho 1 mol propan, nên tạo 0,6 mol chứ không phải 0,2. Sau đó nhân 44: 0,6 × 44 = 26,4 g.",
  ],
  "equations-stoich:a3": [
    "32 g metan = 32 ÷ 16 = 2 mol. Phương trình cho 1 mol CO₂ mỗi mol CH₄, nên được 2 mol. Sau đó 2 × 44 = 88 g.",
    "Đổi metan sang mol (32 ÷ 16 = 2 mol). Tỉ lệ 1:1 nên tạo 2 mol CO₂; nhân 44 được 88 g. Nhân thêm lần nữa với 2 (176 g) hoặc tính 32 × 44 là quên đổi sang mol và dùng tỉ lệ.",
  ],
  "energy-changes:a1": [
    "Liên kết bị phá: 436 + 193 = 629 kJ/mol. Liên kết tạo thành: 2 × 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol (tỏa nhiệt).",
    "Dùng ΔH = năng lượng liên kết phá − năng lượng liên kết tạo: (436 + 193) − (2 × 366) = 629 − 732 = −103 kJ/mol. Đảo phép trừ cho +103; dấu âm cho biết năng lượng được giải phóng. Quên số 2 ở hai liên kết H–Br làm sai kết quả.",
  ],
  "energy-changes:a2": [
    "q = m c ΔT = 50,0 × 4,18 × 4,0 = 836 J.",
    "Nhân khối lượng tính bằng gam, nhiệt dung riêng và độ tăng nhiệt độ: 50,0 × 4,18 × 4,0 = 836 J. Quên 4,0 hoặc đổi khối lượng sang kg trước khi dùng 4,18 J/g °C sẽ cho kết quả sai; đơn vị là J, không phải kJ.",
  ],
  "cells:a3": [
    "Ti thể giải phóng năng lượng từ glucozơ qua hô hấp tế bào.",
    "Hô hấp tế bào giải phóng năng lượng từ glucozơ diễn ra ở ti thể. Nhân tế bào giữ thông tin di truyền chứ không giải phóng năng lượng; nêu bào quan khác là sai chức năng.",
  ],
  "photosynthesis:a5": [
    "Trên 20 đơn vị, ánh sáng không còn giới hạn: tốc độ không tăng nữa. Yếu tố khác như nồng độ CO₂ hoặc nhiệt độ quyết định đoạn nằm ngang; thêm ánh sáng không thể tăng tốc độ chung.",
    "Đoạn nằm ngang nghĩa là biến số trên trục (ánh sáng) không còn là yếu tố giới hạn. Nêu yếu tố khác (CO₂ hoặc nhiệt độ) và giải thích yếu tố đó đã bão hòa hoặc khan hiếm. Nói thêm ánh sáng làm tăng tốc độ mâu thuẫn với đoạn nằm ngang của đồ thị.",
  ],
  "sound-acoustics:a1": [
    "Âm thanh đi cả đi lẫn về: 340 × 0,8 = 272 m. Khoảng cách tới tường bằng một nửa: 136 m.",
    "Tiếng vọng đi tới tường rồi quay lại, nên 340 × 0,8 = 272 m là quãng đường tổng. Chia 2 để được khoảng cách tới tường: 136 m. Đáp 272 m là quên đường về.",
  ],
  "sound-acoustics:a2": [
    "Từ v = fλ suy ra λ = v ÷ f = 340 ÷ 250 = 1,36 m.",
    "Viết lại v = fλ thành λ = v ÷ f: 340 ÷ 250 = 1,36 m. Nhân 340 × 250 cho số rất lớn; bước sóng là quãng đường trong một chu kì nên phải nhỏ.",
  ],
  "circle-area-arc:a1": [
    "Hình quạt bằng 60/360 = 1/6 hình tròn: (1/6) × πr² = (1/6) × 36π = 6π cm².",
    "Dùng phân số của góc: 60/360 = 1/6 diện tích hình tròn. (1/6) × 36π = 6π cm². Dùng công thức chu vi (12π) hoặc quên phân số sẽ cho diện tích sai.",
  ],
  "circle-area-arc:a2": [
    "Độ dài cung = (60/360) × 2πr = (1/6) × 12π = 2π cm.",
    "Phân số vẫn là 1/6, nhưng lần này của chu vi 2πr = 12π: 12π ÷ 6 = 2π cm. Dùng πr² (diện tích hình quạt) thay cho chu vi là lẫn hai công thức.",
  ],
  "work-power:a1": [
    "Trọng lượng là 5 × 9,8 = 49 N. Công = lực × quãng đường = 49 × 2,0 = 98 J.",
    "Tính trọng lượng với g trước: 5 × 9,8 = 49 N. Sau đó nhân với độ cao: 49 × 2,0 = 98 J. Dùng khối lượng 5 kg làm lực là quên nhân 9,8; đơn vị của công là jun (J).",
  ],
  "work-power:a2": [
    "P = W ÷ t = 900 J ÷ 6,0 s = 150 W.",
    "Công suất là năng lượng truyền đi chia cho thời gian: 900 ÷ 6,0 = 150 W. Nhân 900 × 6 cho số quá lớn; đơn vị công suất là oát (W).",
  ],
  "work-power:a4": [
    "Hiệu suất = đầu ra có ích ÷ đầu vào toàn phần = 375 ÷ 500 = 0,75 (hay 75%), và 0,75 < 1 vì một phần năng lượng bị mất.",
    "Chia đầu ra có ích cho đầu vào toàn phần: 375 ÷ 500 = 0,75. Hiệu suất luôn nhỏ hơn 1 (hoặc 100%) vì năng lượng có ích không thể vượt năng lượng đưa vào. Đảo phân số (500/375) cho kết quả lớn hơn 1, không thể.",
  ],
  "addition:a1": [
    "6 + 8 = 14: viết 4, nhớ 1 chục. 7 + 4 + 1 = 12 chục. Kết quả: 124.",
    "Ở hàng đơn vị, 6 + 8 = 14: viết 4 và chuyển 1 sang hàng chục. Rồi 7 + 4 + 1 = 12: kết quả là 124. Quên số nhớ được 114; làm 76 + 8 = 84 là quên 40.",
  ],
  "subtraction:a1": [
    "400 − 86: mượn một trăm (10 chục) rồi mượn một chục (10 đơn vị). 10 − 6 = 4; 9 − 8 = 1; 3 − 0 = 3. Kết quả: 314.",
    "Ở hàng đơn vị không thể làm 0 − 6, nên phải mượn: 400 thành 3 trăm, 9 chục và 10 đơn vị. Khi đó 10 − 6 = 4 và 9 − 8 = 1; còn 314. Viết 6 cho 0 − 6 hoặc quên trả bớt số đã mượn sẽ sai kết quả.",
  ],
  "division:a1": [
    "252 ÷ 7: 25 chục ÷ 7 = 3 chục dư 4 chục; 42 đơn vị ÷ 7 = 6. Kết quả: 36.",
    "Chia hàng trăm và hàng chục: 252 là 25 chục. 25 ÷ 7 = 3 chục dư 4 chục, đổi thành 40 đơn vị: 42 ÷ 7 = 6. Kết quả 36. Nếu bỏ số dư của hàng chục thay vì đổi sang đơn vị, kết quả sẽ sai.",
  ],
  "division:a4": [
    "263 ÷ 6: 26 chục ÷ 6 = 4 chục (dư 2); 23 đơn vị ÷ 6 = 3 dư 5. Thương 43, dư 5. Kiểm tra: 43 × 6 + 5 = 263.",
    "Chia hàng chục (26 ÷ 6 = 4, dư 2 chục thành 23 đơn vị) rồi hàng đơn vị (23 ÷ 6 = 3, dư 5). Thương 43, dư 5. Số dư phải nhỏ hơn số chia 6; nếu được 8 thì vẫn còn thêm một số 6.",
  ],
  "ratio:a1": [
    "Chia cả hai phần cho 15: 45 ÷ 15 = 3 và 60 ÷ 15 = 4. Tỉ số là 3 : 4.",
    "Để rút gọn phải chia cả hai phần cho cùng một số, ở đây là 15: 45 : 60 = 3 : 4. Trừ phần này cho phần kia hoặc chỉ chia một phần sẽ làm đổi giá trị tỉ số.",
  ],
  "ratio:a3": [
    "5 + 4 = 9 phần bằng nhau. Một phần là 72 ÷ 9 = 8. Vậy 5 × 8 = 40 và 4 × 8 = 32.",
    "Cộng các phần của tỉ số (5 + 4 = 9), chia 72 cho 9 để tìm một phần (8) rồi nhân: 40 và 32. Chia 72 cho 5 hoặc 4 riêng lẻ sẽ được các phần không cộng lại thành 72.",
  ],
};
