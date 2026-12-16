import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Tỉ số phần trăm
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "percentages",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: percentages, percentage change and reverse percentages",
    "level": "Key Stage 2 to Key Stage 4",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Thay đổi một phân số, một số thập phân và một tỉ lệ phần trăm thành nhau. Hãy nói tại sao một phần trăm lại là một phần của một trăm.",
      "evidence": "Người học giải thích rằng 85% và 0,85 và 85/100 là cùng một giá trị được viết theo ba cách và cho biết mẫu số được cố định tại 100 để có thể so sánh hai số lượng."
    },
    {
      "statement": "Tìm phần trăm của một lượng. Sử dụng các phần mười phần trăm hoặc một hệ số nhân.",
      "evidence": "Người học tính 15% của 40 thành 6, bằng cách cộng 10% và 5% của 40 hoặc bằng cách nhân 40 với 0,15 và có thể kiểm tra câu trả lời với tỉ lệ 10%."
    },
    {
      "statement": "Sử dụng hệ số nhân để áp dụng thay đổi phần trăm và đảo ngược phần trăm. Hãy cho biết tại sao sự tăng và sự giảm bằng nhau không triệt tiêu.",
      "evidence": "Người học tìm thấy giá ban đầu từ £48 sau 20% dưới dạng £60 bằng cách chia cho 0,8 và nói rằng 20% tăng thì 20% giảm nhân với 1,2 và 0,8 để có 0,96 khi bắt đầu."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions",
      "decimals"
    ],
    "check": [
      {
        "id": "pc1",
        "question": "4 trong ba phần tư cho bạn biết điều gì?",
        "answer": "Rằng toàn bộ được cắt thành bốn phần bằng nhau và mỗi phần là một phần tư.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "pc2",
        "question": "Viết 0,25 dưới dạng phân số ở dạng đơn giản nhất.",
        "answer": "Một phần tư, bởi vì 25 phần trăm đơn giản hóa thành một phần tư.",
        "targets": [
          "decimals"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Hai cửa hàng đều nói tắt 15%. Người ta lấy nó ra khỏi vật phẩm £40. Người còn lại lấy nó ra một vật phẩm £400. Tỉ lệ phần trăm là như nhau. Việc tiết kiệm thì không. Phần trăm không phải là một lượng. Đó là một phần của tổng thể, được tính bằng phần trăm.",
    "why": "Đó là điều làm cho tỉ lệ phần trăm trở nên hữu ích. Một nửa lớp nhỏ và một nửa lớp lớn là những con số khác nhau. Họ là những người có cùng chia sẻ. Để so sánh cổ phiếu, bạn cần một đơn vị chung. phần trăm là đơn vị đó: một phần trăm của toàn bộ. Hãy đọc nó như một sự chia sẻ chứ không phải như một con số. Sau đó, ba nhiệm vụ sẽ trở thành một kỹ năng. Thay đổi biểu mẫu, tìm tỉ lệ phần trăm và áp dụng thay đổi đều sử dụng số nhân."
  },
  "explanation": [
    {
      "heading": "Phần trăm là phần trăm được tính bằng phần trăm",
      "paragraphs": [
        "Những từ phần trăm có nghĩa là trên một trăm. Phần trăm ghi một chia sẻ với mẫu số cố định là một trăm. Vì vậy 15% nêu tên mười lăm phần trăm của tổng thể. Nó khớp với phân số 15/100 và 0,15 thập phân. Ba cách viết một giá trị vẫn là một giá trị. Vì số ở dưới không bao giờ di chuyển nên hai phần trăm so sánh khá công bằng. Mức giảm giá của và điểm kiểm tra đều được tính bằng phần trăm tổng số của chúng. Hàng trăm là đơn vị chung làm cho sự so sánh đó trở nên công bằng. Hai phân số có đáy khác nhau khó so sánh được. Viết cả hai trên 100 đặt chúng trên một nền tảng.",
        "Chia sẻ cũng có thể lớn hơn một phần. Giá có thể tăng 120%, gấp 1,2 lần giá cũ. Tuy nhiên, phần của một lớp không thể vượt qua 100%. Tỉ lệ phần trăm dưới 1 là nhỏ, không phải bằng không. Một nửa phần trăm của 400 là 2, bởi vì 0,005 × 400 = 2. Phân số thay đổi thành tỉ lệ phần trăm theo cách tương tự. Chia tỉ lệ phân số sao cho mẫu số của nó trở thành 100 hoặc nhân với 100. Ba phần tư là 75 phần trăm nên nó là 75%. Điểm kiểm tra của 80% có nghĩa là 80 vượt xa mọi điểm 100 có thể có. Hãy nhớ rằng một tỉ lệ phần trăm luôn tự hoạt động. Cùng một phần của hai tổng thể khác nhau sẽ cho ra hai lượng khác nhau."
      ]
    },
    {
      "heading": "Phần trăm của một lượng là phép nhân",
      "paragraphs": [
        "Để tìm phần trăm của một lượng, hãy biến phần trăm đó thành số thập phân và nhân lên. Mười lăm phần trăm của bốn mươi là 40 × 0,15, mang lại 6. Việc chia tỉ lệ phần trăm cũng có tác dụng và không cần máy tính. Mười phần trăm của bốn mươi là 4. Phần 5% là một nửa của 4, do đó 2. Thêm 4 và 2 để nhận 6. Việc phân chia có hiệu quả vì 15% là 10% cộng với 5%. Sự phân chia đó giả định các phần cộng lại thành tỉ lệ phần trăm đầy đủ. Hệ số nhân 0,15 là mười lăm phần trăm, vì vậy nó thực hiện công việc tương tự.",
        "Phần mười phần trăm của giúp kiểm tra kích thước nhanh chóng. Mười phần trăm là một phần mười số lượng. Vì vậy 15% của 40 phải cao hơn 4 một chút. Sáu lần vượt qua bài kiểm tra đó và 60 không thành công. Việc kiểm tra cũng cho thấy tại sao hai tỉ lệ phần trăm có thể gây hiểu nhầm. Mười lăm phần trăm của lượng lớn có thể đánh bại 40% của lượng nhỏ. Làm tròn số trước, sau đó kiểm tra xem câu trả lời chính xác có vẻ hợp lý hay không. Phép nhân giải quyết sự so sánh. So sánh các số nhân thay vì hai tỉ lệ phần trăm và kết quả lớn hơn sẽ rõ ràng."
      ]
    },
    {
      "heading": "Sự thay đổi của là một số nhân, do đó hãy đảo ngược nó bằng cách chia",
      "paragraphs": [
        "Mức tăng tăng 20% ​​sẽ nhân với 1,2. giảm 20% nhân với 0,8. Hai thay đổi liên tiếp có nghĩa là hai số nhân và bạn nhân chúng lại. tăng sau đó giảm tương đương tạo thành 1,2 × 0,8 = 0,96. Lượng cuối cùng là chín mươi sáu phần trăm của lượng bắt đầu, không phải lượng bắt đầu. Hãy thử bốn mươi pound. Nó tăng lên £48, sau đó giảm xuống £38,40. Nhân hai số nhân giả định mỗi phần trăm tác động lên lượng mới. Tỉ lệ phần trăm thứ hai tác động lên mức giá tăng lên. Vì vậy, hai thay đổi không hủy bỏ. Các câu hỏi về lãi suất và thuế sử dụng cùng một ý tưởng về số nhân.",
        "Các câu hỏi về tỉ lệ phần trăm ngược chạy ngược lại sự thay đổi. Điều đó giả định rằng khoản chiết khấu đã được tính từ giá trước khi áp dụng. Áo khoác có giá £48 sau khi giảm giá 20%. £48 có giá bằng 80% giá trước khi bán. Vì vậy, chia £48 cho 0,8, sẽ được £60. Thêm 20% vào £48 là một lỗi phổ biến. Nó cung cấp £57,60 và giảm giá 20% cho £46,08. Giữ số nhân và chia cho nó để quay trở lại. Sau đó nhân với 1,2 để cộng lại 20%."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.area-model",
      "body": "Lưới trăm vuông. Mười lăm ô vuông được tô màu. Lưới là toàn bộ. Mỗi ô vuông là một phần trăm. Phần tô đậm là phần chia sẻ.",
      "notation": "15% của 40 = 6",
      "caption": "Mười lăm ô vuông trong một trăm là mười lăm phần trăm. Áp dụng cho bốn mươi, mỗi ô vuông có giá trị 0,4. Mười lăm người trong số họ tạo ra 6.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0,
          "max": 40,
          "ticks": [
            {
              "value": 0,
              "label": "0"
            },
            {
              "value": 10,
              "label": "10"
            },
            {
              "value": 20,
              "label": "20"
            },
            {
              "value": 30,
              "label": "30"
            },
            {
              "value": 40,
              "label": "40"
            }
          ],
          "marks": [
            {
              "value": 6,
              "label": "6 = 15% của 40"
            }
          ]
        },
        "caption": "Sáu là mười lăm phần trăm quãng đường từ 0 đến 40. Vậy 6 là 15% của 40. Các vạch chia toàn bộ thành bốn đoạn, mỗi đoạn mười đơn vị. Sáu nằm giữa 0 và 10, nhích qua nửa đoạn một chút. Lưới trăm ô tô cùng tỉ lệ đó."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Chia tỉ lệ phần trăm thành các phần dễ tìm. Không cần máy tính.",
      "notation": "15% của 40 = 10% + 5% = 4 + 2 = 6",
      "caption": "Mười phần trăm là một phần mười số lượng. Năm phần trăm là một nửa số đó. Lộ trình phân chia và hệ số nhân 0,15 đồng ý."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "tăng và giảm bằng nhau là hai số nhân. Nhân chúng cho thấy vì sao chúng không triệt tiêu lẫn nhau.",
      "notation": "40 × 1,2 × 0,8 = 38,40",
      "caption": "Hệ số nhân thứ hai tác động lên mức giá tăng lên chứ không phải vào thời điểm bắt đầu. Họ cùng nhau mang lại cho 0,96 sự khởi đầu chứ không phải 1."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tính 15% của 40.",
      "steps": [
        {
          "move": "Đọc phần trăm dưới dạng chia sẻ. 15% là mười lăm phần trăm, hay 0,15.",
          "why": "Phần trăm là một phân số. Mẫu số của nó được cố định tại 100. Chia cho 100 để viết số thập phân."
        },
        {
          "move": "Nhân lượng đó với phần chia sẻ đó. 40 × 0,15 = 6.",
          "why": "Phần trăm của một lượng là phần chia của lượng đó. Hoạt động là phép nhân, không phải là một quy tắc riêng biệt."
        },
        {
          "move": "Kiểm tra với lộ trình phân chia. 10% của 40 là 4. 5% là 2. Vậy 4 + 2 = 6.",
          "why": "Hai tuyến đường đồng ý. Câu trả lời cũng gần một phần mười phần trăm. Điều đó làm cho nó đáng tin cậy."
        }
      ],
      "answer": "6"
    },
    {
      "id": "w2",
      "prompt": "Áo khoác có giá £48 sau khi giảm giá 20%. Hãy tính giá của nó trước khi giảm giá.",
      "steps": [
        {
          "move": "Đặt tên cho £48 là gì. Sau khi 20% tắt, nó là 80% của giá gốc.",
          "why": "giảm giá hai mươi phần trăm còn lại tám mươi phần trăm. Vì vậy giá nhãn là một phần của bản gốc chứ không phải bản gốc."
        },
        {
          "move": "Viết liên kết dưới dạng số nhân. × 0,8 = 48 gốc.",
          "why": "Phần trăm giảm của là một phép nhân. Điều đó làm cho liên kết có thể đảo ngược bằng cách chia."
        },
        {
          "move": "Chia để đảo ngược nó. 48 ÷ 0,8 = 60. Kiểm tra xem 60 × 0,8 = 48.",
          "why": "Chia cho số nhân sẽ trả về lượng bắt đầu giảm giá. Việc kiểm tra xác nhận giá £60."
        }
      ],
      "answer": "£60"
    },
    {
      "id": "w3",
      "prompt": "Viết 85% dưới dạng số thập phân. Viết nó dưới dạng phân số ở dạng đơn giản nhất. Giải thích tại sao cả ba cái tên đều mô tả cùng một lượng.",
      "steps": [
        {
          "move": "Viết tỉ lệ phần trăm trên một trăm. 85% = 85/100.",
          "why": "Phần trăm có nghĩa là một trăm. Mẫu số là 100 trước khi đơn giản hóa."
        },
        {
          "move": "Chia cho 100 để viết số thập phân. 85/100 = 0,85.",
          "why": "Phép chia cho 100 sẽ dịch mỗi chữ số sang phải hai cột. Những cái 85 trở thành 8 phần mười và 5 phần trăm."
        },
        {
          "move": "Đơn giản hóa bằng cách chia trên và dưới cho 5. 85/100 = 17/20.",
          "why": "Giá trị vẫn giữ nguyên. Số lượng và kích thước bộ phận đều được chia cho 5. 17/20 có cùng chia sẻ với các phần lớn hơn."
        }
      ],
      "answer": "85% = 0,85 = 17/20"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Để tìm giá trước khi giảm giá 20%, hãy thêm 20% vào giá đã giảm. Sau đó £48 trở thành £57,60.",
      "whyItFails": "Hai mươi phần trăm giá chiết khấu đến từ lượng nhỏ hơn. Thêm nó không thể khôi phục lại bản gốc. Giảm giá ban đầu. £48 bằng 80% so với bản gốc đó. Việc thêm 1/5 £48 sẽ đưa ra mức giá sẽ giảm xuống £46,08 chứ không phải £48. Tỉ lệ phần trăm đã được áp dụng cho toàn bộ sai.",
      "correction": "Quyết định lượng nào là toàn bộ. Sau đó chọn thao tác. Đi về phía trước nhân với số nhân. Quay lại chia cho cùng một số nhân. £48 ÷ 0,8 = £60.",
      "contrast": {
        "wrong": "48 + 20% của 48 = £57,60",
        "right": "48 ÷ 0,8 = £60, vì £48 là 80% của bản gốc"
      }
    },
    {
      "id": "m2",
      "belief": "20% tăng theo sau là 20% giảm sẽ đưa giá về mức ban đầu.",
      "whyItFails": "Hai tỉ lệ phần trăm đến từ lượng khác nhau. Mức tăng là hai mươi phần trăm so với ban đầu. Mức giảm là 20% so với giá tăng. Giá đó lớn hơn nên giá giảm sẽ loại bỏ nhiều hơn giá tăng thêm. Là số nhân, 1,2 × 0,8 = 0,96. Vậy là còn lại chín mươi sáu phần trăm thời gian bắt đầu. £40 trở thành £48, sau đó là £38,40.",
      "correction": "Nhân các số nhân. Không thêm hoặc trừ tỉ lệ phần trăm. Chỉ một cặp có tích là 1 mới trả về điểm bắt đầu. 1,2 × 0,8 là 0,96.",
      "contrast": {
        "wrong": "40 → +20% → 48 → −20% → 40",
        "right": "40 × 1,2 × 0,8 = 38,40, vì cú rơi được lấy từ £48"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tính 30% của 80.",
      "hint": "Ba mươi phần trăm là ba lô mười phần trăm, và mười phần trăm là một phần mười.",
      "answer": "24, bởi vì một phần mười của 80 là 8 và ba trong số đó tạo thành 24",
      "feedback": {
        "correct": "Tỉ lệ phần trăm được xây dựng từ phần mười, không cần máy tính và dễ kiểm tra.",
        "incorrect": "Mười phần trăm của 80 là 8, và ba mươi phần trăm là ba trong số đó, vì vậy câu trả lời là hai mươi bốn."
      }
    },
    {
      "id": "p2",
      "prompt": "Tăng 250 lên 12%.",
      "hint": "Sự gia tăng giữ nguyên toàn bộ và thêm phần chia sẻ, do đó số nhân lớn hơn một.",
      "answer": "280, bởi vì 250 × 1,12 = 280",
      "feedback": {
        "correct": "Mức tăng được viết dưới dạng số nhân trên một, vì vậy lượng ban đầu được giữ nguyên.",
        "incorrect": "Mười hai phần trăm của 250 là 30, và việc thêm nó vào 250 sẽ mang lại 280; hệ số nhân 1,12 thực hiện cả hai bước cùng một lúc."
      }
    },
    {
      "id": "p3",
      "prompt": "Sau khi giảm giá 25%, một chiếc áo khoác có giá £36. Tính giá trước khi giảm giá.",
      "hint": "Quyết định phần nào của £36 ban đầu đại diện trước khi chia.",
      "answer": "£48, vì £36 là 75% của bản gốc và 36 ÷ 0,75 = 48",
      "feedback": {
        "correct": "Giá chiết khấu được coi như một phần của giá ban đầu, do đó việc phân chia đã đảo ngược sự thay đổi.",
        "incorrect": "Một phần tư còn lại ba phần tư, vì vậy £36 bằng 75% so với ban đầu và 36 chia cho 0,75 là 48."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tính 18% của 50.",
      "modelAnswer": "9",
      "marking": [
        "Nhân với 0,18 hoặc xây dựng lượng từ 10% và 8% thay vì cộng phần trăm vào lượng.",
        "Cho kết quả là 9."
      ],
      "check": {
        "accepted": [
          "9"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Học sinh nói rằng một vật phẩm £40 được 20% nâng lên và sau đó được 20% giảm xuống sẽ quay trở lại £40. Giải thích điều gì thực sự xảy ra và tại sao hai tỉ lệ phần trăm đó không triệt tiêu nhau.",
      "modelAnswer": "Sự gia tăng đưa giá lên £48, bởi vì 40 × 1,2 = 48. £48 giảm 20%, không phải £40, nên nó loại bỏ £9,60 và để lại £38,40. Viết dưới dạng số nhân, hai thay đổi là 1,2 và 0,8, tích của chúng là 0,96: chín mươi sáu phần trăm giá khởi điểm, không phải một trăm. Tỉ lệ phần trăm bằng nhau nhưng chúng được lấy từ các tổng thể khác nhau, đó là lý do tại sao chỉ có tích của họ mới có thể cho bạn biết kết quả.",
      "marking": [
        "Cung cấp £38,40 với £48 trung gian.",
        "Nói rằng sự sụt giảm được lấy từ giá tăng.",
        "Sử dụng các bội số 1,2 và 0,8 và tích 0,96 của chúng."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Viết 85% dưới dạng số thập phân và phân số ở dạng đơn giản nhất. Giải thích tại sao ba hình thức có cùng giá trị.",
      "modelAnswer": "85% = 85/100 = 0,85 = 17/20. Dạng phần trăm đếm phần trăm, số thập phân ghi cùng một phần trăm về giá trị vị trí và 17/20 có cùng tỉ lệ với cả số lượng và kích thước phần chia cho năm. Cả ba đều không thay đổi số lượng.",
      "marking": [
        "Cung cấp 0,85.",
        "Đơn giản hóa 85/100 thành 17/20 bằng cách chia cả hai phần cho 5.",
        "Giải thích rằng các hình thức khác nhau về ký hiệu chứ không phải về giá trị."
      ]
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Sau khi giảm giá 15%, một chiếc xe đạp có giá £68. Tính giá trước khi giảm giá.",
      "modelAnswer": "£80",
      "marking": [
        "Nhận dạng £68 là 85% của bản gốc, không phải 100% trừ £68.",
        "Chia cho 0,85: 68 ÷ 0,85 = 80.",
        "Kiểm tra xem 80 × 0,85 = 68."
      ],
      "check": {
        "accepted": [
          "80",
          "£80",
          "80 pounds"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Cửa hàng A giảm giá 15% và sau đó giảm thêm 10% với mức giá đã giảm. Cửa hàng B cung cấp một khoản giảm giá 25% duy nhất. Học sinh nói rằng hai cửa hàng giống nhau vì 15 + 10 = 25. Quyết định cái nào rẻ hơn và giải thích bằng cách sử dụng hệ số nhân.",
      "whyItTransfers": "Người học phải nhận ra rằng các lần giảm giá liên tiếp sẽ nhân lên chứ không phải cộng, sau đó so sánh hai tổng số nhân của một mức giá không bao giờ được nêu tên. Không có gì trong số học cho thấy việc đọc đã được thực hiện hay chưa, đó chính xác là điều khiến nó trở thành một nhiệm vụ chuyển giao.",
      "answer": "Cửa hàng B rẻ hơn. Mua A nhân với 0,85 rồi đến 0,9, mang lại 0,765, tức là 23,5% giảm giá; Cửa hàng B nhân với 0,75, giảm giá 25%. Khoản giảm giá thứ hai trong Shop A được lấy từ mức giá đã giảm, do đó, mười phần trăm chỉ loại bỏ ít hơn mười phần trăm so với giá ban đầu và không thể thêm hai mức giảm giá.",
      "marking": [
        "Nhân các mức giảm giá liên tiếp, 0,85 × 0,9 = 0,765.",
        "So sánh 0,765 với 0,75 và đặt tên Cửa hàng B là rẻ hơn.",
        "Giải thích rằng khoản giảm giá thứ hai áp dụng cho lượng nhỏ hơn nên phần trăm thay đổi không được cộng thêm."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Viết 45% dưới dạng số thập phân và phân số ở dạng đơn giản nhất.",
      "answer": "0,45 và chín phần hai mươi, vì 45 phần trăm rút gọn thành năm.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tính 12,5% của 80.",
      "answer": "10, vì 12,5% là một phần tám và một phần tám của 80 là 10.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tăng 80 lên 15% và giải thích hệ số nhân bạn đã sử dụng.",
      "answer": "92. 15% tăng để lại 115% của bản gốc, do đó hệ số nhân là 1,15; 80 nhân 1,15 là 92. Việc thêm 15% của 80, tức là 12, cũng cho kết quả tương tự.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Phần trăm là một phần chia sẻ. Kích thước bộ phận của nó được cố định ở mức một phần trăm của tổng thể. Mẫu số luôn là 100.",
    "Phần trăm của một lượng được nhân với phần chia đó. Chia thành các phần 10% giúp kiểm tra nhanh mà không cần máy tính.",
    "Phần trăm thay đổi của là một hệ số nhân. 1,2 để tăng 20%. 0,8 để giảm 20%.",
    "Để đảo ngược một thay đổi, hãy chia cho số nhân. Những thay đổi liên tiếp nhân lên. Họ không thêm."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi phần trăm được đọc dưới dạng một phần của một tổng thể được đặt tên, vì vậy lượng và tổng thể được nghe cùng nhau chứ không phải là một con số trần có dấu sau nó."
    },
    {
      "need": "dyslexia",
      "alternative": "Hệ số nhân cho mỗi thay đổi được viết trên một dòng riêng trước khi tính toán, do đó tỉ lệ phần trăm và phép nhân không bao giờ gộp thành một biểu thức."
    },
    {
      "need": "motor",
      "alternative": "Các câu trả lời được nhập dưới dạng một giá trị với các đơn vị đã được cung cấp, do đó không cần phải nhập ký hiệu tiền tệ hoặc ký hiệu phần trăm."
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
