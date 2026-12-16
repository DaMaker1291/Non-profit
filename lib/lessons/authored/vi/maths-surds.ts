import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Căn thức
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "surds",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: surds, simplifying square roots, adding and multiplying surds, and rationalising denominators",
    "level": "Key Stage 4 to GCSE Higher",
    "note": "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the exact-area transfer are original. No specification, textbook or examination text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Nói bất ngờ là gì. Nói tại sao một nghiệm chính xác có thể hữu ích hơn một xấp xỉ thập phân.",
      "evidence": "Người học nói rằng √2 là vô tỉ, 1,414 chỉ là một giá trị gần đúng và 1,414 bình phương không trả về chính xác 2."
    },
    {
      "statement": "Rút gọn căn bậc hai. Lấy hệ số bình phương lớn nhất, sử dụng quy tắc nhân cho nghiệm.",
      "evidence": "Người học đơn giản hóa √72 thành 6√2 bằng cách viết 72 thành 36 × 2 và sử dụng √36 = 6, đồng thời đơn giản hóa √50 thành 5√2."
    },
    {
      "statement": "Chỉ thêm hoặc nhân các số căn thức khi quy tắc cho phép. Gom như căn thức.",
      "evidence": "Người học đơn giản hóa √18 + √8 thành 5√2, đồng thời bác bỏ √2 + √3 = √5 và giải thích lý do tại sao tổng không thể cộng lại."
    },
    {
      "statement": "Trục căn thức một mẫu số có căn trong đó. Sử dụng biểu thức liên hợp khi phần dưới cùng có hai số hạng.",
      "evidence": "Người học trục căn thức 6/√3 thành 2√3 và 1/(3 + √2) thành (3 − √2)/7, hiển thị số nhân làm cho mẫu số trở thành hữu tỉ."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Bình phương một số có ý nghĩa gì? Căn bậc hai của 49 là gì?",
        "answer": "Bình phương có nghĩa là nhân một số với chính nó. Bảy bình phương là 49. Căn bậc hai của 49 là 7, vì 7 × 7 = 49. Căn bậc hai hỏi số nào được bình phương để cho giá trị này.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d2",
        "question": "36 × 2 là gì? Tại sao việc chia 72 thành hai thừa số đó lại hữu ích?",
        "answer": "36 × 2 = 72. Hệ số 36 là một số chính phương. Căn bậc hai của nó là một số nguyên. Việc chia một số thành một thừa số bình phương và một phần còn lại làm cho căn thức trở nên đơn giản hơn.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "Sự khác biệt giữa 2√5 và √10 là gì?",
        "answer": "2√5 có nghĩa là hai bản sao của căn bậc hai của năm. √10 là căn bậc hai của mười. Chúng là những con số khác nhau. 2√5 là về 4,47 và √10 là về 3,16. Số bên ngoài một số nhân nó. Bạn không thêm nó vào số bên trong.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Hình vuông có diện tích 2 mét vuông. Cạnh của nó là căn bậc hai của 2 mét. Không có phân số nào viết chính xác độ dài đó. Số thập phân 1,414 tồn tại mãi mãi và không bao giờ lặp lại. Giả sử người xây dựng làm tròn cạnh tới 1,4. Diện tích trở thành 1,96 mét vuông. Lỗi tăng lên khi một số độ dài như vậy được nhân lên. Giữ bên là √2 và liên kết vẫn chính xác. căn thức chính là con số, được viết sao cho chính xác.",
    "why": "Căn thức xuất hiện bất cứ khi nào một phép tính hoàn tác một hình vuông. Điều đó xảy ra ở Pythagoras, công thức bậc hai, lượng giác và diện tích chính xác. Làm tròn sớm biến việc triệt tiêu chính xác thành một lỗi nhỏ. Nó cũng ẩn cấu trúc của câu trả lời. Đơn giản hóa làm cho căn thức có thể so sánh được. √50 và 5√2 là cùng một số. Việc này cho phép bạn thêm hoặc triệt tiêu các số hạng một cách chính xác. Các quy tắc không phải là một đại số riêng biệt. Chúng đến từ việc bình phương và từ quy tắc nhân."
  },
  "explanation": [
    {
      "heading": "Căn nguyên chính xác là một số, không phải số thập phân",
      "paragraphs": [
        "Căn bậc hai của một số là giá trị mang lại cho nó khi bình phương. Chín là ba bình phương, vì vậy căn bậc hai của 9 là 3. Căn bậc hai của 2 là số dương bình phương của 2. Không có phân số nào chính xác đến 2. Số như thế gọi là số vô tỉ. Số thập phân của nó không bao giờ dừng lại và không bao giờ lặp lại. Vì vậy √2 giữ giá trị chính xác. Giá trị chính xác là chính số đó, không phải là bản sao được làm tròn. 1,414 thập phân chỉ giữ bốn vị trí. Đó là một sự gần đúng. Nó gần, nhưng nó không cùng số. Căn còn lại ở dạng ký hiệu căn được gọi là căn thức. Căn thức giữ giá trị chính xác.",
        "Bình phương cạnh bên để xem tại sao điều này lại quan trọng. Cạnh của √2 có diện tích chính xác là 2. Làm tròn cạnh tới 1,414 và diện tích trở thành 1,999396. Câu trả lời phải là một số nguyên. Bây giờ nó hơi nhỏ. Một khoảng cách nhỏ có thể phát triển. Nhân một số chiều dài làm tròn và các khoảng trống cũng nhân lên. Thay vào đó hãy giữ hình thức chính xác. Vòng một lần, vào cuối. Sau đó, bạn chọn nơi làm tròn xảy ra.",
        "Căn thức có thể được đơn giản hóa mà không cần tính gần đúng. 72 là 36 × 2 và √36 là 6. Vậy √72 = 6√2. Giá trị không thay đổi. Chỉ có cách viết nó đã thay đổi. Hình thức đơn giản hơn cho thấy cấu trúc. Nó cũng làm cho hai căn thức dễ dàng hơn để so sánh."
      ]
    },
    {
      "heading": "Quy tắc tích số sẽ loại bỏ một hệ số bình phương",
      "paragraphs": [
        "Quy tắc tính tích là √(a × b) = √a × √b. Nó hoạt động khi a và b bằng 0 hoặc nhiều hơn. Quy tắc không phải là phỏng đoán. Bình phương phía bên phải để xem nó. √a × √b × √a × √b mang lại a × b. Cả hai bên đều bằng 0 hoặc nhiều hơn. Hình vuông giống nhau có nghĩa là cùng một số. Vì vậy, quy tắc là đúng. Đây là cách một thừa số bình phương có căn. Số bình phương, còn được gọi là số bình phương hoàn hảo, là một số nguyên nhân với chính nó.",
        "Đối với √72, hãy tìm hệ số bình phương lớn nhất. Các thừa số của một số là các số nguyên nhân với nhau để cho nó. 36 và 2 là các thừa số và 36 là hình vuông. Vậy √72 = √36 × √2 = 6√2. Chọn 9 × 8 sẽ mang lại 3√8. Điều đó đúng nhưng chưa hoàn thành, vì 8 vẫn giữ hình vuông 4. Hệ số bình phương lớn nhất cho dạng đơn giản nhất. Luôn kiểm tra xem không còn thừa số bình phương nào.",
        "Quy tắc cũng chạy theo cách khác, để nhân. √3 × √12 = √36 = 6. √5 × √5 = 5, bởi vì hai căn bằng nhau tạo thành số đó. Số ở phía trước tự nhân lên. Số ở phía trước được gọi là hệ số. 2√3 × 4√5 = 8√15. Các hệ số nhân với nhau. Các số bên trong rễ nhân với nhau. Họ không vượt qua."
      ]
    },
    {
      "heading": "Chỉ có thể thêm căn thức đồng dạng",
      "paragraphs": [
        "Việc bổ sung hoạt động giống như việc gom các hạng tử giống nhau. 3√2 + 4√2 = 7√2, bởi vì có bảy bản sao của một căn thức. √2 + √3 thì khác. Hai căn là số khác nhau. Tổng của chúng không phải là nghiệm của tổng. Kiểm tra bằng số thập phân. √2 + √3 là về 3,146. √5 là về 2,236. Hai người ở xa nhau nên quy tắc không thành công. Căn thức có cùng số ở căn thì giống như căn thức.",
        "Hai thứ trông khác nhau có thể trở nên giống nhau. √18 = 3√2 và √8 = 2√2. Vậy √18 + √8 = 5√2. Đơn giản hóa từng căn trước tiên, mọi lúc. Căn thức được chia sẻ có thể được ẩn bên trong một số lớn hơn. thay đổi hệ số không làm thay đổi phụ phí. Chỉ có số ở dưới căn mới làm được.",
        "√2 + √8 có thể được đơn giản hóa vì số hạng thứ hai chứa √2. √2 + √3 không thể. Kiểm tra là phần nằm dưới căn, khi mọi thừa số bình phương đều được đưa ra. Nếu những phần đó khớp nhau thì gom các hệ số. Nếu không, hãy để nguyên lượng đó. Một tổng chính xác không kết hợp là một câu trả lời hoàn chỉnh. Đó không phải là một sai lầm."
      ]
    },
    {
      "heading": "Trục căn thức giữ giá trị",
      "paragraphs": [
        "Cho phép căn ở dưới cùng của một phân số. Số dưới cùng của một phân số được gọi là mẫu số. Những phân số như vậy rất khó để so sánh hoặc cộng lại. Để trục căn thức mẫu số là viết lại nó với một số nguyên ở dưới cùng. Nhân phần trên và phần dưới với cùng một thứ. Đó là phép nhân với 1 nên giá trị không đổi. Đối với 6/√3, nhân cả hai với √3. Phần trên trở thành 6√3 và phần dưới trở thành 3. Câu trả lời là 2√3.",
        "Mẫu số dạng 3 + √2 cần nhân với một biểu thức khác. Chỉ nhân với √2 sẽ không khử được căn, vì mẫu số là một tổng. Biểu thức liên hợp là hai hạng tử giống nhau với dấu ở giữa được hoán đổi. Đây là 3 − √2. Nhân cả hai: 9 − 2 = 7, một số nguyên. Các số hạng chéo triệt tiêu. Đó là sự khác biệt của hai hình vuông. Mẫu này là (a + b)(a − b) = a² − b². Hai số hạng vuông ở lại và các số hạng chéo đi. Nhân phần trên với cùng một biểu thức liên hợp. Vậy 1/(3 + √2) = (3 − √2)/7.",
        "Tìm biểu thức liên hợp bằng cách thay đổi dấu giữa các số hạng. Không đổi dấu toàn bộ phần mẫu số. Đối với 5 − √3 biểu thức liên hợp là 5 + √3. Tích của họ là 25 − 3 = 22. Dấu hiệu sai để lại dấu vết ở phía dưới. Nó cũng thường thay đổi giá trị. Kiểm tra bằng số thập phân trước và sau. Việc trục căn thức chính xác cho cùng một số thập phân, ở dạng mới."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Hệ số vuông có thể để lại căn. Căn của một tích là tích của rễ. Đó là quy luật của tích. Hệ số bình phương lớn nhất cho kết quả đơn giản nhất.",
      "notation": "√72 = √(36 × 2) = √36 × √2 = 6√2",
      "caption": "Hệ số 36 là một số chính phương. Căn của nó là số nguyên 6. Thừa số 2 không có thừa số bình phương ngoại trừ 1. Vì vậy 6√2 được đơn giản hóa hoàn toàn.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 1,
          "max": 2,
          "ticks": [
            {
              "value": 1,
              "label": "1"
            },
            {
              "value": 2,
              "label": "2"
            }
          ],
          "marks": [
            {
              "value": 1,
              "label": "1"
            },
            {
              "value": 1.414,
              "label": "√2"
            },
            {
              "value": 1.732,
              "label": "√3"
            },
            {
              "value": 2,
              "label": "2"
            }
          ]
        },
        "caption": "Trên trục số, √2 ≈ 1,414 và √3 ≈ 1,732; cả hai nằm giữa 1 và 2."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Giống như căn thức thêm bằng cách gom các hệ số. Không giống như căn thức ở riêng biệt. Trước tiên hãy đơn giản hóa và một căn thức được chia sẻ có thể xuất hiện.",
      "notation": "√18 + √8 = 3√2 + 2√2 = 5√2 · √2 + √3 không thể rút gọn thành một căn",
      "caption": "Tổng đầu tiên có năm bản sao của một căn thức. Thứ hai có hai căn thức khác nhau. Tổng của chúng không phải là nghiệm của tổng."
    },
    {
      "id": "r3",
      "kind": "maths.proof",
      "body": "Trục căn thức nhân với một hình thức. Với hai số hạng ở phía dưới, biểu thức liên hợp sẽ loại bỏ các số hạng chéo.",
      "notation": "1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7",
      "caption": "Phần dưới trở thành 7, vì các số hạng phụ bị triệt tiêu. Các số hạng đầu cũng vậy. Giá trị của phân số thì không, vì nó được nhân với 1."
    },
    {
      "id": "r4",
      "kind": "maths.expression",
      "body": "Bình phương so sánh hai biểu thức căn thức. Biểu thức là tổng hoặc tích không có dấu bằng. Hai biểu thức dương có số bình phương khác nhau là hai số khác nhau.",
      "notation": "(√2 + √3)² = 5 + 2√6 ≈ 9,899 · (√5)² = 5",
      "caption": "Bình phương của √2 + √3 cao hơn 5 rất nhiều. Vậy √2 + √3 không phải là √5. Hạng tử chéo 2√6 là lý do."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Rút gọn √72.",
      "steps": [
        {
          "move": "Hãy tìm hệ số bình phương lớn nhất của 72. 36 × 2 = 72 và 36 là hình vuông.",
          "why": "Hệ số bình phương biến một phần căn thành số nguyên. Câu hỏi lớn nhất đưa ra câu trả lời đơn giản nhất."
        },
        {
          "move": "Sử dụng quy tắc tích. √72 = √36 × √2.",
          "why": "Căn của một tích là tích của rễ. Vì vậy hệ số bình phương có thể rời khỏi căn."
        },
        {
          "move": "√36 là 6 nên đáp án là 6√2.",
          "why": "Sáu là chính xác. Căn nguyên của 2 vẫn giữ nguyên vì 2 không có hệ số bình phương."
        },
        {
          "move": "Kiểm tra xem 2 không có hệ số bình phương nào trên 1. Khi đó 6√2 được đơn giản hóa hoàn toàn.",
          "why": "Hệ số vuông còn lại bên trong có nghĩa là sẽ phải làm nhiều việc hơn. Việc kiểm tra cho thấy biểu mẫu đã hoàn tất."
        }
      ],
      "answer": "6√2"
    },
    {
      "id": "w2",
      "prompt": "Rút gọn √18 + √8.",
      "steps": [
        {
          "move": "Đơn giản hóa từng căn. √18 = √(9 × 2) = 3√2 và √8 = √(4 × 2) = 2√2.",
          "why": "Đơn giản hóa đầu tiên hiển thị căn thức được chia sẻ. Không có nó, hai hạng tử trông không giống nhau."
        },
        {
          "move": "Cả hai số hạng đều giữ √2. Gom các hệ số: 3 + 2 = 5, nên tổng là 5√2.",
          "why": "Hệ số đếm các bản sao của một căn thức. Điều này cũng giống như việc gom các hạng tử tương tự."
        },
        {
          "move": "Kiểm tra bằng số thập phân: 4,243 + 2,828 = 7,071, và 5√2 là 7,071.",
          "why": "Kiểm tra thập phân cho thấy dạng kết hợp có cùng giá trị với tổng."
        }
      ],
      "answer": "5√2"
    },
    {
      "id": "w3",
      "prompt": "Trục căn thức mẫu số của 1/(3 + √2).",
      "steps": [
        {
          "move": "Nhân phần trên và phần dưới với biểu thức liên hợp 3 − √2.",
          "why": "Sự lựa chọn đó làm cho các số hạng bất ngờ bị triệt tiêu. Phần dưới cùng sẽ trở thành một số nguyên."
        },
        {
          "move": "Mở rộng phần dưới cùng: (3 + √2)(3 − √2) = 9 − 2 = 7.",
          "why": "Hai dấu ngoặc là sự khác biệt của hai hình vuông. Các số hạng chéo triệt tiêu."
        },
        {
          "move": "Phần trên trở thành 3 − √2, do đó phân số là (3 − √2)/7.",
          "why": "Phần trên phải có cùng số nhân. Điều đó giữ giá trị như cũ."
        },
        {
          "move": "Kiểm tra: 1/(3 + 1,414) là về 0,2265, và (3 − 1,414)/7 là về 0,2265.",
          "why": "Số thập phân không thay đổi. Trục căn thức chỉ thay đổi hình thức chứ không thay đổi giá trị."
        }
      ],
      "answer": "(3 − √2)/7"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Căn bậc hai của một tổng là tổng của hai căn bậc hai. Vậy √2 + √3 = √5.",
      "whyItFails": "Bình phương cả hai bên để xem lỗi. Bình phương của √5 là 5. Bình phương của √2 + √3 là 5 + 2√6. Đó là về 9,899. Hạng tử chéo bị thiếu trong quy tắc đề xuất. Vì thế hai bên không bằng nhau. Số thập phân đồng ý: √2 + √3 là về 3,146 và √5 là về 2,236.",
      "correction": "Quy tắc tích là nhân chứ không phải cộng. Chỉ thêm căn thức khi chúng giống như căn thức. Để lại các khoản tiền không giống nhau ở dạng chính xác. Đừng phát minh ra một căn kết hợp.",
      "contrast": {
        "wrong": "√2 + √3 = √5",
        "right": "√2 + √3 vẫn giữ nguyên; √2 × √3 = √6 vì quy tắc tích được áp dụng"
      }
    },
    {
      "id": "m2",
      "belief": "Hệ số bên ngoài một vật có thể di chuyển vào bên trong. Chỉ cần thêm nó vào số dưới căn.",
      "whyItFails": "2√5 có nghĩa là 2 × √5. Nó không có nghĩa là √(5 + 2). Để di chuyển 2 vào bên trong, trước tiên hãy vuông góc nó. 2√5 = √(4 × 5) = √20. Việc thêm sẽ mang lại √7, một con số nhỏ hơn nhiều. Để lấy một thừa số bình phương ra, hãy lấy căn bậc hai của nó. √20 = √(4 × 5) = 2√5. Hệ số nhân lên. Chỉ có bình phương và căn bậc hai mới giữ được giá trị.",
      "correction": "Bình phương một số trước khi di chuyển nó vào trong căn bậc hai. Lấy căn bậc hai để đưa ra thừa số bình phương. Cộng, trừ hoặc chia nó sẽ thay đổi giá trị.",
      "contrast": {
        "wrong": "2√5 = √7",
        "right": "2√5 = √20, vì 2 bình phương là 4 và 4 × 5 = 20"
      }
    },
    {
      "id": "m3",
      "belief": "Việc trục căn thức mẫu số chỉ cần có phần phụ, ngay cả khi phần dưới cùng có hai số hạng.",
      "whyItFails": "Lấy 3 + √2 và nhân với √2. Bạn nhận được 3√2 + 2, và một thứ gì đó vẫn còn đó. Phần dưới là tổng nên một thừa số không thể xóa được. Bạn cần biểu thức liên hợp, 3 − √2. Sau đó, các số hạng chéo bị triệt tiêu, thông qua hiệu của hai bình phương.",
      "correction": "Sử dụng chính căn thức cho mẫu số một số hạng, như √3. Sử dụng biểu thức liên hợp cho mẫu số hai số hạng, như 3 + √2. Nhân phần trên và phần dưới với cùng một thứ.",
      "contrast": {
        "wrong": "1/(3 + √2) được trục căn thức bằng cách nhân với √2",
        "right": "1/(3 + √2) được trục căn thức bằng cách nhân với (3 − √2)/(3 − √2)"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Rút gọn √50.",
      "hint": "Tìm hệ số bình phương lớn nhất của 50. Các số vuông là 1, 4, 9, 16, 25, 36 và 49.",
      "answer": "5√2, bởi vì 50 = 25 × 2 và √25 = 5.",
      "feedback": {
        "correct": "Bạn đã trích ra hệ số bình phương lớn nhất và để lại căn bậc hai tối giản của 2, do đó, Căn thức đã được đơn giản hóa hoàn toàn.",
        "incorrect": "Hệ số bình phương lớn nhất của 50 là 25 chứ không phải 5. √50 = √25 × √2 = 5√2 và 2 không còn thừa số bình phương."
      }
    },
    {
      "id": "p2",
      "prompt": "Rút gọn √75 + √12.",
      "hint": "Đơn giản hóa từng căn riêng biệt. Tìm hệ số bình phương lớn nhất trong 75 và trong 12, sau đó xem liệu các số còn lại có khớp hay không.",
      "answer": "7√3, bởi vì √75 = 5√3 và √12 = 2√3.",
      "feedback": {
        "correct": "Cả hai nghiệm đều chứa √3 sau khi đơn giản hóa, do đó các hệ số 5 và 2 cộng lại thành 7.",
        "incorrect": "√75 = √(25 × 3) = 5√3 và √12 = √(4 × 3) = 2√3. Tổng là 7√3, không phải √87; không giống như quy tắc tích, phép cộng không kết hợp các số ở căn."
      }
    },
    {
      "id": "p3",
      "prompt": "Trục căn thức 8/√2.",
      "hint": "Nhân tử số và mẫu số với √2. Mẫu số trở thành 2, do đó phân số có thể được đơn giản hóa.",
      "answer": "4√2",
      "feedback": {
        "correct": "Nhân với √2/√2 sẽ được 8√2/2, đơn giản hóa thành 4√2.",
        "incorrect": "Mẫu số trở thành 2 chứ không phải 1 nên tử số 8√2 được chia cho 2. Câu trả lời là 4√2, không phải 8√2 hay 4."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Rút gọn √98.",
      "modelAnswer": "7√2",
      "marking": [
        "Tìm hệ số bình phương lớn nhất 49 và viết √98 = √49 × √2.",
        "Thay thế √49 bằng 7 và để lại √2 trong câu trả lời."
      ],
      "check": {
        "accepted": [
          "7√2",
          "7 sqrt 2",
          "7sqrt2"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Người học viết √2 + √8 = √10. Giải thích vì sao điều đó sai. Đưa ra tổng đơn giản chính xác. Mô tả một bài kiểm tra có thể phát hiện lỗi.",
      "modelAnswer": "Người học cộng các số dưới căn. Nhưng căn bậc hai của một tổng không phải là tổng của các căn bậc hai. Đơn giản hóa √8 trước tiên: √8 = √(4 × 2) = 2√2. Sau đó là √2 + 2√2 = 3√2. √10 được đề xuất là về 3,162. 3√2 là về 4,243. Vì vậy, các giá trị khác nhau. Bình phương cả hai cạnh hoặc kiểm tra số thập phân để phát hiện lỗi. Bình phương của √2 + √8 có số hạng chéo. √10 không có.",
      "marking": [
        "Nói rõ rằng không thể cộng các căn bằng cách cộng các căn.",
        "Đơn giản hóa √8 thành 2√2 và gom những thứ tương tự để có được 3√2.",
        "Sử dụng kiểm tra thập phân hoặc bình phương để cho thấy √10 và 3√2 khác nhau."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Trục căn thức mẫu số của 10/√5.",
      "modelAnswer": "2√5",
      "marking": [
        "Nhân tử số và mẫu số với √5.",
        "Đơn giản hóa 10√5/5 thành 2√5."
      ],
      "check": {
        "accepted": [
          "2√5",
          "2 sqrt 5",
          "2sqrt5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Trục căn thức mẫu số của 5/(2 + √3). Hiển thị biểu thức liên hợp. Mở rộng mẫu số. Kiểm tra kết quả bằng số thập phân.",
      "modelAnswer": "Nhân phần trên và phần dưới với biểu thức liên hợp 2 − √3. Điều đó mang lại 5(2 − √3)/((2 + √3)(2 − √3)). Phía dưới là 4 − 3 = 1. Vậy kết quả là 5(2 − √3) = 10 − 5√3. Kiểm tra bằng số thập phân. 5/(2 + 1,732) là về 1,340. 10 − 5(1,732) cũng nói về 1,340. Vì vậy giá trị không thay đổi.",
      "marking": [
        "Chọn 2 − √3 biểu thức liên hợp, không chỉ √3.",
        "Mở rộng mẫu số dưới dạng hiệu của các bình phương để thu được 1.",
        "Nhân tử số với cùng một biểu thức liên hợp và ghi 10 − 5√3.",
        "Kiểm tra kết quả bằng số hoặc bằng cách thay thế."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Hình chữ nhật có các cạnh dài √7 + 2 mét và √7 − 2 mét. Hãy tính diện tích của nó một cách chính xác. Chứng minh rằng kết quả là một số nguyên. Giải thích tại sao cả hai bên không thể có lý trí.",
      "whyItTransfers": "Người học phải nhân một cặp căn thức biểu thức liên hợp, nhận biết sự khác biệt của hai hình vuông và diễn giải kết quả chính xác trong bối cảnh hình học. Độ dài các cạnh riêng lẻ là vô tỉ nhưng tích của chúng là hữu tỷ, đây là một tính chất của biểu thức liên hợp chứ không phải là sự trùng hợp ngẫu nhiên. Nhiệm vụ cũng yêu cầu một lý do, không chỉ là một con số.",
      "answer": "Diện tích = (√7 + 2)(√7 − 2) = 7 − 4 = 3 mét vuông. Các số hạng chéo +2√7 và −2√7 bị triệt tiêu vì dấu ngoặc là biểu thức liên hợp, để lại hiệu của các bình phương. Vùng số nguyên không làm cho bên nào trở thành hữu tỉ: √7 là số vô tỉ và việc cộng hoặc trừ 2 không loại bỏ phần vô tỉ đó. Tích là hữu tỉ vì các phần vô tỉ bằng nhau và ngược chiều nhau.",
      "marking": [
        "Nhân hai nhị thức và triệt tiêu các số hạng chéo một cách chính xác.",
        "Có được diện tích chính xác 3 mét vuông.",
        "Giải thích rằng mỗi bên chứa √7 và do đó không hữu tỉ, trong khi tích của chúng là hữu tỉ vì dấu ngoặc là biểu thức liên hợp.",
        "Nêu kết quả bằng đơn vị vuông."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Rút gọn √45.",
      "answer": "3√5, bởi vì 45 = 9 × 5 và √9 = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Rút gọn √12 + √27.",
      "answer": "√12 = 2√3 và √27 = 3√3, vậy tổng là 5√3. Rễ trở nên giống như chất thải sau khi đơn giản hóa.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Trục căn thức 3/(2 − √3).",
      "answer": "Nhân với (2 + √3)/(2 + √3). Mẫu số trở thành 4 − 3 = 1, do đó kết quả là 3(2 + √3) = 6 + 3√3.",
      "when": "month-later"
    }
  ],
  "summary": [
    "căn thức là một căn chính xác. Số thập phân chỉ là số gần đúng, thậm chí có nhiều vị trí.",
    "Đơn giản hóa căn thức bằng cách lấy ra hệ số bình phương lớn nhất. √72 = 6√2 và √50 = 5√2.",
    "Chỉ thêm căn thức đồng dạng. Trước tiên hãy đơn giản hóa và không bao giờ cộng các số dưới căn.",
    "Nhân theo quy tắc tích. Các hệ số ở phía trước và rễ ở bên trong.",
    "Trục căn thức mẫu số một kỳ với căn thức. Trục căn thức mẫu số hai số hạng với biểu thức liên hợp của nó. Cả hai đều là phép nhân với 1."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi căn thức được đọc là căn bậc hai của một số và mọi hệ số được đọc là số nhân, do đó, hai căn bậc năm không bị nhầm lẫn với căn bậc hai mươi lăm."
    },
    {
      "need": "dyslexia",
      "alternative": "Việc đơn giản hóa được trình bày dưới dạng ba dòng ngắn - nhân tử, chia căn, tính căn bậc hai - chứ không phải là một chuỗi ký hiệu dày đặc."
    },
    {
      "need": "low-vision",
      "alternative": "Dấu căn và dấu căn được đặt trong cùng một văn bản phóng to như văn xuôi và ký hiệu có sẵn dưới dạng công thức nói thay vì chỉ dưới dạng hình tượng nhỏ."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các câu trả lời đều được đánh máy; không cần kéo các thừa số ra khỏi căn hoặc đơn giản hóa tương tác."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessments and the conjugate-rectangle transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for surds.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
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
      "translator": "OpenMind research-based Vietnamese draft; machine-translated draft awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
