import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_07: Record<string, TaughtLesson> = {
  "linear-equations": {
    "hook": "Maya mua ba cuốn sổ và một cây bút với giá 5 bảng và trả tổng cộng 20 bảng. Giả sử một cuốn sổ có giá x pound. Tổng ta có phương trình 3x + 5 = 20. Giải phương trình là tìm giá trị của x sao cho hai vế cân bằng. Những thao tác nào hoàn tác hai bước tạo nên vế trái?",
    "why": "Một phương trình cho rằng hai vế có cùng giá trị, giống như một cái cân cân bằng. Chỉ thay đổi một bên thôi đã phá vỡ yêu sách. Để giải, hãy lấy riêng phần chưa biết bằng cách áp dụng cùng một phép toán ngược cho cả hai vế, hoàn tác các bước theo thứ tự ngược lại. Thay thế trở lại phương trình ban đầu để kiểm tra kết quả.",
    "summary": [
      "Bạn có thể giải thích tại sao cùng một phép toán được thực hiện trên cả hai vế của một phương trình không?",
      "Bạn có thể hoàn tác các phép tính theo thứ tự ngược lại để giải phương trình không?",
      "Bạn có thể thu gọn những ẩn số ở cả hai bên và xử lý dấu ngoặc không?",
      "Bạn có thể thay thế câu trả lời trở lại để kiểm tra nó?"
    ],
    "sections": [
      {
        "heading": "Phương trình là sự cân bằng và mọi hành động đều phải giữ nó",
        "paragraphs": [
          "Một biểu thức như 3x + 5 không có dấu bằng. Nó được xây dựng từ x bằng cách nhân với 3 rồi cộng 5. Một phương trình như 3x + 5 = 20 cho biết kết quả là 20. Để giải, hãy hoàn tác các bước theo thứ tự ngược lại bằng phép toán ngược. Trừ 5 ở cả hai vế rồi chia cả hai vế cho 3.",
          "Mọi thao tác đều phải tác động từ cả hai phía để duy trì sự cân bằng. Cộng 7 vào cả hai vế của 4x − 7 = 17 sẽ có 4x = 24, và chia cả hai vế cho 4 sẽ có x = 6. Không bao giờ được phép chia cho 0. Việc viết thao tác trên cả hai mặt làm cho mỗi bước trở thành một lý do chứ không phải một biểu tượng nhảy qua dấu bằng."
        ],
        "keyTerms": [
          "phương trình",
          "biểu thức",
          "phép toán ngược",
          "cân bằng"
        ],
        "question": "Bước đầu tiên để giải 3x + 5 = 20 là gì?",
        "choices": [
          {
            "text": "Trừ 5 từ cả hai vế",
            "correct": true,
            "why": "Số 5 được thêm vào cuối cùng, nên trừ 5 ở cả hai vế để được 3x = 15."
          },
          {
            "text": "Chỉ chia vế trái cho 3",
            "correct": false,
            "why": "Chỉ chia một bên thôi đã phá vỡ sự cân bằng. Nghịch đảo của +5 là trừ 5, áp dụng cho cả hai vế."
          },
          {
            "text": "Trừ 3x cho cả hai vế",
            "correct": false,
            "why": "Điều này loại bỏ thuật ngữ x bạn muốn giữ. Thay vào đó hãy hoàn tác +5 và ×3."
          },
          {
            "text": "Thêm 5 vào cả hai bên",
            "correct": false,
            "why": "Thêm 5 sẽ tăng cạnh trái thay vì hoàn tác +5 đã có."
          }
        ],
        "why": "Phép cộng xảy ra sau cùng nên hãy trừ 5 ở cả hai vế trước khi chia cho 3.",
        "rule": "Phương trình là sự cân bằng: áp dụng phép toán ngược tương tự cho cả hai vế để giữ cho hai vế bằng nhau.",
        "formula": {
          "notation": "3x + 5 = 20\ntrừ 5: 3x = 15\nchia cho 3: x = 5\nkiểm tra: 3(5) + 5 = 20\n4x − 7 = 17 → 4x = 24 → x = 6",
          "meaning": "Mỗi bước áp dụng một thao tác nghịch đảo cho cả hai bên. Dấu bằng vẫn đúng ở mọi dòng.",
          "example": "Với 4x − 7 = 17, cộng 7 vào cả hai vế để được 4x = 24, sau đó chia cả hai vế cho 4 để được x = 6."
        },
        "quickGo": {
          "prompt": "Giải 4x + 3 = 31.",
          "choices": [
            {
              "text": "x = 7",
              "correct": true,
              "why": "Trừ 3 ở cả hai vế để được 4x = 28, sau đó chia cho 4 để được x = 7."
            },
            {
              "text": "x = 28",
              "correct": false,
              "why": "Điều này dừng lại ở 4x = 28. x vẫn có hệ số là 4 và phải chia cho 4."
            },
            {
              "text": "x = 8",
              "correct": false,
              "why": "Kiểm tra: 4 × 8 + 3 = 35, không phải 31. Trừ 3 được 28 và 28 4 = 7."
            },
            {
              "text": "x = 6",
              "correct": false,
              "why": "Kiểm tra: 4 × 6 + 3 = 27, không phải 31. Đáp án đúng là 7."
            }
          ],
          "why": "Trừ 3 ở cả hai vế để được 4x = 28, sau đó chia cho 4 để được x = 7."
        }
      },
      {
        "heading": "Hoàn tác các phép tính theo thứ tự ngược lại",
        "paragraphs": [
          "Thứ tự quan trọng khi hoàn tác các phép tính. Trong 2x + 9 = 21, x được nhân với 2 và sau đó cộng thêm 9. Để hoàn tác các phép tính theo thứ tự ngược lại, hãy trừ 9 trước vì phép cộng xảy ra sau cùng: 2x = 12. Sau đó chia cho 2 để được x = 6. Chia cho 2 trước cũng cân bằng nhưng để lại x + 4,5 = 10,5 và cần thực hiện thêm bước nữa.",
          "Mỗi bước sử dụng một phép toán ngược. Hệ số là số đứng trước x. Trong 5 − 2x = 11, hạng tử x bị trừ đi, do đó việc cộng 2x vào cả hai vế là bước đầu tiên rõ ràng: 5 = 11 + 2x. Trừ 11 để được −6 = 2x, sau đó chia cho 2 để được x = −3. Nhiều cách làm có thể hoạt động, nhưng mỗi cách làm phải giữ sự cân bằng và chỉ kết thúc với những điều chưa biết."
        ],
        "keyTerms": [
          "hệ số",
          "phép toán ngược",
          "thứ tự ngược lại"
        ],
        "question": "Giải 5 − 2x = 11.",
        "choices": [
          {
            "text": "x = −3",
            "correct": true,
            "why": "Cộng 2x vào cả hai vế: 5 = 11 + 2x. Trừ 11: −6 = 2x. Chia cho 2: x = −3."
          },
          {
            "text": "x = 3",
            "correct": false,
            "why": "Kiểm tra: 5 − 2 × 3 = −1, không phải 11. Đáp án âm."
          },
          {
            "text": "x = −8",
            "correct": false,
            "why": "Kiểm tra: 5 − 2 × (−8) = 21, không phải 11. −8 là do lỗi dấu."
          },
          {
            "text": "x = 8",
            "correct": false,
            "why": "Kiểm tra: 5 − 2 × 8 = −11. Cả dấu và giá trị đều sai."
          }
        ],
        "why": "Cộng 2x sẽ tách rời hạng tử x dương, sau đó trừ 11 và chia cho 2 sẽ có x = −3.",
        "rule": "Hoàn tác các phép tính theo thứ tự ngược lại bằng cách sử dụng các phép tính nghịch đảo ở cả hai bên.",
        "formula": {
          "notation": "5 − 2x = 11\ncộng 2x: 5 = 11 + 2x\ntrừ 11: −6 = 2x\nchia cho 2: x = −3\nkiểm tra: 5 − 2(−3) = 11\n2x + 9 = 21 → 2x = 12 → x = 6",
          "meaning": "Cộng 2x vào cả hai vế sẽ làm cho hạng tử x dương. Sau đó, các phép tính được hoàn tác theo thứ tự ngược lại.",
          "example": "Với 2x + 9 = 21, trước tiên hãy trừ 9 để được 2x = 12, sau đó chia cho 2 để được x = 6."
        },
        "quickGo": {
          "prompt": "Giải 7 − 3x = 4.",
          "choices": [
            {
              "text": "x = 1",
              "correct": true,
              "why": "Cộng 3x vào cả hai vế: 7 = 4 + 3x. Trừ 4: 3 = 3x. Chia cho 3: x = 1."
            },
            {
              "text": "x = 3",
              "correct": false,
              "why": "Điều này dừng lại ở 3 = 3x và đọc x là 3. Chia cả hai vế cho 3 để có x = 1."
            },
            {
              "text": "x = −1",
              "correct": false,
              "why": "Kiểm tra: 7 − 3(−1) = 10, không phải 4. Đáp án dương."
            },
            {
              "text": "x = 11/3",
              "correct": false,
              "why": "Điều này thêm 7 + 4 thay vì trừ. Bước này là 7 − 4 = 3, cho ra 3 = 3x và x = 1."
            }
          ],
          "why": "Cộng 3x vào cả hai vế: 7 = 4 + 3x. Trừ 4: 3 = 3x. Chia cho 3: x = 1."
        }
      },
      {
        "heading": "Những điều chưa biết ở cả hai bên: thu gọn các hạng tử x trước",
        "paragraphs": [
          "Khi x xuất hiện ở cả hai vế, thu gọn các hạng tử x ở một vế và các số ở vế kia. Trong 5x + 3 = 2x + 18, trừ 2x ở cả hai vế để được 3x + 3 = 18. Sau đó trừ 3 để được 3x = 15 và chia cho 3 để được x = 5. Trừ hạng tử x nhỏ hơn thường để lại một hệ số dương, dễ thực hiện hơn.",
          "Dấu ngoặc thêm một bước thay vì một quy tắc mới. Trong 3(x + 2) = 15, bạn có thể khai triển dấu ngoặc thành 3x + 6 = 15 và giải hoặc chia cả hai vế cho 3 trước để được x + 2 = 5. Cả hai cách đều đúng. Chọn cách làm cho các con số trở nên đơn giản hơn, sau đó thay đáp án lại để kiểm tra."
        ],
        "keyTerms": [
          "thu gọn",
          "khai triển",
          "dấu ngoặc"
        ],
        "question": "Giải 5x + 3 = 2x + 18.",
        "choices": [
          {
            "text": "x = 5",
            "correct": true,
            "why": "Trừ 2x: 3x + 3 = 18. Trừ 3: 3x = 15. Chia cho 3: x = 5."
          },
          {
            "text": "x = 15",
            "correct": false,
            "why": "Điều này dừng lại ở 3x = 15. x vẫn có hệ số 3 nên chia cho 3 được 5."
          },
          {
            "text": "x = 3",
            "correct": false,
            "why": "Kiểm tra: 5 × 3 + 3 = 18 và 2 × 3 + 18 = 24. Các cạnh không khớp nhau."
          },
          {
            "text": "x = 7",
            "correct": false,
            "why": "Kiểm tra: 5 × 7 + 3 = 38 và 2 × 7 + 18 = 32. Các cạnh không khớp nhau."
          }
        ],
        "why": "Trừ 2x tập hợp các hạng tử x, sau đó trừ 3 và chia cho 3 để lại x = 5.",
        "rule": "Thu gọn các hạng tử x ở một bên và các số ở bên kia, sau đó hoàn tác các phép tính còn lại.",
        "formula": {
          "notation": "5x + 3 = 2x + 18\ntrừ 2x: 3x + 3 = 18\ntrừ 3: 3x = 15\nchia cho 3: x = 5\nkiểm tra: 5(5) + 3 = 2(5) + 18 = 28\n7x − 4 = 3x + 12 → 4x = 16 → x = 4",
          "meaning": "Một phép toán tác động lên toàn bộ vế, vì vậy việc trừ 2x sẽ bỏ nó đi ở bên phải và để lại các hạng tử x được thu gọn ở bên trái.",
          "example": "Với 7x − 4 = 3x + 12, trừ 3x để được 4x − 4 = 12, cộng 4 để được 4x = 16, sau đó chia cho 4 để được x = 4."
        },
        "quickGo": {
          "prompt": "Giải 8x + 1 = 3x + 31.",
          "choices": [
            {
              "text": "x = 6",
              "correct": true,
              "why": "Trừ 3x: 5x + 1 = 31. Trừ 1: 5x = 30. Chia cho 5: x = 6."
            },
            {
              "text": "x = 30",
              "correct": false,
              "why": "Điều này dừng lại ở 5x = 30. Chia cả hai vế cho 5 để có x = 6."
            },
            {
              "text": "x = 5",
              "correct": false,
              "why": "Kiểm tra: 8 × 5 + 1 = 41 và 3 × 5 + 31 = 46. Các cạnh không khớp nhau."
            },
            {
              "text": "x = 7",
              "correct": false,
              "why": "Kiểm tra: 8 × 7 + 1 = 57 và 3 × 7 + 31 = 52. Các cạnh không khớp nhau."
            }
          ],
          "why": "Trừ 3x: 5x + 1 = 31. Trừ 1: 5x = 30. Chia cho 5: x = 6."
        }
      },
      {
        "heading": "Thay thế lại: séc là một phần của giải pháp",
        "paragraphs": [
          "Nghiệm là giá trị làm cho phương trình ban đầu đúng. Thay thế có nghĩa là đưa giá trị trở lại phương trình ban đầu thay cho chữ cái. Với x = 5 trong 3x + 5 = 20, vế trái là 3 × 5 + 5 = 20, trùng với vế phải. Kiểm tra phát hiện các phiếu ký hiệu, phiếu số học và các sai sót trong việc thu gọn hạng tử.",
          "Tấm séc cũng giải thích tại sao việc 'chuyển nó qua và đổi dấu' là chưa đầy đủ. Phím tắt đó hoạt động cho một hạng tử được cộng hoặc trừ, nhưng nó không giải thích được phép nhân, chia hoặc dấu ngoặc. Đặt tên cho phép toán ngược và áp dụng nó cho cả hai vế. Sau đó, lý luận tương tự áp dụng cho mọi phương trình và phép thay thế cuối cùng chứng tỏ câu trả lời thỏa mãn câu trả lời ban đầu."
        ],
        "keyTerms": [
          "nghiệm",
          "phép thay",
          "phép toán ngược"
        ],
        "question": "Giá trị nào là nghiệm của 3x + 5 = 20?",
        "choices": [
          {
            "text": "x = 5",
            "correct": true,
            "why": "Thay thế 5: 3 × 5 + 5 = 20, trùng với vế phải."
          },
          {
            "text": "x = 3",
            "correct": false,
            "why": "Thay 3: 3 × 3 + 5 = 14 chứ không phải 20."
          },
          {
            "text": "x = 15",
            "correct": false,
            "why": "Mười lăm là 3x sau khi trừ 5, không phải x. Chia cho 3 được 5."
          },
          {
            "text": "x = 20",
            "correct": false,
            "why": "Thay 20: 3 × 20 + 5 = 65, không phải 20."
          }
        ],
        "why": "Thay x = 5 thì vế trái bằng 20, vế phải của phương trình.",
        "rule": "Một nghiệm làm cho phương trình ban đầu đúng nên hãy thay nó trở lại phương trình ban đầu để kiểm tra.",
        "formula": {
          "notation": "3x + 5 = 20\nx = 5 → 3(5) + 5 = 20 ✓\nsai x = 3 → 3(3) + 5 = 14 ✗\n7x − 2 = 19 → x = 3 kiểm tra: 7(3) − 2 = 19",
          "meaning": "Thay thế giá trị ứng viên vào phương trình ban đầu sẽ kiểm tra cả hai vế. Không khớp có nghĩa là giá trị không phải là giải pháp.",
          "example": "Đối với 7x − 2 = 19, giải ra x = 3, và phép thay thế cho ra 7 × 3 − 2 = 19, phù hợp."
        },
        "quickGo": {
          "prompt": "Sự thay thế nào cho thấy x = 6 kiểm tra 4x − 7 = 17?",
          "choices": [
            {
              "text": "4(6) − 7 = 24 − 7 = 17",
              "correct": true,
              "why": "Thay x bằng 6 sẽ được 24 − 7 = 17, khớp với vế phải."
            },
            {
              "text": "4(6) − 7 = 24",
              "correct": false,
              "why": "Việc này dừng lại sau khi nhân và không trừ 7. Vế trái là 17."
            },
            {
              "text": "6(4) + 7 = 31",
              "correct": false,
              "why": "Điều này thêm 7 thay vì trừ nó, vì vậy nó không đánh giá phương trình như đã viết."
            },
            {
              "text": "4 + 6 − 7 = 3",
              "correct": false,
              "why": "Điều này thêm 4 và 6 thay vì nhân chúng. 4x có nghĩa là 4 × x."
            }
          ],
          "why": "Thay x bằng 6 sẽ được 24 − 7 = 17, khớp với vế phải."
        }
      }
    ]
  },
  "coordinates": {
    "hook": "Một thành phố được bố trí trên một mạng lưới. Nhà ga nằm ở trung tâm. Một người bạn nhắn tin 'gặp nhau lúc (3, 2)' và một người bạn khác gửi (2, 3). Đây có phải là cùng một nơi không?",
    "why": "Lưới biến một cặp số thành một vị trí và biến một phương trình thành một tập hợp các vị trí. Tọa độ cho phép bạn vẽ các điểm, kiểm tra xem một điểm có nằm trên một đường thẳng hay không và đọc vị trí hai đường giao nhau.",
    "summary": [
      "Bạn có thể vẽ một cặp có thứ tự, đặt tên cho góc phần tư của nó và giải thích tại sao thứ tự lại quan trọng không?",
      "Bạn có thể lập một bảng từ một phương trình và kiểm tra xem một điểm có nằm trên đường thẳng của nó không?",
      "Bạn có thể phân biệt đường ngang và đường thẳng đứng bằng phương trình của nó không?",
      "Bạn có thể tìm thấy nơi hai đường giao nhau và kiểm tra điểm trong cả hai phương trình không?",
      "Bạn có thể giải thích tại sao thang đo trục không bằng nhau có thể gây nhầm lẫn và cách thay thế kiểm tra xác nhận quyền sở hữu không?"
    ],
    "sections": [
      {
        "heading": "Một đôi là một cuộc hành trình: đi dọc rồi đi lên",
        "paragraphs": [
          "Cặp tọa độ (x, y) là hành trình từ gốc tọa độ (0, 0). Số đầu tiên x di chuyển theo chiều ngang; thứ hai, y, di chuyển theo chiều dọc. Vì vậy (3, −2) có nghĩa là ba vị trí bên phải và hai vị trí ở dưới, trong khi (−3, 2) có nghĩa là ba vị trí bên trái và hai vị trí ở trên.",
          "Hai trục chia mặt phẳng thành bốn góc phần tư. Các dấu hiệu chỉ hướng: dương x là phải, âm x là trái, dương y là trên và âm y là xuống. Tọa độ bằng 0 có nghĩa là không có chuyển động dọc theo trục đó, vì vậy (0, 3) nằm trên trục tung và (4, 0) nằm trên trục hoành. Hoán đổi cặp phản ánh điểm trên đường y = x."
        ],
        "keyTerms": [
          "gốc tọa độ",
          "góc phần tư",
          "tọa độ"
        ],
        "question": "Điểm nào còn lại 3 bậc và kém 2 bậc so với gốc tọa độ?",
        "choices": [
          {
            "text": "(−3, −2)",
            "correct": true,
            "why": "Còn lại làm cho x âm, −3. Xuống làm cho y âm, −2. Việc di chuyển theo chiều ngang đến trước."
          },
          {
            "text": "(−2, −3)",
            "correct": false,
            "why": "Điều này hoán đổi các bước di chuyển: 2 trái và 3 xuống. Tọa độ ngang phải đến trước."
          },
          {
            "text": "(3, −2)",
            "correct": false,
            "why": "Điều này di chuyển sang phải, không phải sang trái. Sang trái làm cho tọa độ x âm."
          },
          {
            "text": "(−3, 2)",
            "correct": false,
            "why": "Điều này di chuyển lên, không phải xuống. Xuống làm cho tọa độ y âm."
          }
        ],
        "why": "Bên trái có nghĩa là âm x và xuống có nghĩa là âm y, với tọa độ ngang được viết trước.",
        "rule": "Một cặp có thứ tự (x, y) trước tiên di chuyển theo chiều ngang rồi theo chiều dọc từ gốc tọa độ, do đó thứ tự là địa chỉ.",
        "formula": {
          "notation": "(3, −2) = 3 phải, 2 xuống\n(−3, 2) = 3 trái, 2 lên\n(0, −4) = 0 ngang, 4 xuống",
          "meaning": "Dấu của mỗi tọa độ cho biết hướng của nó từ gốc tọa độ. Tọa độ bằng 0 có nghĩa là điểm nằm trên trục khác.",
          "example": "(3, −2) nằm ở góc phần tư phía dưới bên phải vì x dương và y âm. (0, −4) nằm trên trục thẳng đứng vì không có chuyển động ngang."
        },
        "quickGo": {
          "prompt": "Điểm nào nằm trên trục y?",
          "choices": [
            {
              "text": "(0, 5)",
              "correct": true,
              "why": "Với x = 0 không có chuyển động ngang, do đó điểm nằm trên trục thẳng đứng y, hướng lên trên năm bậc."
            },
            {
              "text": "(5, 0)",
              "correct": false,
              "why": "Với y = 0 không có chuyển động thẳng đứng nên điểm này nằm trên trục x nằm ngang."
            },
            {
              "text": "(2, 5)",
              "correct": false,
              "why": "Cả hai tọa độ đều khác 0 nên điểm này nằm ở góc phần tư phía trên bên phải."
            },
            {
              "text": "(−3, −5)",
              "correct": false,
              "why": "Cả hai tọa độ đều khác 0 nên điểm này nằm ở góc phần tư phía dưới bên trái."
            }
          ],
          "why": "Với x = 0 không có chuyển động ngang, do đó điểm nằm trên trục thẳng đứng y, hướng lên trên năm bậc."
        }
      },
      {
        "heading": "Phương trình là quy tắc xác định điểm nào thuộc về",
        "paragraphs": [
          "Một phương trình như y = 2x + 1 là một quy luật. Chọn một x, nhân đôi nó và thêm một để có được y phù hợp. Một bảng giá trị ghi lại các cặp; vẽ chúng và nối chúng sẽ tạo thành một đường thẳng vì mỗi bước của 1 trong x sẽ cộng một lượng như nhau vào y.",
          "Một điểm chỉ nằm trên đường thẳng khi tọa độ của nó thỏa mãn phương trình. Thay thế giá trị x và so sánh kết quả với điểm y. Giao điểm tại đó đường thẳng cắt trục tung được tìm bằng cách đặt x = 0; sự giao nhau của trục hoành được tìm thấy bằng cách giải y = 0."
        ],
        "keyTerms": [
          "phương trình",
          "bảng giá trị",
          "đường thẳng"
        ],
        "question": "Với y = 2x + 1, y bằng bao nhiêu khi x = 2?",
        "choices": [
          {
            "text": "5",
            "correct": true,
            "why": "Thay x = 2: 2 × 2 + 1 = 4 + 1 = 5."
          },
          {
            "text": "4",
            "correct": false,
            "why": "Điều này nhân đôi 2 và quên thêm 1. Quy tắc là 2x + 1, cho 5."
          },
          {
            "text": "3",
            "correct": false,
            "why": "Điều này cộng 2 và 1 mà không nhân đôi 2. Quy tắc là 2 × 2 + 1 = 5."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Điều này thêm 2 thay vì 1 sau khi nhân đôi. 2 × 2 + 1 = 5."
          }
        ],
        "why": "Thay x = 2 vào y = 2x + 1 để được y = 4 + 1 = 5.",
        "rule": "Một phương trình là một quy tắc cho các điểm trên đường thẳng của nó và một điểm chỉ thuộc về khi tọa độ của nó thỏa mãn phương trình.",
        "formula": {
          "notation": "y = 2x + 1\nx = −1, 0, 1, 2\ny = −1, 1, 3, 5\nkiểm tra (2, 4): 2(2) + 1 = 5 ≠ 4",
          "meaning": "Thay thế mỗi x sẽ cho cặp y của nó và xây dựng bảng giá trị. Sự thay thế tương tự kiểm tra xem một điểm có nằm trên đường thẳng hay không.",
          "example": "(2, 5) nằm trên y = 2x + 1 vì 2(2) + 1 = 5. Điểm (2, 4) cách đường thẳng một đơn vị và giao điểm là (0, 1)."
        },
        "quickGo": {
          "prompt": "(3, 4) có nằm trên đường thẳng y = 2x − 1 không?",
          "choices": [
            {
              "text": "Không, vì 2(3) − 1 = 5, không phải 4.",
              "correct": true,
              "why": "Thay x = 3 cho y = 5, do đó điểm (3, 4) nằm dưới đường thẳng một đơn vị."
            },
            {
              "text": "Có, vì 2(3) − 1 = 4.",
              "correct": false,
              "why": "2 × 3 = 6 và 6 − 1 = 5, không phải 4. Điểm không thỏa mãn phương trình."
            },
            {
              "text": "Có, vì x và y khác nhau 1.",
              "correct": false,
              "why": "Quy tắc y = 2x − 1 không phải là quy tắc y = x + 1. Thay thế cho kết quả là 5, không phải 4."
            },
            {
              "text": "Không, vì quy tắc cho y = 3 khi x = 3.",
              "correct": false,
              "why": "Quy tắc cho 2(3) − 1 = 5. Vẫn đúng là (3, 4) không nằm trên đường thẳng nhưng vì lý do sai."
            }
          ],
          "why": "Thay x = 3 cho y = 5, do đó điểm (3, 4) nằm dưới đường thẳng một đơn vị."
        }
      },
      {
        "heading": "Các đường ngang và dọc cố định một tọa độ",
        "paragraphs": [
          "Một đường có phương trình chỉ chứa y sẽ cố định chiều cao. Mọi điểm trên y = 3 đều có y = 3 bất kể x của nó là bao nhiêu, do đó đường thẳng là đường thẳng ngang. Một đường thẳng có phương trình chỉ chứa x cố định vị trí nằm ngang, vì vậy x = −2 là đường thẳng đứng.",
          "Các trục có cùng ý tưởng: trục x ngang là y = 0 và trục y dọc là x = 0, do đó mỗi trục là nơi có một tọa độ luôn bằng 0. Một đường thẳng như y = 2x đi qua gốc tọa độ vì x = 0 cho ra y = 0; y = 2x + 1 thì không, và tung độ gốc của nó là 1."
        ],
        "keyTerms": [
          "đường thẳng ngang",
          "đường thẳng đứng",
          "trục"
        ],
        "question": "Đường nào thẳng đứng?",
        "choices": [
          {
            "text": "x = 4",
            "correct": true,
            "why": "Mọi điểm trên x = 4 đều có vị trí nằm ngang là 4 nên đường thẳng chạy thẳng lên và xuống."
          },
          {
            "text": "y = 4",
            "correct": false,
            "why": "Mọi điểm trên y = 4 đều có chiều cao bằng 4 nên đường này chạy từ trái sang phải và nằm ngang."
          },
          {
            "text": "y = 2x",
            "correct": false,
            "why": "Quy tắc này ghép mỗi x với giá trị gấp đôi của nó, do đó nó vẽ một đường dốc qua gốc tọa độ."
          },
          {
            "text": "x + y = 0",
            "correct": false,
            "why": "Điều này có thể được sắp xếp lại thành y = −x, là một đường dốc đi qua gốc tọa độ, không phải là đường thẳng đứng."
          }
        ],
        "why": "Một đường thẳng có x cố định và y tự do chạy theo chiều dọc nên x = 4 là đường thẳng đứng.",
        "rule": "Phương trình cố định y sẽ cho một đường thẳng nằm ngang và phương trình cố định x sẽ cho một đường thẳng đứng.",
        "formula": {
          "notation": "y = 3: (0, 3), (2, 3), (−1, 3) theo chiều ngang\nx = −2: (−2, 0), (−2, 3), (−2, −1) theo chiều dọc\nvượt qua: (−2, 3)",
          "meaning": "Tọa độ có tên trong phương trình được ghim và tọa độ còn lại là tự do. Một chữ y được ghim sẽ tạo ra một đường ngang; một dấu x được ghim tạo thành một đường thẳng đứng.",
          "example": "Đường ngang y = 3 và đường thẳng đứng x = −2 gặp nhau tại (−2, 3), một điểm có cả hai giá trị được ghim."
        },
        "quickGo": {
          "prompt": "Các đường thẳng y = −1 và x = 4 gặp nhau ở đâu?",
          "choices": [
            {
              "text": "(4, −1)",
              "correct": true,
              "why": "Mọi điểm trên đường giao nhau đều có x = 4 và y = −1, do đó điểm đó là (4, −1)."
            },
            {
              "text": "(−1, 4)",
              "correct": false,
              "why": "Điều này hoán đổi tọa độ. x là 4 và y là −1, được viết là (4, −1)."
            },
            {
              "text": "(4, 1)",
              "correct": false,
              "why": "Điều này sử dụng +1 thay vì −1 cho y. Đường thẳng là y = −1."
            },
            {
              "text": "(−4, 1)",
              "correct": false,
              "why": "Điều này thay đổi dấu của cả hai tọa độ. Các phương trình cố định x = 4 và y = −1."
            }
          ],
          "why": "Mọi điểm trên đường giao nhau đều có x = 4 và y = −1, do đó điểm đó là (4, −1)."
        }
      },
      {
        "heading": "Giao nhau là một cặp thỏa mãn cả hai quy tắc",
        "paragraphs": [
          "Khi hai đường thẳng cắt nhau thì cùng một điểm nằm trên cả hai, do đó tọa độ của nó thỏa mãn cả hai phương trình cùng một lúc. Đặt hai quy tắc bằng nhau để tìm giao điểm. Với y = x + 3 và y = 2x + 1, x + 3 = 2x + 1 cho x = 2, và sau đó y = 5. Thay ngược lại xác nhận rằng cả hai quy tắc đều cho cùng một y.",
          "Giao điểm này là nghiệm của hai hệ phương trình và đồ thị là hình ảnh của câu trả lời đó. Một biểu đồ chỉ trung thực khi các trục của nó: nếu tỉ lệ ngang và tỉ lệ dọc khác nhau thì độ dốc có thể gây hiểu nhầm. Đặt tên cho các trục, kiểm tra các khoảng và sử dụng phép thay thế để giải quyết mọi khiếu nại."
        ],
        "keyTerms": [
          "giao điểm",
          "hệ phương trình",
          "các trục"
        ],
        "question": "Các đường thẳng y = x + 3 và y = 2x + 1 cắt nhau ở đâu?",
        "choices": [
          {
            "text": "(2, 5)",
            "correct": true,
            "why": "Tại giao điểm, x + 3 = 2x + 1, do đó x = 2. Cả hai quy tắc đều cho y = 5."
          },
          {
            "text": "(5, 2)",
            "correct": false,
            "why": "Điều này hoán đổi tọa độ. Giao nhau có x = 2 và y = 5."
          },
          {
            "text": "(1, 4)",
            "correct": false,
            "why": "Tại x = 1 quy tắc đầu tiên cho 4 nhưng quy tắc thứ hai cho 3, do đó các đường thẳng chưa gặp nhau."
          },
          {
            "text": "(2, 4)",
            "correct": false,
            "why": "Tại x = 2 quy tắc đầu tiên cho 5 và quy tắc thứ hai cho 5, do đó giao nhau là (2, 5), không phải (2, 4)."
          }
        ],
        "why": "Đặt hai quy tắc bằng nhau để có x + 3 = 2x + 1, cho x = 2 và y = 5.",
        "rule": "Tại giao điểm của hai đường thẳng, tọa độ thỏa mãn cả hai phương trình cùng một lúc.",
        "formula": {
          "notation": "y = x + 3 và y = 2x + 1\nx + 3 = 2x + 1\nx = 2, y = 5\nkiểm tra: 5 = 2 + 3 và 5 = 2(2) + 1",
          "meaning": "Đặt các biểu thức bằng nhau sẽ tìm thấy x trong đó cả hai dòng đều có cùng y. Thay thế vào cả hai phương trình sẽ kiểm tra việc giao nhau.",
          "example": "Các đường thẳng y = x + 3 và y = 2x + 1 cắt nhau tại (2, 5). Tỉ lệ ngang và dọc khác nhau có thể làm cho một đường trông dốc hơn nhưng tọa độ vẫn tuân theo các phương trình."
        },
        "quickGo": {
          "prompt": "Các đường thẳng y = x + 1 và y = 3x − 3 cắt nhau ở đâu?",
          "choices": [
            {
              "text": "(2, 3)",
              "correct": true,
              "why": "Đặt x + 1 = 3x − 3, ta có 4 = 2x và x = 2. Khi đó y = 2 + 1 = 3."
            },
            {
              "text": "(3, 2)",
              "correct": false,
              "why": "Điều này hoán đổi tọa độ. Tại x = 2 cả hai quy tắc đều cho y = 3, do đó giao nhau là (2, 3)."
            },
            {
              "text": "(1, 2)",
              "correct": false,
              "why": "Tại x = 1 quy tắc đầu tiên cho 2 nhưng quy tắc thứ hai cho 0, do đó các đường thẳng chưa gặp nhau ở đó."
            },
            {
              "text": "(2, 1)",
              "correct": false,
              "why": "Tại x = 2 cả hai quy tắc đều cho kết quả là 3 chứ không phải 1. Giao nhau là (2, 3)."
            }
          ],
          "why": "Đặt x + 1 = 3x − 3, ta có 4 = 2x và x = 2. Khi đó y = 2 + 1 = 3."
        }
      }
    ]
  }
};
