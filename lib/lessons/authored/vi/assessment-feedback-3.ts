import type { VietnameseFeedbackPair } from "./assessment-feedback-1";

/** Round-14 Vietnamese item feedback, batch 3: proportion, rounding, algebra, functions, trigonometry and ecology. */
export const VI_ASSESSMENT_FEEDBACK_3: Record<string, VietnameseFeedbackPair> = {
  "proportion:a1": [
    "Với tỉ lệ thuận, tỉ số không đổi: k = 18 ÷ 6 = 3. Khi x = 10, y = 3 × 10 = 30.",
    "Tìm hệ số từ cặp đã cho: 18 ÷ 6 = 3. Vậy y = 3x, và khi x = 10 thì y = 30. Cộng hiệu (10 − 6 = 4) vào 18 được 22, tức là hiểu nhầm thành hiệu không đổi thay vì tỉ số không đổi.",
  ],
  "proportion:a3": [
    "Với tỉ lệ nghịch, tích không đổi: k = 3 × 4 = 12. Khi x = 6, y = 12 ÷ 6 = 2.",
    "Với tỉ lệ nghịch, x × y không đổi: 3 × 4 = 12, nên khi x = 6 thì y = 12 ÷ 6 = 2. Coi là tỉ lệ thuận rồi nhân đôi y lên 8 là quên rằng khi x tăng thì y phải giảm.",
  ],
  "rounding:a1": [
    "Làm tròn đến hai chữ số thập phân, 0,649 làm tròn lên vì chữ số thứ ba là 9: 0,65.",
    "Chữ số thập phân thứ ba là 9, lớn hơn 5, nên hàng phần trăm tăng lên: 0,65. Viết 0,6 chỉ còn một chữ số; 0,64 đọc sai chữ số thứ ba; 0,650 có ba chữ số thập phân.",
  ],
  "standard-form:a1": [
    "Dời dấu phẩy bảy chữ số để được 8,2: 0,00000082 = 8,2 × 10⁻⁷.",
    "Chữ số có nghĩa đầu tiên là 8,2 và dấu phẩy dời 7 chữ số, nên số mũ là −7. Số mũ dương cho số lớn; đếm 8 chữ số cho lũy thừa sai.",
  ],
  "standard-form:a3": [
    "Nhân hệ số (2,4 × 5 = 12) và cộng số mũ (10³ × 10⁴ = 10⁷). Rồi 12 × 10⁷ = 1,2 × 10⁸.",
    "Nhân các số (12) và cộng lũy thừa (10⁷). Vì hệ số phải từ 1 đến 10, viết lại 12 × 10⁷ thành 1,2 × 10⁸. Để 12 × 10⁷ không phải dạng chuẩn; nhân số mũ thay vì cộng cho 10¹².",
  ],
  "inequalities:a1": [
    "Chia hai vế cho −5 và đổi chiều: −5x ≥ 20 thành x ≤ −4.",
    "Khi chia bất phương trình cho số âm, chiều phải đổi: −5x ≥ 20 cho x ≤ −4. Giữ dấu ≥ sẽ được x ≥ −4, nhưng thử x = −5: 25 ≥ 20 đúng, nên nghiệm phải gồm các số dưới −4.",
  ],
  "inequalities:a3": [
    "Giải dãy: trừ 3 (−4 ≤ 2x < 6), chia 2 (−2 ≤ x < 3). Các số nguyên −2, −1, 0, 1, 2 cho 5 giá trị.",
    "Làm trên cả ba phần: −1 − 3 = −4 và 9 − 3 = 6, nên −4 ≤ 2x < 6 rồi −2 ≤ x < 3. Đếm các số nguyên từ −2 đến dưới 3: 5 giá trị. Lấy cả 3 hoặc bắt đầu từ −1 sẽ đếm sai.",
  ],
  "simultaneous:a1": [
    "Cộng hai phương trình: y và −y triệt tiêu, còn 2x = 14, nên x = 7. Từ x + y = 12 có y = 5. Kiểm tra: 7 + 5 = 12 và 7 − 5 = 2.",
    "Cộng hai vế để khử y vì +y và −y bù nhau: 2x = 14 và x = 7. Thay vào được y = 5. Trừ thì khử x (2y = 10, y = 5) và vẫn phải thay; lỗi dấu khi khử là lỗi thường gặp.",
  ],
  "simultaneous:a3": [
    "Thay y = x + 2 vào 2x + y = 11: 3x + 2 = 11, nên 3x = 9, x = 3 và y = 5.",
    "Thay y bằng x + 2 trong phương trình thứ hai: 2x + x + 2 = 11, nên 3x = 9 và x = 3. Sau đó y = 3 + 2 = 5. Thay vào phương trình sai hoặc quên số 2 sẽ cho x khác.",
  ],
  "sequences:a1": [
    "Thay n = 12 vào 5n − 2: 5 × 12 − 2 = 60 − 2 = 58.",
    "Số hạng thứ 12 dùng n = 12, không phải n = 10: 5 × 12 − 2 = 58. Làm 5 × 10 − 2 cho 48, tức số hạng thứ 10.",
  ],
  "sequences:a3": [
    "Mỗi số hạng bằng một nửa số trước: tỉ số 1/2, nên 10 × 1/2 = 5.",
    "Dãy là cấp số nhân với tỉ số 1/2, không phải cấp số cộng: 80 → 40 → 20 → 10 đều chia 2, nên số tiếp theo là 10 ÷ 2 = 5, không phải 0 (đến từ việc trừ 10).",
  ],
  "sim-equations-quad:a1": [
    "Thay y = x + 6: x² − x − 6 = 0, tức (x − 3)(x + 2) = 0. x = 3 hoặc −2; đường thẳng cho y = 9 và 4: (3, 9) và (−2, 4).",
    "Tại giao điểm hai biểu thức cho cùng y: x + 6 = x², nên x² − x − 6 = 0. Phân tích thành (x − 3)(x + 2) để được x = 3 và −2, rồi dùng y = x + 6. Quên ghép mỗi x với y của đường thẳng là lỗi thường gặp.",
  ],
  "sim-equations-quad:a3": [
    "Tung độ lấy từ đường thẳng y = x + 1: x = 1 cho y = 2 và x = 4 cho y = 5, nên (1, 2) và (4, 5).",
    "Học sinh chép x thành y. Thay từng x vào y = x + 1: 1 + 1 = 2 và 4 + 1 = 5, được (1, 2) và (4, 5). Kiểm tra cả trên parabol; (1, 1) không thuộc đường thẳng.",
  ],
  "functions:a1": [
    "Thay x bằng từng giá trị: f(3) = 4 × 3 − 1 = 11 và f(−1) = 4 × (−1) − 1 = −5.",
    "Thay x bằng giá trị cần tìm: 4 × 3 − 1 = 11 và 4 × (−1) − 1 = −5. Quên rằng 4 × (−1) âm hoặc bình phương đầu vào sẽ cho giá trị sai tại f(−1).",
  ],
  "functions:a3": [
    "(a) Mẫu số không thể bằng 0, nên x ≠ 5. (b) Căn cần biểu thức không âm: x + 3 ≥ 0, tức x ≥ −3.",
    "Với (a), giải x − 5 = 0 để tìm giá trị loại x = 5. Với (b), phần trong căn phải ít nhất bằng 0: x + 3 ≥ 0, nên x ≥ −3. Viết x ≤ −3 là đảo chiều; bỏ qua điều kiện thì tập xác định thiếu.",
  ],
  "trig-ratios:a1": [
    "Với cạnh huyền 20 cm: cạnh đối = 20 × sin 28° ≈ 9,39 cm và cạnh kề = 20 × cos 28° ≈ 17,66 cm.",
    "Dùng SOH và CAH với cạnh huyền: đối = 20 sin 28° ≈ 9,39 cm, kề = 20 cos 28° ≈ 17,66 cm. Đổi sin thành cos hoặc dùng tan mà không có cạnh huyền sẽ cho cạnh sai; ở đây cạnh đối là cạnh ngắn hơn.",
  ],
  "trig-ratios:a3": [
    "tan θ = đối ÷ kề = 9/40 = 0,225. Để tìm góc, dùng tan nghịch đảo ở chế độ độ: θ ≈ 12,68°.",
    "TOA cho tan θ = 9/40 = 0,225. Tan nghịch đảo (tan⁻¹) ở chế độ độ biến số đó thành góc: θ ≈ 12,68°. Chia 40 cho 9 cho 79,7°, còn quên nghịch đảo để lại 0,225, không phải góc.",
  ],
  "trig-identity:a1": [
    "cos²θ = 1 − sin²θ = 1 − 49/625 = 576/625, nên cos θ = 24/25 (dương vì θ nhọn). Sau đó tan θ = sin θ ÷ cos θ = (7/25) ÷ (24/25) = 7/24.",
    "Dùng sin²θ + cos²θ = 1: cos²θ = 1 − 49/625 = 576/625, nên cos θ = 24/25 với góc nhọn. Rồi tan θ = sin θ ÷ cos θ = 7/24. Cosin âm hoặc tan θ = 24/7 đến từ sai góc phần tư hay chia cosin cho sin.",
  ],
  "trig-identity:a3": [
    "Góc tham chiếu là 60°. Cosin âm ở góc phần tư thứ hai và thứ ba: θ = 180° − 60° = 120° hoặc θ = 180° + 60° = 240°.",
    "Tìm góc tham chiếu từ cos 60° = 1/2. Cosin âm ở góc phần tư thứ hai và thứ ba, nên θ = 180° − 60° = 120° và θ = 180° + 60° = 240°. Chỉ đưa 60° hoặc 300° là sai dấu; chỉ đưa 120° là thiếu nghiệm thứ hai.",
  ],
  "circle-theorems:a1": [
    "Góc ở tâm gấp đôi góc nội tiếp cùng chắn một cung: 146° = 2 × ∠ACB, nên ∠ACB = 73°.",
    "∠AOB (tâm) = 2 × ∠ACB (nội tiếp), nên chia 146° cho 2 để được 73°. Nhân đôi thành 292° là dùng định lí ngược; góc nội tiếp là góc nhỏ hơn.",
  ],
  "circle-theorems:a3": [
    "Hai góc đối của tứ giác nội tiếp bù nhau: 4x + 2x + 30 = 180, nên 6x = 150 và x = 25. Hai góc là 4 × 25 = 100° và 2 × 25 + 30 = 80°.",
    "Hai góc đối của tứ giác nội tiếp có tổng 180: 4x + (2x + 30) = 180. Giải 6x = 150, x = 25, rồi thay vào: 100° và 80°, tổng 180°. Cho tổng bằng 360 hoặc quên +30 sẽ cho x sai.",
  ],
  "biodiversity:a2": [
    "Chia số đếm cho diện tích ô mẫu: 18 ÷ 0,25 = 72 bông cúc dại trên mét vuông.",
    "Ô mẫu rộng 0,25 m², nên chia số đếm cho diện tích đó: 18 ÷ 0,25 = 72 mỗi m². Nhân 18 với 0,25 cho 4,5, nhỏ hơn 18 bông đã đếm, nên không thể là mật độ.",
  ],
  "biodiversity:a3": [
    "Hai khu rừng có cùng độ phong phú (sáu loài). Rừng X đa dạng hơn vì các cá thể phân bố đều hơn; rừng Y bị một loài chiếm ưu thế.",
    "Độ phong phú bằng nhau (mỗi nơi sáu loài), nên câu trả lời phụ thuộc vào độ đồng đều. Rừng X có số lượng cá thể tương đương cho mỗi loài nên đa dạng hơn; rừng Y bị một loài chiếm ưu thế. Chọn Y hoặc chỉ nêu độ phong phú là lập luận sai.",
  ],
};
