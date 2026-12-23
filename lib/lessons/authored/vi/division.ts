import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "division",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán học GCSE, số học: phép chia, số dư và phương pháp tính viết",
    "level": "Cấp độ 2 đến Cấp độ 3",
    "note": "Mục tiêu được diễn đạt dựa trên nội dung môn học đã công bố; không có văn bản đặc tả nào được sao chép lại."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Chia một số nguyên cho một số có một chữ số bằng phương pháp tính viết, chuyển số dư giữa các hàng.",
      "evidence": "Người học tính ra 156 chia cho 4 được 39 và chuyển số dư từ hàng trăm sang hàng chục thay vì bỏ qua nó."
    },
    {
      "statement": "Phân biệt phép chia đều (chia sẻ) với phép chia nhóm (chia phần), và cho biết bài toán đố đang yêu cầu đọc theo cách nào.",
      "evidence": "Người học trả lời 'có bao nhiêu nhóm 4 vừa vặn trong 156' và 'mỗi phần lớn bao nhiêu khi 156 được chia thành 4 phần' với cùng một phép tính chia, đồng thời giải thích tại sao cách đọc làm thay đổi ý nghĩa của số dư."
    },
    {
      "statement": "Cho biết khi nào thương lớn hơn số bị chia, và kiểm tra phép chia bằng phép nhân.",
      "evidence": "Người học nói rằng chia cho một nửa sẽ làm gấp đôi con số đó, vì vậy 47 chia cho 0.5 bằng 94, và kiểm tra phép chia bằng cách nhân kết quả với số chia."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "multiplication",
      "subtraction"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Trong số 156, chữ số 5 có giá trị là bao nhiêu?",
        "answer": "Năm mươi, vì nó nằm ở hàng chục.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Ý nghĩa của việc đổi một chục lấy mười đơn vị là gì?",
        "answer": "Lượng giá trị vẫn giữ nguyên trong khi hình thức thay đổi, do đó một chục trở thành mười đơn vị.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "4 nhân với 39 bằng bao nhiêu?",
        "answer": "156. Phép kiểm tra phép chia nhân thương với số chia, vì vậy tích này được mặc định. Nếu chưa chắc chắn, hãy tách 39 thành 30 và 9: bốn lần ba mươi là 120 và bốn lần chín là 36, tổng cộng là 156.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "d4",
        "question": "15 trừ 12 bằng bao nhiêu?",
        "answer": "3. Phương pháp tính viết trừ phần được chia từ mỗi hàng để tìm số dư. Nếu chưa chắc chắn, hãy lấy mười hai viên đếm ra khỏi mười lăm và đếm phần còn lại trước khi trả về.",
        "targets": [
          "subtraction"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một huấn luyện viên có 156 cầu thủ và bốn chiếc xe buýt nhỏ có cùng kích thước. Một câu hỏi đặt ra là có bao nhiêu cầu thủ vừa trong mỗi xe buýt. Một câu hỏi khác hỏi có thể tạo ra bao nhiêu nhóm bốn cầu thủ. Cả hai đều dùng 156 ÷ 4, nhưng câu trả lời mô tả điều gì?",
    "why": "Phép chia đảo ngược phép nhân, vì vậy nhân kết quả với số chia sẽ kiểm tra lại công việc. Chia sẻ và nhóm là hai cách đọc của cùng một phép tính, và chúng mang lại cho số dư những ý nghĩa khác nhau. Phương pháp tính viết chia từ bên trái và chuyển từng số dư sang cột tiếp theo thành mười đơn vị."
  },
  "explanation": [
    {
      "heading": "Hai cách đọc, một phép tính",
      "paragraphs": [
        "Chia đều có nghĩa là chia một số lượng thành một số phần bằng nhau được định sẵn. Bạn đã biết số phần và bạn muốn tìm kích thước của từng phần. Chia nhóm hoạt động theo chiều ngược lại. Bạn đã biết kích thước của mỗi nhóm và bạn muốn tìm số lượng nhóm. Cả hai đều là phép tính chia và đều sử dụng chung một phép tính. Cả hai cách đọc đều được dạy song song vì lý do này. Với 156 người chơi và 4 xe buýt nhỏ, việc chia đều trả lời rằng có 39 người chơi mỗi xe buýt nhỏ. Chia nhóm đặt ra một câu hỏi khác: những người chơi đó sẽ tạo ra bao nhiêu nhóm gồm 4 người chơi? Phép tính đều là 156 ÷ 4 trong cả hai trường hợp. Ý nghĩa mà đáp án mô tả là không giống nhau.",
        "Phần dư làm cho sự khác biệt trở nên rõ ràng hơn. Giả sử có 13 chiếc kẹo được chia cho 4 trẻ em. Mỗi trẻ em nhận được 3 chiếc kẹo và còn thừa 1 chiếc kẹo. Chia đều để lại một chiếc kẹo không thể chia đều mà không cần cắt nó. Bây giờ, hãy đóng gói cùng số kẹo đó vào các túi gồm 4 chiếc. Bạn đóng được 3 túi và còn lại 1 chiếc kẹo. Ở đây, phần còn lại là một chiếc túi chưa đầy. Chỉ có cách đọc mới cho bạn biết phần dư có ý nghĩa gì. Phép tính không bao giờ thay đổi giữa hai trường hợp này. Câu hỏi quyết định xem phần dư là một số lượng có thể sử dụng hay là một nhóm chưa hoàn thành."
      ],
      "taught": {
        "paragraphs": [
          "Chia sẻ là chia một số lượng thành một số phần bằng nhau đã biết và hỏi kích thước của mỗi phần. Nhóm lại là biết kích thước của mỗi nhóm và hỏi có thể tạo ra bao nhiêu nhóm. Cả hai đều dùng chung một phép tính. Mười ba chiếc kẹo được chia đều cho bốn trẻ em sử dụng phép tính 13 ÷ 4, và việc đóng gói chúng thành các nhóm bốn chiếc cũng sử dụng 13 ÷ 4.",
          "Số dư có ý nghĩa khác nhau trong mỗi cách hiểu. Trong chia sẻ, 13 ÷ 4 = 3 dư 1 nghĩa là mỗi trẻ nhận được 3 chiếc kẹo và còn dư 1 chiếc không thể chia đều mà không cần cắt nó ra. Trong nhóm lại, điều này có nghĩa là có thể tạo ra 3 nhóm đầy đủ gồm bốn chiếc và còn thừa 1 chiếc kẹo. Thương là kết quả của phép tính; các từ ngữ xung quanh cho biết thương đang đếm cái gì."
        ],
        "keyTerms": [
          "chia sẻ",
          "nhóm lại",
          "số dư",
          "thương"
        ],
        "question": "13 chiếc kẹo được chia đều cho 4 trẻ em. Số dư 1 có ý nghĩa gì?",
        "choices": [
          {
            "text": "Còn lại một chiếc kẹo không thể chia đều được",
            "correct": true,
            "why": "Chia sẻ cho mỗi trẻ 3 chiếc kẹo và dư 1 chiếc, chiếc kẹo đó không thể chia nhỏ mà không cần cắt ra."
          },
          {
            "text": "Mỗi trẻ nhận được 1 chiếc kẹo",
            "correct": false,
            "why": "Thương là 3 nghĩa là mỗi trẻ nhận được 3 chiếc kẹo. Số dư là phần còn lại."
          },
          {
            "text": "Có thêm 1 trẻ em nữa",
            "correct": false,
            "why": "Số lượng trẻ em được cố định là 4. Số dư đếm số kẹo, không phải số trẻ em."
          },
          {
            "text": "Kết quả là 1",
            "correct": false,
            "why": "Thương là 3 và dư 1. Một là số lượng còn dư, không phải phần kẹo mà mỗi trẻ nhận được."
          }
        ],
        "why": "Trong chia sẻ, số dư là phần còn thừa không thể tạo thành một phần bằng nhau khác.",
        "rule": "Chia sẻ hỏi kích thước của mỗi phần và nhóm lại hỏi số lượng nhóm; số dư có ý nghĩa khác nhau trong mỗi cách hiểu.",
        "formula": {
          "notation": "13 ÷ 4 = 3 dư 1\nchia sẻ: mỗi phần 3 chiếc, thừa 1 chiếc kẹo\nchia thành các nhóm 4: 3 nhóm đầy đủ, thừa 1 chiếc\n156 ÷ 4 = 39",
          "meaning": "Cùng một phép chia cho ra cùng một thương và số dư. Cách hiểu quyết định việc thương đếm kích thước phần chia hay số lượng nhóm.",
          "example": "156 người chơi xếp vào 4 xe buýt nhỏ cho ra 39 người chơi mỗi xe. Chia 156 người chơi thành các nhóm 4 người cho ra 39 nhóm 4 người."
        },
        "quickGo": {
          "prompt": "Một huấn luyện viên có 96 người chơi và xếp đầy các xe buýt chở được 24 người chơi mỗi xe. Đây là cách hiểu nào?",
          "choices": [
            {
              "text": "Nhóm lại, vì đã biết kích thước nhóm",
              "correct": true,
              "why": "Kích thước của mỗi nhóm được cố định là 24, và câu hỏi yêu cầu tìm số lượng nhóm hoặc xe buýt cần thiết."
            },
            {
              "text": "Chia sẻ, vì số lượng bị chia nhỏ",
              "correct": false,
              "why": "Chia sẻ có số lượng phần đã biết và hỏi kích thước của mỗi phần. Ở đây kích thước phần đã biết."
            },
            {
              "text": "Phép trừ, vì người chơi rời đi",
              "correct": false,
              "why": "Phép trừ lặp lại có thể mô phỏng nhóm lại, nhưng cách hiểu trực tiếp ở đây là phép chia cho một kích thước nhóm đã biết."
            },
            {
              "text": "Phép nhân, vì các nhóm bằng nhau",
              "correct": false,
              "why": "Phép nhân sẽ tính tổng từ một số lượng nhóm đã biết. Ở đây số lượng nhóm chưa được biết."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Phương pháp viết chia theo cột và cách mang phần dư sang cột kế tiếp",
      "paragraphs": [
        "Hãy làm phép chia 156 ÷ 4 bằng phương pháp viết theo cột. Bắt đầu từ cột hàng trăm. Một trăm không thể chia thành bốn trăm nguyên, nên đổi nó thành mười chục. Bây giờ bạn có mười lăm chục để chia. Mười lăm chục chia đều cho bốn được ba chục mỗi phần. Còn dư ba chục, nên mang chúng sang cột hàng đơn vị thành ba mươi đơn vị. Nếu bỏ quên một chục, kết quả sẽ nhỏ đi rất nhiều. Cộng thêm sáu đơn vị đã có ở đó, bạn được ba mươi sáu đơn vị. Ba mươi sáu đơn vị chia đều cho bốn được chín đơn vị mỗi phần. Mỗi phần được ba mươi chín.",
        "Mỗi bước đều giữ nguyên giá trị trong khi thay đổi cách viết. Phép cộng và phép trừ cũng dùng chính cách đổi đó. Phần dư ở một cột không bao giờ bị bỏ đi. Theo quy tắc giá trị theo vị trí, nó trở thành mười đơn vị ở cột kế tiếp bên dưới. Bỏ quên chữ số đó là lỗi phổ biến nhất trong cách làm này. Phương pháp viết theo cột giả định mỗi chữ số luôn nằm đúng cột giá trị theo vị trí của nó. Phương pháp này cũng giả định phần dư được tính lại ở cột bên dưới. Hãy kiểm tra kết quả bằng cách nhân nó với số chia. Nếu tích trả lại đúng số ban đầu, cách làm là đúng."
      ],
      "taught": {
        "paragraphs": [
          "Trong cách đặt tính, bắt đầu từ cột ngoài cùng bên trái. Với 156 ÷ 4, một trăm không chia được thành bốn trăm nguyên, nên đổi nó thành mười chục. Lúc này 15 chục được chia đều vào bốn nhóm. Mỗi nhóm được 3 chục, còn dư 3 chục. Em chuyển số dư xuống cột đơn vị thành 30 đơn vị; cộng với 6 đơn vị đã có sẵn để được 36 đơn vị. Chia 36 đơn vị vào bốn nhóm thì mỗi nhóm được 9, vậy thương là 39.",
          "Mỗi bước chỉ đổi dạng biểu diễn của số mà không làm thay đổi giá trị của nó. Số chia là 4, tức số phần bằng nhau. Bỏ đi số dư sẽ làm kết quả quá nhỏ, vì phần bị bỏ vẫn có giá trị. Kiểm tra bằng cách nhân: 39 × 4 = 156. Nếu tích ra đúng số bị chia 156 thì phép chia đúng."
        ],
        "keyTerms": [
          "cách đặt tính",
          "số dư",
          "chuyển số dư",
          "số chia"
        ],
        "question": "Trong 156 ÷ 4, sau khi chia 15 chục được 3 chục và còn dư 3 chục, 3 chục đó được xử lí thế nào?",
        "choices": [
          {
            "text": "Chúng trở thành 30 đơn vị và gộp với 6 đơn vị",
            "correct": true,
            "why": "Ba chục là 30 đơn vị. Cộng thêm 6 đơn vị được 36 đơn vị, chia đều vào bốn nhóm thì mỗi nhóm được 9."
          },
          {
            "text": "Chúng bị bỏ lại làm số dư",
            "correct": false,
            "why": "Bỏ chúng đi sẽ làm mất 30 trong giá trị và khiến thương quá nhỏ."
          },
          {
            "text": "Chúng được viết bên cạnh kết quả",
            "correct": false,
            "why": "Số dư ở một cột phải được chuyển sang cột kế tiếp, không phải để riêng bên cạnh kết quả."
          },
          {
            "text": "Chúng trở thành 3 đơn vị",
            "correct": false,
            "why": "Ba chục bằng 30 đơn vị, không phải 3 đơn vị. Giá trị theo vị trí cho biết mỗi chục bằng mười đơn vị."
          }
        ],
        "why": "Số dư 3 chục là 30 đơn vị, nên được gộp vào cột đơn vị trước khi chia tiếp.",
        "rule": "Trong phép chia đặt tính, hãy chuyển mọi số dư sang cột kế tiếp bên phải thành mười lần giá trị của nó, rồi kiểm tra bằng cách nhân thương với số chia.",
        "formula": {
          "notation": "156 ÷ 4:\n1 trăm = 10 chục; 10 + 5 = 15 chục\n15 chục ÷ 4 = 3 chục, dư 3 chục\n3 chục = 30 đơn vị; + 6 = 36 đơn vị\n36 ÷ 4 = 9\nthương: 39\nkiểm tra: 39 × 4 = 156",
          "meaning": "Mỗi cột được chia từ trái sang, và mọi số dư đều được đổi thành mười đơn vị của cột kế tiếp trước khi làm tiếp.",
          "example": "Với 96 ÷ 8, 9 chục ÷ 8 được 1 chục, còn dư 1 chục. Số dư đó thành 10 đơn vị, cộng với 6 được 16 đơn vị, và 16 ÷ 8 = 2. Thương là 12."
        },
        "quickGo": {
          "prompt": "Tính 85 ÷ 5.",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "8 chục ÷ 5 = 1 chục, còn dư 3 chục. Sau đó 30 đơn vị + 5 đơn vị = 35 đơn vị, và 35 ÷ 5 = 7, được 17."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Cách này chia riêng từng chữ số: 8 ÷ 5 và 5 ÷ 5. Nó bỏ qua 3 chục được chuyển sang."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Kiểm tra hàng đơn vị: 35 ÷ 5 = 7, không phải 6."
            },
            {
              "text": "15",
              "correct": false,
              "why": "Kiểm tra phép nhân: 15 × 5 = 75, không phải 85."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Phép chia không phải lúc nào cũng làm cho nhỏ đi",
      "paragraphs": [
        "Chia cho một số lớn hơn một sẽ làm cho số lượng nhỏ đi. Chia cho một số nhỏ hơn một lại làm cho nó lớn lên. Hãy hỏi xem 47 chứa được bao nhiêu nửa. Mỗi đơn vị nguyên chứa hai nửa, nên 47 đơn vị nguyên chứa 94 nửa. Thương 94 lớn hơn 47 ban đầu, và điều đó hoàn toàn đúng. Ngược lại, trừ đi một số dương luôn làm cho một số dương nhỏ đi. Phép chia phụ thuộc vào độ lớn của số chia. Hãy so sánh số chia với 1 trước khi quyết định sẽ chờ đợi kết quả lớn hơn hay nhỏ hơn. Thói quen đó biến một phỏng đoán thành một dự đoán mà em có thể kiểm chứng.",
        "Tiền cho thấy cách phần dư tiếp tục sang phần thập phân. Chia ba bảng Anh cho bốn người. Mỗi người nhận được bảy mươi lăm xu, chứ không phải ba bảng Anh. Các bảng Anh chuyển thành phần trăm, và cách viết phép tính tiếp tục vượt qua dấu phẩy thập phân. Hãy nhớ rằng chia cho 0.5 không giống với lấy một nửa. Lấy một nửa của 47 được 23.5, trong khi 47 ÷ 0.5 được 94. Một thương có dư thì chưa phải là số thập phân. Để kiểm tra bất kì phép chia nào, hãy nhân thương với số chia. Cộng thêm phần dư nếu có. Kết quả phải khôi phục lại số ban đầu."
      ],
      "taught": {
        "paragraphs": [
          "Chia cho một số lớn hơn 1 làm cho số lượng nhỏ đi. Chia cho một số nhỏ hơn 1 làm cho số lượng lớn lên, vì mỗi đơn vị nguyên chứa được nhiều hơn một số chia. Trong 47 ÷ 0.5, mỗi đơn vị nguyên chứa hai nửa, nên 47 chứa 94 nửa. Thương lớn hơn số bị chia 47, và điều đó đúng.",
          "Hãy so sánh số chia với 1 trước khi dự đoán độ lớn. Số dư chưa phải là số thập phân: 13 ÷ 4 = 3 dư 1 bằng 3.25 vì số dư 1 trở thành 10 phần mười, chia đều cho bốn được 2 phần mười, và 2 phần mười còn lại trở thành 20 phần trăm, chia đều cho bốn được 5 phần trăm. Kiểm tra phép chia bằng cách nhân thương với số chia (và cộng thêm số dư nếu có)."
        ],
        "keyTerms": [
          "thương",
          "số chia",
          "số bị chia",
          "số dư"
        ],
        "question": "47 ÷ 0.5 bằng bao nhiêu?",
        "choices": [
          {
            "text": "94",
            "correct": true,
            "why": "Mỗi đơn vị nguyên chứa hai nửa, nên 47 đơn vị nguyên chứa 47 × 2 = 94 nửa."
          },
          {
            "text": "23.5",
            "correct": false,
            "why": "Đáp số này là chia đôi 47. Chia cho 0.5 hỏi xem có bao nhiêu nửa chứa được, tức là ngược lại với chia đôi."
          },
          {
            "text": "47.5",
            "correct": false,
            "why": "Đáp số này cộng thêm 0.5 vào 47. Chia cho 0.5 là đếm số nửa, không phải cộng thêm một nửa."
          },
          {
            "text": "9.4",
            "correct": false,
            "why": "Đáp số này chia cho 5 thay vì 0.5. Chia cho 0.5 là nhân với 2, cho ra 94."
          }
        ],
        "why": "Chia cho 0.5 cũng giống như nhân với 2, vì mỗi đơn vị nguyên chứa hai nửa.",
        "rule": "Chia cho một số nhỏ hơn 1 cho ra một thương lớn hơn số bị chia; hãy so sánh số chia với 1 trước khi dự đoán.",
        "formula": {
          "notation": "47 ÷ 0.5 = 47 ÷ 1/2 = 47 × 2 = 94\nkiểm tra: 94 × 0.5 = 47\n13 ÷ 4 = 3 dư 1 = 3.25\n3 ÷ 4 = 0.75",
          "meaning": "Chia cho một nửa là nhân với số nghịch đảo của nó là 2. Số dư tiếp tục sang các hàng thập phân bằng cách mang mười đơn vị của hàng kế tiếp.",
          "example": "Ba bảng chia đều cho bốn người thì mỗi người được bảy mươi lăm xu, tức 0.75, không phải ba bảng. Số dư được mang sang hàng phần mười và hàng phần trăm."
        },
        "quickGo": {
          "prompt": "Không tính, 80 ÷ 0.4 lớn hơn hay nhỏ hơn 80?",
          "choices": [
            {
              "text": "Lớn hơn",
              "correct": true,
              "why": "Số chia 0.4 nhỏ hơn 1, nên mỗi đơn vị nguyên chứa được nhiều hơn một số chia. Thương lớn hơn 80."
            },
            {
              "text": "Nhỏ hơn",
              "correct": false,
              "why": "Phép chia chỉ làm số lượng nhỏ đi khi số chia lớn hơn 1. Ở đây 0.4 nhỏ hơn 1."
            },
            {
              "text": "Bằng nhau",
              "correct": false,
              "why": "Chia cho 0.4 làm thay đổi số lượng. Chỉ khi chia cho 1 thì số lượng mới giữ nguyên."
            },
            {
              "text": "Không thể quyết định nếu không tính",
              "correct": false,
              "why": "Hãy so sánh số chia 0.4 với 1: nhỏ hơn 1 nghĩa là thương lớn hơn."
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
      "body": "Phép tính cho biết 156 được chia đều thành bốn nhóm bằng nhau: mỗi nhóm được 39 và không có số dư. Cách đặt tính chia lần lượt chuyển số dư từ hàng trăm sang hàng chục.",
      "notation": "156 ÷ 4 = 39",
      "caption": "Một trăm đổi thành mười chục, gộp lại được mười lăm chục. Chia mười lăm chục thành bốn phần thì còn lại ba chục. Ba chục đổi thành ba mươi đơn vị và gộp với sáu đơn vị, thành ba mươi sáu đơn vị để chia đều thành bốn phần."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Hình chữ nhật gồm 156 ô vuông, được cắt thành bốn cột bằng nhau. Hình cho biết mỗi cột có ba mươi chín ô vuông.",
      "notation": "4 × 39 = 156",
      "caption": "Hình vẽ cho thấy mối liên hệ ngược. Bốn cột, mỗi cột ba mươi chín ô, tạo thành 156 ô mà phép chia bắt đầu từ đó. Phép chia và phép nhân cùng mô tả một hình chữ nhật theo hai hướng."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Trục số cho biết bốn bước nhảy bằng nhau, mỗi bước 39, đi từ 0 đến 156. Số chia là 4 và mỗi bước nhảy là 39, nên thương là 39.",
      "notation": "0 → 39 → 78 → 117 → 156",
      "caption": "Mỗi bước nhảy là một nhóm gồm ba mươi chín đơn vị. Bốn bước nhảy bằng nhau thì đến 156. Số bước nhảy là số chia 4, còn độ lớn mỗi bước nhảy là thương 39. Phép thử 4 × 39 = 156 dùng cả hai yếu tố đó."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tính 156 chia cho 4.",
      "steps": [
        {
          "move": "Bắt đầu từ hàng trăm. Một trăm không chia được cho bốn thành số trăm nguyên. Đổi một trăm thành mười chục.",
          "why": "Phép chia đều thực hiện từng hàng một, từ bên trái. Hàng nào không chia được thì phải đổi sang hàng kế tiếp, không được bỏ qua. Nếu bỏ qua sẽ âm thầm mất đi một trăm."
        },
        {
          "move": "Chia đều mười lăm chục thành bốn phần. Mỗi phần được ba chục. Còn lại ba chục.",
          "why": "Ba chục nhân bốn là mười hai chục. Còn dư ba chục. Số dư đó là chục, nên phải đổi trước khi sang hàng đơn vị."
        },
        {
          "move": "Đổi ba chục thành ba mươi đơn vị. Thêm sáu đơn vị. Chia đều ba mươi sáu đơn vị thành bốn phần, được chín.",
          "why": "Ba mươi sáu đơn vị chia đều thành bốn phần thì mỗi phần được chín. Đổi số dư giúp chữ số cuối cùng đúng, không bị hụt ba."
        },
        {
          "move": "Đáp án là 39. Thử lại bằng cách nhân 39 với 4, được 156.",
          "why": "Phép thử đưa ta trở lại số ban đầu. Mối liên hệ ngược bảo đảm điều đó khi các bước tính đúng."
        }
      ],
      "answer": "39"
    },
    {
      "id": "w2",
      "prompt": "Tính 47 chia cho 0.5 và giải thích vì sao đáp án lớn hơn 47.",
      "steps": [
        {
          "move": "Đọc phép chia theo nghĩa chia nhóm. 47 chứa được bao nhiêu nửa?",
          "why": "Cách hiểu chia nhóm cho thấy độ lớn của đáp án trước khi tính. Chia cho một nửa không phải là cắt 47 làm đôi."
        },
        {
          "move": "Mỗi một đơn vị có hai nửa. Vậy 47 đơn vị có 47 lần hai nửa.",
          "why": "Mối liên hệ giữa một đơn vị và các nửa của nó là chính xác. Không cần mượn thêm. Nhân với hai chính là phép tính đó viết theo cách khác."
        },
        {
          "move": "Đáp án là 94. Thử lại bằng cách nhân 94 với 0.5, được 47.",
          "why": "Phép thử đưa ta về số ban đầu. Nó cũng xác nhận chiều biến đổi: số chia nhỏ hơn một cho đáp án lớn hơn."
        }
      ],
      "answer": "94"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Phép chia luôn làm một số nhỏ đi. Vậy đáp án lớn hơn số ban đầu chắc chắn là sai.",
      "whyItFails": "Phép chia hỏi xem số chia chứa được bao nhiêu lần trong số lượng đã cho. Khi số chia nhỏ hơn một, mỗi một đơn vị chứa được nhiều hơn một lần số chia. Vì thế đáp án lớn hơn số lượng ban đầu. 47 chia cho 0.5 là 94, vì mỗi một đơn vị chứa hai nửa. Bác bỏ đáp án đó là bỏ đi một kết quả đúng.",
      "correction": "Hãy so sánh số chia với 1 trước khi dự đoán. Lớn hơn 1 thì đáp án nhỏ hơn. Nhỏ hơn 1 thì đáp án lớn hơn. Bằng 1 thì số không đổi. Khi đó, dự đoán giúp kiểm tra bài tính thay vì chống lại nó.",
      "contrast": {
        "wrong": "47 ÷ 0.5 phải nhỏ hơn 47, nên đáp án là 23.5",
        "right": "47 ÷ 0.5 = 94, vì mỗi một đơn vị chứa hai nửa"
      }
    },
    {
      "id": "m2",
      "belief": "Có thể bỏ số dư. Hoặc có thể viết số dư sau dấu phẩy, nên 13 chia cho 4 là 3.1.",
      "whyItFails": "Số dư tính theo đơn vị, không phải theo phần mười. Một đơn vị còn lại khi chia 13 thành bốn phần là một phần tư. Đó là một phần tư của đơn vị nguyên tiếp theo. Vậy đáp án chính xác là 3.25, không phải 3.1. Bỏ số dư sẽ mất đi một phần tư của số lượng.",
      "correction": "Đổi số dư sang hàng thấp hơn kế tiếp. Một đơn vị nguyên thành mười phần mười. Chia đều thành bốn phần thì được hai phần mười và còn lại hai phần mười. Tiếp tục sẽ được đáp án 3.25.",
      "contrast": {
        "wrong": "13 ÷ 4 = 3.1, viết số dư 1 thành một phần mười",
        "right": "13 ÷ 4 = 3 dư 1 = 3.25, vì số dư là một đơn vị nguyên"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tính 96 chia cho 8.",
      "hint": "Bắt đầu từ hàng chục. Có thể chia đều 9 chục thành 8 phần bằng nhau không?",
      "answer": "12, vì 8 chục chia đều thành 8 phần thì mỗi phần được 1 chục, còn lại 1 chục đổi thành 16 đơn vị",
      "feedback": {
        "correct": "Số dư từ hàng chục đã được đổi, không bị bỏ đi.",
        "incorrect": "Chín chục chia đều thành tám phần thì mỗi phần được một chục. Còn lại một chục, tức là mười sáu đơn vị."
      }
    },
    {
      "id": "p2",
      "prompt": "Mười ba cái kẹo được chia đều cho bốn bạn. Mỗi bạn được mấy cái, và số kẹo còn lại thì sao?",
      "hint": "Xác định xem câu hỏi là chia đều hay chia nhóm. Sau đó xử lí số dư.",
      "answer": "Mỗi bạn được ba cái và còn thừa một cái; số còn lại không thể chia đều nếu không cắt ra",
      "feedback": {
        "correct": "Số dư đã được hiểu đúng, không chỉ được tính ra.",
        "incorrect": "Bốn lần ba là mười hai. Còn lại một cái kẹo, và câu hỏi là số kẹo đó có ý nghĩa gì ở đây."
      }
    },
    {
      "id": "p3",
      "prompt": "Không cần tính, 250 chia cho 5 lớn hơn hay nhỏ hơn 250?",
      "hint": "So sánh số chia với 1 trước khi dự đoán.",
      "answer": "Nhỏ hơn, vì số chia lớn hơn 1 và số lượng bị chia thành năm phần",
      "feedback": {
        "correct": "Dự đoán cho ta một độ lớn để đối chiếu với đáp án.",
        "incorrect": "Chia cho năm là chia 250 thành năm phần. Đáp án phải nhỏ hơn."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tính 252 chia cho 7.",
      "modelAnswer": "36",
      "marking": [
        "Đổi hai trăm thành hai mươi chục, tạo thành hai mươi lăm chục để chia.",
        "Chuyển số dư từ hàng chục sang hàng đơn vị thay vì bỏ qua nó."
      ],
      "check": {
        "accepted": [
          "36"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một học sinh nói rằng 36 chia cho 0.5 phải nhỏ hơn 36, vì phép chia làm số bé đi, và viết kết quả là 18. Hãy giải thích sai lầm đó và đưa ra đáp án đúng.",
      "modelAnswer": "Phép chia đặt câu hỏi có bao nhiêu số chia nằm trong tổng số, vì vậy thương chỉ nhỏ hơn khi số chia lớn hơn một. Một nửa nằm trong mỗi số nguyên hai lần, vì vậy 36 số nguyên chứa 72 phần nửa và câu trả lời là 72. Học sinh này đã chia đôi 36 thay vì đếm các phần nửa, và nhân 72 với 0.5 cho kết quả 36, điều này kiểm chứng đáp án đúng.",
      "marking": [
        "Nêu rõ rằng phép chia cho một số nhỏ hơn một cho thương lớn hơn.",
        "Giải thích cách đọc theo nhóm: hai phần nửa nằm trong mỗi số nguyên.",
        "Đưa ra 72 và kiểm chứng bằng cách nhân với 0.5."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Một lớp học có 96 chiếc bút chì. Một học sinh nói 'chia chúng vào 8 lọ bằng nhau' và một học sinh khác nói 'làm các gói gồm 8 chiếc'. Cả hai đều nhận được 12. Hãy giải thích ý nghĩa của từng câu hỏi. Nói cách đọc số dư trong mỗi trường hợp.",
      "modelAnswer": "Chia vào 8 lọ hỏi xem có bao nhiêu bút chì trong mỗi lọ: 12 chiếc mỗi lọ. Làm các gói gồm 8 chiếc hỏi xem có thể đóng bao nhiêu gói: 12 gói. Nếu có 100 chiếc bút chì, chia vào 8 lọ sẽ được 12 chiếc mỗi lọ và thừa 4 chiếc để phân phát, trong khi đóng gói 8 chiếc sẽ được 12 gói đầy và 4 chiếc bút chì không đủ cho một gói nữa. Phép tính là như nhau; ý nghĩa của số dư thì không.",
      "marking": [
        "Phân biệt phép chia đều (biết số phần) và phép chia nhóm (biết kích thước phần).",
        "Đưa ra 12 trong cả hai cách đọc.",
        "Diễn giải số dư khác nhau: một lượng còn thừa so với một nhóm chưa đầy."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Tính 263 chia cho 6, đưa ra thương và số dư.",
      "modelAnswer": "43 dư 5",
      "marking": [
        "Chia các chữ số hàng chục và chuyển số dư sang hàng đơn vị.",
        "Đưa ra 43 với 5 dư, và kiểm tra 43 × 6 + 5 = 263."
      ],
      "check": {
        "accepted": [
          "43 dư 5",
          "43 r 5",
          "43r5",
          "43 remainder 5"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một trường học có 1,250 tờ giấy và các máy photocopy sử dụng 25 tờ mỗi tập tài liệu. Nhân viên cũng muốn chia đều số giấy cho năm khối lớp. Câu hỏi nào mà tờ giấy không thể trả lời hai lần, và số dư có nghĩa là gì trong mỗi trường hợp?",
      "whyItTransfers": "Người học phải chọn giữa hai cách đọc phép chia cho cùng một số lượng, và diễn giải số dư khác nhau trong mỗi cách. Quyết định đó là khái niệm, và nó không hiển thị trong một phép tính thuần túy.",
      "answer": "Số giấy chia hết theo cả hai cách: 1,250 chia cho 25 bằng 50 tập tài liệu, và 1,250 chia cho 5 bằng 250 tờ giấy mỗi khối. Nếu các số không chia hết, một tờ giấy còn thừa sẽ là phần không sử dụng được của tập tài liệu trong cách đọc thứ nhất và là tờ giấy vẫn có thể đem cho trong cách đọc thứ hai.",
      "marking": [
        "Đưa ra cả hai thương, 50 và 250.",
        "Đặt tên cách đọc được sử dụng trong mỗi trường hợp, chia nhóm và chia đều.",
        "Giải thích số dư có nghĩa là gì trong mỗi cách đọc."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tính 84 chia cho 7.",
      "answer": "12, vì bảy lần mười hai bằng tám mươi tư.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "13 chia cho 4 bằng bao nhiêu, dưới dạng số thập phân?",
      "answer": "3.25, vì số dư là một bằng một phần tư của số nguyên tiếp theo.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "257 cuốn sách được đóng vào các hộp gồm 6 cuốn. Hãy tính số hộp đầy và giải thích số dư có nghĩa là gì ở đây.",
      "answer": "42 hộp đầy và dư 5 cuốn sách: 42 nhân 6 bằng 252. Số dư không thể tạo thành một hộp đầy nữa, nhưng vẫn là năm cuốn sách thật cần chỗ để xếp.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bạn có thể giải thích phép chia đều và chia nhóm và diễn giải số dư trong mỗi trường hợp không?",
    "Bạn có thể sử dụng phép chia viết và chuyển số dư vào cột tiếp theo không?",
    "Bạn có thể dự đoán thương lớn hơn hay nhỏ hơn từ số chia không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Phần chia và số dư của mỗi cột được thông báo cùng nhau, vì vậy số lượng được chuyển sang được nghe như một phần của cột tiếp theo thay vì là một chữ số bị mất."
    },
    {
      "need": "dyslexia",
      "alternative": "Phương pháp viết được trình bày trong các cột có nhãn với số dư đã chuyển đổi được viết trong cột tiếp theo, khớp với mô hình vùng bên cạnh."
    },
    {
      "need": "motor",
      "alternative": "Phép chia có thể được trả lời bằng cách nhập thương và số dư của từng cột riêng biệt, vì vậy không cần một bố cục phép chia dài duy nhất."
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
      "author": "Đội ngũ chương trình OpenMind",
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
      "translator": "OpenMind machine draft; awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const VIETNAMESE_TITLE = "Phép chia";
