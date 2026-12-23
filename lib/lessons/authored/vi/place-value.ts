import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Giá trị theo vị trí
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "place-value",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán GCSE, số: giá trị theo vị trí và hệ thống số",
    "level": "Tiểu học đến THCS",
    "note": "Mục tiêu được diễn đạt dựa trên nội dung chủ đề được xuất bản; không có văn bản đặc tả nào được sao chép."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Đọc giá trị của một chữ số từ cột của nó. So sánh hai số theo cột cao nhất khác nhau chứ không phải theo độ dài.",
      "evidence": "Cho 3.040 và 3.400, người học nói 3.400 lớn hơn vì chữ số hàng trăm là 4 chứ không phải 0, và không so sánh 3040 với 3400 theo từng chữ số từ bên trái như thể các chữ số này là độc lập."
    },
    {
      "statement": "Viết số ở dạng khai triển. Xây dựng lại nó từ các bộ phận của nó.",
      "evidence": "Người học viết 3.040 là 3.000 + 40 và giải thích rằng số 0 trong cột hàng trăm giữ cho cột đó trống thay vì không thêm gì."
    },
    {
      "statement": "Giải thích tại sao di chuyển một chữ số sang trái một vị trí sẽ nhân giá trị của nó với mười.",
      "evidence": "Người học nói rằng mỗi cột gấp 10 lần cột bên phải của nó, vì vậy cùng một chữ số ở cột tiếp theo có giá trị gấp 10 lần số đó."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [],
    "check": [
      {
        "id": "d1",
        "question": "Hãy tin tưởng vào 8 từng người một. Điều gì xảy ra sau 9?",
        "answer": "Mười: số mười đơn vị được viết là 1 ở cột tiếp theo. Nếu việc đếm đến mười không an toàn, hãy đếm to mười nhịp trước khi bắt đầu bài học.",
        "targets": []
      },
      {
        "id": "d2",
        "question": "Cái nào hơn, 7 hay 2?",
        "answer": "Bảy. Nếu việc so sánh số lượng có một chữ số không an toàn, hãy đặt bảy bộ đếm bên cạnh hai và ghép chúng từng cái một; năm chưa từng có cho thấy rằng bảy là nhiều hơn.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Người bán hàng đọc to bảng giá: bốn mươi lăm, không phải bốn và năm. Hai chữ số có hình dạng giống nhau trên thẻ. Chỉ có vị trí của họ mới biến chúng thành một mức giá.",
    "why": "Các số được viết không phải là một danh sách các chữ số. Mỗi vị trí là một cột có giá trị cố định. Chữ số trong đó cho biết cột đó có bao nhiêu. Quy tắc đó cho phép mười ký hiệu viết bất kỳ số nào. Nó cũng cho phép cùng một chữ số có giá trị bốn hoặc bốn trăm. Hai lần kiểm tra mở đầu không phải là một bài kiểm tra. Nếu đếm đến mười không an toàn thì hãy làm cầu ngắn trước. Nếu so sánh hai nhóm nhỏ không an toàn, hãy thực hiện cầu nối đó trước. Sau đó quay lại với lời giải thích đầu tiên. Không có gì sau này phụ thuộc vào tốc độ. Nó phụ thuộc vào việc đếm một nhóm và cho biết nhóm nào lớn hơn."
  },
  "explanation": [
    {
      "heading": "Mỗi cột có giá trị riêng",
      "paragraphs": [
        "Lấy số bốn trăm năm mươi hai. Chữ số 4 không đại diện cho số bốn. Nó là viết tắt của bốn trăm, vì đó là cột của nó. 5 là viết tắt của năm chục, tức là năm mươi. 2 là viết tắt của hai cái, tức là hai. Cộng ba lượng lại với nhau và bạn sẽ có được số đó. Đó là lý do tại sao cùng một chữ số thay đổi giá trị khi nó di chuyển. Chữ số viết là số đếm của một cái gì đó. Cột cho bạn biết những gì đang được tính. Các cột được đặt ra trước khi bất kỳ chữ số nào xuất hiện. Không có gì về chính chữ số quyết định chúng. Đó là lý do tại sao mười điểm có thể viết bao nhiêu tùy thích. 7 được xếp ở hàng chục và đếm được bảy mươi. Hình dạng đó ở hàng nghìn có số lượng là bảy nghìn. Những người học quên điều này thường đọc từng chữ số một. Họ nói bốn, năm, hai thay vì bốn trăm năm mươi hai. Đọc theo cột sẽ khắc phục được thói quen đó. Chỉ vào mỗi cột và nêu giá trị của nó trước khi nói số nguyên.",
        "Việc phân vùng sẽ chia một số thành các số lượng cột đó. Bốn trăm linh năm chia thành bốn trăm lẻ năm đơn vị. Viết nó là 400 + 5 và bạn đã hiển thị giá trị vị trí. Xây dựng lại nó bằng cách thêm các phần lại với nhau. Điều đó mang lại cho 405 một lần nữa. Cột 0 của không thêm gì vào tổng, vì vậy mọi người thường bỏ nó ở đó. Bỏ nó ra khỏi số viết là một vấn đề khác. Tổng có thể bỏ qua một cột trống; con số không thể."
      ]
    },
    {
      "heading": "Mỗi cột là mười cột bên phải",
      "paragraphs": [
        "Nhóm mười số một và bạn đã làm được một mười. Nhóm mười chục và bạn có một trăm. Nhóm mười trăm và bạn có một nghìn. Vì vậy, mỗi cột có giá trị bằng mười bản sao của hàng xóm bên phải của nó. Trượt một chữ số sang trái một cột và giá trị của nó sẽ lớn hơn gấp mười lần. Trượt nó sang phải một cột và giá trị của nó chia cho mười. Chữ số vẫn giữ nguyên hình dạng trong suốt. Chỉ có địa chỉ của nó thay đổi. Quy tắc này giúp việc vận chuyển có hiệu quả khi một cột vượt qua số chín.",
        "Ở bên phải dấu thập phân quy tắc đảo ngược. Mỗi cột mới có một phần mười cột trước đó. Vì vậy, 5 ngay sau điểm được tính là năm phần mười. Nó không đếm được năm cái. Điểm là điểm đánh dấu giữa hai cột lân cận. Nó không phải là một bức tường giữa hai con số riêng biệt. Số như 3,5 là một hàng cột. Phần nguyên và phần thập phân thuộc cùng một số. Đó là lý do tại sao 3,50 và 3,5 đặt tên giống nhau. Số 0 ở cuối không thêm giá trị ở đó, mặc dù nó có ở nơi khác."
      ]
    },
    {
      "heading": "zero giữ một cột mở",
      "paragraphs": [
        "Bây giờ hãy nhìn vào ba nghìn bốn mươi. số 0 nằm ở vị trí hàng trăm. Cột đó không chứa gì cả. Tuy nhiên, số 0 không chỉ là sự vắng mặt. Nó giữ các chữ số khác ở đúng vị trí của chúng. Xóa số 0 đó và mọi chữ số ở bên trái của nó sẽ dịch chuyển sang phải. Ba nghìn bốn mươi sẽ biến thành ba trăm lẻ bốn. Đó là một lượng rất khác nhau. Ý tưởng này giả sử bạn đọc các chữ số từ trái sang phải trong các cột cố định. Số 0 là một phần giữ chỗ và nó hoạt động thực sự. Số không có số này là số mới. Nó không bao giờ là dạng rút gọn của dạng cũ.",
        "Một cái bẫy khác là niềm tin rằng nhiều chữ số hơn có nghĩa là lượng lớn hơn. Chín trăm chín mươi chín có ba chữ số. Một nghìn có bốn, và nó lớn hơn. Bây giờ hãy thử làm ngược lại với số ngắn hơn. Chín mươi chín ngắn hơn một trăm và nhỏ hơn. Chỉ riêng chiều dài không bao giờ giải quyết được sự so sánh. Tìm cột bên trái không trống. So sánh các chữ số ở đó đầu tiên. Chỉ khi chúng khớp nhau thì bạn mới bước sang cột tiếp theo. Cột đơn đó có giá trị cao hơn tất cả các cột bên phải của nó cộng lại. Vì vậy, nó giải quyết hầu hết các so sánh ngay lập tức."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Số 452 tách thành 400, 50 và 2 theo giá trị từng cột. Đẳng thức cho biết 4 trăm, 5 chục và 2 đơn vị cộng lại bằng 452.",
      "notation": "452 = 400 + 50 + 2",
      "caption": "Chữ số 4 chỉ 4 trăm, chữ số 5 chỉ 5 chục, chữ số 2 chỉ 2 đơn vị. Cộng ba phần này lại ta được 452."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Mô hình cơ số mười biểu thị 452 bằng 4 trăm, 5 chục và 2 đơn vị. Hình cho biết mỗi cột có giá trị gấp mười lần cột bên phải.",
      "notation": "4 trăm + 5 chục + 2 đơn vị",
      "caption": "Mười khối đơn vị gộp thành một thanh mười. Mười thanh gộp thành một tấm trăm. Vì vậy mỗi cột có giá trị gấp mười lần cột bên phải."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Hai số 3.040 và 3.400 có bốn chữ số giống nhau nhưng khác vị trí cột. Trục số cho biết 3.400 nằm xa hơn về bên phải, nên 3.400 lớn hơn.",
      "notation": "3.040 — 3.400",
      "caption": "Trong 3.040, chữ số hàng trăm là 0. Trong 3.400, chữ số hàng trăm là 4. Cột cao nhất khác nhau quyết định số nào lớn hơn.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 3000,
          "max": 3500,
          "ticks": [
            {
              "value": 3000,
              "label": "3.000"
            },
            {
              "value": 3500,
              "label": "3.500"
            }
          ],
          "marks": [
            {
              "value": 3040,
              "label": "3.040"
            },
            {
              "value": 3400,
              "label": "3.400"
            }
          ]
        },
        "caption": "3.040 nằm ngay sau 3.000. 3.400 cách 3.000 đó bốn trăm về phía bên phải. Cả hai số đều có bốn chữ số. Đếm các chữ số không thể quyết định cái nào lớn hơn. Cột hàng trăm thì có. Bốn mươi so với bốn trăm là sự khác biệt tạo nên họ."
      }
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cái nào lớn hơn, 452 hay 425? Giải thích câu trả lời của bạn.",
      "steps": [
        {
          "move": "Hãy xếp hai số theo cột. Đừng làm theo thứ tự của các chữ số.",
          "why": "So sánh từ trái sang phải chỉ hoạt động khi các cột thẳng hàng. Viết một số dưới số kia. Đặt những cái dưới những cái đó. Sau đó, mỗi chữ số đối diện với chữ số trong cùng một cột."
        },
        {
          "move": "So sánh cột cao nhất trước. Cả hai đều có hàng trăm 4. Vì vậy, hàng trăm người không quyết định nó.",
          "why": "Cột cao nhất khác nhau sẽ giải quyết việc so sánh. Nó có giá trị hơn tất cả các cột bên dưới nó. Hàng trăm bằng nhau có nghĩa là bạn di chuyển sang phải một cột."
        },
        {
          "move": "So sánh hàng chục. Năm chục chống lại hai chục. Vậy 452 lớn hơn.",
          "why": "Năm mươi là hơn hai mươi. Cột hàng đơn vị không thể tạo nên sự khác biệt bằng ba mươi. Vì vậy, 452 đánh bại 425, mặc dù các chữ số sau lại cho thấy điều ngược lại."
        }
      ],
      "answer": "452 lớn hơn, vì hàng chục của 5 lớn hơn hàng chục của 2"
    },
    {
      "id": "w2",
      "prompt": "Viết 3.040 ở dạng khai triển. Nói xem số 0 đang làm gì.",
      "steps": [
        {
          "move": "Đọc lần lượt từng cột. Có 3 hàng nghìn, 0 hàng trăm, 4 hàng chục và 0.",
          "why": "Biểu mẫu mở rộng hoạt động theo từng cột từ bên trái. Đọc các chữ số theo thứ tự. Điều đó giữ cho các cột không bị trượt. Trượt là lỗi mà bước này ngăn ngừa."
        },
        {
          "move": "Chỉ viết những số khác 0: 3.000 + 40.",
          "why": "Hàng trăm không thêm gì vào tổng. Vì vậy, hãy loại bỏ chúng khỏi phần bổ sung. Bỏ chúng ra khỏi số viết và bạn lại mắc một lỗi khác."
        },
        {
          "move": "Giữ nguyên số 0 ở số ban đầu: 3.040. Nó giữ cột hàng trăm mở giữa 3 và 4.",
          "why": "Nếu không có số 0 đó thì các chữ số sẽ dịch chuyển sang phải. Con số ghi là ba trăm lẻ bốn. Số 0 thực hiện một công việc. Nó không đại diện cho một lượng."
        }
      ],
      "answer": "3.040 = 3.000 + 40 và số 0 giữ cột hàng trăm mở"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Số dài hơn luôn là số lớn hơn.",
      "whyItFails": "Chiều dài đếm cột. Cột có thể trống hoặc nhỏ. Chín trăm chín mươi chín có ba chữ số. Một ngàn có bốn. Tuy nhiên, một nghìn thì lớn hơn. Độ dài bỏ qua giá trị của mỗi cột.",
      "correction": "So sánh cột ngoài cùng bên trái không trống. Nó nặng hơn mọi cột bên phải của nó. Vì vậy, nó quyết định trước khi bạn đọc bất kỳ chữ số nào khác.",
      "contrast": {
        "wrong": "999 lớn hơn 1.000 vì nó có nhiều chữ số hơn",
        "right": "1.000 lớn hơn vì cột cao nhất của nó là hàng nghìn"
      }
    },
    {
      "id": "m2",
      "belief": "số 0 không thêm gì cả nên có thể bỏ nó ra khỏi một số.",
      "whyItFails": "Số 0 không có giá trị riêng của nó. Nhưng nó giữ một cột mở. Loại bỏ nó và mỗi chữ số ở bên phải của nó sẽ trượt sang trái một cột. Khi đó mỗi chữ số có giá trị khác. Ba nghìn bốn mươi trở thành ba trăm lẻ bốn.",
      "correction": "Đọc số 0 như một hướng dẫn về cột. Nó không phải là một lượng. Nó bảo cột này trống. Nó không nói rằng bạn có thể xóa cột.",
      "contrast": {
        "wrong": "3.040 = 340",
        "right": "3.040 = 3.000 + 40, với cột hàng trăm trống"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Chữ số 7 có giá trị bao nhiêu trong 5.720?",
      "hint": "Đặt tên cho cột 7 nằm trong đó trước khi bạn nói giá trị của nó.",
      "answer": "Bảy trăm, vì nó nằm ở cột hàng trăm",
      "feedback": {
        "correct": "Bạn đã đặt tên cho cột trước tiên, điều này tạo nên giá trị theo sau.",
        "incorrect": "7 không có giá trị bằng bảy. Đếm các cột từ bên phải: hàng đơn vị, hàng chục, hàng trăm."
      }
    },
    {
      "id": "p2",
      "prompt": "Viết 6.005 ở dạng khai triển.",
      "hint": "Có hai cột trống. Đặt tên cho mỗi cột trước khi bạn thêm bất kỳ thứ gì.",
      "answer": "6.000 + 5",
      "feedback": {
        "correct": "Sáu nghìn lẻ năm đơn vị, với hàng trăm và hàng chục cột trống.",
        "incorrect": "Kiểm tra các cột: 6 theo hàng nghìn, 0 hàng trăm, 0 hàng chục, 5 đơn vị."
      }
    },
    {
      "id": "p3",
      "prompt": "Cái nào lớn hơn, 4.099 hay 4.100? Nói cột nào quyết định nó.",
      "hint": "Hàng nghìn bằng nhau. Di chuyển một cột sang phải và so sánh lại.",
      "answer": "4.100 lớn hơn; cột hàng trăm quyết định nó",
      "feedback": {
        "correct": "Cả hai số đều có bốn nghìn. 4.099 không có hàng trăm và 4.100 có một trăm, do đó cột hàng trăm quyết định.",
        "incorrect": "So sánh từng cột từ bên trái, không phải từng chữ số trong số."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Viết 3.040 dưới dạng một số.",
      "modelAnswer": "3040",
      "marking": [
        "Viết bốn chữ số, có cùng cột với 3.040.",
        "Giữ số 0 giữa 3 và 4, do đó 4 vẫn ở cột hàng chục thay vì trượt vào hàng trăm."
      ],
      "check": {
        "accepted": [
          "3040",
          "3.040",
          "3 040",
          "3,040"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Người học cho biết 999 lớn hơn 1.000 vì nó có ba chữ số được điền và 1.000 chỉ có một. Hãy giải thích điều gì sai trong cách lập luận đó.",
      "modelAnswer": "Đếm các chữ số đã điền sẽ so sánh các cột như thể chúng đều có giá trị như nhau. Các cột không bằng nhau: 1 trong 1.000 có giá trị một nghìn, nhiều hơn 999's chín trăm, chín chục và chín đơn vị cộng lại. Cột không trống ngoài cùng bên trái quyết định việc so sánh.",
      "marking": [
        "Nói rằng các cột có giá trị khác nhau chứ không phải tất cả đều được đếm giống nhau.",
        "Xác định cột hàng nghìn lớn hơn hàng trăm, hàng chục và hàng đơn vị cộng lại.",
        "Kết luận 1.000 lớn hơn, phù hợp với lý luận."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Trong 452, 5 được di chuyển sang trái một vị trí. Nêu giá trị mới của nó. Giải thích tại sao giá trị lại thay đổi bởi yếu tố đó.",
      "modelAnswer": "Nó trở thành 500 chứ không phải 50. 5 di chuyển từ cột hàng chục sang cột hàng trăm. Mỗi cột gấp mười lần cột bên phải, do đó, cùng một chữ số ở cột tiếp theo bên trái có giá trị gấp mười lần: năm chục trở thành năm trăm.",
      "marking": [
        "Cung cấp 500, không phải 50 hay 5.",
        "Giải thích sự thay đổi là sự chuyển từ cột hàng chục sang cột hàng trăm.",
        "Nêu mối quan hệ mười-một giữa các cột liền kề."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Cái nào lớn hơn, 6.084 hay 6.408? Giải thích bằng cách gọi tên cột cao nhất khác nhau chứ không phải bằng cách đếm chữ số.",
      "modelAnswer": "6.408 lớn hơn. Cả hai số đều có 6 hàng nghìn nên cột hàng nghìn không quyết định điều đó. Các chữ số hàng trăm khác nhau: 4 hàng trăm so với hàng trăm 0 và 400 nhiều hơn 80 + 4. Do đó, cột có độ chênh lệch cao nhất làm cho 6.408 lớn hơn.",
      "marking": [
        "Căn chỉnh các số theo cột và ghi chú rằng hàng nghìn bằng nhau.",
        "Xác định cột hàng trăm là cột cao nhất khác biệt.",
        "Kết luận 6.408 và loại trừ lý do đếm chữ số."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Máy tính tiền hiển thị 1.050 và biên lai in 1.500. Khách hàng của cho biết biên nhận chắc chắn sai vì cả hai số đều có bốn chữ số và hai chữ số đầu giống nhau. Sử dụng giá trị theo vị trí để nói cái nào lớn hơn. Giải thích tại sao chỉ riêng các chữ số không giải quyết được vấn đề.",
      "whyItTransfers": "Cài đặt là một biên lai chứ không phải một bảng tính và hai số khác nhau ở một cột rất dễ bỏ qua. Người học phải áp dụng quy tắc cột vào một bài so sánh thực tế thay vì làm bài tập viết.",
      "answer": "1.500 lớn hơn vì chữ số hàng trăm là 5 chứ không phải 0. Cả hai đều có 1 nghìn nên quyết định chuyển sang cột hàng trăm.",
      "marking": [
        "Căn chỉnh các số theo cột.",
        "Xác định cột hàng trăm là cột khác.",
        "Kết luận rằng 1.500 lớn hơn, đề cập đến cột hơn là số chữ số."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Chữ số 8 có giá trị bao nhiêu trong 2.806?",
      "answer": "Tám trăm, vì nó nằm ở cột hàng trăm.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Viết bốn nghìn lẻ sáu bằng chữ số.",
      "answer": "4.006, với hàng trăm và hàng chục cột trống.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Viết ba mươi nghìn bốn trăm lẻ bảy bằng chữ số và cho biết giá trị 3 của nó.",
      "answer": "30.407. 3 nằm ở cột mười nghìn nên nó có giá trị ba mươi nghìn; số 0 giữ cột hàng nghìn mở và 4 là bốn trăm.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Giá trị của chữ số xuất phát từ cột của nó. Các cột chạy sang trái và phải từ những cột đó.",
    "Mỗi cột có giá trị bằng mười cột bên phải. Chữ số di chuyển sang trái có giá trị gấp mười lần.",
    "zero giữ một cột mở. Loại bỏ nó và các chữ số trượt. Sau đó, số lượng thay đổi."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Tiêu đề cột được thông báo trước các chữ số bên dưới chúng, do đó, chữ số và cột của nó được nghe cùng nhau chứ không phải là một dãy ký hiệu."
    },
    {
      "need": "dyslexia",
      "alternative": "Các số dài được nhóm theo cột với khoảng cách hiển thị và dạng mở rộng được viết một cột trên mỗi dòng."
    },
    {
      "need": "colour-vision",
      "alternative": "Các khối cơ sở mười được phân biệt bằng hình dạng và số lượng in, không bao giờ chỉ bằng màu sắc."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Được viết cho OpenMind.",
      "reproduction": "none",
      "note": "Tất cả phần giải thích, ví dụ, bài luyện tập và đánh giá trong bài học này do OpenMind biên soạn."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Phạm vi được trích dẫn theo nội dung môn Toán GCSE đã công bố cho phần số.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Đội ngũ chương trình giảng dạy OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-04",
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
