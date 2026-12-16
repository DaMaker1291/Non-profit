import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Phép nhân
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "multiplication",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: multiplication and written methods",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Nhân số có hai chữ số với số có một chữ số. Chia nó theo giá trị vị trí.",
      "evidence": "Người học tính 23 nhân với 4 thành 92 bằng cách thực hiện 20 bốn và 3 bốn lần một cách riêng biệt, thay vì đếm bốn hai mươi ba lần."
    },
    {
      "statement": "Nhân hai số có hai chữ số. Bắt đầu tích một phần thứ hai còn lại một cột.",
      "evidence": "Người học tính 23 nhân với 14 thành 322 và giải thích tại sao tích từng phần thứ hai là 230 chứ không phải 23."
    },
    {
      "statement": "Nói khi phép nhân làm cho một số nhỏ hơn. Dự đoán kích thước của tích trước khi thực hiện.",
      "evidence": "Người học nói rằng nhân với một số dưới 1 chiếm một phần của số đó, vì vậy 0,5 nhân với 0,5 là 0,25 chứ không phải 2,5."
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
        "question": "Trong 23, 2 có giá trị bao nhiêu?",
        "answer": "Hai mươi, vì nó nằm ở cột hàng chục.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Nếu bạn di chuyển một chữ số sang trái một cột thì giá trị của nó sẽ như thế nào?",
        "answer": "Nó trở nên lớn hơn gấp mười lần, đó là lý do tại sao tích một phần sẽ dịch chuyển một cột.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "7 nhân với 8 bằng bao nhiêu và 230 cộng 92 bằng bao nhiêu?",
        "answer": "56 và 322. Phương pháp này sử dụng bảng cửu chương và phép cộng cột, thay vì dạy lại chúng. Nếu số tám của 7 không an toàn, hãy xây dựng nó thành năm số tám cộng với hai số tám. Nếu 230 cộng với 92 không an toàn, trước tiên hãy cộng hàng chục và hàng đơn vị theo cột; cả hai tuyến đường đều quay trở lại cùng một tích.",
        "targets": []
      },
      {
        "id": "d4",
        "question": "20 cộng với 3 là gì?",
        "answer": "23. Việc chia 23 thành 20 và 3 là động thái mà phương pháp này sử dụng. Nếu nó không rõ ràng, hãy hiển thị nó với hai chục và ba đơn vị, sau đó nối lại chúng.",
        "targets": [
          "addition"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Hội trường có mười bốn hàng hai mươi ba ghế. Không ai đếm từng chiếc ghế. Những chiếc ghế tạo thành một hình chữ nhật. Bạn có thể cắt hình chữ nhật thành từng miếng để dễ đếm. Mười hàng hai mươi ba, bốn hàng hai mươi ba.",
    "why": "Phép nhân nối các nhóm bằng nhau. Các phương pháp viết cắt một hình chữ nhật thành nhiều mảnh mà bạn đã biết. Đó là lý do tại sao giá trị địa điểm lại quan trọng ở đây. Bạn có thể chia câu trả lời thành phần chục và phần đơn vị. Sau đó, bạn thêm các phần trở lại. Điều này cũng giải thích tại sao phép nhân có thể làm cho một số nhỏ hơn. Bài học cần có hai kỹ năng trước đó: bảng cửu chương và cộng cột. Câu hỏi mở đầu thứ ba kiểm tra chúng. Nếu thiếu một trong hai, nó sẽ gọi đường quay lại."
  },
  "explanation": [
    {
      "heading": "Phép nhân nối các nhóm bằng nhau",
      "paragraphs": [
        "Phép nhân là một cách nhanh chóng để kết hợp các nhóm bằng nhau. Bốn nhóm ba người tạo thành mười hai. Mỗi nhóm có số lượng chính xác như nhau. Phép cộng lặp đi lặp lại cho tổng số như nhau ở đây. Ba cộng ba cộng ba cộng ba là mười hai. Thay vào đó, bảy sẽ trả lời bốn cộng ba. Đó là một câu hỏi khác. Một mảng là một hình ảnh khác của cùng một thứ. Hình ảnh bốn hàng với ba quầy trong mỗi hàng. Tích là tổng số quầy. Ở đây tích là mười hai.",
        "Bảng cửu chương lưu trữ các phép tính này. Biết rằng sáu nhân bảy là bốn mươi hai sẽ tiết kiệm thời gian sau này. Bạn có thể phân tích thành thừa số, ước tính và phát hiện các mẫu một cách nhanh chóng. Bạn không xây dựng lại mọi tích từ đầu. Sự kiện được ghi nhớ giúp bạn tập trung vào phương pháp viết. Các thừa số là những con số bạn nhân với nhau. Trong bốn nhân ba, các thừa số là bốn và ba. Việc hoán đổi thứ tự của họ khiến câu trả lời không thay đổi. Đó gọi là luật giao hoán."
      ]
    },
    {
      "heading": "Chia theo giá trị vị trí",
      "paragraphs": [
        "Hai mươi ba lần bốn lúc đầu có vẻ khó khăn. Hai mươi ba không phải là một thực tế mà các bảng đều khẳng định. Vì vậy hãy chia nó thành hai mươi ba. Phân vùng có nghĩa là chia theo giá trị vị trí. Bốn nhóm hai mươi người là tám mươi. Bốn nhóm ba người tạo thành mười hai. Tám mươi cộng với mười hai là chín mươi hai. Sự phân chia là công bằng vì các phần nối lại thành 23. Mỗi phần nhận được cùng một số nhân, bốn. Luật phân phối biện minh cho động thái này.",
        "Phương thức lưới vẽ phần chia giống như một hình chữ nhật. Hãy tưởng tượng một hình chữ nhật có chiều dài hai mươi ba và chiều rộng bốn, được cắt làm đôi. Một khối có kích thước hai mươi x bốn, chứa được tám mươi. Cái còn lại là ba x bốn, chứa mười hai. Cộng hai khối lại được chín mươi hai. Phép nhân ngắn viết tương tự theo cột. Khi bốn số ba tạo thành mười hai, số mười hai sẽ tràn vào cột một. Mười một trở thành một mười, nên một được mang theo. Sau đó số mười đó được thêm vào cột hàng chục. Mang vác có tác dụng vì mười cái bằng một mười. Đó là một sự trao đổi, không phải là một quy tắc kỳ diệu. Phương pháp lưới giả định mỗi chữ số giữ nguyên giá trị vị trí của nó. Giả định đó coi hai mươi là hai chục chứ không phải là hai."
      ]
    },
    {
      "heading": "Tích một phần thứ hai di chuyển sang trái một cột",
      "paragraphs": [
        "Bây giờ nhân hai mươi ba với mười bốn. Hãy tưởng tượng mười bốn hàng hai mươi ba chiếc ghế. Cắt mười bốn hàng thành mười hàng và bốn hàng. Mười hàng hai mươi ba thành hai trăm ba mươi. Bốn hàng tạo thành chín mươi hai, như trước. Cộng các phần: hai trăm ba mươi cộng chín mươi hai bằng ba trăm hai mươi hai. Hai mảnh này là tích một phần. 1 ở tuổi mười bốn có giá trị là mười chứ không phải một. Đó là lý do tại sao tích từng phần thứ hai dịch chuyển sang trái một cột. Viết số hai mươi ba mà không đổi ca là một sai lầm kinh điển. Nó coi mười là một.",
        "Lưới đầy đủ cho 23 x 14 hiển thị bốn khối. Họ là mười nhân hai mươi, mười nhân ba, bốn nhân hai mươi và bốn nhân ba. Giá trị của chúng là hai trăm, ba mươi, tám mươi và mười hai. Tổng cộng lại là ba trăm hai mươi hai. Thứ tự của các thừa số không làm thay đổi tích. Tám lần năm bằng năm lần tám, cả hai đều là bốn mươi. Mô hình diện tích giả định các cạnh có độ dài không đổi. Nó cũng giả định các khối vừa khít mà không có khoảng trống hoặc chồng chéo."
      ]
    },
    {
      "heading": "Dự đoán kích thước trước khi bạn làm việc",
      "paragraphs": [
        "Phép nhân không phải lúc nào cũng làm cho một số lớn hơn. Nhân với một số dưới một sẽ lấy một phần nhỏ của số đó. Một nửa một nửa là một phần tư, vậy 0,5 nhân 0,5 bằng 0,25. Nhỏ hơn bốn lần 0,5 nhân 2. Phương pháp viết vẫn được áp dụng. Nhân các chữ số thành số nguyên, sau đó đặt dấu thập phân. Đếm số chữ số thập phân trong cả hai thừa số để đặt nó. Năm phần mười nhân năm phần mười có hai chữ số thập phân trong đáp án của nó. Ước tính nhanh phát hiện sai điểm. Bốn mươi lần ba mươi là một ngàn hai trăm, vì vậy câu trả lời có bốn chữ số là phù hợp. Nguyên tắc tương tự áp dụng cho phép nhân dài thập phân."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Tích có hai chữ số được chia theo giá trị vị trí. Việc mang theo được viết ra.",
      "notation": "23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92",
      "caption": "Hình chữ nhật được chia thành hai mươi phần bốn và ba phần bốn. Mười hai từ số một thành một mười. Số mười đó đi vào cột hàng chục.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "3",
              "units": 3
            },
            {
              "label": "3",
              "units": 3
            },
            {
              "label": "3",
              "units": 3
            },
            {
              "label": "3",
              "units": 3
            }
          ],
          "totalLabel": "12"
        },
        "caption": "Bốn phần bằng nhau, mỗi phần 3; tổng là 12."
      }
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "hình chữ nhật rộng mười bốn và cao hai mươi ba. Hàng chục và hàng đơn vị của mỗi số cắt nó thành bốn khối.",
      "notation": "(10 + 4) × (20 + 3) = 200 + 30 + 80 + 12",
      "caption": "Bốn khối, bốn tích một phần. Khối 200 là khối được dịch chuyển hàng."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Bốn lần nhảy trong số hai mươi ba. Nhóm chúng thành bốn lần nhảy trong số hai mươi và bốn lần nhảy trong số ba lần.",
      "notation": "4 × 20 = 80; 4 × 3 = 12; 80 + 12 = 92",
      "caption": "Các bước nhảy không phải là bốn bước nhảy của 23 được vẽ theo tỉ lệ. Họ là bốn nhóm giống nhau, được chia theo giá trị vị trí. Bốn mươi đạt đến tám mươi. Bốn số ba thêm mười hai. Các phần nối lại vào lúc chín mươi hai."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tính 23 nhân với 4.",
      "steps": [
        {
          "move": "Chia 23 thành 20 và 3 trước khi nhân.",
          "why": "Hai mươi ba không phải là một sự thật mà bạn thuộc lòng. Hai mươi ba là. Sự phân chia biến một tích cứng thành hai tích dễ dàng."
        },
        {
          "move": "Nhân mỗi phần với 4. Hai mươi bốn tạo nên 80. Ba chân tạo thành 12.",
          "why": "Cả hai phần đều có cùng 4. Cùng nhau chúng là số nguyên. Chỉ nhân một phần sẽ trả lời một câu hỏi khác."
        },
        {
          "move": "Thêm các bộ phận: 92. Mang số mười từ 12 vào cột hàng chục.",
          "why": "Tám mươi và mười hai là chín mươi hai. Số mười bên trong số mười hai là lý do tại sao phương pháp này ghi lại số mang. Nó không viết mười hai trong cột đơn vị."
        }
      ],
      "answer": "92"
    },
    {
      "id": "w2",
      "prompt": "Tính 23 nhân với 14.",
      "steps": [
        {
          "move": "Tách 14 thành 10 và 4. Nhân 23 với mỗi phần.",
          "why": "Mười bốn hàng hai mươi ba là mười hàng cộng bốn hàng. Việc phân chia giữ cho mỗi tích đủ nhỏ để đảm bảo chắc chắn."
        },
        {
          "move": "Bốn hàng cho 92. Mười hàng cho 230. Nhân với mười di chuyển mỗi chữ số sang trái một cột.",
          "why": "1 trong 14 nằm ở cột hàng chục. Nó nhân với mười chứ không phải một. Sự thay đổi đó là lý do tại sao hàng thứ hai bắt đầu sang trái một cột."
        },
        {
          "move": "Thêm cả hai tích một phần. 230 cộng với 92 là 322.",
          "why": "Hai phần là hai phần của một hình chữ nhật. Tổng số của họ là số ghế. Viết 23 thay vì 230 mất hai trăm."
        }
      ],
      "answer": "322"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Dòng thứ hai của phương pháp viết là tích được viết lại.",
      "whyItFails": "Hàng thứ hai được nhân với chữ số hàng chục. Vậy mỗi chữ số trong đó lớn hơn mười lần. Hai mươi ba lần 1 trong mười bốn là hai trăm ba mươi. Nó không phải là hai mươi ba. Bỏ ca mất hai trăm. Sau đó 23 nhân 14 cho 115, khoảng 1/3 câu trả lời đúng.",
      "correction": "Viết số 0 vào cột hàng thứ hai. Hoặc bắt đầu nó ở một cột bên trái. Nói to rằng hàng đếm hàng chục. Vị trí là toán học. Nó không phải là một sự lựa chọn bố trí.",
      "contrast": {
        "wrong": "23 × 14 = 23 + 92 = 115",
        "right": "23 × 14 = 230 + 92 = 322"
      }
    },
    {
      "id": "m2",
      "belief": "Phép nhân luôn làm cho một số lớn hơn. Vì vậy một tích phải lớn hơn cả hai thừa số.",
      "whyItFails": "Phép nhân chỉ tăng một lượng khi số nhân lớn hơn một. Một nửa một nửa là một phần tư. Vậy 0,5 nhân 0,5 bằng 0,25. Đó là nhỏ hơn một trong hai thừa số. Thừa số là một trong những số bạn nhân. Người học có suy nghĩ khác sẽ chấp nhận một quan điểm không đúng chỗ. 2,5 phù hợp với mong đợi. 0,25 thì không.",
      "correction": "Dự đoán kích thước trước khi tính toán. Hai phần mười của ba phần mười phải nhỏ hơn ba phần mười. Nếu các chữ số đưa ra câu trả lời lớn hơn thì điểm đó ở sai vị trí. Sự tiên đoán bắt được nó.",
      "contrast": {
        "wrong": "0,5 × 0,5 = 2,5, vì phép nhân làm cho số lớn hơn",
        "right": "0,5 × 0,5 = 0,25, vì nửa rưỡi là một phần tư"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tính 68 nhân với 7.",
      "hint": "Tách 68 thành 60 và 8, sau đó nhân mỗi phần với 7.",
      "answer": "476, vì số bảy của 60 là 420 và số bảy của 8 là 56",
      "feedback": {
        "correct": "Việc chia theo giá trị vị trí sẽ giữ cả hai tích bên trong bảng.",
        "incorrect": "Sáu mươi số bảy tạo thành 420 và tám số bảy tạo thành 56; việc thêm chúng sẽ mang lại 476."
      }
    },
    {
      "id": "p2",
      "prompt": "Hãy tập 34 × 12. Nói tại sao hàng thứ hai lại bắt đầu ở một cột bên trái.",
      "hint": "Mười hai là mười và hai. Nhân với mỗi giá trị và xếp kết quả theo giá trị vị trí.",
      "answer": "408, vì 34 hàng chục là 340 và 34 hai số là 68",
      "feedback": {
        "correct": "Bạn đã đặt tích hàng chục vào đúng giá trị của nó.",
        "incorrect": "1 trong 12 có giá trị bằng mười, vì vậy 34 nhân nó là 340 chứ không phải 34."
      }
    },
    {
      "id": "p3",
      "prompt": "Không cần tính toán, hãy quyết định xem 0,4 nhân với 0,6 lớn hơn hay nhỏ hơn 0,4.",
      "hint": "Thừa số nhân nhỏ hơn một, vì vậy hãy hỏi bạn đang dùng bao nhiêu phần 0,4.",
      "answer": "Ít hơn, vì sáu phần mười 0,4 là một phần của 0,4",
      "feedback": {
        "correct": "Dự đoán là séc bắt được điểm đặt sai chỗ.",
        "incorrect": "Bạn đang lấy sáu phần mười 0,4, lượng này phải nhỏ hơn chính 0,4."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tính 36 nhân với 17.",
      "modelAnswer": "612",
      "marking": [
        "Nhân với chữ số hàng chục thành hàng chục, dịch tích sang trái một cột: 36 hàng chục là 360, không phải 36.",
        "Cộng cả hai tích một phần: 360 cộng 252 bằng 612."
      ],
      "check": {
        "accepted": [
          "612"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Người học tính ra 23 nhân với 14 thành 115, viết 23 rồi 92 ở dòng tiếp theo và cộng. Hãy giải thích lỗi sai và đưa ra câu trả lời đúng.",
      "modelAnswer": "Dòng thứ hai là tích của 23 với 1 trong 14 và 1 đó có giá trị bằng 10, vì vậy dòng này phải là 230 chứ không phải 23. Mười bốn hàng hai mươi ba là mười hàng hai mươi ba cộng bốn hàng, bằng 230 cộng 92, cho 322. 115 của người học là tổng của bốn hàng và một hàng nên nó đếm được năm hàng thay vì mười bốn.",
      "marking": [
        "Xác định rằng 1 trong 14 nhân thành mười chứ không phải một.",
        "Hiển thị tích một phần thứ hai dưới dạng 230 hoặc giải thích sự dịch chuyển cột.",
        "Cung cấp 322 và kết nối nó với hai phần của hình chữ nhật."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Không tính tích, hãy quyết định xem 0,6 nhân với 0,8 lớn hơn hay nhỏ hơn 0,6. Giải thích quyết định của bạn.",
      "modelAnswer": "Nó nhỏ hơn. 0,8 nhỏ hơn một, do đó, nhân với 0,6 phải mất tám phần mười thay vì cộng vào. một phần của số dương nhỏ hơn toàn bộ số, nên tích là 0,48, nhỏ hơn 0,6.",
      "marking": [
        "Tuyên bố rằng 0,8 nhỏ hơn một, do đó thao tác chiếm một phần của 0,6.",
        "Kết luận rằng tích nhỏ hơn 0,6, không lớn hơn.",
        "Cung cấp 0,48 làm giá trị nhất quán."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Tính 27 nhân với 43.",
      "modelAnswer": "1161",
      "marking": [
        "Tách 43 thành 40 và 3, giữ nguyên giá trị hàng chục của 4.",
        "Sử dụng 27 × 40 = 1.080 và 27 × 3 = 81, sau đó thêm chúng để nhận 1.161."
      ],
      "check": {
        "accepted": [
          "1161",
          "1.161",
          "1 161",
          "1,161"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Máy lát gạch đang phủ một tầng rộng 12 viên gạch và dài 34 viên gạch, đồng thời có gạch 400 trong xe tải. Sử dụng phép nhân mà bạn có thể biện minh. Quyết định xem chiếc xe tải có đủ chỗ hay không. Giải thích làm thế nào bạn biết câu trả lời là đúng kích cỡ.",
      "whyItTransfers": "Các con số yêu cầu phương pháp hai chữ số, câu hỏi yêu cầu một quyết định thay vì một tích và người học phải chứng minh độ lớn của câu trả lời trong bối cảnh mà một lỗi phải trả giá.",
      "answer": "Sàn cần gạch 408, vì hàng chục 34 là 340 và hai hàng 34 là 68. Xe chở 400 nên ngắn 8 chiếc; ước tính khoảng 400 xác nhận kích thước.",
      "marking": [
        "Nhân 34 với 12, chia 12 thành mười và hai.",
        "Đưa ra 408 và so sánh nó với 400.",
        "Nêu rõ quyết định rằng xe tải ngắn, phù hợp với tích."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tính 46 nhân với 3.",
      "answer": "138, bởi vì bộ ba 40 là 120 và bộ ba 6 là 18.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Không tính toán, 0,7 nhân với 0,8 lớn hơn hay nhỏ hơn 0,7?",
      "answer": "Ít hơn, vì tám phần mười 0,7 là một phần của nó.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hình chữ nhật là các ô 18 rộng và các ô 24 dài. Hãy tính diện tích của nó và giải thích hai tích riêng phần.",
      "answer": "Gạch 432. Tách 24 thành 20 và 4: 18 nhân 20 là 360, 18 nhân 4 là 72; hai tích một phần thêm vào 432.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Phép nhân nối các nhóm bằng nhau. Hình chữ nhật là hình ảnh tự nhiên của nó.",
    "Việc chia một số theo giá trị vị trí sẽ biến một tích cứng thành hai tích dễ dàng.",
    "Chữ số hàng chục đếm hàng chục. Vì vậy, tích riêng phần của nó di chuyển sang trái một cột.",
    "Nhân với một số dưới một sẽ có một phần. Vì vậy tích nhỏ hơn."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi tích một phần được công bố cùng với thừa số nhân tạo ra nó, do đó sự dịch chuyển cột được mô tả thay vì được nhìn thấy."
    },
    {
      "need": "dyslexia",
      "alternative": "Mô hình diện tích được dán nhãn với tất cả bốn tích một phần và phương pháp viết được hiển thị bên cạnh nó với các nhãn phù hợp."
    },
    {
      "need": "motor",
      "alternative": "Bạn có thể nhập từng tích một trên mỗi dòng với việc căn chỉnh cột do trang xử lý, do đó, phương pháp này không bị mất do lỗi khoảng cách."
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
