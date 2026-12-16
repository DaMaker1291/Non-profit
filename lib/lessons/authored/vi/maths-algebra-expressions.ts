import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Biểu thức đại số
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "algebra-expressions",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra: notation, collecting like terms and expanding brackets",
    "level": "Key Stage 3 to GCSE Foundation",
    "note": "Scope cited against the published GCSE mathematics subject content. No specification or textbook text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Đọc 5x dưới dạng số x. Giải thích 5x, 5 + x và x lần x khác nhau như thế nào.",
      "evidence": "Đối với x = 4, người học đánh giá 5x là 20, phân biệt nó với 5 + x = 9 và giải thích rằng x nhân với x là x² chứ không phải 2x."
    },
    {
      "statement": "Đơn giản hóa một biểu thức bằng cách gom các hạng tử có cùng một chữ cái. Nói lý do tại sao các hạng tử không giống nhau không thể được hợp nhất.",
      "evidence": "Người học đơn giản hóa 7x + 4 − 3x + 9 thành 4x + 13, nhóm các hạng tử x riêng biệt với các hằng số và từ chối 3x + 2y = 5xy với một sự thay thế."
    },
    {
      "statement": "Mở rộng một dấu ngoặc đơn bằng cách nhân mọi số hạng trong đó. Kiểm tra câu trả lời bằng một giá trị.",
      "evidence": "Người học mở rộng 3(x + 4) thành 3x + 12, giải thích tại sao 3x + 4 quá nhỏ và kiểm tra cả hai dạng tại x = 2 bằng cách lấy 18 từ mỗi dạng."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "order-ops"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Hãy tập 3 + 4 × 2.",
        "answer": "11. Phép nhân tạo thành một số tám. Ba được thêm vào nó. Làm việc từ trái sang phải sẽ cho ra 14 sai.",
        "targets": [
          "order-ops"
        ]
      },
      {
        "id": "d2",
        "question": "Tập thể dục (3 + 4) × 2.",
        "answer": "14. Dấu ngoặc làm cho lượng bảy được nhân đôi. Đó là một nhóm khác với lần kiểm tra đầu tiên.",
        "targets": [
          "order-ops"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Trường đựng bút viết bảng trong những chiếc hộp giống hệt nhau. Mỗi hộp chứa cùng một số bút không xác định. Kệ có ba hộp và bốn chiếc bút rời. Bạn có thể viết tổng số là 3x + 4. Điều đó ngắn hơn việc vẽ từng ô. Nó chỉ hữu ích nếu bạn vẫn có thể trả lời các câu hỏi. Có bao nhiêu cây bút nếu một hộp đựng được sáu cây bút? Điều gì xảy ra nếu một giáo viên khác thêm hai hộp nữa? Biểu thức là một mô tả ngắn gọn về một lượng. Nó không phải là một mật mã để học.",
    "why": "Đại số bắt đầu khi một số chưa được biết đến. Bạn vẫn phải đếm, tổng hợp và so sánh. Chữ là tên của con số đó. Con số phía trước lá thư cho biết bạn có bao nhiêu bản sao. Một bài toán có thể cho chữ cái những giá trị khác nhau. Bên trong một biểu thức, chữ cái đại diện cho một giá trị. Ba bước đi tiếp theo từ ý tưởng đó. Gom các hạng tử mô tả cùng một loại sự vật. Mở rộng dấu ngoặc để nhân một số nguyên. Nhập một giá trị để kiểm tra xem biểu thức có còn nghĩa giống nhau không."
  },
  "explanation": [
    {
      "heading": "Chữ là một số có tên",
      "paragraphs": [
        "Trong 5x, 5 được gọi là hệ số. X là ẩn số. Biểu thức có nghĩa là năm bản sao của x được cộng lại với nhau. Nếu x là 4 thì giá trị là 20. Nó không có nghĩa là năm theo sau là bốn. Nó cũng không có nghĩa là năm cộng bốn. Hệ số cho bạn biết bạn có bao nhiêu bản sao chưa biết. Bức thư cho bạn biết ẩn số nào đang được tính. Vì vậy 5x và 5 + x là các biểu thức khác nhau. Chúng chứa hai biểu tượng giống nhau nhưng chúng không chứa cùng số lượng.",
        "Chữ cái có thể là một biến. Biến là một số thay đổi theo từng trường hợp. Chữ cái cũng có thể là một ẩn số. Một ẩn số là một số bạn chưa tìm thấy. Máy tính xách tay có giá £3. Giá của n cuốn sổ là 3n. Ở đây n là một biến, vì số lượng sổ ghi chép có thể thay đổi. Bây giờ lấy ba hộp và bốn chiếc bút rời, tổng cộng có hai mươi hai chiếc bút. Ở đây x là ẩn số vì có một giá trị cần tìm. Đại số hoạt động theo cách tương tự trong cả hai trường hợp. Đặt một giá trị vào và biểu thức sẽ trở thành một số. Hãy giữ ý nghĩa đó trong tầm nhìn. Khi đó bạn sẽ không coi x là một đối tượng. Bạn sẽ không đọc x là cách viết ngắn gọn của chữ số 1."
      ]
    },
    {
      "heading": "Chỉ những từ giống nhau mới có thể được tính cùng nhau",
      "paragraphs": [
        "Hạng tử là các phần của một biểu thức. Phép cộng và phép trừ tách chúng ra. Trong 7x + 4 − 3x + 9 có bốn hạng tử. Hai là số hạng x. Hai là hằng số. Các số hạng x giống như các số hạng vì phần chữ cái của chúng giống hệt nhau. Các hằng số cũng giống như các hạng tử vì chúng không có phần chữ cái. Gom 7x và −3x để nhận 4x. Gom 4 và 9 để nhận 13. Biểu thức được đơn giản hóa thành 4x + 13. Thứ tự của các hạng tử không thay đổi giá trị. Việc nhóm các gia đình làm cho số lượng dễ nhìn thấy.",
        "Các hạng tử có chữ cái khác nhau không thể được hợp nhất. Bạn không thể thêm hệ số của họ. Trong 3x + 2y, x và y là những ẩn số khác nhau. Biểu thức đếm ba của một thứ và hai của một thứ khác. Vì vậy, nó vẫn là 3x + 2y. Viết 5xy phát minh ra một tích chưa bao giờ được đề cập đến. Thay thế cho thấy lỗi một cách nhanh chóng. Lấy x = 2 và y = 2. Biểu thức ban đầu là 10. Biểu thức 5xy là 20. Quy tắc tương tự giữ x và x² tách biệt nhau. Một x là độ dài. x² là một khu vực. Vì vậy 3x + 2x² không thể trở thành 5x² hoặc 5x được lập phương. Tên các bộ phận của chữ cái có kích cỡ khác nhau."
      ]
    },
    {
      "heading": "Mở rộng nhân toàn bộ dấu ngoặc",
      "paragraphs": [
        "Dấu ngoặc nhóm các hạng tử thành một lượng. Trong 3(x + 4), tổng lượng x + 4 tăng gấp ba lần. Vậy x và 4 đều tăng gấp ba lần. Điều đó mang lại 3x + 12. Mô hình diện tích cho thấy lý do tại sao. Vẽ một hình chữ nhật cao ba đơn vị. Chia chiều rộng của nó thành một phần có nhãn x và một phần có nhãn 4. Ô lớn có diện tích 3x. Ô hẹp có diện tích 12. Tổng diện tích là hai ô được thêm vào. Việc mở rộng ghi hai vùng ô riêng biệt. Việc đặt tên cho toàn bộ hình chữ nhật cùng một lúc cũng thực hiện công việc tương tự trong một bước.",
        "Quy tắc này cũng hoạt động với phép trừ bên trong dấu ngoặc. Nó cũng hoạt động khi hệ số âm. Trong 4(2x − 3), 4 nhân 2x và −3. Điều đó mang lại 8x − 12. Trong −2(x + 5), dấu trừ thuộc về hệ số. Cả hai tích đều đổi dấu nên đáp án là −2x − 10. Kiểm tra tốt là nhập số sau khi mở rộng. Lấy x = 1. Khi đó 4(2x − 3) là 4 × (−1) = −4. Và 8x − 12 là 8 − 12 = −4. Nếu hai giá trị khác nhau, bạn đã bỏ sót một hạng tử hoặc mất một dấu."
      ]
    },
    {
      "heading": "Thay thế cho thấy biểu thức vẫn có nghĩa giống nhau",
      "paragraphs": [
        "Thay thế có nghĩa là đặt một con số vào vị trí của mỗi bản sao của bức thư. Sau đó bạn đánh giá kết quả. Đánh giá là tìm ra giá trị của nó. Đây là thử nghiệm trực tiếp nhất về sự đơn giản hóa. Biểu thức ban đầu và biểu thức đơn giản phải cho cùng một giá trị cho mọi số được phép. Lấy 7x + 4 − 3x + 9 và cách đơn giản hóa 4x + 13. Tại x = 2, bản gốc cho 21: 14 + 4 − 6 + 9. Biểu thức đơn giản hóa là 8 + 13 = 21. Giả sử một người học viết 4x + 9. Khi đó giá trị sẽ là 17. Kiểm tra tìm thấy hằng số bị thiếu cùng một lúc.",
        "Sự thay thế cũng biến một biểu thức thành một công cụ. Lấy một hình chữ nhật. Chiều rộng của nó là x cm. Chiều dài của nó gấp đôi chiều rộng cộng với năm cm. Chu vi là 2x + 2(2x + 5). Điều đó đơn giản hóa thành 6x + 10. Tại x = 8 chu vi là 58 cm. Đại số không làm thay đổi hình chữ nhật. Nó làm cho mối quan hệ đủ ngắn để tính toán, so sánh và sử dụng lại. Sự thay người cuối cùng không phải là sự thay người bổ sung. Nó nối biểu thức trở lại số lượng mà nó mô tả."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Hệ số đếm các bản sao của một ẩn số. Ba hộp và bốn quầy rời là ba bản sao của x cộng bốn. Chúng không phải là các chữ số ba và bốn được viết cạnh nhau.",
      "notation": "3x + 4",
      "caption": "3 cho biết có ba hộp. X tên những gì có trong hộp. 4 đếm các bộ đếm rời nên nó là một dòng tích riêng biệt. Nó không thể được hợp nhất với các hộp."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "hình chữ nhật cao ba đơn vị có chiều rộng x và 4. Nó chia thành hai ô. Các vùng ô là 3x và 12. Toàn bộ khu vực là tổng của họ.",
      "notation": "3(x + 4) = 3 × x + 3 × 4 = 3x + 12",
      "caption": "Mô hình diện tích cho thấy tại sao mọi số hạng trong ngoặc đều được nhân với nhau. 12 không phải là một phụ kiện. Đó là diện tích của ô thứ hai.",
      "figure": {
        "spec": {
          "kind": "rectangle",
          "widthParts": [
            {
              "units": 1,
              "label": "x"
            },
            {
              "units": 4,
              "label": "4"
            }
          ],
          "heightParts": [
            {
              "units": 3,
              "label": "3"
            }
          ]
        },
        "caption": "Ba hàng cao 3 bao phủ một dải rộng x và một dải rộng 4. Hai vùng ô có diện tích 3x và 12. Toàn bộ hình chữ nhật có diện tích 3x + 12. Dấu ngoặc mô tả cùng một lượng. Bạn có thể đọc tổng diện tích từ hình."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Tập hợp các nhóm từ giống nhau theo phần chữ cái trước. Các số hạng x và các hằng số được tính vào các họ riêng biệt. Sau đó chúng được viết cùng nhau.",
      "notation": "7x + 4 − 3x + 9 = (7x − 3x) + (4 + 9) = 4x + 13",
      "caption": "Các số hạng x kết hợp thành bốn bản sao của x. Các hằng số kết hợp thành mười ba. Hai kết quả này khác nhau vì chúng mô tả các loại lượng khác nhau."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Rút gọn 7x + 4 − 3x + 9.",
      "steps": [
        {
          "move": "Nhóm các số hạng x lại với nhau. Nhóm các hằng số lại với nhau. Điều đó mang lại 7x − 3x và 4 + 9.",
          "why": "Chỉ những hạng tử có phần chữ cái giống nhau mới có thể được tính cùng nhau. Việc nhóm trước làm cho việc hợp nhất một số hạng x với một hằng số do nhầm lẫn trở nên khó khăn hơn."
        },
        {
          "move": "Trừ các hệ số x: 7 − 3 = 4. Các số hạng x tạo thành 4x.",
          "why": "Các hệ số đếm các bản sao của cùng một ẩn số. Số lượng của họ trừ đi. Phần chữ giữ nguyên x."
        },
        {
          "move": "Thêm các hằng số: 4 + 9 = 13. Biểu thức đơn giản hóa là 4x + 13.",
          "why": "Các hằng số là một họ riêng biệt, vì vậy 13 vẫn là một hằng số. Câu trả lời giữ 4 từ các số hạng x và 13 từ các hằng số."
        }
      ],
      "answer": "4x + 13"
    },
    {
      "id": "w2",
      "prompt": "Mở rộng và đơn giản hóa 3(2x − 5) + 4x.",
      "steps": [
        {
          "move": "Nhân cả hai số hạng trong ngoặc với 3. 3 × 2x = 6x và 3 × (−5) = −15.",
          "why": "Dấu ngoặc là một lượng được nhân ba. Mỗi số hạng bên trong đều tăng gấp ba lần. Chỉ nhân 2x sẽ khiến −5 ở kích thước cũ."
        },
        {
          "move": "Viết phần khai triển dưới dạng 6x − 15 + 4x. Sau đó gom các số hạng x.",
          "why": "6x và 4x giống như các hạng tử. −15 là một hằng số. Các hạng tử tương tự mang lại 6x + 4x = 10x."
        },
        {
          "move": "Biểu thức đơn giản hóa là 10x − 15. Kiểm tra tại x = 2. Bản gốc cho 3(−1) + 8 = 5. Câu trả lời là 20 − 15 = 5.",
          "why": "Cả hai hình thức đều cho cùng một giá trị. Điều đó xác nhận việc mở rộng và bộ sưu tập vẫn giữ nguyên biểu thức. Câu trả lời giữ 10 theo số hạng x và 15 theo hằng số."
        }
      ],
      "answer": "10x − 15"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "3x + 2y đơn giản hóa thành 5xy, vì bạn cộng các hệ số và nối các chữ cái.",
      "whyItFails": "Việc thêm sẽ đếm xem bạn có bao nhiêu bản sao của mỗi loại. Chữ x và y khác loại nên số lượng của chúng không thể gộp lại được. Việc nối các chữ cái cũng biến một khoản tiền thành một tích chưa từng có. Lấy x = 2 và y = 2. Biểu thức ban đầu là 10. Tích 5xy là 20.",
      "correction": "Giữ các hạng tử với các chữ cái khác nhau ngoài. Để nguyên 3x + 2y. Sau đó đặt một giá trị vào bản gốc và vào phần đơn giản hóa được đề xuất. Các giá trị sẽ khác nhau.",
      "contrast": {
        "wrong": "3x + 2y = 5xy",
        "right": "3x + 2y vẫn là 3x + 2y, vì x và y không giống nhau"
      }
    },
    {
      "id": "m2",
      "belief": "3(x + 4) mở rộng thành 3x + 4, vì 3 chỉ nhân x.",
      "whyItFails": "Dấu ngoặc nhóm x + 4 thành một lượng. 3 nhân toàn bộ lượng đó. 4 là một phần của nhóm nên nó cũng được nhân lên. Tại x = 2 giá trị thực là 18. Biểu thức 3x + 4 cho 10.",
      "correction": "Vẽ hai ô của mô hình khu vực. Hoặc viết phép nhân trên cả hai số hạng: 3 × x cộng 3 × 4. Sau đó đặt một giá trị vào dấu ngoặc và vào phần khai triển. không khớp có nghĩa là bạn đã bỏ sót một hạng tử.",
      "contrast": {
        "wrong": "3(x + 4) = 3x + 4",
        "right": "3(x + 4) = 3x + 12"
      }
    },
    {
      "id": "m3",
      "belief": "x nhân với x là 2x, vì hai số hạng x cộng hệ số của chúng.",
      "whyItFails": "Phép nhân và phép cộng là các phép toán khác nhau. Hai bản sao của x được thêm vào tạo thành 2x. Hai bản sao được nhân lên sẽ tạo thành x², vì chữ cái được sử dụng làm hệ số hai lần. Tại x = 3, 2x là 6. x² là 9.",
      "correction": "Hỏi xem biểu thức đếm số bản sao hay nhân thừa số. Sử dụng mô hình diện tích cho một tích. Hình vuông cạnh x có diện tích x², không gấp đôi x. Viết hệ số và lũy thừa ở những nơi riêng biệt.",
      "contrast": {
        "wrong": "x × x = 2x",
        "right": "x × x = x², trong khi x + x = 2x"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Rút gọn 5x + 8 − 2x + 3.",
      "hint": "Tách các số hạng x khỏi các hằng số trước khi thực hiện bất kỳ phép tính nào. Chỉ các hạng tử trong cùng một họ có thể được kết hợp.",
      "answer": "Các số hạng x tạo thành 5x − 2x = 3x, và các hằng số tạo thành 8 + 3 = 11, vì vậy biểu thức là 3x + 11.",
      "feedback": {
        "correct": "Bạn đã gom từng họ riêng biệt và giữ cho số hạng x và hằng số không bị hợp nhất.",
        "incorrect": "Nhóm 5x và −2x lại với nhau, sau đó nhóm 8 và 3 lại với nhau. Hai kết quả vẫn tách biệt: 3x + 11, không phải 14x."
      }
    },
    {
      "id": "p2",
      "prompt": "Mở rộng 2(3x + 4).",
      "hint": "2 nhân toàn bộ dấu ngoặc, do đó, nó phải đạt cả 3x và 4.",
      "answer": "2 × 3x = 6x và 2 × 4 = 8, do đó bản mở rộng là 6x + 8. Kiểm tra tại x = 1: 2(7) = 14 và 6 + 8 = 14.",
      "feedback": {
        "correct": "Cả hai số hạng trong ngoặc đều được nhân và kiểm tra thay thế cho cùng một giá trị từ cả hai dạng.",
        "incorrect": "Nhân 4 cũng như 3x. Dấu ngoặc là một số lượng được nhân đôi, vì vậy 2(3x + 4) là 6x + 8, không phải 6x + 4."
      }
    },
    {
      "id": "p3",
      "prompt": "Đánh giá 4x − 3 khi x = −2.",
      "hint": "Đặt giá trị âm trong ngoặc trước khi nhân, để dấu di chuyển theo số. Phép nhân được hoàn thành trước phép trừ.",
      "answer": "4 × (−2) − 3 = −8 − 3 = −11. Giá trị âm làm cho số hạng đầu tiên âm và trừ đi ba số nữa sẽ có kết quả là −11.",
      "feedback": {
        "correct": "Bạn thay thế giá trị âm bằng dấu của nó và hoàn thành phép nhân trước khi trừ.",
        "incorrect": "Viết 4 × (−2) trước là −8, sau đó trừ 3: −8 − 3 = −11. Viết 4 × −2 không có dấu ngoặc là cách dấu bị mất."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Giải thích tại sao 3x + 2y không thể trở thành 5xy. Nhiều người học mở rộng 3(x + 4) thành 3x + 4. Giải thích tại sao phần mở rộng phù hợp là 3x + 12. Sử dụng sự thay thế trong ít nhất một câu trả lời.",
      "modelAnswer": "Các hạng tử 3x và 2y có các chữ cái khác nhau. Chúng mô tả các loại số lượng khác nhau nên số lượng của chúng không thể cộng vào được. Viết 5xy biến tổng của chúng thành tích. Tại x = 2 và y = 2 biểu thức gốc là 10. Tích 5xy là 20. Vì vậy, việc đơn giản hóa được đề xuất đã thay đổi giá trị. Trong 3(x + 4), dấu ngoặc nhóm x + 4 thành một lượng. 3 nhân cả nhóm nên cả hai số hạng đều tăng gấp ba lần. Điều đó mang lại 3x + 12. Tại x = 2, dấu ngoặc mang lại 18. Biểu thức 3x + 12 cũng cho 18. Biểu thức 3x + 4 chỉ cho 10. Mô hình diện tích cho thấy điều tương tự. 12 là diện tích của ô thứ hai, không phải ô phụ.",
      "marking": [
        "Phát biểu rằng x và y không giống nhau nên không thể cộng các hệ số của chúng.",
        "Giải thích rằng 5xy là một tích số chứ không phải một tổng và hỗ trợ sự phân biệt bằng một sự thay thế.",
        "Giải thích rằng hệ số này nhân toàn bộ dấu ngoặc, không chỉ số hạng đầu tiên của nó.",
        "Mở rộng chính xác thành 3x + 12 và sử dụng mô hình thay thế hoặc mô hình khu vực để xác nhận giá trị."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Rút gọn 8x + 5 − 3x + 2.",
      "modelAnswer": "5x + 7",
      "marking": [
        "Gom các số hạng x: 8x − 3x = 5x.",
        "Gom các hằng số: 5 + 2 = 7 và tách biệt hai họ."
      ],
      "check": {
        "accepted": [
          "5x + 7",
          "5x+7"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Mở rộng 4(2x − 3).",
      "modelAnswer": "8x − 12",
      "marking": [
        "Nhân 4 với 2x để thu được 8x.",
        "Nhân 4 với −3 để thu được −12, giữ nguyên dấu âm."
      ],
      "check": {
        "accepted": [
          "8x - 12",
          "8x−12",
          "8x-12"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Hình chữ nhật có chiều rộng x cm và chiều dài 2x + 5 cm. Viết biểu thức tính chu vi và rút gọn nó. Sau đó tính chu vi khi x = 8.",
      "whyItTransfers": "Bài học đơn giản hóa các biểu thức và mở rộng một dấu ngoặc đơn trong một ví dụ hoạt động. Ở đây, người học phải chọn cấu trúc chu vi, tạo thành hai bản sao của mỗi chiều, mở rộng dấu ngoặc, gom các số hạng thu được và sau đó đánh giá biểu thức đơn giản hóa trong tình huống ban đầu. Đại số rất quen thuộc; số lượng và thứ tự các bước không được đưa ra.",
      "answer": "Chu vi là 2x + 2(2x + 5). Việc mở rộng mang lại 2x + 4x + 10, đơn giản hóa thành 6x + 10. Khi x = 8, chu vi là 6 × 8 + 10 = 48 + 10 = 58 cm. Kiểm tra từ các kích thước sẽ cho chiều rộng 8 cm và chiều dài 21 cm, do đó 2(8 + 21) = 58 cm.",
      "marking": [
        "Tạo chu vi bằng hai lần chiều rộng cộng với hai lần chiều dài, thay vì chỉ cộng mỗi chiều một.",
        "Mở rộng 2(2x + 5) thành 4x + 10 và gom các số hạng x để thu được 6x + 10.",
        "Thay thế x = 8 vào biểu thức đơn giản và thu được 58.",
        "Nêu đơn vị bằng cm và kiểm tra kết quả từ kích thước thực tế."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Rút gọn 4x + 3x − 2.",
      "answer": "Các số hạng x kết hợp thành 7x, trong khi hằng số vẫn tách biệt, do đó biểu thức là 7x − 2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Mở rộng 5(x − 2).",
      "answer": "5 nhân cả hai số hạng trong ngoặc: 5x − 10. Tại x = 3, dấu ngoặc là 5 và phần mở rộng là 15 − 10 = 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tại sao 3x + 2x² không bằng 5x²?",
      "answer": "Các phần chữ cái khác nhau: x và x² là các đại lượng có kích thước khác nhau nên không thể cộng hệ số của chúng. Tại x = 2, biểu thức gốc là 6 + 8 = 14, trong khi 5x² là 20.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Hệ số đếm các bản sao của một ẩn số. 3x có nghĩa là ba bản sao của x. Nó không có nghĩa là ba cộng x.",
    "Chỉ những hạng tử có phần chữ cái giống nhau mới có thể được gom. 3x + 2y và 3x + 2x² vẫn tách biệt.",
    "Việc mở rộng sẽ nhân mọi số hạng trong ngoặc. Vậy 3(x + 4) = 3x + 12.",
    "Đặt một giá trị vào bản gốc và ở dạng đơn giản. Hai giá trị phải đồng ý."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi biểu thức được đọc dưới dạng câu cũng như ký hiệu: 3x được mô tả dưới dạng ba bản sao của x và mỗi bước thực hiện đặt tên cho thao tác trước kết quả."
    },
    {
      "need": "low-vision",
      "alternative": "Mô hình khu vực được mô tả bằng từ và các biểu thức được đặt trong các khối lớn, có độ tương phản cao, không có ý nghĩa bằng màu sắc hoặc chỉ một chỉ số trên nhỏ."
    },
    {
      "need": "dyslexia",
      "alternative": "Bài học tách biệt họ đang được gom với kết quả số học trên dòng riêng nên người đọc không cần phải theo dõi hai loại hạng tử qua một đoạn văn dày đặc."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các bài thực hành đều được nhập hoặc chọn và không cần phải kéo và thả các hạng tử."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "The explanations, examples, practice and assessment are original to OpenMind."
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
      "authoredAt": "2026-11-09",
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
