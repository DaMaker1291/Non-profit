import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_08: Record<string, TaughtLesson> = {
  "straight-lines": {
    "hook": "Một chiếc taxi tính phí xuất phát là £3 và £2 cho mỗi km. Giá vé cho d km là 3 + 2d. Số 3 cho bạn biết điều gì về đồ thị và số 2 cho bạn biết điều gì?",
    "why": "Phương trình đường thẳng y = mx + c ghi lại hai sự kiện: m là hệ số góc, tốc độ thay đổi không đổi và c là giao điểm y, giá trị bắt đầu. Việc giữ hai đường này cách xa nhau sẽ giải thích tại sao một đường thẳng có hệ số góc, nơi nó cắt các trục và nơi hai đường thẳng gặp nhau.",
    "summary": [
      "Bạn có thể tìm thấy hệ số góc từ hai điểm và giải thích nó dưới dạng tỉ lệ với các đơn vị không?",
      "Bạn có thể đặt tên cho hệ số góc và giao điểm y từ y = mx + c và giữ hai điểm chặn cách nhau không?",
      "Bạn có thể tìm được phương trình của một đường thẳng từ hai điểm hoặc từ một điểm và một hệ số góc không?",
      "Bạn có thể sử dụng các hệ số góc song song và vuông góc và giải quyết điểm giao nhau của hai đường thẳng không?",
      "Bạn có thể đọc hệ số góc và giao điểm của đồ thị thực và ý nghĩa của chúng không?"
    ],
    "sections": [
      {
        "heading": "Hệ số góc là một tỉ lệ, không phải là độ nghiêng mà bạn đoán bằng mắt",
        "paragraphs": [
          "Hệ số góc cho biết tốc độ thay đổi của y theo x: đó là độ thay đổi của y chia cho độ thay đổi của x, còn gọi là độ cao chia độ dài ngang. Với hai điểm (2, 5) và (6, 13), độ thay đổi của y là 13 − 5 = 8 và độ thay đổi của x là 6 − 2 = 4, nên hệ số góc là 8 ÷ 4 = 2. Đường thẳng tăng hai đơn vị mỗi khi x tăng một đơn vị.",
          "Trừ theo cùng thứ tự cho cả hai hiệu, hoặc dấu sẽ bị đảo ngược. Một đường thẳng từ trái sang phải có hệ số góc âm, một đường thẳng có hệ số góc bằng 0 và một đường thẳng đứng chạy bằng 0 nên hệ số góc của nó không xác định và không thể viết là y = mx + c. Hệ số góc là một tỉ lệ, vì vậy đơn vị của nó đến từ các trục: mét trên giây trên biểu đồ khoảng cách-thời gian hoặc pound trên mỗi mục trên biểu đồ chi phí."
        ],
        "keyTerms": [
          "hệ số góc",
          "độ cao chia độ dài ngang",
          "tốc độ thay đổi"
        ],
        "question": "Tìm hệ số góc của đường thẳng đi qua (2, 5) và (6, 13).",
        "choices": [
          {
            "text": "2",
            "correct": true,
            "why": "Sự thay đổi của y là 13 − 5 = 8 và độ thay đổi của x là 6 − 2 = 4, do đó hệ số góc là 8 ÷ 4 = 2."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Phép chia này chạy theo mức tăng, 4 ÷ 8. Hệ số góc thay đổi theo y ÷ thay đổi theo x = 8 ÷ 4 = 2."
          },
          {
            "text": "4",
            "correct": false,
            "why": "4 là độ thay đổi của x. Hệ số góc chia độ thay đổi của y, 8, cho độ thay đổi của x, 4, cho kết quả 2."
          },
          {
            "text": "8",
            "correct": false,
            "why": "8 chỉ là độ thay đổi của y. Chia nó cho độ thay đổi của x, 4, để có được hệ số góc 2."
          }
        ],
        "why": "Trừ theo cùng thứ tự: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
        "rule": "Hệ số góc của một đường là độ thay đổi của y chia cho độ thay đổi của x, do đó, nó đo tốc độ thay đổi và mang đơn vị của trục.",
        "formula": {
          "notation": "(2, 5) → (6, 13)\nthay đổi của y: 13 − 5 = 8\nthay đổi của x: 6 − 2 = 4\nhệ số góc = 8 ÷ 4 = 2",
          "meaning": "Hệ số góc cho biết y thay đổi bao nhiêu đối với mỗi đơn vị của x. Hệ số góc dương tăng lên, hệ số góc âm giảm xuống và đường ngang có hệ số góc bằng 0.",
          "example": "Giữa (2, 5) và (6, 13) đường thẳng tăng 8 khi di chuyển sang phải 4, do đó, mỗi đường thẳng tăng 2. Đảo ngược cả hai phép trừ sẽ cho (−8) ÷ (−4) = 2, cùng một kết quả."
        },
        "quickGo": {
          "prompt": "Tìm hệ số góc của đường thẳng đi qua (2, 1) và (5, 10).",
          "choices": [
            {
              "text": "3",
              "correct": true,
              "why": "Sự thay đổi của y là 10 − 1 = 9 và độ thay đổi của x là 5 − 2 = 3, do đó hệ số góc là 9 ÷ 3 = 3."
            },
            {
              "text": "1/3",
              "correct": false,
              "why": "Phép chia này chạy theo tăng, 3 ÷ 9. Hệ số góc thay đổi theo y → thay đổi theo x = 9 3 = 3."
            },
            {
              "text": "9",
              "correct": false,
              "why": "9 chỉ là độ thay đổi của y. Chia cho độ thay đổi của x, 3, để có được hệ số góc 3."
            },
            {
              "text": "6",
              "correct": false,
              "why": "Điều này trừ tọa độ khác nhau. Sử dụng thứ tự tương tự: (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."
            }
          ],
          "why": "Sự thay đổi của y là 10 − 1 = 9 và độ thay đổi của x là 5 − 2 = 3, do đó hệ số góc là 9 ÷ 3 = 3."
        }
      },
      {
        "heading": "Điểm chặn cho biết nơi đường bắt đầu, không phải nơi nó đi qua trục kia",
        "paragraphs": [
          "Thay x = 0 vào y = mx + c ta có y = c nên đường thẳng cắt trục thẳng đứng tại (0, c). Với y = 3x − 4 thì tung độ gốc là −4. Hoành độ gốc là nơi y = 0: giải 3x − 4 = 0 cho x = 4/3, một điểm khác. Gọi cả hai giao điểm c sẽ tạo ra hai câu hỏi khác nhau.",
          "Ở đây m là hệ số góc, số đứng trước x: thêm 1 vào x thay đổi y theo m. Một m dương tăng lên, một m âm rơi xuống. Việc thay đổi c sẽ di chuyển toàn bộ đường lên hoặc xuống mà không thay đổi hệ số góc của nó, do đó các đường có cùng hệ số góc và các điểm giao cắt khác nhau sẽ song song; nếu cả m và c khớp nhau thì các đường thẳng trùng nhau. Một đường thẳng có phương trình y = c với hệ số góc bằng 0, trong khi đường thẳng đứng x = a có hệ số góc không xác định."
        ],
        "keyTerms": [
          "tung độ gốc",
          "hoành độ gốc",
          "song song"
        ],
        "question": "Với y = 3x − 4, hệ số góc và giao điểm y là bao nhiêu?",
        "choices": [
          {
            "text": "Hệ số góc 3, điểm chặn y −4",
            "correct": true,
            "why": "Trong y = mx + c, hệ số của x là hệ số góc 3 và hằng số là tung độ gốc −4."
          },
          {
            "text": "Hệ số góc −4, chặn y 3",
            "correct": false,
            "why": "Những thứ này được hoán đổi. Hệ số của x là hệ số góc, 3, và hằng số là tung độ gốc, −4."
          },
          {
            "text": "Hệ số góc 3, chặn y 4",
            "correct": false,
            "why": "Hằng số là −4, kể cả dấu trừ của nó, nên tung độ gốc là −4."
          },
          {
            "text": "Hệ số góc −3, chặn y −4",
            "correct": false,
            "why": "Hệ số của x là +3, do đó đường thẳng leo lên với hệ số góc 3 chứ không phải −3."
          }
        ],
        "why": "So sánh với y = mx + c: m = 3 là hệ số góc và c = −4 là giao điểm y.",
        "rule": "Trong y = mx + c, m là hệ số góc và c là giao điểm y, giá trị của y khi x = 0.",
        "formula": {
          "notation": "y = mx + c\ny = 3x − 4\nm = 3 (hệ số góc); c = −4 → cắt trục thẳng đứng tại (0, −4)\nđiểm chặn x: 3x − 4 = 0 → x = 4/3 → (4/3, 0)",
          "meaning": "Phần chặn y là giá trị tại x = 0 và có thể được đọc từ c. Phần chặn x được tìm thấy riêng biệt bằng cách đặt y = 0 và giải.",
          "example": "Với y = 3x − 4, x = 0 cho −4. Đặt y = 0 cho 3x − 4 = 0, do đó x = 4/3. Hai giao điểm là các số khác nhau trên các trục khác nhau."
        },
        "quickGo": {
          "prompt": "Nêu hệ số góc và tung độ gốc của y = −4x + 7.",
          "choices": [
            {
              "text": "Hệ số góc −4, chặn y 7",
              "correct": true,
              "why": "Hệ số của x là −4 và hằng số là 7, do đó hệ số góc là −4 và giao điểm y là 7."
            },
            {
              "text": "Hệ số góc 4, chặn y 7",
              "correct": false,
              "why": "Dấu hiệu thuộc về hệ số góc. Hệ số của x là −4, do đó đường thẳng có hệ số góc −4."
            },
            {
              "text": "Hệ số góc 7, điểm chặn y −4",
              "correct": false,
              "why": "Những thứ này được hoán đổi. Hệ số góc là số nhân với x, −4 và giao điểm y là 7."
            },
            {
              "text": "Hệ số góc −4, chặn y −7",
              "correct": false,
              "why": "Hằng số là +7, không phải −7, nên tung độ gốc là 7."
            }
          ],
          "why": "Hệ số của x là −4 và hằng số là 7, do đó hệ số góc là −4 và giao điểm y là 7."
        }
      },
      {
        "heading": "Hai điểm cố định đường thẳng và một điểm cộng với một hệ số góc cũng vậy",
        "paragraphs": [
          "Để tìm phương trình từ hai điểm, trước tiên hãy tìm hệ số góc rồi thay một điểm vào y = mx + c. Với (1, 3) và (4, 9), hệ số góc là (9 − 3) ÷ (4 − 1) = 2. Thay x = 1 và y = 3 ta có 3 = 2 + c, nên c = 1 và phương trình là y = 2x + 1. Kiểm tra (4, 9): 2 × 4 + 1 = 9.",
          "Với một điểm và một hệ số góc, chỉ có tung độ gốc là chưa biết: đường thẳng có hệ số góc −3 đi qua (2, 7) thỏa mãn 7 = −3 × 2 + c, nên c = 13 và y = −3x + 13. Các đường song song có cùng hệ số góc. Hai hệ số góc vuông góc nhân với nhau bằng −1, nên đường vuông góc với y = 2x + 1 có hệ số góc −1/2: đổi dấu và lấy nghịch đảo biến một góc thành một góc rơi."
        ],
        "keyTerms": [
          "hệ số góc",
          "tung độ gốc",
          "vuông góc"
        ],
        "question": "Tìm phương trình đường thẳng đi qua (1, 3) và (4, 9).",
        "choices": [
          {
            "text": "y = 2x + 1",
            "correct": true,
            "why": "Hệ số góc là (9 − 3) ữ(4 − 1) = 2. Sử dụng (1, 3): 3 = 2 + c cho c = 1, do đó y = 2x + 1."
          },
          {
            "text": "y = 2x + 3",
            "correct": false,
            "why": "Điều này sử dụng tọa độ y 3 làm điểm chặn. Thay (1, 3) được 3 = 2(1) + c, do đó c = 1."
          },
          {
            "text": "y = 3x + 1",
            "correct": false,
            "why": "Hệ số góc là 6 ÷ 3 = 2, không phải 3. Sự thay đổi của y là 6 và độ thay đổi của x là 3."
          },
          {
            "text": "y = 2x − 1",
            "correct": false,
            "why": "Thay (1, 3) cho 3 = 2 + c, do đó c = +1, cho y = 2x + 1."
          }
        ],
        "why": "Hệ số góc là (9 − 3) ÷ (4 − 1) = 2 và thay thế (1, 3) cho c = 1.",
        "rule": "Để tìm phương trình đường thẳng từ hai điểm, trước tiên hãy tìm hệ số góc, sau đó thay một điểm vào y = mx + c để tìm c.",
        "formula": {
          "notation": "(1, 3), (4, 9): m = (9 − 3) ÷ (4 − 1) = 2\ny = 2x + c; 3 = 2(1) + c → c = 1\ny = 2x + 1; kiểm tra (4, 9): 2(4) + 1 = 9\nhệ số góc vuông góc: 2 × (−1/2) = −1",
          "meaning": "Hệ số góc cố định hệ số góc, sau đó một điểm cố định điểm chặn. Một hệ số góc vuông góc là nghịch đảo âm của hệ số góc ban đầu.",
          "example": "Qua (1, 3) và (4, 9), đường thẳng tăng lên 6 trên dãy 3, do đó m = 2. Điểm không được sử dụng (4, 9) đóng vai trò kiểm tra xem phương trình có khớp với cả hai điểm hay không."
        },
        "quickGo": {
          "prompt": "Tìm phương trình đường thẳng đi qua (2, 11) với hệ số góc 3.",
          "choices": [
            {
              "text": "y = 3x + 5",
              "correct": true,
              "why": "Thay x = 2 và y = 11 vào y = 3x + c: 11 = 6 + c, do đó c = 5 và y = 3x + 5."
            },
            {
              "text": "y = 3x + 11",
              "correct": false,
              "why": "Điều này sử dụng 11 làm phần đánh chặn. Thay (2, 11) ra 11 = 6 + c, nên c = 5."
            },
            {
              "text": "y = 3x + 2",
              "correct": false,
              "why": "Điều này sử dụng tọa độ x làm điểm chặn. Thay thế được 11 = 6 + c, do đó c = 5."
            },
            {
              "text": "y = 3x − 5",
              "correct": false,
              "why": "11 = 6 + c cho c = +5, không phải −5. Kiểm tra: 3(2) + 5 = 11."
            }
          ],
          "why": "Thay x = 2 và y = 11 vào y = 3x + c: 11 = 6 + c, do đó c = 5 và y = 3x + 5."
        }
      },
      {
        "heading": "Biểu đồ là sự so sánh bạn có thể đọc",
        "paragraphs": [
          "Hai dòng có thể được so sánh thông qua các phương trình của chúng. Đối với biểu giá 5 + 0,2d và 2 + 0,5d, đặt chúng bằng nhau sẽ có 5 + 0,2d = 2 + 0,5d, do đó 3 = 0,3d và d = 10. Ở quãng đường 10 km, cả hai đều có giá như nhau; dưới 10 km thì chuyến thứ hai rẻ hơn và trên 10 km thì chuyến thứ nhất rẻ hơn. Giao điểm trả lời một câu hỏi thực sự.",
          "Đồ thị khoa học sử dụng những ý tưởng giống nhau: trên đồ thị khoảng cách-thời gian, hệ số góc là tốc độ và đoạn nằm ngang có nghĩa là vật thể đứng yên; trên đồ thị vận tốc-thời gian, hệ số góc là gia tốc và diện tích dưới đường thẳng là độ dịch chuyển. Đọc các trục một cách cẩn thận, vì thang đo thẳng đứng bị nén có thể làm cho một đoạn thẳng nhỏ trông dốc, trong khi một thang phẳng bị kéo dài có thể làm cho một đoạn thẳng lớn trông phẳng. Hãy tin vào phương trình khi bản vẽ không đồng ý."
        ],
        "keyTerms": [
          "giao điểm",
          "độ dịch chuyển",
          "hệ số góc"
        ],
        "question": "Hai mức thuế là 5 + 0,2d và 2 + 0,5d. Ở khoảng cách nào thì chúng có giá như nhau?",
        "choices": [
          {
            "text": "10 km",
            "correct": true,
            "why": "Đặt 5 + 0,2d = 2 + 0,5d: thì 3 = 0,3d nên d = 10 km."
          },
          {
            "text": "3 km",
            "correct": false,
            "why": "3 là chênh lệch giữa phí ban đầu. Chia 3 cho 0,3 được d = 10 km."
          },
          {
            "text": "30 km",
            "correct": false,
            "why": "Điều này đặt sai vị trí số thập phân trong 3 0,3. Vì 0,3 × 10 = 3 nên khoảng cách là 10 km."
          },
          {
            "text": "0,3 km",
            "correct": false,
            "why": "0,3 là sự khác biệt về hệ số góc, không phải khoảng cách. Giải 3 = 0,3d được d = 10 km."
          }
        ],
        "why": "Đặt chi phí bằng nhau: 5 + 0,2d = 2 + 0,5d cho 3 = 0,3d nên d = 10 km.",
        "rule": "Hai mô hình tuyến tính được so sánh bằng cách giải phương trình của chúng cùng một lúc: việc giao nhau sẽ cho giá trị mà cả hai đều cho kết quả như nhau.",
        "formula": {
          "notation": "5 + 0,2d = 2 + 0,5d\n3 = 0,3d\nd = 3 0,3 = 10\nkiểm tra d = 10: 5 + 2 = 7 và 2 + 5 = 7\ntrên 10 km: 5 + 0,2d rẻ hơn",
          "meaning": "Giao điểm là nơi hai mô hình cho ra cùng một đầu ra. Một bên là mô hình lớn hơn và bên kia là mô hình lớn hơn.",
          "example": "Ở 10 km cả hai mức giá đều có giá £ 7. Ở quãng đường 5 km, chuyến thứ hai có giá £4,50 và chuyến đầu tiên là £6, vì vậy chuyến thứ hai sẽ rẻ hơn khi đi qua đường ngang."
        },
        "quickGo": {
          "prompt": "Một hợp đồng điện thoại có giá 12 + 0,10g và hợp đồng thứ hai có giá 20. Chúng có giá như nhau là bao nhiêu gigabyte?",
          "choices": [
            {
              "text": "80",
              "correct": true,
              "why": "Đặt 12 + 0,10g = 20: thì 0,10g = 8 và g = 80."
            },
            {
              "text": "8",
              "correct": false,
              "why": "8 là chi phí còn lại sau khi trừ đi cước phí hàng tháng. Chia 8 cho 0,10 để được g = 80."
            },
            {
              "text": "200",
              "correct": false,
              "why": "Số tiền này chia 20 cho 0,10 và bỏ qua khoản phí hàng tháng £12. Giải 12 + 0,10g = 20 được 80."
            },
            {
              "text": "20",
              "correct": false,
              "why": "20 là giá của hợp đồng thứ hai. Hợp đồng đầu tiên khớp với nó khi 12 + 0,10g = 20, cho g = 80."
            }
          ],
          "why": "Đặt 12 + 0,10g = 20: thì 0,10g = 8 và g = 80."
        }
      }
    ]
  },
  "quadratics": {
    "hook": "Một khu vườn hình chữ nhật có chiều dài hơn chiều rộng 5m và có diện tích 24m2. Nếu chiều rộng là x thì diện tích là x(x + 5) = 24. Khai triển sẽ cho một phương trình bậc hai và giải phương trình đó sẽ có một chiều rộng phù hợp.",
    "why": "Một bậc hai liên kết hai đại lượng khi một đại lượng phụ thuộc vào bình phương của đại lượng kia, do đó đồ thị của nó là một đường cong chứ không phải là một đường thẳng. Nghiệm của nó là nơi đường cong gặp trục x và có thể có hai, một hoặc không có. Phân tích thành nhân tử, hoàn thiện bình phương và phân biệt, mỗi loại đọc một đặc điểm khác nhau của cùng một đường cong.",
    "summary": [
      "Bạn có thể liên kết các nghiệm của một phương trình bậc hai với các giao điểm x của parabol của nó không?",
      "Bạn có thể giải một phương trình bậc hai bằng cách phân tích thành nhân tử và tích bằng 0 không?",
      "Bạn có thể sử dụng việc hoàn thành bình phương để tìm điểm đỉnh không?",
      "Bạn có thể sử dụng phân biệt để cho biết một phương trình bậc hai có bao nhiêu nghiệm thực không?"
    ],
    "sections": [
      {
        "heading": "Một bậc hai mô tả một đường cong. Nghiệm của nó là nơi đường cong gặp trục",
        "paragraphs": [
          "Biểu thức bậc hai có hạng tử x² là lũy thừa cao nhất, chẳng hạn như x² + 5x + 6. Đồ thị của nó là một parabol, một hình chữ U trơn, mở lên khi hệ số x² dương và mở xuống khi hệ số âm. Nghiệm của phương trình là các giá trị x trong đó đường cong đi qua trục x, trong đó biểu thức bằng 0. Những giá trị đó được gọi là nghiệm hoặc giao điểm với trục hoành.",
          "Một parabol có thể đi qua trục hai lần, chạm vào nó một lần hoặc trượt trục, vì vậy một phương trình bậc hai có thể có hai, một hoặc không có nghiệm thực. Biệt thức là b² − 4ac đối với một số bậc hai có dạng ax² + bx + c = 0. Biệt thức dương cho hai nghiệm, 0 cho một nghiệm lặp lại và biệt thức âm cho không có nghiệm thực. Đồ thị và đại số phải phù hợp với nhau, do đó sự bất đồng sẽ dẫn đến sai sót."
        ],
        "keyTerms": [
          "bậc hai",
          "parabol",
          "nghiệm",
          "biệt thức"
        ],
        "question": "Một phương trình bậc hai có bao nhiêu nghiệm thực nếu biệt thức của nó âm?",
        "choices": [
          {
            "text": "Không có",
            "correct": true,
            "why": "Giá trị âm dưới căn bậc hai không có căn bậc hai thực sự, do đó parabol không cắt trục x."
          },
          {
            "text": "Hai",
            "correct": false,
            "why": "Hai nghiệm thực cần có một biệt thức dương. Giá trị âm không thể có căn bậc hai như số thực."
          },
          {
            "text": "Một nghiệm lặp đi lặp lại",
            "correct": false,
            "why": "Một nghiệm lặp lại xảy ra khi phân biệt bằng 0, không âm."
          },
          {
            "text": "bốn",
            "correct": false,
            "why": "Một phương trình bậc hai có bậc hai nên nó có thể có nhiều nhất hai nghiệm thực."
          }
        ],
        "why": "Biệt thức âm đặt một số âm dưới căn bậc hai, do đó không có nghiệm thực.",
        "rule": "Các nghiệm thực của một phương trình bậc hai là các giao điểm x của parabol của nó và dấu của biệt thức cho bạn biết có hai, một hay không.",
        "formula": {
          "notation": "y = ax² + bx + c\nΔ = b2 − 4ac\nΔ > 0: hai nghiệm thực\nΔ = 0: một nghiệm lặp lại\nΔ < 0: không có nghiệm thực",
          "meaning": "Phân biệt là phần dưới căn bậc hai trong công thức bậc hai. Dấu của nó quyết định số lần parabol gặp trục x.",
          "example": "Với x² − 6x + 10 = 0, Δ = (−6)² − 4(1)(10) = −4. Parabol không bao giờ cắt trục; bình phương hoàn chỉnh của nó là (x − 3)² + 1."
        },
        "quickGo": {
          "prompt": "Biệt thức của x² + 2x + 5 = 0 là gì?",
          "choices": [
            {
              "text": "−16",
              "correct": true,
              "why": "a = 1, b = 2 và c = 5, do đó Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Phép tính này trừ theo chiều ngược lại: 20 − 4 = 16. Công thức là b² − 4ac, cho kết quả −16."
            },
            {
              "text": "24",
              "correct": false,
              "why": "Công thức này cộng 4 và 20. Công thức trừ 4ac, cho 4 − 20 = −16."
            },
            {
              "text": "−24",
              "correct": false,
              "why": "Công thức này tính ra −4 − 20. Hạng tử đầu tiên b² dương 4, vì vậy Δ = 4 − 20 = −16."
            }
          ],
          "why": "a = 1, b = 2 và c = 5, do đó Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."
        }
      },
      {
        "heading": "Phân tích thành nhân tử có tác dụng vì tích chỉ bằng 0 khi hệ số bằng 0",
        "paragraphs": [
          "Tính chất tích bằng 0 nói rằng nếu hai thừa số nhân với 0 thì ít nhất một thừa số phải bằng 0. Vì vậy, nếu (x + 2)(x + 3) = 0 thì x + 2 = 0 hoặc x + 3 = 0, cho x = −2 hoặc x = −3. Giải mỗi dấu ngoặc là một phương trình bậc nhất vì x có lũy thừa 1. Tính chất biến một phương trình bậc hai thành hai phương trình bậc nhất đơn giản.",
          "Phân tích thành nhân tử đảo ngược việc mở rộng một cặp dấu ngoặc. Khai triển (x + 2)(x + 3) cho x² + 2x + 3x + 6 = x² + 5x + 6. Hằng số 6 là tích của 2 và 3, và hệ số ở giữa 5 là tổng của chúng. Khai triển các thừa số trở lại là một phép kiểm tra đáng tin cậy. Tính chất tích bằng 0 chỉ áp dụng khi tích bằng 0, vì vậy trước tiên hãy sắp xếp lại phương trình về 0."
        ],
        "keyTerms": [
          "tính chất tích bằng 0",
          "phân tích thành nhân tử",
          "phương trình bậc nhất",
          "hằng số"
        ],
        "question": "Giải (x + 2)(x + 3) = 0.",
        "choices": [
          {
            "text": "x = −2 hoặc x = −3",
            "correct": true,
            "why": "Đặt mỗi dấu ngoặc thành 0: x + 2 = 0 cho −2 và x + 3 = 0 cho −3."
          },
          {
            "text": "x = 2 hoặc x = 3",
            "correct": false,
            "why": "Đây là những số trong ngoặc sai dấu. Căn bậc 0 tạo nên dấu ngoặc bằng 0, vì vậy x = −2 hoặc −3."
          },
          {
            "text": "chỉ x = −2",
            "correct": false,
            "why": "Thuộc tính tích bằng 0 cho phép một trong hai thừa số bằng 0, vì vậy cả hai nghiệm đều là nghiệm."
          },
          {
            "text": "x = 5 hoặc x = 6",
            "correct": false,
            "why": "Năm và sáu đến từ các hệ số mở rộng. Thay vào đó, hãy giải từng dấu ngoặc bằng 0."
          }
        ],
        "why": "Tích số chỉ bằng 0 khi hệ số bằng 0, vì vậy mỗi dấu ngoặc được đặt bằng 0.",
        "rule": "Nếu tích của các thừa số bằng 0 thì ít nhất một thừa số bằng 0, vì vậy hãy đặt mỗi dấu ngoặc bằng 0 và giải.",
        "formula": {
          "notation": "(x + 2)(x + 3) = 0\nx + 2 = 0 hoặc x + 3 = 0\nx = −2 hoặc x = −3\nkhai triển: (x + 2)(x + 3) = x² + 5x + 6",
          "meaning": "Hằng số 6 là 2 × 3 và hệ số ở giữa 5 là 2 + 3. Mỗi dấu ngoặc đặt bằng 0 sẽ cho một nghiệm.",
          "example": "Với x² + 7x + 12 = 0, cặp 3 và 4 nhân với 12 và cộng với 7, do đó (x + 3)(x + 4) = 0 và x = −3 hoặc −4."
        },
        "quickGo": {
          "prompt": "Giải x² − 5x + 6 = 0.",
          "choices": [
            {
              "text": "x = 2 hoặc x = 3",
              "correct": true,
              "why": "Phân tích thành nhân tử thành (x − 2)(x − 3) = 0. Dấu ngoặc bằng 0 tại x = 2 và x = 3."
            },
            {
              "text": "x = −2 hoặc x = −3",
              "correct": false,
              "why": "Điều này đảo ngược các dấu hiệu của rễ. Các thừa số là (x − 2)(x − 3), nên nghiệm dương."
            },
            {
              "text": "x = 1 hoặc x = 6",
              "correct": false,
              "why": "Một và sáu nhân thành sáu nhưng cộng thành bảy chứ không phải năm. Cặp này cũng phải cộng với −5."
            },
            {
              "text": "x = 5 hoặc x = 6",
              "correct": false,
              "why": "Đây là các hệ số từ phương trình, không phải nghiệm. Thay vào đó, hãy đặt dấu ngoặc thành 0."
            }
          ],
          "why": "Phân tích thành nhân tử thành (x − 2)(x − 3) = 0. Dấu ngoặc bằng 0 tại x = 2 và x = 3."
        }
      },
      {
        "heading": "Hoàn thành bình phương và phân biệt trả lời các câu hỏi khác nhau",
        "paragraphs": [
          "Hoàn thành bình phương viết lại một phương trình bậc hai thành (x + p)² + q, cho thấy điểm đỉnh của nó. Đỉnh là điểm đỉnh của parabol, và đường thẳng đứng đi qua nó là trục đối xứng. Với y = (x + 3)² − 4, dấu ngoặc bằng 0 tại x = −3, khi đó y đạt giá trị nhỏ nhất là −4, nên điểm đỉnh là (−3, −4).",
          "Biệt thức trả lời một câu hỏi khác: có bao nhiêu nghiệm thực. Nó không cho biết điểm đỉnh. Biệt thức dương nghĩa là hai nghiệm, bằng 0 nghĩa là một nghiệm kép, và âm nghĩa là không có nghiệm thực. Nếu một bình phương bị trừ, chẳng hạn trong 5 − (x − 2)², điểm đỉnh là giá trị lớn nhất: 5 tại x = 2. Hãy chọn hoàn thành bình phương cho câu hỏi về điểm đỉnh và biệt thức để đếm nghiệm."
        ],
        "keyTerms": [
          "hoàn thành bình phương",
          "điểm đỉnh",
          "đỉnh",
          "trục đối xứng",
          "biệt thức"
        ],
        "question": "Điểm đỉnh của y = (x + 3)² − 4 là bao nhiêu?",
        "choices": [
          {
            "text": "(−3, −4)",
            "correct": true,
            "why": "Dấu ngoặc bằng 0 tại x = −3 và sau đó y = −4. Đây là điểm thấp nhất của parabol hướng lên."
          },
          {
            "text": "(3, −4)",
            "correct": false,
            "why": "Dấu ngoặc x + 3 bằng 0 tại x = −3, không phải 3. Tọa độ x có dấu ngược lại với dấu ngoặc."
          },
          {
            "text": "(−3, 4)",
            "correct": false,
            "why": "Hằng số bên ngoài dấu ngoặc là −4, do đó tọa độ y là −4, không phải 4."
          },
          {
            "text": "(4, −3)",
            "correct": false,
            "why": "Điều này hoán đổi tọa độ và thay đổi các dấu hiệu. Đỉnh là (−3, −4)."
          }
        ],
        "why": "Bình phương nhỏ nhất tại 0, xảy ra tại x = −3 và giá trị giá trị nhỏ nhất là −4.",
        "rule": "Một hình vuông hoàn chỉnh (x + p)² + q có điểm đỉnh tại (−p, q), trong khi phân biệt tính các nghiệm thực.",
        "formula": {
          "notation": "x² + 6x + 5 = (x + 3)² − 4\nđỉnh (−3, −4), giá trị nhỏ nhất\ntrục đối xứng: x = −3\nΔ = b2 − 4ac\n5 − (x − 2)² có tối đa 5 tại x = 2",
          "meaning": "Dấu ngoặc bằng 0 tại x = −p và q là giá trị giá trị nhỏ nhất hoặc tối đa tùy thuộc vào việc bình phương được cộng hay trừ.",
          "example": "x² − 6x + 10 = (x − 3)2 + 1 có điểm đỉnh (3, 1). Phân biệt của nó là 36 − 40 = −4, vì vậy nó không có nghiệm thực sự."
        },
        "quickGo": {
          "prompt": "Điểm đỉnh của y = (x − 5)2 + 3 là bao nhiêu?",
          "choices": [
            {
              "text": "(5, 3)",
              "correct": true,
              "why": "Dấu ngoặc bằng 0 tại x = 5 và giá trị khi đó là 3. Vì bình phương được thêm vào nên đây là giá trị nhỏ nhất."
            },
            {
              "text": "(−5, 3)",
              "correct": false,
              "why": "Dấu ngoặc x − 5 bằng 0 tại x = 5, không phải −5. Tọa độ x có dấu ngược lại với dấu ngoặc."
            },
            {
              "text": "(5, −3)",
              "correct": false,
              "why": "Hằng số bên ngoài dấu ngoặc là +3, do đó tọa độ y là 3."
            },
            {
              "text": "(−5, −3)",
              "correct": false,
              "why": "Cả hai dấu hiệu đều sai. Đỉnh là (5, 3)."
            }
          ],
          "why": "Dấu ngoặc bằng 0 tại x = 5 và giá trị khi đó là 3. Vì bình phương được thêm vào nên đây là giá trị nhỏ nhất."
        }
      }
    ]
  }
};
