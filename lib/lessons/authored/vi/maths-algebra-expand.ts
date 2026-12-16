import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Khai triển biểu thức đại số
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "algebra-expand",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra: expanding single and double brackets, collecting like terms, factorising quadratic expressions and the difference of two squares",
    "level": "Key Stage 3 to GCSE",
    "note": "Scope cited against the published GCSE mathematics subject content. The lesson derives the expansion from an area model and writes all examples, practice, assessment and transfer tasks itself. No specification, textbook or examination text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Khai triển một dấu ngoặc đơn. Nhân mọi số hạng bên trong nó. Nói tại sao hạng tử bên ngoài không thể bỏ qua một hạng tử.",
      "evidence": "Người học khai triển 4(2x − 5) thành 8x − 20, nói rằng cả 2x và −5 đều được nhân với 4 và kiểm tra kết quả tại x = 3 bằng cách đánh giá cả hai dạng."
    },
    {
      "statement": "Khai triển một cặp dấu ngoặc. Tạo thành cả bốn tích. Gom các hạng tử chéo. Chỉ ra hệ số ở giữa đến từ đâu.",
      "evidence": "Người học khai triển (x + 3)(x + 2) thành x² + 5x + 6, xác định x², 2x, 3x và 6 là bốn tích riêng biệt và giải thích rằng 5 là tổng của hai hệ số chéo."
    },
    {
      "statement": "Phân tích một hệ số bậc hai có hệ số cao nhất là 1. Tìm hai số. Họ phải nhân lên không đổi. Họ phải thêm vào hệ số giữa.",
      "evidence": "Người học phân tích x² + 7x + 12 thành (x + 3)(x + 4), cho thấy 3 × 4 = 12 và 3 + 4 = 7 và từ chối (x + 2)(x + 6) vì số hạng giữa của nó sẽ là 8x."
    },
    {
      "statement": "Nhận biết sự khác biệt của hai hình vuông. Sử dụng nó khi số hạng bình phương có hệ số.",
      "evidence": "Người học phân tích x² − 25 thành (x + 5)(x − 5) và 9x² − 16 thành (3x + 4)(3x − 4), giải thích rằng các số hạng chéo bị triệt tiêu vì chúng bằng nhau và ngược nhau."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "algebra-expressions"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Rút gọn 5x + 3 − 2x + 8. Đặt tên cho các hạng tử tương tự mà bạn đã kết hợp.",
        "answer": "5x và −2x giống như các hạng tử. Chúng kết hợp thành 3x. Các hằng số 3 và 8 kết hợp thành 11. Vậy biểu thức là 3x + 11. Chỉ những hạng tử có phần chữ cái giống nhau mới có thể được gom.",
        "targets": [
          "algebra-expressions"
        ]
      },
      {
        "id": "d2",
        "question": "Trước khi khai triển, 3(x + 4) có nghĩa là gì?",
        "answer": "Nó có nghĩa là ba bản sao của toàn bộ số lượng x + 4. Mỗi phần của số lượng đó được tăng gấp ba lần. Vậy kết quả là 3x + 12. 4 nằm bên trong dấu ngoặc. Nó không thể không được nhân lên.",
        "targets": [
          "algebra-expressions"
        ]
      },
      {
        "id": "d3",
        "question": "Nếu x = 4 thì x² là gì? Tại sao nó không phải là 2x?",
        "answer": "x² có nghĩa là x nhân với x. Tại x = 4 thì đó là 16. 2x có nghĩa là hai bản sao của x, đó là 8. Số mũ đếm các thừa số lặp lại của x. Hệ số đếm các bản sao của hạng tử.",
        "targets": [
          "algebra-expressions"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Khu vườn có chiều dài x + 3 mét và x + 2 rộng mét. Phần x được đánh dấu ở cùng một vị trí ở mỗi bên. Các đường nối những điểm đó nên khu vườn chia thành bốn hình chữ nhật nhỏ hơn. Một là hình vuông có diện tích x². Hai là dải diện tích 2x và 3x. Một là một góc khu 6. Tổng diện tích là x² + 5x + 6. 5x không phải là quy tắc do ai đó phát minh ra. Đó là hai dải đứng cạnh nhau.",
    "why": "Dấu ngoặc khai triển thường được dạy như một bài thánh ca. Đầu tiên, bên ngoài, bên trong, cuối cùng. Bài thánh ca có thể đưa ra những biểu tượng phù hợp. Nhưng người học có thể không biết tại sao lại có trung hạn. Đó là lý do tại sao x² + 6 là một câu trả lời sai phổ biến. Mô hình khu vực cho thấy những phần còn thiếu. Khi đó, việc nhân tử hóa trở thành việc tìm kiếm độ dài các cạnh tạo nên bốn diện tích đó. Hình ảnh tương tự giúp giải phương trình bậc hai. Nó giúp hoàn thành bình phương. Nó giúp với sự khác biệt của hai hình vuông. Vì vậy, nỗ lực được đền đáp nhiều lần."
  },
  "explanation": [
    {
      "heading": "Dấu ngoặc là một số lượng. Mỗi phần được nhân lên.",
      "paragraphs": [
        "Một biểu thức như 4(2x − 5) có nghĩa là bốn bản sao của toàn bộ dấu ngoặc. Dấu ngoặc giữ hai hạng tử. Nhân dấu ngoặc với bốn sẽ nhân từng phần. Bốn bản sao của 2x mang lại 8x. Bốn bản sao −5 mang lại −20. Vậy bản khai triển là 8x − 20. Thay vào đó, hãy viết 8x − 5 và 4 chỉ mới đạt đến số hạng đầu tiên. Điều đó làm thay đổi giá trị của biểu thức.",
        "Luật phân phối là tên chính thức cho quy tắc này. Mô hình diện tích là lý do khiến nó đúng. Lấy một hình chữ nhật có chiều rộng 4 và chiều dài 2x − 5. Chia nó thành một phần diện tích 8x và một phần diện tích −20. Sự phân chia đó chỉ hoạt động nếu phần âm được tính là một phần của độ dài. Dấu trừ không phải là vật trang trí. Nó thuộc về hạng tử này. Nó được nhân với kích thước của hạng tử đó.",
        "Kiểm tra thay thế làm cho quy tắc tự chính xác. Tại x = 3, 4(2x − 5 ban đầu) là 4 × 1 = 4. Bản khai triển chính xác 8x − 20 mang lại 24 − 20 = 4. 8x − 5 sai sẽ cho ra 24 − 5 = 19. Một giá trị của x là đủ để hiển thị lỗi. Việc kiểm tra không yêu cầu bạn tin tưởng vào bản khai triển mà bạn đang thử nghiệm."
      ]
    },
    {
      "heading": "Hai dấu ngoặc tạo thành bốn tích. Hai là miếng chéo.",
      "paragraphs": [
        "(x + 3)(x + 2) là diện tích của hình chữ nhật. Chiều dài và chiều rộng của nó được chia thành hai phần. Bốn hình chữ nhật nhỏ có diện tích x², 2x, 3x và 6. Đầu tiên đến từ x nhân x. Hai tích tiếp theo là tích chéo: x nhân 2 và 3 nhân x. Cuối cùng là 3 nhân 2. Khai triển có nghĩa là viết tất cả bốn lĩnh vực. Sau đó gom hai hạng tử giống nhau. 2x + 3x = 5x.",
        "Vì vậy hệ số 5 không phải là 3 + 2 được chọn ngẫu nhiên. Đó là tổng của hai số mà mỗi số nhân x một lần. Trong (x + 3)(x + 2) những con số đó là 3 và 2. Trong (x + 7)(x + 1) chúng là 7 và 1. Hạng tử giữa là 8x. Hằng số luôn là tích của hai số. Hệ số ở giữa luôn là tổng của chúng. Nhìn thấy cả hai công việc cùng một lúc sẽ giúp bạn có thể phân tích thành thừa số sau này.",
        "Dấu thuộc số hạng ngay sau nó. Lấy (x − 3)(x + 2). Dấu ngoặc thứ hai cho +2x. Cái đầu tiên cung cấp −3x và −6. Các hạng tử chéo là +2x và −3x, bổ sung vào −x. Hằng số là −6. Vậy bản khai triển là x² − x − 6. Điểm trừ trước 3 không biến mất khi số hạng gặp x. Nó làm thay đổi dấu hiệu của toàn bộ tích đó."
      ]
    },
    {
      "heading": "Phân tích nhân tử đọc cùng một hình chữ nhật từ diện tích của nó",
      "paragraphs": [
        "Phân tích nhân tử x² + 5x + 6 đặt một câu hỏi. Hai số nào có thể tạo thành hằng số và hệ số ở giữa? Hằng số 6 là tích của hai số. Hệ số ở giữa 5 là tổng của chúng. Cặp 2 và 3 phù hợp với cả hai. 2 × 3 = 6 và 2 + 3 = 5. Vậy biểu thức là (x + 2)(x + 3). Thứ tự của dấu ngoặc không quan trọng. Phép nhân có tính chất giao hoán. Nhưng cả hai số đều phải đáp ứng cả hai điều kiện.",
        "Cặp chỉ đáp ứng một điều kiện không phải là phân tích nhân tử. Cặp 1 và 6 nhân thành 6. Nó thêm vào 7, không phải 5. Vì vậy (x + 1)(x + 6) khai triển thành x² + 7x + 6. Đó không phải là biểu thức mà chúng tôi đã bắt đầu. Hệ số ở giữa là phép thử thứ hai. Đây cũng là bài kiểm tra thường bị bỏ qua nhất. Việc khai triển ứng viên trở lại là cách kiểm tra đáng tin cậy. Nếu biểu thức ban đầu trả về thì các thừa số đều đúng.",
        "Dấu hiệu thu hẹp tìm kiếm. Hằng số dương có nghĩa là hai số có chung một dấu. Tổng của chúng khi đó mang cùng dấu đó. Hằng số âm có nghĩa là hai số có dấu trái dấu. Hệ số ở giữa cho biết dấu hiệu nào có kích thước lớn hơn. Lấy x² − x − 6. Tích số âm và tổng là số âm. Vì vậy số âm có kích thước lớn hơn. −3 và +2 cung cấp −6 và −1. Do đó (x − 3)(x + 2)."
      ]
    },
    {
      "heading": "Khi các mảnh chéo triệt tiêu, số hạng giữa sẽ biến mất",
      "paragraphs": [
        "(x + 5)(x − 5) có các hạng tử chéo +5x và −5x. Chúng có cùng kích thước và trái dấu. Họ thêm vào số không. Những gì còn lại là x² − 25. Đây là sự khác biệt của hai hình vuông. Nó có nghĩa là một lượng bình phương trừ đi một lượng bình phương khác. Mô hình này không phải là một ngoại lệ để khai triển. Đó là điều việc khai triển luôn xảy ra khi các dấu ngoặc chỉ khác nhau ở một dấu.",
        "Mẫu vẫn hoạt động khi các số hạng bình phương mang hệ số. 9x² − 16 là (3x)² − 4². Vì vậy, nó phân tích thành thừa số (3x + 4)(3x − 4). Căn bậc hai của số hạng đầu tiên cho biết phần x của mỗi dấu ngoặc. Căn bậc hai của số thứ hai cho số. lỗi phổ biến ghi (3x + 4)(3x + 4). Điều đó bình phương dấu ngoặc và để lại một số hạng ở giữa.",
        "Mẫu tiết kiệm thời gian. Việc kiểm tra khai triển vẫn được áp dụng. Nhân các thừa số ứng cử viên trở lại. Xác nhận rằng các hạng tử chéo triệt tiêu. Nếu số hạng ở giữa tồn tại thì một trong hai điều là đúng. Ban đầu không phải là sự khác biệt của hai hình vuông. Hoặc các nhân tử đã được chọn sai. Việc kiểm tra ngăn chặn một lối tắt trở thành một dự đoán."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Dấu ngoặc đơn nhân mọi số hạng bên trong nó. Số bên ngoài nhân với toàn bộ số lượng. Nó không phải là một nhãn cho hạng tử đầu tiên.",
      "notation": "4(2x − 5) = 8x − 20 · 3(x + 4) = 3x + 12",
      "caption": "4 nhân cả 2x và −5. Kiểm tra tại x = 3. Dấu ngoặc mang lại 4 × 1 = 4. Việc khai triển mang lại cho 24 − 20 = 4. Vì vậy, hai hình thức đồng ý ở giá trị đó, đó là mục đích của séc."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Tích của hai dấu ngoặc là hình chữ nhật. Nó chia thành bốn hình chữ nhật nhỏ hơn. Mọi số hạng của dấu ngoặc thứ nhất đều đáp ứng mọi số hạng của dấu ngoặc thứ hai. Hai hình chữ nhật chéo tham gia vào số hạng giữa.",
      "notation": "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6",
      "caption": "Bốn khu vực là x², 2x, 3x và 6. Hệ số ở giữa 5 là tổng của hai hệ số chéo. Nó không phải là một con số được chọn để làm cho câu trả lời trông gọn gàng hơn.",
      "figure": {
        "spec": {
          "kind": "rectangle",
          "widthParts": [
            {
              "units": 1,
              "label": "x"
            },
            {
              "units": 3,
              "label": "3"
            }
          ],
          "heightParts": [
            {
              "units": 1,
              "label": "x"
            },
            {
              "units": 2,
              "label": "2"
            }
          ]
        },
        "caption": "Chiều rộng x + 3 và chiều cao x + 2. Bốn ô là x², 3x, 2x và 6. Hai hạng tử chéo có kích thước khác nhau ở đây. Việc thêm chúng sẽ tạo ra 5x trung hạn."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Phân tích nhân tử chạy ngược lại mô hình diện tích. Hằng số cho biết tích của hai số. Hệ số ở giữa cho tổng của chúng. Cả hai manh mối phải nắm giữ cùng một lúc.",
      "notation": "x² + 7x + 12 = (x + 3)(x + 4) vì 3 × 4 = 12 và 3 + 4 = 7",
      "caption": "Cặp 2 và 6 cũng nhân thành 12. Nó thêm vào 8, vì vậy (x + 2)(x + 6) bị từ chối. Khai triển ứng viên trở lại là để kiểm tra xem cả hai điều kiện đều được đáp ứng."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "Hiệu của hai bình phương là trường hợp tích chéo bằng nhau. Họ cũng trái ngược nhau. Sự triệt tiêu của họ đến từ việc khai triển. Nó không phải là một quy tắc riêng biệt.",
      "notation": "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25",
      "caption": "+5x và −5x bị triệt tiêu. Chúng có cùng kích thước với các dấu hiệu trái ngược nhau. Những gì còn lại là bình phương của số hạng thứ nhất, trừ đi bình phương của số hạng thứ hai."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Khai triển và đơn giản hóa (2x + 3)(x − 4).",
      "steps": [
        {
          "move": "Nhân 2x với x và −4. Điều đó mang lại 2x² và −8x.",
          "why": "Số hạng đầu tiên của dấu ngoặc thứ nhất phải đáp ứng cả hai số hạng của dấu ngoặc thứ hai. Vì vậy, nó tạo ra hai tích chứ không phải một."
        },
        {
          "move": "Nhân 3 với x và −4. Điều đó mang lại 3x và −12.",
          "why": "Số hạng thứ hai cũng đáp ứng cả hai số hạng của dấu ngoặc thứ hai. Thế là hoàn thành bốn hình chữ nhật của mô hình diện tích."
        },
        {
          "move": "Gom các hạng tử tương tự: −8x + 3x = −5x.",
          "why": "Hai số hạng x là các mảnh ghép. Chúng có phần chữ cái giống nhau nên hệ số của chúng cộng lại. x² và hằng số là các loại khác nhau. Họ ở xa nhau."
        },
        {
          "move": "Bản khai triển là 2x² − 5x − 12. Kiểm tra tại x = 1. Các dấu ngoặc cho 5 × (−3) = −15. Việc khai triển mang lại cho 2 − 5 − 12 = −15.",
          "why": "Một sự thay thế kiểm tra toàn bộ việc khai triển, bao gồm các dấu hiệu. Nó không phụ thuộc vào các bước tạo ra nó."
        }
      ],
      "answer": "2x² − 5x − 12"
    },
    {
      "id": "w2",
      "prompt": "Phân tích nhân tử x² + 9x + 20.",
      "steps": [
        {
          "move": "Liệt kê các cặp nhân tử của 20: 1 và 20, 2 và 10, 4 và 5.",
          "why": "Hằng số là tích của hai số trong ngoặc. Vì vậy chỉ những cặp nhân với 20 mới có thể là ứng cử viên."
        },
        {
          "move": "Thêm từng cặp. 1 + 20 = 21, 2 + 10 = 12, 4 + 5 = 9.",
          "why": "Hệ số ở giữa là tổng của hai số giống nhau. Cặp đôi này cũng phải tạo ra 9."
        },
        {
          "move": "Chọn 4 và 5, cho ra (x + 4)(x + 5).",
          "why": "Đây là cặp duy nhất đáp ứng cả tích và tổng. Vì vậy, đó là sự phân tích nhân tử, không phải là một sự suýt trượt."
        },
        {
          "move": "Khai triển (x + 4)(x + 5) để kiểm tra. Các tích là x², 5x, 4x và 20. Họ gom về x² + 9x + 20.",
          "why": "Việc khai triển ứng viên sẽ trả lại biểu thức ban đầu. Đó là lý do tại sao các thừa số đều đúng với mọi giá trị của x."
        }
      ],
      "answer": "(x + 4)(x + 5)"
    },
    {
      "id": "w3",
      "prompt": "Phân tích 16x² − 25 thành nhân tử.",
      "steps": [
        {
          "move": "Xem 16x² là bình phương của 4x. Xem 25 là bình phương của 5.",
          "why": "Mẫu hiệu của hai hình vuông cần cả hai số hạng để trở thành hình vuông hoàn hảo. Chỉ khi đó các thừa số mới có thể được viết."
        },
        {
          "move": "Viết các thừa số có hai số hạng giống nhau. Một dấu ngoặc lấy dấu cộng, dấu ngoặc còn lại là dấu trừ: (4x + 5)(4x − 5).",
          "why": "Các dấu ngược nhau tạo thành tích chéo +20x và −20x. Họ triệt tiêu nên không còn số hạng giữa."
        },
        {
          "move": "Khai triển (4x + 5)(4x − 5) để kiểm tra. 16x² − 20x + 20x − 25 = 16x² − 25.",
          "why": "Các hạng tử chéo bị triệt tiêu là toàn bộ điểm của mẫu. Nhìn thấy họ triệt tiêu xác nhận các nhân tử. Chỉ phù hợp với hạng tử đầu tiên thì không."
        }
      ],
      "answer": "(4x + 5)(4x − 5)"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "(x + 3)(x + 2) khai triển thành x² + 6. Hai con số là tích duy nhất quan trọng.",
      "whyItFails": "Hai dấu ngoặc giữ bốn tích, không phải một. Hai tích là x nhân x và 3 nhân 2. Hai cái còn lại là tích chéo: x nhân 2 và 3 nhân x. Họ thêm vào 5x. Hãy thả chúng đi và giá trị sẽ thay đổi. Tại x = 10, dấu ngoặc cho 13 × 12 = 156. Câu trả lời sai chỉ cho 106. 50 còn thiếu chính xác là hai mảnh ghép.",
      "correction": "Viết tất cả bốn tích trước khi bạn gom bất cứ thứ gì: x², 2x, 3x và 6. Sau đó kết hợp hai số hạng x. Mô hình diện tích là lời nhắc nhở. Các mảnh chéo là hình chữ nhật thực, không phải là phần bổ sung tùy chọn.",
      "contrast": {
        "wrong": "(x + 3)(x + 2) = x² + 6",
        "right": "(x + 3)(x + 2) = x² + 5x + 6"
      }
    },
    {
      "id": "m2",
      "belief": "Dấu trừ ở phía trước dấu ngoặc chỉ thay đổi số hạng đầu tiên bên trong nó.",
      "whyItFails": "Dấu trừ thuộc về mọi số hạng đứng sau nó trong ngoặc. Trong (x − 3)(x + 2), −3 nhân cả x và +2. Điều đó mang lại −3x và −6. Chỉ áp dụng dấu trừ cho tích đầu tiên và hằng số vẫn dương. Giá trị của khai triển thay đổi. Sự thay thế tại x = 4 cho thấy sự khác biệt ngay lập tức.",
      "correction": "Hãy coi dấu hiệu như một phần của hạng tử của nó. Viết bốn tích có kèm theo dấu hiệu của chúng. Sau đó gom. Nếu có ích, hãy viết lại phép trừ dưới dạng cộng số âm trước khi bạn khai triển.",
      "contrast": {
        "wrong": "(x − 3)(x + 2) = x² + 5x + 6",
        "right": "(x − 3)(x + 2) = x² − x − 6"
      }
    },
    {
      "id": "m3",
      "belief": "Bất kỳ cặp số nào nhân với hằng số đều là một phép phân tích nhân tử hợp lệ.",
      "whyItFails": "Hằng số và hệ số ở giữa là hai đầu mối riêng biệt. Lấy x² + 5x + 6. Cặp 1 và 6 nhân thành 6 nhưng cộng thành 7. Vì vậy (x + 1)(x + 6) khai triển thành x² + 7x + 6. Thí sinh có hằng đúng và sai ở giữa. Điều đó làm cho nó có một biểu hiện khác. Cả hai điều kiện phải được giữ.",
      "correction": "Kiểm tra lượng cũng như tích. Sau đó khai triển ứng viên trở lại. Hệ số hóa chỉ đúng khi việc khai triển mang lại chính xác biểu thức ban đầu.",
      "contrast": {
        "wrong": "x² + 5x + 6 = (x + 1)(x + 6) vì 1 × 6 = 6",
        "right": "x² + 5x + 6 = (x + 2)(x + 3) vì 2 × 3 = 6 và 2 + 3 = 5"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Khai triển 3(2x + 7).",
      "hint": "Nhân cả hai số hạng trong ngoặc với 3. Hãy kiểm tra x = 1 khi bạn có câu trả lời.",
      "answer": "6x + 21",
      "feedback": {
        "correct": "Cả hai hạng tử đều được nhân lên: 3 × 2x = 6x và 3 × 7 = 21. Việc kiểm tra tại x = 1 cho ra 3 × 9 = 27 và 6 + 21 = 27.",
        "incorrect": "3 phải nhân toàn bộ dấu ngoặc chứ không chỉ 2x. Bản khai triển chính xác là 6x + 21; 6x + 7 sẽ cho 13 tại x = 1 trong khi dấu ngoặc cho 27."
      }
    },
    {
      "id": "p2",
      "prompt": "Khai triển (x + 6)(x − 2).",
      "hint": "Viết cả bốn tích, giữ nguyên dấu trừ với 2. Sau đó gom hai số hạng x.",
      "answer": "x² + 4x − 12",
      "feedback": {
        "correct": "Bốn tích là x², −2x, 6x và −12. Các số hạng chéo kết hợp với +4x, do đó khai triển là x² + 4x − 12.",
        "incorrect": "Các hạng tử chéo là −2x và +6x, thêm vào +4x, không phải +8x hay −8x. Hằng số là −12 vì +6 nhân −2 là số âm."
      }
    },
    {
      "id": "p3",
      "prompt": "Phân tích nhân tử x² − 2x − 15.",
      "hint": "Hằng số âm nên hai số có dấu trái dấu. Tổng của chúng là −2 nên số âm phải có kích thước lớn hơn.",
      "answer": "(x − 5)(x + 3)",
      "feedback": {
        "correct": "−5 × 3 = −15 và −5 + 3 = −2, vì vậy cả hai manh mối đều thỏa mãn. Việc khai triển mang lại x² + 3x − 5x − 15 = x² − 2x − 15.",
        "incorrect": "Cặp này phải nhân với −15 và thêm vào −2. Cặp −5 và +3 thực hiện cả hai, cho ra (x − 5)(x + 3); thay vào đó, cặp −3 và +5 sẽ thêm vào +2."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Khai triển và đơn giản hóa (x + 7)(x − 3).",
      "modelAnswer": "x² + 4x − 21",
      "marking": [
        "Tạo thành cả bốn tích, bao gồm hai hạng tử chéo −3x và 7x.",
        "Gom các số hạng chéo vào 4x và giữ nguyên số âm không đổi."
      ],
      "check": {
        "accepted": [
          "x² + 4x − 21",
          "x^2+4x-21",
          "x²+4x−21"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Người học nói x² + 10x + 16 phân tích thành (x + 2)(x + 8). Lý do của họ: 2 × 8 = 16. Người học có đúng không? Khai triển để biện minh cho câu trả lời của bạn.",
      "modelAnswer": "Người học nói đúng. Tích 2 × 8 = 16 cho hằng số và tổng 2 + 8 = 10 cho hệ số ở giữa. Khai triển (x + 2)(x + 8) mang lại x² + 8x + 2x + 16 = x² + 10x + 16, đây là biểu thức ban đầu. Cả hai manh mối đều đúng, vì vậy việc phân tích nhân tử là hợp lệ. Cặp được nhân lên thành 16 nhưng được thêm vào một thứ khác ngoài 10, chẳng hạn như 1 và 16, sẽ không hoạt động.",
      "marking": [
        "Kiểm tra cả tích 16 và tổng 10.",
        "Khai triển ứng viên để khôi phục biểu thức ban đầu.",
        "Kết luận rằng việc phân tích nhân tử là chính xác và giải thích tại sao chỉ kiểm tra tích là không đủ."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Phân tích 25x² − 49 thành nhân tử.",
      "modelAnswer": "(5x + 7)(5x − 7)",
      "marking": [
        "Nhận biết cả hai hạng tử là hình vuông và sử dụng các dấu trái ngược nhau trong hai dấu ngoặc.",
        "Kiểm tra xem các số hạng chéo có bị triệt tiêu không, không để lại số hạng x."
      ],
      "check": {
        "accepted": [
          "(5x + 7)(5x − 7)",
          "(5x-7)(5x+7)",
          "(5x+7)(5x-7)"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Dấu ngoặc hình chữ nhật có chiều dài bên ngoài là x + 8 mét và chiều rộng bên ngoài là x + 3 mét. Dấu ngoặc dày 2 ở mọi cạnh, vì vậy hình chữ nhật bên trong có chiều dài x + 4 và chiều rộng x − 1. Viết biểu thức cho các khu vực bên ngoài và bên trong. Trừ chúng để có được diện tích của dấu ngoặc. Khai triển kết quả. Kiểm tra biểu thức tại x = 5.",
      "whyItTransfers": "Người học phải xây dựng hai tích từ một vật thể được mô tả, trừ đi diện tích này với diện tích khác và khai triển sự khác biệt của hai tích dấu ngoặc. Đại số là cùng một cách khai triển, nhưng tình huống đòi hỏi phải quyết định kích thước nào sẽ được nhân và diễn giải chiều rộng bên trong âm như một điều kiện trên x. Việc ra quyết định đó là sự chuyển giao chứ không phải là một cuộc diễn tập khai triển được diễn đạt lại.",
      "answer": "Khu vực bên ngoài = (x + 8)(x + 3) = x² + 11x + 24. Khu vực bên trong = (x + 4)(x − 1) = x² + 3x − 4. Diện tích dấu ngoặc = (x² + 11x + 24) − (x² + 3x − 4) = 8x + 28. Tại x = 5, hình chữ nhật bên ngoài là 13 của 8 có diện tích 104, hình chữ nhật bên trong là 9 của 4 có diện tích 36 và dấu ngoặc là 68; biểu thức cho 8 × 5 + 28 = 68. Chiều rộng bên trong x − 1 chỉ dương khi x > 1, do đó mô hình chỉ áp dụng cho các dấu ngoặc có x lớn hơn 1.",
      "marking": [
        "Khai triển chính xác cả khu vực bên ngoài và bên trong, bao gồm cả các dấu hiệu ở tích bên trong.",
        "Trừ khu vực bên trong khỏi khu vực bên ngoài và đơn giản hóa thành 8x + 28.",
        "Kiểm tra biểu thức tại x = 5 theo kích thước.",
        "Nêu điều kiện x > 1 để chiều rộng bên trong là dương."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Khai triển 5(3x − 4).",
      "answer": "15x − 20, vì cả hai số hạng trong ngoặc đều được nhân với 5.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Phân tích nhân tử x² + 8x + 15.",
      "answer": "(x + 3)(x + 5). Cặp 3 và 5 nhân với 15 và cộng với 8, đồng thời việc khai triển các thừa số sẽ trả về biểu thức ban đầu.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Khai triển (x − 6)(x + 6) và giải thích tại sao không có số hạng x.",
      "answer": "x² − 36. Tích chéo là −6x và +6x, bằng nhau và ngược chiều nên triệt tiêu nhau. Đây là sự khác biệt của hai hình vuông.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Số nhân bên ngoài dấu ngoặc sẽ nhân mọi số hạng bên trong nó.",
    "Hai dấu ngoặc tạo thành bốn tích. Hệ số ở giữa là tổng của hai hệ số chéo.",
    "Để phân tích một số bậc hai có hệ số cao nhất 1, hãy tìm hai số. Chúng nhân lên đến hằng số. Họ thêm vào hệ số giữa.",
    "Dấu trừ thuộc về số hạng của nó. Nó đi vào mọi tích mà hạng tử đó tham gia.",
    "Hiệu của hai bình phương là trường hợp tích chéo triệt tiêu nhau. Kiểm tra bất kỳ hệ số nào bằng cách khai triển nó trở lại."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Việc khai triển bốn tích được đọc dưới dạng danh sách bốn khu vực có dấu hiệu của chúng và các số hạng bình phương được đọc dưới dạng x bình phương thay vì dưới dạng ký hiệu siêu ký tự."
    },
    {
      "need": "dyslexia",
      "alternative": "Mỗi bản khai triển được trình bày dưới dạng một tích trên mỗi dòng trước câu trả lời được gom, do đó người học không cần phải theo dõi một số hạng tử bên trong một dòng ký hiệu dày đặc."
    },
    {
      "need": "colour-vision",
      "alternative": "Không có phần nào của mô hình khu vực dựa vào màu sắc để phân biệt bốn vùng; mỗi vùng mang một nhãn văn bản và chú thích đặt tên cho các vùng theo thứ tự."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các phép phân tích nhân tử và khai triển đều được gõ vào; không có sự kết hợp kéo và thả của các nhân tử."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessments and the picture-frame transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for algebraic expansion and factorisation.",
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
