import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Số nguyên âm
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "negatives",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: negative numbers, ordering and the four operations",
    "level": "Key Stage 3 to GCSE",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Đặt số âm trên trục số. Đặt một bộ hỗn hợp theo thứ tự. Cho biết tại sao chữ số lớn hơn 0 lại tạo thành số nhỏ hơn.",
      "evidence": "Người học sắp xếp đúng âm chín, trừ bốn, 0 và hai và nói rằng âm chín nằm xa hơn bên trái, vì vậy nó nhỏ hơn mặc dù chín là chữ số lớn hơn."
    },
    {
      "statement": "Trừ một số âm. Đọc nó như hoàn tác một bước di chuyển sang trái. Hiển thị hướng trên trục số.",
      "evidence": "Người học tính 5 trừ ba thành 8 và giải thích rằng việc loại bỏ khoản nợ ba sẽ giúp họ có lợi hơn ba, thay vì trừ đi các kích thước để có được 2."
    },
    {
      "statement": "Quyết định dấu của tích hoặc thương trước khi tính. Kiểm tra một phép chia bằng phép nhân của nó.",
      "evidence": "Người học nói trừ hai nhân trừ ba phải dương vì hướng đảo ngược hai lần, cho 6, và kiểm tra nó bằng 6 chia cho trừ ba bằng trừ hai."
    },
    {
      "statement": "Sử dụng bốn phép tính tương tự đối với phân số âm. Sắp xếp chúng theo vị trí. Tìm mẫu số chung trước khi cộng hoặc trừ.",
      "evidence": "Người học tính trừ hai phần ba cộng một phần tư bằng trừ năm phần mười hai, và trừ ba phần tư chia cho hai phần năm thành trừ mười lăm phần tám, quyết định dấu trước khi tính toán."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value",
      "fractions",
      "fraction-ops"
    ],
    "check": [
      {
        "id": "n1",
        "question": "Trong 156, 5 có giá trị bao nhiêu?",
        "answer": "Năm mươi, vì nó nằm ở cột hàng chục.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "n2",
        "question": "Số nào xa hơn 0: 7 hoặc 2?",
        "answer": "Bảy, năm bước.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "n3",
        "question": "Cái nào lớn hơn, ba phần tư hay hai phần ba?",
        "answer": "Ba phần tư: trong phần mười hai là chín phần mười hai và tám phần mười hai. Hai mục tiêu cuối cùng so sánh và tính toán với phân số âm nên phép so sánh dương này phải được bảo mật. Nếu không, hãy đọc bài học về phân số trước khi tiếp tục.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "n4",
        "question": "Tính ra hai phần ba cộng với một phần tư.",
        "answer": "Mười một phần mười hai: tám phần mười hai cộng ba phần mười hai. Mục tiêu phân số sử dụng cùng một phương pháp mẫu số chung có kèm theo dấu hiệu. Nếu điều này không an toàn, hãy sử dụng bài học số học phân số để xây dựng lại trước phần cuối cùng.",
        "targets": [
          "fraction-ops"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Bãi đỗ xe ngầm có số tầng là trừ một, trừ hai và trừ ba. Trừ hai không có nghĩa là bạn lấy đi hai chiếc xe. Đó là một tầng, hai tầng dưới đường phố. Số âm là một vị trí. Một khi bạn thấy điều đó, mọi câu hỏi về số âm đều là về địa điểm và chuyển động.",
    "why": "nhiệt độ dưới 0 và nợ sử dụng một hình ảnh. độ sâu dưới biển cũng vậy. Một điểm nằm dưới trục hoành Ox cũng vậy. Dấu hiệu cho biết giá trị nằm ở phía nào của số 0. Các chữ số cho biết nó đạt tới mức 0 bao xa. Mọi quy tắc trong bài học này đều xuất phát từ bức tranh đó. Người học quên một quy tắc có thể xây dựng lại quy tắc đó. Lên kế hoạch cho hai lần ngồi. Trước tiên hãy thực hiện các quy tắc về dòng số nguyên, thứ tự, phép trừ và dấu. Làm phần phân số âm thứ hai. Phần đó cần có mẫu số chung và phép nhân phân số. Câu hỏi mở đầu thứ ba và thứ tư kiểm tra nền tảng đó trước tiên."
  },
  "explanation": [
    {
      "heading": "Dưới 0 vẫn là một vị trí",
      "paragraphs": [
        "Số âm là một vị trí trên trục số. Nó không phải là dấu trừ gắn liền với một lượng. Nhiệt độ dưới 0, tầng dưới mặt đất, độ sâu dưới nước và các khoản nợ đều đi theo một hướng. Đường đó nằm ở phía dưới, bên trái, hoặc bên dưới đường số 0. Hai là hai bước về bên phải của số 0. Trừ hai là sang trái hai bước. Cả hai đều cách con số 0 hai bước, ở hai phía đối diện nhau.",
        "Khoảng cách từ số 0 và vị trí là hai thứ khác nhau. Đó là lý do tại sao việc đặt hàng những điều tiêu cực lại khiến mọi người ngạc nhiên. Bảy thì lớn hơn hai. Nhưng âm bảy còn xa hơn âm hai. Vậy trừ bảy là số nhỏ hơn. Các chữ số cho biết giá trị nằm cách 0 bao xa. Biển báo cho biết bên nào. Đọc từ trái sang phải sẽ cho kết quả từ nhỏ nhất đến lớn nhất. Vì vậy, âm bảy đứng trước âm hai."
      ]
    },
    {
      "heading": "Cộng nước đi bên phải, trừ nước đi bên trái",
      "paragraphs": [
        "Việc thêm sẽ di chuyển bạn dọc theo dòng. Phép trừ sẽ di chuyển bạn theo cách khác. Dấu của con số cho biết hướng di chuyển. Thêm bốn bước di chuyển đúng bốn bước. Cộng trừ bốn nước đi còn lại bốn bước. Trừ ba nước đi còn lại ba nước đi. Trừ trừ ba sẽ hoàn tác việc di chuyển sang trái. Vì vậy, nó sẽ gửi cho bạn đúng ba. Hoạt động đặt tên cho bước di chuyển. Biển báo chỉ hướng.",
        "Vậy năm trừ trừ ba là tám chứ không phải hai. Khoản nợ của ba người được hủy bỏ. Bạn không còn nợ ba nữa, vì vậy bạn được lợi ba. Vị trí của bạn tăng từ năm lên tám. Đọc nó như một cuộc hành trình. Bắt đầu lúc năm giờ. Loại bỏ nước đi ba bước về bên trái. Bạn hạ cánh lúc tám giờ. Kiểm tra câu trả lời trên dòng. Điều đó nắm bắt được lỗi phổ biến của việc trừ kích thước. Các dấu hiệu quyết định câu trả lời, không phải kích thước."
      ]
    },
    {
      "heading": "Hai tiêu cực cho một tích cực",
      "paragraphs": [
        "Nhân với số âm có chiều ngược lại. Hai tiêu cực đảo ngược nó hai lần. Điều đó đưa bạn trở lại nơi bạn bắt đầu. Sáu lần trừ một là trừ sáu. Áp dụng trừ một lần nữa và bạn nhận được sáu. Đó là lý do tại sao hai tiêu cực lại tạo ra một tích cực. Mỗi yếu tố tiêu cực lật dấu. Hai lần lật hủy bỏ. Phép chia cũng tuân theo quy tắc tương tự. Phép chia hỏi số chia cho kết quả là bao nhiêu lần.",
        "Mẫu hiển thị quy tắc mà không nêu rõ quy tắc. Giữ hệ số thứ hai ở mức âm ba. Ba lần trừ ba là trừ chín. Hai lần trừ ba là trừ sáu. Một lần trừ ba là trừ ba. Không nhân trừ ba bằng không. Mỗi khi hệ số đầu tiên giảm đi một thì tích sẽ tăng lên ba. Tiếp tục mô hình. Trừ một nhân trừ ba bằng ba. Trừ hai lần trừ ba là sáu. Các bước tương tự áp dụng cho mọi yếu tố âm cố định. Vì vậy quy tắc dấu không phải là trường hợp đặc biệt."
      ]
    },
    {
      "heading": "Phân số cũng có thể ở dưới 0",
      "paragraphs": [
        "Phân số là một số nên nó nằm trên cùng một dòng. Trừ hai phần ba là hai phần ba bước về bên trái của số 0. Trừ ba phần tư là ba phần tư bước sang trái. Để đặt hàng chúng, hãy sử dụng mẫu số chung. Trừ hai phần ba là trừ tám phần mười hai. Trừ ba phần tư là trừ chín phần mười hai. Trừ chín phần mười hai còn lại. Vậy trừ ba phần tư là số nhỏ hơn. Dấu hiệu không thay đổi cách so sánh phân số. Nó thay đổi phía nào của số 0.",
        "Bốn phép tính sử dụng cùng các quy tắc ký hiệu, với số học phân số mà bạn đã biết. Chỉ cộng hoặc trừ sau khi mẫu số khớp nhau. Trừ hai phần ba cộng một phần tư là trừ tám phần mười hai cộng ba phần mười hai. Đó là trừ năm phần mười hai. Số hạng số âm có kích thước lớn hơn nên đáp án vẫn là số âm. Đối với phép nhân và chia, hãy quyết định dấu đầu tiên. Sau đó làm việc với các kích thước. Trừ hai phần ba nhân trừ một nửa là dương một phần ba. Trừ ba phần tư chia cho hai phần năm là trừ ba phần tư nhân năm nửa. Đó là trừ mười lăm phần tám. Phân số âm không phải là một loại số mới. Đó là cùng một số học có hướng."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.number-line",
      "body": "Bắt đầu lúc năm giờ. Trừ ba là di chuyển ba về bên trái. Trừ nó sẽ loại bỏ động thái đó. Vì vậy, thay vào đó bạn đi ba bên phải. Bạn kết thúc lúc tám giờ.",
      "notation": "5 − (−3) = 8",
      "caption": "Mũi tên quay lại. Nó không ngắn hơn. Loại bỏ một bước di chuyển sang trái và vị trí sẽ chuyển sang phải. Đó là lý do tại sao câu trả lời tăng lên.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": -2,
          "max": 9,
          "ticks": [
            {
              "value": 0,
              "label": "0"
            },
            {
              "value": 2,
              "label": "2"
            },
            {
              "value": 4,
              "label": "4"
            },
            {
              "value": 6,
              "label": "6"
            },
            {
              "value": 8,
              "label": "8"
            }
          ],
          "marks": [
            {
              "value": 5,
              "label": "5"
            },
            {
              "value": 8,
              "label": "8"
            }
          ],
          "jump": {
            "from": 5,
            "to": 8,
            "label": "+3"
          }
        },
        "caption": "Mũi tên hiển thị kết quả của 5 − (−3). Ba vị trí bên phải 5 đất trên 8. Trừ một số âm sẽ cho kết quả tương tự như việc cộng kích thước của nó. Các dấu tích cho thấy hướng đó. Vì vậy, quy tắc là di chuyển dọc theo đường. Đó không phải là dấu hiệu để ghi nhớ."
      }
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "Bốn giá trị trên một dòng: trừ chín, trừ bốn, không và hai. Đọc chúng từ trái sang phải.",
      "notation": "−9 < −4 < 0 < 2",
      "caption": "Từ trái qua phải là nhỏ nhất đến lớn nhất. Âm 9 ở xa nhất bên trái nên nó nhỏ nhất. Tuy nhiên, chín là chữ số lớn nhất trên dòng."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Quyết định dấu của tích trước khi nhân. Mỗi yếu tố tiêu cực lật dấu một lần. Kích thước là tích của hai kích thước.",
      "notation": "(−2) × (−3) = 6",
      "caption": "Hai lần lật mang lại dấu dương. Kích thước là sáu. Nó xuất phát từ việc nhân hai kích thước. Các dấu hiệu không thay đổi kích thước."
    },
    {
      "id": "r4",
      "kind": "maths.expression",
      "body": "Mẫu số chung biến việc so sánh các phân số thành so sánh vị trí.",
      "notation": "−2/3 = −8/12 −3/4 = −9/12 nên −3/4 < −2/3",
      "caption": "Cả hai giá trị đều bằng 0. Âm chín phần mười hai còn xa hơn âm tám phần mười hai. Vậy đó là số nhỏ hơn"
    },
    {
      "id": "r5",
      "kind": "maths.expression",
      "body": "Quyết định dấu hiệu đầu tiên. Nhân hoặc chia kích thước thứ hai.",
      "notation": "−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
      "caption": "Một giá trị âm làm cho thương số âm. Chia cho hai phần năm cũng giống như nhân cho năm nửa. Vậy kích thước là mười lăm phần tám."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Hãy tính 5 − (−3).",
      "steps": [
        {
          "move": "Bắt đầu tại 5. Bạn hoàn tác bước di chuyển của 3 sang trái.",
          "why": "Trừ một số âm sẽ hoàn tác việc di chuyển sang trái. Cuộc hành trình quay lại. Nó không tiếp tục."
        },
        {
          "move": "Hoàn tác ba trái có nghĩa là ba phải. Chuyển từ 5 sang 8.",
          "why": "Kích thước của di chuyển không thay đổi. Chỉ có hướng của nó đảo ngược. Đó là những gì dấu hiệu kép làm."
        },
        {
          "move": "Viết câu trả lời dưới dạng 8. Sau đó kiểm tra bằng cách thêm: 8 + (−3) = 5.",
          "why": "Thêm mặt sau âm sẽ trả về giá trị bắt đầu. Điều đó cho thấy bạn đã đảo ngược hướng."
        }
      ],
      "answer": "8"
    },
    {
      "id": "w2",
      "prompt": "Tính (−2) × (−3) bằng cách tiếp tục một mẫu và kiểm tra dấu hiệu.",
      "steps": [
        {
          "move": "Giữ hệ số thứ hai ở mức âm ba. Hạ yếu tố đầu tiên xuống từng bước một. 3 × (−3) = −9. 2 × (−3) = −6. 1 × (−3) = −3. 0 × (−3) = 0.",
          "why": "Mỗi dòng là một bản sao ít hơn của cùng một số âm. Số học buộc các mô hình. Việc giữ nguyên yếu tố thứ hai sẽ khiến dòng cuối cùng trở thành tích bạn cần."
        },
        {
          "move": "Tích số tăng 3 mỗi khi hệ số đầu tiên giảm 1.",
          "why": "Kích thước bước là kích thước của yếu tố thứ hai. Ít hơn một bản sao sẽ loại bỏ lượng đó khỏi tổng số âm."
        },
        {
          "move": "Tiếp tục hai dòng nữa. (−1) × (−3) = 3. Sau đó (−2) × (−3) = 6. Kiểm tra nó với 6 ÷ (−3) = −2.",
          "why": "Tích hiện tuân theo quy tắc tương tự trên hai dòng liên tiếp. Bạn đã không chuyển sang yếu tố thứ hai khác. Phép chia trả về thừa số đầu tiên và xác nhận dấu. dương chia cho âm là âm."
        }
      ],
      "answer": "6"
    },
    {
      "id": "w3",
      "prompt": "Hãy tập −2/3 + 1/4.",
      "steps": [
        {
          "move": "Viết cả hai phân số trên mẫu số chung 12. −2/3 = −8/12 và 1/4 = 3/12.",
          "why": "Phần mười hai là một đơn vị chung. Bây giờ bạn có thể thêm các tử số. Mỗi phân số giữ giá trị của nó. Bạn nhân phần trên và phần dưới với cùng một số."
        },
        {
          "move": "Cộng các tử số có dấu. −8 + 3 = −5. Vậy tổng là −5/12.",
          "why": "Số hạng âm có kích thước lớn hơn nên kết quả vẫn âm. Cộng ba phần mười hai vào trừ tám phần mười hai là đúng. Nó không đạt đến số không."
        },
        {
          "move": "Kiểm tra trên đường dây. −2/3 là về −0,67. Thêm 0,25 và bạn chuyển ngay sang −0,42. Đó là −5/12.",
          "why": "Câu trả lời phải nằm giữa −2/3 và 0. Bạn chỉ thêm một quý tích cực. Trừ năm phần mười hai là về −0,42, phù hợp."
        }
      ],
      "answer": "−5/12"
    },
    {
      "id": "w4",
      "prompt": "Hãy tập −3/4 ÷ 2/5.",
      "steps": [
        {
          "move": "Quyết định dấu hiệu đầu tiên. Có một giá trị âm nên thương số âm.",
          "why": "Phép chia tuân theo quy tắc dấu giống như phép nhân. Một yếu tố tiêu cực lật dấu một lần."
        },
        {
          "move": "Thay thế phép chia cho 2/5 bằng phép nhân với nghịch đảo của nó. Nghịch đảo là 5/2. Vì vậy hãy luyện tập 3/4 × 5/2.",
          "why": "Chia cho một phân số hỏi có bao nhiêu phần phù hợp. Nhân với số nghịch đảo sẽ cho cùng một số đếm. Ba phần tư chia cho hai phần năm là ba phần tư nhân năm nửa."
        },
        {
          "move": "Nhân các kích thước. 3 × 5 = 15 và 4 × 2 = 8. Vậy kích thước là 15/8. Áp dụng dấu hiệu và bạn nhận được −15/8 hoặc −1 7/8.",
          "why": "Câu trả lời có kích thước lớn hơn ba phần tư. Chia cho một số dưới một sẽ làm tăng số đếm. Kiểm tra nó: −15/8 × 2/5 = −30/40 = −3/4."
        }
      ],
      "answer": "−15/8 (hoặc −1 7/8)"
    },
    {
      "id": "w5",
      "prompt": "Cái nào nhỏ hơn, −3/4 hay −2/3?",
      "steps": [
        {
          "move": "Viết cả hai phân số với mẫu số 12. −3/4 = −9/12 và −2/3 = −8/12.",
          "why": "Mẫu số chung làm cho mọi mảnh có cùng kích thước. Các tử số sau đó được đếm một đơn vị. Bạn có thể so sánh chúng trực tiếp."
        },
        {
          "move": "So sánh các vị trí. −9/12 cách −8/12 một phần mười hai.",
          "why": "Trên trục số, xa hơn về bên trái có nghĩa là nhỏ hơn. Những dấu hiệu tiêu cực không đảo ngược điều đó. Họ đặt cả hai giá trị còn lại bằng 0."
        },
        {
          "move": "Vậy −3/4 nhỏ hơn. Kiểm tra bằng số thập phân: −0,75 nhỏ hơn −0,666... .",
          "why": "Việc kiểm tra số thập phân phù hợp với việc so sánh phân số. Kết luận không dựa trên một ký hiệu."
        }
      ],
      "answer": "−3/4"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Âm bảy lớn hơn âm hai, vì bảy lớn hơn hai.",
      "whyItFails": "Thứ tự trên trục số là về vị trí chứ không phải khoảng cách. Âm bảy nằm xa hơn về bên trái so với âm hai. Xa hơn bên trái là nhỏ hơn. Vì vậy, so sánh các chữ số cho câu trả lời ngược lại. nhiệt độ âm bảy lạnh hơn âm hai. Bạn có thể kiểm tra điều đó.",
      "correction": "So sánh vị trí, không phải chữ số. Đặt cả hai số trên dòng và đọc từ trái sang phải. Khi hai dấu khác nhau thì số âm luôn nhỏ hơn. Khi cả hai đều âm, chữ số lớn hơn sẽ tạo thành số nhỏ hơn.",
      "contrast": {
        "wrong": "−7 > −2, vì 7 lớn hơn 2",
        "right": "−7 < −2, vì −7 ở xa hơn về bên trái và lạnh hơn 7 độ"
      }
    },
    {
      "id": "m2",
      "belief": "5 − (−3) = 2, vì phép trừ luôn làm cho một số nhỏ hơn.",
      "whyItFails": "Phép trừ làm cho một số nhỏ hơn chỉ khi bạn trừ một số dương. Trừ một số âm sẽ loại bỏ một khoản nợ. Vì vậy, tổng số tăng theo quy mô của khoản nợ đó. Hủy bỏ ba khoản nợ và người đi vay được lợi hơn ba. Vị trí di chuyển lên 8, không xuống 2.",
      "correction": "Viết lại mọi phép trừ của số âm dưới dạng phép cộng. 5 − (−3) trở thành 5 + 3. Sau đó, hướng đi là rõ ràng. Dòng số đồng ý với câu trả lời.",
      "contrast": {
        "wrong": "5 − (−3) = 2, vì phép trừ làm cho nó nhỏ hơn",
        "right": "5 − (−3) = 8, vì việc xóa nợ của 3 khiến 3 nhiều hơn trước"
      }
    },
    {
      "id": "m3",
      "belief": "−2/3 + 1/4 = −1/7, bởi vì bạn thêm phần trên và phần dưới.",
      "whyItFails": "Các mẫu số nêu tên kích thước của các mảnh. Phần ba và phần tư có kích thước khác nhau. Thêm chúng như thể chúng đếm một mảnh là sai. Phần đáy bạn nhận được không phải là một đơn vị thông thường. Câu trả lời đó không mô tả lượng thực sự. Viết lại cả hai trên 12 trước. −8/12 + 3/12 = −5/12.",
      "correction": "Trước tiên hãy tìm mẫu số chung. Sau đó chỉ cộng các tử số. Dấu đi cùng với mỗi tử số. Vì vậy số hạng số âm cộng −8 vào phần mười hai, chứ không phải +8 ở phần mười hai.",
      "contrast": {
        "wrong": "−2/3 + 1/4 = −1/7",
        "right": "−2/3 + 1/4 = −5/12"
      }
    },
    {
      "id": "m4",
      "belief": "−3/4 ÷ 2/5 = −3/4 × 2/5, vì chia cho một phân số chỉ có nghĩa là nhân.",
      "whyItFails": "Chia cho hai phần năm hỏi có bao nhiêu hai phần năm vừa với âm ba phần tư. Kết quả đó lớn hơn việc nhân với 2/5. Nghịch đảo là năm nửa chứ không phải hai phần năm. Nhân với cùng một phân số sẽ làm cho kết quả nhỏ hơn. Nó cũng đảo ngược hoạt động.",
      "correction": "Giữ phân số đầu tiên. Đổi phép chia thành phép nhân. Lật phân số thứ hai. −3/4 × 5/2 = −15/8. Quyết định dấu hiệu đầu tiên, sau đó nhân kích thước.",
      "contrast": {
        "wrong": "−3/4 ÷ 2/5 = −6/20",
        "right": "−3/4 ÷ 2/5 = −15/8"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Đặt những thứ này theo thứ tự, nhỏ nhất trước: −4, 2, −9, 0.",
      "hint": "Tìm vị trí của mỗi giá trị so với 0 trước khi so sánh bất kỳ hai giá trị nào trong số chúng.",
      "answer": "−9, −4, 0, 2",
      "feedback": {
        "correct": "Việc sắp xếp theo vị trí trên dòng thay vì theo kích thước chữ số sẽ mang lại điều này ngay lập tức.",
        "incorrect": "Âm chín ở ngoài cùng bên trái nên nó đến trước; các chữ số chỉ cho bạn biết mỗi giá trị nằm cách 0 bao xa."
      }
    },
    {
      "id": "p2",
      "prompt": "Hãy tính 3 − (−6).",
      "hint": "Trừ một số âm sẽ hoàn tác việc di chuyển sang trái, do đó vị trí sẽ di chuyển sang phải.",
      "answer": "9, vì việc hoàn tác chuyển động sang trái của 6 từ 3 sẽ dẫn đến 9",
      "feedback": {
        "correct": "Dấu hiệu kép đảo ngược hướng và câu trả lời tăng lên, đó là dấu hiệu kiểm tra xem nó có hiệu quả hay không.",
        "incorrect": "Thay vào đó, ba với bước di chuyển sáu sang bên trái sẽ bị loại bỏ, di chuyển sáu sang bên phải, đến lúc chín."
      }
    },
    {
      "id": "p3",
      "prompt": "Hãy tính (−4) × 5 và quyết định dấu trước khi nhân.",
      "hint": "Một yếu tố tiêu cực lật dấu một lần; kích thước là 4 nhân với 5.",
      "answer": "−20, vì một yếu tố âm làm cho tích âm",
      "feedback": {
        "correct": "Dấu được quyết định từ số thừa số âm, không phải từ các chữ số.",
        "incorrect": "Bốn lần năm là hai mươi, và một thừa số âm làm cho tích đó âm, nên đáp án là trừ hai mươi."
      }
    },
    {
      "id": "p4",
      "prompt": "Đặt những thứ này theo thứ tự, nhỏ nhất trước: −3/4, −1/2, −7/8.",
      "hint": "Viết cả ba với mẫu số 8 trước khi so sánh chúng.",
      "answer": "−7/8, −3/4, −1/2, vì ở phần tám chúng là −7/8, −6/8 và −4/8",
      "feedback": {
        "correct": "Mẫu số chung biến phép so sánh phân số thành so sánh vị trí.",
        "incorrect": "Ở phần tám, các giá trị là −7/8, −6/8 và −4/8. Tiêu cực nhất là xa nhất bên trái, vì vậy nó đến trước."
      }
    },
    {
      "id": "p5",
      "prompt": "Hãy tập −1/2 + 3/4.",
      "hint": "Viết cả hai phân số trên 4, sau đó cộng các tử số có dấu.",
      "answer": "1/4, bởi vì −2/4 + 3/4 = 1/4",
      "feedback": {
        "correct": "Mẫu số chung cho phép các tử số có dấu kết hợp trực tiếp.",
        "incorrect": "Trừ một nửa là trừ hai phần tư. Cộng ba phần tư sẽ được một phần tư, vẫn là số dương nhưng nhỏ hơn ba phần tư."
      }
    },
    {
      "id": "p6",
      "prompt": "Tập luyện (−2/3) × (−3/5).",
      "hint": "Quyết định dấu từ số thừa số âm trước khi nhân các kích thước.",
      "answer": "2/5, vì hai yếu tố âm cho kết quả dương và 6/15 đơn giản hóa thành 2/5",
      "feedback": {
        "correct": "Bạn quyết định ký hiệu đầu tiên và sau đó đơn giản hóa kích thước.",
        "incorrect": "Hai yếu tố tiêu cực làm cho tích trở nên tích cực. Nhân các kích thước để được 6/15, sau đó chia trên và dưới cho 3 để được 2/5."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Hãy tập −6 + 9.",
      "modelAnswer": "3",
      "marking": [
        "Di chuyển chín vị trí sang bên phải từ âm sáu thay vì cộng các kích thước bất kể dấu.",
        "Cho kết quả là 3."
      ],
      "check": {
        "accepted": [
          "3",
          "+3"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Người học viết (−2) × (−3) = −6 và nói rằng hai số âm luôn tạo thành một số âm. Giải thích những gì sai và đưa ra tích chính xác.",
      "modelAnswer": "Mỗi thừa số âm đảo ngược hướng nên hai thừa số âm đảo ngược nó hai lần và tích số là dương. Kích thước là hai nhân ba, tức là sáu, vì vậy tích là 6 và không trừ sáu. Việc kiểm tra bằng phép chia sẽ xác nhận điều đó: sáu chia cho trừ ba bằng trừ hai, kết quả này trả về hệ số đã được nhân. Học sinh đã áp dụng quy tắc tính một thừa số âm cho tích có hai thừa số âm.",
      "marking": [
        "Nói rằng mỗi thừa số âm sẽ đổi dấu nên hai lần lật sẽ triệt tiêu.",
        "Cung cấp cho tích là 6 với kích thước hai lần ba.",
        "Kiểm tra câu trả lời bằng cách chia và nêu tên quy tắc mà người học đã áp dụng quá mức."
      ]
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Hãy tập −2/3 + 1/4. Hiển thị mẫu số chung.",
      "modelAnswer": "−2/3 = −8/12 và 1/4 = 3/12, do đó −2/3 + 1/4 = −8/12 + 3/12 = −5/12.",
      "marking": [
        "Phần (a): ghi −2/3 là −8/12 (dấu 1).",
        "Phần (b): cộng các tử số có dấu để được −5 (dấu 1).",
        "Phần (b): ghi đáp án là −5/12 (dấu 1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tử số khi viết −2/3 với mẫu số là 12 là bao nhiêu?",
            "marks": 1,
            "answer": -8,
            "explanation": "Nhân tử số và mẫu số của −2/3 với 4 sẽ được −8/12. Tử số là −8; dấu âm thuộc về toàn bộ phân số."
          },
          {
            "id": "b",
            "prompt": "Do đó hãy tính ra −2/3 + 1/4. Đưa ra câu trả lời của bạn dưới dạng phân số.",
            "marks": 2,
            "response": "short",
            "short": [
              {
                "id": "b1",
                "marks": 2,
                "label": "−5/12",
                "accept": [
                  "-5/12",
                  "−5/12"
                ]
              }
            ],
            "explanation": "−8/12 + 3/12 = −5/12. Số hạng âm có kích thước lớn hơn nên kết quả vẫn âm."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "structured",
      "prompt": "Hãy tập −3/4 ÷ 2/5. Đưa ra câu trả lời của bạn dưới dạng phân số hoặc hỗn số.",
      "modelAnswer": "−3/4 ÷ 2/5 = −3/4 × 5/2 = −15/8 = −1 7/8.",
      "marking": [
        "Phần (a): xác định 5/2 đối ứng (dấu 1).",
        "Phần (b): nhân 3/4 với 5/2 để được 15/8 (dấu 1).",
        "Phần (b): áp dụng dấu âm, cho ra −15/8 hoặc −1 7/8 (dấu 1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Nghịch đảo của 2/5 là gì?",
            "marks": 1,
            "response": "short",
            "short": [
              {
                "id": "a1",
                "marks": 1,
                "label": "5/2",
                "accept": [
                  "5/2",
                  "5 / 2"
                ]
              }
            ],
            "explanation": "Nghịch đảo của một phân số hoán đổi tử số và mẫu số của nó: nghịch đảo của 2/5 là 5/2."
          },
          {
            "id": "b",
            "prompt": "Do đó hãy tính ra −3/4 ÷ 2/5.",
            "marks": 2,
            "response": "short",
            "short": [
              {
                "id": "b1",
                "marks": 2,
                "label": "−15/8",
                "accept": [
                  "-15/8",
                  "−15/8",
                  "-1 7/8",
                  "−1 7/8"
                ]
              }
            ],
            "explanation": "−3/4 × 5/2 = −15/8. Thương số âm vì có một giá trị âm và kích thước của nó lớn hơn 3/4 vì nó được chia cho một số bên dưới 1."
          }
        ]
      }
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Cái nào nhỏ hơn, −3/4 hay −2/3? Giải thích bằng cách sử dụng mẫu số chung.",
      "modelAnswer": "−3/4 = −9/12 và −2/3 = −8/12. Cả hai đều ở bên trái bằng 0 và −9/12 ở xa hơn bên trái so với −8/12, vì vậy −3/4 nhỏ hơn. Viết cả hai trên 12 khiến việc so sánh trở thành sự so sánh về số lượng của mảnh có cùng kích thước: −9 nhỏ hơn −8. Các số thập phân đều đồng ý: −0,75 nhỏ hơn −0,666... .",
      "marking": [
        "Viết cả hai phân số với mẫu số 12 hoặc mẫu số chung khác (dấu 1).",
        "Kết luận rằng −3/4 nhỏ hơn vì nó ở xa hơn về bên trái (dấu 1)."
      ]
    },
    {
      "id": "a6",
      "kind": "short-answer",
      "prompt": "Đặt hàng −4, 2, −9 và 0 từ nhỏ nhất đến lớn nhất.",
      "modelAnswer": "−9, −4, 0, 2",
      "marking": [
        "Đặt các số âm ở bên trái số 0 và sắp xếp chúng theo vị trí, do đó −9 nhỏ hơn −4 mặc dù 9 lớn hơn 4.",
        "Cung cấp thứ tự hoàn chỉnh −9, −4, 0, 2."
      ],
      "check": {
        "accepted": [
          "-9, -4, 0, 2",
          "−9, −4, 0, 2",
          "-9,-4,0,2",
          "−9,−4,0,2"
        ]
      }
    },
    {
      "id": "a7",
      "kind": "constructed-response",
      "prompt": "Hãy tính 3 − (−6). Giải thích tại sao câu trả lời lại lớn hơn 3. Kiểm tra bằng cách thêm.",
      "modelAnswer": "3 − (−6) = 3 + 6 = 9. Trừ đi 6 bước sang trái sẽ loại bỏ bước di chuyển sang trái đó, tương tự như việc di chuyển 6 sang phải. Câu trả lời lớn hơn 3 vì điểm bắt đầu di chuyển theo hướng dương. Séc là 9 + (−6) = 3, trả về số chúng tôi đã bắt đầu.",
      "marking": [
        "Viết lại phép trừ dưới dạng phép cộng của số đối nghịch, 3 + 6 (dấu 1).",
        "Đưa ra câu trả lời 9 (dấu 1).",
        "Giải thích sự thay đổi hướng: loại bỏ bước di chuyển sang trái sẽ di chuyển kết quả sang bên phải (dấu 1).",
        "Kiểm tra với 9 + (−6) = 3 (dấu 1)."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Ở đỉnh núi nhiệt độ là −7 °C và ở mực nước biển là 3 °C. Học sinh cho biết sự khác biệt là 4 °C, bởi vì 7 − 3 = 4. Hãy đưa ra sự khác biệt đúng và giải thích ý nghĩa của phép trừ.",
      "whyItTransfers": "Người học phải chọn một sự khác biệt có dấu thay vì sự khác biệt về kích thước, sau đó diễn giải số này như một khoảng trên dòng. Lựa chọn đó chỉ là khái niệm và không có phép tính đơn giản nào trên trang này cho thấy liệu nó có được thực hiện hay không.",
      "answer": "Sự khác biệt là 10 °C, bởi vì 3 − (−7) = 10: từ đỉnh đến mực nước biển, nhiệt độ tăng 10 độ, vượt qua 0 trên đường đi. Trừ 3 khỏi 7 sẽ đo khoảng cách giữa hai chữ số và bỏ qua cạnh số 0 mà đỉnh nằm trên đó.",
      "marking": [
        "Cung cấp 10 °C.",
        "Ghi phép trừ có dấu, 3 − (−7), thay vì 7 − 3.",
        "Giải thích rằng khoảng cách vượt qua 0 và học sinh so sánh kích thước thay vì vị trí."
      ]
    },
    {
      "id": "t2",
      "prompt": "Tàu ngầm đang ở độ cao −3/4 km so với mực nước biển và đi xuống một km 2/5 khác. Vị trí mới của nó là gì? Giải thích tại sao câu trả lời lại âm hơn giá trị ban đầu.",
      "whyItTransfers": "Cả hai đại lượng đều là phân số âm và phép toán là phép cộng của hai bước dịch chuyển sang trái. Người học phải tìm mẫu số chung và giữ nguyên hướng thay vì trừ đi các kích thước vì một giá trị đã âm.",
      "answer": "Vị trí mới là −23/20 km, hoặc −1 3/20 km: −3/4 − 2/5 = −15/20 − 8/20 = −23/20. Cả hai bước di chuyển đều đi xuống, do đó vị trí di chuyển xa hơn về bên trái và kết quả sẽ âm hơn giá trị bắt đầu.",
      "marking": [
        "Viết cả hai phân số trên 20 (hoặc mẫu số chung khác).",
        "Cộng các tử số có dấu để có −23/20 hoặc −1 3/20 km.",
        "Giải thích rằng hai động thái đi xuống làm cho vị thế trở nên tiêu cực hơn."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Hãy tính 4 − (−6).",
      "answer": "10, bởi vì loại bỏ nước đi sáu sang trái từ bốn vùng đất ở mức mười.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Hãy tính (−3) × (−4) và cho biết có bao nhiêu lần lật dấu.",
      "answer": "12, vì hai yếu tố âm lật dấu hai lần.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Nhiệt độ tăng từ −8 °C lên 3 °C. Hãy tính độ tăng và viết phép trừ biểu thị nó.",
      "answer": "11 °C. Sự thay đổi là 3 − (−8) = 11: trừ một nước đi âm sẽ hoàn tác nước đi đó, do đó nhiệt độ vượt qua 0 và tăng tổng cộng 11 độ.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Hãy tập −1/2 + 3/4.",
      "answer": "1/4, bởi vì −2/4 + 3/4 = 1/4.",
      "when": "week-later"
    },
    {
      "id": "x5",
      "prompt": "Tập luyện (−2/3) × (−3/5).",
      "answer": "2/5, vì hai yếu tố âm cho kết quả dương và 6/15 đơn giản hóa thành 2/5.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Số âm là vị trí bên trái số 0. Biển báo cho biết bên nào. Các chữ số cho biết bao xa.",
    "Từ trái sang phải trên dòng từ nhỏ nhất đến lớn nhất. Vậy trừ bảy nhỏ hơn trừ hai.",
    "Trừ một số âm sẽ hoàn tác việc di chuyển sang trái. Đó là lý do tại sao 5 − (−3) = 8.",
    "Mỗi yếu tố tiêu cực lật dấu một lần. Vì vậy, hai tiêu cực cho một tích tích cực.",
    "Phân số âm tuân theo các quy tắc tương tự. Sắp xếp chúng theo vị trí sau một mẫu số chung. Quyết định dấu hiệu trước khi bạn nhân hoặc chia.",
    "Để chia cho một phân số, hãy nhân với nghịch đảo của nó. Dấu hiệu được quyết định riêng biệt với kích thước."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi hành trình được thông báo là điểm bắt đầu, hướng đi và điểm kết thúc, do đó, việc di chuyển sang trái sẽ được nghe dưới dạng hướng đi chứ không phải là dấu trừ trước một số. Phân số âm được công bố là 'trừ hai phần ba', giữ nguyên dấu cho toàn bộ phân số."
    },
    {
      "need": "dyslexia",
      "alternative": "Dấu và kích thước của mỗi số được dán nhãn riêng biệt trong các ví dụ đã làm, vì vậy dấu trừ không bao giờ được đọc dưới dạng dấu gạch ngang giữa hai số lượng."
    },
    {
      "need": "motor",
      "alternative": "Các câu trả lời được nhập dưới dạng số có dấu nên việc sắp xếp và trừ các âm không bao giờ yêu cầu kéo các điểm đánh dấu dọc theo một dòng."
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
