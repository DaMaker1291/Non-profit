import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Số thập phân
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "decimals",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán GCSE, số: số thập phân và giá trị theo vị trí của số thập phân",
    "level": "THCS đến GCSE Nâng cao",
    "note": "Mục tiêu được diễn đạt dựa trên nội dung chủ đề được xuất bản; không có văn bản đặc tả nào được sao chép."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Cho biết giá trị của một chữ số sau dấu thập phân. So sánh hai số thập phân theo cột khác nhau đầu tiên, không phải theo số chữ số mà chúng có.",
      "evidence": "Cho 0,45 và 0,5, người học nói 0,5 lớn hơn vì cột phần mười giữ 5 so với 4 và không tranh luận rằng 45 lớn hơn 5."
    },
    {
      "statement": "Viết số thập phân dưới dạng phân số trên mười, một trăm hoặc một nghìn. Biến phân số đó trở lại thành số thập phân.",
      "evidence": "Người học viết 0,07 là bảy phần trăm và viết ba phần mười là 0,3, đặt tên mẫu số từ cột có chữ số đó."
    },
    {
      "statement": "Nhân hai số thập phân. Đặt vấn đề bằng cách suy nghĩ xem câu trả lời sẽ lớn đến mức nào.",
      "evidence": "Người học tính 0,3 nhân với 0,2 thành 0,06 và nói rằng đáp án nhỏ hơn cả hai thừa số, vì hai phần mười của ba phần mười là sáu phần trăm."
    },
    {
      "statement": "Biến một số thập phân tuần hoàn thành một phân số. Sử dụng mẫu số để cho biết một phân số kết thúc hay tái diễn.",
      "evidence": "Người học chuyển đổi 0,272727... thành 3/11 bằng cách trừ một bản sao đã dịch chuyển và nói rằng 5/12 phải lặp lại vì 12 có thừa số nguyên tố là 3 cũng như 2."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "fractions",
      "division"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Trong số 452, 4 có giá trị bao nhiêu và tại sao?",
        "answer": "Bốn trăm, vì nó nằm ở cột hàng trăm: một chữ số có giá trị mệnh giá nhân với cột mà nó chiếm giữ.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Điều gì xảy ra với giá trị của một chữ số khi nó di chuyển một cột sang trái?",
        "answer": "Nó trở nên có giá trị gấp mười lần vì mỗi cột bằng mười cột bên phải của nó.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "Ba phần mười được viết dưới dạng phân số và một phần tư được viết dưới dạng số thập phân là bao nhiêu?",
        "answer": "Ba phần mười là 3/10 và một phần tư là 0,25. Bài học chuyển đổi giữa phân số và số thập phân xuyên suốt. Nếu một trong hai chuyển đổi không an toàn, hãy đọc phần phân số và số thập phân của các bài học tiên quyết trước khi tiếp tục.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d4",
        "question": "5 chia cho 12 dưới dạng số thập phân là bao nhiêu?",
        "answer": "0,41666..., với 6 lặp lại. Bài học rút ra phép chia này rồi đảo ngược lại. Nếu phép chia dài không an toàn, hãy xử lý 5 ÷ 12 mỗi lần một chữ số, mang từng số dư, trước phần thập phân tuần hoàn.",
        "targets": [
          "division"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Thời gian của hai vận động viên chạy được in. Một là 10,9 giây. Cái còn lại là 10,45 giây. Thời gian có nhiều chữ số hơn, 10,45, là thời gian nhanh hơn. Bốn mươi lăm phần trăm nhỏ hơn chín phần mười. Đếm các chữ số sẽ cho bạn biết điều ngược lại.",
    "why": "Số thập phân không phải là số nguyên có dấu chấm ở cuối. Đó là cùng một hàng cột mà bạn đã biết. Họ tiếp tục vượt qua những cái đó. Dấu thập phân chỉ đánh dấu nơi cột đơn vị dừng lại. Khi bạn thấy điều đó, so sánh số thập phân có nghĩa là so sánh các cột. Nhân chúng có nghĩa là đếm các cột. Bài học này cũng sử dụng phân số và phép chia. Hai câu hỏi mở đầu cuối cùng kiểm tra nền tảng đó. Nếu thiếu một trong hai, trước tiên hãy sử dụng bài học về phân số hoặc phép chia."
  },
  "explanation": [
    {
      "heading": "Điểm đánh dấu nơi dừng lại",
      "paragraphs": [
        "Các cột bên trái của điểm đếm số nguyên: hàng đơn vị, hàng chục, hàng trăm. Mỗi cột gấp mười lần cột bên phải. Các cột bên phải có cùng một mẫu. Đây là giá trị địa điểm, được chuyển qua điểm. Dấu chấm là dấu thập phân. Nó tách cột hàng đơn vị khỏi cột thứ mười. Cột đầu tiên đếm phần mười. Số tiếp theo đếm đến hàng trăm. Mỗi cột là một phần mười của cột bên trái của nó. Vì vậy, số thập phân là một hàng cột. Nó không phải là hai số được nối bởi một dấu chấm.",
        "Đó là lý do tại sao 0,3 đọc là ba phần mười. Nó không chỉ là số không, ba. Tên phải cho biết chữ số nằm ở cột nào. 3 nằm ở cột phần mười. Vì vậy, nó đếm ba trong số họ. Ba phần mười bằng với phân số ba trên mười. Chữ số không thay đổi ý nghĩa của nó. Nó vẫn là một con số. Điều thay đổi là kích thước của thứ được tính. Số trên cùng của một phân số là tử số. Số dưới cùng là mẫu số."
      ]
    },
    {
      "heading": "số 0 ở cuối là im lặng",
      "paragraphs": [
        "số 0 ở cuối số thập phân không thay đổi gì cả. Nó đếm 0 phần trăm hoặc 0 phần nghìn. Vậy 0,50 và 0,5 là cùng một số. 2,700 là 2,7. Số 0 bổ sung có thể hữu ích khi cả hai số phải hiển thị cùng một cột. Nó rất hữu ích khi bạn thêm. Nó không bao giờ thay đổi giá trị.",
        "số 0 giữa điểm và chữ số thực hiện công việc ngược lại. Trong 0,05, số 0 điền vào cột phần mười. Cột đó trống. 5 đếm đến phần trăm nên nó là năm phần trăm. Loại bỏ số 0 đó và bạn nhận được 0,5. Đó là năm phần mười, lớn hơn mười lần. Số 0 bên trong giữ một cột mở. Số 0 trong 3.040 cũng làm như vậy."
      ]
    },
    {
      "heading": "Nhân các chữ số rồi đếm các cột",
      "paragraphs": [
        "Để nhân hai số thập phân, nhân các chữ số thành số nguyên. Sau đó quyết định điểm sẽ đi đến đâu. Ba phần mười nhân hai phần mười yêu cầu hai phần mười của ba phần mười. Ba lần hai là sáu. một phần mười của một phần mười là một phần trăm. Vậy đáp án là sáu phần trăm, 0,06. Câu trả lời có số thập phân bằng số thập phân của hai thừa số đó.",
        "Câu trả lời nhỏ hơn cả hai thừa số. Điều đó gây ngạc nhiên cho những người học mong đợi phép nhân sẽ tăng lên một số. Phép nhân chỉ tăng một số khi số nhân lớn hơn một. Thừa số nhân dưới đây chiếm một phần lượng. Một nửa một nửa là một phần tư. Hai phần mười của ba phần mười nhỏ hơn ba phần mười. Kiểm tra hướng đó để nắm bắt điểm đặt sai vị trí."
      ]
    },
    {
      "heading": "Một số phân số không tận cùng",
      "paragraphs": [
        "Chia 1 cho 3. Phần còn lại là 1 mỗi lần. Mười chia cho 3 được 3, dư 1. Thế rồi sự phân chia tương tự lại xảy ra. Vì vậy, 3 lặp đi lặp lại mãi mãi. Chúng tôi viết 0,333... hoặc đặt một dấu chấm lên 3. Số thập phân dừng là chấm dứt. Số thập phân lặp đi lặp lại mãi mãi là định kỳ. Các dấu chấm không phải là dấu hiệu của một câu trả lời gần đúng. Chúng cho thấy một khối lặp đi lặp lại không có hồi kết. Theo cách tương tự 1/6 = 0,1666..., trong đó 6 lặp lại. Và 1/7 = 0,142857142857..., trong đó chu kỳ sáu chữ số 142857.",
        "Một phân số có tận cùng hay không phụ thuộc vào mẫu số của nó. Mẫu số là số dưới cùng. Số thập phân tận cùng có thể được viết bằng mẫu số 10, 100 hoặc 1000. Những con số đó chỉ được xây dựng từ các số nguyên tố 2 và 5. Vì vậy, một phân số ở dạng đơn giản nhất chỉ kết thúc trong một trường hợp. Mẫu số của nó không được có thừa số nguyên tố nào ngoài 2 và 5. Lấy 3/8. 8 là 2 được lập phương, do đó 3/8 = 0,375 và nó kết thúc. Lấy 5/12. 12 = 2² × 3. 2 nhỏ là một chỉ mục. Nó có nghĩa là 2 nhân với chính nó. Không có lũy thừa mười chia cho 3. Vì vậy 5/12 tái diễn. Hệ số 3 buộc phép chia phải có chu kỳ."
      ]
    },
    {
      "heading": "Số thập phân định kỳ có thể trở thành phân số",
      "paragraphs": [
        "Đuôi lặp lại làm cho việc chuyển đổi có thể thực hiện được. Lấy x = 0,272727... Nhân với 100. Điều đó di chuyển điểm qua toàn bộ một khối: 100x = 27,272727... Cả hai số đều có cùng các chữ số sau điểm. Vì vậy trừ x sẽ loại bỏ đuôi. 99x = 27 và x = 27/99 = 3/11. Thừa số nhân là 10 theo chiều dài của khối. Khối hai chữ số cần 100. Khối một chữ số cần 10.",
        "Đôi khi chỉ một phần thập phân lặp lại. Sau đó thay đổi theo độ dài của toàn bộ phần lặp lại trước. Lấy x = 0,41666.... Sau đó là 100x = 41,666... và 10x = 4,1666.... Phép trừ cho 90x = 37,5. Vậy x = 37,5/90 = 375/900 = 5/12. Lập luận tương tự giải quyết 0,999.... 10x = 9,999..., vậy 9x = 9 và x = 1. Số thập phân lặp lại vẫn là số hữu tỉ. Hợp lý có nghĩa là một số nguyên trên số khác. Tiếp tục mãi mãi không có nghĩa là không có phân số. Nó có nghĩa là cùng một khối xuất hiện lặp đi lặp lại."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Ba số thập phân được viết thành phân số theo cột. Đẳng thức cho biết 0,3 = 3/10, 0,07 = 7/100 và 0,25 = 25/100.",
      "notation": "0,3 = 3/10 0,07 = 7/100 0,25 = 25/100",
      "caption": "Một chữ số sau dấu phẩy là phần mười; hai chữ số là phần trăm. Mẫu số theo số chữ số thập phân, không theo giá trị chữ số."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "Hai số 0,09 và 0,10 có chữ số khác nhau ở vị trí khác. Trục số cho biết 0,09 nằm bên trái 0,10 nên 0,09 nhỏ hơn.",
      "notation": "0,09 — 0,10",
      "caption": "Chín phần trăm nằm bên trái mười phần trăm. Ở cột phần trăm, 0 nhỏ hơn 1 nên quyết định thứ tự.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0.08,
          "max": 0.11,
          "ticks": [
            {
              "value": 0.08,
              "label": "0,08"
            },
            {
              "value": 0.11,
              "label": "0,11"
            }
          ],
          "marks": [
            {
              "value": 0.09,
              "label": "0,09"
            },
            {
              "value": 0.1,
              "label": "0,10"
            }
          ]
        },
        "caption": "Chín phần trăm nằm ở phần trăm bên trái của mười phần trăm. Thang đo cho thấy khoảng cách nhỏ như thế nào. Tuy nhiên, 9 và 1 có vẻ xa nhau. Cột thứ mười quyết định chứ không phải các chữ số."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "Hình vuông lớn chia thành 100 ô nhỏ. Ba phần mười là 30 ô, hai phần mười của 30 ô là 6 ô, nên hình cho biết 0,3 × 0,2 = 0,06.",
      "notation": "0,3 × 0,2 = 0,06",
      "caption": "Sáu ô trên 100 là sáu phần trăm. Hình cho thấy phần mười nhân phần mười cho kết quả ở cột phần trăm."
    },
    {
      "id": "r4",
      "kind": "maths.expression",
      "body": "Ba phép chia không bao giờ có số dư bằng 0. Đẳng thức cho biết 1/3 = 0,333..., 1/6 = 0,1666... và 1/7 = 0,142857142857..., các chữ số lặp lại.",
      "notation": "1/3 = 0,333... 1/6 = 0,1666... 1/7 = 0,142857142857...",
      "caption": "Dấu ba chấm đánh dấu nhóm chữ số lặp lại. Độ dài nhóm lặp giúp đổi số thập phân tuần hoàn về phân số."
    },
    {
      "id": "r5",
      "kind": "maths.expression",
      "body": "x là số thập phân lặp lại 0,272727..., không có đơn vị. Phép trừ cho biết 100x − x = 99x = 27, nên x = 27/99 = 3/11.",
      "notation": "x = 0,272727... 100x = 27,272727... 99x = 27 x = 27/99 = 3/11",
      "caption": "Nhân x với 100 làm phần lặp dịch sang phải. Trừ đi x để lại 99x = 27, không còn phần thập phân."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cái nào lớn hơn, 0,09 hay 0,1? Giải thích câu trả lời của bạn.",
      "steps": [
        {
          "move": "Viết cả hai số có cùng số chữ số thập phân. Bây giờ các cột xếp hàng.",
          "why": "So sánh các tác phẩm theo từng cột. Các cột chỉ xếp hàng khi cả hai số hiển thị cùng một cột. Viết 0,1 thành 0,10 sẽ đặt một chữ số vào cột phần trăm."
        },
        {
          "move": "So sánh cột phần mười trước: 0 với 1.",
          "why": "Cột cao nhất khác nhau sẽ quyết định việc so sánh. phần mười có giá trị cao hơn bất kỳ số phần trăm nào dưới nó. Ở đây nó quyết định câu trả lời ngay lập tức."
        },
        {
          "move": "Vậy 0,1 lớn hơn. Kiểm tra nó với lượng bạn biết.",
          "why": "Mười phần trăm là một phần mười, tức là mười xu so với chín xu của 0,09. Việc kiểm tra tiền đồng ý với các cột. Điều đó làm cho kết luận đáng tin cậy."
        }
      ],
      "answer": "0,1 lớn hơn vì cột phần mười của nó giữ một trên 0"
    },
    {
      "id": "w2",
      "prompt": "Tính 0,4 nhân với 0,3.",
      "steps": [
        {
          "move": "Nhân các chữ số như thể không có điểm. Bốn lần ba là mười hai.",
          "why": "Các chữ số hoạt động giống như trong phép nhân số nguyên. Chỉ có điểm là trong câu hỏi. Thực hiện các chữ số trước, sau đó đặt điểm."
        },
        {
          "move": "Đếm số thập phân. Một trong 0,4 và một trong 0,3, vì vậy câu trả lời cần có hai.",
          "why": "một phần mười nhân một phần mười sẽ được một phần trăm. Mỗi chữ số thập phân trong một thừa số sẽ thêm một chữ số vào câu trả lời. Tổng cộng có hai nơi ở đây."
        },
        {
          "move": "Đặt điểm để tạo 0,12. Sau đó kiểm tra kích thước so với các thừa số.",
          "why": "Ba phần mười của bốn phần mười phải là một phần nhỏ của 0,4. 0,12 ít hơn một nửa số đó một chút. Điểm sai của cho ra 1,2, lớn hơn cả hai hệ số. Điều đó là không thể."
        }
      ],
      "answer": "0,12"
    },
    {
      "id": "w3",
      "prompt": "Viết 0,41666... dưới dạng phân số ở dạng đơn giản nhất.",
      "steps": [
        {
          "move": "Đặt x = 0,41666... và nhân với 100. Vậy 100x = 41,666... .",
          "why": "Khối lặp lại là một chữ số 6. Chữ số đầu tiên sau điểm, 4, không lặp lại. Nhân với 100 sẽ di chuyển điểm qua 4 và 6 đầu tiên. Trong 100x, phần đuôi lặp lại bắt đầu cùng một lúc."
        },
        {
          "move": "Đồng thời nhân với 10: 10x = 4,1666... .",
          "why": "Cả hai bản sao được dịch chuyển phải có cùng một đuôi lặp lại. Sau đó trừ đi cái này với cái kia sẽ hủy nó. 10x được dịch chuyển một chỗ, làm cho các đuôi hướng lên trên."
        },
        {
          "move": "Trừ: 90x = 37,5. Vậy x = 37,5/90 = 375/900 = 5/12.",
          "why": "41,666... trừ 4,1666... là 37,5. Nhân phần trên và phần dưới với 10 để xóa số thập phân. Chia cả hai cho 75 để đơn giản hóa. Câu trả lời nhỏ hơn 1 và gần với 0,4, phù hợp."
        }
      ],
      "answer": "5/12"
    },
    {
      "id": "w4",
      "prompt": "Viết 5/12 dưới dạng số thập phân và cho biết nó kết thúc hay lặp lại.",
      "steps": [
        {
          "move": "Chia 5 cho 12 với phép chia dài. Giữ phần còn lại.",
          "why": "Số thập phân là kết quả của phép chia. Phép chia dài cho biết lý do tại sao số thập phân dừng hoặc quay vòng. 50 chia cho 12 được 4 dư 2. Giảm số 0 xuống để tạo thành 20. 20 chia cho 12 được 1 dư 8."
        },
        {
          "move": "Tiếp tục đi. 80 chia cho 12 được 6 dư 8. 8 còn lại đã xuất hiện trước đó.",
          "why": "Khi số dư lặp lại thì mỗi chữ số sau nó phải lặp lại. Sự phân chia tương tự lại đang xảy ra. Số thập phân không dừng lại. Nó quay vòng: 0,41666... ."
        },
        {
          "move": "Vì vậy 5/12 = 0,41666..., tái diễn. Kiểm tra mẫu số. 12 = 2² × 3.",
          "why": "Số thập phân tận cùng cần mẫu số chỉ được xây dựng từ 2s và 5s. Đó là các số nguyên tố duy nhất trong 10, 100 và 1000. Hệ số 3 không phải là hệ số. Không có lũy thừa nào của mười là bội số của 12. Vì vậy phân số không thể kết thúc."
        }
      ],
      "answer": "0,41666..., tái diễn"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "0,45 lớn hơn 0,5, vì 45 lớn hơn 5.",
      "whyItFails": "Các chữ số được đọc dưới dạng số nguyên. Điều đó đối xử với cả hai như thể họ ngồi cùng một cột. Họ không làm vậy. 0,45 là bốn mươi lăm phần trăm. 0,5 là năm mươi phần trăm. Năm mươi là số lượng lớn hơn. Việc so sánh các chuỗi chữ số sẽ bỏ qua các cột cung cấp kích thước cho mỗi chữ số.",
      "correction": "Cho cả hai số có cùng số chữ số thập phân. Sau đó so sánh từng cột từ bên trái. Là 0,45 và 0,50, cột thứ mười ghi 4 so với 5. Câu hỏi được giải quyết trước khi bạn đạt đến phần trăm.",
      "contrast": {
        "wrong": "0,45 lớn hơn 0,5 vì 45 lớn hơn 5",
        "right": "0,5 lớn hơn 0,45, vì năm phần mười là năm mươi phần trăm"
      }
    },
    {
      "id": "m2",
      "belief": "Phép nhân luôn làm cho một số lớn hơn. Vậy 0,3 nhân 0,2 phải lớn hơn 0,3.",
      "whyItFails": "Phép nhân chỉ tăng một số khi số nhân lớn hơn một. Thừa số nhân dưới đây chiếm một phần lượng. Vì vậy, câu trả lời phải nhỏ hơn số bạn đã bắt đầu. Nếu bạn kỳ vọng vào sự tăng trưởng thì việc đặt sai điểm có vẻ hợp lý.",
      "correction": "Đọc phép nhân dưới dạng phân số của một lượng: hai phần mười của ba phần mười. một phần mười của ba phần mười là ba phần trăm. Hai trong số đó là sáu phần trăm, nhỏ hơn ba phần mười. Ước tính đưa ra kích thước trước khi bạn đặt điểm.",
      "contrast": {
        "wrong": "0,3 × 0,2 = 0,6, vì ba lần hai là sáu",
        "right": "0,3 × 0,2 = 0,06, vì phần mười nhân phần mười bằng phần trăm"
      }
    },
    {
      "id": "m3",
      "belief": "0,999... nhỏ hơn 1, vì nó bắt đầu bằng 0 và không bao giờ đạt tới 1.",
      "whyItFails": "Ký hiệu không mô tả một quá trình chỉ dừng ở mức 1. Nó đặt tên cho số duy nhất mà dãy 0,9, 0,99, 0,999, ... tiến tới. Hãy để x = 0,999... . Sau đó 10x = 9,999... . Phép trừ sẽ cho 9x = 9, do đó x = 1. Không có số giữa 0,999... và 1. Vậy chúng là cùng một số, được viết theo hai cách.",
      "correction": "Hãy coi số thập phân định kỳ là một số chứ không phải là một tổng chưa hoàn chỉnh. Sử dụng đối số trừ. Nếu hai số khác nhau thì hiệu của chúng là dương. Mỗi bản sao bị cắt bỏ đều không vượt quá 1 một lượng nhỏ hơn bất kỳ giới hạn nào. Vì vậy không còn lại sự khác biệt tích cực. Đại số làm cho đẳng thức trở nên chính xác chứ không phải gần đúng.",
      "contrast": {
        "wrong": "0,999... chỉ dưới 1",
        "right": "0,999... bằng 1"
      }
    },
    {
      "id": "m4",
      "belief": "Số thập phân kéo dài mãi không thể là phân số. Vì vậy, nó phải là vô lý.",
      "whyItFails": "Tiếp tục mãi mãi không có nghĩa là không có khuôn mẫu. Số thập phân định kỳ lặp lại một khối cố định. Phương pháp trừ biến khối đó thành một phân số: 0,272727... = 3/11. Các số vô tỷ, chẳng hạn như căn bậc hai của 2, không kết thúc cũng không lặp lại. Số thập phân tuần hoàn là hợp lý theo cách xây dựng.",
      "correction": "Hãy tìm khối lặp lại. Nếu có, nhân với 10 với chiều dài khối. Trừ số ban đầu và giải. Kết quả là một số nguyên trên số khác. Điều đó làm cho nó hợp lý. Chỉ một số thập phân không có khối lặp lại mới có thể là số vô tỷ.",
      "contrast": {
        "wrong": "0,333... phi lý vì nó không bao giờ kết thúc",
        "right": "0,333... bằng 1/3, vậy là hợp lý"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Chữ số 7 có giá trị bao nhiêu trong 0,27?",
      "hint": "Đếm các cột bên phải điểm: đầu tiên là phần mười, sau đó là phần trăm.",
      "answer": "Bảy phần trăm, vì nó ở cột thứ hai sau dấu phẩy",
      "feedback": {
        "correct": "Bạn đã đặt tên cho cột trước tiên và giá trị theo sau nó.",
        "incorrect": "7 không có giá trị bảy phần mười. Cột thứ mười chứa 2; 7 nằm xa hơn một cột bên phải."
      }
    },
    {
      "id": "p2",
      "prompt": "Cái nào lớn hơn, 0,6 hay 0,58?",
      "hint": "Viết cả hai với hai chữ số thập phân trước khi bạn so sánh bất cứ điều gì.",
      "answer": "0,6 lớn hơn vì 0,60 có sáu phần mười so với năm phần mười",
      "feedback": {
        "correct": "Làm cho các vị trí bằng nhau đã biến phép so sánh chữ số thành so sánh theo cột.",
        "incorrect": "So sánh cột phần mười, không phải các chữ số: 6 so với 5 giải quyết nó trước vấn đề hàng trăm."
      }
    },
    {
      "id": "p3",
      "prompt": "Tính 0,5 nhân với 0,6. Cho biết câu trả lời có nên nhỏ hơn 0,5 hay không.",
      "hint": "Trước tiên hãy nhân 5 với 6, sau đó quyết định câu trả lời cần bao nhiêu chữ số thập phân.",
      "answer": "0,30, nhỏ hơn 0,5 vì sáu phần mười của nó là một phần của nó",
      "feedback": {
        "correct": "Hai chữ số thập phân và kiểm tra kích thước phù hợp với các chữ số.",
        "incorrect": "Năm nhân sáu là ba mươi và hai chữ số thập phân cho 0,30: câu trả lời là 3 hoặc 0,3 có điểm sai vị trí."
      }
    },
    {
      "id": "p4",
      "prompt": "Viết 1/6 dưới dạng số thập phân và cho biết chữ số nào lặp lại.",
      "hint": "Chia 1 cho 6 và xem phần còn lại sau chữ số đầu tiên.",
      "answer": "0,1666..., vậy là 6 lặp lại",
      "feedback": {
        "correct": "Bạn đã làm theo phần còn lại, đó là điều làm cho chữ số lặp lại hiển thị.",
        "incorrect": "Một chia cho sáu không phải là 0,16. Sau chữ số đầu tiên, số dư là 4, và giảm xuống 0 sẽ được 40 chia cho 6, 6 còn lại 4; 6 lặp lại."
      }
    },
    {
      "id": "p5",
      "prompt": "Viết 0,444... dưới dạng phân số ở dạng đơn giản nhất.",
      "hint": "Gọi x = 0,444..., rồi nhân với 10 rồi trừ x.",
      "answer": "4/9, vì 10x trừ x là 9x, và 9x = 4",
      "feedback": {
        "correct": "Phép trừ đã loại bỏ phần đuôi lặp lại và để lại một phương trình số nguyên.",
        "incorrect": "Nhân với 10 sẽ được 4,444..., không phải 4. Trừ x ban đầu nữa: 10x trừ x là 9x, và các đuôi hủy bỏ để lại 4."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tính 0,3 nhân với 0,2 và đưa ra đáp số thập phân.",
      "modelAnswer": "0,06",
      "marking": [
        "Nhân các chữ số để có được sáu.",
        "Cho câu trả lời hai chữ số thập phân, vì mỗi thừa số có một."
      ],
      "check": {
        "accepted": [
          "0.06",
          "0,06",
          ".06",
          "0.060",
          "0,060"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Người học cho biết 0,45 phải lớn hơn 0,5 vì 45 lớn hơn 5. Giải thích điều gì sai trong cách lập luận. Hiển thị sự so sánh giải quyết nó.",
      "modelAnswer": "Lý do so sánh các chữ số như thể chúng là số nguyên trong cùng một cột, nhưng thực tế không phải vậy: 0,45 là bốn mươi lăm phần trăm và 0,5 là năm phần mười, tức là năm mươi phần trăm. Được viết với cùng số vị trí thập phân, 0,45 và 0,50, cột thứ mười ghi 4 so với 5, vì vậy 0,5 là số lớn hơn. Số chữ số không liên quan; cột là thứ mang lại giá trị cho một chữ số.",
      "marking": [
        "Cho biết các chữ số của hai số nằm ở các cột khác nhau.",
        "Chuyển đổi cả hai thành phần trăm hoặc chuyển đổi 0,5 thành 0,50 để so sánh lượt thích với lượt thích.",
        "Kết luận rằng 0,5 lớn hơn, phù hợp với so sánh cột."
      ]
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Viết 0,272727... dưới dạng phân số ở dạng đơn giản nhất. Hiển thị phép trừ loại bỏ phần lặp lại.",
      "modelAnswer": "Hãy để x = 0,272727... . Khi đó 100x = 27,272727..., vì nhân với 100 sẽ di chuyển điểm qua toàn bộ khối có hai chữ số. Trừ x khỏi 100x sẽ được 99x = 27, do đó x = 27/99 = 3/11. Đuôi lặp lại bị hủy vì cả hai số đều có cùng chữ số sau dấu phẩy.",
      "marking": [
        "Phần (a): 100x − x = 27 (dấu 1).",
        "Phần (b): viết phân số 27/99 (dấu 1).",
        "Phần (b): đơn giản hóa 27/99 thành 3/11 (dấu 1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Hãy để x = 0,272727... . 100x − x là gì?",
            "marks": 1,
            "answer": 27,
            "explanation": "100x = 27,272727... và x = 0,272727..., do đó phép trừ sẽ cho 27 chính xác. Đuôi lặp lại giống hệt nhau ở cả số và số hủy."
          },
          {
            "id": "b",
            "prompt": "Do đó viết x dưới dạng phân số ở dạng đơn giản nhất.",
            "marks": 2,
            "response": "short",
            "short": [
              {
                "id": "b1",
                "marks": 2,
                "label": "3/11",
                "accept": [
                  "3/11",
                  "3 / 11"
                ]
              }
            ],
            "explanation": "Phép trừ cho 99x = 27, do đó x = 27/99. Cả hai số đều chia cho 9, cho ra 3/11. Câu trả lời nhỏ hơn 1 và gần với 0,27, khớp với số thập phân ban đầu."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "structured",
      "prompt": "Viết 5/12 dưới dạng số thập phân. Sử dụng dấu chấm hoặc dấu chấm lửng để hiển thị phần lặp lại.",
      "modelAnswer": "0,41666..., nơi 6 lặp lại. Với ký hiệu dấu chấm, dấu chấm nằm trên 6.",
      "marking": [
        "Phần (a): ghi 0,41666... và hiển thị 6 lặp lại (dấu 1).",
        "Phần (b): xác định 6 là chữ số lặp lại (dấu 1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Viết 5/12 dưới dạng số thập phân, tiếp tục cho đến khi một chữ số lặp lại.",
            "marks": 1,
            "response": "short",
            "short": [
              {
                "id": "a1",
                "marks": 1,
                "label": "0,41666... với chữ số 6 lặp lại",
                "accept": [
                  "0,41666...",
                  "0,4166...",
                  "0,416 recurring",
                  "0,41 6 recurring"
                ]
              }
            ],
            "explanation": "Chia 5 cho 12 sẽ được 0,4 với số dư 2, sau đó là 0,41 với số dư 8, sau đó lại là 0,416 với số dư 8. 8 còn lại lặp lại nên chữ số 6 lặp lại mãi mãi: 0,41666... ."
          },
          {
            "id": "b",
            "prompt": "Chữ số nào lặp lại?",
            "marks": 1,
            "answer": 6,
            "explanation": "Sau các chữ số 4 và 1, 8 còn lại tiếp tục quay trở lại, vì vậy mọi chữ số tiếp theo là 6. Phần lặp lại là một chữ số 6."
          }
        ]
      }
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Giải thích tại sao 5/12 tái diễn thay vì chấm dứt. Sử dụng các thừa số nguyên tố của 12 trong câu trả lời của bạn.",
      "modelAnswer": "12 = 2 × 2 × 3. Phân số ở dạng đơn giản nhất chỉ có số thập phân tận cùng khi mẫu số của nó có thể được viết bằng lũy ​​thừa của 2 và 5, bởi vì đó là các thừa số nguyên tố duy nhất của 10, 100, 1000 và các mẫu số khác cho ra số thập phân tận cùng. Không thể hủy thừa số 3 trong 12 vì 5 và 12 không có thừa số chung nên không có lũy thừa nào của 10 là bội số của 12. Do đó, phép chia không bao giờ có phần dư bằng 0 và số thập phân vô hạn tuần hoàn: 5/12 = 0,41666....",
      "marking": [
        "Viết 12 = 2 bình phương 3 hoặc liệt kê các số nguyên tố 2, 2 và 3 (dấu 1).",
        "Quy định rằng số thập phân tận cùng yêu cầu mẫu số chỉ được xây dựng từ 2s và 5s (dấu 1).",
        "Kết luận rằng hệ số 3 làm cho số thập phân tái diễn, lưu ý rằng 5/12 đã ở dạng đơn giản nhất (dấu 1)."
      ]
    },
    {
      "id": "a6",
      "kind": "constructed-response",
      "prompt": "Người học nói 0,999... phải nhỏ hơn 1 vì nó bắt đầu bằng 0. Giải thích, bằng cách sử dụng đại số, tại sao 0,999... = 1.",
      "modelAnswer": "Hãy để x = 0,999... . Sau đó 10x = 9,999... . Trừ x từ 10x sẽ được 9x = 9, do đó x = 1. Phép trừ là chính xác: các đuôi vô hạn giống hệt nhau và triệt tiêu nhau. Không có số nào giữa 0,999... và 1, vì vậy hai ký hiệu này đặt tên cho cùng một số. 0 trước điểm mô tả chữ số đầu tiên, không phải là giá trị ngắn hơn 1.",
      "marking": [
        "Đặt x = 0,999... và nhân với 10 (dấu 1).",
        "Trừ để thu được 9x = 9 (dấu 1).",
        "Kết luận x = 1 và giải thích rằng các đuôi lặp lại bị hủy bỏ một cách chính xác, thay vì được làm tròn (dấu 1)."
      ]
    },
    {
      "id": "a7",
      "kind": "structured",
      "prompt": "Viết 0,41666... dưới dạng phân số ở dạng đơn giản nhất. Hiển thị hai phép nhân mà bạn trừ.",
      "modelAnswer": "Hãy để x = 0,41666... . Sau đó là 100x = 41,666... và 10x = 4,1666... . Phép trừ cho 90x = 37,5, do đó x = 37,5/90 = 375/900 = 5/12.",
      "marking": [
        "Phần (a): 100x − 10x = 37,5 (dấu 1).",
        "Phần (b): ghi 375/900 (dấu 1).",
        "Phần (b): đơn giản hóa 375/900 thành 5/12 (dấu 1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Hãy để x = 0,41666... . 100x − 10x là gì?",
            "marks": 1,
            "answer": 37.5,
            "explanation": "100x = 41,666... và 10x = 4,1666..., do đó phép trừ sẽ cho 37,5. Đuôi 6 lặp lại giống nhau ở cả số và số hủy."
          },
          {
            "id": "b",
            "prompt": "Do đó viết x dưới dạng phân số ở dạng đơn giản nhất.",
            "marks": 2,
            "response": "short",
            "short": [
              {
                "id": "b1",
                "marks": 2,
                "label": "5/12",
                "accept": [
                  "5/12",
                  "5 / 12"
                ]
              }
            ],
            "explanation": "Phép trừ cho 90x = 37,5, do đó x = 37,5/90. Nhân tử số và mẫu số với 10 sẽ được 375/900 và chia cả hai cho 75 sẽ được 5/12."
          }
        ]
      }
    },
    {
      "id": "a8",
      "kind": "constructed-response",
      "prompt": "Viết 0,07 dưới dạng phân số ở dạng đơn giản nhất. Viết 3/10 dưới dạng số thập phân. Giải thích những gì các cột cho bạn biết theo từng hướng.",
      "modelAnswer": "0,07 là 7 phần trăm hoặc 7/100; 0 ở cột phần mười cho biết cột đó trống và 7 đếm phần trăm. 3/10 là 0,3, vì 3 nằm ở cột thứ mười, cột đầu tiên sau điểm. Điểm đánh dấu nơi kết thúc của những cái đó; các cột sau nó đếm phần mười và phần trăm, do đó mẫu số của 10 hoặc 100 ánh xạ trực tiếp lên các cột đó.",
      "marking": [
        "Cung cấp 7/100 cho 0,07, không phải 7/10.",
        "Tặng 0,3 cho 3/10.",
        "Giải thích cột phần mười và phần trăm cũng như vai trò của số 0 bên trong."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Nhãn hiệu thuốc ghi 0,5 mg và nhãn thứ hai ghi 0,45 mg. Bệnh nhân cho biết nhãn thứ hai phải có liều lượng lớn hơn vì nó có nhiều chữ số hơn. Liều lượng nào lớn hơn và bạn sẽ nói gì để sửa lại lý do mà không cần lặp lại quy tắc?",
      "whyItTransfers": "Cài đặt là nhãn thuốc chứ không phải là bảng tính và hậu quả là trả lời sai. Người học phải sử dụng cột so sánh để điều chỉnh niềm tin thay vì tính toán câu trả lời.",
      "answer": "Liều lượng mg 0,5 lớn hơn: năm phần mười là năm mươi phần trăm so với bốn mươi lăm phần trăm. Nhiều chữ số hơn có nghĩa là độ chính xác cao hơn khi in chứ không phải số lượng lớn hơn.",
      "marking": [
        "Xác định 0,5 mg là liều lớn hơn.",
        "Giải thích sự so sánh theo phần trăm hoặc bằng cách đệm 0,5 vào 0,50.",
        "Tách số chữ số khỏi kích thước của lượng."
      ]
    },
    {
      "id": "t2",
      "prompt": "cho đến khi chia đều £1 cho ba người. Nó hiển thị mỗi lượt chia sẻ là £0,33 và một khách hàng cho biết máy tính tiền đã mất một xu. Giải thích chia sẻ chính xác là gì. Nói lý do tại sao màn hình được làm tròn. Nói xem một xu có bị mất hay không.",
      "whyItTransfers": "Người học phải phân biệt một giá trị định kỳ chính xác với một màn hình tròn và suy luận xem phần còn thiếu của một xu đã biến đi đâu thay vì coi màn hình là câu trả lời.",
      "answer": "Mỗi chia sẻ chính xác là 1/3 = £0,333..., tái diễn. Máy tính tiền hiển thị £0,33 vì nó hiển thị lượng đến từng xu gần nhất. Ba màn hình của £0,33 được thêm vào £0,99, nhưng đồng xu không bị mất: số cổ phiếu chính xác được thêm vào £1 và thanh toán bằng tiền mặt sẽ cần có quyết định làm tròn. Số thập phân định kỳ là giá trị chính xác, không phải giá trị gần đúng.",
      "marking": [
        "Đưa ra chia sẻ chính xác là 1/3 hoặc £0,333... (dấu 1).",
        "Giải thích rằng £0,33 là màn hình tròn đến đồng xu gần nhất (dấu 1).",
        "Tính số xu rõ ràng mà không yêu cầu tổng số cổ phiếu chính xác là £0,99 (nhãn hiệu 1)."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Cái nào lớn hơn, 0,7 hay 0,65?",
      "answer": "0,7, bởi vì bảy phần mười là bảy mươi phần trăm so với sáu mươi lăm.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tính 0,5 nhân với 0,4.",
      "answer": "0,2, vì năm nhân bốn là hai mươi và hai chữ số thập phân là hai mươi phần trăm.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Cái nào lớn hơn, 0,305 hay 0,35? Giải thích bằng cách đặt tên cột quyết định.",
      "answer": "0,35 lớn hơn. So sánh phần mười trước: cả hai đều có ba phần mười, sau đó 0,305 không có phần trăm trong khi 0,35 có năm phần trăm, do đó cột phần trăm quyết định.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Viết 0,363636... dưới dạng phân số ở dạng đơn giản nhất.",
      "answer": "4/11, vì 100x − x = 99x = 36 và 36/99 đơn giản hóa thành 4/11.",
      "when": "week-later"
    },
    {
      "id": "x5",
      "prompt": "7/8 và 5/6 nào có số thập phân tận cùng? Giải thích bằng cách sử dụng mẫu số.",
      "answer": "7/8 kết thúc, vì 8 = 2 được lập phương và mẫu số chỉ sử dụng 2 nguyên tố. 5/6 tái diễn, vì 6 = 2 × 3 và hệ số 3 không phải là 2 hay 5.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Các cột tiếp tục vượt qua điểm: phần mười, phần trăm, phần nghìn. Mỗi cái là một phần mười của cái trước.",
    "So sánh từng cột số thập phân. Đầu tiên cho cả hai cùng số chữ số thập phân.",
    "số 0 ở cuối không thay đổi gì cả. bằng 0 ngay sau điểm giữ cột mở.",
    "Để nhân các số thập phân, hãy nhân các chữ số. Thêm các chữ số thập phân. Sau đó kiểm tra kích thước của câu trả lời.",
    "Phân số ở dạng đơn giản nhất chỉ kết thúc trong một trường hợp. Mẫu số của nó phải không có thừa số nguyên tố nào ngoại trừ 2 và 5. Nếu không thì số thập phân của nó sẽ tái diễn.",
    "Để biến một số thập phân tuần hoàn thành một phân số, hãy nhân để xếp thành một khối. Sau đó trừ và giải."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi số thập phân được đọc theo từng cột, có điểm được đặt tên là ranh giới giữa số một và phần mười nên chữ số và cột của nó được nghe cùng nhau. Số thập phân định kỳ được thông báo là 'không có điểm ba định kỳ' hoặc với khối lặp được đặt tên, do đó dấu chấm không được đọc dưới dạng số chưa hoàn thành."
    },
    {
      "need": "dyslexia",
      "alternative": "Số thập phân được hiển thị với các cột cách đều nhau và được gắn nhãn phía trên các chữ số, đồng thời các phép so sánh được viết chồng lên số kia để các cột căn chỉnh rõ ràng."
    },
    {
      "need": "motor",
      "alternative": "Câu trả lời có thể được đưa ra với điểm đã được đặt sẵn và chỉ các chữ số được gõ, vì vậy câu trả lời không phụ thuộc vào việc tìm một phím nhỏ."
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
