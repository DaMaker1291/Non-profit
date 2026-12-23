/** Round-14 Vietnamese item feedback, batch 1: number, fractions, algebra and graphs. */
export type VietnameseFeedbackPair = [correct: string, incorrect: string];

export const VI_ASSESSMENT_FEEDBACK_1: Record<string, VietnameseFeedbackPair> = {
  "place-value:a1": [
    "Số 3 040 có chữ số 3 ở hàng nghìn, chữ số 4 ở hàng chục và chữ số 0 ở hàng trăm, nên viết là 3040.",
    "Chữ số 4 ở hàng chục chứ không phải hàng trăm: giữa 3 và 4 có một chữ số 0. Nếu quên số 0 và viết 340, chữ số 4 chuyển sang hàng trăm và giá trị của số thay đổi.",
  ],
  "multiplication:a1": [
    "36 × 17 = 36 × 10 + 36 × 7 = 360 + 252 = 612.",
    "Khi nhân với chữ số hàng chục, chữ số 1 của 17 có giá trị 10: 36 × 10 = 360, không phải 36. Cộng 360 + 252 = 612. Nếu viết 36 vào cột đơn vị, kết quả là 288.",
  ],
  "multiplication:a4": [
    "43 = 40 + 3, nên 27 × 40 = 1 080 và 27 × 3 = 81. Tổng: 1 080 + 81 = 1 161.",
    "Chữ số 4 của 43 có giá trị 40, không phải 4. Tính 27 × 40 = 1 080 và 27 × 3 = 81; nếu chỉ cộng 27 × 4 = 108 thì được 189, quá nhỏ.",
  ],
  "negatives:a1": [
    "Từ −6, đi 9 bước sang phải: −6 + 9 = 3.",
    "Đừng cộng độ lớn mà bỏ qua dấu: 6 và 9 khác dấu. Tính 9 − 6 = 3 và giữ dấu của số lớn hơn là dấu dương. 6 + 9 = 15 nghĩa là coi −6 như +6.",
  ],
  "negatives:a6": [
    "Trên trục số, −9 nằm bên trái −4 và cả hai đều nằm bên trái 0: −9, −4, 0, 2.",
    "Với số âm thứ tự bị đảo: −9 nhỏ hơn −4 dù 9 lớn hơn 4. Viết −4, −9, 0, 2 là nhìn độ lớn của số chứ không nhìn vị trí trên trục. Số âm đứng trước, từ số xa 0 nhất đến số gần 0 nhất.",
  ],
  "fractions:a4": [
    "Nhân cả tử số và mẫu số với 4: (2 × 4)/(3 × 4) = 8/12.",
    "Để mẫu số từ 3 thành 12 ta nhân với 4, nên tử số cũng phải nhân với 4: 2 × 4 = 8. Cộng thêm 4 vào cả hai phần (6/7) làm đổi giá trị; chỉ nhân mẫu số cũng không cho phân số bằng nhau.",
  ],
  "fraction-ops:a1": [
    "Mẫu số chung 10: 2/5 = 4/10 và 1/2 = 5/10. Vậy 4/10 + 5/10 = 9/10.",
    "Cộng cả tử số và mẫu số (2/5 + 1/2 = 3/7) là lỗi thường gặp: các phần không cùng kích thước. Quy đồng về 10, đổi thành 4/10 và 5/10 rồi chỉ cộng tử số: 9/10.",
  ],
  "fraction-ops:a3": [
    "Đổi thành phân số không thật: 21/5 và 11/4. Mẫu số chung 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
    "Đổi mỗi hỗn số thành phân số không thật (21/5 và 11/4) trước khi trừ; nếu trừ riêng phần nguyên và phần phân số thì 1/5 − 3/4 âm và mất bước mượn. Với mẫu 20: 84/20 − 55/20 = 29/20 = 1 9/20.",
  ],
  "factors-primes:a1": [
    "36 = 2 × 18 = 2 × 2 × 9 = 2 × 2 × 3 × 3. Cả bốn thừa số đều là số nguyên tố và tích bằng 36.",
    "Tích chỉ được chứa thừa số nguyên tố: nếu còn 4, 6 hoặc 9 thì thừa số đó là hợp số và phải tách tiếp. 36 = 2 × 2 × 3 × 3; dừng ở 2 × 2 × 9 là chưa xong.",
  ],
  "factors-primes:a2": [
    "36 = 2 × 2 × 3 × 3 = 2² × 3².",
    "Gom các thừa số lặp bằng số mũ: hai số 2 viết là 2² và hai số 3 viết là 3². Viết 2×2×3×3 không dùng dạng lũy thừa như đề yêu cầu; viết 6² cũng sai vì cơ số phải là số nguyên tố.",
  ],
  "factors-primes:a4": [
    "Ước của 9 là 1, 3, 9; ước của 12 là 1, 2, 3, 4, 6, 12. Ước chung là 1 và 3.",
    "Ước chung phải chia hết cả 9 và 12. 9 chia hết 9 nhưng không chia hết 12, còn 2 chia hết 12 nhưng không chia hết 9 nên không tính. Chỉ còn 1 và 3.",
  ],
  "decimals:a1": [
    "Nhân các chữ số: 3 × 2 = 6. Mỗi thừa số có một chữ số thập phân, nên kết quả có hai chữ số thập phân: 0,06.",
    "Tích của 0,3 và 0,2 nhỏ hơn mỗi thừa số: 3 × 2 = 6 với hai chữ số thập phân thành 0,06. Viết 0,6 hoặc 6 là đặt dấu phẩy sai; phải cộng số chữ số thập phân của hai thừa số.",
  ],
  "percentages:a1": [
    "18% của 50 = 0,18 × 50 = 9. (Hoặc: 10% là 5 và 8% là 4; 5 + 4 = 9.)",
    "Phần trăm là một phần của 50 chứ không phải số để cộng thêm: 18% của 50 là 9, không phải 68. Nhân 50 với 0,18 hoặc cộng 10% (5) và 8% (4); kết quả nhỏ hơn 50.",
  ],
  "percentages:a4": [
    "£68 là 85% giá ban đầu vì đã giảm 15%. Giá ban đầu = 68 ÷ 0,85 = £80. Kiểm tra: 80 × 0,85 = 68.",
    "Giá sau giảm không phải 100% mà là 85% giá gốc. Cộng thêm 15% của £68 (£10,20) được £78,20, còn thiếu vì khoản giảm tính trên £80. Chia 68 cho 0,85 để được £80.",
  ],
  "order-ops:a1": [
    "Phép chia làm trước phép cộng: 6 ÷ 2 = 3, rồi 4 + 3 = 7.",
    "Kết quả 5 đến từ việc cộng 4 + 6 trước: phép chia ưu tiên hơn phép cộng. Làm 6 ÷ 2 = 3 trước, rồi 4 + 3 = 7.",
  ],
  "order-ops:a3": [
    "Lũy thừa trước: 2² = 4. Rồi nhân: 3 × 4 = 12. Cuối cùng cộng: 5 + 12 = 17.",
    "Chỉ bình phương số 2, không bình phương số 3: 2² = 4. Nếu cộng trước khi nhân hoặc tính 3² thì kết quả khác. Thứ tự là lũy thừa, nhân, cộng: 5 + 12 = 17.",
  ],
  "indices-intro:a2": [
    "Nhân hệ số (4 × 3 = 12) và cộng số mũ cùng cơ số (2 + 5 = 7): 12x⁷.",
    "Khi nhân, lũy thừa cùng cơ số thì cộng số mũ: x² × x⁵ = x⁷, không phải x¹⁰. Hệ số thì nhân (4 × 3 = 12), không cộng. Kết quả là 12x⁷.",
  ],
  "indices-intro:a3": [
    "27^(2/3) nghĩa là lấy căn bậc ba rồi bình phương: 27^(1/3) = 3 và 3² = 9.",
    "Mẫu số 3 là căn bậc ba, tử số 2 là bình phương: trước hết 27^(1/3) = 3, rồi 3² = 9. Nhân 27 với 2/3 hay tính 27² = 729 không dùng đúng định nghĩa số mũ phân số.",
  ],
  "algebra-expressions:a2": [
    "Gom từng nhóm: 8x − 3x = 5x và 5 + 2 = 7. Kết quả: 5x + 7.",
    "Các hạng chứa x gom riêng, các số gom riêng: 8x − 3x = 5x và 5 + 2 = 7. Viết 11x + 7 là cộng 8 với 3 thay vì trừ; 5x + 5 + 2 chưa rút gọn.",
  ],
  "algebra-expressions:a3": [
    "Nhân 4 với từng hạng: 4 × 2x = 8x và 4 × (−3) = −12. Kết quả: 8x − 12.",
    "Số 4 nhân với cả hai hạng: 4 × 2x = 8x và 4 × (−3) = −12. Viết 8x − 3 là quên nhân −3; 8x + 12 làm mất dấu âm.",
  ],
  "algebra-expand:a1": [
    "Nhân mọi hạng: x² − 3x + 7x − 21 = x² + 4x − 21.",
    "Nhân từng hạng của ngoặc thứ nhất với từng hạng của ngoặc thứ hai: x² − 3x + 7x − 21. Hai hạng giữa gộp thành +4x. x² − 21 thiếu hạng chứa x; x² + 21 sai dấu của 7 × (−3).",
  ],
  "algebra-expand:a3": [
    "25x² − 49 là hiệu hai bình phương: (5x)² − 7² = (5x + 7)(5x − 7).",
    "Hai hạng đều là bình phương: (5x)² và 7². Hiệu hai bình phương phân tích thành tổng nhân hiệu: (5x + 7)(5x − 7). (5x − 7)² không đúng vì khi khai triển xuất hiện −70x.",
  ],
  "linear-equations:a2": [
    "Cộng 5 vào hai vế: 6x = 30. Chia cho 6: x = 5.",
    "Để khử −5, cộng 5 vào hai vế: 6x = 30. Nếu trừ 5 thì được 6x = 20 và x ≈ 3,33. Sau đó chia cho 6: x = 5.",
  ],
  "linear-equations:a3": [
    "Trừ 2x ở hai vế: 2x + 7 = 19. Trừ 7: 2x = 12. Chia cho 2: x = 6.",
    "Gom x về một vế: 4x − 2x = 2x, và số về vế kia: 19 − 7 = 12. Vậy 2x = 12 và x = 6. Nếu chuyển vế mà không đổi dấu thì được 6x = 26 hoặc x = 1,5.",
  ],
  "coordinates:a2": [
    "Trước hết là độ dời ngang (3), rồi dọc (4 xuống dưới = −4): (3, −4).",
    "Tọa độ ghi độ dời ngang trước, dọc sau: 3 sang phải là x = 3, 4 xuống dưới là y = −4. Viết (−4, 3) đổi hai trục; (3, 4) quên dấu âm của hướng xuống.",
  ],
  "coordinates:a3": [
    "Đường x = −2 là đường thẳng đứng và trục x có y = 0, nên giao điểm là (−2, 0).",
    "Đường x = −2 cắt trục x tại nơi y = 0: điểm đó là (−2, 0). Đặt số 0 lên trước, (0, −2), là tìm giao với trục y.",
  ],
  "straight-lines:a1": [
    "Hệ số góc = độ thay đổi y ÷ độ thay đổi x = (12 − 4) ÷ (3 − (−1)) = 8 ÷ 4 = 2.",
    "Trừ theo cùng thứ tự: Δy = 12 − 4 = 8 và Δx = 3 − (−1) = 4, nên hệ số góc là 8 ÷ 4 = 2. Chia ngược lại cho 0,5; quên dấu âm kép ở 3 − (−1) làm sai mẫu số.",
  ],
  "straight-lines:a3": [
    "Hai đường song song có cùng hệ số góc −2. Thay (1, 1): 1 = −2(1) + c, nên c = 3 và y = −2x + 3.",
    "Song song nghĩa là cùng hệ số góc −2. Với (1, 1): 1 = −2 + c, nên c = 3, phương trình là y = −2x + 3. Chép +5 từ đường kia hoặc đảo hệ số góc sẽ cho đường không đi qua (1, 1).",
  ],
  "quadratics:a2": [
    "Phân tích: (x − 2)(x − 5) = 0. Mỗi nhân tử có thể bằng 0: x = 2 hoặc x = 5.",
    "Tìm hai số có tích 10 và tổng −7: −2 và −5. Vậy (x − 2)(x − 5) = 0 và nghiệm là x = 2 hoặc x = 5. Đáp −2 và −5 là lẫn nhân tử với nghiệm; đáp 7 và 10 dùng hệ số trực tiếp.",
  ],
  "quadratics:a3": [
    "Biệt thức b² − 4ac = (−4)² − 4 × 1 × 5 = 16 − 20 = −4. Vì âm nên không có nghiệm thực.",
    "Thay a = 1, b = −4, c = 5: 16 − 20 = −4. Biệt thức âm nghĩa là không có nghiệm thực vì không thể lấy căn bậc hai của số âm. Nói có hai nghiệm là đọc sai dấu của biệt thức.",
  ],
  "surds:a1": [
    "98 = 49 × 2 và √49 = 7, nên √98 = 7√2.",
    "Tìm thừa số chính phương lớn nhất: 98 = 49 × 2, nên √98 = √49 × √2 = 7√2. Để √49 chưa rút gọn là chưa xong; 98 không phải số chính phương.",
  ],
  "surds:a3": [
    "Nhân cả tử và mẫu với √5: (10√5)/(√5 × √5) = 10√5/5 = 2√5.",
    "Để bỏ căn ở mẫu, nhân tử và mẫu với √5: 10√5/5 = 2√5. Bình phương 10 hoặc để căn ở mẫu đều không hữu tỉ hóa biểu thức.",
  ],
  "completing-square:a1": [
    "Chia hệ số 12 cho 2 được 6, rồi bình phương 6: 36.",
    "Số cần thêm để thành bình phương đủ là nửa hệ số của x, bình phương lên: (12 ÷ 2)² = 6² = 36. Bình phương 12 (144) hoặc chỉ lấy 6 mà không bình phương là thiếu bước cuối.",
  ],
  "completing-square:a2": [
    "Hoàn thành bình phương: (x − 5)² − 25 + 27 = (x − 5)² + 2. Giá trị nhỏ nhất là 2.",
    "Lấy nửa của −10 (−5), bình phương (25) rồi điều chỉnh: (x − 5)² − 25 + 27 = (x − 5)² + 2. Giá trị nhỏ nhất là hằng số còn lại sau bình phương, tức 2; đáp 27 hay −25 là đọc số trước khi hoàn thành bình phương.",
  ],
};
