import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_06: Record<string, TaughtLesson> = {
  "algebra-expressions": {
    "hook": "Một trường học đựng bút viết bảng trong những chiếc hộp giống hệt nhau. Mỗi hộp chứa cùng một số bút không xác định. Một kệ có ba hộp và bốn chiếc bút rời chứa 3x + 4 chiếc bút. Biểu thức là một mô tả ngắn gọn về số lượng, không phải là một mã để tìm hiểu.",
    "why": "Đại số bắt đầu khi một số chưa được biết đến nhưng vẫn cần được đếm và kết hợp. Một chữ cái đặt tên cho số đó và một hệ số đếm xem bạn có bao nhiêu bản sao của nó. Từ ý tưởng đó, hãy thu gọn các thuật ngữ giống nhau, khai triển dấu ngoặc và thay thế các giá trị để kiểm tra xem biểu thức có còn có nghĩa giống nhau hay không.",
    "summary": [
      "Bạn có thể giải thích ý nghĩa của hệ số và biến không?",
      "Bạn có thể thu gọn các cụm từ giống nhau và cho biết những cụm từ nào không thể hợp nhất được không?",
      "Bạn có thể khai triển một khung có thừa số dương hoặc âm không?",
      "Bạn có thể thay thế một giá trị để kiểm tra một biểu thức không?"
    ],
    "sections": [
      {
        "heading": "Một chữ cái là một số có tên",
        "paragraphs": [
          "Trong 5x, 5 là hệ số và x là ẩn số. Biểu thức có nghĩa là năm bản sao của x được cộng lại với nhau. Nếu x là 4 thì giá trị là 5 × 4 = 20. Nó không có nghĩa là năm theo sau là bốn hoặc năm cộng bốn. Hệ số cho bạn biết có bao nhiêu bản sao của bức thư.",
          "Một chữ cái có thể là một biến, là một số thay đổi tùy theo từng trường hợp. Nó cũng có thể là một ẩn số, là một giá trị đang chờ được tìm thấy. Nếu một cuốn sổ có giá £3 thì giá của n cuốn sổ là 3n, trong đó n là một biến. Với ba hộp và bốn chiếc bút rời và tổng cộng 22 chiếc bút, x là một ẩn số. Đặt một giá trị vào biểu thức và nó sẽ trở thành một số."
        ],
        "keyTerms": [
          "hệ số",
          "biến",
          "ẩn",
          "biểu thức"
        ],
        "question": "Nếu x = 4 thì giá trị của 5x là bao nhiêu?",
        "choices": [
          {
            "text": "20",
            "correct": true,
            "why": "5x có nghĩa là 5 × x, vì vậy thay x bằng 4 sẽ có 5 × 4 = 20."
          },
          {
            "text": "9",
            "correct": false,
            "why": "Chín đến từ việc cộng 5 + 4. Hệ số 5 có nghĩa là năm bản được nhân lên chứ không được cộng vào."
          },
          {
            "text": "54",
            "correct": false,
            "why": "Điều này viết chữ số 5 bên cạnh 4. Trong 5x, 5 nhân với x."
          },
          {
            "text": "1",
            "correct": false,
            "why": "Điều này trừ 4 từ 5. Phép nhân cho 20."
          }
        ],
        "why": "Hệ số 5 đếm năm bản sao của x, nên 5x là 5 × 4 khi x = 4.",
        "rule": "Một hệ số đếm các bản sao của một ẩn số, vì vậy 5x có nghĩa là 5 nhân với x.",
        "formula": {
          "notation": "5x có nghĩa là 5 × x\nx = 4 → 5 × 4 = 20\n3x + 4: ba hộp và bốn bút rời\nn cuốn sổ giá £3 mỗi cuốn: 3n",
          "meaning": "Hệ số cho biết có bao nhiêu bản sao của bức thư. Một hạng tử không đổi đếm một lượng riêng biệt không có chữ cái.",
          "example": "Nếu một cuốn sổ có giá £3 và bạn mua n cuốn sổ thì giá là 3n. Khi n = 5, chi phí là 3 × 5 = £15."
        },
        "quickGo": {
          "prompt": "Nếu y = 6 thì 3y + 5 bằng bao nhiêu?",
          "choices": [
            {
              "text": "23",
              "correct": true,
              "why": "3y có nghĩa là 3 × 6 = 18, sau đó cộng 5 để được 23."
            },
            {
              "text": "18",
              "correct": false,
              "why": "Tính ra là 3y nhưng lại quên cộng 5."
            },
            {
              "text": "14",
              "correct": false,
              "why": "Điều này thêm 3 + 6 + 5. 3 nhân y chứ không phải được thêm vào."
            },
            {
              "text": "9",
              "correct": false,
              "why": "Điều này thêm 3 + 6 và quên cả phép nhân và 5."
            }
          ],
          "why": "3y có nghĩa là 3 × 6 = 18, sau đó cộng 5 để được 23."
        }
      },
      {
        "heading": "Chỉ những từ giống nhau mới có thể được tính cùng nhau",
        "paragraphs": [
          "Các hạng tử là các phần của biểu thức được phân tách bằng phép cộng và phép trừ. Trong 7x + 4 − 3x + 9 có bốn hạng tử: hai hạng tử chứa x và hai hằng số. Các hạng tử đồng dạng có phần chữ cái giống hệt nhau, vì vậy 7x và −3x đồng dạng, còn 4 và 9 cũng đồng dạng. Thu gọn chúng để rút gọn: 7x − 3x = 4x và 4 + 9 = 13, được 4x + 13.",
          "Các hạng tử có chữ cái khác nhau không thể gộp lại. Biểu thức 3x + 2y đếm ba lần một đại lượng và hai lần một đại lượng khác, nên nó giữ nguyên; viết 5xy sẽ tạo ra một tích chưa từng có. Tương tự, 3x và 2x² tách biệt vì x và x² là những lượng khác nhau. Thay số vào biểu thức ban đầu và vào phương án rút gọn sẽ phát hiện lỗi ngay."
        ],
        "keyTerms": [
          "hạng tử",
          "hạng tử đồng dạng",
          "rút gọn",
          "hằng số"
        ],
        "question": "Rút gọn 7x + 4 − 3x + 9.",
        "choices": [
          {
            "text": "4x + 13",
            "correct": true,
            "why": "Thu gọn các hạng tử x: 7x − 3x = 4x. Thu gọn các hằng số: 4 + 9 = 13."
          },
          {
            "text": "4x + 9",
            "correct": false,
            "why": "Điều này trừ các hạng tử x nhưng giảm hằng số 4."
          },
          {
            "text": "10x + 13",
            "correct": false,
            "why": "Điều này cộng 7x + 3x thay vì trừ 3x. Dấu thuộc về hạng tử nên 7x − 3x = 4x."
          },
          {
            "text": "13x",
            "correct": false,
            "why": "Điều này hợp nhất các hằng số với các thuật ngữ x. Các hằng số tách biệt với các bản sao của x."
          }
        ],
        "why": "Các hạng tử x tập hợp thành 4x và các hằng số tập hợp thành 13 và chúng vẫn tách biệt.",
        "rule": "Chỉ những thuật ngữ giống nhau có cùng phần chữ cái mới có thể được thu gọn và các hằng số tạo thành họ riêng của chúng.",
        "formula": {
          "notation": "7x + 4 − 3x + 9\n= (7x − 3x) + (4 + 9)\n= 4x + 13\n5x + 8 − 2x + 3 = 3x + 11",
          "meaning": "Nhóm các thuật ngữ có phần chữ cái giống nhau và nhóm các hằng số. Cộng hoặc trừ các hệ số của chúng, giữ nguyên phần chữ cái.",
          "example": "Với 5x + 8 − 2x + 3, các hạng tử x cho 5x − 2x = 3x và các hằng số cho 8 + 3 = 11, do đó kết quả là 3x + 11."
        },
        "quickGo": {
          "prompt": "Rút gọn 9a + 5 − 4a + 2.",
          "choices": [
            {
              "text": "5a + 7",
              "correct": true,
              "why": "9a − 4a = 5a, và 5 + 2 = 7, nên biểu thức rút gọn là 5a + 7."
            },
            {
              "text": "5a + 5",
              "correct": false,
              "why": "Điều này thu gọn các hạng tử a nhưng quên thêm hằng số 2."
            },
            {
              "text": "13a + 7",
              "correct": false,
              "why": "Điều này cộng 9a + 4a thay vì trừ 4a."
            },
            {
              "text": "9a + 7",
              "correct": false,
              "why": "Điều này kết hợp các hằng số nhưng không thu gọn các thuật ngữ a."
            }
          ],
          "why": "9a − 4a = 5a, và 5 + 2 = 7, nên biểu thức rút gọn là 5a + 7."
        }
      },
      {
        "heading": "Khai triển nhân toàn bộ dấu ngoặc",
        "paragraphs": [
          "Dấu ngoặc nhóm các hạng tử thành một lượng. Trong 3(x + 4), toàn bộ x + 4 được nhân với 3, nên cả hai hạng tử bên trong đều nhân với 3. Để khai triển, viết 3 × x + 3 × 4 = 3x + 12. Mô hình diện tích cho thấy một hình chữ nhật cao 3 đơn vị, rộng x + 4, gồm một ô 3x và một ô 12.",
          "Quy tắc tương tự áp dụng với phép trừ và nhân tử âm: 4(2x − 3) = 8x − 12, và −2(x + 5) = −2x − 10 vì nhân tử −2 nhân cả hai hạng tử. Kiểm tra bằng cách thay một giá trị vào dấu ngoặc và vào phần khai triển. Với 4(2x − 3) tại x = 1, dấu ngoặc cho 4 × (−1) = −4 và 8x − 12 cũng cho −4, nên chúng khớp nhau."
        ],
        "keyTerms": [
          "khai triển",
          "dấu ngoặc",
          "nhân tử"
        ],
        "question": "Khai triển 3(x + 4).",
        "choices": [
          {
            "text": "3x + 12",
            "correct": true,
            "why": "Nhân cả hai hạng tử trong ngoặc với 3: 3 × x = 3x và 3 × 4 = 12."
          },
          {
            "text": "3x + 4",
            "correct": false,
            "why": "Điều này chỉ nhân x. Thừa số 3 cũng phải nhân với 4."
          },
          {
            "text": "x + 12",
            "correct": false,
            "why": "Điều này nhân 4 với 3 nhưng giảm hệ số trên x."
          },
          {
            "text": "3x + 7",
            "correct": false,
            "why": "Điều này thêm 3 + 4 thay vì nhân. Hệ số 3 nhân toàn bộ dấu ngoặc."
          }
        ],
        "why": "Thừa số 3 nhân riêng x và 4, được 3x + 12.",
        "rule": "Việc khai triển dấu ngoặc sẽ nhân mọi hạng tử bên trong với hệ số bên ngoài.",
        "formula": {
          "notation": "3(x + 4) = 3 × x + 3 × 4 = 3x + 12\n4(2x − 3) = 8x − 12\n−2(x + 5) = −2x − 10\n2(3x + 4) = 6x + 8",
          "meaning": "Mỗi hạng tử bên trong ngoặc được nhân với hệ số bên ngoài. Một thừa số âm làm thay đổi dấu của mọi hạng tử bên trong.",
          "example": "Đối với 2(3x + 4), nhân đôi cả hai hạng tử để được 6x + 8. Tại x = 1, dấu ngoặc cho 2 × 7 = 14 và 6 + 8 = 14."
        },
        "quickGo": {
          "prompt": "Khai triển 5(2x − 3).",
          "choices": [
            {
              "text": "10x − 15",
              "correct": true,
              "why": "Nhân 2x với 5 để được 10x và −3 với 5 để được −15."
            },
            {
              "text": "10x − 3",
              "correct": false,
              "why": "Điều này chỉ nhân với 2x và để −3 ở kích thước cũ."
            },
            {
              "text": "2x − 15",
              "correct": false,
              "why": "Số này nhân −3 với 5 nhưng quên nhân 2x với 5."
            },
            {
              "text": "10x + 15",
              "correct": false,
              "why": "Dấu của −3 vẫn âm khi nhân với 5 dương, do đó hằng số là −15."
            }
          ],
          "why": "Nhân 2x với 5 để được 10x và −3 với 5 để được −15."
        }
      },
      {
        "heading": "Thay thế cho thấy biểu thức vẫn có nghĩa giống nhau",
        "paragraphs": [
          "Thay thế có nghĩa là thay thế mọi bản sao của chữ cái bằng một số, sau đó đánh giá kết quả bằng cách tính giá trị của nó. Biểu thức ban đầu và dạng đơn giản của nó phải cho cùng một giá trị cho mọi số được phép. Với 7x + 4 − 3x + 9 tại x = 2, ban đầu cho 14 + 4 − 6 + 9 = 21 và phép rút gọn 4x + 13 cho 8 + 13 = 21.",
          "Sự thay thế cũng biến một biểu thức trở lại số lượng mà nó mô tả. Một hình chữ nhật có chiều rộng x cm và chiều dài 2x + 5 có chu vi 2x + 2(2x + 5) = 2x + 4x + 10 = 6x + 10. Khi x = 8 thì chu vi là 6 × 8 + 10 = 58 cm. Nếu xuất hiện sự không khớp thì việc rút gọn đã làm mất đi một thuật ngữ hoặc một dấu hiệu."
        ],
        "keyTerms": [
          "thay",
          "tính giá trị",
          "chu vi"
        ],
        "question": "Kiểm tra 7x + 4 − 3x + 9 = 4x + 13 tại x = 2. Cả hai vế đều cho giá trị nào?",
        "choices": [
          {
            "text": "21 cả hai",
            "correct": true,
            "why": "Ban đầu là 14 + 4 − 6 + 9 = 21, và 4x + 13 là 8 + 13 = 21."
          },
          {
            "text": "17 cả hai",
            "correct": false,
            "why": "Mười bảy là giá trị của 4x + 9 tại x = 2, giảm hằng số 4."
          },
          {
            "text": "21 và 17",
            "correct": false,
            "why": "Việc rút gọn chính xác sẽ cho cùng một giá trị từ cả hai dạng. Mười bảy xuất phát từ sự rút gọn sai lầm."
          },
          {
            "text": "8 và 21",
            "correct": false,
            "why": "Tám chỉ là 4x, không phải 4x + 13. Biểu thức rút gọn là 21."
          }
        ],
        "why": "Thay x = 2 vào mỗi dạng sẽ cho cùng một giá trị là 21.",
        "rule": "Việc thay thế sẽ thay thế chữ cái bằng một số và kiểm tra xem biểu thức gốc và biểu thức đơn giản có cho cùng một giá trị hay không.",
        "formula": {
          "notation": "7x + 4 − 3x + 9 tại x = 2\n= 14 + 4 − 6 + 9 = 21\n4x + 13 = 4(2) + 13 = 21\n3(2x − 5) + 4x = 10x − 15; tại x = 2 cả hai đều cho 5",
          "meaning": "Mọi bản sao của x đều được thay thế bằng cùng một số. Các giá trị trùng khớp xác nhận rằng hai biểu thức là tương đương.",
          "example": "Đối với 3(2x − 5) + 4x, rút gọn là 10x − 15. Tại x = 2, kết quả ban đầu là 3(−1) + 8 = 5 và đáp án là 20 − 15 = 5."
        },
        "quickGo": {
          "prompt": "Tính 4x − 3 khi x = −2.",
          "choices": [
            {
              "text": "−11",
              "correct": true,
              "why": "4 × (−2) − 3 = −8 − 3 = −11."
            },
            {
              "text": "−5",
              "correct": false,
              "why": "Điều này cộng −2 và −3 mà không nhân với 4. Hạng tử đầu tiên là 4 × (−2) = −8."
            },
            {
              "text": "5",
              "correct": false,
              "why": "Điều này sử dụng x = 2 thay vì x = −2: 4 × 2 − 3 = 5."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Kiểm tra dấu: 4 × (−2) là −8, và trừ 3 sẽ thành −11, không dương."
            }
          ],
          "why": "4 × (−2) − 3 = −8 − 3 = −11."
        }
      }
    ]
  },
  "algebra-expand": {
    "hook": "Một khu vườn có chiều dài x + 3 mét và chiều rộng x + 2 mét. Các dấu chia nó thành bốn hình chữ nhật. Tổng diện tích gồm bốn khu vực nào?",
    "why": "Dấu ngoặc khai triển tuân theo mô hình diện tích: mỗi phần của một khung nhân với mọi phần của khung kia. Phân tích nhân tử đảo ngược quá trình đó và trở thành tìm kiếm hai số có tích và tổng cố định.",
    "summary": [
      "Bạn có thể khai triển một dấu ngoặc đơn bằng cách nhân mọi hạng tử không?",
      "Bạn có thể khai triển hai dấu ngoặc và thu gọn các thuật ngữ chéo không?",
      "Bạn có thể phân tích x² + bx + c bằng cách kiểm tra cả tích và tổng không?",
      "Bạn có thể xử lý các dấu hiệu một cách chính xác khi khai triển và phân tích nhân tử không?",
      "Bạn có thể nhận ra và phân tích hiệu của hai hình vuông rồi kiểm tra bằng cách khai triển không?"
    ],
    "sections": [
      {
        "heading": "Một khung là một số lượng. Mỗi phần được nhân lên.",
        "paragraphs": [
          "Một biểu thức như 4(2x − 5) có nghĩa là bốn bản sao của toàn bộ dấu ngoặc. Trong ngoặc chứa hai hạng tử, do đó, để khai triển nó, bạn nhân mỗi phần với 4: 4 × 2x = 8x và 4 × −5 = −20, được 8x − 20. Viết 8x − 5 cho phép 4 chỉ đạt đến hạng tử đầu tiên và thay đổi giá trị.",
          "Tính chất phân phối là tên chính thức cho quy tắc này và mô hình diện tích là lý do nó đúng. Dấu trừ thuộc về hạng tử của nó: −5 được nhân với dấu của nó. Một phép thế kiểm tra khai triển: tại x = 3, 4(2x − 5) = 4 × 1 = 4, và 8x − 20 = 24 − 20 = 4, trong khi 8x − 5 cho 19."
        ],
        "keyTerms": [
          "tính chất phân phối",
          "khai triển",
          "hạng tử"
        ],
        "question": "Khai triển 4(2x − 5).",
        "choices": [
          {
            "text": "8x − 20",
            "correct": true,
            "why": "Nhân cả hai hạng tử với 4: 4 × 2x = 8x và 4 × (−5) = −20."
          },
          {
            "text": "8x − 5",
            "correct": false,
            "why": "4 chỉ nhân lên gấp đôi. Nó cũng phải nhân −5, cho ra −20 và khai triển 8x − 20."
          },
          {
            "text": "8x + 20",
            "correct": false,
            "why": "Dấu của −5 vẫn âm khi nhân với 4. Hằng số là −20."
          },
          {
            "text": "2x − 20",
            "correct": false,
            "why": "4 phải nhân 2x cũng như −5. Bốn bản sao 2x cho 8x."
          }
        ],
        "why": "Nhân mọi hạng tử bên trong với 4: 4 × 2x = 8x và 4 × (−5) = −20.",
        "rule": "Một số nhân bên ngoài dấu ngoặc sẽ nhân mọi hạng tử bên trong nó.",
        "formula": {
          "notation": "4(2x − 5) = 4(2x) + 4(−5) = 8x − 20\nkiểm tra x = 3: 4(2×3 − 5) = 4 × 1 = 4\n8×3 − 20 = 4",
          "meaning": "Số nhân bên ngoài đạt đến từng hạng tử bên trong, bao gồm cả dấu của nó. Sự thay thế phải mang lại cùng một giá trị cho dạng ban đầu và dạng khai triển.",
          "example": "Tại x = 3, dấu ngoặc là 4(6 − 5) = 4, và khai triển là 24 − 20 = 4. Khai triển sai 8x − 5 cho kết quả là 19, do đó phép thay thế làm lộ ra nó."
        },
        "quickGo": {
          "prompt": "Khai triển 3(2x + 7).",
          "choices": [
            {
              "text": "6x + 21",
              "correct": true,
              "why": "Nhân cả hai hạng tử với 3: 3 × 2x = 6x và 3 × 7 = 21."
            },
            {
              "text": "6x + 7",
              "correct": false,
              "why": "3 chỉ nhân lên gấp đôi. Nó cũng phải nhân 7, được 21 và khai triển là 6x + 21."
            },
            {
              "text": "6x + 10",
              "correct": false,
              "why": "3 × 7 = 21, không phải 10. Khai triển là 6x + 21."
            },
            {
              "text": "2x + 21",
              "correct": false,
              "why": "3 phải nhân 2x cũng như 7. Ba bản sao của 2x cho 6x."
            }
          ],
          "why": "Nhân cả hai hạng tử với 3: 3 × 2x = 6x và 3 × 7 = 21."
        }
      },
      {
        "heading": "Hai dấu ngoặc tạo thành bốn sản phẩm. Hai là miếng chéo.",
        "paragraphs": [
          "(x + 3)(x + 2) là diện tích của hình chữ nhật có mỗi cạnh chia thành hai phần. Bốn hình chữ nhật nhỏ có diện tích x², 2x, 3x và 6: hình đầu là x × x, hai hình tiếp theo là các hạng tử chéo, hình cuối là 3 × 2. Thu gọn các hạng tử đồng dạng cho 2x + 3x = 5x, nên khai triển là x² + 5x + 6. Hệ số 5 ở giữa là tổng của 3 và 2, còn hằng số 6 là tích của chúng.",
          "Dấu đứng trước thuộc về hạng tử sau nó. Với (x − 3)(x + 2), bốn tích là x², +2x, −3x và −6. Các hạng tử chéo cộng lại thành −x, cho x² − x − 6; dấu trừ trước 3 không biến mất khi hạng tử gặp x."
        ],
        "keyTerms": [
          "hạng tử chéo",
          "hệ số",
          "hạng tử đồng dạng"
        ],
        "question": "Khai triển (x + 3)(x + 2).",
        "choices": [
          {
            "text": "x² + 5x + 6",
            "correct": true,
            "why": "Bốn tích là x², 2x, 3x và 6. Thu gọn các hạng tử giống nhau sẽ có x² + 5x + 6."
          },
          {
            "text": "x² + 6",
            "correct": false,
            "why": "Điều này chỉ giữ lại x² và 3 × 2 và loại bỏ các hạng tử chéo 2x và 3x. Phần còn thiếu là 5x."
          },
          {
            "text": "x² + 6x + 6",
            "correct": false,
            "why": "Các hạng tử chéo là 2x và 3x, cộng lại thành 5x chứ không phải 6x."
          },
          {
            "text": "x² + 5x + 5",
            "correct": false,
            "why": "Hằng số là tích 3 × 2 = 6, không phải 5. Hệ số ở giữa là tổng 5."
          }
        ],
        "why": "Viết cả bốn tích x², 2x, 3x và 6, sau đó thu gọn 2x + 3x để được x² + 5x + 6.",
        "rule": "Việc khai triển hai dấu ngoặc sẽ tạo ra bốn tích: hệ số ở giữa là tổng của hai hạng tử không đổi và hạng tử không đổi là tích của chúng.",
        "formula": {
          "notation": "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6\n(x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6\nkiểm tra x = 10: (13)(12) = 156 = 100 + 50 + 6",
          "meaning": "Mỗi hạng tử của khung đầu tiên nhân với mỗi hạng tử của khung thứ hai, cho ra bốn tích. Giống như các điều khoản sau đó được thu gọn.",
          "example": "Tại x = 10, trong ngoặc là 13 × 12 = 156, và x² + 5x + 6 là 100 + 50 + 6 = 156. Hai hạng tử chéo cung cấp số 50 còn thiếu."
        },
        "quickGo": {
          "prompt": "Khai triển (x + 6)(x − 2).",
          "choices": [
            {
              "text": "x² + 4x − 12",
              "correct": true,
              "why": "Bốn tích là x², −2x, 6x và −12. Các hạng tử chéo cho kết quả là 4x, do đó khai triển là x² + 4x − 12."
            },
            {
              "text": "x² + 8x − 12",
              "correct": false,
              "why": "Các hạng tử chéo là −2x và +6x, cộng với +4x, không phải +8x."
            },
            {
              "text": "x² + 4x + 12",
              "correct": false,
              "why": "Hằng số là +6 × (−2) = −12, không phải +12."
            },
            {
              "text": "x² − 4x − 12",
              "correct": false,
              "why": "−2x + 6x = +4x, không phải −4x. Trung hạn là tích cực."
            }
          ],
          "why": "Bốn tích là x², −2x, 6x và −12. Các hạng tử chéo cho kết quả là 4x, do đó khai triển là x² + 4x − 12."
        }
      },
      {
        "heading": "Phân tích nhân tử đọc cùng một hình chữ nhật từ diện tích của nó",
        "paragraphs": [
          "Để phân tích x² + 5x + 6, hãy hỏi hai số nào tạo thành hệ số ở giữa và hằng số. Hằng số 6 là tích của chúng và hệ số ở giữa 5 là tổng của chúng. Cặp 2 và 3 phù hợp với cả hai, nên x² + 5x + 6 = (x + 2)(x + 3). Thứ tự của dấu ngoặc không quan trọng, nhưng cả hai điều kiện đều phải được đáp ứng.",
          "Một cặp chỉ đáp ứng một điều kiện không phải là phân tích thành nhân tử: 1 và 6 nhân với 6 nhưng cộng với 7, do đó (x + 1)(x + 6) khai triển thành x² + 7x + 6. Các dấu hiệu thu hẹp phạm vi tìm kiếm. Hằng số dương có nghĩa là các số có chung một dấu; hằng số âm có nghĩa là dấu ngược nhau và hệ số ở giữa cho biết giá trị nào có kích thước lớn hơn. Đối với x² − x − 6, số âm lớn hơn, do đó cặp đó là −3 và +2, cho (x − 3)(x + 2)."
        ],
        "keyTerms": [
          "phân tích thành nhân tử",
          "tích",
          "tổng"
        ],
        "question": "Phân tích x² + 9x + 20.",
        "choices": [
          {
            "text": "(x + 4)(x + 5)",
            "correct": true,
            "why": "4 × 5 = 20 và 4 + 5 = 9, vậy các thừa số là (x + 4)(x + 5)."
          },
          {
            "text": "(x + 2)(x + 10)",
            "correct": false,
            "why": "2 × 10 = 20, nhưng 2 + 10 = 12 chứ không phải 9. Hệ số ở giữa sai."
          },
          {
            "text": "(x + 1)(x + 20)",
            "correct": false,
            "why": "1 × 20 = 20, nhưng 1 + 20 = 21, không phải 9. Điều này khai triển thành x² + 21x + 20."
          },
          {
            "text": "(x + 4)(x − 5)",
            "correct": false,
            "why": "Tích của 4 và −5 là −20, không phải +20. Cả hai dấu hiệu đều phải dương."
          }
        ],
        "why": "Tìm hai số có tích 20 và tổng bằng 9: 4 và 5. Vậy các thừa số là (x + 4)(x + 5).",
        "rule": "Để phân tích x² + bx + c, hãy tìm hai số nhân với c và cộng với b.",
        "formula": {
          "notation": "x² + 9x + 20\nthử 4 và 5: 4 × 5 = 20, 4 + 5 = 9\n= (x + 4)(x + 5)\nkiểm tra: x² + 5x + 4x + 20 = x² + 9x + 20\nx² − x − 6: −3 × 2 = −6, −3 + 2 = −1 → (x − 3)(x + 2)",
          "meaning": "Hằng số cho kết quả và hệ số ở giữa cho tổng của hai số trong ngoặc. Khai triển ứng cử viên kiểm tra cả hai cùng một lúc.",
          "example": "Đối với x² + 7x + 12, cặp 3 và 4 nhân với 12 và cộng với 7, cho ra (x + 3)(x + 4). Cặp 2 và 6 thất bại trong bài kiểm tra tổng vì 2 + 6 = 8."
        },
        "quickGo": {
          "prompt": "Phân tích x² − 2x − 15.",
          "choices": [
            {
              "text": "(x − 5)(x + 3)",
              "correct": true,
              "why": "−5 × 3 = −15 và −5 + 3 = −2, do đó cả tích và tổng đều khớp nhau."
            },
            {
              "text": "(x + 5)(x − 3)",
              "correct": false,
              "why": "5 × (−3) = −15, nhưng 5 + (−3) = +2, không phải −2. Đảo ngược các dấu hiệu."
            },
            {
              "text": "(x − 3)(x − 5)",
              "correct": false,
              "why": "(−3) × (−5) = +15, không phải −15. Hằng số cần những dấu hiệu trái ngược nhau."
            },
            {
              "text": "(x − 15)(x + 1)",
              "correct": false,
              "why": "−15 × 1 = −15, nhưng −15 + 1 = −14, không phải −2. Các số phải là 5 và 3."
            }
          ],
          "why": "−5 × 3 = −15 và −5 + 3 = −2, do đó cả tích và tổng đều khớp nhau."
        }
      },
      {
        "heading": "Khi các mảnh chéo hủy bỏ, hạng tử giữa sẽ biến mất",
        "paragraphs": [
          "Để phân tích thành nhân tử hiệu hai bình phương, chẳng hạn (x + 5)(x − 5), hãy để ý các hạng tử chéo +5x và −5x triệt tiêu nhau, để lại x² − 25. Đó là một đại lượng bình phương trừ đi một đại lượng bình phương khác. Mô hình này không phải ngoại lệ của khai triển; đó là điều xảy ra khi hai dấu ngoặc chỉ khác nhau ở một dấu.",
          "Mô hình này vẫn đúng khi các hạng tử bình phương có hệ số: 9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4). Căn bậc hai của hạng tử thứ nhất cho biết phần x trong mỗi dấu ngoặc, căn bậc hai của hạng tử thứ hai cho biết số. Viết (3x + 4)(3x + 4) sẽ làm mất dấu trừ và để lại hạng tử ở giữa, nên khai triển ngược lại là một phép kiểm tra."
        ],
        "keyTerms": [
          "hiệu hai bình phương",
          "hạng tử chéo",
          "phân tích thành nhân tử"
        ],
        "question": "Phân tích nhân tử x² − 25.",
        "choices": [
          {
            "text": "(x + 5)(x − 5)",
            "correct": true,
            "why": "Các hạng tử chéo +5x và −5x triệt tiêu, để lại x² − 25."
          },
          {
            "text": "(x − 5)(x − 5)",
            "correct": false,
            "why": "Điều này khai triển thành x² − 10x + 25, để lại hạng tử ở giữa và hằng số dương."
          },
          {
            "text": "(x + 5)(x + 5)",
            "correct": false,
            "why": "Điều này khai triển thành x² + 10x + 25, không phải x² − 25."
          },
          {
            "text": "(x − 25)(x + 1)",
            "correct": false,
            "why": "Điều này khai triển thành x² − 24x − 25. Căn bậc hai của x² và 25 là x và 5."
          }
        ],
        "why": "Các thừa số phải trái dấu nên các hạng tử chéo triệt tiêu nhau: (x + 5)(x − 5) = x² − 25.",
        "rule": "Hiệu của hai bình phương a2 − b 2 được phân tích thành (a + b)(a − b) vì các hạng tử chéo triệt tiêu nhau.",
        "formula": {
          "notation": "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25\n9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4)\nkiểm tra: (3x + 4)(3x − 4) = 9x² − 12x + 12x − 16",
          "meaning": "Hai dấu ngoặc giống nhau ngoại trừ một dấu, do đó các hạng tử chéo bằng nhau và ngược nhau và hủy bỏ. Chỉ còn lại sự khác biệt của các hình vuông.",
          "example": "Để phân tích 16x² − 25 thành nhân tử, hãy lấy căn bậc hai của 4x và 5 rồi sử dụng các dấu hiệu ngược lại: (4x + 5)(4x − 5). Việc khai triển xác nhận việc hủy bỏ các điều khoản ở giữa."
        },
        "quickGo": {
          "prompt": "Phân tích thành nhân tử 16x² − 25.",
          "choices": [
            {
              "text": "(4x + 5)(4x − 5)",
              "correct": true,
              "why": "16x² = (4x) 2 và 25 = 5 2, vậy hiệu hai bình phương là (4x + 5)(4x − 5)."
            },
            {
              "text": "(4x − 5)(4x − 5)",
              "correct": false,
              "why": "Điều này khai triển đến 16x² − 40x + 25, để lại một hạng tử ở giữa. Các dấu hiệu phải ngược lại."
            },
            {
              "text": "(4x + 5)(4x + 5)",
              "correct": false,
              "why": "Điều này khai triển thành 16x² + 40x + 25, không phải 16x² − 25."
            },
            {
              "text": "(16x + 5)(x − 5)",
              "correct": false,
              "why": "Điều này khai triển thành 16x² − 75x − 25. Căn bậc hai của 16x² là 4x, không phải 16x."
            }
          ],
          "why": "16x² = (4x) 2 và 25 = 5 2, vậy hiệu hai bình phương là (4x + 5)(4x − 5)."
        }
      }
    ]
  }
};
