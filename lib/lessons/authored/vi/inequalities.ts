import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "inequalities",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán GCSE, đại số: bất phương trình bậc nhất, tập nghiệm trên trục số, bất phương trình kép và nghiệm nguyên",
    "level": "Từ Key Stage 3 đến GCSE",
    "note": "Phạm vi được đối chiếu với nội dung môn Toán GCSE đã công bố. Mọi phần giải thích, ví dụ, luyện tập, đánh giá và phần chuyển thể sang bối cảnh xe giao hàng đều là nội dung gốc. Không có văn bản nào từ đề cương, sách giáo khoa hay đề thi được sao chép lại."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Giải một bất phương trình bậc nhất và biểu diễn tập nghiệm của nó trên trục số.",
      "evidence": "Học viên giải 4x − 3 ≤ 17 được x ≤ 5, vẽ một chấm tròn đặc tại 5 với mũi tên hướng sang trái, và kiểm tra rằng 5 thỏa mãn bất phương trình còn 6 thì không."
    },
    {
      "statement": "Giải thích vì sao khi nhân hoặc chia cho một số âm thì bất phương trình đổi chiều, và áp dụng đúng quy tắc.",
      "evidence": "Học viên giải −3x + 2 > 11 được x < −3, nêu rằng chia cho −3 làm đổi chiều, và kiểm tra một giá trị ở mỗi phía của −3."
    },
    {
      "statement": "Giải một bất phương trình kép và liệt kê các nghiệm nguyên của nó.",
      "evidence": "Học viên giải −2 ≤ 2x + 4 < 10 được −3 ≤ x < 3 và liệt kê −3, −2, −1, 0, 1 và 2, loại 3 vì cận trên là nghiêm ngặt."
    },
    {
      "statement": "Chuyển một điều kiện ràng buộc diễn đạt bằng lời thành bất phương trình và diễn giải kết quả trong ngữ cảnh.",
      "evidence": "Học viên mô hình hóa ngân sách £20 với phí vào cửa £5 và giá vé £3 thành 3n + 5 ≤ 20, giải được n ≤ 5, và nêu rằng có thể mua nhiều nhất năm vé."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Giải 5x + 4 = 19, trình bày từng phép toán nghịch đảo.",
        "answer": "Trừ 4 ở cả hai vế để được 5x = 15, rồi chia cả hai vế cho 5 để được x = 3. Cùng một phép toán được áp dụng cho cả hai vế để giữ phương trình cân bằng.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Trên trục số, số nào lớn hơn, −2 hay −5?",
        "answer": "−2 lớn hơn vì nó nằm bên phải −5. Lớn hơn nghĩa là nằm xa hơn về bên phải, nên số âm nào gần 0 hơn thì lớn hơn số âm xa 0 hơn.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "≤ có nghĩa là gì, và nó khác < như thế nào?",
        "answer": "≤ nghĩa là nhỏ hơn hoặc bằng, nên giá trị ở biên được tính. < nghĩa là nhỏ hơn một cách nghiêm ngặt, nên giá trị ở biên không được tính. Sự khác biệt đó quyết định chấm tròn được tô đặc hay để rỗng.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Thang máy chỉ chở được nhiều nhất 400 kg. Mỗi thùng hàng nặng 25 kg và người khuân vác nặng 80 kg. Nếu người khuân vác cùng đi thang máy, thang máy chở được bao nhiêu thùng hàng nguyên?",
    "why": "Một phương trình yêu cầu một giá trị, còn một bất phương trình yêu cầu một khoảng giá trị thỏa mãn một giới hạn. Cách giải giống như với phương trình, trừ khi nhân hoặc chia cho một số âm: khi đó phải đổi chiều bất phương trình và hình dung trục số bị phản chiếu."
  },
  "explanation": [
    {
      "heading": "Nghiệm là một khoảng, không phải một số duy nhất",
      "paragraphs": [
        "Bất phương trình so sánh hai biểu thức thay vì khẳng định chúng bằng nhau. x > 3 đúng với mọi số lớn hơn 3. Do đó, nghiệm là cả một tập hợp số. Trên trục số, vẽ một vòng tròn trống tại 3. Vòng tròn này cho biết 3 không được bao gồm. Một mũi tên chỉ sang phải thể hiện các giá trị thỏa mãn. Đối với x ≥ 3, hãy tô kín vòng tròn vì 3 được bao include. Biên và hướng là hai thông tin riêng biệt. Hãy thể hiện cả hai.",
        "Giải bất phương trình bằng các bước tương tự như giải phương trình. Xét 4x − 3 ≤ 17. Cộng 3 vào cả hai vế: 4x ≤ 20. Chia cho 4: x ≤ 5. Cộng hoặc trừ cùng một lượng sẽ dịch chuyển cả hai vế như nhau. Thứ tự không thay đổi. Nhân hoặc chia cho một số dương sẽ thay đổi tỷ lệ cả hai vế theo cùng một hệ số. Điều này cũng giữ nguyên thứ tự. Các bước này an toàn với cùng lý do chúng an toàn trong phương trình.",
        "Kiểm tra đáp án bằng cách thay các giá trị vào. Đừng chỉ đọc lại bài làm của bạn. Đối với x ≤ 5, hãy thử 5 và 6. Tại x = 5, vế trái là 17, nhỏ hơn hoặc bằng 17. Tại x = 6, vế trái là 21, không thỏa mãn. Một giá trị ở bên trong và một giá trị ở bên ngoài sẽ kiểm tra biên và mũi tên. Một đáp án chỉ vượt qua bài kiểm tra biên có thể đã chỉ sai hướng."
      ],
      "taught": {
        "paragraphs": [
          "Bất đẳng thức so sánh hai biểu thức thay vì khẳng định chúng bằng nhau. Phát biểu x > 3 đúng với mọi số lớn hơn 3, nên tập nghiệm của nó là cả một khoảng. Trên trục số, một vòng tròn rỗng tại 3 đánh dấu biên giới không bao gồm 3, trong khi mũi tên sang phải chỉ ra các giá trị thỏa mãn. Với x ≥ 3, vòng tròn được tô đặc vì 3 được bao gồm.",
          "Giải bất đẳng thức với các bước tương tự như giải phương trình: 4x − 3 ≤ 17 trở thành 4x ≤ 20 rồi đến x ≤ 5. Cộng hoặc trừ cùng một lượng sẽ dịch chuyển cả hai vế một cách đồng đều, và nhân hoặc chia cho một số dương sẽ làm thay đổi tỉ lệ cả hai vế một cách đồng đều, do đó chiều của bất đẳng thức được giữ nguyên. Kiểm tra bằng các giá trị thay vì đọc lại: x = 5 cho ta 17 ≤ 17, điều này đúng, trong khi x = 6 cho ta 21, điều này sai."
        ],
        "keyTerms": [
          "bất đẳng thức",
          "tập nghiệm",
          "biên giới"
        ],
        "question": "Giải 4x − 3 ≤ 17.",
        "choices": [
          {
            "text": "x ≤ 5",
            "correct": true,
            "why": "Cộng 3 để có 4x ≤ 20, sau đó chia cho 4 để có x ≤ 5."
          },
          {
            "text": "x ≥ 5",
            "correct": false,
            "why": "Bất đẳng thức hướng theo chiều ngược lại. Chia cho số dương 4 giữ nguyên x ≤ 5; thử x = 0: −3 ≤ 17 là đúng."
          },
          {
            "text": "x ≤ 20",
            "correct": false,
            "why": "Bước này dừng lại trước khi chia cho 4. Từ 4x ≤ 20, chia cả hai vế cho 4 để có x ≤ 5."
          },
          {
            "text": "x ≥ 20",
            "correct": false,
            "why": "20 phải được chia cho 4 và chiều được giữ nguyên. Nghiệm là x ≤ 5."
          }
        ],
        "why": "Cộng 3 vào cả hai vế: 4x ≤ 20. Chia cho 4: x ≤ 5.",
        "rule": "Cộng hoặc trừ cùng một lượng, hoặc nhân hoặc chia cho một số dương, giữ nguyên chiều của bất đẳng thức, vì vậy hãy giải như giải phương trình.",
        "formula": {
          "notation": "4x − 3 ≤ 17\n+3: 4x ≤ 20\n÷4: x ≤ 5\nkiểm tra x = 5: 4(5) − 3 = 17 ✓\nkiểm tra x = 6: 4(6) − 3 = 21 ✗",
          "meaning": "Nghiệm là mọi giá trị nằm về một phía của biên giới. Vòng tròn đặc tại 5 với mũi tên sang trái biểu diễn x ≤ 5, trong khi vòng tròn rỗng biểu thị biên giới bị loại trừ.",
          "example": "Tại x = 5 vế trái bằng 17, nên biên giới thỏa mãn. Tại x = 6 nó bằng 21, lớn hơn 17, nên các giá trị trên 5 không thỏa mãn."
        },
        "quickGo": {
          "prompt": "Giải 7x + 2 < 30.",
          "choices": [
            {
              "text": "x < 4",
              "correct": true,
              "why": "Trừ 2 để có 7x < 28, sau đó chia cho 7 để có x < 4."
            },
            {
              "text": "x > 4",
              "correct": false,
              "why": "Chia cho số dương 7 giữ nguyên chiều. Thử x = 0: 2 < 30 là đúng, nên mũi tên hướng sang trái: x < 4."
            },
            {
              "text": "x < 28",
              "correct": false,
              "why": "Bước này dừng lại trước khi chia cho 7. Từ 7x < 28, chia cả hai vế cho 7 để có x < 4."
            },
            {
              "text": "x ≤ 4",
              "correct": false,
              "why": "Dấu là dấu nhỏ hơn nghiêm ngặt, nên 4 không được bao gồm. Nghiệm là x < 4 với vòng tròn rỗng tại 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Phép nhân với một số âm làm đảo ngược trục số",
      "paragraphs": [
        "Thứ tự của hai số sẽ bị đảo ngược khi bạn nhân cả hai với một số âm. Trên trục số, 2 nằm bên phải 1. Nhưng −2 lại nằm bên trái −1. Mỗi điểm đều phản chiếu qua số không, nên toàn bộ trục số bị quay ngược lại. Đó là lý do tại sao −3x > 9 trở thành x < −3. Chia cho −3 sẽ làm đảo ngược thứ tự. Nhân với −1 cũng gây ra kết quả tương tự.",
        "Quy tắc này áp dụng cho phép nhân và phép chia với một số âm. Nó không áp dụng cho phép cộng hoặc phép trừ. Thêm −5 vào cả hai vế chỉ làm dịch chuyển trục số. Nó không làm đảo ngược trục số. Hãy lấy ví dụ −3x + 2 > 11. Trừ 2 ta được −3x > 9. Chia cho −3 và đảo ngược chiều: x < −3. Bước đầu tiên giữ nguyên thứ tự. Bước thứ hai làm đảo ngược nó. Cả hai bước đều phải đúng để chiều của dấu bất đẳng thức được chính xác.",
        "Rất dễ mắc sai lầm về dấu và khó để nhận ra. Vì vậy, hãy thử các giá trị ở cả hai phía. Thử với x = −4, giá trị này phải đúng với x < −3. Vế trái là 12 + 2 = 14, và 14 > 11 là đúng. Thử với x = 0, giá trị này phải sai. Vế trái là 2, và 2 > 11 là sai. Một câu trả lời sai x > −3 sẽ bị loại ngay lập tức khi kiểm tra tại −4."
      ],
      "taught": {
        "paragraphs": [
          "Việc nhân cả hai vế của một bất đẳng thức với một số âm gây ra sự đảo ngược: thứ tự bị lật ngược vì mọi điểm đều đối xứng qua số 0. Trên trục số, 2 nằm bên phải 1, nhưng −2 lại nằm bên trái −1, vì vậy toàn bộ trục số quay ngược lại và bạn phải đổi chiều dấu bất đẳng thức. Đó là lý do tại sao −3x > 9 trở thành x < −3 sau khi chia cho −3.",
          "Sự đảo ngược chỉ áp dụng khi nhân hoặc chia với một số âm, không bao giờ áp dụng cho phép cộng hoặc trừ. Đối với −3x + 2 > 11, việc trừ đi 2 giữ nguyên thứ tự và cho ta −3x > 9; sau đó chia cho −3 sẽ làm đổi chiều dấu thành x < −3. Kiểm tra với x = −4: −3(−4) + 2 = 14 > 11 là đúng, trong khi x = 0 cho kết quả 2 > 11, là sai."
        ],
        "keyTerms": [
          "đổi chiều bất đẳng thức",
          "sự đối xứng",
          "số nguyên âm"
        ],
        "question": "Giải −3x + 2 > 11.",
        "choices": [
          {
            "text": "x < −3",
            "correct": true,
            "why": "Trừ 2: −3x > 9. Chia cho −3 và đổi chiều dấu: x < −3."
          },
          {
            "text": "x > −3",
            "correct": false,
            "why": "Việc chia cho −3 phải làm đổi chiều dấu. Nghiệm là x < −3; thử x = −4 cho 14 > 11, là thỏa mãn."
          },
          {
            "text": "x < 3",
            "correct": false,
            "why": "9 ÷ (−3) = −3, không phải 3. Giá trị biên là −3, và dấu đổi chiều thành x < −3."
          },
          {
            "text": "x > 3",
            "correct": false,
            "why": "Phép chia cho kết quả −3 và dấu đổi chiều. Nghiệm là x < −3."
          }
        ],
        "why": "Trừ 2 để có −3x > 9, sau đó chia cho −3 và đổi chiều dấu để có x < −3.",
        "rule": "Chỉ nhân hoặc chia cả hai vế của một bất đẳng thức với một số âm sau khi đã đổi chiều bất đẳng thức; phép cộng hoặc trừ không bao giờ làm đổi chiều.",
        "formula": {
          "notation": "−3x + 2 > 11\n−2: −3x > 9   (thứ tự giữ nguyên)\n÷ (−3): x < −3   (thứ tự đảo ngược)\nkiểm tra x = −4: −3(−4) + 2 = 14 > 11 ✓\nsự đối xứng: 1 < 2 → ×(−1) → −1 > −2",
          "meaning": "Việc chia hoặc nhân với một số âm làm đối xứng tất cả các giá trị qua số 0, nên vế lớn hơn và bé hơn hoán đổi cho nhau. Phép cộng hoặc trừ chỉ làm trượt trục số.",
          "example": "Trong −3x + 2 > 11, bước đầu tiên trừ đi 2 và giữ nguyên dấu; bước thứ hai chia cho −3 và đảo ngược dấu. Kiểm tra x = −4 xác nhận phía đúng là nhỏ hơn −3."
        },
        "quickGo": {
          "prompt": "Giải −2x ≥ 10.",
          "choices": [
            {
              "text": "x ≤ −5",
              "correct": true,
              "why": "Chia cho −2 và đổi chiều dấu: x ≤ −5."
            },
            {
              "text": "x ≥ −5",
              "correct": false,
              "why": "Chia cho −2 làm đổi chiều dấu. Thử x = −6: −2(−6) = 12 ≥ 10 là đúng, vậy x ≤ −5."
            },
            {
              "text": "x ≤ 5",
              "correct": false,
              "why": "10 ÷ (−2) = −5, không phải 5. Nghiệm là x ≤ −5."
            },
            {
              "text": "x ≥ 5",
              "correct": false,
              "why": "Phép chia cho kết quả −5 và dấu đổi chiều. Nghiệm là x ≤ −5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Bất đẳng thức kép là một khoảng với hai biên",
      "paragraphs": [
        "Xét −2 ≤ 2x + 4 < 10. Điều này có nghĩa là phần ở giữa lớn hơn hoặc bằng −2 và nhỏ hơn 10. Đây là một khoảng, không phải hai bài toán riêng biệt. Thực hiện mỗi bước cho cả ba phần. Trừ 4: −6 ≤ 2x < 6. Chia cho 2: −3 ≤ x < 3. Biên dưới được bao gồm còn biên trên thì không. Do đó các số nguyên dừng lại ở 2, không phải 3.",
        "Hai đầu mút có thể tuân theo các quy tắc khác nhau. Sự khác biệt đó là một phần của câu trả lời. Tô kín vòng tròn tại −3 và để trống tại 3. Điều đó khớp với các ký hiệu. Giả sử câu hỏi là −2 < 2x + 4 ≤ 10. Khi đó −3 sẽ không được tính và 3 sẽ được tính. Hãy đọc các ký hiệu cẩn thận. Chúng làm thay đổi các giá trị nào được tính.",
        "Khi biến số nằm ở giữa, hãy thay đổi cả ba phần. Nếu bạn chia cho một số âm, cả hai dấu đều đảo ngược. Vì vậy −6 ≤ −2x < 4 trở thành 3 ≥ x > −2. Viết lại thành −2 < x ≤ 3. Khoảng giá trị vẫn như cũ. Mọi biên và mọi mũi tên đều đã xoay ngược lại."
      ],
      "taught": {
        "paragraphs": [
          "Một bất đẳng thức kép như −2 ≤ 2x + 4 < 10 mô tả một khoảng có hai đầu mút. Hãy áp dụng mọi phép toán cho cả ba vế: trừ 4 để được −6 ≤ 2x < 6, sau đó chia cho 2 để được −3 ≤ x < 3. Đầu dưới được tính còn đầu trên thì không, nên các nghiệm nguyên dừng ở 2.",
          "Hai đầu mút có thể theo các quy tắc khác nhau: −2 < 2x + 4 ≤ 10 cho −3 < x ≤ 3, loại −3 và nhận 3. Nếu chia cho một số âm, hãy đổi chiều cả hai dấu; chẳng hạn −6 ≤ −2x < 4 trở thành 3 ≥ x > −2, tức là −2 < x ≤ 3. Mọi đầu mút đều đổi chiều cùng nhau."
        ],
        "keyTerms": [
          "bất đẳng thức kép",
          "khoảng",
          "nghiệm nguyên"
        ],
        "question": "Giải −2 ≤ 2x + 4 < 10.",
        "choices": [
          {
            "text": "−3 ≤ x < 3",
            "correct": true,
            "why": "Trừ 4 ở cả ba vế: −6 ≤ 2x < 6. Chia cho 2: −3 ≤ x < 3."
          },
          {
            "text": "−3 < x ≤ 3",
            "correct": false,
            "why": "Đáp án này hoán đổi đầu nào được lấy. Các dấu ban đầu cho ≤ tại −3 và < tại 3."
          },
          {
            "text": "−3 ≤ x ≤ 3",
            "correct": false,
            "why": "Ở đầu trên là dấu <, nên 3 không được lấy. Nghiệm là −3 ≤ x < 3."
          },
          {
            "text": "−3 ≤ x < 6",
            "correct": false,
            "why": "Đáp án này chỉ chia vế giữa và vế phải cho 2. Hãy chia cả ba vế: −3 ≤ x < 3."
          }
        ],
        "why": "Trừ 4 ở cả ba vế, rồi chia cả ba vế cho 2: −3 ≤ x < 3.",
        "rule": "Hãy áp dụng mọi phép toán cho cả ba vế của bất đẳng thức kép, và đổi chiều cả hai dấu bất đẳng thức nếu nhân hoặc chia cho một số âm.",
        "formula": {
          "notation": "−2 ≤ 2x + 4 < 10\n−4: −6 ≤ 2x < 6\n÷2: −3 ≤ x < 3\ncác số nguyên: −3, −2, −1, 0, 1, 2\nhở tại 3, tô đặc tại −3",
          "meaning": "Cả ba vế cùng biến đổi, giữ cho biểu thức ở giữa nằm giữa hai đầu mút. Mỗi đầu mút chỉ được lấy nếu dấu ở đó cho phép có dấu bằng.",
          "example": "Với −3 ≤ x < 3, số nguyên −3 thỏa mãn nhờ dấu ≤, còn 3 thì không nhờ dấu <. Các số nguyên là −3, −2, −1, 0, 1 và 2."
        },
        "quickGo": {
          "prompt": "Giải 1 < 3x − 5 ≤ 13 và liệt kê các nghiệm nguyên.",
          "choices": [
            {
              "text": "2 < x ≤ 6, nên 3, 4, 5, 6",
              "correct": true,
              "why": "Cộng 5 vào cả ba vế: 6 < 3x ≤ 18. Chia cho 3: 2 < x ≤ 6, nên các số nguyên là 3, 4, 5 và 6."
            },
            {
              "text": "2 ≤ x < 6, nên 2, 3, 4, 5",
              "correct": false,
              "why": "Các dấu ở hai đầu bị đổi chỗ. Đề bài cho < tại 2 và ≤ tại 6, nên 2 không được lấy còn 6 được lấy."
            },
            {
              "text": "2 < x ≤ 6, nên 3, 4, 5",
              "correct": false,
              "why": "6 được tính vì có dấu ≤, nên danh sách số nguyên là 3, 4, 5 và 6."
            },
            {
              "text": "6 < x ≤ 18, nên từ 7 đến 18",
              "correct": false,
              "why": "Đáp án này dừng trước khi chia cho 3. Chia cả ba vế cho 3 được 2 < x ≤ 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Tình huống thực tế quyết định giá trị nào là hợp lý",
      "paragraphs": [
        "Bất đẳng thức đưa ra một phạm vi toán học. Bài toán thực tế có thể chỉ chấp nhận một phần trong đó. Vé tàu xe phải là số nguyên. Độ dài phải là số dương. Thời gian không thể là số âm. Thang máy cho ta c ≤ 12.8. Các thùng hàng là số nguyên, vì vậy số lượng nhiều nhất là 12. Đại số tìm ra ranh giới. Tình huống bài toán cho biết cách đọc kết quả đó.",
        "Một câu trả lời tốt cần thực hiện ba việc. Viết bất đẳng thức. Giải bất đẳng thức. Nêu ý nghĩa của câu trả lời. Chỉ viết 'c ≤ 12.8' sẽ khiến người đọc phân vân về 0.8 của một thùng hàng. 'Nhiều nhất 12 thùng' mới trả lời cho câu hỏi. Hãy kết thúc bằng cách nêu tên đại lượng và hướng của giới hạn.",
        "Hãy chú ý đến chính ranh giới đó. Việc đạt đúng giới hạn có thể được tính hoặc không. 'Không quá 400 kg' bao gồm cả 400. 'Ít hơn 400 kg' thì không. Hãy chọn ký hiệu phù hợp với từ ngữ trước khi giải. Một phép tính đúng từ một bất đẳng thức sai vẫn là một câu trả lời sai."
      ],
      "taught": {
        "paragraphs": [
          "Bất đẳng thức cho biết một phạm vi toán học, nhưng tình huống thực tế có thể chỉ cho phép một phần trong đó: một ràng buộc như số vé phải là số nguyên, chiều dài phải dương hoặc thời gian không âm sẽ thu hẹp phạm vi đó. Đối với thang máy, 25c + 80 ≤ 400 cho ta c ≤ 12.8; thùng hàng là số nguyên, vì vậy tối đa là 12 còn 13 sẽ quá nặng. Đại số tìm ra biên, và tình huống thực tế cho biết cách đọc biên đó.",
          "Một câu trả lời hoàn chỉnh cần viết bất đẳng thức, giải nó và nêu ý nghĩa, ví dụ 'tối đa 12 thùng' thay vì 'c ≤ 12.8'. Hãy chú ý các từ chỉ biên: 'không quá 400 kg' bao gồm cả 400, trong khi 'ít hơn 400 kg' thì không. Hãy khớp ký hiệu với từ ngữ trước khi giải, vì phép tính đúng từ bất đẳng thức sai vẫn là sai."
        ],
        "keyTerms": [
          "ràng buộc",
          "số nguyên",
          "biên"
        ],
        "question": "Một thang máy có thể chở tối đa 400 kg. Các thùng hàng nặng 25 kg và người khuân vác nặng 80 kg. Số thùng hàng nguyên nhiều nhất là bao nhiêu?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "25c + 80 ≤ 400 cho ta c ≤ 12.8, và số thùng phải là số nguyên, nên nhiều nhất là 12."
          },
          {
            "text": "13",
            "correct": false,
            "why": "13 thùng nặng 325 + 80 = 405 kg, vượt quá giới hạn 400 kg. Nhiều nhất là 12."
          },
          {
            "text": "12.8",
            "correct": false,
            "why": "12.8 là biên đại số, không phải số lượng thùng nguyên. Số thùng nguyên nhiều nhất là 12."
          },
          {
            "text": "16",
            "correct": false,
            "why": "16 có được từ 400 ÷ 25 và bỏ qua 80 kg của người khuân vác. Bao gồm cả người khuân vác ta có c ≤ 12.8, nên là 12 thùng."
          }
        ],
        "why": "Giải 25c + 80 ≤ 400 để được c ≤ 12.8, sau đó lấy số nguyên lớn nhất là 12.",
        "rule": "Bất đẳng thức cho biết phạm vi toán học, sau đó tình huống thực tế quyết định giá trị nào là hợp lý, ví dụ như số nguyên hoặc số lượng không âm.",
        "formula": {
          "notation": "25c + 80 ≤ 400\n−80: 25c ≤ 320\n÷25: c ≤ 12.8\nthùng hàng nguyên: c ≤ 12\nkiểm tra c = 12: 25(12) + 80 = 380 ≤ 400\nkiểm tra c = 13: 25(13) + 80 = 405 > 400",
          "meaning": "Bất đẳng thức đã giải cho biết một phạm vi, và ngữ cảnh có thể cắt giảm thêm, ví dụ bằng cách yêu cầu một số nguyên. Hãy kiểm tra giá trị biên trong tình huống ban đầu.",
          "example": "Tối đa 400 kg bao gồm cả 400 kg, nên ≤ là đúng. Câu trả lời c ≤ 12.8 làm tròn xuống 12 vì 13 thùng sẽ vượt quá giới hạn."
        },
        "quickGo": {
          "prompt": "Chi phí tham quan của trường là £5 mỗi học sinh và xe khách có giá £40. Ngân sách là £160. Số lượng học sinh lớn nhất là bao nhiêu?",
          "choices": [
            {
              "text": "24",
              "correct": true,
              "why": "Giải 5n + 40 ≤ 160: ta có 5n ≤ 120 và n ≤ 24, vậy tối đa 24 học sinh."
            },
            {
              "text": "32",
              "correct": false,
              "why": "32 có được từ 160 ÷ 5 và bỏ qua £40 chi phí xe khách. Trừ đi phí xe khách ta có 5n ≤ 120, nên n ≤ 24."
            },
            {
              "text": "25",
              "correct": false,
              "why": "25 học sinh tốn 125 + 40 = 165, vượt quá ngân sách £160. Số lượng lớn nhất là 24."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 là số tiền còn lại cho vé sau khi trả phí xe khách. Chia 120 cho 5 để được 24 học sinh."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.number-line",
      "body": "x là số chưa biết, không đơn vị. Hình tròn tô đậm tại 5 với mũi tên sang trái biểu thị x ≤ 5; hình tròn rỗng tại 3 với mũi tên sang phải biểu thị x > 3.",
      "notation": "x ≤ 5: hình tròn tô đậm tại 5, mũi tên sang trái   ·   x > 3: hình tròn rỗng tại 3, mũi tên sang phải",
      "caption": "Hình tròn và mũi tên là hai khẳng định riêng biệt. Một hình tròn tô đậm với mũi tên hướng sai chiều sẽ mô tả một tập hợp khác. Hãy đọc cả hai từ các ký hiệu."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "x là số chưa biết, không có đơn vị. Giải −3x + 2 > 11 ta được x < −3: trừ 2 giữ nguyên dấu, và chia cho −3 làm đổi chiều dấu.",
      "notation": "−3x + 2 > 11   →   −3x > 9   →   x < −3",
      "caption": "Phép trừ 2 giữ nguyên chiều. Phép chia cho −3 làm đổi chiều, vì mỗi điểm đều chuyển sang phía bên kia của số 0."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x là số chưa biết, không có đơn vị. Bất phương trình kép −2 ≤ 2x + 4 < 10 cho ta −3 ≤ x < 3: trừ 4 ở cả ba vế, sau đó chia cho 2.",
      "notation": "−2 ≤ 2x + 4 < 10   →   −6 ≤ 2x < 6   →   −3 ≤ x < 3",
      "caption": "Các số nguyên là −3, −2, −1, 0, 1 và 2. Số 3 bị loại vì dấu ở vế trên là dấu không bằng. −3 được tính vì dấu ở vế dưới cho phép bằng."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "Trục số cho thấy quy tắc đổi chiều: nhân 1 < 2 với −1 làm phản chiếu cả hai số qua số 0 và cho kết quả −1 > −2.",
      "notation": "1 < 2   ·   nhân với −1   ·   −1 > −2",
      "caption": "Số nhỏ hơn trở thành số lớn hơn sau khi phản chiếu. Mọi cặp giá trị đều phản chiếu theo cùng một cách. Đó là lý do tại sao dấu bất phương trình đổi chiều khi bạn nhân hoặc chia cho một số âm."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Giải 4x − 3 ≤ 17 và mô tả nghiệm trên trục số.",
      "steps": [
        {
          "move": "Cộng 3 vào cả hai vế: 4x ≤ 20.",
          "why": "Cộng cùng một số lượng vào cả hai vế làm chúng di chuyển bằng nhau. Thứ tự không thay đổi."
        },
        {
          "move": "Chia cả hai vế cho 4: x ≤ 5.",
          "why": "Chia cho một số dương giữ nguyên chiều. Cả hai vế đều giảm theo cùng một tỉ lệ."
        },
        {
          "move": "Vẽ hình tròn tô đậm tại 5 với mũi tên hướng sang trái.",
          "why": "Hình tròn tô đậm cho biết 5 thỏa mãn. Mũi tên cho thấy các giá trị nhỏ hơn cũng thỏa mãn."
        },
        {
          "move": "Kiểm tra 5 và 6. 4 × 5 − 3 = 17 đúng. 4 × 6 − 3 = 21 sai.",
          "why": "Một giá trị bên trong và một bên ngoài dùng để kiểm tra biên và hướng mũi tên."
        }
      ],
      "answer": "x ≤ 5"
    },
    {
      "id": "w2",
      "prompt": "Giải −3x + 2 > 11.",
      "steps": [
        {
          "move": "Trừ 2 ở cả hai vế: −3x > 9.",
          "why": "Phép trừ là cộng với một số âm. Nó không làm đổi chiều thứ tự, vì vậy dấu không thay đổi."
        },
        {
          "move": "Chia cả hai vế cho −3 và đổi chiều dấu: x < −3.",
          "why": "Chia cho một số âm làm phản chiếu mọi điểm. Vì vậy phép so sánh cũng phải đổi chiều."
        },
        {
          "move": "Kiểm tra x = −4: 12 + 2 = 14. Và 14 > 11 đúng. Kiểm tra x = 0: 2 > 11 sai. Biên là x = −3, và phía đúng nằm bên dưới nó.",
          "why": "Một giá trị ở mỗi bên của biên xác nhận chiều và vị trí."
        }
      ],
      "answer": "x < −3"
    },
    {
      "id": "w3",
      "prompt": "Một chuyến đi của trường tốn 5 £ cho mỗi học sinh tiền vào cửa. Tiền xe là 40 £. Tổng ngân sách là 160 £. Viết bất phương trình cho số học sinh n. Giải nó. Nêu số lượng học sinh tối đa có thể.",
      "steps": [
        {
          "move": "Viết tổng chi phí là 5n + 40 và yêu cầu nó tối đa là 160: 5n + 40 ≤ 160.",
          "why": "Chi phí vào cửa tăng theo số học sinh. Phí xe là cố định. Ngân sách đặt ra giới hạn trên."
        },
        {
          "move": "Trừ 40 ở cả hai vế: 5n ≤ 120.",
          "why": "Điều này loại bỏ chi phí cố định. Những gì còn lại dùng để trả tiền vé học sinh. Phép trừ giữ nguyên dấu."
        },
        {
          "move": "Chia cho 5: n ≤ 24.",
          "why": "Chia cho một số dương giữ nguyên chiều. Kết quả là số vé học sinh tối đa."
        },
        {
          "move": "Số lượng học sinh nguyên lớn nhất là 24, với tổng chi phí 5 × 24 + 40 = 160.",
          "why": "Học sinh được tính theo số nguyên. Kiểm tra tại biên cho thấy ngân sách được sử dụng chính xác."
        }
      ],
      "answer": "5n + 40 ≤ 160, vậy n ≤ 24; tối đa 24 học sinh."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Dấu chỉ đổi chiều khi biến là số âm.",
      "whyItFails": "Dấu đổi chiều khi bạn nhân hoặc chia cho một số âm. Không quan trọng biến là âm hay dương. Chia 4x ≤ 20 cho 4 dương giữ nguyên chiều. Chia −4x ≤ 20 cho −4 đổi thành x ≥ −5. Hãy nhìn vào số bạn chia cho. Không nhìn vào kết quả.",
      "correction": "Hãy nhìn vào số bạn nhân hoặc chia với nó. Số âm làm đổi chiều dấu. Số dương giữ nguyên nó. Phép cộng và phép trừ không bao giờ làm đổi chiều.",
      "contrast": {
        "wrong": "−4x ≤ 20 trở thành x ≤ −5 vì kết quả là số âm",
        "right": "−4x ≤ 20 trở thành x ≥ −5 vì cả hai vế được chia cho −4"
      }
    },
    {
      "id": "m2",
      "belief": "Hình tròn luôn rỗng vì biểu thức là bất phương trình.",
      "whyItFails": "Hình tròn cho biết liệu chính giá trị biên có được tính hay không. Nó không cho thấy biểu thức là bất phương trình. Đối với x ≤ 5, biên 5 thỏa mãn bất phương trình, nên hình tròn được tô đậm. Đối với x < 5 thì không, nên hình tròn rỗng. Một hình tròn rỗng sẽ loại 5 khi 5 thuộc tập nghiệm.",
      "correction": "Khớp hình tròn với ký hiệu. Tô đậm nó cho ≤ hoặc ≥. Để nó rỗng cho < hoặc >. Sau đó kiểm tra giá trị biên trong biểu thức gốc.",
      "contrast": {
        "wrong": "x ≤ 5 được vẽ với hình tròn rỗng tại 5",
        "right": "x ≤ 5 được vẽ với hình tròn tô đậm tại 5 và mũi tên sang trái"
      }
    },
    {
      "id": "m3",
      "belief": "Bất phương trình kép có thể giải bằng cách chỉ thay đổi phần ở giữa.",
      "whyItFails": "Hai phép so sánh liên kết phần giữa với cả hai phần bên ngoài. Chỉ thay đổi phần giữa làm phá vỡ liên kết đó. Các bất phương trình sau đó mô tả một phạm vi khác. Trừ 4 từ 2x một mình trong −2 ≤ 2x + 4 < 10 sẽ so sánh sai các thành phần.",
      "correction": "Áp dụng mỗi bước cho cả ba phần. Nếu bạn chia cho một số âm, hãy đổi chiều cả hai dấu. Cả hai phép so sánh đều đã được phản chiếu.",
      "contrast": {
        "wrong": "−2 ≤ 2x + 4 < 10 được giải bằng cách trừ 4 chỉ ở 2x",
        "right": "−2 ≤ 2x + 4 < 10 trở thành −6 ≤ 2x < 6, sau đó −3 ≤ x < 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Giải 7x + 2 < 30.",
      "hint": "Trừ 2 ở cả hai vế. Sau đó chia cho 7 dương. Chiều không được đổi.",
      "answer": "x < 4",
      "feedback": {
        "correct": "Trừ 2: 7x < 28. Chia cho 7: x < 4. Biên 4 là rỗng vì dấu là dấu không bằng nghiêm ngặt.",
        "incorrect": "Các bước cho ta 7x < 28, sau đó x < 4. Chia cho 7 dương không làm đổi chiều dấu. Hình tròn tại 4 là rỗng vì dấu là <, không phải ≤."
      }
    },
    {
      "id": "p2",
      "prompt": "Giải −2x ≥ 10.",
      "hint": "Chia cả hai vế cho −2. Quyết định chiều trước khi bạn viết kết quả.",
      "answer": "x ≤ −5",
      "feedback": {
        "correct": "Chia cho số âm làm đổi chiều thứ tự. Vì vậy −2x ≥ 10 trở thành x ≤ −5. Kiểm tra x = −6. −2 × −6 = 12, và 12 ≥ 10 đúng.",
        "incorrect": "Chia cho −2 đổi chiều dấu. Kết quả là x ≤ −5, không phải x ≥ −5. Kiểm tra tại x = −6 đúng. Kiểm tra tại x = 0 sai."
      }
    },
    {
      "id": "p3",
      "prompt": "Giải 1 < 3x − 5 ≤ 13. Liệt kê các nghiệm nguyên.",
      "hint": "Cộng 5 vào cả ba phần. Sau đó chia cả ba cho 3. Lưu ý xem đầu nào được tính.",
      "answer": "2 < x ≤ 6, vì vậy các nghiệm nguyên là 3, 4, 5 và 6.",
      "feedback": {
        "correct": "Cộng 5 được 6 < 3x ≤ 18. Chia cho 3 được 2 < x ≤ 6. Đầu dưới bị loại và đầu trên được tính.",
        "incorrect": "Mọi phần phải thay đổi. 1 + 5 < 3x ≤ 13 + 5 được 6 < 3x ≤ 18. Sau đó 2 < x ≤ 6. Các số nguyên bắt đầu từ 3, vì 2 bị loại. Chúng bao gồm 6, vì ≤ bao gồm cả nó."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Giải −5x ≥ 20.",
      "modelAnswer": "x ≤ −4",
      "marking": [
        "Chia cả hai vế cho −5 và đổi chiều bất đẳng thức.",
        "Nêu nghiệm là x ≤ −4 và giữ nguyên cận âm."
      ],
      "check": {
        "accepted": [
          "x ≤ −4",
          "x<=-4",
          "x ≤ -4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một người học giải −4x + 3 < 19 và viết x < −4. Hãy giải thích sai lầm. Đưa ra lời giải đúng. Sử dụng một giá trị thử để biện luận chiều của bất đẳng thức.",
      "modelAnswer": "Người học đã trừ 3 đúng để được −4x < 16, nhưng sau đó chia cho −4 mà không đổi chiều bất đẳng thức. Lời giải đúng là x > −4. Thử x = 0 ta được 3 < 19, điều này đúng và 0 lớn hơn −4. Thử x = −5 ta được 23 < 19, điều này sai và −5 nhỏ hơn −4. Do đó chiều phải là lớn hơn, không phải nhỏ hơn.",
      "marking": [
        "Xác định việc thiếu bước đổi chiều khi chia cho −4.",
        "Đưa ra lời giải đúng x > −4.",
        "Sử dụng một giá trị thử nằm trong và nằm ngoài khoảng để biện luận chiều của bất đẳng thức."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Có bao nhiêu giá trị nguyên thỏa mãn −1 ≤ 2x + 3 < 9?",
      "modelAnswer": "5",
      "marking": [
        "Giải bất đẳng thức kép để thu được −2 ≤ x < 3.",
        "Đếm các số nguyên −2, −1, 0, 1 và 2, cho kết quả 5 giá trị sau khi loại bỏ 3."
      ],
      "check": {
        "accepted": [
          "5",
          "năm",
          "five"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một xe tải vận chuyển có thể chở tối đa 900 kg. Xe đã chở người lái xe và thiết bị nặng 150 kg. Mỗi hộp có khối lượng 32 kg. Hãy lập và giải bất đẳng thức cho b. Nêu số lượng hộp lớn nhất có thể xếp lên xe. Sau đó giải thích câu trả lời thay đổi thế nào với các hộp 35 kg.",
      "whyItTransfers": "Người học phải lập bất đẳng thức từ giới hạn sức chứa, giải bất đẳng thức với hệ số dương, và làm tròn xuống vì số hộp phải là số nguyên. Phần thứ hai thay đổi một tham số và yêu cầu so sánh, kiểm tra xem người học có hiểu về ranh giới thay vì chỉ nhớ câu trả lời đầu tiên.",
      "answer": "Khối lượng hàng là 150 + 32b, nên 150 + 32b ≤ 900. Trừ 150: 32b ≤ 750. Chia cho 32: b ≤ 23.4375, vậy tối đa 23 hộp. Với hộp 35 kg, 150 + 35b ≤ 900 cho ta 35b ≤ 750 và b ≤ 21.428..., vậy tối đa 21 hộp. Các hộp nặng hơn làm giảm số lượng tối đa đi hai hộp vì mỗi hộp chiếm nhiều sức chứa còn lại hơn.",
      "marking": [
        "Viết 150 + 32b ≤ 900 và giải đúng.",
        "Làm tròn xuống thành 23 hộp nguyên và giải thích tại sao không được lấy phần lẻ của hộp.",
        "Lặp lại phép tính cho 35 kg và thu được 21 hộp.",
        "So sánh hai câu trả lời và giải thích sự thay đổi dựa trên sức chứa của mỗi hộp."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Giải 2x + 7 > 15.",
      "answer": "x > 4, vì trừ 7 cho ta 2x > 8 và chia cho 2 giữ nguyên chiều bất đẳng thức.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Khi nào thì chiều của bất đẳng thức bị đảo ngược?",
      "answer": "Khi nhân hoặc chia cả hai vế với một số âm. Cộng hoặc trừ một số âm không làm đảo chiều, và nhân hoặc chia với một số dương cũng không làm đảo chiều.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Giải −3 ≤ x + 2 < 5 và liệt kê các nghiệm nguyên.",
      "answer": "Trừ 2 ở tất cả các vế để được −5 ≤ x < 3. Các số nguyên là −5, −4, −3, −2, −1, 0, 1 và 2; 3 bị loại trừ.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bạn có thể giải một bất đẳng thức bậc nhất và biểu diễn tập nghiệm trên trục số không?",
    "Bạn có thể giải thích tại sao nhân hoặc chia cho số âm làm đảo chiều bất đẳng thức không?",
    "Bạn có thể giải một bất đẳng thức kép và liệt kê các nghiệm nguyên không?",
    "Bạn có thể kiểm tra nghiệm của bất đẳng thức với các giá trị nằm trong và nằm ngoài khoảng không?",
    "Bạn có thể chuyển một ràng buộc thực tế thành bất đẳng thức và giải thích câu trả lời trong ngữ cảnh không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi lời giải trên trục số đều được diễn đạt bằng lời, ví dụ như tất cả các giá trị nhỏ hơn hoặc bằng năm, và mỗi ký hiệu bất đẳng thức được đọc theo tên thay vì dưới dạng ký tự."
    },
    {
      "need": "colour-vision",
      "alternative": "Ranh giới bao gồm và loại trừ được phân biệt bằng vòng tròn đặc và vòng tròn rỗng cùng với các từ ngữ trong chú thích, không chỉ dựa vào màu sắc."
    },
    {
      "need": "dyslexia",
      "alternative": "Quy tắc đổi chiều được thể hiện dưới dạng dòng trước-và-sau với tên phép tính đặt ở giữa, để sự đảo chiều không bị chìm trong đoạn văn."
    },
    {
      "need": "motor",
      "alternative": "Các nghiệm được nhập bằng bàn phím; không yêu cầu thao tác kéo thả một điểm dọc theo trục số."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessments and the delivery-van transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for inequalities.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Đội ngũ chương trình OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "vi",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const VIETNAMESE_TITLE = "Bất phương trình";
