import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "sim-equations-quad",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán GCSE, đại số: phương trình đồng thời với một phương trình bậc nhất và một phương trình bậc hai; giao điểm của đường thẳng và đường cong",
    "level": "Key Stage 4 đến GCSE Higher",
    "note": "Phạm vi được trích dẫn dựa trên nội dung môn toán GCSE đã công bố. Tất cả các giải thích, ví dụ, bài thực hành, đánh giá và phần chuyển đổi điểm hòa vốn đều là nguyên bản. Không có đặc tả, sách giáo khoa hoặc văn bản kiểm tra nào được sao chép lại."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Giải cặp phương trình bậc nhất–bậc hai bằng cách thế biểu thức bậc nhất vào phương trình bậc hai và hình thành một phương trình bậc hai với một ẩn.",
      "evidence": "Người học chuyển y = x + 3 và y = x² + 1 thành x + 3 = x² + 1, biến đổi thành x² − x − 2 = 0, phân tích thành nhân tử và thu được cả hai giá trị x."
    },
    {
      "statement": "Chuyển mỗi giá trị x thành một cặp tọa độ bằng cách thế vào đường thẳng, và kiểm tra cả hai cặp trong cả hai phương trình gốc.",
      "evidence": "Người học báo cáo (2, 5) và (−1, 2) cho cặp phương trình đó, thế từng điểm vào cả hai phương trình, và không dừng lại ở x = 2 và x = −1."
    },
    {
      "statement": "Sử dụng biệt thức hoặc đồ thị để phân biệt hai giao điểm, một điểm tiếp xúc và không có giao điểm thực nào.",
      "evidence": "Người học giải thích rằng biệt thức dương cho hai điểm, bằng không cho một điểm lặp và biệt thức âm không cho điểm thực nào."
    },
    {
      "statement": "Tránh mất nghiệm khi phương trình sau khi thế có nhân tử chung, và tránh ghép sai giá trị x với giá trị y.",
      "evidence": "Người học phân tích x² − x = 0 thành x(x − 1) = 0 thay vì chia cho x, và ghép mỗi giá trị x với giá trị y từ cùng một đường thẳng."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "quadratics",
      "simultaneous"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Giải x² − 5x + 6 = 0 bằng cách phân tích thành nhân tử.",
        "answer": "x² − 5x + 6 = (x − 2)(x − 3), vì vậy x = 2 hoặc x = 3. Một tích bằng không khi một trong các thừa số bằng không.",
        "targets": [
          "quadratics"
        ]
      },
      {
        "id": "d2",
        "question": "Giải hệ phương trình y = x + 3 và y = 2x − 1.",
        "answer": "Cả hai biểu thức đều bằng y, vì vậy x + 3 = 2x − 1. Khi đó 4 = x, và y = 7. Nghiệm là (4, 7).",
        "targets": [
          "simultaneous"
        ]
      },
      {
        "id": "d3",
        "question": "Biệt thức b² − 4ac cho bạn biết điều gì về một phương trình bậc hai?",
        "answer": "Nó cho biết có bao nhiêu nghiệm thực: dương cho hai nghiệm, bằng không cho một nghiệm kép, và âm không cho nghiệm thực nào.",
        "targets": [
          "quadratics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một đường dốc thẳng là y = x + 3 và một bờ cong là y = x² + 1. Hai đồ thị này gặp nhau ở đâu?",
    "why": "Một đường thẳng và một đường bậc hai gặp nhau tối đa hai lần. Thế đường thẳng vào đường bậc hai cho ra một phương trình bậc hai ẩn x mà biệt thức và các nghiệm của nó quyết định liệu có hai điểm, một điểm tiếp xúc hay không có điểm nào."
  },
  "explanation": [
    {
      "heading": "Phép thế biến hai phương trình thành một phương trình bậc hai",
      "paragraphs": [
        "Hãy sắp xếp lại đường thẳng, vì nó không có số hạng bình phương. Nếu đường thẳng là y = x + 3, hãy thay y bằng x + 3. Khi đó ta có x + 3 = x² + 1. Biến y đã bị loại bỏ. Những gì còn lại là một phương trình bậc hai ẩn x.",
        "Hãy chuyển tất cả số hạng về một vế trước khi giải. x + 3 = x² + 1 trở thành x² − x − 2 = 0. Một phương trình bậc hai phải bằng không trước khi bạn phân tích thành nhân tử. Trừ x và 3 ở cả hai vế. Mọi số hạng đều thay đổi, không chỉ số hạng đầu tiên.",
        "Phân tích thành nhân tử ta được (x − 2)(x + 1) = 0. Vậy x = 2 hoặc x = −1. Đây là các tọa độ x của các điểm giao nhau. Chúng chưa phải là đáp án cuối cùng. Một điểm trên đồ thị có hai tọa độ."
      ],
      "taught": {
        "paragraphs": [
          "Sắp xếp lại phương trình đường thẳng vì nó không có số hạng bình phương, sau đó thế nó vào y trong phương trình bậc hai. Đối với y = x + 3 và y = x² + 1, việc thay thế y cho ta x + 3 = x² + 1, khi đó y đã bị loại bỏ và chỉ còn lại một phương trình theo x. Thu gọn mọi số hạng về một vế trước khi giải: trừ x và 3 ở cả hai vế ta được x² − x − 2 = 0.",
          "Phân tích đa thức thành nhân tử ta được (x − 2)(x + 1) = 0, vậy các nghiệm là x = 2 hoặc x = −1. Những nghiệm này là hoành độ các giao điểm, chưa phải là câu trả lời cuối cùng, vì một điểm trên đồ thị có hai tọa độ."
        ],
        "keyTerms": [
          "thế",
          "bậc hai",
          "nghiệm"
        ],
        "question": "Hoành độ các giao điểm của y = x + 3 và y = x² + 1 là gì?",
        "choices": [
          {
            "text": "x = 2 hoặc x = −1",
            "correct": true,
            "why": "Thế vào ta được x² − x − 2 = 0, phân tích thành (x − 2)(x + 1) = 0, vậy x = 2 hoặc x = −1."
          },
          {
            "text": "x = −2 hoặc x = 1",
            "correct": false,
            "why": "Các nghiệm này bị sai dấu: (x − 2)(x + 1) cho ra x = 2 và x = −1, không phải −2 và 1."
          },
          {
            "text": "x = 2 hoặc x = 1",
            "correct": false,
            "why": "Kiểm tra x = 1 trong x² − x − 2: 1 − 1 − 2 = −2, không bằng 0. Nghiệm thứ hai là x = −1."
          },
          {
            "text": "x = 3 hoặc x = 1",
            "correct": false,
            "why": "3 và 1 là các hệ số từ các phương trình, không phải nghiệm. Giải x² − x − 2 = 0 ta được x = 2 hoặc x = −1."
          }
        ],
        "why": "Thế x + 3 vào y ta được x² − x − 2 = 0, phân tích thành (x − 2)(x + 1) = 0.",
        "rule": "Thế biểu thức bậc nhất vào phương trình bậc hai, thu gọn mọi số hạng về một vế, và giải phương trình bậc hai nhận được theo x.",
        "formula": {
          "notation": "y = x + 3 và y = x² + 1\nx + 3 = x² + 1\nx² − x − 2 = 0\n(x − 2)(x + 1) = 0 → x = 2 hoặc x = −1",
          "meaning": "Cả hai biểu thức đều bằng y, nên chúng bằng nhau. Một phương trình bậc hai phải bằng không trước khi phân tích thành nhân tử, vì vậy hãy chuyển mọi số hạng về một vế.",
          "example": "Trong x² − x − 2 = 0, việc trừ x và 3 ở cả hai vế làm thay đổi mọi số hạng. Hai nghiệm chỉ là hoành độ của các giao điểm, không phải là các điểm."
        },
        "quickGo": {
          "prompt": "Phương trình bậc hai nào thu được từ y = x + 6 và y = x²?",
          "choices": [
            {
              "text": "x² − x − 6 = 0",
              "correct": true,
              "why": "Đặt x + 6 = x² và thu gọn về một vế ta được x² − x − 6 = 0."
            },
            {
              "text": "x² + x − 6 = 0",
              "correct": false,
              "why": "Điều này chuyển x sang sai vế. x + 6 = x² trở thành x² − x − 6 = 0."
            },
            {
              "text": "x² − x + 6 = 0",
              "correct": false,
              "why": "Trừ 6 ở cả hai vế cho ra −6, không phải +6. Phương trình là x² − x − 6 = 0."
            },
            {
              "text": "x² − 6 = 0",
              "correct": false,
              "why": "Điều này bỏ mất số hạng −x. Đặt x + 6 = x² ta được x² − x − 6 = 0."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Mỗi giá trị x trở thành một điểm trên đường thẳng",
      "paragraphs": [
        "Thay mỗi giá trị x vào phương trình đơn giản hơn, chính là phương trình đường thẳng. Với x = 2, ta có y = 2 + 3 = 5. Ta được điểm (2, 5). Với x = −1, ta có y = −1 + 3 = 2. Ta được điểm (−1, 2).",
        "Ghép mỗi giá trị y với giá trị x tương ứng. Điểm (2, 5) sử dụng nghiệm x = 2. Đó không phải là (2, 2) hay (−1, 5). Hãy viết x = 2 → y = 5 và x = −1 → y = 2. Cách này giúp giữ cho mỗi cặp giá trị đi cùng nhau.",
        "Kiểm tra từng điểm trong cả hai phương trình ban đầu. Với điểm (2, 5): 5 = 2 + 3 và 5 = 2² + 1 = 5. Với điểm (−1, 2): 2 = −1 + 3 và 2 = (−1)² + 1 = 2. Việc kiểm tra giúp phát hiện lỗi sai dấu hoặc nghiệm bị bỏ sót. Một điểm chỉ nằm trên đường thẳng thì không phải là điểm giao nhau."
      ],
      "taught": {
        "paragraphs": [
          "Thay từng giá trị x vào phương trình đơn giản hơn, chính là đường thẳng, để tìm tọa độ của mỗi giao điểm. Với x = 2, ta có y = 2 + 3 = 5 cho ta (2, 5); với x = −1, ta có y = −1 + 3 = 2 cho ta (−1, 2). Hãy giữ mỗi x đi với y tương ứng của nó: (2, 5) dùng nghiệm x = 2, chứ không phải (2, 2) hay (−1, 5).",
          "Kiểm tra từng điểm trong cả hai phương trình ban đầu. Với (2, 5): 5 = 2 + 3 và 5 = 2² + 1; với (−1, 2): 2 = −1 + 3 và 2 = (−1)² + 1. Việc kiểm tra giúp phát hiện lỗi dấu hoặc nghiệm bị mất, bởi vì một điểm nằm trên đường thẳng đơn thuần chưa chắc đã là giao điểm."
        ],
        "keyTerms": [
          "tọa độ",
          "giao điểm",
          "thay"
        ],
        "question": "Tìm hai giao điểm của y = x + 3 và y = x² + 1.",
        "choices": [
          {
            "text": "(2, 5) và (−1, 2)",
            "correct": true,
            "why": "Các nghiệm x = 2 và x = −1 cho ra y = 5 và y = 2 qua y = x + 3, nên các điểm là (2, 5) và (−1, 2)."
          },
          {
            "text": "(2, 2) và (−1, 5)",
            "correct": false,
            "why": "Các giá trị y bị ghép nhầm với x. y = x + 3 cho ra 5 khi x = 2 và 2 khi x = −1."
          },
          {
            "text": "(2, 5) và (1, 2)",
            "correct": false,
            "why": "Nghiệm thứ hai là x = −1, không phải 1. Thay x = −1 vào y = x + 3 cho ta y = 2."
          },
          {
            "text": "(5, 2) và (2, −1)",
            "correct": false,
            "why": "Các điểm này hoán đổi x và y cho nhau. Các nghiệm là x = 2 và x = −1, cho ra các điểm (2, 5) và (−1, 2)."
          }
        ],
        "why": "Thay x = 2 và x = −1 vào y = x + 3 để thu được y = 5 và y = 2, cho ta (2, 5) và (−1, 2).",
        "rule": "Để chuyển đổi từng nghiệm x thành một tọa độ giao điểm, hãy thay nó vào phương trình đường thẳng để tìm tọa độ y tương ứng của nó.",
        "formula": {
          "notation": "x = 2 → y = 2 + 3 = 5 → (2, 5)\nx = −1 → y = −1 + 3 = 2 → (−1, 2)\nkiểm tra (2, 5): 2 + 3 = 5 và 2² + 1 = 5 ✓\nkiểm tra (−1, 2): −1 + 3 = 2 và (−1)² + 1 = 2 ✓",
          "meaning": "Mỗi nghiệm cho ta một tọa độ x, và đường thẳng cho ta tọa độ y tương ứng. Cặp tọa độ đó là nghiệm chỉ khi nó thỏa mãn cả hai phương trình ban đầu.",
          "example": "Sử dụng phương trình đường thẳng sẽ dễ hơn là bình phương lại từng nghiệm. Viết x = −1 → y = 2 giúp việc ghép cặp rõ ràng và tránh nhầm lẫn các giá trị y."
        },
        "quickGo": {
          "prompt": "Các giao điểm của y = x + 2 và y = x² là gì?",
          "choices": [
            {
              "text": "(2, 4) và (−1, 1)",
              "correct": true,
              "why": "x + 2 = x² cho ra x² − x − 2 = 0, nên x = 2 hoặc x = −1. Phương trình đường thẳng cho ta y = 4 và y = 1."
            },
            {
              "text": "(2, 1) và (−1, 4)",
              "correct": false,
              "why": "Các giá trị y bị ghép nhầm với x. x = 2 cho ta y = 4 và x = −1 cho ta y = 1."
            },
            {
              "text": "(2, 4) và (1, 1)",
              "correct": false,
              "why": "Nghiệm thứ hai là x = −1, không phải 1. Các điểm là (2, 4) và (−1, 1)."
            },
            {
              "text": "(−2, 0) và (1, 3)",
              "correct": false,
              "why": "Kiểm tra trong y = x²: (−2)² = 4, không phải 0, và 1² = 1, không phải 3. Không điểm nào nằm trên parabol."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Biệt thức cho biết số giao điểm",
      "paragraphs": [
        "Một đường thẳng và một đường parabol có thể cắt nhau tại hai điểm, tiếp xúc tại một điểm hoặc không có điểm chung. Sau khi thế giá trị, biệt thức b² − 4ac cho biết trường hợp nào xảy ra. Với phương trình x² − x − 2 = 0, ta có (−1)² − 4(1)(−2) = 9. Giá trị dương nghĩa là có hai nghiệm phân biệt, tức là hai giao điểm.",
        "Nếu biệt thức bằng không, phương trình bậc hai có một nghiệm kép. Đường thẳng khi đó tiếp xúc với đường cong tại một điểm. Đường thẳng được gọi là tiếp tuyến. Với y = 2x − 3 và y = x² − 4x + 6, ta có x² − 6x + 9 = 0. Biệt thức là 36 − 36 = 0. Nghiệm là x = 3, vì vậy điểm duy nhất là (3, 3).",
        "Nếu biệt thức âm, phương trình không có nghiệm thực. Đường thẳng không bao giờ cắt đường cong. Với y = x + 1 và y = x² + 2, ta có x² − x + 1 = 0. Biệt thức là 1 − 4 = −3. Đường thẳng nằm hoàn toàn phía dưới parabol với một khoảng cách. Đại số và hình học hoàn toàn khớp nhau."
      ],
      "taught": {
        "paragraphs": [
          "Đường thẳng và đường parabol có thể cắt nhau tại hai điểm, tiếp xúc nhau tại một điểm hoặc không có điểm chung. Sau khi thế, biệt thức b² − 4ac cho biết trường hợp nào sẽ xảy ra. Đối với x² − x − 2 = 0, ta có (−1)² − 4(1)(−2) = 9, là số dương, nên có hai điểm cắt phân biệt.",
          "Khi biệt thức bằng 0, phương trình bậc hai có một nghiệm kép và đường thẳng là tiếp tuyến: y = 2x − 3 và y = x² − 4x + 6 cho ra x² − 6x + 9 = 0 với biệt thức 36 − 36 = 0 và nghiệm x = 3, tạo thành điểm duy nhất (3, 3). Khi biệt thức âm, không có nghiệm thực: y = x + 1 và y = x² + 2 cho ra x² − x + 1 = 0 với biệt thức 1 − 4 = −3, vì vậy đường thẳng không cắt đường parabol."
        ],
        "keyTerms": [
          "biệt thức",
          "tiếp tuyến",
          "nghiệm kép"
        ],
        "question": "y = 2x − 3 và y = x² − 4x + 6 có bao nhiêu giao điểm thực?",
        "choices": [
          {
            "text": "Một điểm tiếp xúc.",
            "correct": true,
            "why": "Thế vào phương trình ta được x² − 6x + 9 = 0 với biệt thức 36 − 36 = 0, vì vậy có một nghiệm kép và một điểm tiếp xúc."
          },
          {
            "text": "Hai điểm phân biệt.",
            "correct": false,
            "why": "Biệt thức bằng 36 − 36 = 0, không phải số dương. Điều đó cho ra một nghiệm kép và một điểm tiếp xúc duy nhất."
          },
          {
            "text": "Không có điểm thực.",
            "correct": false,
            "why": "Biệt thức bằng 0, cho ra một điểm tiếp xúc. Không có điểm thực thì biệt thức phải âm."
          },
          {
            "text": "Vô số điểm.",
            "correct": false,
            "why": "Một đường thẳng và một đường parabol không thể trùng nhau tại vô số điểm; ở đây biệt thức bằng 0, cho ra một điểm."
          }
        ],
        "why": "Thế vào phương trình ta được x² − 6x + 9 = 0, có biệt thức là 36 − 36 = 0, nên đường thẳng tiếp xúc với đường cong tại một điểm.",
        "rule": "Đối với phương trình bậc hai được tạo ra sau khi thế, biệt thức dương cho hai giao điểm, biệt thức bằng không cho một điểm tiếp xúc, và biệt thức âm cho thấy không có giao điểm nào.",
        "formula": {
          "notation": "x² − x − 2 = 0: b² − 4ac = (−1)² − 4(1)(−2) = 9 > 0 → hai điểm\nx² − 6x + 9 = 0: 36 − 36 = 0 → một điểm tiếp xúc\nx² − x + 1 = 0: 1 − 4 = −3 < 0 → không có điểm thực",
          "meaning": "Biệt thức b² − 4ac cho biết phương trình bậc hai sau khi thế có bao nhiêu nghiệm thực, và từ đó cho biết đồ thị có bao nhiêu giao điểm thực trước khi bạn giải phương trình.",
          "example": "Trường hợp tiếp xúc x² − 6x + 9 = (x − 3)² có x = 3 là nghiệm kép. Đường thẳng cho y = 2(3) − 3 = 3, vậy điểm duy nhất là (3, 3)."
        },
        "quickGo": {
          "prompt": "y = x và y = x² + 4 có bao nhiêu giao điểm thực?",
          "choices": [
            {
              "text": "Không có giao điểm thực.",
              "correct": true,
              "why": "Thế vào phương trình ta được x² − x + 4 = 0 với biệt thức 1 − 16 = −15, là số âm, nên không có nghiệm thực."
            },
            {
              "text": "Một điểm tiếp xúc.",
              "correct": false,
              "why": "Điểm tiếp xúc cần biệt thức bằng 0. Ở đây biệt thức bằng −15, nên đường thẳng không cắt đường parabol."
            },
            {
              "text": "Hai giao điểm phân biệt.",
              "correct": false,
              "why": "Biệt thức là số âm, không phải số dương, nên không có giao điểm thực nào."
            },
            {
              "text": "Vô số giao điểm.",
              "correct": false,
              "why": "Đường thẳng và đường parabol là các đường khác nhau và biệt thức là số âm, nên không có giao điểm thực."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Không làm mất nghiệm khi chia cho một ẩn",
      "paragraphs": [
        "Một số phép thế cho ra phương trình bậc hai không có hệ số tự do. Với y = x và y = x², ta có x = x², tức là x² − x = 0. Đặt nhân tử chung: x(x − 1) = 0. Vậy x = 0 hoặc x = 1. Các giao điểm là (0, 0) và (1, 1).",
        "Việc chia cả hai vế cho x chỉ cho kết quả x = 1. Thao tác đó làm mất giao điểm tại (0, 0). Chỉ được phép chia cho một biểu thức chứa biến khi chắc chắn biểu thức đó không bằng 0. Ở đây x = 0 là một trong các nghiệm. Hãy chuyển mọi hạng tử về một vế rồi phân tích thành nhân tử.",
        "Một nghiệm kép không phải là nghiệm bị mất. (x − 3)² = 0 có hai nghiệm bằng nhau là x = 3 và x = 3. Chúng chỉ biểu diễn một điểm. Đếm hai nghiệm mà lại mong đợi hai điểm là sự nhầm lẫn giữa số lượng nghiệm và hình vẽ."
      ],
      "taught": {
        "paragraphs": [
          "Một số phép thế tạo ra phương trình bậc hai không có số hạng tự do. Với y = x và y = x², phép thế cho ta x = x², dẫn đến x² − x = 0. Phân tích thành nhân tử cho ta x(x − 1) = 0, vậy x = 0 hoặc x = 1, cho ta các điểm (0, 0) và (1, 1).",
          "Chia cả hai vế của x = x² cho x chỉ còn lại x = 1 và làm mất điểm giao nhau tại (0, 0). Chia cho một biến số chỉ an toàn khi biến đó không thể bằng 0, vì vậy hãy chuyển mọi số hạng sang một vế và phân tích thành nhân tử. Nghiệm kép không phải là nghiệm bị mất: (x − 3)² = 0 có hai nghiệm bằng nhau là x = 3 và x = 3, mô tả một điểm."
        ],
        "keyTerms": [
          "phân tích thành nhân tử",
          "nghiệm",
          "nghiệm kép"
        ],
        "question": "Có bao nhiêu điểm là nghiệm của y = x và y = x²?",
        "choices": [
          {
            "text": "Hai điểm: (0, 0) và (1, 1).",
            "correct": true,
            "why": "x = x² trở thành x² − x = x(x − 1) = 0, cho ta x = 0 hoặc x = 1 và các điểm (0, 0) và (1, 1)."
          },
          {
            "text": "Một điểm: (1, 1).",
            "correct": false,
            "why": "Cách này làm mất gốc tọa độ do chia cho x. Phân tích thành nhân tử x² − x = x(x − 1) cũng giữ lại nghiệm x = 0."
          },
          {
            "text": "Một điểm: (0, 0).",
            "correct": false,
            "why": "(1, 1) cũng thỏa mãn cả hai phương trình. Hai điểm đó là (0, 0) và (1, 1)."
          },
          {
            "text": "Không có.",
            "correct": false,
            "why": "Cả (0, 0) và (1, 1) đều thỏa mãn y = x và y = x², vì vậy có hai nghiệm."
          }
        ],
        "why": "x² − x = x(x − 1) = 0 cho ta x = 0 và x = 1, vì vậy cả (0, 0) và (1, 1) đều là các nghiệm.",
        "rule": "Không bao giờ chia cả hai vế của một phương trình cho một biến số có thể bằng 0; hãy chuyển tất cả các số hạng sang một vế và phân tích thành nhân tử để giữ lại mọi nghiệm.",
        "formula": {
          "notation": "y = x và y = x² → x = x² → x² − x = 0 → x(x − 1) = 0\nx = 0 → y = 0 → (0, 0)\nx = 1 → y = 1 → (1, 1)\n(x − 3)² = 0 → nghiệm kép x = 3 → một điểm",
          "meaning": "Phân tích thành nhân tử giữ lại mọi nghiệm, bao gồm cả x = 0. Chia cho x giả định x khác 0 và có thể xóa mất một điểm giao nhau hợp lệ.",
          "example": "Chia x = x² cho x chỉ cho ta x = 1, làm mất (0, 0). Chuyển các số hạng để được x(x − 1) = 0 giữ lại cả hai nghiệm."
        },
        "quickGo": {
          "prompt": "y = 2x và y = x² có bao nhiêu điểm giao nhau?",
          "choices": [
            {
              "text": "Hai điểm: (0, 0) và (2, 4).",
              "correct": true,
              "why": "2x = x² cho ta x² − 2x = x(x − 2) = 0, vậy x = 0 hoặc x = 2 và các điểm là (0, 0) và (2, 4)."
            },
            {
              "text": "Một điểm: (2, 4).",
              "correct": false,
              "why": "Cách này làm mất (0, 0) do chia cho x. Phân tích thành nhân tử x(x − 2) = 0 giữ lại cả hai nghiệm."
            },
            {
              "text": "Một điểm: (0, 0).",
              "correct": false,
              "why": "(2, 4) cũng thỏa mãn y = 2x và y = x². Có hai điểm giao nhau."
            },
            {
              "text": "Không có.",
              "correct": false,
              "why": "(0, 0) và (2, 4) đều thỏa mãn 2x = x², vì vậy có hai điểm giao nhau."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Đọc nghiệm dưới dạng một phát biểu về đồ thị",
      "paragraphs": [
        "Mỗi nghiệm là một điểm nằm trên cả hai đồ thị. Hai điểm có nghĩa là đường thẳng cắt parabol tại hai điểm. Một điểm có nghĩa là nó tiếp xúc. Không có điểm thực nào có nghĩa là đường thẳng không cắt. Biệt thức cho bạn biết số lượng trước khi bạn giải.",
        "Một đường thẳng không thể cắt parabol ba lần. Phép thế cho ra một phương trình bậc hai và phương trình bậc hai có tối đa hai nghiệm thực. Đó là một lập luận từ phương trình, không phải từ hình vẽ. Nó cũng giải thích tại sao một đường cong cao hơn có thể tạo ra nhiều giao điểm hơn.",
        "Trong một câu hỏi mô hình hóa, các tọa độ cần có ý nghĩa. Giả sử x là thời gian và y là chiều cao. Một giá trị x âm có thể nằm ngoài tình huống thực tế. Loại bỏ nghiệm đó kèm theo lý do. Loại bỏ một nghiệm không giống như làm mất một nghiệm. Đại phần đã tìm ra nó và bối cảnh đã loại trừ nó."
      ],
      "taught": {
        "paragraphs": [
          "Mỗi giao điểm là một nghiệm nằm trên cả hai đồ thị. Hai điểm có nghĩa là đường thẳng cắt parabol tại hai điểm, một điểm có nghĩa là tiếp xúc (tiếp tuyến), và không có điểm thực có nghĩa là đường thẳng không cắt. Biệt thức cho bạn biết số lượng trước khi bạn giải. Một đường thẳng không thể cắt parabol ba lần: phép thế cho ra phương trình bậc hai, và phương trình bậc hai có tối đa hai nghiệm thực.",
          "Trong một câu hỏi mô hình hóa, các tọa độ cần có ý nghĩa. Nếu x là thời gian và y là chiều cao, một giá trị x âm có thể nằm ngoài tình huống thực tế; hãy loại nghiệm đó kèm theo lý do. Loại bỏ một nghiệm không giống như đánh mất nó: đại số đã tìm ra nó, và ngữ cảnh đã loại trừ nó."
        ],
        "keyTerms": [
          "tiếp tuyến",
          "biệt thức",
          "giao điểm"
        ],
        "question": "Đường thẳng có thể cắt parabol tại mấy điểm?",
        "choices": [
          {
            "text": "Tối đa hai lần.",
            "correct": true,
            "why": "Phép thế cho ra phương trình bậc hai ẩn x, có tối đa hai nghiệm thực, nên đồ thị cắt nhau tối đa hai lần."
          },
          {
            "text": "Đúng hai lần.",
            "correct": false,
            "why": "Đường thẳng cũng có thể tiếp xúc tại một điểm hoặc không cắt. Hai là số lượng tối đa, không phải là một điều chắc chắn."
          },
          {
            "text": "Tối đa ba lần.",
            "correct": false,
            "why": "Phép thế cho ra phương trình bậc hai, không phải bậc ba. Phương trình bậc hai có tối đa hai nghiệm thực, nên có tối đa hai giao điểm."
          },
          {
            "text": "Đúng một lần.",
            "correct": false,
            "why": "Đường thẳng có thể cắt parabol tại hai điểm, tiếp xúc tại một điểm, hoặc không cắt. Không phải lúc nào cũng cắt một lần."
          }
        ],
        "why": "Thế phương trình đường thẳng vào phương trình parabol cho ra phương trình bậc hai có tối đa hai nghiệm thực, nên có tối đa hai giao điểm.",
        "rule": "Đường thẳng và parabol cắt nhau tối đa hai lần, vì phép thế cho ra phương trình bậc hai có tối đa hai nghiệm thực; biệt thức cho biết trường hợp nào xảy ra.",
        "formula": {
          "notation": "biệt thức > 0 → 2 nghiệm phân biệt → đường thẳng cắt đường cong 2 lần\nbiệt thức = 0 → 1 nghiệm kép → tiếp xúc, một điểm\nbiệt thức < 0 → không có nghiệm thực → không có giao điểm thực\nphương trình bậc hai có tối đa 2 nghiệm thực → đường thẳng cắt parabol tối đa 2 lần",
          "meaning": "Số nghiệm thực của phương trình bậc hai sau khi thế bằng số giao điểm thực. Nghiệm kép được tính là một điểm, không phải hai.",
          "example": "Ví dụ tiếp tuyến x² − 6x + 9 = 0 có nghiệm kép x = 3 và chỉ có một điểm (3, 3). Trong mô hình, nghiệm nằm ngoài tình huống thực tế sẽ bị loại kèm theo lý do, không phải bị bỏ quên."
        },
        "quickGo": {
          "prompt": "Đường thẳng y = 5 cắt y = x² + 1 tại hai điểm. Phương trình bậc hai sau khi thế có mấy nghiệm thực?",
          "choices": [
            {
              "text": "Hai nghiệm thực phân biệt.",
              "correct": true,
              "why": "5 = x² + 1 dẫn đến x² − 4 = 0, nên x = 2 hoặc x = −2: hai nghiệm thực phân biệt và hai điểm."
            },
            {
              "text": "Một nghiệm thực kép.",
              "correct": false,
              "why": "x² − 4 = 0 có hai nghiệm khác nhau, 2 và −2, không phải nghiệm kép. Một nghiệm kép sẽ là tiếp tuyến."
            },
            {
              "text": "Không có nghiệm thực.",
              "correct": false,
              "why": "x² − 4 = 0 giải ra x = 2 hoặc x = −2, nên có hai nghiệm thực."
            },
            {
              "text": "Ba nghiệm thực.",
              "correct": false,
              "why": "Phương trình sau khi thế x² − 4 = 0 là phương trình bậc hai, nên có tối đa hai nghiệm thực."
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
      "kind": "maths.expression",
      "body": "x, y là tọa độ (không có đơn vị). Phương trình cho thấy y = x + 3 cắt y = x² + 1, vậy x = 2 hoặc x = −1; bình phương là nhân với chính nó.",
      "notation": "y = x + 3 và y = x² + 1  →  x + 3 = x² + 1  →  x² − x − 2 = 0  →  (x − 2)(x + 1) = 0  →  x = 2 hoặc x = −1",
      "caption": "Đường thẳng là y = x + 3 và đường cong là y = x² + 1. Cùng nhau, chúng cho phương trình x² − x − 2 = 0. Các điểm là (2, 5) và (−1, 2), và mỗi cặp đều thỏa mãn cả hai phương trình."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "a, b, c là hệ số (không có đơn vị); biệt thức b² − 4ac, với b² là bình phương của b. Quy tắc cho biết: dương hai điểm, bằng không một điểm tiếp xúc, âm không điểm.",
      "notation": "b² − 4ac > 0: hai điểm   ·   b² − 4ac = 0: một điểm tiếp xúc   ·   b² − 4ac < 0: không có điểm thực",
      "caption": "Đối với y = x + 3 và y = x² + 1, phương trình bậc hai đã sắp xếp lại có biệt thức bằng 9. Giá trị dương cho hai điểm. Bằng không cho một điểm tiếp xúc, và giá trị âm cho biết không có điểm thực nào cả."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x là tọa độ chưa biết, không có đơn vị. Phương trình cho thấy y = x và y = x² gặp nhau khi x = 0 hoặc x = 1; bình phương là nhân với chính nó.",
      "notation": "x = x²  →  x² − x = 0  →  x(x − 1) = 0  →  x = 0 hoặc x = 1  →  (0, 0) và (1, 1)",
      "caption": "Đối với y = x và y = x², phép thế cho x² − x = 0. Phân tích thành nhân tử cho x(x − 1) = 0, vì vậy x = 0 hoặc x = 1. Các điểm là (0, 0) và (1, 1), và việc chia cho x sẽ làm mất đi gốc tọa độ."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "x là tọa độ chưa biết, không có đơn vị. Hình vẽ cho thấy việc thế một đường thẳng vào một phương trình bậc hai tạo ra một phương trình bậc hai ẩn x với tối đa hai nghiệm thực, do đó một đường thẳng và một parabol cắt nhau tối đa hai lần.",
      "notation": "đường thẳng vào bậc hai  →  bậc hai ẩn x  →  tối đa hai nghiệm thực  →  tối đa hai điểm giao nhau",
      "caption": "Một đường thẳng thế vào một phương trình bậc hai tạo ra một phương trình bậc hai ẩn x. Nó có tối đa hai nghiệm thực. Vì vậy, một đường thẳng và một parabol không thể cắt nhau ba lần. Phương trình giải thích giới hạn này, và hình ảnh chỉ minh họa nó."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Giải hệ y = x + 3 và y = x² + 1.",
      "steps": [
        {
          "move": "Thế x + 3 vào y trong đường cong: x + 3 = x² + 1.",
          "why": "Cả hai biểu thức đều bằng y, vì vậy chúng bằng nhau. Điều này loại bỏ y và để lại một ẩn số."
        },
        {
          "move": "Chuyển mọi số hạng sang một vế: x² − x − 2 = 0.",
          "why": "Phương trình bậc hai phải bằng không trước khi bạn phân tích thành nhân tử. Trừ x và 3 ở cả hai vế."
        },
        {
          "move": "Phân tích thành nhân tử: (x − 2)(x + 1) = 0, vì vậy x = 2 hoặc x = −1.",
          "why": "Một tích bằng không chỉ khi một trong các thừa số bằng không. Mỗi thừa số cho một giá trị x có thể có."
        },
        {
          "move": "Thế mỗi x vào phương trình đường thẳng. x = 2 cho y = 5. x = −1 cho y = 2.",
          "why": "Giao điểm là một điểm, không phải là một giá trị x. Đường thẳng cho y với ít công đoạn hơn."
        },
        {
          "move": "Kiểm tra cả hai điểm trong cả hai phương trình: (2, 5) và (−1, 2) đều thỏa mãn.",
          "why": "Việc kiểm tra giúp phát hiện lỗi ghép cặp hoặc lỗi dấu. Cả hai phương trình phải đúng cho mỗi điểm."
        }
      ],
      "answer": "(2, 5) và (−1, 2)"
    },
    {
      "id": "w2",
      "prompt": "Giải hệ y = 2x − 3 và y = x² − 4x + 6. Giải thích tại sao chỉ có một giao điểm.",
      "steps": [
        {
          "move": "Thế 2x − 3 vào y: 2x − 3 = x² − 4x + 6.",
          "why": "Đường thẳng đã ở dạng y = ... Nó có thể thay thế y trong đường cong trực tiếp."
        },
        {
          "move": "Sắp xếp lại: x² − 6x + 9 = 0.",
          "why": "Trừ 2x và cộng 3 ở cả hai vế. Sau đó kết hợp các số hạng đồng dạng."
        },
        {
          "move": "Phân tích thành nhân tử: (x − 3)² = 0, vì vậy x = 3 là nghiệm kép.",
          "why": "Một nghiệm kép tính một giá trị x hai lần. Nó không tạo ra hai điểm khác nhau."
        },
        {
          "move": "Đường thẳng cho y = 2(3) − 3 = 3, vì vậy điểm duy nhất là (3, 3).",
          "why": "Biệt thức bằng không, vì vậy đường thẳng chạm vào đường cong. Kiểm tra lại: 3 = 2(3) − 3 và 3 = 3² − 4(3) + 6."
        }
      ],
      "answer": "(3, 3), một điểm tiếp xúc với nghiệm kép"
    },
    {
      "id": "w3",
      "prompt": "Giải hệ y = x + 1 và y = x² + 2. Kết quả cho bạn biết gì về các đồ thị?",
      "steps": [
        {
          "move": "Thế: x + 1 = x² + 2.",
          "why": "Biểu thức tuyến tính thay thế y trong đường cong. Còn lại một ẩn số."
        },
        {
          "move": "Sắp xếp lại: x² − x + 1 = 0.",
          "why": "Trừ x và 1 ở cả hai vế để phương trình bậc hai bằng không."
        },
        {
          "move": "Tìm biệt thức: (−1)² − 4(1)(1) = 1 − 4 = −3.",
          "why": "Biệt thức âm nghĩa là không có nghiệm thực. Không có x thực nào để ghép với y."
        },
        {
          "move": "Không có giao điểm thực: biệt thức là −3, vì vậy các đồ thị không bao giờ cắt nhau.",
          "why": "Không có nghiệm thực là câu trả lời về mặt hình học. Đó không phải là lỗi khi giải."
        }
      ],
      "answer": "Không có giao điểm thực; biệt thức là −3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Các giá trị x là câu trả lời cuối cùng, và các giá trị y là tùy chọn.",
      "whyItFails": "Giao điểm là một điểm, và một điểm có hai tọa độ. x = 2 và x = −1 chỉ mô tả các đường thẳng đứng. Chúng không phải là các giao điểm của y = x + 3 và y = x² + 1. Các điểm là (2, 5) và (−1, 2).",
      "correction": "Sau khi có mỗi x, hãy thế nó vào đường thẳng để lấy y tương ứng. Viết cặp điểm cùng nhau. Sau đó kiểm tra cặp điểm trong cả hai phương trình.",
      "contrast": {
        "wrong": "x = 2 hoặc x = −1",
        "right": "(2, 5) và (−1, 2)"
      }
    },
    {
      "id": "m2",
      "belief": "Một phương trình bậc hai luôn có hai giao điểm với một đường thẳng.",
      "whyItFails": "Một phương trình bậc hai có thể có hai nghiệm, một nghiệm kép, hoặc không có nghiệm nào. Ví dụ y = 2x − 3 và y = x² − 4x + 6. Chúng cho (x − 3)² = 0, vì vậy có một điểm tiếp xúc. Ví dụ y = x + 1 và y = x² + 2. Chúng cho biệt thức âm, nên không có điểm thực nào. Hai là số lượng tối đa, không phải là sự đảm bảo.",
      "correction": "Sử dụng biệt thức hoặc đồ thị để đếm số giao điểm. Dương cho hai, bằng không cho một, và âm cho không có điểm nào.",
      "contrast": {
        "wrong": "mỗi cặp đường thẳng-bậc hai có hai nghiệm",
        "right": "hai, một điểm tiếp xúc, hoặc không có điểm nào, tùy theo biệt thức"
      }
    },
    {
      "id": "m3",
      "belief": "Chia cả hai vế cho x là một phép đơn giản hóa vô hại.",
      "whyItFails": "Đối với y = x và y = x², phép thế cho x = x². Chia cho x giả định x không bằng không. Nhưng x = 0 cho giao điểm (0, 0). Phép chia làm mất nghiệm đó và chỉ để lại (1, 1).",
      "correction": "Chuyển mọi số hạng sang một vế và phân tích thành nhân tử: x² − x = x(x − 1) = 0. Sau đó x = 0 hoặc x = 1. Không bao giờ chia cho một biến số có thể bằng không.",
      "contrast": {
        "wrong": "x = x², chia cho x, nên x = 1",
        "right": "x² − x = x(x − 1) = 0, nên x = 0 hoặc x = 1"
      }
    },
    {
      "id": "m4",
      "belief": "Hai giá trị x có thể được ghép với hai giá trị y theo bất kỳ thứ tự nào.",
      "whyItFails": "Mỗi y thuộc về một x thông qua đường thẳng. Với y = x + 3, x = 2 cho y = 5 và x = −1 cho y = 2. Vì vậy, (2, 2) không nằm trên đồ thị nào. Các giá trị y không thể hoán đổi cho nhau.",
      "correction": "Thế từng x riêng biệt. Viết mũi tên từ x đó đến y của nó. Sau đó kiểm tra mỗi cặp điểm hoàn chỉnh trong cả hai phương trình.",
      "contrast": {
        "wrong": "x = 2 hoặc −1. Vì vậy các điểm là (2, 2) và (−1, 5)",
        "right": "(2, 5) và (−1, 2), mỗi y được tạo ra bởi x tương ứng của nó"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Giải hệ y = x + 2 và y = x².",
      "hint": "Thế x + 2 vào y. Sắp xếp lại thành x² − x − 2 = 0, phân tích thành nhân tử, sau đó dùng đường thẳng để tìm mỗi y.",
      "answer": "(2, 4) và (−1, 1)",
      "feedback": {
        "correct": "x + 2 = x² cho x² − x − 2 = 0. Các nhân tử là (x − 2)(x + 1), nên x = 2 hoặc x = −1. Đường thẳng cho y = 4 và y = 1. Cả hai điểm đều thỏa mãn y = x².",
        "incorrect": "Chuyển mọi số hạng sang một vế: x² − x − 2 = 0. Các nhân tử là (x − 2)(x + 1). Sau đó thế mỗi x vào đường thẳng để tìm y của nó."
      }
    },
    {
      "id": "p2",
      "prompt": "Giải hệ y = 2x và y = x² + 1. Có bao nhiêu giao điểm?",
      "hint": "Thế 2x vào y. Sắp xếp lại thành x² − 2x + 1 = 0 và nhận ra bình phương hoàn hảo.",
      "answer": "Một giao điểm tại (1, 2), vì (x − 1)² = 0 có nghiệm kép.",
      "feedback": {
        "correct": "2x = x² + 1 cho x² − 2x + 1 = 0. Đó là (x − 1)², nên x = 1 và y = 2. Biệt thức bằng không, nên đường thẳng chạm tại một điểm.",
        "incorrect": "Phương trình bậc hai là x² − 2x + 1 = 0, đó là (x − 1)². Nghiệm kép cho một điểm, không phải hai: (1, 2)."
      }
    },
    {
      "id": "p3",
      "prompt": "Giải hệ y = x + 4 và y = x² + 2.",
      "hint": "Thế x + 4 vào y. Sắp xếp lại, sau đó phân tích thành nhân tử phương trình bậc hai bạn có.",
      "answer": "(2, 6) và (−1, 3)",
      "feedback": {
        "correct": "x + 4 = x² + 2 cho x² − x − 2 = 0, nên x = 2 hoặc x = −1. Đường thẳng cho y = 6 và y = 3. Cả hai cặp đều thỏa mãn đường cong.",
        "incorrect": "Tập hợp về một vế: x² − x − 2 = 0. Các nhân tử là (x − 2)(x + 1). Thế mỗi x vào y = x + 4 để tìm y của nó."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Giải y = x + 6 và y = x².",
      "modelAnswer": "(3, 9) và (−2, 4)",
      "marking": [
        "Thay x + 6 vào y và biến đổi thành x² − x − 6 = 0.",
        "Phân tích thành nhân tử thành (x − 3)(x + 2) = 0 và tìm được x = 3 hoặc x = −2.",
        "Sử dụng đường thẳng để tìm y = 9 và y = 4, đồng thời kiểm tra cả hai điểm trong đường cong."
      ],
      "check": {
        "accepted": [
          "(3, 9) và (−2, 4)",
          "(3,9),(-2,4)",
          "x = 3, y = 9; x = −2, y = 4",
          "(3, 9) and (−2, 4)"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một người học giải y = 2x − 1 và y = x² − 2x + 3 và nhận được (x − 2)² = 0. Hãy giải thích điều này cho họ biết về các đồ thị. Nêu điểm giao nhau. Hãy nói lý do tại sao “chỉ một nghiệm” không có nghĩa là đã mất đi đáp án.",
      "modelAnswer": "Phương trình (x − 2)² = 0 có một nghiệm kép tại x = 2, vì vậy biệt thức bằng 0 và đường thẳng tiếp xúc với parabol. Đường thẳng cho y = 2(2) − 1 = 3, vì vậy chỉ có một giao điểm là (2, 3). Phương trình bậc hai có hai nghiệm bằng nhau, x = 2 và x = 2, mô tả cùng một điểm; không có điểm thứ hai riêng biệt nào tồn tại, vì vậy không có gì bị mất đi. Biệt thức dương sẽ cho hai giá trị x phân biệt và hai điểm, trong khi biệt thức âm sẽ không cho điểm thực nào.",
      "marking": [
        "Giải thích nghiệm kép là trường hợp tiếp tuyến hoặc trường hợp biệt thức bằng 0.",
        "Tìm được điểm (2, 3) bằng cách thay x = 2 vào đường thẳng.",
        "Giải thích rằng hai nghiệm bằng nhau trùng nhau, nên một điểm là câu trả lời đầy đủ.",
        "Đối chiếu điều này với các trường hợp biệt thức dương và âm."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Một người học tìm thấy x = 1 và x = 4 cho y = x + 1 và y = x² − 4x + 5, sau đó viết các nghiệm là (1, 1) và (4, 4). Hãy sửa lại các cặp và giải thích lỗi sai.",
      "modelAnswer": "(1, 2) và (4, 5). Các giá trị y phải đến từ việc thay mỗi x vào cùng một đường thẳng: 1 + 1 = 2 và 4 + 1 = 5. Người học đã sử dụng mỗi x làm y của chính nó, đó không phải là quy tắc của đường thẳng.",
      "marking": [
        "Sửa cả hai điểm thành (1, 2) và (4, 5).",
        "Giải thích rằng tọa độ y thu được từ đường thẳng cho x đó, không phải chép từ x."
      ],
      "check": {
        "accepted": [
          "(1, 2) và (4, 5). Các giá trị y phải đến từ việc thay mỗi x vào cùng một đường thẳng: 1 + 1 = 2 và 4 + 1 = 5. Người học đã sử dụng mỗi x làm y của chính nó, đó không phải là quy tắc của đường thẳng.",
          "(1, 2) và (4, 5)",
          "(1,2),(4,5)",
          "x = 1, y = 2; x = 4, y = 5",
          "(1, 2) and (4, 5). The y-values must come from substituting each x into the same line: 1 + 1 = 2 and 4 + 1 = 5. The learner used each x as its own y, which is not the line's rule.",
          "(1, 2) and (4, 5)"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Doanh thu của một xưởng nhỏ từ việc bán n sản phẩm là R = 12n − n² bảng, và chi phí là C = 2n + 9 bảng. Tìm các giá trị hòa vốn của n bằng cách giải R = C. Giải thích ý nghĩa của hai nghiệm. Nêu nơi xưởng tạo ra lợi nhuận.",
      "whyItTransfers": "Người học phải nhận ra rằng hòa vốn có nghĩa là hai biểu thức bằng nhau, thay biểu thức này vào biểu thức kia, giải phương trình bậc hai trong ngữ cảnh, và sau đó diễn giải cả hai nghiệm thay vì tự động chấp nhận chúng. Khoảng lợi nhuận đòi hỏi phải đọc dấu của phương trình bậc hai giữa các nghiệm của nó, đây là một câu hỏi khác với việc tìm nghiệm. Ngữ cảnh cũng làm cho trường hợp có hai giao điểm trở nên ý nghĩa: một điểm hòa vốn có thể là tiếp tuyến, và không có điểm thực nào có nghĩa là xưởng không bao giờ bù đắp được chi phí.",
      "answer": "Đặt 12n − n² = 2n + 9. Sắp xếp lại ta được n² − 10n + 9 = 0, vì vậy (n − 1)(n − 9) = 0 và n = 1 hoặc n = 9. Tại n = 1, R = 11 và C = 11; tại n = 9, R = 27 và C = 27. Xưởng hòa vốn tại 1 sản phẩm và tại 9 sản phẩm. Giữa chúng, đối với 1 < n < 9, doanh thu lớn hơn chi phí, vì vậy xưởng tạo ra lợi nhuận; ngoài khoảng đó xưởng bị lỗ. Cả hai nghiệm đều chấp nhận được vì số lượng sản phẩm nguyên có thể là 1 hoặc 9.",
      "marking": [
        "Đặt các biểu thức doanh thu và chi phí bằng nhau và sắp xếp lại thành n² − 10n + 9 = 0.",
        "Phân tích hoặc giải phương trình bậc hai để có n = 1 và n = 9.",
        "Kiểm tra cả hai giá trị hòa vốn trong R và C.",
        "Giải thích rằng lợi nhuận xảy ra giữa các nghiệm, không phải tại các nghiệm, và nêu 1 < n < 9."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Giải y = x và y = x².",
      "answer": "x = x² cho x² − x = x(x − 1) = 0, vì vậy x = 0 hoặc x = 1. Các điểm là (0, 0) và (1, 1). Chia cho x sẽ làm mất gốc tọa độ.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Không cần giải, y = x + 5 và y = x² + 1 có bao nhiêu giao điểm thực? Giải thích bằng cách sử dụng biệt thức.",
      "answer": "Phép thay thế cho x² − x − 4 = 0. Biệt thức của nó là 1 + 16 = 17, là số dương, vì vậy có hai giao điểm thực phân biệt.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Giải thích tại sao một đường thẳng và một đường bậc hai không thể có ba giao điểm.",
      "answer": "Thay đường thẳng vào đường bậc hai tạo ra một phương trình bậc hai với một ẩn số. Phương trình bậc hai có tối đa hai nghiệm thực, và mỗi giao điểm cho một trong những nghiệm đó, vì vậy có tối đa hai giao điểm.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bạn có thể thay đường thẳng vào phương trình bậc hai và sắp xếp lại thành phương trình bậc hai theo x không?",
    "Bạn có thể tìm cả hai nghiệm của phương trình bậc hai thu được mà không làm mất nghiệm nào không?",
    "Bạn có thể biến mỗi giá trị x thành một cặp tọa độ riêng bằng đường thẳng không?",
    "Bạn có thể kiểm tra từng giao điểm trong cả hai phương trình gốc không?",
    "Bạn có thể sử dụng biệt thức để quyết định xem có hai, một hay không có giao điểm nào không?",
    "Bạn có thể diễn giải các giao điểm và các nghiệm bị loại trong ngữ cảnh của một đồ thị hoặc mô hình không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi phương trình được đọc như một câu riêng biệt, phép thay thế được thông báo là “thay y bằng x cộng ba”, và mỗi giao điểm được đọc như một cặp tọa độ với hai giá trị của nó được nêu tên."
    },
    {
      "need": "dyslexia",
      "alternative": "Việc sắp xếp lại được trình bày mỗi phép tính một dòng, với phép tính được đặt tên giữa các dòng, để việc nhóm các số hạng và phân tích nhân tử không bị ẩn bên trong một khối ký hiệu dày đặc."
    },
    {
      "need": "colour-vision",
      "alternative": "Đường thẳng và đường cong trong đồ thị được phân biệt bằng phương trình và nhãn của chúng cũng như bằng màu sắc, và số lượng giao điểm được nêu trong văn bản bên cạnh hình vẽ."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các câu trả lời đều được nhập bằng văn bản. Không cần kéo đường, nhấp vào giao điểm hoặc thao tác với đồ thị."
    },
    {
      "need": "cognitive",
      "alternative": "Ba trường hợp được trình bày như một cấu trúc lặp lại: thay thế, sắp xếp lại, phân biệt, giải, cặp, kiểm tra. Sáu bước tương tự được sử dụng trong mỗi ví dụ đã giải."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessment and the workshop break-even transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for simultaneous equations with one linear and one quadratic equation.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Đội ngũ chương trình giảng dạy OpenMind",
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

export const VIETNAMESE_TITLE = "Phương trình đồng thời với phương trình bậc hai";
