import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Ước, bội và số nguyên tố
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "factors-primes",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: prime numbers, factors, multiples, common factors, common multiples, ƯCLN, BCNN and prime factorisation",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Quyết định xem một số là thừa số hay bội số. Tìm tất cả các cặp thừa số của một số nguyên.",
      "evidence": "Người học liệt kê 1 × 36, 2 × 18, 3 × 12, 4 × 9 và 6 × 6 cho 36 và giải thích rằng 36 là bội số của 6 trong khi 6 là ước của 36."
    },
    {
      "statement": "Viết một số nguyên dưới dạng tích của các thừa số nguyên tố. Sử dụng ký hiệu số mũ để lặp lại.",
      "evidence": "Người học chia 36 thành 2 × 2 × 3 × 3 và viết tích tương tự như 2² × 3², nói rằng mọi thừa số còn lại đều là số nguyên tố."
    },
    {
      "statement": "Tìm ước chung lớn nhất (ƯCLN) và bội số chung nhỏ nhất (BCNN) từ thừa số nguyên tố.",
      "evidence": "Người học sử dụng 24 = 2³ × 3 và 36 = 2² × 3² để lấy ƯCLN = 2² × 3 = 12 và BCNN = 2³ × 3² = 72 và giải thích lũy thừa nào được chọn trong từng trường hợp."
    },
    {
      "statement": "Giải thích tại sao một số lớn hơn 1 chỉ có một thừa số nguyên tố. Thứ tự có thể thay đổi, và không có gì khác.",
      "evidence": "Người học nói rằng việc chia một hợp số thành các thừa số nhỏ hơn phải dừng lại ở các số nguyên tố, và hai tích số nguyên tố khác nhau cho cùng một số sẽ mâu thuẫn với thực tế là một số nguyên tố không thể được xây dựng từ các số nguyên tố khác."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "multiplication",
      "division"
    ],
    "check": [
      {
        "id": "f1",
        "question": "7 × 8 có nghĩa là gì và câu trả lời là gì?",
        "answer": "Bảy nhóm tám, hay tám nhóm bảy; cả hai đều cho 56.",
        "targets": [
          "multiplication"
        ]
      },
      {
        "id": "f2",
        "question": "56 ÷ 7 trả lời câu hỏi nào?",
        "answer": "Có bao nhiêu nhóm 7 phù hợp với 56, đó là 8; nó cũng chia 56 thành 7 với các phần bằng nhau của 8.",
        "targets": [
          "division"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một máy lát có 36 ô vuông. Cô ấy muốn xếp chúng thành một hình chữ nhật không có khoảng trống. Cô ấy có thể xếp 1 hàng 36 ô. Cô ấy có thể xếp 2 hàng, mỗi hàng 18 ô. Cô ấy cũng có thể xếp 3 hàng 12 ô, 4 hàng 9 ô hoặc 6 hàng 6 ô. Cùng 36 ô đó cho ra các hình chữ nhật khác nhau. Mỗi cách là một cặp thừa số. Số ô không hề thay đổi.",
    "why": "Thừa số và bội số là hai hướng của một phép nhân. 6 × 6 = 36. Vậy 6 là ước của 36. Và 36 là bội số của 6. Khi bạn nhìn thấy cả hai hướng, ƯCLN và BCNN không phải là những quy tắc mới. Họ hỏi hai số có chung thừa số nguyên tố nào. Và những số nguyên tố nào là cần thiết để xây dựng cả hai."
  },
  "explanation": [
    {
      "heading": "Ước chia, bội số được tạo bằng cách nhân",
      "paragraphs": [
        "Ước của một số nguyên chia nó một cách chính xác. Không có phần còn lại. Các ước của 36 là 1, 2, 3, 4, 6, 9, 12, 18 và 36. Họ đi theo cặp. Thực tế chia và thực tế nhân mô tả cùng một liên kết. 4 × 9 = 36, vậy 4 và 9 đều là ước. Bắt đầu với 1 × 36. Sau đó là 2 × 18. Sau đó là 3 × 12, 4 × 9 và 6 × 6. Cặp 6 × 6 xuất hiện một lần. Cả hai ước đều có cùng số lượng.",
        "bội số của 6 bằng 6 nhân với một số nguyên. Các bội số là 6, 12, 18, 24, 30, v.v., mãi mãi. 36 là bội số của 6, vì 6 × 6 = 36. Và 6 là một ước của 36. Hai từ này không giống nhau. Số chỉ là thừa số của 36 nếu nó chia chính xác 36. Nó chỉ là bội số của 6 nếu 6 chia chính xác. Vậy '9 có phải là bội số của 36 không?' là một câu hỏi khác Câu trả lời cho câu trả lời đó là sai. '9 có phải là một ước của 36 không?' là đúng.",
        "Mọi số nguyên lớn hơn 1 đều có ít nhất hai ước. Chúng là 1 và chính con số đó. Số nguyên tố có đúng hai thừa số đó. Nó không có người khác. 2, 3, 5, 7, 11 và 13 là số nguyên tố. 1 không phải là số nguyên tố vì nó chỉ có một thừa số. 4 không phải là số nguyên tố, vì 2 × 2 = 4 bổ sung thêm ước thứ ba. 9 không phải là số nguyên tố, vì 3 × 3 = 9. Số có nhiều hơn hai thừa số là hợp số. Số 2 là số nguyên tố chẵn duy nhất. Mọi số chẵn khác đều chia hết cho 2."
      ]
    },
    {
      "heading": "Thừa số nguyên tố chia một số thành số nguyên tố",
      "paragraphs": [
        "Cây ước bắt đầu bằng số. Bạn chia nó thành bất kỳ cặp ước nào. Sau đó, bạn chia từng thừa số hợp số một lần nữa. Bạn dừng lại khi chỉ còn lại số nguyên tố. Đối với 36: chia thành 4 × 9. Tách 4 thành 2 × 2. Tách 9 thành 3 × 3. Các lá là 2, 2, 3 và 3. Vậy 36 = 2 × 2 × 3 × 3. khác nhau lần chia đầu tiên cho ra những lá giống nhau. Hãy thử 6 × 6. 6 = 2 × 3. Hai bản sao cho 2 × 3 × 2 × 3. Thứ tự thay đổi. Các số nguyên tố thì không.",
        "Ký hiệu số mũ đếm các ước lặp lại. 2 × 2 × 3 × 3 = 2² × 3². Số mũ không phải là vật trang trí. Nó không phải là một con số khác. Đó là một cách ngắn gọn để viết một phép nhân lặp đi lặp lại. Đó là ý tưởng tương tự như 4³, có nghĩa là 4 × 4 × 4. Việc phân tích thành thừa số nguyên tố chỉ hoàn tất khi mọi thừa số nguyên tố đều là số nguyên tố. 2 × 2 × 9 chưa hoàn thành, vì 9 là hợp số. 3 × 12 chưa hoàn thành, vì 12 là hợp số.",
        "Tính duy nhất là động cơ yên tĩnh của chủ đề này. Giả sử 36 có hai bộ số nguyên tố thực sự khác nhau. Chia các số nguyên tố mà các bộ có chung. Bạn sẽ có hai tích khác nhau có cùng một số. Và không có số nguyên tố nào còn lại chung. Điều đó là không thể, bởi vì một số nguyên tố không thể chia thành các số nguyên tố khác. Vì vậy, một cây thừa số có thể bắt đầu bằng nhiều cách. Nó luôn kết thúc với cùng số nguyên tố. Đó cũng là lý do tại sao bạn có thể đọc ƯCLN và BCNN từ các thừa số nguyên tố một lần. Bạn không cần phải liệt kê mọi ước."
      ]
    },
    {
      "heading": "ƯCLN lấy số nguyên tố chung, BCNN lấy lũy thừa cao nhất",
      "paragraphs": [
        "Viết cả hai số dưới dạng tích nguyên tố. Xếp hàng các số nguyên tố. Lấy 24 và 36. Với 24: 2 × 2 × 2 × 3 = 2³ × 3. Với 36: 2 × 2 × 3 × 3 = 2² × 3². Thừa số chung chỉ có thể sử dụng các số nguyên tố trong cả hai danh sách. Nó không thể sử dụng nhiều bản sao hơn số có ít hơn. Các số nguyên tố chung là hai số 2 và một 3. Vậy thừa số chung cao nhất (ƯCLN) là 2² × 3 = 12. ƯCLN là số lớn nhất chia hết cả 24 và 36.",
        "Bội chung phải chứa đủ số nguyên tố để tạo nên mỗi số. Để xây dựng 24, bạn cần ba số 2 và một 3. Để xây dựng 36, bạn cần hai số 2 và hai số 3. Lấy lũy thừa cao nhất của mỗi số nguyên tố. Điều đó mang lại 2³ × 3² = 8 × 9 = 72. Đó là bội số chung thấp nhất (BCNN). BCNN là số nhỏ nhất mà cả 24 và 36 chia thành. Tích 24 × 36 = 864 cũng là bội số chung. Nhưng nó có thêm bản sao của các số nguyên tố được chia sẻ. Vì vậy, nó không phải là thấp nhất.",
        "Đối với hai số, ƯCLN × BCNN = là tích của các số đó. Đây 12 × 72 = 864 = 24 × 36. Đẳng thức đó là một phép kiểm tra. Nó không phải là một phương pháp để ghi nhớ. Nó hoạt động vì ƯCLN giữ các số nguyên tố được chia sẻ. BCNN giữ mọi số nguyên tố ở lũy thừa cao nhất. Giữa chúng, mỗi số nguyên tố được tính thường xuyên khi nó xuất hiện. Đẳng thức không hoạt động cho ba số. Đó là lý do tại sao phương pháp thừa số nguyên tố là phương pháp đáng tin cậy."
      ]
    },
    {
      "heading": "Ngữ cảnh cho biết câu hỏi thừa số hoặc câu hỏi nhiều thừa số",
      "paragraphs": [
        "Đóng gói các hộp giống hệt nhau từ hai số lượng là một câu hỏi về ước. Số trong mỗi ô phải chia cả hai lượng. 'Tốt nhất có thể' yêu cầu ƯCLN. Hai sự kiện lặp lại và gặp lại là một câu hỏi trắc nghiệm. Thời gian chờ phải là bội số của cả hai khoảng thời gian. 'Tiếp theo cùng nhau' yêu cầu BCNN. Số học có thể giống nhau. Quyết định là khái niệm.",
        "Việc kiểm tra luôn giống nhau. Câu trả lời ƯCLN phải chia cả hai số. Nó cũng không được lớn hơn. Câu trả lời BCNN ít nhất phải lớn bằng cả hai. Và cả hai số phải chia nó. Một người học viết 864 cho BCNN của 24 và 36. Đó là bội số chung, không phải là số thấp nhất. Một người khác viết 6 cho ƯCLN. Đó là ước chung chứ không phải cao nhất. Những từ 'cao nhất' và 'thấp nhất' có tác dụng thực sự. Một câu trả lời chỉ đáp ứng được điều kiện yếu hơn vẫn chưa kết thúc."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Các cặp thừa số của 36, được viết dưới dạng phép nhân. Mỗi cặp chia 36 không có phần dư.",
      "notation": "1 × 36 = 36\n2 × 18 = 36\n3 × 12 = 36\n4 × 9 = 36\n6 × 6 = 36",
      "caption": "Các cặp dừng ở 6 × 6. Ước tiếp theo sau 6 sẽ lặp lại một cặp. 6 là căn bậc hai của 36. Đó là lý do vì sao cặp hình vuông xuất hiện một lần.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0,
          "max": 12,
          "ticks": [
            {
              "value": 0,
              "label": "0"
            },
            {
              "value": 12,
              "label": "12"
            }
          ],
          "marks": [
            {
              "value": 3,
              "label": "3"
            },
            {
              "value": 6,
              "label": "6"
            },
            {
              "value": 9,
              "label": "9"
            },
            {
              "value": 12,
              "label": "12"
            }
          ]
        },
        "caption": "Các bội của 3 là 3, 6, 9 và 12; trong đó 6 và 12 cũng là bội của 2."
      }
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Gạch hình chữ nhật 4 rộng và gạch 9 cao sử dụng gạch 36. Xoay nó tròn và nó rộng 9 và cao 4. Đó là cặp ước tương tự theo thứ tự khác.",
      "notation": "4 × 9 = 36",
      "caption": "Diện tích bằng tích của độ dài hai cạnh. Mỗi cặp thừa số của 36 là một hình chữ nhật có các cạnh đó. Vì vậy, 'cặp thừa số' là về hình dạng cũng như số học."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Cây ước cho 36. Tách 36 thành 4 × 9. Tách 4 thành 2 × 2. Tách 9 thành 3 × 3. Các lá được khoanh tròn theo cách viết.",
      "notation": "36 = 4 × 9\n4 = 2 × 2\n9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²",
      "caption": "Cây thừa số kết thúc khi mọi lá đều nguyên tố. Thay vào đó hãy bắt đầu với 6 × 6. Bốn lá đều giống nhau. 6 = 2 × 3."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "Các bội số của 6 và bội số của 8, được đánh dấu từ 0. Số đầu tiên trong cả hai danh sách là 24. Vậy 24 là bội chung nhỏ nhất.",
      "notation": "6: 6, 12, 18, 24, 30, ...\n8: 8, 16, 24, 32, ...\nBCNN(6, 8) = 24",
      "caption": "bội số chung là số mà cả hai danh sách đều đạt tới. Nơi thấp nhất là điểm gặp gỡ đầu tiên. Tích 48 cũng phổ biến nhưng không phải là thấp nhất."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Viết 36 dưới dạng tích các thừa số nguyên tố của nó rồi ở dạng lũy thừa.",
      "steps": [
        {
          "move": "Tách 36 thành cặp thừa số: 4 × 9.",
          "why": "Bất kỳ cặp ước nào cũng là sự khởi đầu hợp lệ. Phương pháp này không cần sự phân chia thông minh nhất."
        },
        {
          "move": "Tách 4 thành 2 × 2. Tách 9 thành 3 × 3.",
          "why": "4 và 9 là hợp số. Mỗi cái phải được phá vỡ thêm. 2 và 3 là số nguyên tố nên không thể tách được."
        },
        {
          "move": "Gom các lá nguyên tố: 2 × 2 × 3 × 3. Vậy 36 = 2² × 3².",
          "why": "Số mũ đếm số lần mỗi số nguyên tố xuất hiện. Có hai số 2 và hai số 3. Vậy cả hai số mũ đều là 2."
        }
      ],
      "answer": "36 = 2 × 2 × 3 × 3 = 2² × 3²"
    },
    {
      "id": "w2",
      "prompt": "Tìm ƯCLN và BCNN của 24 và 36.",
      "steps": [
        {
          "move": "Viết cả hai dưới dạng tích các thừa số nguyên tố. 24 = 2³ × 3. Và 36 = 2² × 3².",
          "why": "Thừa số nguyên tố là một ngôn ngữ phổ biến. Trong đó, hai số có thể được so sánh."
        },
        {
          "move": "Đối với ƯCLN, lấy các số nguyên tố chung ở lũy thừa thấp hơn. Điều đó mang lại 2² × 3 = 12.",
          "why": "Ước chung không thể sử dụng số nguyên tố bị thiếu trong một số. Nó không thể sử dụng nhiều bản sao hơn số có ít hơn. Lũy thừa thấp hơn là lượng chia sẻ lớn nhất."
        },
        {
          "move": "Đối với BCNN, hãy lấy mọi số nguyên tố ở lũy thừa cao nhất. Điều đó mang lại 2³ × 3² = 8 × 9 = 72.",
          "why": "Bội chung phải chứa đủ số nguyên tố để tạo nên mỗi số. Lũy thừa cao nhất của mỗi số nguyên tố chính xác là những gì cần thiết."
        },
        {
          "move": "Kiểm tra: 12 × 72 = 864 = 24 × 36.",
          "why": "Đối với hai số, ƯCLN nhân BCNN bằng tích. Kiểm tra bắt sai nguồn trước khi bạn sử dụng câu trả lời."
        }
      ],
      "answer": "ƯCLN = 12; BCNN = 72"
    },
    {
      "id": "w3",
      "prompt": "Tại 09:00, hai chiếc chuông cùng vang lên. Một chiếc đổ chuông mỗi phút 18 và chiếc còn lại đổ chuông mỗi phút 24. Lần tiếp theo họ gọi điện cho nhau là khi nào?",
      "steps": [
        {
          "move": "Thời gian chờ phải là bội số của cả 18 và 24.",
          "why": "Chuông đầu tiên reo theo bội số của 18 sau chín phút. Chuông thứ hai đổ chuông ở bội số của 24. Họ chỉ gặp nhau ở một con số mà cả hai danh sách đều đạt được."
        },
        {
          "move": "Tìm BCNN(18, 24). 18 = 2 × 3² và 24 = 2³ × 3. Vậy BCNN là 2³ × 3² = 72.",
          "why": "Lũy thừa cao nhất của 2 là 2³. Lũy thừa cao nhất của 3 là 3². Lũy thừa thấp hơn sẽ không xây dựng một trong những con số."
        },
        {
          "move": "Thêm số phút 72 vào 09:00. Lần tiếp theo là 10:12.",
          "why": "BCNN chỉ chờ trong vài phút. Đây không phải là thời gian trên đồng hồ. Phút 60 đưa đồng hồ về 10:00. Các phút 12 khác đưa nó tới 10:12."
        }
      ],
      "answer": "10:12"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "1 là số nguyên tố vì nó không có ước số nào khác ngoài 1 và chính nó.",
      "whyItFails": "Số nguyên tố có đúng hai thừa số khác nhau. Chúng là 1 và chính con số đó. Đối với 1, đó là những ước tương tự. Vậy 1 có một thừa số chứ không phải hai. Việc coi 1 là số nguyên tố cũng phá vỡ tính duy nhất. 36 khi đó có thể là 2² × 3². Hoặc 1 × 2² × 3². Hoặc 1 × 1 × 2² × 3². Việc phân tích nhân tử sẽ không còn là duy nhất nữa.",
      "correction": "Các số nguyên tố bắt đầu tại 2. Số nguyên tố có đúng hai thừa số khác nhau, 1 và chính nó. 1 không phải là số nguyên tố và cũng không phải hợp số. Nó là đơn vị.",
      "contrast": {
        "wrong": "1 là số nguyên tố vì không có gì khác có thể chia nó",
        "right": "2, 3, 5, 7, 11, ... là số nguyên tố; 1 không phải là số nguyên tố"
      }
    },
    {
      "id": "m2",
      "belief": "9 là bội số của 36 vì 36 lớn hơn 9.",
      "whyItFails": "Nhỏ hơn không làm cho một số trở thành bội số. bội số của 36 bằng 36 nhân với một số nguyên. Đó là 36, 72, 108, v.v. Tất cả chúng ít nhất là 36. 9 là một ước của 36, bởi vì 9 × 4 = 36. Liên kết có một hướng. Đảo ngược nó biến một câu lệnh thừa số đúng thành một câu lệnh nhân sai.",
      "correction": "Hỏi số nào được nhân. 9 × 4 = 36 biến 9 trở thành một ước của 36. Và 36 là bội số của 9. bội số của 36 phải bằng 36 nhân với một số nguyên.",
      "contrast": {
        "wrong": "9 là bội số của 36",
        "right": "9 là ước của 36; 36 là bội số của 9"
      }
    },
    {
      "id": "m3",
      "belief": "ƯCLN của 24 và 36 là 6 vì 6 là thừa số chung.",
      "whyItFails": "6 chia cả hai số. Vì vậy, nó là một ước chung. Nhưng câu hỏi yêu cầu ước số chung cao nhất. 12 cũng chia cả hai: 24 ÷ 12 = 2 và 36 ÷ 12 = 3. Và 12 lớn hơn 6. Vì vậy 6 không thể là cao nhất. Dừng lại ở thừa số chung đầu tiên là việc tìm kiếm chưa kết thúc.",
      "correction": "Sử dụng các thừa số nguyên tố: 24 = 2³ × 3 và 36 = 2² × 3². Lấy các số nguyên tố chung ở lũy thừa thấp hơn của chúng. Điều đó mang lại 2² × 3 = 12. Kiểm tra xem 12 có chia cả hai không. Và kiểm tra xem không tồn tại ước chung nào lớn hơn.",
      "contrast": {
        "wrong": "ƯCLN(24, 36) = 6 vì cả hai đều chẵn và chia hết cho 6",
        "right": "ƯCLN(24, 36) = 12 = 2² × 3"
      }
    },
    {
      "id": "m4",
      "belief": "BCNN của 24 và 36 là 864 vì 24 × 36 = 864.",
      "whyItFails": "864 là bội chung. Cả 24 và 36 đều chia nó. Nhưng nó không phải là thấp nhất. Tích luôn có thêm bản sao của các số nguyên tố chia sẻ. Ở đây 24 × 36 tính 2² × 3 được chia sẻ hai lần. BCNN chỉ cần mỗi số nguyên tố ở mức lũy thừa cao nhất.",
      "correction": "Tận dụng lũy thừa cao nhất của mọi thừa số nguyên tố: 2³ × 3² = 72. Kiểm tra xem 72 ÷ 24 = 3 và 72 ÷ 36 = 2. Tích là giới hạn trên. Đó không phải là câu trả lời cho 'thấp nhất'.",
      "contrast": {
        "wrong": "BCNN(24, 36) = 24 × 36 = 864",
        "right": "BCNN(24, 36) = 2³ × 3² = 72"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Liệt kê tất cả các cặp thừa số của 40.",
      "hint": "Bắt đầu với 1 × 40 và tăng dần lên. Dừng lại khi ước bạn đang kiểm tra sẽ lặp lại một cặp mà bạn đã có.",
      "answer": "1 × 40, 2 × 20, 4 × 10 và 5 × 8. Ứng cử viên tiếp theo là 8, sẽ lặp lại 5 × 8.",
      "feedback": {
        "correct": "Các cặp đã hoàn tất và việc tìm kiếm dừng lại ở ranh giới căn bậc hai, nơi các cặp bắt đầu lặp lại.",
        "incorrect": "Kiểm tra từng số nguyên từ 1 trở lên: 1 × 40, 2 × 20, 3 không chia 40, 4 × 10, 5 × 8, và 6, 7 không chia 40. Cặp 8 × 5 lặp lại 5 × 8, vậy là danh sách đã hoàn tất."
      }
    },
    {
      "id": "p2",
      "prompt": "Viết 60 dưới dạng tích các thừa số nguyên tố của nó dưới dạng lũy thừa.",
      "hint": "Bắt đầu với 6 × 10, sau đó chia cả hai thừa số thành số nguyên tố.",
      "answer": "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5",
      "feedback": {
        "correct": "Mọi thừa số còn lại đều là số nguyên tố và 2 lặp lại được viết bằng một số mũ.",
        "incorrect": "6 × 10 = (2 × 3) × (2 × 5) = 2 × 2 × 3 × 5. Hai 2s tạo thành 2², 3 và 5 mỗi cái xuất hiện một lần, vì vậy 60 = 2² × 3 × 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Tìm ƯCLN và BCNN của 18 và 30.",
      "hint": "18 = 2 × 3² và 30 = 2 × 3 × 5. Đối với ƯCLN lấy các số nguyên tố chung ở lũy thừa thấp hơn; đối với BCNN lấy mọi số nguyên tố ở lũy thừa cao nhất.",
      "answer": "ƯCLN = 6; BCNN = 90",
      "feedback": {
        "correct": "ƯCLN sử dụng 2 × 3 và BCNN sử dụng 2 × 3² × 5; cả hai séc đều chia chính xác.",
        "incorrect": "Các số nguyên tố chung là một 2 và một 3, do đó ƯCLN = 6. BCNN cần lũy thừa cao nhất trong mọi tích các thừa số nguyên tố: 2 × 3² × 5 = 90. Kiểm tra 90 ÷ 18 = 5 và 90 ÷ 30 = 3."
      }
    },
    {
      "id": "p4",
      "prompt": "Giáo viên có thước 24 và bút chì 36. Chúng được chia thành các gói giống hệt nhau và không còn vật phẩm nào, mỗi gói chỉ chứa một loại vật phẩm và mỗi gói có cùng số lượng vật phẩm. Số lượng vật phẩm lớn nhất trong mỗi gói là bao nhiêu?",
      "hint": "Số trong mỗi gói phải chia cả 24 và 36. 'Vĩ đại nhất' có nghĩa là ƯCLN.",
      "answer": "Các vật phẩm 12 trên mỗi gói, vì ƯCLN(24, 36) = 12; tạo các gói thước kẻ 2 và các gói bút chì 3.",
      "feedback": {
        "correct": "Ngữ cảnh được đọc dưới dạng câu hỏi về ước chung và ước CAO NHẤT đã được chọn chứ không chỉ đơn thuần là bất kỳ ước chung nào.",
        "incorrect": "Kích thước gói phải chia 24 và 36 nên là ước chung. Thừa số chung lớn nhất là 12: 24 ÷ 12 = 2 và 36 ÷ 12 = 3, không có phần dư. 6 là ước chung nhưng không phải là ước lớn nhất nên không sử dụng gói lớn nhất có thể."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Viết 36 dưới dạng tích các thừa số nguyên tố của nó. Không sử dụng ký hiệu số mũ.",
      "modelAnswer": "2 × 2 × 3 × 3",
      "marking": [
        "Cả bốn ước đều là số nguyên tố; không còn thừa số hợp số nào.",
        "Bốn ước nhân lên thành 36. Cả hai điều kiện đều được yêu cầu cho dấu đơn."
      ],
      "check": {
        "accepted": [
          "2 × 2 × 3 × 3",
          "2*2*3*3",
          "2 x 2 x 3 x 3",
          "2x2x3x3",
          "2, 2, 3, 3"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Viết 36 dưới dạng tích các thừa số nguyên tố của nó. Sử dụng biểu mẫu số mũ, với số mũ nâng cao để lặp lại.",
      "modelAnswer": "2² × 3²",
      "marking": [
        "Ghi hai số 2 lặp lại và hai số 3 lặp lại bằng cách sử dụng các số mũ, không phải dưới dạng bốn thừa số riêng biệt.",
        "Biểu thức chính xác là 2² × 3² và vẫn bằng 36. Cả hai điều kiện đều được yêu cầu cho dấu đơn."
      ],
      "check": {
        "accepted": [
          "2^2 × 3^2",
          "2^2*3^2",
          "2^2 x 3^2",
          "2^2x3^2",
          "2² × 3²",
          "2²*3²",
          "2²x3²"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Hoàn thành bảng với một câu trả lời đúng ở mỗi hàng.",
      "modelAnswer": "Ước của 36 lớn hơn 10: 12 (18 và 36 cũng đúng). bội số của 7 giữa 20 và 30: 21 (28 cũng đúng).",
      "marking": [
        "Chọn một số chia 36 một cách chính xác và lớn hơn 10 (dấu 1).",
        "Chọn một số bằng 7 nhân với một số nguyên và nằm giữa 20 và 30 (dấu 1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Viết ước của 36 lớn hơn 10.",
            "marks": 1,
            "answer": 0,
            "response": "table",
            "table": {
              "columns": [
                "Câu trả lời của bạn"
              ],
              "rows": [
                {
                  "label": "ước của 36 lớn hơn 10",
                  "cells": [
                    {
                      "answer": 12,
                      "accepted": [
                        "18",
                        "36"
                      ]
                    }
                  ]
                }
              ]
            },
            "explanation": "Ước của 36 phải chia chính xác: 12 × 3 = 36, 18 × 2 = 36 và 36 × 1 = 36, vì vậy 12, 18 hoặc 36 đều hoạt động. 9 thấp hơn 10 và 8 không chia 36 chính xác vì 36 ÷ 8 để lại phần còn lại của 4."
          },
          {
            "id": "b",
            "prompt": "Viết bội số của 7 nằm giữa 20 và 30.",
            "marks": 1,
            "answer": 0,
            "response": "table",
            "table": {
              "columns": [
                "Câu trả lời của bạn"
              ],
              "rows": [
                {
                  "label": "bội của 7 nằm giữa 20 và 30",
                  "cells": [
                    {
                      "answer": 21,
                      "accepted": [
                        "28"
                      ]
                    }
                  ]
                }
              ]
            },
            "explanation": "bội số của 7 là 7 nhân với một số nguyên: 7, 14, 21, 28, 35,... Giữa 20 và 30 chỉ có bội số là 21 (7 × 3) và 28 (7 × 4). 24 không phải là bội số của 7 và 14 thấp hơn 20."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Viết các ước chung của 9 và 12.",
      "modelAnswer": "1 và 3",
      "marking": [
        "Cung cấp cả 1 và 3.",
        "Không bao gồm bất kỳ số nào không chia hết 9 hoặc 12; cả hai điều kiện đều được yêu cầu cho một nhãn hiệu."
      ],
      "check": {
        "accepted": [
          "1 and 3",
          "1, 3",
          "1,3",
          "1.3",
          "3 and 1",
          "1 and 3 only"
        ]
      }
    },
    {
      "id": "a5",
      "kind": "structured",
      "prompt": "Với các số 9 và 12, hãy tính ƯCLN và BCNN.",
      "modelAnswer": "ƯCLN = 3 và BCNN = 36, vì 3 là thừa số chia sẻ lớn nhất và 36 là bội số chia sẻ đầu tiên.",
      "marking": [
        "ƯCLN là số lớn nhất chia cho cả 9 và 12 (dấu 1).",
        "BCNN là số nhỏ nhất mà cả 9 và 12 chia thành (dấu 1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tính ước chung cao nhất (ƯCLN) của 9 và 12.",
            "marks": 1,
            "answer": 3,
            "explanation": "Các ước của 9 là 1, 3 và 9; các ước của 12 là 1, 2, 3, 4, 6 và 12. Ước chung là 1 và 3, cao nhất là 3. Vậy ƯCLN(9, 12) = 3."
          },
          {
            "id": "b",
            "prompt": "Tính bội chung nhỏ nhất (BCNN) của 9 và 12.",
            "marks": 1,
            "answer": 36,
            "explanation": "Các bội số của 9 là 9, 18, 27, 36, ... và bội số của 12 là 12, 24, 36, ... Số đầu tiên trong cả hai danh sách là 36, do đó BCNN(9, 12) = 36. Tích 9 × 12 = 108 cũng là bội số chung nhưng không phải là thấp nhất."
          }
        ]
      }
    },
    {
      "id": "a6",
      "kind": "structured",
      "prompt": "Tìm ƯCLN và BCNN của 24 và 36. Sử dụng các thừa số nguyên tố.",
      "modelAnswer": "24 = 2³ × 3 và 36 = 2² × 3²; ƯCLN = 2² × 3 = 12; BCNN = 2³ × 3² = 72.",
      "marking": [
        "ƯCLN là tích của các số nguyên tố chung có lũy thừa thấp hơn (dấu 1).",
        "BCNN là tích của mọi số nguyên tố có lũy thừa cao nhất (dấu 1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tính ƯCLN của 24 và 36.",
            "marks": 1,
            "answer": 12,
            "explanation": "24 = 2 × 2 × 2 × 3 và 36 = 2 × 2 × 3 × 3. Các số nguyên tố chung là hai số 2 và một 3, vì vậy ƯCLN là 2 × 2 × 3 = 12. Kiểm tra: 24 ÷ 12 = 2 và 36 ÷ 12 = 3."
          },
          {
            "id": "b",
            "prompt": "Tính BCNN của 24 và 36.",
            "marks": 1,
            "answer": 72,
            "explanation": "Lấy mọi số nguyên tố ở lũy thừa cao nhất: 2³ × 3² = 8 × 9 = 72. Kiểm tra: 72 ÷ 24 = 3 và 72 ÷ 36 = 2. Tích 24 × 36 = 864 là bội chung nhưng không phải là thấp nhất vì nó tính các số nguyên tố chung hai lần."
          }
        ]
      }
    },
    {
      "id": "a7",
      "kind": "constructed-response",
      "prompt": "Giải thích tại sao một số nguyên trên 1 chỉ có một thừa số nguyên tố. Cho biết tại sao thứ tự của các ước không được tính. Sử dụng 36 = 2² × 3² làm ví dụ.",
      "modelAnswer": "Hợp số có thể được chia thành các thừa số nhỏ hơn cho đến khi mọi thừa số đều là số nguyên tố; quá trình này phải dừng lại vì các thừa số trở nên nhỏ hơn và không thể xuống dưới 2. Nếu 36 có thừa số nguyên tố khác nhau, việc chia các số nguyên tố mà hai tích chia sẻ sẽ để lại hai tích số nguyên tố khác nhau có cùng một số không có thừa số nguyên tố chung. Điều đó là không thể: một số nguyên tố không thể được xây dựng bằng cách nhân các số nguyên tố khác, vì vậy các tích còn lại sẽ phải bằng nhau. Do đó, các số nguyên tố trong 2² × 3² là các số nguyên tố duy nhất nhân với 36; thay đổi thứ tự của họ không thay đổi gì về tích.",
      "marking": [
        "Giải thích rằng việc phân tích nhân tử lặp đi lặp lại phải kết thúc bằng số nguyên tố (dấu 1).",
        "Giải thích lý do tại sao hai tích số nguyên tố khác nhau không thể biểu thị cùng một số hoặc sử dụng đối số nguyên tố chung cho 36 (dấu 1)."
      ]
    },
    {
      "id": "a8",
      "kind": "constructed-response",
      "prompt": "Hai sự kiện lặp lại sau mỗi phút 15 và mỗi phút 20, bắt đầu cùng nhau tại 08:00. Người học cho biết sự trùng hợp tiếp theo là ở 08:35 vì 15 + 20 = 35. Giải thích tại sao 35 không phải là bội số chung. Cho ba bội số chung đầu tiên của 15 và 20.",
      "modelAnswer": "Bội số chung phải xuất hiện trong cả hai lịch trình. Lịch trình 15-minute có 15, 30, 45, 60, 75, 90; lịch trình 20-minute có 20, 40, 60, 80, 100. 35 không xuất hiện ở cả hai nên không thể là thời điểm xảy ra cả hai sự kiện. Ba bội số chung đầu tiên là 60, 120 và 180 phút, đó là 09:00, 10:00 và 11:00.",
      "marking": [
        "Tuyên bố rằng bội số chung phải là bội số của cả hai số và 35 thì không.",
        "Liệt kê các lịch trình hoặc bội số để hiển thị 35 vắng mặt.",
        "Cho 60, 120 và 180 là ba bội số chung đầu tiên."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Trường mua bút đỏ 48 và bút xanh 60. Những chiếc bút được đóng gói vào các hộp giống hệt nhau. Mỗi hộp chỉ chứa một cây bút màu, mỗi hộp có số bút như nhau và không còn cây bút nào. Mỗi hộp có thể chứa được số lượng bút nhiều nhất là bao nhiêu và cần bao nhiêu hộp?",
      "whyItTransfers": "Người học phải quyết định rằng kích thước hộp là thừa số chung của 48 và 60, chọn số lớn nhất rồi chia cả hai đại lượng để có được số hộp. Quyết định đến trước; số học là phần dễ dàng.",
      "answer": "Bút 12 mỗi hộp. 48 ÷ 12 = 4 hộp bút đỏ và 60 ÷ 12 = 5 hộp bút màu xanh, tổng cộng là 9. ƯCLN là 12; 6 là ước chung nhưng không phải là ước lớn nhất nên sẽ cần nhiều hộp hơn mức cần thiết.",
      "marking": [
        "Nhận biết kích thước hộp là ước chung và chọn ƯCLN.",
        "Tặng bút 12 mỗi hộp.",
        "Chia cả hai số lượng cho 12 và cho tổng số hộp 9."
      ]
    },
    {
      "id": "t2",
      "prompt": "Hai xe buýt rời ga cứ sau 15 phút và 20 phút một lần. Họ cùng nhau rời đi tại 08:00. Khi nào họ sẽ cùng nhau rời đi và tại sao câu trả lời lại không phải là 35 sau đó vài phút?",
      "whyItTransfers": "Tình huống này là một câu hỏi có nhiều câu hỏi chung, nhưng hành động sai lầm dễ xảy ra là cộng các khoảng thời gian. Người học phải giải thích tại sao phép cộng không mô hình hóa hai lịch trình lặp lại độc lập.",
      "answer": "Tại 09:00, vì BCNN(15, 20) = 60 phút. Xe buýt đầu tiên khởi hành tại 08:15, 08:30, 08:45 và 09:00; lần thứ hai tại 08:20, 08:40 và 09:00. Chuyến khởi hành phổ biến đầu tiên sau 08:00 là 09:00. Việc thêm 15 + 20 = 35 hoàn toàn không mô tả một lần khởi hành: tại 08:35 không có xe buýt nào rời đi và các xe buýt đã thực hiện hai và một hành trình tương ứng. 35 là tổng của một quãng trong mỗi lịch trình, không phải là thời gian xuất hiện trong cả hai lịch trình.",
      "marking": [
        "Cung cấp 09:00 hoặc 60 vài phút sau 08:00.",
        "Sử dụng BCNN thay vì tổng.",
        "Giải thích rằng 35 không phải là chuyến khởi hành thông thường: tại 08:35 cả xe buýt đều không khởi hành và hai lịch trình cũng không gặp nhau."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Liệt kê các cặp thừa số của 28.",
      "answer": "1 × 28, 2 × 14 và 4 × 7.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Viết 45 dưới dạng tích các thừa số nguyên tố ở dạng lũy thừa.",
      "answer": "45 = 3 × 3 × 5 = 3² × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tìm ƯCLN và BCNN của 16 và 24. Kiểm tra câu trả lời của bạn với ƯCLN × BCNN = 16 × 24.",
      "answer": "16 = 2⁴ và 24 = 2³ × 3, do đó ƯCLN = 2³ = 8 và BCNN = 2⁴ × 3 = 48. Kiểm tra: 8 × 48 = 384 = 16 × 24.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Cửa hàng A có sổ ghi chép 30 và thư mục 42. Chúng được đóng gói vào các hộp giống hệt nhau, không còn vật phẩm nào và chỉ có một loại vật phẩm trong mỗi hộp. Số lượng vật phẩm lớn nhất trong mỗi hộp là bao nhiêu?",
      "answer": "6, vì ƯCLN(30, 42) = 6. Các hộp 30 ÷ 6 = 5 và các hộp 42 ÷ 6 = 7, tổng cộng là các hộp 12.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Ước chia một số một cách chính xác. Bội số là số đó nhân với một số nguyên.",
    "Số nguyên tố có đúng hai thừa số khác nhau, 1 và chính nó. 1 không phải là số nguyên tố.",
    "Việc phân tích thành thừa số nguyên tố sẽ phá vỡ một số cho đến khi mọi thừa số đều là số nguyên tố. Ký hiệu số mũ đếm các số nguyên tố lặp lại.",
    "ƯCLN sử dụng các số nguyên tố được chia sẻ ở lũy thừa thấp hơn. BCNN sử dụng mọi số nguyên tố ở lũy thừa cao nhất.",
    "Bối cảnh quyết định. Các nhóm giống hệt nhau sử dụng ƯCLN. Lặp lại các sự kiện gặp lại sử dụng BCNN."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cây thừa số được viết dưới dạng một chuỗi các dòng nhân, do đó cấu trúc được đọc theo thứ tự chứ không phải được suy ra từ bản vẽ. Lũy thừa được viết cả bằng số mũ và bằng chữ."
    },
    {
      "need": "dyslexia",
      "alternative": "Các phương pháp ƯCLN và BCNN được tách thành hai khối có nhãn và các số nguyên tố chung được liệt kê trước bất kỳ phép nhân nào, vì vậy hai quy trình này không được trộn lẫn trong một đoạn văn."
    },
    {
      "need": "motor",
      "alternative": "Thừa số và nhiều câu trả lời có thể được gõ dưới dạng chữ số hoặc dưới dạng tích có dấu cách; các biểu mẫu được chấp nhận bao gồm cả × và * nên bàn phím không quyết định dấu."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice and assessment items in this lesson are original to OpenMind."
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
      "authoredAt": "2026-11-26",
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
