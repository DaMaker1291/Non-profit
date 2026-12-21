import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "subtraction",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: subtraction and written methods",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Trừ một số nguyên này cho một số nguyên khác bằng phương pháp đặt tính, thực hiện mượn ở hàng chục khi chữ số ở hàng bị trừ không đủ để trừ.",
      "evidence": "Người học tính 63 trừ 28 bằng 35 và thể hiện thao tác mượn ở hàng đơn vị thay vì đảo ngược vị trí các chữ số để tránh phải mượn."
    },
    {
      "statement": "Diễn giải ý nghĩa của phép trừ và lựa chọn giữa việc 'bớt đi' và 'tìm sự chênh lệch'.",
      "evidence": "Người học trả lời câu hỏi 'còn lại bao nhiêu' và 'cách nhau bao nhiêu' với cùng một phép tính, và nêu rõ cách hiểu mà câu hỏi yêu cầu."
    },
    {
      "statement": "Kiểm tra lại phép trừ bằng cách cộng ngược lại kết quả và thực hiện ước lượng trước.",
      "evidence": "Người học kiểm tra 300 trừ 47 bằng 253 bằng cách cộng 253 và 47, đồng thời bác bỏ kết quả lớn hơn số ban đầu."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "addition"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Trong số 63, chữ số 6 có giá trị bao nhiêu và chữ số 3 có giá trị bao nhiêu?",
        "answer": "Chữ số 6 có giá trị là sáu mươi và chữ số 3 có giá trị là ba, dựa trên hàng của chúng.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Nếu bạn đổi một chục thành các đơn vị, bạn có bao nhiêu đơn vị?",
        "answer": "Mười đơn vị, vì một chục bằng mười đơn vị được viết trong một ký hiệu.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "35 cộng 28 bằng bao nhiêu?",
        "answer": "63. Việc kiểm tra cuối phép trừ là cộng ngược kết quả, vì vậy thực tế này cần phải có sẵn. Nếu không, hãy cộng hàng chục và hàng đơn vị riêng biệt bằng bộ đếm hoặc phép tính viết, sau đó quay lại phép trừ.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một lọ chứa 63 viên bi: 40 viên màu đỏ và 23 viên màu xanh. Một câu hỏi yêu cầu tìm số bi không phải màu xanh. Một câu hỏi khác yêu cầu tìm xem có nhiều hơn bao nhiêu viên bi đỏ so với bi xanh. Cả hai câu hỏi đều sử dụng phép trừ, nhưng con số bạn bắt đầu và ý nghĩa của kết quả thì khác nhau.",
    "why": "Phép trừ là phép ngược của phép cộng, vì vậy cộng ngược kết quả sẽ kiểm tra lại bài làm. Phương pháp đặt tính là phương pháp cột với một bước mới: khi một hàng không đủ để trừ, hãy đổi một đơn vị từ hàng kế tiếp sang mười đơn vị. Xác định tên gọi của hai số lượng trước tiên sẽ cho bạn biết cách đọc phép tính mà bạn cần."
  },
  "explanation": [
    {
      "heading": "Hai câu hỏi, một phép tính",
      "paragraphs": [
        "Phép trừ giải đáp hai loại câu hỏi, và cả hai đều sử dụng cùng một dấu trừ. Loại thứ nhất hỏi về những gì còn lại sau khi một phần bị bớt đi. Từ một túi có 63 viên đếm, lấy ra 23 viên thì còn lại 40 viên. Loại thứ hai hỏi về khoảng cách giữa hai số lượng. Đội đỏ ghi 40 điểm và đội xanh ghi 23 điểm. Khoảng cách là 17 điểm. Trong câu hỏi thứ nhất, số bắt đầu là 63, là tổng thể. Trong câu hỏi thứ hai, số bắt đầu là 40, là phần lớn hơn. Hãy quyết định xem câu hỏi đang yêu cầu gì trước khi chọn các con số. Từ ngữ xung quanh các con số thường cho biết đó là loại câu hỏi nào.",
        "Hai ví dụ khác cho thấy hai cách đọc tương tự. Một chiếc xe buýt chở 52 người và 19 người xuống ở trạm. Đó là 52 − 19 = 33 người còn trên xe. Sam tiết kiệm được 52 bảng và Tom tiết kiệm được 19 bảng. Đó là 52 − 19 = 33 bảng nhiều hơn. Các con số và kết quả khớp nhau, nhưng câu hỏi khác nhau. Câu hỏi 'còn lại bao nhiêu' bớt đi một phần từ tổng thể. Câu hỏi 'nhiều hơn bao nhiêu' đo lường khoảng cách dọc theo một đường thẳng. Nêu tên hai số lượng trước tiên sẽ giúp không bỏ sót cách đọc thứ hai."
      ],
      "taught": {
        "paragraphs": [
          "Phép trừ giải đáp hai câu hỏi với cùng một dấu trừ. Câu hỏi 'bớt đi' bắt đầu với một tổng thể và bớt đi một phần: 52 người trên xe buýt, 19 người xuống, và 52 − 19 = 33 người còn lại. Câu hỏi 'chênh lệch' so sánh hai số lượng và tìm khoảng cách: 52 bảng tiết kiệm được so với 19 bảng tiết kiệm được là 52 − 19 = 33 bảng nhiều hơn.",
          "Các con số có thể giống nhau trong khi ý nghĩa thay đổi. Trong câu hỏi 'bớt đi', số bắt đầu là tổng thể. Trong câu hỏi 'chênh lệch', số bắt đầu là phần lớn hơn. Hãy đọc từ ngữ xung quanh các con số và xác định cái gì đang bị bớt đi hoặc được so sánh trước khi tính toán."
        ],
        "keyTerms": [
          "phép trừ",
          "chênh lệch",
          "tổng thể"
        ],
        "question": "Một chiếc xe buýt chở 52 người và 19 người xuống xe. Phép tính nào tìm ra số người còn lại?",
        "choices": [
          {
            "text": "52 − 19",
            "correct": true,
            "why": "Bắt đầu với tổng thể 52 và bớt đi 19 còn lại 33 người trên xe buýt."
          },
          {
            "text": "52 + 19",
            "correct": false,
            "why": "Phép cộng sẽ làm tăng số người. 19 người đã xuống, vì vậy họ phải được bớt đi."
          },
          {
            "text": "19 − 52",
            "correct": false,
            "why": "Phép này trừ tổng thể cho một phần và cho ra số âm. Tổng thể 52 phải đứng trước."
          },
          {
            "text": "52 ÷ 19",
            "correct": false,
            "why": "Phép chia chia sẻ hoặc nhóm một số lượng. Câu hỏi này bớt đi một phần từ tổng thể."
          }
        ],
        "why": "Câu hỏi 'bớt đi' trừ phần từ tổng thể; câu hỏi 'khoảng cách' trừ số lượng nhỏ hơn từ số lượng lớn hơn.",
        "rule": "Phép trừ tìm những gì còn lại sau khi một phần bị bớt đi hoặc sự chênh lệch giữa hai số lượng, và cách đặt câu hỏi sẽ cho bạn biết yêu cầu nào.",
        "formula": {
          "notation": "bớt đi: 52 − 19 = 33 còn lại\nchênh lệch: 52 − 19 = 33 nhiều hơn\n52 người trên xe buýt, 19 người xuống\nSam có £19, Tom có £52: khoảng cách £33",
          "meaning": "Một phép trừ phục vụ cả hai cách đọc. Trong cách đọc 'bớt đi', tổng thể đứng trước; trong cách đọc 'chênh lệch', số lượng lớn hơn đứng trước.",
          "example": "Tom đã tiết kiệm được £52 và Sam £19. Khoảng cách là £52 − £19 = £33, vì vậy Tom có nhiều hơn £33."
        },
        "quickGo": {
          "prompt": "Một lọ có 63 viên bi, 23 viên trong đó là màu xanh. Phép tính nào cho biết có bao nhiêu viên không phải màu xanh?",
          "choices": [
            {
              "text": "63 − 23",
              "correct": true,
              "why": "Tổng thể là 63 và phần màu xanh là 23, vì vậy phần không phải màu xanh là 63 − 23 = 40."
            },
            {
              "text": "23 − 63",
              "correct": false,
              "why": "Phép này trừ tổng thể từ phần nhỏ. Tổng thể 63 phải đứng trước."
            },
            {
              "text": "63 + 23",
              "correct": false,
              "why": "Phép cộng cho ra tổng lớn hơn số bi trong lọ. Số bi không phải màu xanh là phần còn lại, vì vậy hãy dùng phép trừ."
            },
            {
              "text": "63 ÷ 23",
              "correct": false,
              "why": "Phép này hỏi bao nhiêu nhóm 23 vừa với 63, không phải bao nhiêu viên bi còn lại."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Mượn là nghịch đảo của nhớ",
      "paragraphs": [
        "Với các số lớn hơn, hãy xếp các chữ số vào các cột theo giá trị hàng. Bắt đầu với hàng đơn vị ở bên phải. Trong 63 − 28, chữ số hàng đơn vị là 3 và phải trừ cho 8. Bạn không thể lấy 8 đơn vị từ 3 đơn vị. Đổi một chục từ cột hàng chục lấy mười đơn vị. Cột hàng chục giảm từ 6 xuống 5. Cột hàng đơn vị tăng từ 3 lên 13. Bây giờ thực hiện trừ: 13 − 8 = 5. Sau đó 5 − 2 = 3 chục. Vậy 63 − 28 = 35. Kiểm tra bằng cách cộng ngược lại: 35 + 28 = 63.",
        "Việc mượn làm thay đổi hình thức của một số, không phải kích thước của nó. Một chục và mười đơn vị có giá trị như nhau. Vì vậy 6 chục và 3 đơn vị tương đương với 5 chục và 13 đơn vị. Số 1 nhỏ viết bên cạnh cột đơn vị đánh dấu việc mượn. Nó cho người đọc tiếp theo biết các đơn vị thừa đến từ đâu. Phương pháp cột giả định mỗi chữ số nằm trong cột giá trị hàng của chính nó. Nó cũng giả định mỗi cột chỉ nhớ sau khi vượt qua chín. Khi cột hàng chục là không, hãy nhìn xa hơn về bên trái. Trong 300 − 47 không có hàng chục để đổi. Đổi một trăm thành mười chục, sau đó một chục thành mười đơn vị. Cột hàng trăm lúc đó giữ 2 và hàng chục giữ 9. Sau đó 10 − 7 = 3 ở hàng đơn vị. Hàng chục cho 9 − 4 = 5. Vậy 300 − 47 = 253.",
        "Số thập phân sử dụng các cột tương tự, với phần mười và phần trăm được thêm vào bên phải. Hãy cho cả hai số cùng một số chữ số thập phân trước tiên. Viết 4.2 thành 4.20 trước khi bạn trừ 1.65. Cột hàng phần trăm giữ 0 và phải trừ cho 5. Đổi một phần mười lấy mười phần trăm. Cột hàng phần mười giảm từ 2 xuống 1. Phần trăm trở thành 10. Tiếp theo cột phần mười giữ 1 và phải trừ cho 6. Đổi một đơn vị lấy mười phần mười. Số nguyên giảm từ 4 xuống 3. Phần mười trở thành 11. Vậy 10 − 5 = 5. Sau đó 11 − 6 = 5. Và 3 − 1 = 2. Vậy 4.20 − 1.65 = 2.55. Xếp thẳng hàng các dấu thập phân và kết quả giữ đúng vị trí."
      ],
      "taught": {
        "paragraphs": [
          "Viết các số lớn hơn vào các cột theo giá trị hàng và bắt đầu với hàng đơn vị. Trong 63 − 28, cột đơn vị không thể trừ 8 từ 3. Đổi một chục từ cột hàng chục lấy mười đơn vị. Cột hàng chục giảm từ 6 xuống 5 và cột hàng đơn vị tăng từ 3 lên 13. Bây giờ 13 − 8 = 5 đơn vị và 5 − 2 = 3 chục, cho ra 35.",
          "Việc mượn giữ cho giá trị không đổi vì một chục bằng mười đơn vị. Nó là nghịch đảo của thao tác nhớ được sử dụng trong phép cộng. Khi một cột là không, hãy nhìn xa hơn về bên trái: trong 300 − 47, đổi một trăm lấy mười chục, sau đó một chục lấy mười đơn vị, cho ra 253. Số thập phân sử dụng các cột tương tự sau khi xếp thẳng hàng dấu thập phân, vì vậy 4.20 − 1.65 = 2.55."
        ],
        "keyTerms": [
          "mượn",
          "nghịch đảo",
          "cột"
        ],
        "question": "Trong 63 − 28, tại sao bạn phải mượn trước khi trừ?",
        "choices": [
          {
            "text": "Cột đơn vị không thể trừ 8 từ 3",
            "correct": true,
            "why": "Một chục được đổi thành mười đơn vị, vì vậy các đơn vị trở thành 13 và 13 − 8 có thể thực hiện được."
          },
          {
            "text": "Vì chữ số hàng chục lớn hơn",
            "correct": false,
            "why": "Hàng chục hoàn toàn ổn. Vấn đề nằm ở cột đơn vị, nơi 3 nhỏ hơn 8."
          },
          {
            "text": "Để làm cho kết quả lớn hơn",
            "correct": false,
            "why": "Việc mượn không thay đổi giá trị của 63. Nó chỉ thay đổi hình thức viết thành 5 chục và 13 đơn vị."
          },
          {
            "text": "Vì phép trừ luôn bắt đầu với chữ số lớn hơn",
            "correct": false,
            "why": "Lấy chữ số nhỏ hơn từ chữ số lớn hơn cho ra kết quả sai. Hãy mượn từ cột bên cạnh thay thế."
          }
        ],
        "why": "Khi chữ số trên nhỏ hơn, hãy mượn một đơn vị từ cột bên trái lấy mười cho cột hiện tại.",
        "rule": "Khi một cột không đủ để trừ, hãy mượn một từ cột bên trái lấy mười cho cột hiện tại.",
        "formula": {
          "notation": "63 − 28:\n6 chục 3 đơn vị = 5 chục 13 đơn vị\n13 − 8 = 5 đơn vị\n5 − 2 = 3 chục\n63 − 28 = 35\nkiểm tra: 35 + 28 = 63",
          "meaning": "Một chục trở thành mười đơn vị, vì vậy số lượng vẫn là 63 trong khi cột đơn vị đã có đủ để trừ.",
          "example": "Đối với 300 − 47, mượn một trăm thành mười chục, sau đó một chục thành mười đơn vị: 10 − 7 = 3 đơn vị và 9 − 4 = 5 chục, cho ra 253."
        },
        "quickGo": {
          "prompt": "Tính 52 − 37.",
          "choices": [
            {
              "text": "15",
              "correct": true,
              "why": "Mượn một chục: 4 chục và 12 đơn vị. Sau đó 12 − 7 = 5 đơn vị và 4 − 3 = 1 chục, cho ra 15."
            },
            {
              "text": "25",
              "correct": false,
              "why": "Phép này lấy chữ số nhỏ hơn từ chữ số lớn hơn ở mỗi cột: 7 − 2 = 5 và 5 − 3 = 2. Hãy trừ theo thứ tự khác sau khi mượn."
            },
            {
              "text": "115",
              "correct": false,
              "why": "Việc mượn đổi 52 thành 4 chục và 12 đơn vị, không phải thành 115. Sau đó 12 − 7 = 5 và 4 − 3 = 1."
            },
            {
              "text": "16",
              "correct": false,
              "why": "Kiểm tra hàng đơn vị: 12 − 7 = 5, không phải 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kết quả có thể kiểm tra được, vì phép tính có phép nghịch đảo",
      "paragraphs": [
        "Một đường số biến phép trừ thành một bước nhảy. Đối với 40 − 23, bắt đầu tại 23 và nhảy lên đến 40. Nhảy 7 để đạt 30, sau đó 10 nữa để đạt 40. Hai bước nhảy tạo thành 17, khoảng cách. Việc đếm lên giả định cả hai số nằm trên cùng một đường số. Nó hoạt động cho các khoảng cách và cho số tiền thừa từ một giao dịch mua. Một cửa hàng lấy 23 bảng từ một tờ 40 bảng. Đếm từ 23 đến 40 và trả lại 17 bảng.",
        "Phép trừ là nghịch đảo của phép cộng. Cộng ngược kết quả lại phải trở về số bắt đầu. Nếu 300 − 47 = 253, thì 253 + 47 = 300. Một bước kiểm tra bỏ lỡ số bắt đầu cho thấy sự sơ suất ở một cột. Một ước lượng đưa ra mạng lưới an toàn thứ hai. Làm tròn trước: 300 − 50 = 250. Kết quả gần 250 là có kích thước đúng. Một kết quả lớn hơn số bắt đầu không thể đúng. Điều đó đúng khi một số lượng dương được bớt đi. Lấy nhiều hơn số bạn bắt đầu cho ra kết quả âm. Ví dụ, 12 − 20 = −8. Điều đó được cho phép, và nó có nghĩa là tổng thể quá nhỏ. Hãy đọc lại câu hỏi trước khi chấp nhận nó. Kiểm tra dấu cẩn thận như các chữ số."
      ],
      "taught": {
        "paragraphs": [
          "Phép trừ là nghịch đảo của phép cộng. Cộng kết quả ngược lại với số đã bớt đi và bạn phải trở về số bắt đầu. Nếu 300 − 47 = 253, thì 253 + 47 = 300, vì vậy phép tính đã được kiểm tra. Một đường số cho thấy cùng một điều như việc đếm lên từ số lượng nhỏ hơn đến số lượng lớn hơn.",
          "Một ước lượng đưa ra bước kiểm tra thứ hai về kích thước. Đối với 300 − 47, làm tròn thành 300 − 50 = 250, vì vậy kết quả gần 250 là hợp lý. Khi một số lượng dương được bớt đi từ một số bắt đầu dương, kết quả phải nhỏ hơn số bắt đầu. Lấy nhiều hơn bạn có cho ra kết quả âm, ví dụ như 12 − 20 = −8, điều này được cho phép và có nghĩa là tổng thể quá nhỏ."
        ],
        "keyTerms": [
          "nghịch đảo",
          "ước lượng",
          "âm"
        ],
        "question": "Phép cộng nào kiểm tra 300 − 47 = 253?",
        "choices": [
          {
            "text": "253 + 47 = 300",
            "correct": true,
            "why": "Cộng số lượng đã bớt đi ngược lại với kết quả trả về số bắt đầu, vì vậy phép trừ là đúng."
          },
          {
            "text": "300 + 47 = 347",
            "correct": false,
            "why": "Phép này cộng 47 vào số bắt đầu thay vì cộng vào kết quả. Nó không kiểm tra phép trừ."
          },
          {
            "text": "253 − 47 = 300",
            "correct": false,
            "why": "Phép này trừ 47 một lần nữa thay vì cộng ngược lại. 253 − 47 là 206, không phải 300."
          },
          {
            "text": "300 + 253 = 47",
            "correct": false,
            "why": "Cả phép tính lẫn các con số đều không được sắp xếp để trả về số bắt đầu."
          }
        ],
        "why": "Cộng số lượng đã bớt đi với kết quả phải trả về số bắt đầu.",
        "rule": "Cộng kết quả ngược lại với số lượng đã bớt đi để kiểm tra phép trừ, và sử dụng ước lượng để bác bỏ kết quả sai kích thước.",
        "formula": {
          "notation": "300 − 47 = 253\nkiểm tra: 253 + 47 = 300\nước lượng: 300 − 50 = 250\n4.20 − 1.65 = 2.55\nkiểm tra: 2.55 + 1.65 = 4.20",
          "meaning": "Phép tính nghịch đảo trả về số bắt đầu. Làm tròn đến các số lân cận kiểm tra xem kết quả có đúng kích thước hay không.",
          "example": "Kết quả trên 300 cho 300 − 47 không thể đúng, vì một số lượng dương đã bị bớt đi. Ước lượng 250 chỉ ra kết quả gần 253."
        },
        "quickGo": {
          "prompt": "Phép cộng nào chứng minh rằng 81 − 46 = 35?",
          "choices": [
            {
              "text": "35 + 46 = 81",
              "correct": true,
              "why": "Cộng số lượng đã bớt đi là 46 với kết quả là 35 trả về số bắt đầu là 81."
            },
            {
              "text": "35 + 81 = 46",
              "correct": false,
              "why": "Phép này cộng kết quả với số bắt đầu. Phép kiểm tra phải cộng kết quả với số lượng đã bớt đi."
            },
            {
              "text": "46 − 35 = 81",
              "correct": false,
              "why": "Trừ kết quả không làm hoàn tác phép trừ. Hãy cộng ngược kết quả lại."
            },
            {
              "text": "81 + 46 = 127",
              "correct": false,
              "why": "Phép này cộng hai số ban đầu. Nó không sử dụng kết quả để kiểm tra phép trừ."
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
      "body": "Phép trừ đặt tính đổi một chục lấy mười đơn vị, vì vậy 63 trở thành năm chục và mười ba đơn vị. Phương trình cho thấy mười ba đơn vị bớt tám còn năm, và năm chục bớt hai còn ba chục: ba mươi lăm.",
      "notation": "63 − 28 = 35",
      "caption": "Mười ba đơn vị bớt tám còn năm. Năm chục bớt hai còn ba. Kết quả là 35. Việc đổi một chục lấy mười đơn vị là thao tác mới duy nhất."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Các khối mười cơ bản cho thấy 63 là năm chục và mười ba đơn vị sau khi một thanh được bẻ thành mười khối nhỏ. Hình ảnh cho thấy tám khối được loại bỏ, còn lại ba chục và năm đơn vị, tức là ba mươi lăm.",
      "notation": "5 chục + 13 đơn vị  −  2 chục + 8 đơn vị  =  3 chục + 5 đơn vị",
      "caption": "Hình ảnh cho thấy việc đổi. Một thanh trở thành mười khối. Số chục giảm đi một và số đơn vị tăng thêm mười. Tổng số vẫn là 63, và tám khối bây giờ có thể được loại bỏ."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Đường số đếm từ 28 lên 63 trong hai bước nhảy: đầu tiên đến 35, sau đó đến 63. Các bước nhảy cho thấy khoảng cách là 35, vì vậy phép trừ đo lường khoảng cách giữa hai số.",
      "notation": "28 → 35 → 63",
      "caption": "Đếm từ 28 lên 63 và khoảng cách là 35. Lấy 28 từ 63 và kết quả cũng là 35. Phép trừ đo lường khoảng cách giữa hai số. Cả hai cách đọc đều đồng ý, vì vậy việc kiểm tra thật đơn giản."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tính 300 trừ 47.",
      "steps": [
        {
          "move": "Viết các số vào cột: 3 trăm, 0 chục, 0 đơn vị, trừ 4 chục và 7 đơn vị.",
          "why": "Các cột phải được nhìn thấy trước. Chỉ sau đó bạn mới thấy tổng này cần hai lần đổi."
        },
        {
          "move": "Cột đơn vị không thể trừ 7 và cột hàng chục đang trống. Đổi một trăm lấy mười chục trước.",
          "why": "Việc đổi cần một cột có giá trị trong đó. Sửa cột hàng chục trống trước giúp bước đổi tiếp theo khả thi."
        },
        {
          "move": "Đổi một trong những chục đó lấy mười đơn vị. Sau đó 10 − 7 = 3.",
          "why": "Cột hàng chục lúc này giữ 10. Lấy một đi còn lại 9 chục và 10 đơn vị, và số lượng vẫn là 300."
        },
        {
          "move": "Trừ hàng chục: 9 − 4 = 5. Kết quả là 253.",
          "why": "Chín chục trừ bốn còn năm. Kết quả dưới 300, đó là hướng mà ước lượng đã chỉ ra."
        }
      ],
      "answer": "253"
    },
    {
      "id": "w2",
      "prompt": "Tính 63 trừ 28, sau đó kiểm tra lại kết quả.",
      "steps": [
        {
          "move": "Đổi một chục lấy mười đơn vị. Cột đơn vị giữ 13 và cột hàng chục giữ 5.",
          "why": "Ba đơn vị không thể trừ tám. Việc đổi giữ tổng ở mức 63 và cung cấp cho cột đơn vị đủ."
        },
        {
          "move": "Trừ: 13 − 8 = 5, và 5 − 2 = 3.",
          "why": "Cả hai cột bây giờ có thể được giảm trực tiếp, vì vậy không cần đổi thêm."
        },
        {
          "move": "Kiểm tra bằng cách cộng: 35 + 28 = 63, số bạn đã bắt đầu.",
          "why": "Việc kiểm tra trả về số bắt đầu, như phép nghịch đảo đã hứa. Kết quả sai thường thất bại ở bước này."
        }
      ],
      "answer": "35"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Ở mỗi cột, lấy chữ số nhỏ hơn từ chữ số lớn hơn.",
      "whyItFails": "Quy tắc đó cho ra cùng một kết quả dù theo thứ tự nào. Khi đó 63 − 28 và 28 − 63 sẽ giống nhau. Phép trừ không có tính giao hoán: thứ tự xác định những gì bị loại bỏ. Đảo ngược nó làm thay đổi kết quả và ý nghĩa của nó.",
      "correction": "Khi một cột không thể giảm, hãy đổi một từ cột bên trái. Không được đổi các chữ số. 13 − 8 = 5, và năm chục còn lại.",
      "contrast": {
        "wrong": "63 − 28 = 45, bằng cách lấy 3 từ 8 ở cột đơn vị",
        "right": "63 − 28 = 35, bằng cách đổi một chục lấy mười đơn vị"
      }
    },
    {
      "id": "m2",
      "belief": "Đếm lên có thể làm kết quả lớn hơn số bắt đầu.",
      "whyItFails": "Đếm lên tìm khoảng cách. Nó không cộng một số lượng thứ hai. Một khoảng cách không thể lớn hơn số lớn hơn. Vì vậy kết quả trên số bắt đầu là không thể, không phải là một lỗi gần đúng.",
      "correction": "Ước lượng trước. 300 trừ khoảng 50 là khoảng 250. Kết quả phải nằm dưới 300. Kết quả trên số bắt đầu có nghĩa là các cột đã bị cộng vào.",
      "contrast": {
        "wrong": "300 − 47 = 347, vì 300 và 47 đã được kết hợp",
        "right": "300 − 47 = 253, nằm dưới 300 như việc bớt đi phải thế"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tính 52 trừ 37.",
      "hint": "Cột đơn vị không thể trừ 7. Quyết định đổi gì trước khi bạn trừ.",
      "answer": "15, vì một chục được đổi thành mười hai đơn vị",
      "feedback": {
        "correct": "Bạn đã đổi trước, vì vậy cả hai cột đều có thể trừ được.",
        "incorrect": "12 − 7 = 5 và 4 − 3 = 1. Kết quả là 15, vì vậy hãy kiểm tra lại bước đổi."
      }
    },
    {
      "id": "p2",
      "prompt": "Một cửa hàng có 250 hộp và bán 76 hộp. Khoảng còn lại bao nhiêu, và 326 có phải là kết quả khả thi không?",
      "hint": "Làm tròn cả hai số trước. Sau đó nói xem kết quả phải di chuyển theo hướng nào.",
      "answer": "Khoảng 170, vì vậy 326 là không thể: bán hộp không thể để lại nhiều hơn bạn đã có",
      "feedback": {
        "correct": "Ước lượng đã loại bỏ một kết quả mà phép trừ không thể tạo ra.",
        "incorrect": "250 bớt đi khoảng 80 còn lại khoảng 170. Không thể là 326, vì việc bán không thể để lại nhiều hơn bạn đã có."
      }
    },
    {
      "id": "p3",
      "prompt": "Kiểm tra xem 81 trừ 46 có bằng 35 không bằng cách cộng ngược lại.",
      "hint": "Cộng kết quả với số đang được trừ.",
      "answer": "Có: 35 cộng 46 là 81, vì vậy phép trừ là đúng",
      "feedback": {
        "correct": "Cộng ngược lại đã trả về số bắt đầu, đó là mục đích của việc kiểm tra.",
        "incorrect": "35 + 46 = 81, vì vậy phép trừ là đúng. Kiểm tra lại cột hàng chục của bạn."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tính 400 trừ 86.",
      "modelAnswer": "314",
      "marking": [
        "Đổi một trăm lấy mười chục, sau đó một chục lấy mười đơn vị, trước khi giảm cột đơn vị.",
        "Cho kết quả dưới bốn trăm, như việc bớt đi phải thế."
      ],
      "check": {
        "accepted": [
          "314"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một người học tính 63 trừ 28 và viết 45, giải thích rằng họ lấy 3 từ 8 ở cột đơn vị. Giải thích điều gì đã sai và kết quả đúng. Tham khảo các số lượng, không phải quy tắc.",
      "modelAnswer": "Lấy 3 từ 8 đã đảo ngược phép trừ trong cột đó, điều này làm cho kết quả giống nhau dù số nào nằm trên, vì vậy không thể đúng. Ba đơn vị không thể trừ tám, vì vậy một trong sáu chục được đổi thành mười đơn vị: cột hàng chục giảm xuống năm và cột hàng đơn vị trở thành mười ba. Mười ba trừ tám là năm, năm chục trừ hai chục là ba chục, và kết quả là 35. Cộng 35 và 28 trả về 63, điều này kiểm tra lại nó.",
      "marking": [
        "Xác định rằng việc đảo ngược các chữ số trong một cột làm thay đổi số lượng đang bị trừ.",
        "Mô tả việc đổi một chục lấy mười đơn vị, với số chục giảm đi một.",
        "Đưa ra 35 và hỗ trợ nó bằng phép kiểm tra cộng."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Một lọ có 74 viên đếm đỏ và 58 viên đếm xanh. (a) Viết phép trừ trả lời cho 'có nhiều hơn bao nhiêu đỏ so với xanh?' (b) Giải nó.",
      "modelAnswer": "(a) 74 trừ 58. Sự so sánh bắt đầu từ nhóm đỏ, không phải từ tổng thể. (b) 16 viên đếm đỏ nhiều hơn. Đổi một chục lấy mười đơn vị: 14 trừ 8 là 6, và 6 chục trừ 5 chục là 1 chục, cho ra 16.",
      "marking": [
        "Chọn 74 trừ 58, không phải 74 trừ 16 hoặc 132 trừ 74.",
        "Giải thích rằng sự so sánh sử dụng hai nhóm, không phải tổng thể và một nhóm.",
        "Đưa ra 16 và kiểm tra lại bằng cách cộng 16 và 58 để được 74."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Một người học nói 402 trừ 158 là 444. Giải thích tại sao kết quả là không thể, sau đó đưa ra kết quả đúng.",
      "modelAnswer": "Lấy 158 đi từ 402 phải để lại ít hơn 402, vì một số lượng đang bị loại bỏ. 444 lớn hơn số bắt đầu, vì vậy nó không thể là kết quả phép trừ ở đây. Kết quả đúng là 244: đổi một trăm lấy mười chục và một chục lấy mười đơn vị, sau đó trừ.",
      "marking": [
        "Nêu rằng phép trừ phải giảm số bắt đầu khi một số lượng dương bị bớt đi.",
        "Bác bỏ 444 vì nó lớn hơn 402.",
        "Đưa ra 244 và hỗ trợ nó bằng cách cộng 244 và 158 để được 402."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Hai thị trấn cách nhau 147 km. Một tài xế đã đi được 89 km. Tính khoảng cách còn lại. Giải thích tại sao đếm từ 89 khớp với 147 trừ 89.",
      "whyItTransfers": "Câu hỏi được đặt ra là khoảng cách còn lại thay vì là một phép trừ, và nó yêu cầu người học biện minh cho phương pháp thay vì chỉ đưa ra con số. Chọn cách đọc phép tính là hành động có thể chuyển đổi.",
      "answer": "58 km còn lại. Đếm từ 89 đến 147 đi qua 100 và sau đó thêm 47 nữa, vì vậy khoảng cách là 58; lấy 147 trừ 89 loại bỏ cùng khoảng cách đó, vì vậy cả hai phương pháp đều đo lường cùng một khoảng cách.",
      "marking": [
        "Đưa ra 58 km.",
        "Giải thích rằng cả hai phương pháp đều đo lường khoảng cách giữa hai số lượng.",
        "Thể hiện các bước đếm lên hoặc phép trừ đặt tính một cách nhất quán."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tính 74 trừ 38.",
      "answer": "36, vì đổi một chục làm mười bốn đơn vị và mười bốn trừ tám là sáu.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Cần thêm gì vào 47 để tạo thành 100?",
      "answer": "53, vì 47 cộng 53 là 100.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tính 500 trừ 268, và mô tả các lần đổi bạn cần.",
      "answer": "232. Đổi một trăm lấy mười chục, sau đó một chục lấy mười đơn vị, vì vậy cột đơn vị có thể trừ tám; kết quả đúng vì 232 cộng 268 là 500.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bạn có thể phân biệt câu hỏi 'bớt đi' với câu hỏi 'chênh lệch' không?",
    "Bạn có thể đổi một chục lấy mười đơn vị khi một cột không thể trừ được không?",
    "Bạn có thể kiểm tra phép trừ bằng cách cộng ngược lại và bằng cách ước lượng không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cột đã đổi được thông báo với cả giá trị trước và sau, vì vậy sự thay đổi hình thức được nghe thấy thay vì suy luận từ một con số trôi nổi."
    },
    {
      "need": "dyslexia",
      "alternative": "Các cột được kẻ và dán nhãn, và việc đổi được hiển thị như một số mười bị gạch đi với mười đơn vị được viết trong cột bên cạnh."
    },
    {
      "need": "colour-vision",
      "alternative": "Các số lượng đã đổi được đánh dấu bằng hình dạng và nhãn, không bao giờ chỉ bằng sự thay đổi màu sắc."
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
      "author": "Đội ngũ chương trình học OpenMind",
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

export const VIETNAMESE_TITLE = "Phép trừ";
