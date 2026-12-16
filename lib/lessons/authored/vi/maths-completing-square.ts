import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Hoàn thành bình phương
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "completing-square",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra: completing the square, turning points and solving quadratic equations",
    "level": "Key Stage 4, Higher",
    "note": "Scope cited against the published GCSE mathematics subject content. The patio model, examples, practice, assessment, transfer and retrieval are original to OpenMind. No specification, textbook or examination text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Hoàn thành bình phương trên một phương trình bậc hai như x² + bx + c. Viết nó là (x + p)² + q. Nói lý do tại sao giá trị vẫn giữ nguyên.",
      "evidence": "Cho x² + 6x + 5, người học viết (x + 3)² − 4, cho thấy 9 đã được thêm vào trong ngoặc và trừ ra ngoài, đồng thời kiểm tra xem cả hai dạng đều cho 5 khi x bằng 0."
    },
    {
      "statement": "Đọc bước ngoặt và giá trị nhỏ nhất hoặc tối đa từ bình phương đã hoàn thành. Làm điều đó ngay cả khi dấu ngoặc là âm.",
      "evidence": "Với (x − 4)² − 5, người học nói rằng mức tối thiểu là −5 và nó xảy ra tại x = 4, đồng thời giải thích rằng bình phương không thể âm."
    },
    {
      "statement": "Giải phương trình bậc hai bằng cách lập một bình phương hoàn hảo. Lấy cả hai căn bậc hai. Kiểm tra câu trả lời bằng cách thay thế.",
      "evidence": "Đối với x² + 4x + 1 = 0, người học đạt (x + 2)² = 3, viết x = −2 + √3 hoặc x = −2 − √3 và thay thế một nghiệm trở lại phương trình ban đầu."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "quadratics",
      "algebra-expand"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Mở rộng (x + 3)². Giữ ở giữa.",
        "answer": "(x + 3)(x + 3) = x² + 3x + 3x + 9. Đó là x² + 6x + 9. Hai mảnh 3x là tích chéo. Gom chúng. Đừng vứt chúng đi.",
        "targets": [
          "algebra-expand"
        ]
      },
      {
        "id": "d2",
        "question": "Giải x² − 5x + 6 = 0 bằng cách phân tích nhân tử. Điều đó có nghĩa là viết nó dưới dạng hai dấu ngoặc. Cho biết ý nghĩa của hai câu trả lời trên biểu đồ.",
        "answer": "Các yếu tố là (x − 2)(x − 3). Vì vậy x = 2 hoặc x = 3. Đó là hai nơi mà đường cong hình chữ U, parabol, đi qua trục hoành Ox.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Sân có diện tích bình phương, x mét x mét. Hai dải đi dọc theo hai bên. Mỗi dải rộng 3 mét. Hình dạng mới gần như là một bình phương. Nhưng có một vết khía bình phương ở góc. Các dải không gặp nhau ở đó. Phần notch có kích thước là 3 mét x 3 mét. Cho đến nay khu vực này là x² + 3x + 3x. Đó là x² + 6x. Phần notch là 9 sẽ hoàn thiện bình phương.",
    "why": "Nhiều bài học cung cấp việc hoàn thành bình phương dưới dạng danh sách các bước. Giảm một nửa hệ số. Bình phương nó. Thêm nó. Trừ nó đi. Người học có thể nói danh sách mà vẫn dùng sai số. Sân hiên cung cấp cho các bước một công việc mà bạn có thể nhìn thấy. Một nửa 6 là chiều rộng của mỗi dải. Bình phương 3 sẽ cho góc còn thiếu. Việc cộng và trừ cùng một 9 sẽ thay đổi cách viết chứ không phải giá trị. Một khi hình dạng có ý nghĩa, bước ngoặt và gốc nghiệm sẽ theo sau nó."
  },
  "explanation": [
    {
      "heading": "bình phương và hai dải bằng nhau để lại một notch",
      "paragraphs": [
        "x² + 6x không phải là một bình phương hoàn hảo. Bình phương hoàn hảo là một dấu ngoặc được nhân với chính nó. x² là một bình phương có cạnh x. 6x là hai dải bằng nhau, mỗi dải là 3x. Một dải chạy dọc theo hai bên. Việc tách 6 thành 3 + 3 không phải là một trò lừa. Các dải bằng nhau vì hình đầu tiên là bình phương. Vì vậy, mỗi dải chiếm một nửa hệ số x. Hình dạng là một bình phương, hai dải và một góc bị thiếu. Đó là lý do tại sao một dấu ngoặc vẫn chưa thể mô tả được nó.",
        "Góc còn thiếu là 3 mét x 3 mét. Diện tích của nó là 9. Thêm góc đó và bạn sẽ có được x² + 6x + 9. Đó là bình phương có cạnh x + 3. Mở rộng là nhân các dấu ngoặc. Mở rộng (x + 3)² và bạn nhận được x² + 3x + 3x + 9. Đó là bốn mảnh giống nhau: bình phương, hai dải và góc. Hình ảnh và phần mở rộng mô tả một đối tượng. Mỗi cái kiểm tra cái kia. 6 là giảm một nửa vì có hai dải bằng nhau. Không phải vì 6 là con số thân thiện."
      ]
    },
    {
      "heading": "Thêm góc, sau đó lấy nó ra",
      "paragraphs": [
        "Đôi khi hằng số đã có sẵn ở đó. Trong x² + 6x + 5 hằng số là 5, không phải 9. Hằng số là một số không có x trong đó. Thêm 9 để tạo thành bình phương hoàn hảo. Sau đó trừ 9 cùng một lúc. Vậy chữ viết là (x² + 6x + 9) − 9 + 5. Hai thay đổi hủy bỏ. Giá trị của mọi x là như nhau. Dấu ngoặc bây giờ là một bình phương hoàn hảo. Các số còn lại có thể được kết hợp.",
        "Câu trả lời là (ZQX0QZ ZQX1QZ ZQX2QZ ZQX3QZ ZQX4QZ. Dấu ngoặc là bình phương đã hoàn thành. ZQX5QZ là phần còn lại. ZQX6QZ được thêm vào sẽ xuất hiện và ZQX7QZ đi vào. Hệ số là số ở phía trước x. Quy tắc vừa với một dòng. Giảm một nửa hệ số x. Bình phương một nửa đó. Đặt một nửa vào ngoặc. Trừ bình phương khỏi dấu ngoặc. Hằng số Đối với ZQX8QZ ZQX9QZ ZQX10QZ ZQX11QZ ZQX12QZ một nửa là ZQX13QZ. Bình phương của nó là ZQX15QZ ZQX16QZ ZQX17QZ ZQX18QZ ZQX19QZ. ZQX22QZ ZQX23QZ ZQX24QZ.",
        "Dấu hiệu của nửa theo sau dấu của số hạng x. Đối với x² − 6x một nửa là −3. Vậy dấu ngoặc là (x − 3)². Bình phương bạn trừ vẫn là 9. Viết (x + 3)² cho x² − 6x không phải là một cú trượt nhỏ. Mở rộng nó và số hạng ở giữa là +6x. Dấu sai nên biểu thức đã thay đổi. Một dòng mở rộng phát hiện ra rằng Đó là lý do tại sao phương pháp này kết thúc bằng một câu kiểm tra chứ không phải một câu trả lời được ghi nhớ."
      ]
    },
    {
      "heading": "Bình phương hoàn chỉnh thể hiện bước ngoặt",
      "paragraphs": [
        "Bình phương không bao giờ âm. (x + 3)² bằng 0 tại x = −3. Nó dương ở mọi nơi khác. Vì vậy (x + 3)² − 4 ít nhất là −4. Nó đạt đến −4 chỉ khi dấu ngoặc bằng 0. Điều đó xảy ra tại x = −3. Vậy điểm ngoặt là (−3, −4). Điểm ngoặt là điểm thấp nhất hoặc cao nhất của đường cong. Đường thẳng đứng xuyên qua nó là trục đối xứng. dấu ngược lại với dấu ngoặc.",
        "Nếu bình phương bị trừ, câu trả lời sẽ bị lật ngược. 5 − (x − 2)² có tối đa 5 tại x = 2. Bình phương nhỏ nhất bằng 0 và bạn lấy nó đi. Vì vậy, đỉnh của đường cong là 5. Dấu ở phía trước dấu ngoặc quyết định giá trị nhỏ nhất hoặc tối đa. Dấu bên trong dấu ngoặc quyết định hoành độ. Giữ nguyên hai dấu đó. ngoài ra. Đó là hầu hết các kỹ năng."
      ]
    },
    {
      "heading": "Động thái tương tự giải phương trình",
      "paragraphs": [
        "Việc hoàn thành bình phương cũng giải được các phương trình không phân tích nhân tử. Bắt đầu với ZQX0QZ ZQX1QZ ZQX2QZ ZQX3QZ ZQX4QZ ZQX5QZ ZQX6QZ. Một phương trình có dấu bằng và yêu cầu các giá trị x. Viết vế trái là (ZQX7QZ ZQX8QZ ZQX9QZ ZQX10QZ ZQX11QZ. Di chuyển ZQX12QZ qua: (ZQX13QZ ZQX14QZ ZQX15QZ ZQX16QZ ZQX17QZ. ZQX18QZ bình phương bằng ZQX19QZ có hai căn bậc hai. ZQX20QZ bình phương gốc là số bình phương để cho giá trị ZQX21QZ và ZQX22QZ Vậy ZQX23QZ ZQX24QZ ZQX25QZ ZQX26QZ ZQX27QZ hoặc ZQX28QZ ZQX29QZ ZQX30QZ ZQX31QZ ZQX32QZ Điều đó mang lại ZQX33QZ. ZQX34QZ ZQX35QZ ZQX36QZ ZQX37QZ hoặc ZQX38QZ ZQX39QZ ZQX40QZ ZQX41QZ ZQX42QZ sẽ mất một câu trả lời.",
        "Công thức bậc hai là quá trình này được thực hiện một lần với các chữ cái. bậc hai là một biểu thức có số hạng x². Chia cho a. Hoàn thành bình phương của các hệ số tổng quát. Công thức xuất hiện cùng với ± vì bình phương có hai gốc. Đó là lý do tại sao công thức không cần bằng chứng riêng biệt để tin tưởng. Đó là phương pháp này với các chữ cái thay vì số. Phần dưới gốc quyết định hai gốc. Chúng có thể có thật, lặp đi lặp lại hoặc vắng mặt. Biểu đồ cho thấy thực tế tương tự."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.area-model",
      "body": "Sân là một bình phương có cạnh x, có hai dải 3 x. Góc là 3 bởi 3 nên diện tích của nó là 9. Góc được đánh dấu là mảnh biến hình khía thành bình phương.",
      "notation": "x² + 6x + 9 = (x + 3)²",
      "caption": "Bình phương x² và hai dải 3x tạo thành x² + 6x. 9 được đánh dấu sẽ đóng góc. Bình phương đã hoàn thành có cạnh x + 3 và diện tích (x + 3)².",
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
              "units": 3,
              "label": "3"
            }
          ],
          "emphasis": [
            "9"
          ]
        },
        "caption": "Bình phương x² và hai dải 3x là hình chữ V. Chỉ thiếu góc 3-by-3. Nó được vẽ đầy. Việc thêm 9 của nó sẽ hoàn thành một bình phương có cạnh x + 3."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Khi biểu thức đã có một hằng số, hãy cộng góc còn thiếu và trừ lại. Hai thay đổi hủy bỏ. Giá trị vẫn giữ nguyên và dấu ngoặc trở thành một bình phương hoàn hảo.",
      "notation": "x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4",
      "caption": "9 đi vào bên trong bình phương và đi thẳng ra ngoài. Tại x = 0 cả hai dạng đều cho 5. Đó là kiểm tra xem giá trị không thay đổi."
    },
    {
      "id": "r3",
      "kind": "maths.graph",
      "body": "Bình phương đã hoàn thành là bản sao đã dịch chuyển của y = x². Dấu ngoặc di chuyển đường cong sang một bên. Hằng số di chuyển nó lên hoặc xuống. Vì vậy, bạn có thể đọc được bước ngoặt từ những con số.",
      "notation": "y = (x + 3)² − 4 · đỉnh (−3, −4)",
      "caption": "Bình phương bằng 0 tại x = −3, vì vậy điểm thấp nhất là ở đó. −4 sau dấu ngoặc sẽ di chuyển toàn bộ đường cong xuống dưới 4. Vậy −4 là giá trị nhỏ nhất."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Viết x² + 6x + 5 là (x + p)² + q. Nêu bước ngoặt.",
      "steps": [
        {
          "move": "Giảm một nửa hệ số x. Một nửa 6 là 3. Vậy dấu ngoặc là (x + 3).",
          "why": "6x là hai dải 3x. Một nửa hệ số cho độ dài được thêm vào x. Dấu ngoặc sử dụng một nửa đó chứ không phải toàn bộ 6."
        },
        {
          "move": "Bình phương một nửa: 3² = 9. Cộng 9 bên trong bình phương và trừ 9 bên ngoài.",
          "why": "9 là góc bị thiếu. Thêm nó hoàn thành bình phương. Trừ 9 tương tự giữ nguyên giá trị."
        },
        {
          "move": "Viết (x + 3)² cho x² + 6x + 9. Sau đó kết hợp các hằng số. (x + 3)² − 9 + 5 = (x + 3)² − 4.",
          "why": "Dấu ngoặc bây giờ là một bình phương hoàn hảo. Các số còn lại là −9 và 5 ban đầu. Chúng kết hợp thành −4."
        },
        {
          "move": "Dấu ngoặc bằng 0 tại x = −3. Vậy mức tối thiểu là −4. Bước ngoặt là (−3, −4).",
          "why": "Bình phương không bao giờ âm. Giá trị nhỏ nhất là hằng số sau dấu ngoặc. Hoành độ làm cho dấu ngoặc bằng 0."
        }
      ],
      "answer": "(x + 3)² − 4; bước ngoặt (−3, −4), a tối thiểu."
    },
    {
      "id": "w2",
      "prompt": "Viết x² − 8x + 11 ở dạng bình phương hoàn chỉnh. Nêu giá trị nhỏ nhất của nó.",
      "steps": [
        {
          "move": "Giảm một nửa −8 để nhận −4. Vậy dấu ngoặc là (x − 4).",
          "why": "Dấu hiệu của nửa theo sau dấu của số hạng x. (x + 4) sẽ mở rộng sang +8x ở giữa. Dấu hiệu đó là sai."
        },
        {
          "move": "Bình phương −4 để được 16. Cộng 16 và trừ 16.",
          "why": "Bình phương của nửa âm là dương. Góc còn thiếu có diện tích 16. Cộng và trừ cùng một số sẽ giữ nguyên giá trị."
        },
        {
          "move": "Viết (x − 4)² − 16 + 11. Tức là (x − 4)² − 5.",
          "why": "Ba số hạng đầu tiên tạo thành bình phương hoàn chỉnh. Hai số kết hợp thành −5."
        },
        {
          "move": "Dấu ngoặc bằng 0 tại x = 4. Vì vậy, mức tối thiểu là −5, tại điểm (4, −5).",
          "why": "Bình phương bằng 0 tại x = 4 và dương ở những nơi khác. Điều đó làm cho toàn bộ biểu thức nhỏ nhất ở đó."
        }
      ],
      "answer": "(x − 4)² − 5; −5 tối thiểu tại x = 4, bước ngoặt (4, −5)."
    },
    {
      "id": "w3",
      "prompt": "Giải x² + 4x + 1 = 0 bằng cách hoàn thành bình phương.",
      "steps": [
        {
          "move": "Một nửa 4 là 2. Vì vậy hãy bắt đầu với (x + 2)².",
          "why": "4 chia thành hai dải 2x bằng nhau. Đó là lý do tại sao dấu ngoặc sử dụng 2 chứ không phải 4."
        },
        {
          "move": "Cộng 4 và trừ 4. Vì vậy x² + 4x + 1 trở thành (x + 2)² − 4 + 1. Đó là (x + 2)² − 3.",
          "why": "4 hoàn thành bình phương. 4 tương tự cũng xuất hiện và 1 ban đầu được bao gồm trong −3."
        },
        {
          "move": "Đặt bình phương bằng 0: (x + 2)² − 3 = 0. Vì vậy (x + 2)² = 3.",
          "why": "Di chuyển số cô lập bình phương. Cả hai gốc có thể được lấy từ hình thức đó."
        },
        {
          "move": "Lấy cả hai gốc: x + 2 = √3 hoặc x + 2 = −√3. Vì vậy x = −2 + √3 hoặc x = −2 − √3.",
          "why": "Cả √3 và −√3 đều vuông góc với 3. Lấy một gốc sẽ mất nghiệm."
        }
      ],
      "answer": "x = −2 + √3 hoặc x = −2 − √3."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "(x + 3)² là x² + 9, vì bình phương dấu ngoặc vuông mỗi phần.",
      "whyItFails": "Bình phương một dấu ngoặc có nghĩa là nhân toàn bộ dấu ngoặc với chính nó. (x + 3)(x + 3) = x² + 3x + 3x + 9. Hai hạng tử 3x là các dải trong sân. Việc bỏ chúng sẽ loại bỏ toàn bộ học kỳ ở giữa. Tại x = 1 bình phương đúng là 16. x² + 9 mang lại 10. Vì vậy, quy tắc đã thất bại ở giá trị bạn có thể kiểm tra.",
      "correction": "Viết dấu ngoặc hai lần. Nhân mỗi số hạng ở số hạng thứ nhất với mỗi số hạng ở số hạng thứ hai. Kết quả có số hạng ở giữa trừ khi tích chéo hủy bỏ. Chúng chỉ hủy nhau khi có hiệu hai ô vuông.",
      "contrast": {
        "wrong": "(x + 3)² = x² + 9",
        "right": "(x + 3)² = x² + 6x + 9"
      }
    },
    {
      "id": "m2",
      "belief": "x² + 6x + 5 trở thành (x + 3)² − 9. Lý do đưa ra: 9 là số bị trừ.",
      "whyItFails": "Phép trừ loại bỏ góc đã được thêm vào. Nhưng +5 ban đầu bị bỏ đi. Vì vậy, biểu thức không còn bằng biểu thức bạn đã bắt đầu. Đặt x = 0 vào cả hai. Bản gốc mang lại 5. (x + 3)² − 9 cho 0. Số còn lại phải bao gồm 5 cũng như 9 bị trừ.",
      "correction": "Sau khi hoàn thành bình phương, kết hợp mọi số còn lại. Đây −9 + 5 = −4. Vì vậy, biểu mẫu là (x + 3)² − 4. Đặt x = 0: 9 − 4 = 5, theo yêu cầu.",
      "contrast": {
        "wrong": "x² + 6x + 5 = (x + 3)² − 9",
        "right": "x² + 6x + 5 = (x + 3)² − 4"
      }
    },
    {
      "id": "m3",
      "belief": "Dấu ngoặc cho x² − 6x + 5 là (x + 3)². Lý do đưa ra: một nửa 6 là 3.",
      "whyItFails": "Một nửa −6 là −3 chứ không phải +3. Dấu thuộc số hạng x nên nằm trong ngoặc. Mở rộng (x + 3)² và số hạng ở giữa là +6x. Chữ gốc có −6x. Dấu hiệu đó sai. Kiểm tra mở rộng tìm thấy điều này trước khi sử dụng biểu mẫu sai.",
      "correction": "Giảm một nửa hệ số có dấu: −6 ÷ 2 = −3. Vậy dấu ngoặc là (x − 3)². Mở rộng ứng viên. Số hạng ở giữa phải quay lại với dấu ban đầu của nó.",
      "contrast": {
        "wrong": "x² − 6x + 5 = (x + 3)² − 4",
        "right": "x² − 6x + 5 = (x − 3)² − 4"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Viết x² + 10x + 7 ở dạng bình phương hoàn chỉnh. Nêu giá trị nhỏ nhất.",
      "hint": "Một nửa 10 là 5, vì vậy hãy bắt đầu bằng (x + 5)². Bình phương 5, sau đó cộng và trừ nó trước khi kết hợp các hằng số.",
      "answer": "(x + 5)² − 18; mức tối thiểu là −18 tại x = −5.",
      "feedback": {
        "correct": "Bạn chia đôi 10, bình phương 5 để có 25 và kết hợp −25 + 7 để thoát khỏi −18. Dấu ngoặc bằng 0 tại x = −5, vì vậy −18 là mức tối thiểu.",
        "incorrect": "Dấu ngoặc phải là (x + 5)² và bình phương bị trừ là 25. Kết hợp −25 với 7 ban đầu sẽ cho ra −18, không phải 7 hay −25."
      }
    },
    {
      "id": "p2",
      "prompt": "Viết x² − 4x + 1 ở dạng bình phương hoàn chỉnh. Nêu bước ngoặt của nó.",
      "hint": "Một nửa −4 là −2, vì vậy dấu ngoặc sử dụng dấu trừ. Bình phương −2 để được 4, sau đó cộng và trừ 4.",
      "answer": "(x − 2)² − 3; bước ngoặt là (2, −3), a tối thiểu.",
      "feedback": {
        "correct": "Dấu ngoặc là (x − 2)² và các hằng số kết hợp với −3. Dấu ngoặc bằng 0 tại x = 2, do đó giá trị nhỏ nhất là −3.",
        "incorrect": "Một nửa của −4 là −2, nên dấu ngoặc là (x − 2), không phải (x + 2). Sau khi trừ 4 và cộng 1 ban đầu, hằng số là −3."
      }
    },
    {
      "id": "p3",
      "prompt": "Giải x² + 6x + 2 = 0 bằng cách hoàn thành bình phương.",
      "hint": "Một nửa 6 là 3. Viết (x + 3)², trừ 9, và bao gồm 2 ban đầu. Sau đó cô lập bình phương và lấy cả hai căn bậc hai.",
      "answer": "(x + 3)² = 7, do đó x = −3 + √7 hoặc x = −3 − √7.",
      "feedback": {
        "correct": "Việc hoàn thành bình phương sẽ được (x + 3)² − 7 = 0. Lấy cả hai căn bậc hai sẽ có hai nghiệm chính xác.",
        "incorrect": "Bình phương đã hoàn thành là (x + 3)² − 7, không phải (x + 3)² − 9. Sau khi di chuyển 7 qua, lấy cả căn bậc hai dương và âm; nếu không sẽ mất một nghiệm."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Bạn cộng và trừ số nào để hoàn thành bình phương x² + 12x?",
      "modelAnswer": "36",
      "marking": [
        "Giảm một nửa hệ số 12 để có được 6.",
        "Bình phương một nửa để được 36, đây là góc còn thiếu."
      ],
      "check": {
        "accepted": [
          "36",
          "36.0",
          "36,0"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "x² − 10x + 27 được viết là (x − 5)² + q. Giá trị nhỏ nhất là bao nhiêu?",
      "modelAnswer": "2",
      "marking": [
        "Hoàn thành bình phương: (x − 5)² − 25 + 27 = (x − 5)² + 2.",
        "Đọc giá trị nhỏ nhất dưới dạng hằng số sau bình phương, là 2."
      ],
      "check": {
        "accepted": [
          "2",
          "2.0",
          "2,0"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Thêm 9 rồi trừ 9 sẽ thêm 0. Giải thích tại sao x² + 6x + 5 không thay đổi. Nói lý do (x + 3)² không phải là x² + 9. Sử dụng một thay thế cho mỗi điểm.",
      "modelAnswer": "Thêm ZQX0QZ và trừ ZQX1QZ là thêm 0. Vì vậy, giá trị là như nhau đối với mọi x: ZQX2QZ ZQX3QZ ZQX4QZ ZQX5QZ ZQX6QZ ZQX7QZ (ZQX8QZ ZQX9QZ ZQX10QZ ZQX11QZ ZQX12QZ) ZQX13QZ ZQX14QZ ZQX15QZ ZQX16QZ ZQX17QZ (ZQX18QZ ZQX19QZ ZQX20QZ ZQX21QZ ZQX22QZ. Tại ZQX23QZ ZQX24QZ ZQX25QZ, bản gốc mang lại ZQX26QZ. Biểu mẫu hoàn chỉnh mang lại ZQX27QZ ZQX28QZ ZQX29QZ. Đó cũng là ZQX30QZ. Nhưng (ZQX31QZ ZQX32QZ ZQX33QZ có nghĩa là (ZQX34QZ ZQX35QZ ZQX36QZ ZQX37QZ ZQX38QZ). Điều đó mở rộng thành ZQX39QZ ZQX40QZ ZQX41QZ ZQX42QZ ZQX43QZ ZQX44QZ ZQX45QZ. ZQX47QZ ZQX48QZ ZQX49QZ ZQX50QZ, không phải ZQX51QZ ZQX52QZ ZQX53QZ. Tại ZQX54QZ ZQX55QZ ZQX56QZ, dấu ngoặc cho ZQX57QZ ZQX59QZ ZQX60QZ. không phải là tùy chọn.",
      "marking": [
        "Giải thích rằng cộng và trừ cùng một số là cộng 0, do đó giá trị không thay đổi.",
        "Hiển thị dạng bình phương hoàn chỉnh (x + 3)² − 4 và dạng thay thế phù hợp với dạng gốc.",
        "Mở rộng (x + 3)² thành x² + 6x + 9, đặt tên cho hai hạng tử chéo.",
        "Sử dụng phép thay thế bằng số để chỉ ra rằng x² + 9 không bằng bình phương."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Đồ thị của y = (x + 3)² − 4 có một điểm ngoặt. Nêu tọa độ và trục đối xứng của nó. Giải thích tại sao bình phương hoàn chỉnh cho thấy −4 là nhỏ nhất.",
      "modelAnswer": "Bước ngoặt là (−3, −4). Trục đối xứng là đường thẳng đứng x = −3 đi qua điểm đó. Bình phương không bao giờ âm. Vì vậy (x + 3)² ít nhất là 0 với mọi x. Thêm −4, và y ít nhất là −4. Giá trị −4 đạt được khi x + 3 = 0. Đó là x = −3 Vậy −4 là mức tối thiểu chứ không chỉ là một điểm trên đường cong.",
      "marking": [
        "Nêu rõ bước ngoặt (−3, −4).",
        "Cho trục đối xứng x = −3.",
        "Giải thích rằng (x + 3)² không bao giờ âm, vì vậy y ít nhất là −4 và đạt giá trị đó tại x = −3."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Rạp mô hình lợi nhuận hàng tháng của mình, tính bằng hàng trăm bảng Anh, là P = 80x − 2x² − 600, trong đó x là giá vé tính bằng bảng Anh. Hoàn thành bình phương để tìm mức giá tối đa hóa lợi nhuận. Nêu lợi nhuận tối đa. Giải thích tại sao −2 phải được tính đến trước tiên.",
      "whyItTransfers": "Phương trình bậc hai có hệ số −2 cao nhất và mô tả giá trị lớn nhất thay vì giá trị nhỏ nhất, vì vậy người học phải phân tích nhân tử trước khi hoàn thành bình phương và diễn giải chính xác dấu ngoặc âm. Bối cảnh cũng yêu cầu câu trả lời phải được nêu bằng bảng Anh và giá cả, không chỉ dưới dạng điểm đại số.",
      "answer": "P = −2(x² − 40x + 300) = −2((x − 20)² − 100) = −2(x − 20)² + 200. Giá trị bằng 0 tại x = 20 và hệ số âm làm cho bước ngoặt đạt mức tối đa, do đó lợi nhuận tối đa là 200 trăm bảng Anh, hay £20.000, với giá vé là £20. −2 được đưa ra đầu tiên vì quy tắc bình phương đầy đủ giả định hệ số cao nhất là 1; để nó bên trong sẽ làm cho dấu ngoặc mở rộng thành −2x² thay vì x².",
      "marking": [
        "Tính −2 trước khi hoàn thành bình phương.",
        "Thu được P = −2(x − 20)² + 200.",
        "Đọc tối đa là 200 trăm pound hoặc £20.000.",
        "Nêu rõ giá vé là £20 và giải thích tại sao hệ số âm lại khiến giá vé này trở thành giá trị lớn nhất."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Viết x² + 8x + 7 ở dạng bình phương hoàn chỉnh.",
      "answer": "(x + 4)² − 9, vì một nửa 8 là 4 và 7 − 16 = −9.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Giải (x − 2)² = 5, cho cả hai nghiệm.",
      "answer": "x = 2 + √5 hoặc x = 2 − √5; cả hai dấu đều cần thiết vì cả hai đều vuông góc với 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Viết x² − 12x + 32 dưới dạng bình phương hoàn chỉnh và nêu bước ngoặt của nó.",
      "answer": "(x − 6)² − 4, do đó bước ngoặt là (6, −4) và đó là mức tối thiểu.",
      "when": "month-later"
    }
  ],
  "summary": [
    "x² + bx là một bình phương cạnh x có hai dải bằng nhau. Một nửa của b là chiều rộng dải. Bình phương nửa đó sẽ được góc còn thiếu.",
    "Để hoàn thành bình phương, hãy thêm góc vào bên trong dấu ngoặc. Trừ số tương tự ở bên ngoài. Sau đó kết hợp các hằng số.",
    "Dạng (x + p)² + q có bước ngoặt tại (−p, q). Bình phương không bao giờ âm. Vì vậy q là giá trị nhỏ nhất khi thêm dấu ngoặc. Nó là giá trị lớn nhất khi trừ dấu ngoặc.",
    "Giải theo cách này sẽ tạo ra một bình phương hoàn hảo và lấy cả hai căn bậc hai. Số dương có căn bậc hai dương và âm."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mọi biểu thức bình phương hoàn chỉnh đều được đọc bằng chữ cũng như bằng ký hiệu: “x cộng ba, tất cả bình phương, trừ bốn”, do đó dấu ngoặc và hằng số bị trừ không bị nhầm lẫn với các hạng tử riêng biệt."
    },
    {
      "need": "dyslexia",
      "alternative": "Phương pháp này được trình bày dưới dạng bốn bước di chuyển có nhãn ngắn - một nửa, bình phương, điều chỉnh, đọc - với một dòng cho mỗi bước di chuyển thay vì một khối ký hiệu dày đặc."
    },
    {
      "need": "colour-vision",
      "alternative": "Mô hình khu vực của sơ đồ gắn nhãn 9 được đánh dấu với giá trị của nó cũng như tô bóng cho nó, do đó, góc được thêm vào có thể được nhận dạng mà không cần dựa vào màu sắc."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các câu trả lời đều được gõ vào hộp văn bản thông thường; hình này ở dạng chỉ đọc và không cần kéo hoặc di chuyển con trỏ chính xác."
    },
    {
      "need": "low-vision",
      "alternative": "Hình và chú thích của nó được đặt ở cùng kích thước văn bản với lời giải thích và chú thích cho biết bình phương đã hoàn thành bằng chữ dành cho người học không thể đọc được bản vẽ."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, patio model, examples, practice, assessment, transfer and retrieval are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for algebra and quadratic equations.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-12",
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
