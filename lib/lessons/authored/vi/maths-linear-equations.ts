import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Phương trình bậc nhất một ẩn
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "linear-equations",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra: solving linear equations",
    "level": "Key Stage 3 to GCSE",
    "note": "Scope cited against the published GCSE mathematics subject content. No specification or textbook text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Giải một phương trình cần hai bước. Hoàn tác các bước theo thứ tự ngược lại. Cho biết tại sao mỗi bước lại ở cả hai phía của dấu bằng.",
      "evidence": "Đối với 4x − 7 = 17, người học cộng 7 vào cả hai vế rồi chia cả hai vế cho 4, thu được x = 6 và kiểm tra bằng cách thay thế."
    },
    {
      "statement": "Giải phương trình với x ở cả hai vế. Gom các số hạng x ở một bên. Gom các số ở phía bên kia.",
      "evidence": "Đối với 5x + 3 = 2x + 18, người học trừ 2x rồi 3, thu được 3x = 15 và giải thích tại sao phương trình vẫn cân bằng."
    },
    {
      "statement": "Xây dựng một phương trình từ một câu chuyện. Giải quyết nó. Cho biết câu trả lời có ý nghĩa gì trong câu chuyện.",
      "evidence": "Đối với hợp đồng điện thoại có mức phí cố định và giá cước mỗi phút, người học lập một phương trình, giải phương trình đó và nêu số phút bằng đơn vị."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "algebra-expressions"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Rút gọn 3x + 2x − 4.",
        "answer": "5x − 4. Các hạng tử đồng dạng 3x và 2x kết hợp thành 5x. Hằng số −4 không thể nối một số hạng x nên nó vẫn giữ nguyên. Hằng số là một số không có chữ cái.",
        "targets": [
          "algebra-expressions"
        ]
      },
      {
        "id": "d2",
        "question": "Mở rộng 3(x + 2).",
        "answer": "3x + 6. 3 nhân cả hai số hạng trong ngoặc. Nó không nhân x một mình.",
        "targets": [
          "algebra-expressions"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Maya mua ba cuốn sổ và một cây bút cho £5. Cô ấy trả tổng cộng £20. Một cuốn sổ bao nhiêu tiền? Hãy thử giá nếu bạn thích. Đại số là một con đường nhanh hơn. Giả sử cuốn sổ có giá x. Chữ x là ẩn số. Đó là giá trị bạn chưa tìm thấy. Sau đó là 3x + 5 = 20. Hoàn tác hai bước đã xây dựng phía bên trái. Trừ 5. Chia cho 3. Máy tính xách tay có giá £5. Hai động tác giống nhau giải quyết mọi phương trình của hình này.",
    "why": "Một phương trình là một yêu cầu. Nó nói hai bên có cùng giá trị. Dấu bằng là sự cân bằng. Chỉ thay đổi một bên và yêu cầu bồi thường không phải là bên bạn đã bắt đầu. Để giải quyết là để có được những điều chưa biết một mình. Thực hiện thao tác tương tự cho cả hai bên ở mỗi bước. Hoàn tác các bước theo thứ tự ngược lại. Biểu thức được xây dựng theo thứ tự. x được nhân với 3 và sau đó 5 được thêm vào. Vì vậy, phép cộng xuất hiện đầu tiên. Bài học này cũng đề cập đến những điều chưa biết ở cả hai bên, dấu ngoặc và kiểm tra thay thế."
  },
  "explanation": [
    {
      "heading": "Phương trình là sự cân bằng và mọi hành động đều phải giữ nó",
      "paragraphs": [
        "3x + 5 là một biểu thức. Một biểu thức không có dấu bằng. Nó được xây dựng từ x trong hai bước. Đầu tiên nhân x với 3. Sau đó thêm 5. Phương trình 3x + 5 = 20 cho biết kết quả là 20. Để tìm x, hãy quay lại con đường bạn đã đến. Hoạt động hoàn tác một hoạt động khác là nghịch đảo của nó. Tháo 5 đã được thêm vào. Sau đó hoàn tác phép nhân với 3. Mỗi động tác đều có tác dụng trên toàn bộ mặt. Nó không phải là một biểu tượng nhảy qua dấu bằng. Trừ 5 chỉ từ bên trái và bên đó sẽ thay đổi giá trị. Phương trình bị phá vỡ.",
        "Một phương trình cho biết hai biểu thức bằng nhau. Vì vậy, hoạt động tương tự diễn ra ở cả hai bên. Thêm 7 vào cả hai mặt của 4x − 7 = 17. Bạn nhận được 4x = 24. Các bên vẫn bằng nhau vì cả hai đều tăng trưởng với số lượng như nhau. Chia cả hai vế cho 4. Bạn nhận được x = 6. Đây không phải là một bộ quy tắc. Đó là cách một sự cân bằng hoạt động. Nó giữ để cộng và trừ. Nó cũng đúng cho phép nhân và chia. Số bạn chia cho không được bằng 0."
      ]
    },
    {
      "heading": "Hoàn tác các thao tác theo thứ tự ngược lại",
      "paragraphs": [
        "Thứ tự quan trọng. Trong 2x + 9 = 21, x được nhân với 2. Sau đó 9 đã được thêm vào. Phần bổ sung đến sau cùng nên nó xuất hiện đầu tiên. Trừ 9 từ cả hai vế. Bạn nhận được 2x = 12. Chia cho 2. Bạn nhận được x = 6. Trước tiên chia cho 2 và bạn nhận được x + 4,5 = 10,5. Điều đó vẫn đúng. Nhưng x không đơn độc. Sau đó, bạn trừ 4,5 và các con số sẽ khó hơn.",
        "Suy nghĩ tương tự xử lý một điểm trừ và một hệ số âm. Hệ số là số đứng trước x. Trong 5 − 2x = 11, số hạng x bị trừ. Thêm 2x vào cả hai bên. Đó thường là bước đi đầu tiên rõ ràng. Bạn nhận được 5 = 11 + 2x. Trừ 11. Chia cho 2. Bạn nhận được x = −3. Nhiều tuyến đường có thể hoạt động. Mọi tuyến đường đều phải giữ sự cân bằng. Mỗi con đường phải kết thúc chỉ với những điều chưa biết. Lộ trình để lại x trong câu trả lời vẫn chưa kết thúc."
      ]
    },
    {
      "heading": "Những điều chưa biết ở cả hai bên: gom các số hạng x trước",
      "paragraphs": [
        "Khi x xuất hiện ở cả hai vế, hãy tập hợp các số hạng x về một vế. Tập hợp các số ở mặt khác. Lấy 5x + 3 = 2x + 18. Trừ 2x từ cả hai vế. Bạn nhận được 3x + 3 = 18. Trừ 3. Bạn nhận được 3x = 15. Chia cho 3. Bạn nhận được x = 5. Tại sao trừ 2x mà không phải 5x? Cả hai đều được phép. Trừ số hạng x nhỏ hơn sẽ cho số hạng x dương. Điều đó thường dễ dàng hơn. Lựa chọn nào cũng đúng nếu số học đúng.",
        "Dấu ngoặc nhóm các hạng tử thành một đại lượng. Nó thêm một bước chứ không phải một quy tắc mới. Lấy 3(x + 2) = 15. Bạn có thể nhân lên trước. Điều đó mang lại 3x + 6 = 15, và sau đó bạn giải quyết. Hoặc chia cả hai bên cho 3 trước. Điều đó mang lại x + 2 = 5. Cả hai tuyến đường đều đúng. Nhân ra khi dấu ngoặc lộn xộn hoặc khi cả hai bên đều có dấu ngoặc. Chia đầu tiên khi thừa số chia hết cho vế kia. Hãy lựa chọn bằng cách nhìn vào những con số. Đừng chạy một thói quen mỗi lần."
      ]
    },
    {
      "heading": "Thay thế lại: séc là một phần của nghiệm",
      "paragraphs": [
        "Nghiệm là giá trị làm cho phương trình ban đầu đúng. Bạn đã tìm thấy x = 5 cho 3x + 5 = 20. Đặt 5 vào phía bên trái của bản gốc. Đặt một số vào vị trí của chữ cái được gọi là thay thế. 3 × 5 + 5 = 15 + 5 = 20. Điều đó phù hợp với phía bên phải. Việc kiểm tra mất vài giây. Nó bắt được phiếu ký, phiếu số học và lỗi gom hạng tử. Điều quan trọng nhất là khi phương trình đến từ một câu chuyện. Đại số có thể đúng trong khi phương trình mô tả điều sai.",
        "Việc kiểm tra cũng cho thấy tại sao 'chuyển nó qua và đổi dấu' là chưa đủ. Lời khuyên đó có tác dụng đối với một hạng tử được cộng hoặc trừ. Trừ một số hạng từ cả hai phía trông giống như một bước chuyển qua. Nhưng nó không mô tả phép nhân hoặc phép chia. Nó không đưa ra lý do cho việc di chuyển. Đặt tên cho hoạt động. Nói lý do tại sao nó xảy ra ở cả hai phía. Sau đó, bạn có thể giải các phương trình mà lối tắt chưa từng được tạo ra."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Bắt đầu với ba túi và năm quả cân trên một chảo. Hai mươi quả cân đặt trên chảo kia. Lấy năm quả cân ra khỏi mỗi chảo. Chia mười lăm cái còn lại trong ba túi.",
      "notation": "3x + 5 = 20 → 3x = 15 → x = 5",
      "caption": "Mỗi mũi tên là một thao tác ở cả hai bên. Sự cân bằng giữ ở mỗi bước. Vậy phương trình cuối cùng mô tả x giống như phương trình đầu tiên.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "x = 4",
              "units": 4
            },
            {
              "label": "x = 4",
              "units": 4
            },
            {
              "label": "3",
              "units": 3
            }
          ],
          "totalLabel": "11"
        },
        "caption": "Trong 2x + 3 = 11, hai phần x cộng 3 bằng 11; bớt 3 còn 2x = 8, nên x = 4."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Với x ở cả hai vế, trước tiên hãy trừ số hạng x nhỏ hơn. Các số hạng x sau đó nằm ở một bên. Các con số nằm chồng lên nhau.",
      "notation": "5x + 3 = 2x + 18 → 3x + 3 = 18 → 3x = 15 → x = 5",
      "caption": "Trừ 2x từ cả hai vế. Số hạng x rời khỏi vế phải và đẳng thức vẫn giữ nguyên. Những gì còn lại là một phương trình có hai bước."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Dấu ngoặc có thể được nhân lên hoặc chia ra. Cả hai tuyến đường đều đạt cùng một giá trị. Cả hai đều áp dụng một phép toán hợp lệ cho toàn bộ phương trình.",
      "notation": "3(x + 2) = 15 → 3x + 6 = 15 → x = 3 · hoặc x + 2 = 5 → x = 3",
      "caption": "Hai tuyến đường trông khác nhau, nhưng cả hai đều sử dụng sự cân bằng. Con đường ngắn hơn là sự lựa chọn về các con số. Đó không phải là một quy tắc khác."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Giải 4x − 7 = 17.",
      "steps": [
        {
          "move": "Thêm 7 vào cả hai bên: 4x = 24.",
          "why": "Biểu thức được xây dựng bằng cách nhân với 4, sau đó trừ 7. Việc thêm 7 sẽ hoàn tác phép trừ. Làm điều đó cho cả hai bên giữ sự cân bằng."
        },
        {
          "move": "Chia cả hai vế cho 4: x = 6.",
          "why": "Chia cho 4 sẽ hoàn tác phép nhân cho 4. Hiện tại cái chưa biết chỉ còn một mình nên giá trị của nó là 6."
        },
        {
          "move": "Kiểm tra bằng cách thay thế: 4 × 6 − 7 = 24 − 7 = 17.",
          "why": "Đó là mặt phải của bản gốc. Vậy giá trị thỏa mãn phương trình. kiểm tra việc xây dựng lại phía bên kia chứng minh câu trả lời. Nó làm được nhiều việc hơn là lặp lại công việc."
        }
      ],
      "answer": "x = 6"
    },
    {
      "id": "w2",
      "prompt": "Giải 5x + 3 = 2x + 18.",
      "steps": [
        {
          "move": "Trừ 2x từ cả hai vế: 3x + 3 = 18.",
          "why": "Gom các số hạng x ở một bên sẽ cho ra dạng hai bước mà bạn có thể giải được. Trừ 2x là một thao tác trên toàn bộ mỗi bên."
        },
        {
          "move": "Trừ 3 từ cả hai vế: 3x = 15.",
          "why": "3 hiện là bước duy nhất còn lại trên hạng tử x. Trừ nó đi để lại 3x."
        },
        {
          "move": "Chia cả hai vế cho 3: x = 5.",
          "why": "Hệ số là số đứng trước x. Chia cho nó để lại x một mình. Nghiệm là 5."
        },
        {
          "move": "Kiểm tra: 5 × 5 + 3 = 28 và 2 × 5 + 18 = 28.",
          "why": "Cả hai mặt của bản gốc đều cho 28. Vậy x = 5 thỏa mãn phương trình và công việc phù hợp."
        }
      ],
      "answer": "x = 5"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Bạn có thể trừ một số ở một bên, sau đó thực hiện tương tự.",
      "whyItFails": "Dấu bằng cho biết cả hai bên đều có cùng giá trị ở mỗi bước. Chỉ thay đổi một bên thôi là sai. Phương trình bạn giải sau đó là một phương trình khác. Câu trả lời có thể trông gọn gàng. Nó không đáp ứng được bản gốc.",
      "correction": "Thực hiện từng thao tác trên toàn bộ cả hai bên. Viết nó trên cả hai mặt trong tác phẩm của bạn. Kiểm tra thay thế cho thấy một động thái một chiều cùng một lúc.",
      "contrast": {
        "wrong": "3x + 5 = 20, do đó 3x = 20 và x = 20/3",
        "right": "3x + 5 = 20, do đó 3x = 15 và x = 5"
      }
    },
    {
      "id": "m2",
      "belief": "Khi một số hạng di chuyển qua dấu bằng, nó luôn đổi dấu. Đó là quy luật.",
      "whyItFails": "Đổi bên không phải là một hoạt động. Quy tắc là cùng một hoạt động được thực hiện ở cả hai bên. Lấy một hạng tử bổ sung. Trừ đi cả hai bên trông giống như một nước đi có sự thay đổi dấu hiệu. Đó là lý do tại sao phím tắt kéo dài. Nó không giải thích phép chia, phép nhân hoặc dấu ngoặc. Nó không đưa ra lý do gì để kiểm tra.",
      "correction": "Đặt tên cho phép toán nghịch đảo. Áp dụng nó cho cả hai bên. 'Trừ 5 từ cả hai phía' là một lý do. 'Di chuyển 5 qua' chỉ mô tả kết quả.",
      "contrast": {
        "wrong": "di chuyển 2x qua và thay đổi dấu của nó, do đó 5x + 2x = 18 + 3",
        "right": "trừ 2x từ cả hai phía, do đó 3x + 3 = 18"
      }
    },
    {
      "id": "m3",
      "belief": "3(x + 2) có nghĩa là 3x + 2, vì 3 chỉ nhân x.",
      "whyItFails": "Dấu ngoặc nhóm x + 2 thành một đại lượng. 3 nhân toàn bộ số lượng đó. Nhân ra sẽ có 3x + 6. Mất 6 và phương trình thay đổi. Câu trả lời sau đó không kiểm tra được.",
      "correction": "Nhân mọi số hạng trong ngoặc với hệ số bên ngoài. Hãy thử x = 1 để thấy khoảng cách. 3(1 + 2) = 9. Nhưng 3 × 1 + 2 = 5.",
      "contrast": {
        "wrong": "3(x + 2) = 3x + 2",
        "right": "3(x + 2) = 3x + 6"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Giải 2x + 9 = 21.",
      "hint": "9 được thêm vào sau cùng, vì vậy hãy hoàn tác nó trước. Trừ 9 từ cả hai vế, sau đó chia cho 2.",
      "answer": "2x = 12, vậy x = 6. Kiểm tra: 2 × 6 + 9 = 21.",
      "feedback": {
        "correct": "Bạn hủy bỏ phép cộng trước phép nhân và kiểm tra giá trị trong phương trình ban đầu.",
        "incorrect": "Trước tiên hãy trừ 9 từ cả hai vế. Việc chia trước khi loại bỏ 9 để lại một phần và không cô lập được x."
      }
    },
    {
      "id": "p2",
      "prompt": "Giải 7x − 4 = 3x + 12.",
      "hint": "Trừ 3x từ cả hai vế để gom các số hạng x, sau đó xử lý hằng số.",
      "answer": "Trừ 3x: 4x − 4 = 12. Thêm 4: 4x = 16. Chia cho 4: x = 4. Kiểm tra: 7 × 4 − 4 = 24 và 3 × 4 + 12 = 24.",
      "feedback": {
        "correct": "Trước tiên, bạn đã gom các số hạng chưa biết và giữ cho phương trình được cân bằng thông qua cả hai phép tính.",
        "incorrect": "Trước tiên hãy trừ 3x từ cả hai vế, tạo thành 4x − 4 = 12. Sau đó cộng 4 và chia cho 4."
      }
    },
    {
      "id": "p3",
      "prompt": "Giải 2(x + 3) = 14.",
      "hint": "Trước tiên, bạn có thể chia cả hai bên cho 2 hoặc mở rộng dấu ngoặc. Chọn một tuyến đường và kiểm tra kết quả.",
      "answer": "Chia cho 2 sẽ được x + 3 = 7, do đó x = 4. Ngoài ra, việc mở rộng sẽ mang lại 2x + 6 = 14, sau đó là 2x = 8 và x = 4. Kiểm tra: 2(4 + 3) = 14.",
      "feedback": {
        "correct": "Bạn đã sử dụng tuyến đường hợp lệ và kiểm tra giá trị bên trong dấu ngoặc ban đầu.",
        "incorrect": "Nếu bạn mở rộng, hãy nhân cả hai số hạng với 2: 2x + 6, không phải 2x + 3. Việc chia cả hai bên cho 2 trước tiên sẽ tránh được sự trượt dốc đó."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Nói lý do tại sao 5 lại lệch cả hai bên trước khi chia cho 3. Nói tại sao câu trả lời phải được kiểm tra bằng cách thay thế.",
      "modelAnswer": "Biểu thức 3x + 5 được xây dựng theo hai bước. Đầu tiên x được nhân với 3. Sau đó 5 đã được thêm vào. Để hoàn tác quá trình xây dựng, trước tiên hãy đảo ngược bước cuối cùng. Trừ 5 từ cả hai vế. Điều đó mang lại 3x = 15. Sau đó chia cả hai vế cho 3. Điều đó mang lại x = 5. Chỉ trừ bên trái sẽ phá vỡ sự cân bằng. Vì vậy, hoạt động tương tự diễn ra ở cả hai bên. Thay thế x = 5 thành bản gốc. 3 × 5 + 5 = 20. Điều đó chứng tỏ giá trị thỏa mãn phương trình. Nó không chỉ phù hợp với cái được sắp xếp lại.",
      "marking": [
        "Giải thích rằng các thao tác được hoàn tác theo thứ tự ngược lại do thứ tự tạo biểu thức.",
        "Tuyên bố rằng hoạt động tương tự được áp dụng cho cả hai bên để duy trì sự bình đẳng.",
        "Thu được x = 5 và hiển thị phương trình trung gian 3x = 15.",
        "Kiểm tra bằng cách thay thế vào phương trình ban đầu và cho thấy cả hai vế đều bằng 20."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Giải 6x − 5 = 25.",
      "modelAnswer": "x = 5",
      "marking": [
        "Thêm 5 vào cả hai bên để thu được 6x = 30.",
        "Chia cả hai vế cho 6 để thu được x = 5."
      ],
      "check": {
        "accepted": [
          "x = 5",
          "x=5",
          "5"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Giải 4x + 7 = 2x + 19.",
      "modelAnswer": "x = 6",
      "marking": [
        "Trừ 2x từ cả hai vế để thu được 2x + 7 = 19.",
        "Trừ 7 và chia cho 2 để thu được x = 6."
      ],
      "check": {
        "accepted": [
          "x = 6",
          "x=6",
          "6"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Hợp đồng điện thoại có giá £25 mỗi tháng cộng với £0,10 mỗi phút gọi. Hợp đồng thứ hai có giá £40 mỗi tháng cộng với £0,05 mỗi phút. Sau bao nhiêu phút thì hai hợp đồng có giá như nhau và giá đó là bao nhiêu?",
      "whyItTransfers": "Bài học giải phương trình bằng hệ số. Ở đây, người học phải hình thành cả hai biểu thức từ một biểu giá, đặt chúng bằng nhau, giải phương trình kết quả với số thập phân ở một bên, sau đó diễn giải lời giải dưới dạng số phút và chi phí. Cấu trúc giống nhau nhưng không đưa ra phương trình và ý nghĩa của đáp án.",
      "answer": "Gọi m là số phút. Hợp đồng đầu tiên có giá 25 + 0,10m và hợp đồng thứ hai có giá 40 + 0,05m. Đặt chúng bằng nhau: 25 + 0,10m = 40 + 0,05m. Trừ 0,05m: 25 + 0,05m = 40. Trừ 25: 0,05m = 15. Chia cho 0,05: m = 300. Chi phí là 25 + 0,10 × 300 = £55, và hợp đồng thứ hai cung cấp 40 + 0,05 × 300 = £55, vì vậy cả hai đồng ý ở mức Số phút 300 và £55.",
      "marking": [
        "Hình thành chính xác cả hai biểu thức, với mức phí và tốc độ cố định nhân với số phút.",
        "Đặt các biểu thức bằng nhau và gom các số hạng biến đổi ở một bên.",
        "Giải chính xác đến 300 phút, xử lý hệ số thập phân.",
        "Giải thích nghiệm với các đơn vị và kiểm tra chi phí trong cả hai hợp đồng."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Giải 2x + 7 = 19.",
      "answer": "2x = 12, vậy x = 6.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Giải 5x − 3 = 2x + 9.",
      "answer": "Trừ 2x: 3x − 3 = 9. Thêm 3: 3x = 12. Chia cho 3: x = 4.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tại sao phải áp dụng cùng một phép toán cho cả hai vế của phương trình?",
      "answer": "Vì phương trình cho biết hai vế bằng nhau; chỉ thay đổi một bên sẽ phá hủy sự đẳng thức đó và tạo ra một phương trình khác.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Một phương trình là một sự cân bằng. Mọi hoạt động diễn ra chung của cả hai bên.",
    "Hoàn tác các bước theo thứ tự ngược lại. Đối với 3x + 5 = 20, hãy trừ 5 trước khi chia cho 3.",
    "Với x ở cả hai bên, gom các số hạng x ở một bên. Gom các số trên khác. Sau đó giải phương trình hai bước.",
    "Đặt câu trả lời trở lại phương trình ban đầu. Việc kiểm tra là một phần của việc giải quyết, không phải là một phần bổ sung."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi phương trình được đọc to dưới dạng một phép toán bằng từ cũng như ký hiệu và mỗi bước được viết trên một dòng riêng để trình tự không bị mất trong một đoạn văn dày đặc."
    },
    {
      "need": "low-vision",
      "alternative": "Sự cân bằng được mô tả bằng lời và các phương trình được đặt trong một khối lớn, có độ tương phản cao; không có ý nghĩa nào phụ thuộc vào chỉ số trên nhỏ hoặc màu sắc."
    },
    {
      "need": "dyslexia",
      "alternative": "Bài học sử dụng một ví dụ thực tế cho mỗi ý tưởng và giữ phép tính ở bên trái mỗi dòng, với lý do được nêu riêng thay vì nhúng vào phương trình."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các bài thực hành đều được đánh máy hoặc chọn lọc; không cần phải kéo các số hạng qua số dư."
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
      "authoredAt": "2026-11-08",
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
