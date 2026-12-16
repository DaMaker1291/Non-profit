import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Phương trình bậc hai
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "quadratics",
  "version": "1.1.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra: quadratic equations and graphs",
    "level": "Key Stage 4, GCSE Higher",
    "note": "Scope cited against the published GCSE mathematics subject content. No specification or textbook text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Giải phương trình bậc hai bằng cách phân tích nhân tử. Giải thích tại sao tích bằng 0 lại chia thành hai phương trình đơn giản hơn.",
      "evidence": "Cho x² cộng năm x cộng sáu bằng 0, người học viết hai thừa số, đặt mỗi thừa số bằng 0 và giải thích rằng một tích chỉ có thể bằng 0 khi có ít nhất một thừa số bằng 0."
    },
    {
      "statement": "Quyết định xem một phương trình bậc hai có hai, một hay không có nghiệm thực. Sử dụng biệt thức để quyết định. Liên kết được tính vào biểu đồ.",
      "evidence": "Với x² trừ 4 x cộng 5 bằng 0, người học tính biệt thức được −4, nói rằng không có nghiệm thực nào và cho biết parabol không cắt trục hoành Ox."
    },
    {
      "statement": "Biến một hình dạng hoặc một tình huống thực tế thành một phương trình bậc hai. Từ chối một nghiệm mà hoàn cảnh không thể cho phép.",
      "evidence": "Đối với một hình chữ nhật có chiều dài hơn chiều rộng 5 cm và diện tích là 24 cm vuông, người học tính x nhân x cộng 5 bằng 24, giải nó và bác bỏ căn âm vì chiều dài không thể âm."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "algebra-expand",
      "straight-lines"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Mở rộng (x + 2)(x + 3).",
        "answer": "x² cộng năm x cộng sáu. Mỗi số hạng trong ngoặc đầu tiên nhân với mỗi số hạng trong ngoặc thứ hai. Hai số hạng x sau đó kết hợp.",
        "targets": [
          "algebra-expand"
        ]
      },
      {
        "id": "d2",
        "question": "Đồ thị của y bằng x² trông như thế nào? Nó cắt trục hoành Ox ở đâu?",
        "answer": "Đó là một đường cong hình chữ U, được gọi là parabol. Điểm thấp nhất của nó là tại gốc tọa độ. Nó chạm vào trục hoành Ox tại x bằng 0. Nó không băng qua bất cứ nơi nào khác.",
        "targets": [
          "straight-lines",
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Khu vườn hình chữ nhật có chiều dài hơn chiều rộng 5 mét. Diện tích của nó là hai mươi bốn mét vuông. Bạn có thể đoán chiều rộng và tiếp tục kiểm tra. Có một cách tốt hơn. Gọi chiều rộng là x. Diện tích là x nhân x cộng năm. Đặt số đó bằng 24. Phương trình bạn nhận được là phương trình bậc hai. Giải quyết nó sẽ cho một chiều rộng hoạt động.",
    "why": "bậc hai không phải là một công thức để ghi nhớ. Đó là một liên kết giữa hai đại lượng. Một trong số chúng phụ thuộc vào bình phương của cái kia. Vậy đồ thị của nó là đường cong chứ không phải đường thẳng. Đường cong có thể cắt qua trục hoành Ox hai lần, một lần hoặc không cắt gì cả. Những giao lộ đó là nghiệm. Dạng phân tích nhân tử, bình phương hoàn chỉnh và phân biệt đều đọc cùng một đường cong. Mỗi người trả lời một câu hỏi khác nhau. Bài học này dạy những gì mỗi người nói với bạn. Khi đó một phương pháp bạn chưa thấy vẫn là một vấn đề bạn có thể bắt đầu."
  },
  "explanation": [
    {
      "heading": "bậc hai mô tả một đường cong. Nghiệm của nó là nơi đường cong gặp trục",
      "paragraphs": [
        "Biểu thức bậc hai có số hạng x² là lũy thừa cao nhất. Một ví dụ là x² cộng năm x cộng sáu. Đồ thị của nó là một parabol. Đó là một hình chữ U trơn tru. Nó mở lên trên khi hệ số x² dương. Nó mở xuống khi hệ số đó âm. Hệ số là số đứng trước chữ. Nghiệm của phương trình là các giá trị x trong đó đường cong đi qua trục hoành Ox. Tại những điểm đó biểu thức bằng 0. Những giá trị đó còn được gọi là nghiệm. Đường cong có thể cắt ngang hai lần, chạm một lần hoặc trượt trục. Vì vậy, một phương trình bậc hai có thể có hai, một hoặc không có nghiệm thực. Nghiệm thực của là một giá trị bạn có thể vẽ trên đường thẳng.",
        "Bức tranh đó kiểm tra mọi câu trả lời đại số. Nếu phân tích nhân tử cho hai nghiệm thì parabol sẽ cắt nhau ở hai giá trị đó. Biệt thức là một số được tạo từ các hệ số. Đó là b² trừ bốn a c. Nó nói có bao nhiêu nghiệm thực tồn tại. Biệt thức âm có nghĩa là đường cong nằm phía trên hoặc bên dưới trục. Một câu trả lời không phù hợp với hình ảnh không phải là một sơ suất nhỏ. Một trong hai mô tả là sai. Sự bất đồng đó chính là thông tin bạn cần. Những ngã tư cũng có tên. Chúng là các giao điểm với trục hoành."
      ]
    },
    {
      "heading": "Phân tích thành nhân tử có tác dụng vì tích chỉ bằng 0 khi hệ số bằng 0",
      "paragraphs": [
        "Thực tế này được gọi là thuộc tính tích số 0. Nếu hai số nhân với nhau bằng 0 thì ít nhất một trong số chúng phải bằng 0. Giả sử x cộng hai lần x cộng ba bằng không. Sau đó, một dấu ngoặc phải bằng 0. Hoặc x cộng hai bằng 0, hoặc x cộng ba bằng không. Điều đó cho x bằng âm hai hoặc x bằng âm ba. Bước này không phải là một thủ thuật với dấu bằng. Đó là một thực tế về phép nhân. Nó biến một phương trình bậc hai thành hai phương trình bậc nhất. Phương trình bậc nhất chỉ có x lũy thừa bậc một.",
        "Phân tích thành nhân tử viết một tổng dưới dạng tích. Nó đảo ngược việc mở rộng, nhân lên các dấu ngoặc. Khai triển x cộng hai lần x cộng ba. Bạn nhận được x² cộng năm x cộng sáu. Vì vậy, một phương trình bậc hai có thể được viết lại dưới dạng tích. Hệ số không đổi và trung bình của nó phải đến từ cùng một cặp. Hằng số là số không có chữ cái. Cặp này phải nhân với hằng số. Nó cũng phải thêm vào hệ số x. Khi hệ số x² không bằng một thì cặp này cũng phải tính đến hệ số đó. Đó là lý do tại sao việc mở rộng các hệ số trở lại không phải là tùy chọn. Đó là cách bạn biết họ đúng."
      ]
    },
    {
      "heading": "Hoàn thành bình phương và biệt thức trả lời các câu hỏi khác nhau",
      "paragraphs": [
        "Việc hoàn thành bình phương sẽ viết lại phương trình bậc hai xung quanh điểm ngoặt của nó. Điểm ngoặt là điểm thấp nhất hoặc cao nhất trên đường cong. Lấy một nửa hệ số x. Bình phương nó. Cộng và trừ nó để giá trị không thay đổi. Bây giờ x² cộng sáu x cộng năm bằng x cộng three² trừ bốn. Dấu ngoặc hiển thị giá trị nhỏ nhất. Nó là âm bốn, tại x bằng âm ba. Điểm đó được gọi là đỉnh. tối đa là giá trị cao nhất. tối thiểu là thấp nhất. Sử dụng mẫu này khi câu hỏi yêu cầu mức tối đa hoặc tối thiểu. Nó cũng trả lời một câu hỏi mang tính bước ngoặt. Đường thẳng đứng đi qua đỉnh là trục đối xứng. Đường cong là hình ảnh phản chiếu ở mỗi bên.",
        "Biệt thức cho bạn biết có bao nhiêu nghiệm thực tồn tại. Bạn không cần phải tìm thấy chúng. Đó là b² trừ 4 a c, vẫn là số như trước. Căn bậc hai của một số là giá trị bình phương của nó. Giá trị dương cho hai nghiệm. Zero cho một nghiệm kép. Nghiệm kép là một giá trị được sử dụng hai lần. Giá trị âm không cho nghiệm thực. Đó là sự kiểm tra trên biểu đồ và hệ số hóa. Nó không phải là một sự thay thế cho một trong hai. Người học biết cả ba dạng có thể chọn dạng mà câu hỏi cần. Họ không phải sử dụng phương pháp duy nhất mà họ nhớ được."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Phương trình bậc hai tương tự ở dạng khai triển và phân tích thành nhân tử. Hai số nhân với nhau thành sáu và cộng lại thành năm.",
      "notation": "x² + 5x + 6 = (x + 2)(x + 3)",
      "caption": "Việc mở rộng vế phải sẽ trả về chính xác vế trái. Nghiệm là giá trị làm cho dấu ngoặc bằng 0. Vậy các nghiệm là âm hai và âm ba. Chúng không phải là dương hai và dương ba.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "x",
          "yLabel": "y",
          "xMin": -3,
          "xMax": 3,
          "yMin": -1,
          "yMax": 5,
          "points": [
            {
              "x": -2,
              "y": 4
            },
            {
              "x": -1,
              "y": 1
            },
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 1,
              "y": 1
            },
            {
              "x": 2,
              "y": 4
            }
          ]
        },
        "caption": "Đồ thị y = x² là một parabol có đỉnh tại (0; 0); trục tung là trục đối xứng."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Việc mở rộng sẽ nhân mỗi số hạng trong một ngoặc với mỗi số hạng trong ngoặc kia. Bốn tích là x², hai x, ba x và sáu. Hai số hạng x kết hợp thành số hạng ở giữa.",
      "notation": "(x + 2)(x + 3) = x² + 2x + 3x + 6 = x² + 5x + 6",
      "caption": "Mọi số hạng trong ngoặc đầu tiên đều đáp ứng mọi số hạng trong ngoặc thứ hai. Bốn tích là x², hai x, ba x và sáu. Hai số hạng x là các tích khác nhau được cộng vào. Đó là lý do tại sao hệ số ở giữa là năm."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Phân biệt là phần dưới căn bậc hai trong công thức bậc hai. Dấu của nó quyết định số lần parabol gặp trục hoành Ox.",
      "notation": "x = (−b ± √(b² − 4ac)) / 2a · Δ = b² − 4ac",
      "caption": "Phân biệt dương tính cho hai nghiệm thực. Zero cho một nghiệm kép. Biệt thức âm không có nghiệm thực. Công thức vẫn hoạt động. Nhưng căn bậc hai của số âm không có thật."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Giải x² + 5x + 6 = 0 bằng cách phân tích nhân tử.",
      "steps": [
        {
          "move": "Hãy tìm hai số. Họ phải nhân lên sáu và cộng lại thành năm. Đây là hai và ba.",
          "why": "Hằng số là tích của hai số trong ngoặc. Hệ số x là tổng của chúng. Kiểm tra cả hai điều kiện trước khi bạn viết dấu ngoặc. Điều đó dừng một cặp chỉ phù hợp với một trong số họ."
        },
        {
          "move": "Viết phương trình bậc hai dưới dạng (x + 2)(x + 3) = 0.",
          "why": "Việc mở rộng sẽ trả lại x² cộng năm x cộng sáu. Vậy dạng phân tích thành nhân tử là tương đương. Phương trình không thay đổi. Chỉ có cách nó được viết có."
        },
        {
          "move": "Sử dụng thuộc tính tích bằng không. Lấy x + 2 = 0. Lấy x + 3 = 0. Vì vậy x = −2 hoặc x = −3.",
          "why": "Tích chỉ bằng 0 khi một thừa số bằng 0. Vì vậy, mỗi dấu ngoặc cho một phương trình bậc nhất. Giải cả hai cho cả hai nghiệm. Các nghiệm âm vì mỗi dấu ngoặc được đặt bằng 0."
        }
      ],
      "answer": "x = −2 hoặc x = −3"
    },
    {
      "id": "w2",
      "prompt": "Hình chữ nhật có chiều dài hơn chiều rộng 5 cm. Diện tích của nó là 24 cm vuông. Tìm chiều rộng của nó.",
      "steps": [
        {
          "move": "Gọi chiều rộng là x. Độ dài là x + 5. Viết phương trình diện tích x(x + 5) = 24.",
          "why": "Diện tích bằng chiều rộng nhân chiều dài. Đặt tên cho chiều rộng đầu tiên. Sau đó, độ dài có thể được viết từ cùng một biến. Vậy phương trình có một ẩn số, không phải hai."
        },
        {
          "move": "Mở rộng và sắp xếp lại: x² + 5x − 24 = 0. Sau đó phân tích nhân tử thành (x + 8)(x − 3) = 0.",
          "why": "Phương trình trước tiên phải bằng 0. Chỉ khi đó bạn mới có thể sử dụng thuộc tính tích bằng 0. Tám và âm ba nhân thành âm hai mươi bốn. Họ cũng thêm vào năm."
        },
        {
          "move": "Giải các thừa số: x = −8 hoặc x = 3. Từ chối −8. Chiều rộng không thể âm. Vậy chiều rộng là 3 cm.",
          "why": "Cả hai giá trị đều giải được đại số. Chỉ có một mô tả hình chữ nhật này. Kiểm tra câu trả lời dựa trên tình huống là một phần của việc giải quyết vấn đề được mô hình hóa. Nó không phải là một tùy chọn bổ sung."
        }
      ],
      "answer": "Chiều rộng là 3 cm, vì vậy chiều dài là 8 cm."
    },
    {
      "id": "w3",
      "prompt": "Đối với x² − 6x + 10 = 0, hãy sử dụng biệt thức. Hãy cho biết có bao nhiêu nghiệm thực. Giải thích ý nghĩa của điều đó trên biểu đồ.",
      "steps": [
        {
          "move": "Viết ra a = 1, b = −6 và c = 10. Sau đó thay thế thành b² − 4ac.",
          "why": "Biệt thức chỉ hoạt động ở dạng ax² + bx + c = 0. Trước tiên hãy đọc các hệ số cùng với dấu của chúng. Điều đó ngăn chặn lỗi ký hiệu trước khi nó bắt đầu. Ở đây b là âm sáu, không phải sáu."
        },
        {
          "move": "Tính Δ = (−6)² − 4(1)(10) = 36 − 40 = −4.",
          "why": "Biệt thức âm đặt một số âm dưới căn bậc hai. Không có số thực bình phương cho −4. Vì vậy, công thức không thể cho một nghiệm thực."
        },
        {
          "move": "Biệt thức là −4. Vì vậy không có nghiệm thực. Parabol không cắt trục hoành Ox. Đỉnh của nó nằm phía trên trục.",
          "why": "Dấu của biệt thức cho biết số lần cắt trục. Biệt thức dương cho hai nghiệm. Biệt thức bằng 0 cho một nghiệm. Biệt thức âm thì không có nghiệm thực. Hình vuông hoàn chỉnh làm cho thực tế tương tự được hiển thị. Dạng đó là (x − 3)² + 1. Giá trị nhỏ nhất của nó là 1, tại x = 3."
        }
      ],
      "answer": "Không có nghiệm thực vì biệt thức là −4. Parabol không cắt trục hoành Ox."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Nếu (x + 2)(x + 3) = 6, thì x + 2 = 6. Hoặc x + 3 = 6.",
      "whyItFails": "Thuộc tính tích bằng 0 cần tích bằng 0. Sáu có nhiều cặp thừa số. Vì vậy, tích của sáu không buộc một trong hai dấu ngoặc bằng sáu. Sắp xếp lại phương trình đầu tiên. Một bên phải bằng 0 trước khi bạn chia các thừa số.",
      "correction": "Trước tiên hãy chuyển mọi thuật ngữ sang một bên. Mở rộng và đơn giản hóa. Sau đó phân tích biểu thức bằng 0 thành nhân tử. Chỉ sau đó đặt từng hệ số về 0.",
      "contrast": {
        "wrong": "(x + 2)(x + 3) = 6, do đó x = 4 hoặc x = 3",
        "right": "x² + 5x + 6 = 6 trở thành x² + 5x = 0, do đó x(x + 5) = 0 và x = 0 hoặc x = −5"
      }
    },
    {
      "id": "m2",
      "belief": "Các nghiệm của (x + 2)(x + 3) = 0 là 2 và 3.",
      "whyItFails": "Nghiệm là giá trị làm cho dấu ngoặc bằng 0. Dấu ngoặc x cộng hai bằng 0 khi x âm hai. Nó không bằng 0 khi x dương hai. Đọc các số bên trong ngoặc là nghiệm sẽ làm đảo mọi dấu.",
      "correction": "Đặt mỗi dấu ngoặc bằng 0. Giải phương trình nhỏ đó. Nghiệm có dấu ngược lại với số trong ngoặc.",
      "contrast": {
        "wrong": "nghiệm là 2 và 3",
        "right": "x + 2 = 0 cung cấp x = −2 và x + 3 = 0 cung cấp x = −3"
      }
    },
    {
      "id": "m3",
      "belief": "bậc hai luôn có hai nghiệm. Vì vậy, câu trả lời có một nghiệm phải không đầy đủ.",
      "whyItFails": "nghiệm kép vẫn là một giá trị. Biệt thức âm nghĩa là không có nghiệm thực nào. Số lượng nghiệm thực là một tính chất của đường cong. Không phải quy luật mỗi phương trình bậc hai đều cho hai số khác nhau.",
      "correction": "Trước tiên hãy sử dụng biệt thức hoặc biểu đồ. Quyết định có bao nhiêu nghiệm thực tồn tại. Nếu biệt thức bằng 0, giả sử có một nghiệm lặp lại. Nếu âm thì nói không có nghiệm thực.",
      "contrast": {
        "wrong": "mỗi phương trình bậc hai có hai nghiệm khác nhau",
        "right": "x² − 4x + 4 = (x − 2)² có một nghiệm kép, x = 2"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Phân tích thành nhân tử và giải x² + 7x + 12 = 0.",
      "hint": "Tìm hai số nhân với mười hai và cộng với bảy. Viết dấu ngoặc trước, sau đó đặt mỗi dấu ngoặc về 0.",
      "answer": "(x + 3)(x + 4) = 0, do đó x = −3 hoặc x = −4.",
      "feedback": {
        "correct": "Ba và bốn nhân với mười hai và cộng với bảy, và đặt mỗi dấu ngoặc bằng 0 sẽ có hai nghiệm âm.",
        "incorrect": "Kiểm tra cả hai điều kiện: cặp phải nhân với mười hai và cộng với bảy. Sau đó hãy nhớ rằng dấu ngoặc bằng 0 sẽ cho dấu ngược lại của x."
      }
    },
    {
      "id": "p2",
      "prompt": "Giải x² − 4x = 0.",
      "hint": "Có một ước chung của x trong cả hai số hạng. Lấy nó ra trước khi tìm hai dấu ngoặc.",
      "answer": "x(x − 4) = 0, do đó x = 0 hoặc x = 4.",
      "feedback": {
        "correct": "Loại bỏ nhân tử chung sẽ cho ra tích bằng 0, do đó một nghiệm bằng 0 và nghiệm kia đến từ x trừ 4 bằng 0.",
        "incorrect": "Không chia cả hai vế cho x: làm mất nghiệm x bằng 0. Thay vào đó, hãy phân tích thành nhân tử để cả hai thừa số vẫn hiển thị."
      }
    },
    {
      "id": "p3",
      "prompt": "Chiều cao của quả bóng tính bằng mét sau t giây là h = 12t − 5t². Khi nào nó trở lại mặt đất?",
      "hint": "Mặt đất là h = 0. Phân tích vế phải bằng cách lấy t ra nhân tử, sau đó giải cả hai thừa số.",
      "answer": "t(12 − 5t) = 0, do đó t = 0 hoặc t = 2,4 giây.",
      "feedback": {
        "correct": "Hai nghiệm là thời gian phóng và thời gian hạ cánh. Câu hỏi hỏi khi nào nó trả về, vì vậy nghiệm khác 0 là 2,4 giây.",
        "incorrect": "Cả hai nghiệm đều có giá trị về mặt toán học, nhưng t bằng 0 là thời điểm phóng. Việc trở về mặt đất là nghiệm khác."
      }
    },
    {
      "id": "p4",
      "prompt": "Sử dụng biệt thức trên 2x² + 3x + 5 = 0. Có bao nhiêu nghiệm thực? Đừng giải phương trình.",
      "hint": "Xác định a = 2, b = 3 và c = 5. Tính b² − 4ac và đọc dấu của nó; không lấy căn bậc hai.",
      "answer": "Δ = 3² − 4(2)(5) = 9 − 40 = −31. Vì biệt thức âm nên không có nghiệm thực.",
      "feedback": {
        "correct": "Bạn đã sử dụng giá trị phân biệt làm số nghiệm thực: âm có nghĩa là parabol không bao giờ cắt trục hoành Ox, do đó không có giá trị thực nào của x làm cho biểu thức bằng 0.",
        "incorrect": "Kiểm tra sự thay thế trước khi diễn giải dấu hiệu: b² = 9 và 4ac = 4 × 2 × 5 = 40, do đó Δ = −31. Biệt thức âm có nghĩa là không có nghiệm thực; nó không có nghĩa là nghiệm âm."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Số không là đặc biệt. (x + 2)(x + 3) = 0 mang lại cho x = −2 hoặc x = −3. Sáu không phải là số không. Vì vậy (x + 2)(x + 3) = 6 không cung cấp x = 4 hoặc x = 3. Giải thích tại sao mỗi trường hợp lại xảy ra.",
      "modelAnswer": "Số không là đặc biệt. Tích của hai số chỉ bằng 0 khi có ít nhất một số bằng 0. Vì vậy, mỗi dấu ngoặc có thể được đặt thành 0. Điều đó mang lại x = −2 hoặc x = −3. Sáu không phải là số không. Nhiều cặp số nhân đến sáu. Vì vậy không có dấu ngoặc nào buộc phải bằng sáu. Phương trình với sáu phải được sắp xếp lại thành bằng 0. Chỉ khi đó các thừa số của nó mới có thể được phân chia.",
      "marking": [
        "Nêu đặc tính tích bằng 0: tích chỉ bằng 0 nếu hệ số bằng 0.",
        "Áp dụng nó một cách chính xác cho phương trình bằng 0 và thu được cả hai nghiệm âm.",
        "Giải thích rằng tích khác 0 không buộc một thừa số nào bằng tích đó.",
        "Nhận biết rằng phương trình thứ hai phải được sắp xếp lại về 0 trước khi phân tích nhân tử."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Giải x² − 7x + 10 = 0.",
      "modelAnswer": "x = 2 hoặc x = 5",
      "marking": [
        "Phân tích thành (x − 2)(x − 5) = 0.",
        "Đặt từng thừa số về 0 và cho cả hai nghiệm."
      ],
      "check": {
        "accepted": [
          "x = 2 or x = 5",
          "x=2 or x=5",
          "2 or 5",
          "2, 5"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "x² − 4x + 5 = 0 có bao nhiêu nghiệm thực? Sử dụng biệt thức.",
      "modelAnswer": "không có nghiệm thực",
      "marking": [
        "Thay thế a = 1, b = −4 và c = 5 thành b² − 4ac.",
        "Giải thích rằng biệt thức âm nghĩa là không có nghiệm thực."
      ],
      "check": {
        "accepted": [
          "no real roots",
          "0 real roots",
          "zero real roots"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Đồ thị của y = x² − 5x + 6 là một parabol. Nêu hai giao điểm với trục hoành của nó. Sử dụng biệt thức để xác nhận hai nghiệm thực. Viết phương trình trục đối xứng của nó.",
      "modelAnswer": "Phân tích thành nhân tử cho ra (x − 2)(x − 3). Vì vậy, các giao điểm với trục hoành là x = 2 và x = 3. Biệt thức là b² − 4ac = 25 − 24 = 1. Nó dương, nên có hai nghiệm thực phân biệt. Parabol đi qua trục hoành Ox hai lần. Trục đối xứng nằm ở giữa các nghiệm. Đó là x = (2 + 3) / 2 = 2,5.",
      "marking": [
        "Phân tích thành nhân tử hoặc tìm hai giao điểm với trục hoành 2 và 3.",
        "Tính biệt thức được 1 và đọc giá trị dương dưới dạng hai nghiệm thực.",
        "Cho trục đối xứng x = 2,5, nằm giữa hai nghiệm."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Đường đi hình chữ nhật dài hơn chiều rộng 2 mét. Diện tích của nó là 35 mét vuông. Lập một phương trình bậc hai và giải nó. Nêu chiều rộng. Giải thích tại sao một nghiệm bị từ chối.",
      "modelAnswer": "Gọi chiều rộng là x mét. Khi đó chiều dài là x + 2 mét. Vậy x(x + 2) = 35, mang lại x² + 2x − 35 = 0. Phân tích thành nhân tử cho ra (x + 7)(x − 5) = 0. Vì vậy x = −7 hoặc x = 5. Chiều rộng không thể âm. Vậy chiều rộng là 5 m và chiều dài là 7 m. Kiểm tra: 5 × 7 = 35 mét vuông.",
      "marking": [
        "Xác định chiều rộng là x và ghi chiều dài là x + 2, sau đó tạo thành x(x + 2) = 35.",
        "Sắp xếp lại thành x² + 2x − 35 = 0 và phân tích nhân tử chính xác thành (x + 7)(x − 5).",
        "Lấy cả hai nghiệm và từ chối −7 với lý do về chiều rộng vật lý.",
        "Xác định chiều rộng là 5 m và kiểm tra khu vực."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sân khấu hình chữ nhật dài hơn chiều rộng ba mét. Quy tắc an toàn của quy định diện tích của nó phải ít nhất là bốn mươi mét vuông. Tìm chiều rộng số nguyên nhỏ nhất thỏa mãn quy tắc. Giải thích tại sao nghiệm âm bị bác bỏ.",
      "whyItTransfers": "Cài đặt này là một ràng buộc thiết kế chứ không phải là một phương trình trong sách giáo khoa và sự bất bình đẳng sẽ thay đổi những gì được coi là một câu trả lời có thể chấp nhận được. Người học vẫn phải hình thành phương trình bậc hai, giải nó và diễn giải các nghiệm trong ngữ cảnh.",
      "answer": "Đặt chiều rộng là x, do đó x(x + 3) ít nhất là 40. Phương trình biên x² + 3x − 40 = 0 phân tích thành (x + 8)(x − 5) = 0, cho x = 5 hoặc x = −8. Chiều rộng số nguyên nhỏ nhất đáp ứng quy tắc là 5 m; nghiệm âm bị từ chối vì chiều rộng không thể âm.",
      "marking": [
        "Lập biểu thức diện tích x(x + 3) và thiết lập bất đẳng thức hoặc phương trình biên.",
        "Giải phương trình bậc hai một cách chính xác và thu được 5 và −8.",
        "Từ chối −8 với lý do về chiều rộng vật lý.",
        "Chọn 5 làm chiều rộng số nguyên nhỏ nhất thỏa mãn quy tắc diện tích."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Phân tích thành nhân tử và giải x² + 8x + 15 = 0.",
      "answer": "(x + 3)(x + 5) = 0, do đó x = −3 hoặc x = −5.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Biệt thức âm cho bạn biết điều gì về đồ thị bậc hai?",
      "answer": "Parabol không cắt trục hoành Ox nên phương trình không có nghiệm thực.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hình chữ nhật có chiều rộng x và chiều dài x + 4. Diện tích của nó là 21. Lập và giải phương trình, đồng thời giải thích tại sao một nghiệm bị bác bỏ.",
      "answer": "x² + 4x − 21 = 0, do đó (x + 7)(x − 3) = 0 và x = 3 hoặc x = −7. Chiều rộng phải dương, do đó x = 3 và chiều dài là 7.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Căn bậc hai của một phương trình bậc hai là nơi parabol của nó gặp trục hoành Ox. Có thể có hai, một hoặc không có.",
    "Phân tích thành nhân tử biến tích bằng 0 thành hai phương trình bậc nhất. Tích chỉ bằng 0 khi hệ số bằng 0.",
    "Việc hoàn thành bình phương cho thấy bước ngoặt. Biệt thức cho bạn biết có bao nhiêu nghiệm thực tồn tại.",
    "Trong một bài toán được mô hình hóa, hãy giải đại số. Sau đó từ chối bất kỳ nghiệm nào mà tình hình không thể cho phép."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mọi biểu thức đều được thông báo bằng từ cũng như ký hiệu, với dấu ngoặc được đặt tên và nghiệm của đồ thị được mô tả dưới dạng giá trị trên trục hoành Ox."
    },
    {
      "need": "dyslexia",
      "alternative": "Mỗi ví dụ hoạt động đều tuân theo ba bước được gắn nhãn giống nhau — tìm cặp, viết các thừa số, đặt từng thừa số về 0 — để có thể dự đoán được cấu trúc trong khi các số thay đổi."
    },
    {
      "need": "colour-vision",
      "alternative": "Các vùng của mô hình khu vực được gắn nhãn bằng các biểu thức cũng như được tô màu, do đó không có phần nào phụ thuộc vào màu sắc."
    },
    {
      "need": "motor",
      "alternative": "Bài học yêu cầu gõ hoặc chọn chứ không được kéo; mô hình khu vực và biểu đồ có thể đọc được mà không cần tương tác."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice and assessments are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for algebra.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-07",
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
      "lessonVersion": "1.1.0"
    }
  ]
};
