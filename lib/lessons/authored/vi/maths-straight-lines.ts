import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Đường thẳng và hệ số góc
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "straight-lines",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán GCSE, đại số và đồ thị: đồ thị đường thẳng, hệ số góc, tung độ gốc, phương trình đường thẳng, đường song song và vuông góc, tốc độ thay đổi",
    "level": "THCS đến GCSE",
    "note": "Phạm vi được trích dẫn dựa trên nội dung chủ đề toán học GCSE đã được công bố. Tất cả các giải thích, ví dụ, thực hành, đánh giá và so sánh thuế quan đều là bản gốc. Không có văn bản đặc tả hoặc câu hỏi kiểm tra nào được sao chép."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tìm hệ số góc của một đường thẳng từ phương trình của nó hoặc từ hai điểm. Nói những gì hệ số góc đo.",
      "evidence": "Người học tìm hệ số góc thông qua (2, 5) và (6, 13) dưới dạng 2, cho thấy sự phân chia của sự thay đổi trong y cho sự thay đổi của x và nói rằng y tăng hai đơn vị cho mỗi một đơn vị."
    },
    {
      "statement": "Gọi tên hệ số góc và tung độ gốc trong y = mx + c. Phân biệt tung độ gốc với giao điểm với trục hoành.",
      "evidence": "Đối với y = 3x − 4, người học nói rằng hệ số góc là 3 và đường thẳng cắt trục tung tại −4, và giải 3x − 4 = 0 để thấy rằng nó cắt trục hoành tại 4/3."
    },
    {
      "statement": "Tìm phương trình đường thẳng đi qua hai điểm. Tìm nó từ một điểm và một hệ số góc nhất định.",
      "evidence": "Người học tìm phương trình thông qua (1, 3) và (4, 9) dưới dạng y = 2x + 1 và kiểm tra xem cả hai điểm có thỏa mãn phương trình hay không."
    },
    {
      "statement": "Tìm các hệ số góc song song và vuông góc. Sử dụng chúng để giải một bài toán hình học hoặc mô hình hóa đơn giản.",
      "evidence": "Người học nói rằng một đường vuông góc với y = 2x + 1 có hệ số góc −1/2 và sử dụng hai phương trình chi phí để tìm ra nơi nào một mức thuế trở nên rẻ hơn."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "coordinates",
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Điểm (4, −2) có ý nghĩa gì trên lưới tọa độ?",
        "answer": "Đó là bốn đơn vị ở bên phải của gốc tọa độ. Nó giảm hai đơn vị. Tọa độ đầu tiên là ngang qua. Thứ hai là lên và xuống. Dấu trừ đặt điểm ở dưới trục phẳng.",
        "targets": [
          "coordinates"
        ]
      },
      {
        "id": "d2",
        "question": "Giải 3x − 5 = 10. Hiển thị từng hoạt động nghịch đảo.",
        "answer": "Thêm 5 vào cả hai bên. Sau đó là 3x = 15. Chia cả hai vế cho 3. Sau đó là x = 5. Mỗi bước giữ cho hai bên bằng nhau.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Trục hoành Ox khác với trục tung Oy như thế nào?",
        "answer": "Trục hoành Ox là trục số phẳng. Mọi điểm trên đó đều có y = 0. Trục tung Oy là trục số thẳng đứng. Mọi điểm trên đó đều có x = 0. Điểm A trên trục hoành Ox có tung độ bằng 0. Điểm A trên trục tung Oy có hoành độ bằng 0.",
        "targets": [
          "coordinates"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Taxi tính phí £3 khi xuất phát và £2 cho mỗi km. Giá vé cho d km là 3 + 2d. Một km có giá £5. Hai giá £7. Ba giá £9. Những điểm đó nằm trên một đường thẳng. £3 là nơi dòng bắt đầu tại d = 0. £2 là tốc độ tăng thêm của mỗi km. Mọi phương trình đường thẳng đều chứa hai sự kiện này. Tình hình không nhất thiết phải là một chiếc taxi.",
    "why": "Biểu đồ là một bản ghi ngắn về mối quan hệ. Phương trình là quy tắc đã tạo ra nó. Người học chỉ vẽ đồ thị điểm mới có thể mô tả đường thẳng. Người học đó không thể nói tại sao đường thẳng lại cắt ở đó. Người học đó không thể nói được nơi hai đường gặp nhau. Giữ hệ số góc và tung độ gốc cách xa nhau. Dòng khi đó có hai mặt số. Một là thay đổi hệ số góc. Người kia nâng hoặc hạ dây mà không làm nghiêng nó. Sử dụng sự phân chia đó để so sánh tỉ lệ. Sử dụng nó để lập mô hình chi phí. Sử dụng nó để đọc một biểu đồ trong khoa học."
  },
  "explanation": [
    {
      "heading": "Hệ số góc là một tỉ lệ, không phải là độ nghiêng mà bạn đoán bằng mắt",
      "paragraphs": [
        "Hệ số góc đo tốc độ leo lên của đường. Đó là sự thay đổi trong y chia cho sự thay đổi trong x. Mọi người cũng gọi nó là tăng hơn chạy. Lấy điểm (2, 5) và (6, 13). Sự thay đổi của y là 13 − 5 = 8. Sự thay đổi của x là 6 − 2 = 4. Vậy hệ số góc là 8 ÷ 4 = 2. Đường thẳng tăng lên hai đơn vị cho mỗi một đơn vị phải.",
        "Thứ tự của phép trừ có vấn đề. Hãy lấy điểm đầu tiên trước tiên trong cả hai sự khác biệt. Sau đó, câu trả lời sẽ khớp với câu trả lời ở điểm thứ hai trước tiên. Chỉ đảo ngược một điểm khác biệt và dấu sẽ bị đảo ngược. Đường A từ trái sang phải có hệ số góc âm. Đường phẳng có hệ số góc bằng 0. Độ chạy ngang của một đường thẳng đứng bằng 0. Vì vậy không thể viết hệ số góc của nó. Đường thẳng đứng không phải là hàm của x. Bạn không thể viết nó dưới dạng y = mx + c.",
        "Hệ số góc là một tỉ lệ, vì vậy đơn vị của nó đến từ các trục. Biểu đồ khoảng cách-thời gian có mét trên một trục và giây trên trục kia. Hệ số góc của nó được tính bằng mét trên giây. Biểu đồ chi phí-số lượng có hệ số góc tính bằng pound cho mỗi mặt hàng. Hệ số góc không có đơn vị của nó sẽ che giấu những gì đường này tuyên bố về tình hình thực tế."
      ]
    },
    {
      "heading": "Tung độ gốc cho biết nơi đường cắt trục tung, không phải trục hoành",
      "paragraphs": [
        "Đặt x = 0 vào y = mx + c. Giá trị bạn nhận được là c. Vậy đường thẳng cắt trục thẳng đứng tại (0, c). Lấy y = 3x − 4. Đường thẳng cắt trục thẳng đứng tại −4. Việc vượt qua khác là một câu hỏi khác. Đó là nơi y = 0. Giải 3x − 4 = 0 và bạn nhận được x = 4/3. Hai giao điểm thường là các số khác nhau. Gọi cả hai là c là một nguồn lỗi đáng tin cậy.",
        "Giá trị m là hệ số góc. Đó là số đứng trước x. Thêm 1 vào các thay đổi x và y bằng m. m dương làm cho đường đi lên. m âm làm cho đường đi xuống. Thay đổi c và cả đường thẳng dịch lên hoặc xuống. Hệ số góc của nó không thay đổi. Thay đổi m và đường nghiêng về điểm giao nhau của nó. Hai đường thẳng có cùng m và một c khác nhau thì song song. Họ leo lên với tốc độ như nhau và không bao giờ gặp nhau. Nếu m và c đều giống nhau thì hai phương trình mô tả một đường thẳng. Sau đó mọi điểm đều được chia sẻ. Cặp đó trùng nhau chứ không song song.",
        "Đường phẳng có phương trình y = c. Điều đó cũng giống như y = 0x + c. Hệ số góc của nó bằng 0 vì y không thay đổi. Một đường thẳng đứng có phương trình x = a. Nó không có hệ số góc theo nghĩa y = mx + c. Hệ số góc của nó không xác định, không vô hạn. Giữ hai trường hợp đặc biệt này ngoài. Sau đó, bạn sẽ không sử dụng một công thức mà nó không hoạt động."
      ]
    },
    {
      "heading": "Hai điểm xác định đường thẳng, và một điểm cộng với hệ số góc cũng vậy",
      "paragraphs": [
        "Tìm hệ số góc đầu tiên. Sau đó đặt nó vào y = mx + c với một trong hai điểm. Đưa một điểm vào có nghĩa là thay thế nó. Lấy (1, 3) và (4, 9). Hệ số góc là (9 − 3) ÷ (4 − 1) = 2. Đặt x = 1 và y = 3 vào y = 2x + c. Sau đó là 3 = 2 + c, vậy là c = 1. Phương trình là y = 2x + 1. Kiểm tra điểm còn lại: 2 × 4 + 1 = 9.",
        "Đôi khi bạn biết một điểm và hệ số góc. Khi đó chỉ có tung độ gốc là không xác định. Vẽ một đường có hệ số góc −3 xuyên qua (2, 7). Nó thỏa mãn 7 = −3 × 2 + c. Vậy c = 13 và phương trình là y = −3x + 13. Một trong hai điểm hoạt động theo cùng một cách. Nếu hai điểm cho hai giá trị c thì hệ số góc sai.",
        "Các đường song song có chung một hệ số góc. Họ leo lên với tốc độ như nhau. Các đường vuông góc có hệ số góc nhân với −1. Vậy đường thẳng vuông góc với y = 2x + 1 có hệ số góc −1/2. Điểm trừ biến việc leo lên thành một cú ngã. Đối ứng biến góc một góc vuông. Đường này không chỉ trở nên ít dốc hơn. Đây là một thực tế về hình học. Đó không phải là một quy tắc để tự mình ghi nhớ."
      ]
    },
    {
      "heading": "Biểu đồ là một so sánh bạn có thể đọc",
      "paragraphs": [
        "Bạn có thể so sánh hai dòng bằng phương trình của chúng. Một mức thuế là 5 + 0,2d. Một cái khác là 2 + 0,5d. Chi phí đầu tiên nhiều hơn để bắt đầu và ít hơn trên mỗi km. Đặt chúng bằng nhau: 5 + 0,2d = 2 + 0,5d. Sau đó là 3 = 0,3d và d = 10. Tại km 10, hai mức thuế có giá như nhau. Dưới 10 km thứ hai rẻ hơn. Trên 10 km đầu tiên rẻ hơn. Điểm giao nhau trả lời một câu hỏi thực sự. Nó không chỉ là một tọa độ.",
        "Bạn đọc đồ thị khoa học theo cách tương tự. Trên đồ thị khoảng cách-thời gian, hệ số góc là tốc độ. Phần phẳng có nghĩa là vật đứng yên. Trên đồ thị vận tốc-thời gian, hệ số góc là gia tốc. Khu vực bên dưới nó là sự dịch chuyển. Phương trình đường thẳng nối hình ảnh với số lượng. Vì vậy, hãy đọc hệ số góc và giao điểm với đơn vị và ý nghĩa của chúng.",
        "Biểu đồ có thể đánh lừa bạn nếu bạn không đọc các trục. Đường dốc có thể có hệ số góc nhỏ. Điều đó xảy ra khi cân thẳng đứng bị đè bẹp. Đường nhìn phẳng có thể có hệ số góc lớn. Điều đó xảy ra khi quy mô phẳng bị kéo dài. Những con số trên các trục là một phần của bằng chứng. Phương trình không phụ thuộc vào bản vẽ. Vì vậy hãy tin tưởng vào phương trình khi cả hai không đồng ý."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "x và y là các số, không có đơn vị. Phương trình y = 2x + 1 cho biết hệ số góc là 2 và tung độ gốc là 1, nên đường đi qua (0, 1).",
      "notation": "y = 2x + 1 · hệ số góc 2 · tung độ gốc 1 · đi qua (0, 1)",
      "caption": "Đường tăng 2 đơn vị theo chiều đứng cho mỗi 1 đơn vị theo chiều ngang. Nó cắt trục đứng tại 1; giải 2x + 1 = 0 được x = −1/2.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "x",
          "yLabel": "y",
          "xMin": -1,
          "xMax": 4,
          "yMin": -1,
          "yMax": 8,
          "points": [
            {
              "x": 0,
              "y": 1
            },
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 2,
              "y": 5
            },
            {
              "x": 3,
              "y": 7
            }
          ],
          "line": {
            "gradient": 2,
            "intercept": 1
          }
        },
        "caption": "Đường thẳng y = 2x + 1 có hệ số góc 2 và tung độ gốc 1; khi x tăng 1 thì y tăng 2."
      }
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "Hai điểm (1, 3) và (4, 9) lệch nhau 6 theo chiều đứng và 3 theo chiều ngang. Hình cho biết hệ số góc bằng 6 ÷ 3 = 2, vì tăng chia chạy.",
      "notation": "các điểm (1, 3) và (4, 9) · tăng 6 · chạy 3 · hệ số góc 6 ÷ 3 = 2",
      "caption": "Tam giác tăng chạy không làm đổi đường thẳng, nó chỉ giúp thấy phép chia. Sáu chia ba bằng hai, cùng hệ số góc với hai chia một."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x và y là số, không có đơn vị. Với y=2x+1, đường cho biết hệ số góc vuông góc là −1/2 vì đổi dấu và lật ngược 2 thành 1/2, và 2×(−1/2)=−1.",
      "notation": "y = 2x + 1 · hệ số góc vuông góc = −1/2 · 2 × (−1/2) = −1",
      "caption": "Đường vuông góc giảm nửa đơn vị theo chiều đứng cho mỗi đơn vị sang phải. Cần cả dấu trừ lẫn việc lật ngược 2 thành 1/2; chỉ đổi một thứ thì không vuông góc."
    },
    {
      "id": "r4",
      "kind": "maths.expression",
      "body": "d là khoảng cách tính bằng km. Phương trình cho biết hai chi phí bằng nhau khi 5 + 0,2d = 2 + 0,5d, giải ra 3 = 0,3d nên d = 10.",
      "notation": "5 + 0,2d = 2 + 0,5d → 3 = 0,3d → d = 10",
      "caption": "Tại 10 km, hai mức giá bằng nhau. Mỗi vế là một cách tính chi phí; điểm gặp là khoảng cách mà hai cách tính cho cùng kết quả."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tìm phương trình đường thẳng đi qua (1, 3) và (4, 9).",
      "steps": [
        {
          "move": "Tìm hệ số góc. Sau đó (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.",
          "why": "Hệ số góc là sự thay đổi trong y chia cho sự thay đổi trong x. Sử dụng các điểm theo cùng thứ tự trong cả hai điểm khác biệt."
        },
        {
          "move": "Đặt hệ số góc và một điểm vào y = 2x + c. Lấy (1, 3): 3 = 2 × 1 + c, vậy c = 1.",
          "why": "Điểm nằm trên đường thẳng nên tọa độ của nó phải phù hợp với phương trình. Đặt chúng vào và chỉ có tung độ gốc là không xác định."
        },
        {
          "move": "Viết y = 2x + 1. Kiểm tra điểm còn lại: 2 × 4 + 1 = 9.",
          "why": "Bạn đã không sử dụng điểm thứ hai để tìm c. Vì vậy, đây là một kiểm tra độc lập rằng phương trình có nằm trên cùng một đường thẳng hay không."
        }
      ],
      "answer": "y = 2x + 1"
    },
    {
      "id": "w2",
      "prompt": "Đối với đường thẳng y = −3x + 12, hãy nêu hệ số góc và cả hai điểm giao cắt. Nói nơi đường đi qua mỗi trục.",
      "steps": [
        {
          "move": "Đọc hệ số góc từ số đứng trước x. Hệ số góc là −3.",
          "why": "Trong y = mx + c số nhân x là hệ số góc. Dấu trừ được tính. Nó có nghĩa là dòng rơi từ trái sang phải."
        },
        {
          "move": "Giao điểm y là 12. Vậy đường thẳng cắt trục thẳng đứng tại (0, 12).",
          "why": "Hằng số là giá trị của y khi x bằng 0. Đó chính xác là giao điểm trên trục thẳng đứng."
        },
        {
          "move": "Giải −3x + 12 = 0. Sau đó là −3x = −12 và x = 4. Đường thẳng cắt trục phẳng tại (4, 0).",
          "why": "Điểm giao nhau trên trục phẳng là nơi y bằng 0. Bạn phải giải quyết nó. Bạn không thể đọc nó từ hằng số."
        }
      ],
      "answer": "hệ số góc −3; tung độ gốc (0, 12); giao điểm với trục Ox (4, 0)"
    },
    {
      "id": "w3",
      "prompt": "Hợp đồng điện thoại có giá £12 một tháng cộng với £0,10 mỗi gigabyte. thứ hai có giá £20 một tháng mà không tính phí dữ liệu. Viết chi phí hàng tháng cho g gigabyte. Nói khi hợp đồng đầu tiên rẻ hơn.",
      "steps": [
        {
          "move": "Viết chi phí đầu tiên là 12 + 0,10g. Viết số thứ hai là 20.",
          "why": "Phí hàng tháng là đánh chặn. Phí trên mỗi gigabyte là hệ số góc. Hợp đồng thứ hai có hệ số góc bằng 0. Chi phí của nó không thay đổi theo dữ liệu."
        },
        {
          "move": "Đặt chúng bằng nhau: 12 + 0,10g = 20. Sau đó là 0,10g = 8 và g = 80.",
          "why": "Điểm ngang nhau là việc sử dụng khi cả hai chi phí đều như nhau. Đó là ranh giới giữa cái này rẻ hơn và cái kia rẻ hơn."
        },
        {
          "move": "Kiểm tra 50, dưới 80. Cái đầu tiên có giá 17 và cái thứ hai có giá 20. Vì vậy, cái đầu tiên rẻ hơn dưới gigabyte 80. Trên 80, chi phí đầu tiên cao hơn.",
          "why": "Kiểm tra hai bên đường giao nhau cho thấy bên nào rẻ hơn. Việc chỉ kiểm tra việc vượt biển không cho bạn biết điều đó."
        }
      ],
      "answer": "Đầu tiên: 12 + 0,10g. Thứ hai: 20. Cái đầu tiên rẻ hơn cho g dưới 80 gigabyte."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Hệ số góc được chạy chia cho mức tăng.",
      "whyItFails": "Đảo ngược phép chia sẽ lật mọi hệ số góc. Đường dốc sau đó được báo cáo là nông. Dòng xuyên qua (0, 0) và (2, 6) tăng sáu trên hai. Vậy hệ số góc của nó là 3. Chạy chia cho tăng sẽ cho 1/3. Điều đó mô tả một đường nông hơn nhiều. Sự thay đổi thẳng đứng phải được đặt lên hàng đầu. Hệ số góc đo lường sự thay đổi của y đối với một đơn vị của x.",
      "correction": "Viết tăng hơn chạy. Sau đó đặt hai điểm khác biệt vào. Kiểm tra bằng một bước. Di chuyển sang phải một đơn vị. y nên thay đổi theo hệ số góc. Đường A leo sáu trên hai leo ba trên một.",
      "contrast": {
        "wrong": "hệ số góc qua (0, 0) và (2, 6) là 2 ÷ 6 = 1/3",
        "right": "hệ số góc qua (0, 0) và (2, 6) là 6 ÷ 2 = 3"
      }
    },
    {
      "id": "m2",
      "belief": "Số c trong y = mx + c là hoành độ giao điểm với trục Ox.",
      "whyItFails": "Hằng số c là giá trị của y khi x = 0. Vậy đó là giao điểm trên trục thẳng đứng. Lấy y = 2x + 4. Đường thẳng cắt trục thẳng đứng tại 4 chứ không phải trục phẳng. Giao điểm trục phẳng là nơi y = 0. Điều đó giải quyết thành x = −2. Hoán đổi cả hai và giao điểm nằm trên trục sai. Thế thì mọi bản phác thảo đều sai.",
      "correction": "Đặt x = 0 vào để tìm giao điểm y. Đặt y = 0 vào để tìm giao điểm x. Hai câu hỏi đưa ra các phương trình khác nhau và thường là các con số khác nhau.",
      "contrast": {
        "wrong": "y = 2x + 4 cắt trục hoành tại 4",
        "right": "y = 2x + 4 cắt trục tung tại 4 và trục hoành tại −2"
      }
    },
    {
      "id": "m3",
      "belief": "Đường vuông góc có hệ số góc nghịch đảo và dấu không đổi.",
      "whyItFails": "đối ứng một mình giữ cho dòng leo lên. Nó sẽ rơi. Khi đó góc không phải là góc vuông. Hệ số góc của các đường vuông góc nhân với −1. Bạn cần sự đối ứng và thay đổi dấu hiệu. Đường A vuông góc với y = 3x có hệ số góc −1/3 chứ không phải 1/3.",
      "correction": "Lật hệ số góc và thay đổi dấu hiệu của nó. Sau đó kiểm tra tích: 3 × (−1/3) = −1. Nếu tích không phải là −1 thì các đường thẳng không vuông góc.",
      "contrast": {
        "wrong": "một đường thẳng vuông góc với y = 3x có hệ số góc 1/3",
        "right": "một đường thẳng vuông góc với y = 3x có hệ số góc −1/3, vì 3 × (−1/3) = −1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tìm hệ số góc của đường thẳng đi qua (2, 1) và (5, 10).",
      "hint": "Trừ tung độ và hoành độ theo cùng một thứ tự, sau đó chia thay đổi của y cho thay đổi của x.",
      "answer": "3, bởi vì (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3.",
      "feedback": {
        "correct": "Sự thay đổi theo chiều dọc là 9 và sự thay đổi theo chiều ngang là 3, do đó, đường thẳng tăng lên ba đơn vị cho mỗi đơn vị ngang.",
        "incorrect": "Sự thay đổi trong y là 10 − 1 = 9, không phải 5 − 2 = 3. Chia 9 cho 3 để có hệ số góc 3; đảo ngược phép chia sẽ cho 1/3."
      }
    },
    {
      "id": "p2",
      "prompt": "Nêu rõ hệ số góc và giao điểm y của y = −4x + 7.",
      "hint": "So sánh phương trình với y = mx + c. Dấu thuộc hệ số của x.",
      "answer": "hệ số góc −4; tung độ gốc 7",
      "feedback": {
        "correct": "Hệ số của x là −4, do đó đường thẳng có bốn đơn vị cho mỗi đơn vị ngang và hằng số 7 là giá trị tại x = 0.",
        "incorrect": "Hệ số góc là toàn bộ hệ số −4, không phải 4. Giao điểm y là hằng số 7, là giá trị khi x = 0."
      }
    },
    {
      "id": "p3",
      "prompt": "Tìm phương trình đường thẳng đi qua (2, 11) với hệ số góc 3.",
      "hint": "Thay thế x = 2 và y = 11 thành y = 3x + c, sau đó giải ra c.",
      "answer": "y = 3x + 5",
      "feedback": {
        "correct": "11 = 3 × 2 + c cho c = 5, và kiểm tra điểm sẽ cho 3 × 2 + 5 = 11.",
        "incorrect": "Điểm phải thỏa mãn phương trình: 11 = 6 + c, do đó c = 5. Phương trình là y = 3x + 5, không phải y = 3x + 11."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tìm hệ số góc của đường thẳng đi qua (−1, 4) và (3, 12).",
      "modelAnswer": "2",
      "marking": [
        "Trừ tọa độ theo thứ tự nhất quán: 12 − 4 = 8 và 3 − (−1) = 4.",
        "Chia sự thay đổi của y cho sự thay đổi của x để thu được 2."
      ],
      "check": {
        "accepted": [
          "2",
          "2/1"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Đường A có phương trình y = 4x − 8. Người học cho biết điểm giao điểm với trục Ox của nó là −8. Giải thích tại sao điều này là sai. Tìm giao điểm x đúng. Nêu rõ tung độ gốc.",
      "modelAnswer": "Hằng số −8 là giao điểm y. Đó là giá trị của y khi x = 0. Vậy đường thẳng cắt trục thẳng đứng tại (0, −8). Giao điểm x là nơi y = 0. Giải 4x − 8 = 0. Sau đó là 4x = 8 và x = 2. Đường thẳng cắt trục phẳng tại (2, 0). Người học đọc hằng số là đánh chặn sai. Hai lần chặn trả lời các câu hỏi khác nhau. Chúng thường là những điểm khác nhau.",
      "marking": [
        "Xác định −8 là giao điểm y và giải thích rằng đó là giá trị tại x = 0.",
        "Giải đúng 4x − 8 = 0 để thu được x = 2.",
        "Nói cả hai đều chặn dưới dạng tọa độ hoặc phân biệt rõ ràng các trục."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Đường A song song với y = −2x + 5 và đi qua (1, 1). Tìm phương trình của nó.",
      "modelAnswer": "y = −2x + 3",
      "marking": [
        "Sử dụng cùng một hệ số góc −2 vì các đường song song có chung hệ số góc.",
        "Thay thế (1, 1) để tìm 3 đánh chặn và kiểm tra điểm."
      ],
      "check": {
        "accepted": [
          "y = −2x + 3",
          "y=-2x+3",
          "y = -2x + 3"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Biểu đồ hiển thị đường y = 2x − 1. Nêu rõ hệ số góc và giao điểm y của nó. Tìm điểm giao điểm với trục Ox của nó. Cho biết hệ số góc có ý nghĩa gì đối với mỗi đơn vị 1 bổ sung của x.",
      "modelAnswer": "Phương trình có dạng y = mx + c. Vì vậy, hệ số góc là 2 và giao điểm y là (0, −1). Giao điểm x là nơi y = 0. Sau đó 0 = 2x − 1 cho x = 0,5. Đường cắt tại (0,5, 0). Hệ số góc của 2 có nghĩa là y tăng lên 2 khi x tăng lên 1. Dòng leo lên nhanh gấp đôi khi nó di chuyển sang phải.",
      "marking": [
        "Đọc hệ số góc dưới dạng 2 và giao điểm y dưới dạng (0, −1).",
        "Giải 2x − 1 = 0 để tìm điểm giao điểm với trục Ox 0,5.",
        "Giải thích hệ số góc là sự thay đổi của +2 trong y đối với mỗi +1 trong x."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Khoảng cách của người đi xe đạp từ nhà sau t giờ được mô hình hóa bởi d = 18t + 5. Người đi xe đạp thứ hai xuất phát 20 km từ nhà và đi về nhà với tốc độ 12 km một giờ, vì vậy khoảng cách của họ là d = 20 − 12t. Tìm thời gian và địa điểm họ gặp nhau. Giải thích ý nghĩa của hệ số góc ở đây.",
      "whyItTransfers": "Người học phải giải thích hai phương trình như những hành trình, nhận ra rằng một hệ số góc là dương và một hệ số góc âm, giải giao điểm, sau đó dịch tọa độ trở lại thời gian và khoảng cách. Đại số là sự so sánh giống nhau của hai đường thẳng, nhưng các dấu hiệu và ý nghĩa vật lý đòi hỏi một quyết định mà chỉ một bản phác thảo thôi thì không thể cung cấp được.",
      "answer": "Đặt 18t + 5 = 20 − 12t. Sau đó là 30t = 15, do đó t = 0,5 giờ hoặc 30 phút. Thay thế để tìm d = 18 × 0,5 + 5 = 14 km từ nhà. Hệ số góc +18 của người đi xe đạp đầu tiên có nghĩa là khoảng cách từ nhà tăng lên 18 km mỗi giờ. Hệ số góc thứ hai −12 có nghĩa là khoảng cách từ nhà giảm 12 km mỗi giờ do người đi xe đạp đang đi về phía nhà. Hệ số góc có dấu ngược nhau vì khoảng cách thay đổi theo hướng ngược nhau.",
      "marking": [
        "Đặt hai biểu thức khoảng cách bằng nhau và giải tìm t.",
        "Thay thế thời gian trở lại vào một trong hai phương trình để có được khoảng cách gặp nhau.",
        "Giải thích hệ số góc dương khi di chuyển ra xa và hệ số góc âm khi di chuyển về nhà, với đơn vị km/h.",
        "Cho biết thời gian họp là 0,5 giờ hoặc 30 phút và khoảng cách là 14 km."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Nêu rõ hệ số góc và giao điểm y của y = 5x − 2.",
      "answer": "hệ số góc 5; y-chặn −2, tại điểm (0, −2).",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tìm hệ số góc của đường thẳng đi qua (0, 4) và (3, 10).",
      "answer": "2, bởi vì (10 − 4) ÷ (3 − 0) = 6 ÷ 3 = 2.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hệ số góc của đường thẳng vuông góc với y = −1/2 x + 7 là bao nhiêu?",
      "answer": "2. Nghịch đảo âm của −1/2 là 2 và tích của chúng là −1.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Đường thẳng là giá trị bắt đầu cộng với tốc độ không đổi. Đó là y = mx + c. Ở đây m là hệ số góc. c là tung độ gốc.",
    "Hệ số góc là sự thay đổi trong y chia cho sự thay đổi trong x. Nó là một tỉ lệ nên nó mang đơn vị của các trục.",
    "Giao điểm y là giá trị tại x = 0. Tìm giao điểm x bằng cách giải y = 0. Nó thường là một điểm khác.",
    "Hai điểm cố định một đường thẳng. Tìm hệ số góc đầu tiên. Sau đó đặt một điểm vào để tìm giao điểm.",
    "Các đường song song có chung một hệ số góc. Hệ số góc vuông góc nhân với −1. Hai đường thẳng giao nhau tại đó phương trình của chúng có cùng y."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi dòng được mô tả bằng phương trình, hệ số góc của nó và cả hai đều giao nhau bằng các từ, vì vậy biểu đồ không phải là nguồn duy nhất của mối quan hệ."
    },
    {
      "need": "low-vision",
      "alternative": "Sự tăng và giảm được biểu thị bằng sự khác biệt về số lượng trước khi chia và phương trình được đặt trong cùng một văn bản lớn như văn xuôi chứ không phải dưới dạng một hình ảnh nhỏ."
    },
    {
      "need": "colour-vision",
      "alternative": "Hai dòng trong so sánh được phân biệt bằng phương trình và nhãn hiệu cũng như bằng bất kỳ phong cách trực quan nào, do đó, mức giá rẻ hơn có thể được xác định mà không cần dựa vào màu sắc."
    },
    {
      "need": "motor",
      "alternative": "Người học gõ hệ số góc và phương trình; không cần kéo điểm hoặc vẽ đường."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Được viết cho OpenMind.",
      "reproduction": "none",
      "note": "Tất cả văn bản giảng dạy, ví dụ, luyện tập, đánh giá và bài chuyển giao hai người đi xe đạp do OpenMind biên soạn."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Phạm vi được trích dẫn theo nội dung môn Toán GCSE đã công bố cho đồ thị đường thẳng.",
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
      "translator": "OpenMind research-based Vietnamese draft; machine-translated draft awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
