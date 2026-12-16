import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Phân số
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "fractions",
  "version": "1.1.1",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: fractions",
    "level": "Key Stage 3 to Foundation GCSE",
    "note": "Objective phrased against the published subject content. No specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Xác định phân số nào lớn hơn trong hai phân số. Nói lý do tại sao, sử dụng kích thước của các mảnh.",
      "evidence": "Cho ba phần tám và hai phần năm, người học viết rằng ba phần tám nhỏ hơn vì mười lăm phần bốn mươi nhỏ hơn mười sáu phần bốn mươi - hoặc so sánh mỗi phần tám với một nửa - chứ không phải vì tám lớn hơn bốn."
    },
    {
      "statement": "Viết một phân số tương đương Nói tại sao giá trị của nó vẫn giữ nguyên.",
      "evidence": "Người học tạo ra mười lăm phần hai mươi cho ba phần tư và nói rằng nhân phần trên và phần dưới với cùng một số sẽ đổi tên các phần mà không thay đổi số lượng."
    },
    {
      "statement": "Đặt một phân số trên trục số từ 0 đến 1. Đọc vị trí của nó theo kích thước của nó.",
      "evidence": "Người học đặt năm phần tám vào bên phải của một nửa và bên trái của một nửa và nói tại sao nó gần một nửa hơn một."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "division",
      "multiplication"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Thanh sô cô la được cắt thành bốn miếng bằng nhau và bạn ăn một miếng. Thanh giống thứ hai của được cắt thành tám miếng bằng nhau và bạn ăn một trong số đó. Mảnh nào lớn hơn và tại sao?",
        "answer": "Quý. Cắt cùng một thanh thành nhiều mảnh hơn sẽ làm cho mỗi mảnh nhỏ hơn, do đó, một phần tám có kích thước bằng một nửa kích thước của một phần tư.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d2",
        "question": "Mười hai chia cho ba có nghĩa là gì, bằng lời nói?",
        "answer": "Hoặc có bao nhiêu nhóm ba người được xếp thành mười hai, hoặc mỗi nhóm chia sẻ bao nhiêu khi chia mười hai thành ba phần bằng nhau. Cả hai câu trả lời đều là bốn.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d3",
        "question": "3 nhân với 4 bằng bao nhiêu và 2 nhân với 4 bằng bao nhiêu?",
        "answer": "12 và 8. Nhân tử số và mẫu số với cùng một số là cách tạo ra một phân số tương đương. Nếu những thông tin này không an toàn, hãy xây dựng chúng với các nhóm bằng nhau trước khi tiếp tục.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Hai người bạn gọi một chiếc bánh pizza cùng cỡ. Một người cắt miếng của cô ấy thành bốn lát và ăn một miếng. Người kia cắt miếng của mình thành tám lát và ăn một miếng. Cả hai đều nói rằng họ đã có một lát. Một trong số họ có số lượng pizza gấp đôi.",
    "why": "Cả hai đều có thể đúng cùng một lúc. Phân số là hai số có hai công việc khác nhau. Số dưới cùng là kích thước của mỗi mảnh. Nó cho biết toàn bộ được cắt thành bao nhiêu mảnh. Số trên cùng đếm số mảnh bạn có. Hầu hết các lỗi về phân số đều đến từ việc hoán đổi hai công việc đó. Bài học này cũng sử dụng phép nhân để tạo ra các phân số bằng nhau. Nếu phép nhân không an toàn, trước tiên hãy xây dựng nó với các nhóm bằng nhau."
  },
  "explanation": [
    {
      "heading": "Phân số đếm các mảnh có cùng kích thước",
      "paragraphs": [
        "Viết phân số dưới dạng hai số nguyên xếp chồng lên nhau bằng một gạch ngang ở giữa. Trong năm phần tám, số thấp hơn được gọi là mẫu số. Nó ghi lại toàn bộ được cắt thành bao nhiêu phần bằng nhau. Số trên được gọi là tử số. Nó đếm xem bạn lấy bao nhiêu mảnh. Mỗi mảnh ở đây là một phần năm, vì vậy năm mảnh trong số chúng tạo thành năm phần tám. Dòng có nghĩa là ra khỏi, không trừ. Đọc phân số thành năm phần, mỗi phần là một phần tám.",
        "Phân số đơn vị có tử số là một. thứ năm là một phân số đơn vị và một phần tám là một phân số khác. mẫu số lớn hơn có nghĩa là mảnh nhỏ hơn. Cắt một chiếc bánh thành năm phần bằng nhau và mỗi phần là một phần năm. Thay vào đó, hãy cắt chiếc bánh đó thành tám phần và mỗi phần nhỏ hơn. Mọi bộ phận đều phải co lại khi tổng thể được chia sẻ theo nhiều cách hơn. Bản thân chiếc bánh đã không phát triển. Vì vậy, một phần tám nhỏ hơn một phần năm, mặc dù tám lớn hơn năm. Số dưới cùng cho bạn biết kích thước của một mảnh. Nó không bao giờ cho bạn biết bạn có bao nhiêu mảnh."
      ]
    },
    {
      "heading": "Một lượng, nhiều tên",
      "paragraphs": [
        "Nhân cả tử số và mẫu số với cùng một số sẽ được một phân số bằng nhau. Lấy một nửa và nhân cả hai số với ba. Bạn nhận được ba phần sáu. Các mảnh bây giờ nhỏ hơn và có nhiều hơn. Tổng lượng vẫn giữ nguyên. Đó là lý do tại sao dấu bằng nằm giữa hai phân số. Bạn đã thay đổi tên, không phải giá trị. Hai phần ba trở thành bốn phần sáu, rồi sáu phần chín, rồi tám phần mười hai. Mỗi bước giữ giá trị như nhau. Quy tắc giả định bạn nhân cả hai số với cùng một giá trị khác 0.",
        "Để so sánh hai phân số, hãy cho chúng cùng mẫu số. Ba phần tư và hai phần ba không thể được so sánh chỉ bằng những con số đứng đầu của chúng. Viết lại ba phần tư thành chín phần mười hai. Viết lại hai phần ba thành tám phần mười hai. Bây giờ các mảnh có kích thước phù hợp, do đó số lượng sẽ quyết định. Chín lớn hơn tám nên ba phần tư lớn hơn. Ý tưởng tương tự đơn giản hóa một phân số. Tìm ước số chung của cả hai số. Mười hai trên mười tám chia trên và dưới cho sáu, được hai phần ba. Dừng lại khi không còn thừa số nào ở trên. Việc hủy giả định thừa số bạn loại bỏ không bằng 0."
      ]
    },
    {
      "heading": "Phân số là một số trên một dòng",
      "paragraphs": [
        "Mỗi phân số là một điểm duy nhất trên trục số. Ba phần tư nằm giữa số không và một. Nó gần với một hơn là bằng không. Khi bạn coi phân số là một điểm, việc so sánh và cộng trở nên dễ dàng hơn. Bạn đang so sánh các vị trí chứ không phải các quy tắc tung hứng. Một phân số lớn hơn 1 như bảy phần tư cũng là một điểm. Bảy phần tư là nhiều hơn một. Viết nó dưới dạng một phần tư và ba phần tư, mà chúng ta gọi là một và ba phần tư. Bảy phần tư chia cho bốn để được một phần còn lại ba. Hỗn số chỉ hiển thị số nguyên bên cạnh phần còn lại.",
        "Dòng số đưa ra một bài kiểm tra nhanh đối với một nửa. Nhân đôi tử số và so sánh nó với mẫu số. Nếu gấp đôi nhỏ hơn thì phân số nằm dưới một nửa. Ba phần tám bằng sáu, tức là ít hơn tám. Vậy ba phần tám là dưới một nửa. Hai phần năm cho bốn, tức là ít hơn năm. Vậy hai phần năm cũng là dưới một nửa. Để chọn giữa chúng, hãy viết lại cả hai với mẫu số chung. Thử nghiệm này vẫn giả định mẫu số là dương."
      ]
    },
    {
      "heading": "Số thập phân và phần trăm đặt tên giống nhau",
      "paragraphs": [
        "Ba phần tư có thể được viết là vô nghĩa điểm bảy năm. Cùng số lượng đó cũng là bảy mươi lăm phần trăm. Việc thay đổi hình thức không bao giờ thay đổi kích thước của số. Phân số, số thập phân và phần trăm là ba cách để viết một giá trị. Nhìn rõ ba phần tư làm cho cả hai chủ đề sau này trở nên đơn giản hơn. Nếu không có bức tranh đó, tỉ lệ phần trăm có thể giống như một tập hợp các thủ thuật. Khoảng cách thực sự sẽ nằm trong ý tưởng phân số. Mang theo cùng một hình ảnh tinh thần trên cả ba hình thức."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Lượng tương tự, được viết theo ba cách. Mỗi dòng là một số. Không ai trong số họ là một tổng.",
      "notation": "3/4 = 0,75 = 75%",
      "caption": "Ba phần tư, không có điểm bảy năm và bảy mươi lăm phần trăm. Cả ba ngồi tại một điểm trên đường dây. Các dấu bằng là đúng. Chỉ có tên thay đổi."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Hai thanh có cùng kích thước. Thanh trên cùng có bốn phần và ba phần được tô bóng. Thanh dưới cùng có tám phần và sáu phần được tô bóng. Cả hai thanh hiển thị số lượng bóng mờ như nhau. Đó là ý nghĩa của ba phần tư bằng sáu phần tám.",
      "notation": "3/4 = 6/8",
      "caption": "Cắt mỗi quý làm đôi. Bạn nhận được gấp đôi số mảnh. Mỗi miếng lớn bằng một nửa. Số lượng bóng mờ không di chuyển. Đó là lý do tại sao nhân cả hai phần vẫn giữ nguyên giá trị.",
      "figure": {
        "spec": {
          "kind": "bar",
          "rows": [
            {
              "parts": [
                {
                  "label": "1/4",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "1/4",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "1/4",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "1/4",
                  "units": 1
                }
              ],
              "totalLabel": "4 phần · tô 3 phần = 3/4"
            },
            {
              "parts": [
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1,
                  "shade": true
                },
                {
                  "label": "",
                  "units": 1
                },
                {
                  "label": "",
                  "units": 1
                }
              ],
              "totalLabel": "8 phần · tô 6 phần = 6/8"
            }
          ]
        },
        "caption": "Thanh trên có 3 trong 4 phần tư được tô màu; thanh dưới có 6 trong 8 phần bằng nhau được tô màu. Cả hai cùng chỉ lượng 3/4 = 6/8."
      }
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Dòng từ 0 đến 1. Nó đánh dấu một nửa, rồi một phần tư, rồi một phần tám. Ba phần tư nằm ở ba phần tư chặng đường. Năm phần tám nằm ngay giữa.",
      "caption": "Vị trí là kích thước. Năm phần tám đã qua một nửa. Năm là hơn một nửa của tám. Bạn có thể thấy điều đó nếu không có số đáy chung.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0,
          "max": 1,
          "ticks": [
            {
              "value": 0,
              "label": "0"
            },
            {
              "value": 0.125,
              "label": "1/8"
            },
            {
              "value": 0.25,
              "label": "1/4"
            },
            {
              "value": 0.375,
              "label": "3/8"
            },
            {
              "value": 0.5,
              "label": "1/2"
            },
            {
              "value": 0.625,
              "label": "5/8"
            },
            {
              "value": 0.75,
              "label": "3/4"
            },
            {
              "value": 0.875,
              "label": "7/8"
            },
            {
              "value": 1,
              "label": "1"
            }
          ],
          "marks": [
            {
              "value": 0.75,
              "label": "3/4 = 6/8",
              "tone": "accent"
            }
          ]
        },
        "caption": "Ba phần tư và sáu phần tám có cùng một điểm, vì việc cắt mỗi phần tư làm đôi sẽ nhân đôi số lượng mà không thay đổi số lượng. Năm phần tám là ở bên trái của điểm đó và ở bên phải của một nửa."
      }
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cái nào lớn hơn, ba phần tám hay hai phần năm? Hãy thể hiện cách bạn quyết định.",
      "steps": [
        {
          "move": "Nhìn vào kích thước mảnh đầu tiên. Một phân số đếm thứ tám. Cái còn lại tính thứ năm. Bạn chưa thể so sánh những con số hàng đầu.",
          "why": "Ba và hai chỉ có thể so sánh được khi cả hai số đếm đều sử dụng cùng một kích thước. Ở đây họ không làm vậy."
        },
        {
          "move": "Viết lại cả hai phân số với bốn mươi ở phía dưới. Ba phần tám trở thành mười lăm bốn mươi. Hai phần năm trở thành mười sáu bốn mươi.",
          "why": "Bốn mươi là số nhỏ nhất mà cả tám và năm đều chia thành. Nhân trên và dưới với cùng một số sẽ giữ nguyên giá trị."
        },
        {
          "move": "So sánh số lượng bốn mươi. Mười lăm là ít hơn mười sáu. Vậy ba phần tám là phân số nhỏ hơn.",
          "why": "Khi các mảnh có cùng kích thước, số trên cùng là số đếm đơn giản. Mười lăm kích thước nhỏ hơn mười sáu kích thước tương tự."
        }
      ],
      "answer": "ba phần tám nhỏ hơn hai phần năm (15/40 so với 16/40, do đó 3/8 < 2/5)"
    },
    {
      "id": "w2",
      "prompt": "Một công thức sử dụng 3/4 túi bột mì. Một người khác sử dụng năm phần sáu. Cái nào sử dụng nhiều hơn và bao nhiêu?",
      "steps": [
        {
          "move": "Tìm đáy chung cho phần tư và phần sáu. Mười hai tác phẩm.",
          "why": "Các mảnh bây giờ có kích cỡ khác nhau. Bạn không thể so sánh hoặc trừ chúng cho đến khi chúng khớp nhau. Mười hai là số nhỏ nhất mà cả bốn và sáu đều chia thành."
        },
        {
          "move": "Chuyển đổi cả hai. Ba phần tư là chín phần mười hai. Năm phần sáu là mười phần mười hai.",
          "why": "Mỗi bước nhân phần trên và phần dưới với cùng một số. Lượng bột không thay đổi. Chỉ có số lượng thay đổi."
        },
        {
          "move": "So sánh mười phần mười hai với chín phần mười hai. Mười trừ chín là một phần mười hai.",
          "why": "Các phần bằng nhau có nghĩa là bạn có thể trừ trực tiếp số đếm. Câu trả lời là một phần mười hai của một cái túi. Nó không phải là một phần mười hai của một công thức."
        }
      ],
      "answer": "năm phần sáu lớn hơn, bằng 1/12 của một chiếc túi"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Một phần tám lớn hơn một phần tư, vì tám lớn hơn bốn.",
      "whyItFails": "Số dưới cùng đếm các mảnh. đáy lớn hơn có nghĩa là mỗi mảnh nhỏ hơn. Cắt một thanh thành tám chứ không phải bốn. Mỗi mảnh có kích thước bằng một nửa. Các số dưới cùng mô tả vết cắt. Họ không mô tả số lượng.",
      "correction": "Đọc phần dưới là kích thước và phần trên là số đếm. Thanh được cắt thành tám có các mảnh nhỏ hơn thanh tương tự được cắt thành bốn. Nhiều mảnh chia sẻ cùng một tổng thể.",
      "contrast": {
        "wrong": "1/8 > 1/4 vì 8 > 4",
        "right": "1/8 < 1/4 vì phần tám có kích thước bằng một nửa phần tư"
      }
    },
    {
      "id": "m2",
      "belief": "Hai phân số có số đáy khác nhau có thể được so sánh bằng cách nhìn vào số trên cùng của chúng.",
      "whyItFails": "Số trên cùng đếm các mảnh. mảnh lớn và mảnh nhỏ không giống nhau. Hai lát lớn và ba lát nhỏ không thể đếm được với nhau. Trước tiên hãy cắt các lát có cùng kích thước. So sánh ngọn một mình trả lời một câu hỏi khác nhau.",
      "correction": "Làm cho các mảnh có cùng kích thước đầu tiên. Tìm một đáy chung, sau đó so sánh số lượng. Hoặc so sánh mỗi phân số với một nửa. Điều đó không cần chuyển đổi.",
      "contrast": {
        "wrong": "3/8 > 2/5 vì 3 > 2",
        "right": "3/8 < 2/5 vì 15/40 < 16/40"
      }
    },
    {
      "id": "m3",
      "belief": "Cộng hai phân số có nghĩa là cộng phần trên và cộng phần dưới.",
      "whyItFails": "Việc thêm phần đáy sẽ thay đổi kích thước của từng phần trong câu trả lời. Sau đó, tổng không được tạo thành từ những phần bạn đã bắt đầu. Một nửa cộng một nửa sẽ thành hai phần tư. Nhưng hai nửa là một. Tổng đã mô tả một hoạt động khác.",
      "correction": "Thêm số lượng các mảnh đã có cùng kích thước. Nếu phần dưới khớp nhau thì chỉ thêm phần trên. Nếu chúng không khớp, hãy chuyển đổi trước. Sau đó thêm phần ngọn.",
      "contrast": {
        "wrong": "1/2 + 1/2 = 2/4",
        "right": "1/2 + 1/2 = 2/2 = 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Cái nào lớn hơn, hai phần ba hay ba phần năm? Hiển thị mẫu số chung bạn đã sử dụng.",
      "hint": "Số nhỏ nhất mà cả ba và năm chia thành là mười lăm. Chuyển đổi cả hai phân số thành phần mười lăm trước khi so sánh.",
      "answer": "hai phần ba lớn hơn: 2/3 = 10/15 và 3/5 = 9/15",
      "feedback": {
        "correct": "Bạn đã chuyển đổi cả hai thành phần mười lăm và so sánh mười với chín. Mẫu số chung là yếu tố khiến cho sự so sánh có thể thực hiện được.",
        "incorrect": "Kiểm tra xem bạn đã chuyển đổi thành số nào. Nếu các phần trên được so sánh trực tiếp, các mảnh vẫn có kích thước khác nhau - trước tiên hãy chuyển đổi cả hai thành phần mười lăm."
      }
    },
    {
      "id": "p2",
      "prompt": "Viết một phân số tương đương với ba phần tư với mẫu số là hai mươi.",
      "hint": "Hỏi bốn đã được nhân với bao nhiêu để đạt được hai mươi, sau đó nhân phần trên với cùng một số.",
      "answer": "mười lăm hai mươi",
      "feedback": {
        "correct": "Bốn lần năm là hai mươi, vậy ba lần năm là mười lăm. Nhân cả hai phần với 5 sẽ đổi tên các phần mà không thay đổi số lượng.",
        "incorrect": "Nếu bạn viết ba phần hai mươi, chỉ có phần dưới thay đổi - điều đó làm cho phân số nhỏ hơn năm lần. Dù bạn nhân phần dưới với bao nhiêu thì hãy nhân phần trên cùng."
      }
    },
    {
      "id": "p3",
      "prompt": "Xếp năm phần tám, một nửa và chín phần mười sáu theo thứ tự, nhỏ nhất trước.",
      "hint": "Mười sáu là mẫu số chung cho cả ba. Chuyển đổi từng phân số trước khi đặt hàng.",
      "answer": "một nửa, rồi chín phần mười sáu, rồi năm phần tám",
      "feedback": {
        "correct": "Trong phần mười sáu, ba phần là tám, chín và mười, nên thứ tự là một nửa, chín phần mười sáu, năm phần tám.",
        "incorrect": "Kiểm tra quy đổi của năm phần tám: tám nhân hai bằng mười sáu, vậy phần trên cũng phải gấp đôi thành mười. Chỉ sắp xếp theo các số đứng đầu sẽ đặt năm phần tám lên đầu tiên thay vì cuối cùng."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Giải thích tại sao một phần tám nhỏ hơn một phần tư. Nói tại sao tám lớn hơn bốn không quyết định được điều đó.",
      "modelAnswer": "Số dưới cùng cho biết toàn bộ được cắt thành bao nhiêu mảnh bằng nhau, do đó, nó mô tả kích thước của từng mảnh thay vì số lượng bạn có. Cắt toàn bộ thành tám mảnh thay vì bốn mảnh sẽ làm cho mỗi mảnh có kích thước bằng một nửa, vì vậy một phần tám là một nửa của một phần tư.",
      "marking": [
        "Nói rằng mẫu số mô tả số lượng (hoặc kích thước) của các mảnh chứ không phải số lượng được lấy.",
        "Sử dụng toàn bộ giống nhau được cắt thành nhiều mảnh hơn, vì vậy mỗi mảnh phải nhỏ hơn.",
        "Kết luận rằng một phần tám nhỏ hơn một phần tư, phù hợp với lý luận."
      ]
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Sam viết một nửa cộng một nửa bằng hai phần tư. Hãy giải thích lỗi sai và đưa ra câu trả lời đúng.",
      "modelAnswer": "Sam đã thêm các mẫu số, làm thay đổi kích thước của các mảnh trong câu trả lời. Một nửa và một nửa đã có cùng kích thước nên chỉ cần thêm các số trên cùng: một cộng một là hai nửa, là một nguyên. Câu trả lời là một, không phải hai phần tư.",
      "marking": [
        "Xác định rằng việc thêm các mẫu số đã thay đổi kích thước của các mảnh.",
        "Nêu rõ rằng các phân số có cùng mẫu số chỉ được cộng bằng cách cộng các tử số.",
        "Đưa ra câu trả lời đúng của một tổng thể."
      ]
    },
    {
      "id": "a3",
      "kind": "diagram",
      "prompt": "Thanh được chia thành bốn phần bằng nhau và ba trong số đó được tô bóng. Nối mỗi mô tả với vị trí trên bản vẽ mà nó mô tả.",
      "modelAnswer": "Mỗi phần trong số bốn phần bằng nhau là một phần tư. Ba trong số chúng được tô màu, vì vậy phần tô bóng là 3/4. Mẫu số là bốn vì toàn bộ được chia thành bốn phần bằng nhau, trong khi tử số là ba vì ba phần đó được tô bóng.",
      "marking": [
        "Nhận biết một phần bằng nhau là một phần tư của tổng thể.",
        "Nhận biết phần không tô bóng là phần tư còn lại.",
        "Nối ba phần tư được tô bóng với phân số ba phần tư.",
        "Kết nối mẫu số bốn với số phần bằng nhau trong tổng thể."
      ],
      "diagram": {
        "width": 360,
        "height": 150,
        "caption": "Một hình chữ nhật chia thành bốn phần dọc bằng nhau. Ba phần bên trái được tô màu, phần bên phải không tô. Vị trí 1 đánh dấu một phần được tô (một phần tư của thanh). Vị trí 2 đánh dấu phần không tô (phần tư cuối cùng). Vị trí 3 đánh dấu phía dưới thanh (toàn bộ được chia thành bốn phần bằng nhau, tức mẫu số). Vị trí 4 đánh dấu phía trên thanh (số phần được tô, ba phần, tức tử số).",
        "shapes": [
          {
            "kind": "rect",
            "x": 20,
            "y": 30,
            "width": 80,
            "height": 70,
            "filled": true
          },
          {
            "kind": "rect",
            "x": 100,
            "y": 30,
            "width": 80,
            "height": 70,
            "filled": true
          },
          {
            "kind": "rect",
            "x": 180,
            "y": 30,
            "width": 80,
            "height": 70,
            "filled": true
          },
          {
            "kind": "rect",
            "x": 260,
            "y": 30,
            "width": 80,
            "height": 70
          }
        ],
        "targets": [
          {
            "id": "t1",
            "x": 60,
            "y": 65
          },
          {
            "id": "t2",
            "x": 300,
            "y": 65
          },
          {
            "id": "t3",
            "x": 180,
            "y": 125
          },
          {
            "id": "t4",
            "x": 140,
            "y": 18
          }
        ],
        "labels": [
          {
            "id": "l1",
            "text": "Một phần được tô: một phần tư của thanh",
            "targetId": "t1"
          },
          {
            "id": "l2",
            "text": "Phần không tô: phần tư cuối cùng",
            "targetId": "t2"
          },
          {
            "id": "l3",
            "text": "Dưới thanh: toàn bộ chia thành bốn phần bằng nhau, tức mẫu số",
            "targetId": "t3"
          },
          {
            "id": "l4",
            "text": "Trên thanh: số phần được tô, ba phần, tức tử số",
            "targetId": "t4"
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Viết một phân số tương đương với hai phần ba với mẫu số là mười hai.",
      "modelAnswer": "8/12",
      "marking": [
        "Nhân mẫu số với bốn để đạt đến mười hai.",
        "Nhân tử số với cùng một thừa số, bốn, để được tám.",
        "Cho biết giá trị không thay đổi vì cả hai phần đều được chia tỉ lệ theo cùng một số."
      ],
      "check": {
        "accepted": [
          "8/12",
          "eight twelfths",
          "eight-twelfths"
        ]
      }
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Đặt năm phần tám trên trục số giữa 0 và một. Nó gần bằng một nửa hay một? Giải thích bằng cách sử dụng vị trí, không phải số thập phân.",
      "modelAnswer": "Năm phần tám là quá một nửa, vì năm lớn hơn một nửa của tám. Một nửa là bốn phần tám, vậy năm phần tám là một phần tám trên một nửa. Đó là ba phần tám dưới một. Một phần tám là khoảng cách nhỏ hơn ba phần tám, vì vậy năm phần tám gần bằng một nửa so với một.",
      "marking": [
        "Xác định năm phần tám giữa một nửa và một, không dưới một nửa.",
        "Dùng phần tám làm đơn vị chung: một nửa là bốn phần tám.",
        "So sánh khoảng cách một phần tám và ba phần tám và kết luận rằng nó gần bằng một nửa."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Hai lớp có cùng quy mô tham gia cùng một bài kiểm tra. Ba phần năm số lượt đậu Lớp A và năm phần tám số lượt đậu Lớp B. Lớp nào có lượt chia sẻ lớn hơn? Quyết định mà không sử dụng tỉ lệ phần trăm. Nói làm sao bạn biết.",
      "whyItTransfers": "Sự so sánh giống như ví dụ đã thực hiện, nhưng mô hình thanh quen thuộc không còn nữa và các đại lượng được mô tả dưới dạng phần của một nhóm chứ không phải là các phần của hình dạng. Người học phải chọn phương pháp hơn là làm theo sơ đồ.",
      "answer": "Loại B: năm phần tám lớn hơn ba phần năm, bởi vì ở độ tuổi bốn mươi, chúng là hai mươi lăm phần bốn mươi so với hai mươi bốn phần bốn mươi.",
      "marking": [
        "Chọn phương pháp so sánh hợp lệ (mẫu số chung hoặc so sánh với một nửa).",
        "Hiển thị các giá trị được chuyển đổi hoặc lý do thiết lập thứ tự.",
        "Đặt tên cho Lớp B và kết nối kết luận với sự so sánh."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Nếu không có máy tính, hãy nói số nào lớn hơn: bảy phần mười hai hoặc bốn phần bảy.",
      "answer": "Bảy phần mười hai: trong tám mươi tư họ là bốn mươi chín tám mươi tư so với bốn mươi tám tám mươi tư. Bảy phần mười hai lớn hơn một phần tám mươi tư, do đó mẫu số chung quyết định nó mặc dù chênh lệch là nhỏ.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Viết điểm sáu dưới dạng phân số ở dạng đơn giản nhất và giải thích mối liên hệ với phần mười.",
      "answer": "Ba phần năm, vì không có điểm sáu là sáu phần mười và cả hai phần đều chia cho hai.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Người học nói rằng một phần chín lớn hơn một phần mười vì chín lớn hơn mười. Bạn sẽ nói gì với họ?",
      "answer": "Số dưới cùng là số phần mà toàn bộ được cắt thành, vì vậy phần thứ chín là phần lớn hơn phần mười - ở đây người học có thứ tự đúng do vô tình và lý do sai nên sẽ trượt ở câu hỏi tiếp theo.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Số dưới cùng là kích thước của mỗi mảnh. Nó được gọi là mẫu số. Số trên cùng đếm các mảnh và nó là tử số.",
    "Nhiều mảnh hơn có nghĩa là mảnh nhỏ hơn. số dưới lớn hơn là phân số nhỏ hơn.",
    "Nhân phần trên và phần dưới với cùng một số. Bạn đổi tên các mảnh. Lượng vẫn giữ nguyên.",
    "Phân số là một số tại một vị trí trên dòng. Số thập phân và tỉ lệ phần trăm có cùng vị trí trong một ký hiệu khác."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi phân số được công bố dưới dạng từ - ba phần tám - và mô hình thanh được mô tả là số phần được tô bóng trên số phần bằng nhau."
    },
    {
      "need": "dyslexia",
      "alternative": "Các đoạn văn ngắn và mỗi ví dụ hoạt động lặp lại ba động tác giống nhau theo cùng một thứ tự, do đó cấu trúc có thể dự đoán được ngay cả khi các con số thay đổi."
    },
    {
      "need": "motor",
      "alternative": "Không có gì trong bài học đòi hỏi phải kéo. Câu trả lời được gõ hoặc chọn và dòng số có thể đọc được mà không cần tương tác."
    },
    {
      "need": "colour-vision",
      "alternative": "Các phần bóng mờ của mô hình thanh được phân biệt bằng mẫu và số lượng bằng văn bản, không chỉ bằng màu sắc."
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
      "attribution": "Objective phrased against the published GCSE mathematics subject content for number.",
      "reproduction": "none",
      "note": "Cited for scope only. No specification or textbook text is reproduced, and no question is copied."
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
      "lessonVersion": "1.1.1"
    }
  ]
};
