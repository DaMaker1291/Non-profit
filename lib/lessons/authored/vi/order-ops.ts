import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Thứ tự thực hiện phép tính
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "order-ops",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: order of operations, brackets and powers",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tìm ra một biểu thức với một số thao tác. Cho biết tại sao phép nhân lại chạy trước phép cộng.",
      "evidence": "Người học tính ra 2 + 3 × 4 là 14 và nói rằng tích là một lượng mười hai để cộng cả hai vào, thay vì đọc ba số đó thành một số riêng biệt để cộng."
    },
    {
      "statement": "Sử dụng thứ tự thực hiện, bao gồm cả dấu ngoặc. Phép nhân và phép chia có thứ hạng bằng nhau nên hãy thực hiện từ trái sang phải.",
      "evidence": "Người học đánh giá 12 ÷ 3 × 2 là 8 chứ không phải 2 và nói rằng phép chia chạy đầu tiên vì nó đứng ở bên trái ở cùng một cấp."
    },
    {
      "statement": "Thêm dấu ngoặc vào biểu thức để nó nhận giá trị bắt buộc.",
      "evidence": "Người học đặt 3 + 4 × 5 là (3 + 4) × 5 để tạo thành 35 và có thể nói lý do tại sao biểu mẫu không có khung lại cho 23."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "multiplication"
    ],
    "check": [
      {
        "id": "o1",
        "question": "3 × 4 là gì và có bao nhiêu nhóm ba?",
        "answer": "Mười hai, được tạo thành từ bốn nhóm ba.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "o2",
        "question": "Trong 156, 5 có giá trị bao nhiêu?",
        "answer": "Năm mươi, vì nó nằm ở cột hàng chục.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Hai người đọc ba số giống nhau. Một được hai mươi. Người kia được mười bốn. Cả hai đều không mắc lỗi số học. Họ không đồng ý về việc phép tính nào đến trước. Biểu thức bằng văn bản không có giọng điệu để giải quyết nó.",
    "why": "Vì vậy, chúng tôi sử dụng một trật tự đã thỏa thuận. Nó được gọi là thứ tự thực hiện phép tính. Nó được xuất bản và mọi người chia sẻ nó. Công việc của nó là làm cho một biểu thức có ý nghĩa nào đó. Thứ tự không phải là tùy tiện. Phép nhân vẫn là một số vì đó là những gì nó đã mô tả. Dấu ngoặc để một bài toán cho biết lượng đó có ý nghĩa gì. Tìm hiểu lý do và quy tắc cần ít bộ nhớ hơn."
  },
  "explanation": [
    {
      "heading": "Một biểu thức phải có nghĩa là một điều",
      "paragraphs": [
        "Một biểu thức có thể chứa nhiều thao tác. Để đánh giá nó, mọi người phải đọc nó theo cùng một cách. Vì vậy, thứ tự là một quy tắc đã được thống nhất. Đó là một quy ước, không phải là một sự lựa chọn cá nhân. Không có nó, hai người có thể thành thật không đồng ý. Một người đọc hai cộng ba nhân bốn từ trái sang phải và được hai mươi. Số kia nhân trước và được mười bốn. Một mệnh lệnh đã được thống nhất sẽ xóa tan nghi ngờ đó. Mọi máy tính và bảng tính đều tuân theo cùng một thứ tự.",
        "Phép nhân liên kết chặt chẽ hơn là có lý do. Ba nhân bốn là một lượng. Đó là mười hai, được tạo thành từ bốn nhóm ba. Hai cái ở phía trước được cộng vào lượng đó một lần. Đọc từ trái sang phải coi ba điều đó là điều cần bổ sung. Sau đó, lượng được tính nhiều hơn mức cần thiết. Quy ước bảo vệ nhóm mà phép nhân đã có nghĩa."
      ]
    },
    {
      "heading": "Dấu ngoặc, lũy thừa, rồi nhân và chia",
      "paragraphs": [
        "Đây là thứ tự. Dấu ngoặc đến trước. Sau đó, lũy thừa, còn được gọi là số mũ. Sau đó nhân và chia. Sau đó cộng và trừ. Trước tiên hãy làm việc bên trong dấu ngoặc trong cùng. Dấu ngoặc tồn tại để nói rằng phần này là một lượng. Tiếp theo là lũy thừa, bởi vì lũy thừa là một cách viết ngắn gọn để viết các thừa số bằng nhau. Phép nhân và phép chia có cùng cấp bậc. Phép cộng và phép trừ chia sẻ thứ hạng bên dưới. Khi hai thao tác có cùng thứ hạng, hãy thực hiện từ trái sang phải.",
        "Công suất là một cách ngắn gọn để viết phép nhân lặp lại. Hai lập phương có nghĩa là hai nhân hai nhân hai. Đó là tám. Công suất là một đại lượng, vì vậy hãy tính nó trước khi nhân nó. Trong ba cộng hai nhân hai, lũy thừa là tám. Thế thì tám lần hai là mười sáu. Sau đó cộng ba một lần và bạn có được mười chín. Sức mạnh chỉ áp dụng cho số ngay bên dưới nó. Số đó được gọi là cơ số. Số mũ chỉ áp dụng cho cơ số chứ không áp dụng cho toàn bộ biểu thức.",
        "Việc chia sẻ thứ hạng quan trọng hơn vẻ ngoài của nó. Mười hai chia ba lần hai là tám. Nó không phải là hai. Phép chia thực hiện trước, sau đó là phép nhân. Hai cái không nằm dưới dấu chia. Phép trừ phép tính theo cách tương tự. Mười trừ ba trừ hai bằng năm. Phép trừ đầu tiên để lại bảy. Cái thứ hai mất hai từ đó. Đọc biểu thức dưới dạng một chuỗi các bước ở mỗi cấp. Đừng đọc nó như một danh sách các ký hiệu."
      ]
    },
    {
      "heading": "Bạn có thể thêm dấu ngoặc, không chỉ tuân theo chúng",
      "paragraphs": [
        "Chân đế không chỉ ở đó để được tuân theo. Bạn có thể viết chúng. Hai, ba và bốn là mười bốn khi phép nhân chạy trước. Chúng tạo thành hai mươi khi bạn đóng khung phép cộng. Vì vậy, những con số giống nhau có thể mang những giá trị khác nhau. Viết một dấu ngoặc là cách một bài toán cho biết lượng đó có ý nghĩa như thế nào. Thay thế các số trở lại sau dấu ngoặc đơn. Thay thế là đặt các số trở lại. Đó là cách bạn kiểm tra xem bạn có thay đổi giá trị hay không.",
        "Vì vậy, dấu ngoặc là một công cụ để giải chứ không phải là một quy tắc để tồn tại. Bạn có thể bắt đầu từ một giá trị mục tiêu. Sau đó hỏi nhóm nào tạo ra nó. Giả sử ba cộng bốn nhân năm phải bằng ba mươi lăm. Sau đó phép cộng phải được đặt trong ngoặc. Chỉ có biểu mẫu trong ngoặc được thêm vào đầu tiên. Làm việc trở lại từ mục tiêu là lý do mà một câu hỏi trong khung cần có. Đây cũng là bước thường bị bỏ qua nhất."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Hai cộng ba nhân bốn, không có dấu ngoặc. Phép nhân là một lượng của mười hai.",
      "notation": "2 + 3 × 4 = 14",
      "caption": "Tích là một lượng duy nhất. Vì vậy, hai được thêm một lần vào mười hai. Nó không được thêm vào ba.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "2",
              "units": 2
            },
            {
              "label": "3 × 4 = 12",
              "units": 12
            }
          ],
          "totalLabel": "2 + 3 × 4 = 14"
        },
        "caption": "Trong 2 + 3 × 4, tính 3 × 4 = 12 trước, rồi cộng 2; kết quả là 14."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Ba số giống nhau, có phép cộng trong ngoặc. Năm bây giờ là lượng duy nhất.",
      "notation": "(2 + 3) × 4 = 20",
      "caption": "Dấu ngoặc thay đổi số lượng nào là một nhóm. Giá trị thay đổi với nó. Không có hình thức nào là sai. Họ trả lời các câu hỏi khác nhau."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Xếp hạng bằng nhau, đọc từ trái sang phải: chia trước, nhân số còn lại.",
      "notation": "12 ÷ 3 × 2 = 8",
      "caption": "Bốn đến từ sự phân chia. Hai nhân bốn đó. Đọc hai như một phần của số chia sẽ cho hai."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Hãy tập 2 + 3 × 4.",
      "steps": [
        {
          "move": "Tìm phép nhân trước: 3 × 4 = 12. Đó là một lượng được nhóm lại.",
          "why": "Phép nhân liên kết chặt chẽ hơn phép cộng. Vì vậy tích là một số lượng. Nó không phải là hai số được xử lý lần lượt."
        },
        {
          "move": "Thêm 2 vào lượng đó: 2 + 12 = 14.",
          "why": "Chỉ còn lại một sự bổ sung. Nó áp dụng cho toàn bộ tích. Nó không áp dụng riêng cho cả ba."
        },
        {
          "move": "Hãy thử cách đọc khác: (2 + 3) × 4 = 20. Dấu ngoặc phải được viết khi có ý nghĩa đó. Không được đặt trong ngoặc, giá trị là 14.",
          "why": "Nhìn thấy cả hai giá trị sẽ cho biết tác dụng của dấu ngoặc. Đó là một tuyên bố về việc nhóm. Nó không phải là vật trang trí cho sự ngăn nắp."
        }
      ],
      "answer": "14"
    },
    {
      "id": "w2",
      "prompt": "Luyện tập 36 ÷ (2 + 4) × 3.",
      "steps": [
        {
          "move": "Trước tiên hãy tính toán dấu ngoặc: 2 + 4 = 6.",
          "why": "Dấu ngoặc cho biết tổng là một lượng. Lượng đó là lượng được chia."
        },
        {
          "move": "Chia: 36 ÷ 6 = 6.",
          "why": "Phép chia và phép nhân chia sẻ một thứ hạng. Phép chia bên trái chạy trước phép nhân bên phải."
        },
        {
          "move": "Nhân kết quả với 3: 6 × 3 = 18. Kiểm tra bằng cách đảo chiều: 18 ÷ 3 × 6 = 36.",
          "why": "Ngược lại trả về số bắt đầu. Điều đó xác nhận thứ tự xếp hạng và khung với nhau."
        }
      ],
      "answer": "18"
    },
    {
      "id": "w3",
      "prompt": "Hãy tập 3 + 2³ × 2.",
      "steps": [
        {
          "move": "Trước tiên hãy xử lý nguồn điện: 2³ = 2 × 2 × 2 = 8.",
          "why": "Công suất là một phép nhân nhỏ gọn. Vì vậy, nó là một lượng và nó xếp hạng cao hơn các phép tính xung quanh nó."
        },
        {
          "move": "Nhân 8 với 2: 8 × 2 = 16.",
          "why": "Phép nhân xếp hạng cao hơn phép cộng. Vì vậy hãy hoàn thiện tích trước khi thêm 3."
        },
        {
          "move": "Thêm 3 vào tích: 3 + 16 = 19.",
          "why": "3 nằm ngoài tích. Nó được thêm một lần vào toàn bộ lượng, không phải vào cơ số lũy thừa."
        }
      ],
      "answer": "19"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Làm việc từ trái sang phải thông qua bất kỳ biểu thức nào, vì vậy 2 + 3 × 4 = 20.",
      "whyItFails": "Từ trái sang phải giải quyết hòa. Nó chỉ áp dụng cho các phép tính có cùng cấp bậc. Phép nhân xếp hạng cao hơn phép cộng vì tích đã là nhóm mười hai. Cả hai được thêm vào đó một lần. Sử dụng tie-break quá sớm sẽ cộng thêm hai vào ba. Đó là một cách diễn đạt khác với cách viết.",
      "correction": "Quét biểu thức để tìm thứ hạng cao nhất trước tiên. Dấu ngoặc đến trước. Sau đó, lũy thừa. Sau đó nhân và chia. Chỉ sử dụng từ trái sang phải khi hai thao tác chia sẻ thứ hạng đó.",
      "contrast": {
        "wrong": "2 + 3 × 4 = 20, thêm đầu tiên vì hai cái ở bên trái",
        "right": "2 + 3 × 4 = 14, bởi vì 3 × 4 là một lượng mười hai"
      }
    },
    {
      "id": "m2",
      "belief": "Phép chia xếp hạng cao hơn phép nhân, vì vậy 12 ÷ 3 × 2 = 2.",
      "whyItFails": "Phép chia và phép nhân có cùng cấp bậc. Không ai mạnh hơn. Mười hai chia ba là bốn. Nhân bốn với hai sẽ được tám. Đọc số hai như một phần của số chia sẽ tạo thành biểu thức mười hai chia cho sáu. Đó là một câu hỏi khác, với một câu trả lời khác.",
      "correction": "Coi phép nhân và phép chia là một cấp. Trong cấp bậc đó, hãy làm việc từ trái sang phải. Dấu chia chỉ áp dụng cho số ngay sau nó. Nó không bao giờ lấy một phép nhân sau.",
      "contrast": {
        "wrong": "12 ÷ 3 × 2 = 2, nhân số chia với 2 trước",
        "right": "12 ÷ 3 × 2 = 8, chia đầu tiên vì phép chia ở bên trái"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Hãy tập 5 + 2 × 6.",
      "hint": "Tìm hạng cao nhất trong biểu thức trước khi thực hiện bất kỳ phép tính nào.",
      "answer": "17, bởi vì 2 × 6 là mười hai và năm nữa là mười bảy",
      "feedback": {
        "correct": "Phép nhân được coi là một lượng và được cộng một lần.",
        "incorrect": "Hai lần sáu là mười hai, và năm được thêm vào mười hai đó chứ không phải hai."
      }
    },
    {
      "id": "p2",
      "prompt": "Tập thể dục (8 − 3) × 4.",
      "hint": "Dấu ngoặc cho biết phần nào là lượng duy nhất.",
      "answer": "20, vì dấu ngoặc tạo thành năm và năm lần bốn là hai mươi",
      "feedback": {
        "correct": "Dấu ngoặc được đánh giá đầu tiên, do đó phép nhân được áp dụng cho toàn bộ hiệu.",
        "incorrect": "Tám trừ ba là năm, và dấu ngoặc tạo nên sự khác biệt của lượng được nhân lên."
      }
    },
    {
      "id": "p3",
      "prompt": "Chèn dấu ngoặc sao cho 3 + 4 × 5 bằng 35.",
      "hint": "Làm ngược lại mục tiêu: lượng nào phải nhân với 5?",
      "answer": "(3 + 4) × 5 = 35",
      "feedback": {
        "correct": "Dấu ngoặc tạo thành tổng lượng nhân lên, đó là lượng mà mục tiêu yêu cầu.",
        "incorrect": "Để câu trả lời là ba mươi lăm, bảy phải nhân với năm, do đó phép cộng phải được đặt trong ngoặc."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Hãy tập 4 + 6 ÷ 2.",
      "modelAnswer": "7",
      "marking": [
        "Thực hiện phép chia trước phép cộng, vì phép chia xếp hạng cao hơn phép cộng.",
        "Cho kết quả là 7."
      ],
      "check": {
        "accepted": [
          "7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Người học viết 3 + 4 × 5 = 35 và nói rằng họ đã thêm trước vì phép cộng này xuất hiện trước trong biểu thức. Giải thích những gì sai. Cho giá trị đúng. Hãy nói điều gì sẽ khiến 35 đúng.",
      "modelAnswer": "Phép cộng không cao hơn phép nhân; vị trí của ký hiệu trong biểu thức không quyết định thứ hạng của nó. Bốn nhân năm là một số hai mươi, và cộng ba sẽ có 23. Để giá trị là 35, bảy sẽ phải nhân với năm, điều này đòi hỏi phép cộng phải được đặt trong ngoặc: (3 + 4) × 5 = 35. Người học đã sử dụng thứ tự từ trái sang phải nếu không áp dụng.",
      "marking": [
        "Nói rằng phép nhân xếp hạng cao hơn phép cộng bất kể vị trí.",
        "Cung cấp giá trị chính xác, 23.",
        "Viết dạng trong ngoặc (3 + 4) × 5 và giải thích rằng nó thay đổi lượng được nhân lên."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Hãy tập 5 + 3 × 2².",
      "modelAnswer": "17",
      "marking": [
        "Đánh giá công suất 2² là 4 trước khi nhân.",
        "Nhân 3 × 4 = 12, sau đó thêm 5 vào tích để nhận 17."
      ],
      "check": {
        "accepted": [
          "17"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Taxi tính phí £3 cố định cộng với £2 cho mỗi km di chuyển. Học sinh tính giá vé cho quãng đường bảy km là (3 + 2) × 7 = 35 và cho biết khung không có gì khác biệt. Đưa ra giá vé chính xác và giải thích số lượng mà khung đã thay đổi.",
      "whyItTransfers": "Người học phải đọc một quy tắc bằng văn bản, quyết định số lượng nào là cố định và số nào là trên km, và thể hiện quyết định đó theo thứ tự thực hiện. Không có tính toán nào trên trang cho thấy liệu việc đọc đó có được thực hiện hay không.",
      "answer": "Giá vé là £17, vì 3 + 2 × 7 nhân hai với bảy km và sau đó cộng ba số cố định. Dấu ngoặc biến năm thành giá mỗi km, tính lượng cố định bảy lần; £3 cố định được sạc một lần, vì vậy nó phải nằm ngoài phép nhân.",
      "marking": [
        "Cung cấp £17.",
        "Giải thích rằng chỉ £2 mới được nhân với bảy km.",
        "Đặt tên cho những gì khung đã thay đổi: nó làm cho phí cố định trở thành một phần của tỷ giá."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Hãy tập 24 ÷ 4 + 2.",
      "answer": "8, vì phép chia cho sáu và hai nữa thành tám.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Luyện tập 2 × (7 − 3) + 5.",
      "answer": "13, bởi vì dấu ngoặc cho bốn, hai lần bốn là tám, và năm nữa là mười ba.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hãy tính 5 + 3 × (8 − 2), đặt tên theo thứ tự mà bạn đánh giá từng phần.",
      "answer": "23. Dấu ngoặc cho ra sáu, phép nhân cho ra mười tám, và phép cộng cho ra hai mươi ba; phép nhân xảy ra trước phép cộng bên ngoài dấu ngoặc.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Một biểu thức có một cách đọc đồng ý. Mọi người thực hiện nó đều nhận được giá trị như nhau.",
    "Dấu ngoặc đến trước. Sau đó, lũy thừa, còn được gọi là số mũ. Sau đó nhân và chia. Sau đó cộng và trừ.",
    "Phép nhân và phép chia có cùng một thứ hạng. Phép cộng và phép trừ cũng vậy. Trong một cấp bậc, làm việc từ trái sang phải.",
    "Bạn có thể thêm dấu ngoặc để nói lượng bạn muốn nói. Làm việc trở lại từ một mục tiêu cho thấy họ thuộc về đâu."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi bước được thông báo kèm theo tên phép tính và số lượng nó tạo ra, do đó, thứ hạng được coi là một quyết định chứ không phải là thứ tự biểu tượng."
    },
    {
      "need": "dyslexia",
      "alternative": "Các dấu ngoặc được mô tả bằng các từ bên cạnh biểu thức và mỗi ví dụ phép tính cho biết lượng nào đang được xử lý trước khi số học xuất hiện."
    },
    {
      "need": "motor",
      "alternative": "Các câu trả lời được nhập mỗi lần một giá trị, do đó, một biểu thức được đánh giá từng bước thay vì trong một hộp duy nhất yêu cầu toàn bộ chuỗi."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice and assessments in this lesson are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for number.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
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
