import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_09: Record<string, TaughtLesson> = {
  "surds": {
    "hook": "Một hình vuông có diện tích là 2 mét vuông. Cạnh của nó là √2m. Tại sao √2 lại tốt hơn 1,414 ở giữa một phép tính?",
    "why": "Căn thức giữ các giá trị chính xác khi phép tính hoàn tác một hình vuông. Bạn có thể rút gọn, cộng, nhân và trục căn thức ở mẫu chúng bằng cách sử dụng quy tắc nhân và hiệu của hai bình phương và chỉ làm tròn một lần ở cuối.",
    "summary": [
      "Bạn có thể giải thích căn thức là gì và tại sao một nghiệm chính xác có thể đánh bại xấp xỉ thập phân không?",
      "Bạn có thể rút gọn căn bậc hai bằng cách lấy hệ số bình phương lớn nhất không?",
      "Bạn có thể cộng hoặc nhân các phân một cách chính xác và thu thập các phân tương tự không?",
      "Bạn có thể trục căn thức ở mẫu mẫu số một hạng tử bằng cách nhân với căn thức không?",
      "Bạn có thể trục căn thức ở mẫu mẫu số hai hạng tử bằng cách sử dụng liên hợp của nó và kiểm tra giá trị không?"
    ],
    "sections": [
      {
        "heading": "Căn nguyên chính xác là một số, không phải số thập phân",
        "paragraphs": [
          "Căn bậc hai của một số là giá trị mà khi bình phương cho chính số đó: √9 = 3 vì 3² = 9. Căn bậc hai của 2 là số dương có bình phương bằng 2; không có phân số nào bình phương chính xác bằng 2, nên √2 là số vô tỉ và số thập phân của nó không bao giờ dừng hoặc lặp lại. Một căn thức còn để ở dạng dấu căn được gọi là căn thức và giữ giá trị chính xác, còn 1,414 chỉ là giá trị gần đúng đến bốn chữ số.",
          "Một cạnh √2 mét cho diện tích chính xác là 2 mét vuông, nhưng làm tròn đến 1,414 sẽ cho 1,999396 và sai số tăng dần khi nhân chiều dài. Một căn thức có thể được rút gọn mà không cần xấp xỉ: 72 = 36 × 2 và √36 = 6, nên √72 = 6√2. Giá trị không đổi, chỉ cách viết thay đổi."
        ],
        "keyTerms": [
          "căn thức",
          "số vô tỉ",
          "căn bậc hai"
        ],
        "question": "Câu nào về √2 là đúng?",
        "choices": [
          {
            "text": "Nó vô tỉ nên không có phân số nào bằng nó một cách chính xác.",
            "correct": true,
            "why": "Không có phân số nào bình phương bằng 2, vì vậy √2 là số vô tỉ và số thập phân của nó không bao giờ dừng hoặc lặp lại."
          },
          {
            "text": "Chính xác là 1,414.",
            "correct": false,
            "why": "1,414 là một xấp xỉ làm tròn. Bình phương 1,414 cho kết quả là 1,999396, không hẳn bằng 2."
          },
          {
            "text": "Nó hợp lý vì số thập phân của nó lặp lại.",
            "correct": false,
            "why": "Số thập phân của √2 không bao giờ lặp lại và không bao giờ dừng lại, nên √2 là số vô tỉ."
          },
          {
            "text": "Nó không phải là một con số.",
            "correct": false,
            "why": "√2 là số dương có bình phương bằng 2, khoảng 1,414. Đó là số thực chứ không phải phân số."
          }
        ],
        "why": "Không có phân số nào bình phương chính xác bằng 2, vì vậy √2 là số vô tỉ và số thập phân của nó không bao giờ kết thúc hoặc lặp lại; 1,414 chỉ là con số gần đúng.",
        "rule": "Căn thức là một nghiệm chính xác còn lại ở dạng nghiệm, chẳng hạn như √2; số thập phân của nó chỉ là giá trị gần đúng vì nó không bao giờ kết thúc hoặc lặp lại.",
        "formula": {
          "notation": "cạnh √2 m: diện tích = (√2) 2 = 2 m 2\ncạnh 1,414 m: diện tích = 1,4142 = 1,999396 m2\n√72 = √(36 × 2) = 6√2",
          "meaning": "Căn thức đặt tên cho số chính xác, trong khi số thập phân làm tròn số đó. Rút gọn một căn sẽ thay đổi hình thức nhưng không thay đổi giá trị.",
          "example": "Làm tròn √2 thành 1,414 làm cho diện tích hình vuông hơi nhỏ. Giữ 6√2 thay vì √72 sẽ giữ giá trị chính xác trong khi sử dụng căn nhỏ hơn."
        },
        "quickGo": {
          "prompt": "Cái nào trong số này là một sự căn thức?",
          "choices": [
            {
              "text": "√7",
              "correct": true,
              "why": "7 không có thừa số bình phương và không có phân số bình phương của 7, vì vậy √7 là số vô tỉ và vẫn giữ nguyên như một số dư."
            },
            {
              "text": "√9",
              "correct": false,
              "why": "√9 = 3 chính xác, nên nó là số nguyên, không phải số dư."
            },
            {
              "text": "√16",
              "correct": false,
              "why": "√16 = 4 chính xác, nên nó là số nguyên, không phải số dư."
            },
            {
              "text": "√25",
              "correct": false,
              "why": "√25 = 5 chính xác, nên nó là số nguyên, không phải số dư."
            }
          ],
          "why": "7 không có thừa số bình phương và không có phân số bình phương của 7, vì vậy √7 là số vô tỉ và vẫn giữ nguyên như một số dư."
        }
      },
      {
        "heading": "Quy tắc tích số sẽ loại bỏ một hệ số bình phương",
        "paragraphs": [
          "Quy tắc nhân căn cho biết √(a × b) = √a × √b với a và b không âm. Điều này đúng vì bình phương vế phải cho √a × √b × √a × √b = a × b, và cả hai vế đều không âm. Một số chính phương là số nguyên bằng bình phương của một số nguyên, và thừa số chính phương lớn nhất cho dạng đơn giản nhất: √72 = √36 × √2 = 6√2. Dùng 9 × 8 cho 3√8 thì đúng nhưng chưa xong, vì 8 vẫn chứa thừa số chính phương 4.",
          "Quy tắc này cũng đúng theo chiều ngược lại khi nhân: √3 × √12 = √36 = 6 và √5 × √5 = 5. Số đứng trước dấu căn được gọi là hệ số và nhân với nhau: 2√3 × 4√5 = 8√15, trong đó các hệ số nhân với nhau và các số dưới dấu căn nhân với nhau."
        ],
        "keyTerms": [
          "quy tắc nhân căn",
          "số chính phương",
          "thừa số"
        ],
        "question": "Rút gọn √72.",
        "choices": [
          {
            "text": "6√2",
            "correct": true,
            "why": "Hệ số bình phương lớn nhất của 72 là 36: √72 = √36 × √2 = 6√2."
          },
          {
            "text": "3√8",
            "correct": false,
            "why": "Điều này đúng nhưng chưa được rút gọn hoàn toàn, vì 8 vẫn chứa bình phương 4. Nó trở thành 6√2."
          },
          {
            "text": "36√2",
            "correct": false,
            "why": "√36 là 6, không phải 36. Rút gọn đúng là 6√2."
          },
          {
            "text": "8√3",
            "correct": false,
            "why": "72 không phải là 64 × 3 nên 8√3 không tương đương. Sử dụng 36 × 2 để có được 6√2."
          }
        ],
        "why": "Viết 72 thành 36 × 2, lấy căn của mỗi thừa số và nhận được 6√2.",
        "rule": "√(a × b) = √a × √b với a và b không âm, do đó rút gọn căn thức bằng cách lấy hệ số bình phương lớn nhất.",
        "formula": {
          "notation": "√(a × b) = √a × √b (a, b ≥ 0)\n√72 = √36 × √2 = 6√2\n√3 × √12 = √36 = 6\n2√3 × 4√5 = 8√15",
          "meaning": "Một thừa số bình phương có thể lấy căn nguyên làm căn số nguyên của nó. Các hệ số nhân riêng biệt với các số bên trong căn.",
          "example": "Hệ số 36 là một số chính phương có căn 6, để lại 2 ở dưới căn. Kiểm tra là 2 không có hệ số bình phương lớn hơn 1."
        },
        "quickGo": {
          "prompt": "Rút gọn √50.",
          "choices": [
            {
              "text": "5√2",
              "correct": true,
              "why": "Hệ số bình phương lớn nhất của 50 là 25: √50 = √25 × √2 = 5√2."
            },
            {
              "text": "2√5",
              "correct": false,
              "why": "Điều này hoán đổi căn và hệ số. √50 = √25 × √2 = 5√2, và 2√5 chỉ khoảng 4,47."
            },
            {
              "text": "25√2",
              "correct": false,
              "why": "√25 là 5, không phải 25. Rút gọn đúng là 5√2."
            },
            {
              "text": "10√2",
              "correct": false,
              "why": "10√2 có bình phương 200, không phải 50. Sử dụng √25 × √2 = 5√2."
            }
          ],
          "why": "Hệ số bình phương lớn nhất của 50 là 25: √50 = √25 × √2 = 5√2."
        }
      },
      {
        "heading": "Chỉ có thể cộng các căn thức đồng dạng",
        "paragraphs": [
          "Phép cộng hoạt động giống như gộp các hạng tử đồng dạng: 3√2 + 4√2 = 7√2 vì có bảy bản sao của √2. Nhưng √2 + √3 không phải là √5: ở dạng thập phân √2 + √3 ≈ 3,146, còn √5 ≈ 2,236. Các căn thức có cùng số dưới dấu căn sau khi rút gọn được gọi là căn thức đồng dạng.",
          "Trước tiên hãy rút gọn từng căn, vì các căn thức đồng dạng có thể đang ẩn: √18 = 3√2 và √8 = 2√2, nên √18 + √8 = 5√2. Nếu phần dưới dấu căn khớp nhau thì cộng các hệ số; nếu không, hãy giữ nguyên biểu thức chính xác."
        ],
        "keyTerms": [
          "căn thức đồng dạng",
          "hệ số",
          "rút gọn"
        ],
        "question": "Rút gọn √18 + √8.",
        "choices": [
          {
            "text": "5√2",
            "correct": true,
            "why": "√18 = 3√2 và √8 = 2√2, nên tổng là 5√2."
          },
          {
            "text": "√26",
            "correct": false,
            "why": "Bạn không thể thêm các số dưới căn. Rút gọn trước: 3√2 + 2√2 = 5√2."
          },
          {
            "text": "5√10",
            "correct": false,
            "why": "Điều này nhân các số dưới căn thay vì để lại √2. Tổng là 5√2."
          },
          {
            "text": "6√2",
            "correct": false,
            "why": "Rút gọn từng nghiệm trước: √18 = 3√2 và √8 = 2√2. Khi đó 3 + 2 = 5, được 5√2."
          }
        ],
        "why": "Rút gọn thành 3√2 + 2√2, sau đó thu thập các hệ số để được 5√2.",
        "rule": "Chỉ cộng hoặc trừ các căn thức khi chúng giống nhau: trước tiên hãy rút gọn mọi nghiệm, sau đó thu thập các hệ số của các nghiệm phù hợp.",
        "formula": {
          "notation": "3√2 + 4√2 = 7√2\n√2 + √3 giữ nguyên là √2 + √3\n√18 + √8 = √(9×2) + √(4×2) = 3√2 + 2√2 = 5√2\nkiểm tra: √18 ≈ 4.243, √8 ≈ 2.828, tổng ≈ 7.071 = 5√2",
          "meaning": "Căn thức hoạt động giống như các thuật ngữ đại số: các nghiệm khớp giống như các thuật ngữ có hệ số cộng lại. Không giống như rễ không thể kết hợp thành một căn.",
          "example": "Vì √18 ≈ 4.243 và √8 ≈ 2.828 nên tổng bằng khoảng 7.071, khớp với 5√2. Việc kiểm tra số thập phân xác nhận dạng rút gọn."
        },
        "quickGo": {
          "prompt": "Rút gọn √75 + √12.",
          "choices": [
            {
              "text": "7√3",
              "correct": true,
              "why": "√75 = 5√3 và √12 = 2√3, nên tổng là 7√3."
            },
            {
              "text": "√87",
              "correct": false,
              "why": "Bạn không thể thêm các số dưới căn. Rút gọn thành 5√3 + 2√3 = 7√3."
            },
            {
              "text": "7√15",
              "correct": false,
              "why": "Điều này kết hợp các số bên trong căn một cách sai lầm. Cả hai đều rút gọn thành bội số của √3, cho kết quả là 7√3."
            },
            {
              "text": "5√3",
              "correct": false,
              "why": "Điều này chỉ giữ √75. √12 rút gọn thành 2√3, do đó 5√3 + 2√3 = 7√3."
            }
          ],
          "why": "√75 = 5√3 và √12 = 2√3, nên tổng là 7√3."
        }
      },
      {
        "heading": "Trục căn thức ở mẫu giữ giá trị",
        "paragraphs": [
          "Có thể để căn ở mẫu số của một phân số, nhưng những phân số như vậy khó so sánh hoặc cộng. Để trục căn thức ở mẫu, hãy viết lại phân số với mẫu số là số nguyên bằng cách nhân cả tử và mẫu với cùng một số, tức là nhân với 1. Với 6/√3, nhân cả hai với √3 để được 6√3/3 = 2√3.",
          "Mẫu hai hạng tử như 3 + √2 cần biểu thức liên hợp của nó: hai hạng tử tương tự nhưng đổi dấu ở giữa, tức 3 − √2. Tích của chúng là 9 − 2 = 7 vì các hạng tử chéo triệt tiêu theo hằng đẳng thức hiệu hai bình phương, (a + b)(a − b) = a² − b². Nhân cả tử và mẫu ta được 1/(3 + √2) = (3 − √2)/7; kiểm tra bằng giá trị thập phân cho thấy giá trị không đổi."
        ],
        "keyTerms": [
          "trục căn thức ở mẫu",
          "mẫu số",
          "biểu thức liên hợp"
        ],
        "question": "Rút gọn mẫu số của 1/(3 + √2).",
        "choices": [
          {
            "text": "(3 − √2)/7",
            "correct": true,
            "why": "Nhân trên và dưới với 3 − √2. Đáy trở thành 9 − 2 = 7, để lại (3 − √2)/7."
          },
          {
            "text": "(3 + √2)/7",
            "correct": false,
            "why": "Tử số phải sử dụng liên hợp 3 − √2, không phải 3 + √2. Câu trả lời là (3 − √2)/7."
          },
          {
            "text": "(3 − √2)/9",
            "correct": false,
            "why": "Đáy là (3 + √2)(3 − √2) = 9 − 2 = 7, không phải 9. Câu trả lời là (3 − √2)/7."
          },
          {
            "text": "1/(3 − √2)",
            "correct": false,
            "why": "Điều này thay đổi giá trị mà không nhân trên và dưới với cùng một liên hợp. Trục căn thức ở mẫu cho (3 − √2)/7."
          }
        ],
        "why": "Nhân phần trên và phần dưới với 3 − √2 để phần dưới trở thành 9 − 2 = 7.",
        "rule": "Để trục căn thức ở mẫu mẫu số với hai hạng tử, hãy nhân tử số và mẫu số với liên hợp, đổi dấu giữa các hạng tử.",
        "formula": {
          "notation": "6/√3 × √3/√3 = 6√3/3 = 2√3\n1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7\n(5 − √3)(5 + √3) = 25 − 3 = 22",
          "meaning": "Nhân với một phân số bằng 1 sẽ thay đổi dạng mà không thay đổi giá trị. Liên hợp xóa căn khỏi mẫu số hai hạng tử.",
          "example": "Mẫu số (3 + √2)(3 − √2) là hiệu của hai bình phương, do đó các hạng tử thừa số triệt tiêu và chỉ còn lại 9 − 2 = 7. Giá trị thập phân trước và sau khoảng 0,2265."
        },
        "quickGo": {
          "prompt": "Trục căn thức ở mẫu 8/√2.",
          "choices": [
            {
              "text": "4√2",
              "correct": true,
              "why": "Nhân trên và dưới với √2: 8√2/2 = 4√2."
            },
            {
              "text": "8√2",
              "correct": false,
              "why": "Mẫu số trở thành 2, vì vậy 8√2 phải chia cho 2 để có 4√2."
            },
            {
              "text": "4",
              "correct": false,
              "why": "Tử số vẫn chứa √2. Câu trả lời đúng là 4√2, không phải 4."
            },
            {
              "text": "2√2",
              "correct": false,
              "why": "8 2 = 4 nên đáp án là 4√2 chứ không phải 2√2."
            }
          ],
          "why": "Nhân trên và dưới với √2: 8√2/2 = 4√2."
        }
      }
    ]
  },
  "completing-square": {
    "hook": "Một sân hình vuông có kích thước x mét x mét. Hai dải, mỗi dải rộng 3 mét, chạy dọc theo hai bên. Hình dạng mới gần như là hình vuông nhưng lại thiếu một góc vuông. Diện tích lúc này là x² + 6x. Góc vuông nào sẽ hoàn thiện hình thành một hình vuông hoàn chỉnh?",
    "why": "Việc hoàn thành bình phương thường được đưa ra dưới dạng danh sách các bước mà không có lý do. Bức tranh sân trong cho thấy lý do: một nửa hệ số x là chiều rộng dải và hình vuông của nó là góc bị thiếu. Việc cộng và trừ góc đó sẽ giữ nguyên giá trị. Sau khi hình vuông hoàn thành rõ ràng, các điểm đỉnh và giải pháp sẽ diễn ra trực tiếp.",
    "summary": [
      "Bạn có thể giải thích tại sao việc hoàn thành bình phương lại sử dụng một nửa hệ số x không?",
      "Bạn có thể viết phương trình bậc hai ở dạng bình phương bằng cách cộng và trừ góc không?",
      "Bạn có thể đọc được điểm đỉnh và trục đối xứng từ hình vuông đã hoàn thành không?",
      "Bạn có thể giải một phương trình bằng cách hoàn thành bình phương và lấy cả hai căn bậc hai không?"
    ],
    "sections": [
      {
        "heading": "Một hình vuông và hai dải bằng nhau để lại một vết khía",
        "paragraphs": [
          "x² + 6x chưa phải là một bình phương hoàn chỉnh vì nó không phải là một dấu ngoặc nhân với chính nó. x² là bình phương cạnh x. 6x là hai dải bằng nhau, mỗi dải 3x, chạy dọc hai cạnh. Chia 6 thành 3 + 3 cho chiều rộng mỗi dải bằng một nửa hệ số của x. Hình thu được là một hình vuông cộng với hai dải, còn thiếu một góc vuông.",
          "Góc còn thiếu có kích thước 3 × 3, diện tích 9. Cộng nó vào ta có x² + 6x + 9, bằng (x + 3)². Khai triển dấu ngoặc cho x² + 3x + 3x + 9, tức bốn phần giống nhau. Tìm góc còn thiếu đó chính là ý nghĩa của việc hoàn thành bình phương. Hệ số 6 được chia đôi vì hai dải bằng nhau, rồi bình phương 3 để có góc còn thiếu."
        ],
        "keyTerms": [
          "bình phương hoàn chỉnh",
          "hoàn thành bình phương",
          "hệ số"
        ],
        "question": "Số nào hoàn thành bình phương của x² + 6x?",
        "choices": [
          {
            "text": "9",
            "correct": true,
            "why": "Một nửa của 6 là 3, và 3² = 9. Cộng 9 sẽ có (x + 3)²."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Sáu là hệ số của x. Góc còn thiếu là bình phương của một nửa hệ số đó, 3² = 9."
          },
          {
            "text": "3",
            "correct": false,
            "why": "Ba là chiều rộng dải, một nửa của 6. Góc còn thiếu có diện tích 3 × 3 = 9."
          },
          {
            "text": "36",
            "correct": false,
            "why": "Điều này bình phương toàn bộ hệ số 6. Trước tiên hãy chia đôi nó, sau đó bình phương: 3² = 9."
          }
        ],
        "why": "Góc còn thiếu có cạnh bằng một nửa hệ số x nên diện tích của nó là 3 = 9.",
        "rule": "Để hoàn thành bình phương của x² + bx, hãy cộng bình phương của một nửa b.",
        "formula": {
          "notation": "x² + 6x\nmột nửa của 6 = 3\n(x + 3)² = x² + 6x + 9\ngóc thiếu = 3² = 9\nx² + 10x + 25 = (x + 5)²",
          "meaning": "Hai dải bằng nhau, mỗi dải có chiều rộng bằng một nửa hệ số x. Góc là một hình vuông có nửa chiều rộng đó.",
          "example": "x² + 10x cần một nửa của 10, tức là 5, khi đó 5² = 25, ta có (x + 5)². x² − 8x nhu cầu (−4)2 = 16, cho (x − 4)2."
        },
        "quickGo": {
          "prompt": "Số nào hoàn thành bình phương của x² + 14x?",
          "choices": [
            {
              "text": "49",
              "correct": true,
              "why": "Một nửa của 14 là 7, và 7² = 49, cho (x + 7)²."
            },
            {
              "text": "14",
              "correct": false,
              "why": "Mười bốn là hệ số của x. Bạn cần hình vuông của một nửa của nó."
            },
            {
              "text": "7",
              "correct": false,
              "why": "Bảy là chiều rộng dải. Góc còn thiếu có diện tích 7 = 49."
            },
            {
              "text": "196",
              "correct": false,
              "why": "Điều này bình phương toàn bộ hệ số 14. Trước tiên hãy chia đôi nó, sau đó bình phương: 7² = 49."
            }
          ],
          "why": "Một nửa của 14 là 7, và 7² = 49, cho (x + 7)²."
        }
      },
      {
        "heading": "Thêm góc, sau đó lấy nó ra",
        "paragraphs": [
          "Khi đã có một hằng số, hãy cộng và trừ cùng một bình phương trong biểu thức để giá trị không đổi. Với x² + 6x + 5, viết lại thành (x² + 6x + 9) − 9 + 5. Hằng số là số không đi kèm x, ở đây là 5. Cộng 9 rồi trừ 9 triệt tiêu nhau và giữ nguyên giá trị với mọi x.",
          "Dạng bình phương là (x + 3)² − 4, vì −9 + 5 = −4. Dấu của số hạng nửa tuân theo dấu của hạng tử x: x² − 6x dùng (x − 3)² rồi trừ 9. Có thể kiểm tra bằng cách khai triển ngược: (x + 3)² − 4 = x² + 6x + 9 − 4 = x² + 6x + 5. Luôn khai triển để kiểm tra dấu."
        ],
        "keyTerms": [
          "dạng bình phương",
          "hằng số",
          "khai triển"
        ],
        "question": "Viết x² + 6x + 5 ở dạng dạng bình phương.",
        "choices": [
          {
            "text": "(x + 3)² − 4",
            "correct": true,
            "why": "Cộng và trừ 9: (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4."
          },
          {
            "text": "(x + 3)² − 9",
            "correct": false,
            "why": "Điều này trừ đi 9 nhưng bỏ đi +5 ban đầu. Cộng −9 + 5 = −4."
          },
          {
            "text": "(x + 3)² + 5",
            "correct": false,
            "why": "Điều này giữ nguyên +5 mà không trừ đi 9. Giá trị này sẽ quá lớn."
          },
          {
            "text": "(x + 6)² − 31",
            "correct": false,
            "why": "Dấu ngoặc sử dụng toàn bộ hệ số 6 thay vì một nửa. Một nửa của 6 là 3."
          }
        ],
        "why": "Cộng 9 bên trong hình vuông và trừ 9 bên ngoài, sau đó kết hợp −9 + 5 = −4.",
        "rule": "Hoàn thành bình phương bằng cách cộng và trừ góc, sau đó kết hợp các hằng số còn lại.",
        "formula": {
          "notation": "x² + 6x + 5\n= (x² + 6x + 9) − 9 + 5\n= (x + 3)² − 4\nx 2 − 8x + 11 = (x − 4) 2 − 16 + 11 = (x − 4) 2 − 5",
          "meaning": "Cộng và trừ cùng một hình vuông sẽ giữ cho biểu thức bằng biểu thức ban đầu. Dấu bên trong ngoặc trùng với dấu của hạng tử x.",
          "example": "Với x² − 8x + 11, một nửa của −8 là −4, có bình phương bằng 16. Có dạng (x − 4)² − 16 + 11 = (x − 4)² − 5."
        },
        "quickGo": {
          "prompt": "Viết x² + 10x + 7 ở dạng dạng bình phương.",
          "choices": [
            {
              "text": "(x + 5)² − 18",
              "correct": true,
              "why": "Một nửa của 10 là 5 và 5² = 25. Khi đó 7 − 25 = −18, cho (x + 5)² − 18."
            },
            {
              "text": "(x + 5)² − 25",
              "correct": false,
              "why": "Điều này trừ đi 25 nhưng giảm +7 ban đầu. Kết hợp 7 − 25 = −18."
            },
            {
              "text": "(x + 5)2 + 7",
              "correct": false,
              "why": "Điều này giữ +7 và quên trừ 25 đã hoàn thành bình phương."
            },
            {
              "text": "(x + 5)² − 7",
              "correct": false,
              "why": "Hằng số bên ngoài là 7 − 25 = −18, không phải −7."
            }
          ],
          "why": "Một nửa của 10 là 5 và 5² = 25. Khi đó 7 − 25 = −18, cho (x + 5)² − 18."
        }
      },
      {
        "heading": "Hình vuông hoàn chỉnh thể hiện điểm đỉnh",
        "paragraphs": [
          "Một bình phương không bao giờ âm. Với y = (x + 3)² − 4, giá trị nhỏ nhất của (x + 3)² là 0, đạt tại x = −3. Vì vậy toàn bộ biểu thức có giá trị nhỏ nhất −4 tại x = −3, cho điểm đỉnh là (−3, −4). Đường thẳng đứng đi qua đỉnh là trục đối xứng, ở đây là x = −3, và đường cong phản chiếu ở mỗi bên.",
          "Nếu bình phương bị trừ đi thì điểm đỉnh là giá trị lớn nhất. Với y = 5 − (x − 2)², bình phương nhỏ nhất bằng 0 và bị lấy đi, nên giá trị lớn nhất là 5 tại x = 2. Dấu đứng trước dấu ngoặc quyết định giá trị nhỏ nhất hay lớn nhất, còn dấu bên trong dấu ngoặc cho biết tọa độ x của đỉnh, với dấu bị đảo ngược."
        ],
        "keyTerms": [
          "điểm đỉnh",
          "đỉnh",
          "giá trị nhỏ nhất",
          "giá trị lớn nhất",
          "trục đối xứng"
        ],
        "question": "Giá trị nhỏ nhất của y = (x + 3)² − 4 là bao nhiêu?",
        "choices": [
          {
            "text": "−4",
            "correct": true,
            "why": "Bình phương nhỏ nhất tại x = −3, trong đó nó bằng 0, do đó y đạt giá trị nhỏ nhất là −4."
          },
          {
            "text": "3",
            "correct": false,
            "why": "Ba liên quan đến tọa độ x, không phải giá trị giá trị nhỏ nhất. Tọa độ x là −3 và y là −4."
          },
          {
            "text": "−3",
            "correct": false,
            "why": "−3 là tọa độ x nơi xảy ra mức giá trị nhỏ nhất, chứ không phải giá trị giá trị nhỏ nhất."
          },
          {
            "text": "4",
            "correct": false,
            "why": "Hằng số là −4, nên giá trị nhỏ nhất là −4, không phải 4."
          }
        ],
        "why": "Dấu ngoặc bằng 0 tại x = −3, do đó giá trị nhỏ nhất của y là −4.",
        "rule": "Một hình vuông hoàn chỉnh (x + p)² + q có đỉnh (−p, q), giá trị nhỏ nhất khi cộng hình vuông và lớn nhất khi trừ đi.",
        "formula": {
          "notation": "y = (x + 3)² − 4\n(x + 3)² ≥ 0\ngiá trị nhỏ nhất −4 tại x = −3 → đỉnh (−3, −4)\ntrục đối xứng: x = −3\ny = 5 − (x − 2)² có cực đại 5 tại x = 2",
          "meaning": "Dấu ngoặc có thể bằng 0 nhưng không bao giờ âm. Hằng số sau dấu ngoặc đặt giá trị giá trị nhỏ nhất hoặc tối đa.",
          "example": "Với y = (x − 4)² − 5, dấu ngoặc bằng 0 tại x = 4, do đó giá trị nhỏ nhất là −5 tại đỉnh (4, −5)."
        },
        "quickGo": {
          "prompt": "Giá trị lớn nhất của y = 7 − (x − 1) 2 là bao nhiêu?",
          "choices": [
            {
              "text": "7",
              "correct": true,
              "why": "Bình phương bằng 0 tại x = 1, và trừ 0 để lại giá trị lớn nhất có thể có, 7."
            },
            {
              "text": "1",
              "correct": false,
              "why": "Một là tọa độ x nơi xảy ra mức tối đa, không phải giá trị tối đa."
            },
            {
              "text": "−1",
              "correct": false,
              "why": "Trừ bình phương không bao giờ có thể làm cho y vượt quá 7. Tối đa là 7."
            },
            {
              "text": "6",
              "correct": false,
              "why": "Sáu là giá trị tại x = 0, không phải là giá trị tối đa. Bình phương bằng 0 tại x = 1, cho kết quả 7."
            }
          ],
          "why": "Bình phương bằng 0 tại x = 1, và trừ 0 để lại giá trị lớn nhất có thể có, 7."
        }
      },
      {
        "heading": "Động thái tương tự giải phương trình",
        "paragraphs": [
          "Hoàn thành bình phương cũng giải được các phương trình không phân tích thành nhân tử. Với x² + 4x + 1 = 0, viết vế trái thành (x + 2)² − 3 = 0, nên (x + 2)² = 3. Mỗi số dương có hai căn bậc hai, một dương và một âm, nên x + 2 = √3 hoặc x + 2 = −√3. Điều đó cho x = −2 + √3 hoặc x = −2 − √3. Chỉ lấy nghiệm dương sẽ làm mất một nghiệm.",
          "Công thức nghiệm của phương trình bậc hai là quá trình tương tự, làm một lần với các chữ a, b và c. Công thức có ± vì phương trình bình phương có hai nghiệm. Phần nằm dưới căn bậc hai là biệt thức, quyết định có hai nghiệm, một nghiệm kép hay không có nghiệm thực. Một nghiệm viết bằng căn thức là đáp án chính xác và có thể để nguyên dạng đó."
        ],
        "keyTerms": [
          "căn bậc hai",
          "công thức nghiệm của phương trình bậc hai",
          "nghiệm"
        ],
        "question": "Giải x² + 4x + 1 = 0 bằng cách hoàn thành bình phương.",
        "choices": [
          {
            "text": "x = −2 ± √3",
            "correct": true,
            "why": "Hoàn thành bình phương ta có (x + 2)² = 3, do đó x + 2 = ±√3 và x = −2 ± √3."
          },
          {
            "text": "x = −2 ± 3",
            "correct": false,
            "why": "Bình phương bằng 3, nên lấy căn bậc hai của 3 chứ không phải 3."
          },
          {
            "text": "x = 2 ± √3",
            "correct": false,
            "why": "Tọa độ x có dấu ngược lại với dấu ngoặc: x + 2 = ±√3 cho x = −2 ± √3."
          },
          {
            "text": "x = −4 ± √3",
            "correct": false,
            "why": "Một nửa của 4 là 2, nên dấu ngoặc là (x + 2)² chứ không phải (x + 4)²."
          }
        ],
        "why": "Hoàn thành bình phương, cô lập hình vuông, sau đó lấy cả căn bậc hai dương và âm.",
        "rule": "Để giải bằng cách hoàn thành bình phương, hãy tách một bình phương, lấy cả hai căn bậc hai và rút gọn từng căn.",
        "formula": {
          "notation": "x² + 4x + 1 = 0\n(x + 2)² − 3 = 0\n(x + 2)2 = 3\nx + 2 = ±√3\nx = −2 ± √3",
          "meaning": "Di chuyển hằng số sẽ cô lập hình vuông hoàn hảo. Lấy cả hai căn bậc hai sẽ cho hai nghiệm, như dấu ± ghi lại.",
          "example": "Với x² + 6x + 2 = 0, việc hoàn thành bình phương sẽ có (x + 3)² = 7, do đó x = −3 + √7 hoặc x = −3 − √7."
        },
        "quickGo": {
          "prompt": "Giải x² + 2x − 4 = 0 bằng cách hoàn thành bình phương.",
          "choices": [
            {
              "text": "x = −1 ± √5",
              "correct": true,
              "why": "Một nửa của 2 là 1, vì vậy (x + 1)² − 1 − 4 = 0 cho (x + 1)² = 5 và x = −1 ± √5."
            },
            {
              "text": "x = 1 ± √5",
              "correct": false,
              "why": "Dấu ngoặc x + 1 = 0 cho x = −1, do đó dấu đứng trước 1 là âm."
            },
            {
              "text": "x = −1 ± 5",
              "correct": false,
              "why": "Bình phương bằng 5 nên lấy căn bậc hai của 5 chứ không phải 5."
            },
            {
              "text": "x = −2 ± √5",
              "correct": false,
              "why": "Một nửa của 2 là 1, nên dấu ngoặc là (x + 1)² chứ không phải (x + 2)²."
            }
          ],
          "why": "Một nửa của 2 là 1, vì vậy (x + 1)² − 1 − 4 = 0 cho (x + 1)² = 5 và x = −1 ± √5."
        }
      }
    ]
  }
};
