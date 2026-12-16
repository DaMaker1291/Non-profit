import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Các phép tính với phân số
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "fraction-ops",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: adding, subtracting, multiplying and dividing fractions, including improper fractions and mixed numbers",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Cộng và trừ các phân số có đáy khác nhau. Viết lại chúng theo mẫu số chung trước. Nói lý do tại sao không thể thêm phần ngọn cho đến khi kích thước phù hợp.",
      "evidence": "Người học viết lại một phần ba và một phần tư thành bốn phần mười hai và ba phần mười hai, đưa ra bảy phần mười hai và nói rằng các kích thước phải khớp nhau trước khi có thể cộng số đếm."
    },
    {
      "statement": "Nhân hai phân số nhỏ hơn 1 dương. Phân số thực có phần trên nhỏ hơn phần dưới. Đọc phép nhân của một số lượng. Cho biết tại sao câu trả lời lại nhỏ hơn một trong hai phân số. Sau đó cho biết tại sao thừa số trên 1 lại làm cho nó lớn hơn.",
      "evidence": "Người học tính hai phần ba của ba phần năm thành sáu phần mười lăm, đơn giản hóa nó thành hai phần năm và giải thích rằng một phần của một phần nhỏ hơn. Họ cũng tính ba nửa nhân tám phần ba bằng bốn và giải thích rằng phân số lớn hơn 1 làm cho tích lớn hơn tám phần ba."
    },
    {
      "statement": "Chia cho một phân số. Hỏi có bao nhiêu số chia phù hợp. Sử dụng điều đó để nói lý do tại sao bạn lật phân số thứ hai và nhân lên.",
      "evidence": "Người học trả lời hai phần ba chia cho một phần sáu là 4, nói rằng bốn phần sáu bằng hai phần ba và xác nhận bằng hai phần ba nhân với sáu trên một."
    },
    {
      "statement": "Thay đổi một số hỗn số thành một phân số lớn hơn 1. Hỗn số là số nguyên và phân số. Một phân số lớn hơn 1 có phần trên ít nhất bằng phần dưới của nó. Thay đổi các số hỗn số trước khi bạn cộng, trừ, nhân hoặc chia.",
      "evidence": "Người học chuyển đổi 2 3/4 thành 11/4, thêm 1 1/2 thành 6/4 để có được 17/4 = 4 1/4, đồng thời giải thích lý do tại sao toàn bộ các phần không thể đơn giản được kết hợp với một phần phân số lớn hơn 1 và để ở đó."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions"
    ],
    "check": [
      {
        "id": "f1",
        "question": "4 trong ba phần tư cho bạn biết điều gì?",
        "answer": "Rằng toàn bộ được cắt thành bốn phần bằng nhau và mỗi phần là một phần tư.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "f2",
        "question": "Một nửa và ba phần sáu có bằng nhau không?",
        "answer": "Có, bởi vì nhân trên và dưới với ba sẽ thay đổi cách viết chứ không phải giá trị của nó.",
        "targets": [
          "fractions"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Công thức yêu cầu 2/3 cốc. Cái bình được đánh dấu ở phần mười hai. Không có gì sai cả. Hai phần ba không phải là một lượng khác nhau trong phần mười hai. Đó là lượng tương tự ở một kích thước khác nhau của một phần. Hầu hết các lỗi phân số là về kích thước của phần đó. Chúng không phải về số học.",
    "why": "Mẫu số cho biết một phần lớn như thế nào. Tử số đếm xem bạn có bao nhiêu phần. Bạn chỉ có thể thêm số lượng khi kích thước khớp nhau. Ba mét cộng bốn mét là bảy mét. Ba mét cộng bốn centimet chưa phải là bảy cái gì cả. Phân số hoạt động theo cách tương tự. Một khi bạn thấy được điều đó, bốn thao tác sẽ diễn ra tiếp theo. Chúng không còn là những quy tắc cần ghi nhớ nữa."
  },
  "explanation": [
    {
      "heading": "Mẫu số là kích thước",
      "paragraphs": [
        "Phân số mang hai thông tin. Số dưới cùng, được gọi là mẫu số, cho biết một phần lớn như thế nào. Phần tư lớn hơn phần sáu vì cùng một phần được cắt thành ít phần hơn. Số trên cùng, được gọi là tử số, đếm xem bạn có bao nhiêu phần. Ba phần tư cộng một phần tư là điều dễ dàng. Cả hai số đếm đều sử dụng cùng một kích thước, vì vậy bốn phần tư tạo nên một tổng thể. Một phần ba cộng với một phần tư không phải là lượng như vậy. Các bộ phận được tính có kích thước khác nhau.",
        "Đo lường hoạt động theo cách tương tự. Ba mét cộng bốn mét là bảy mét. Ba mét cộng bốn cm không phải là bảy cho đến khi bạn chuyển đổi một. Tổng như một phần ba cộng với một phần tư phải được viết lại trước. Cho đến lúc đó số lượng không có nghĩa tương tự. Thấy rằng kích thước khác nhau là phần khó khăn. Số học sau đó là phép tính thông thường."
      ]
    },
    {
      "heading": "Mẫu số chung thay đổi tên chứ không phải số lượng",
      "paragraphs": [
        "Nhân phần trên và phần dưới với cùng một số. Kích thước và số lượng thay đổi cùng nhau. Giá trị không thay đổi. Một phần ba trở thành bốn phần mười hai khi bạn nhân cả hai số với bốn. Các bộ phận nhỏ hơn bốn lần. Có nhiều gấp bốn lần trong số họ. Một phần tư trở thành ba phần mười hai khi bạn nhân cả hai số với ba. Bây giờ cả hai phân số đều đếm thứ mười hai. Đáy chia sẻ đó được gọi là mẫu số chung.",
        "Bất kỳ bội số chung nào cũng được. Bội số chung thấp nhất giữ cho các số nhỏ. Đó là số nhỏ nhất mà cả hai đáy đều chia thành. Mười hai phục vụ phần ba và phần tư. Hai mươi bốn cũng được, nhưng cuối cùng bạn phải đơn giản hóa. Phép trừ cần viết lại tương tự. Lấy đi số lượng các bộ phận cần các bộ phận có cùng kích thước. Không bao giờ thêm các đáy lại với nhau. Hai kích thước được thêm vào sẽ tạo thành một kích thước không thuộc phân số nào."
      ]
    },
    {
      "heading": "Phương tiện nhân của. Chia có nghĩa là có bao nhiêu phù hợp.",
      "paragraphs": [
        "Hai phần ba của ba phần năm có nghĩa là một phần của một phần. Cả hai đều là phân số nhỏ hơn 1 nên đáp án phải nhỏ hơn một trong hai. Nhân số lượng và nhân kích thước. Sáu phần mười lăm rút gọn thành hai phần năm. Bức tranh là một hình chữ nhật được cắt thành năm cột và ba hàng. Hai cột và ba hàng được tô màu. Sự chồng chéo đó là sáu phần mười lăm. Đọc nó như cho thấy tại sao câu trả lời có thể nhỏ. Một nửa là một phần tư chứ không phải một. Quy tắc có một điều kiện. Nếu một trong hai thừa số trên một thì tích lớn hơn thừa số kia. Ba nửa nhân tám phần ba là bốn. Bốn lớn hơn tám phần ba. Ba nửa có nghĩa là một bản rưỡi chứ không phải một phần.",
        "Division hỏi một câu hỏi khác. Có bao nhiêu số chia nằm trong số bị chia? Hai phần ba chia cho một phần sáu hỏi có bao nhiêu phần sáu bằng hai phần ba. Câu trả lời là bốn, vì hai phần ba là bốn phần sáu. Đó là lý do tại sao lật phân số thứ hai và nhân cho cùng một số đếm. Lật được gọi là nhân với nghịch đảo. Nhân với sáu trên một sẽ được tính trực tiếp là thứ sáu. Chia cho một phân số dưới một sẽ cho kết quả lớn hơn số bị chia. Kiểm tra điều đó trước khi bạn tin tưởng vào số học."
      ]
    },
    {
      "heading": "Hỗn số và tên phân số lớn hơn 1 có cùng số lượng",
      "paragraphs": [
        "Hai và ba phần tư có nghĩa là hai phần cộng với ba phần tư. Đó là một số hỗn số. Mỗi tổng thể là bốn phần tư. Hai tổng thể là tám phần tư. Tám phần tư cộng ba phần tư là mười một phần tư. Đó là một phần không đúng. Phần trên to hơn phần dưới. Dạng hỗn số hiển thị kích thước trong nháy mắt. Hình thức không đúng cho phép đếm một kích thước bộ phận. Bốn hoạt động cần điều đó. Không có hình thức nào đúng hơn. Thay đổi giữa chúng không làm thay đổi số lượng.",
        "Thêm hai và ba phần tư vào một rưỡi. Thay đổi cả hai đầu tiên. Hai và ba phần tư là mười một phần tư. Một rưỡi là ba nửa, tức là sáu phần tư. Tổng số là mười bảy phần tư. Mười sáu phần tư tạo nên bốn tổng thể. Còn lại một phần tư. Vì vậy, câu trả lời là bốn và một phần tư. Cộng toàn bộ và các phân số riêng lẻ sẽ được ba và năm phần tư. Đó cũng là bốn phần tư, nhưng chỉ sau khi bạn thay đổi năm phần tư. Dừng lại ở ba và năm phần tư để lại một phân số lớn hơn 1 trong một hỗn số.",
        "Phép nhân và chia cũng bắt đầu từ dạng không đúng. Một rưỡi nhân hai và hai phần ba là ba nửa nhân tám phần ba. Đó là hai mươi bốn phần sáu, hay bốn. Nhân các số nguyên và các phân số riêng biệt sẽ được hai và một phần ba. Đó không phải là bốn. Hỗn số là một số. Bạn không thể tự mình nhân các phần của nó."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Cả hai phân số đều được viết lại ở dạng thứ mười hai. Số lượng bây giờ đề cập đến cùng kích thước của một phần.",
      "notation": "1/3 + 1/4 = 4/12 + 3/12 = 7/12",
      "caption": "Mỗi phần trên và dưới được nhân với cùng một số. Các giá trị không thay đổi. Chỉ có kích thước của các bộ phận thay đổi."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Hình chữ nhật cắt thành năm cột và ba hàng. Ba trong số năm cột được tô màu. Hai trong số ba hàng được tô màu. Sự chồng chéo là sáu phần mười lăm của toàn bộ.",
      "notation": "2/3 × 3/5 = 6/15 = 2/5",
      "caption": "Sự chồng chéo là một phần của một phần. Lưới cho thấy lý do tại sao số lượng nhân lên. Nó là hai trong ba hàng, bên trong ba trong năm cột."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Hai phần ba được đánh dấu ở phần sáu. Mỗi phần ba là hai phần sáu. Vậy hai phần ba là bốn phần sáu.",
      "notation": "2/3 ÷ 1/6 = 4",
      "caption": "Đếm số thứ sáu lên đến hai phần ba. Có bốn. Đó là sự phân chia được trả lời như một câu hỏi về sự phù hợp. Bạn không cần phải lật bất cứ điều gì.",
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
              "value": 0.16666666666666666,
              "label": "1/6"
            },
            {
              "value": 0.3333333333333333,
              "label": "2/6"
            },
            {
              "value": 0.5,
              "label": "3/6"
            },
            {
              "value": 0.6666666666666666,
              "label": "4/6"
            },
            {
              "value": 0.8333333333333334,
              "label": "5/6"
            },
            {
              "value": 1,
              "label": "1"
            }
          ],
          "marks": [
            {
              "value": 0.6666666666666666,
              "label": "2/3"
            }
          ],
          "jump": {
            "from": 0,
            "to": 0.6666666666666666,
            "label": "bốn phần sáu"
          }
        },
        "caption": "Mũi tên đếm thứ sáu từ 0 đến 2/3. Bốn trong số chúng phù hợp chính xác. Dấu tại 2/3 rơi vào tích tắc thứ tư. Vậy số câu trả lời là 2/3 ÷ 1/6. Bạn đo khoảng cách. Bạn không lật bất cứ điều gì."
      }
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Hãy tập 1/3 + 1/4.",
      "steps": [
        {
          "move": "Kích thước các bộ phận khác nhau. Phần ba và phần tư không thể được tính cùng nhau.",
          "why": "Số lượng chỉ có ý nghĩa gì đó khi kích thước phù hợp. Viết lại lượng trước khi bạn thêm."
        },
        {
          "move": "Viết lại cả hai trong phần mười hai. 1/3 = 4/12, sau khi nhân phần trên và phần dưới với 4. 1/4 = 3/12, sau khi nhân với 3.",
          "why": "Thừa số tương tự thay đổi kích thước và số lượng cùng nhau. Giá trị không thay đổi."
        },
        {
          "move": "Thêm số lượng thứ mười hai. 4/12 + 3/12 = 7/12. Kiểm tra xem câu trả lời có nằm trong khoảng từ một phần ba đến một nửa không.",
          "why": "Phần mười hai bây giờ có cùng kích thước, vì vậy đây là phép cộng thông thường. Ước tính xác nhận kích thước của kết quả."
        }
      ],
      "answer": "7/12"
    },
    {
      "id": "w2",
      "prompt": "Hãy tính 2/3 ÷ 1/6 và giải thích tại sao đáp án lại lớn hơn 2/3.",
      "steps": [
        {
          "move": "Đọc phần chia dưới dạng câu hỏi. Có bao nhiêu phần sáu nằm gọn trong hai phần ba?",
          "why": "Việc đọc phù hợp biến một quy tắc thành một số đếm. Nó cho thấy câu trả lời đo lường điều gì trước khi bạn di chuyển bất kỳ ký hiệu nào."
        },
        {
          "move": "Viết lại hai phần ba thành phần sáu. 2/3 = 4/6, vì mỗi phần ba là hai phần sáu.",
          "why": "Mẫu số chung làm cho số lượng có thể so sánh được. Nó thực hiện công việc tương tự như khi bạn thêm."
        },
        {
          "move": "Đếm chúng. Bốn phần sáu vừa vặn nên đáp án là 4. Xác nhận nó với 2/3 × 6/1 = 12/3 = 4.",
          "why": "Lật số chia sẽ nhân với số phần sáu trong một tổng. Đó là cùng một số lượng, đạt trực tiếp."
        }
      ],
      "answer": "4"
    },
    {
      "id": "w3",
      "prompt": "Hãy tập 3 1/3 + 2 1/2.",
      "steps": [
        {
          "move": "Thay đổi cả hai số hỗn số thành phân số lớn hơn 1. 3 1/3 = 10/3 và 2 1/2 = 5/2.",
          "why": "Mỗi số nguyên cộng phần đáy giống như phần phân số. Ba tổng thể là chín phần ba. Hai tổng thể là bốn nửa. Một số lượng của mỗi kích thước bộ phận làm cho việc bổ sung có thể thực hiện được."
        },
        {
          "move": "Sử dụng mẫu số chung là sáu. 10/3 = 20/6 và 5/2 = 15/6. Tổng là 35/6.",
          "why": "Một phần ba và một nửa có kích thước khác nhau. Bạn chỉ có thể thêm số lượng có cùng kích thước. Sáu là số nhỏ nhất mà cả hai đáy đều chia thành."
        },
        {
          "move": "Thay đổi 35/6 trở lại số hỗn số. 35 ÷ 6 = 5 còn lại 5. Câu trả lời là 5 5/6.",
          "why": "Sáu phần sáu tạo nên một tổng thể. Ba mươi sáu phần sáu sẽ là sáu phần. Ba mươi lăm phần sáu là năm số nguyên và năm phần sáu. Đó là lượng tương tự trong hình thức câu hỏi được sử dụng."
        }
      ],
      "answer": "5 5/6"
    },
    {
      "id": "w4",
      "prompt": "So sánh hai tích: 2/3 × 3/5 và 3/2 × 8/3. Nói cái nào lớn hơn trước khi tính. Sau đó tính toán cả hai và giải thích sự khác biệt.",
      "steps": [
        {
          "move": "Hãy nhìn vào các thừa số đầu tiên. Trong 2/3 × 3/5 cả hai đều là phân số nhỏ hơn 1 dưới một. Trong 3/2 × 8/3 thừa số 3/2 lớn hơn một.",
          "why": "Quy tắc kích thước phụ thuộc vào các thừa số, không phụ thuộc vào phép nhân từ. Phân số nhỏ hơn 1 A chiếm một phần. Thừa số trên một chiếm nhiều hơn một bản sao."
        },
        {
          "move": "Đối với 2/3 × 3/5, nhân số lượng và kích thước. 2 × 3 trên 3 × 5 mang lại 6/15. Điều đó đơn giản hóa thành 2/5. Nó thấp hơn cả 2/3 và 3/5.",
          "why": "Hai phần ba của ba phần năm là một phần của ba phần năm. Phần đó cũng ở dưới hai phần ba, vì ba phần năm là dưới một. Cả hai so sánh đều đúng khi cả hai thừa số đều dưới một."
        },
        {
          "move": "Đối với 3/2 × 8/3, hãy nhân lên. 3 × 8 trên 2 × 3 mang lại 24/6, tức là 4. Cái này lớn hơn 8/3, không nhỏ hơn.",
          "why": "Ba nửa là một rưỡi. Một bản rưỡi của tám phần ba phải nhiều hơn tám phần ba. Tích không phải là một phần của một phần ở đây."
        },
        {
          "move": "Phát biểu quy tắc với điều kiện của nó. Hai phân số thực dương nhân với nhau thành một tích nhỏ hơn một trong hai thừa số. Thừa số trên một có thể làm cho tích lớn hơn.",
          "why": "Điều kiện là một phần của quy tắc. Nói rằng phép nhân luôn làm cho phân số nhỏ hơn sẽ mâu thuẫn với tích thứ hai. Khi đó người học không thể biết được câu trả lời nào đáng tin cậy."
        }
      ],
      "answer": "2/3 × 3/5 = 2/5, thấp hơn cả hai thừa số; 3/2 × 8/3 = 4, trên 8/3"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Cộng phần trên và phần dưới: một phần ba cộng với một phần tư là hai phần bảy.",
      "whyItFails": "Mẫu số đặt tên cho kích thước của một phần. Việc cộng các phần đáy sẽ tạo ra một kích thước, một phần bảy, nhỏ hơn cả hai phần. Tổng của hai phân số dương phải lớn hơn một phân số. Hai phần bảy nhỏ hơn một phần ba. Vì thế câu trả lời không thể đúng được. Số lượng đã được thêm vào trong khi kích thước khác nhau. Việc đếm không cho phép điều đó.",
      "correction": "Viết lại cả hai phân số về mẫu số chung trước. Sau đó chỉ cộng các tử số. Một phần ba và một phần tư trở thành bốn phần mười hai và ba phần mười hai. Những thứ đó thêm vào bảy phần mười hai.",
      "contrast": {
        "wrong": "1/3 + 1/4 = 2/7, cộng tử số và mẫu số",
        "right": "1/3 + 1/4 = 4/12 + 3/12 = 7/12, đếm thứ mười hai"
      }
    },
    {
      "id": "m2",
      "belief": "Chia phần trên và phần dưới nữa. Hai phần ba chia cho một phần sáu là hai phần mười tám.",
      "whyItFails": "Tính toán đó trả lời một câu hỏi khác. Phải mất hai phần mười tám của phân số đầu tiên. Nó không đếm được có bao nhiêu phần sáu phù hợp với nó. Hai phần ba nắm giữ bốn phần sáu. Câu trả lời phải lớn hơn 2/3 vì số chia nhỏ hơn một. Hai phần mười tám nhỏ hơn cả hai số trong câu hỏi. Đó là dấu hiệu cho thấy thao tác đã được đọc sai.",
      "correction": "Đọc phép chia xem có bao nhiêu số chia phù hợp. Đếm chúng trên một mẫu số chung. Hoặc lật số chia và nhân. Hai phần ba nhân sáu trên một được bốn.",
      "contrast": {
        "wrong": "2/3 ÷ 1/6 = 2/18, chia phần trên và phần dưới",
        "right": "2/3 ÷ 1/6 = 4, vì bốn phần sáu vừa với hai phần ba"
      }
    },
    {
      "id": "m3",
      "belief": "Nhân toàn bộ phần, sau đó nhân các phần phân số. Vậy 1 1/2 × 2 2/3 = 2 1/3.",
      "whyItFails": "Hỗn số là một số. Nó không phải là một số nguyên cộng với một phân số riêng biệt để tự nhân lên. Một rưỡi là ba nửa. Hai và hai phần ba là tám phần ba. Tích của họ là hai mươi bốn phần sáu, bằng bốn. Nhân một với hai, và một nửa với hai phần ba, sẽ được hai và một phần ba. Con số này nhỏ hơn nhiều vì hầu hết mỗi thừa số đều bị loại bỏ.",
      "correction": "Trước tiên hãy thay đổi mọi hỗn số thành một phân số lớn hơn 1. Sau đó nhân phần trên và phần dưới. Đơn giản hóa. Chỉ thay đổi ngược lại nếu câu hỏi yêu cầu hỗn số.",
      "contrast": {
        "wrong": "1 1/2 × 2 2/3 = 2 1/3, nhân số nguyên và phân số riêng biệt",
        "right": "1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Hãy tập 1/2 + 1/5.",
      "hint": "Một nửa và một phần năm có kích thước khác nhau; tìm một kích thước cả hai có thể được viết vào.",
      "answer": "7/10, vì một nửa là năm phần mười và một phần năm là hai phần mười",
      "feedback": {
        "correct": "Cả hai phân số đều được viết lại thành phần mười trước khi cộng thêm bất kỳ số đếm nào.",
        "incorrect": "Mười phục vụ cả hai phần và phần năm: một nửa là năm phần mười và một phần năm là hai phần mười nên tổng số là bảy phần mười."
      }
    },
    {
      "id": "p2",
      "prompt": "Hãy tập 2/3 × 3/4.",
      "hint": "Đọc nó là 2/3 CỦA 3/4, vì vậy câu trả lời phải nhỏ hơn cả hai.",
      "answer": "1/2, vì sáu phần mười hai rút gọn thành một nửa",
      "feedback": {
        "correct": "Số lượng được nhân lên và kết quả được đơn giản hóa, đồng thời kích thước được kiểm tra theo cả hai phân số.",
        "incorrect": "Nhân các số đếm sẽ có sáu phần mười hai, rút ​​gọn thành một nửa và một nửa nhỏ hơn cả hai phân số."
      }
    },
    {
      "id": "p3",
      "prompt": "Hãy tập 3/4 ÷ 1/8.",
      "hint": "Hỏi có bao nhiêu phần tám vừa với ba phần tư.",
      "answer": "6, vì ba phần tư là sáu phần tám",
      "feedback": {
        "correct": "Phép chia được trả lời là số phần tám, vì vậy quy tắc là không cần thiết.",
        "incorrect": "Mỗi phần tư chứa hai phần tám, vậy ba phần tư chứa sáu, và sáu phần tám là toàn bộ ba phần tư."
      }
    },
    {
      "id": "p4",
      "prompt": "Hãy tập 2 1/4 × 1 1/3.",
      "hint": "Chuyển đổi cả hai số hỗn số thành phân số lớn hơn 1 trước khi nhân. Hai phần tư là chín phần tư, và một phần ba là bốn phần ba.",
      "answer": "3, bởi vì 9/4 × 4/3 = 36/12 = 3",
      "feedback": {
        "correct": "Cả hai hỗn số đều được chuyển đổi trước tiên, do đó toàn bộ các phần không thể được nhân riêng lẻ do nhầm lẫn.",
        "incorrect": "Hai phần tư là 9/4 và một phần ba là 4/3. Phép nhân cho 36/12, đơn giản hóa thành 3; nhân cả phần và phần phân riêng biệt sẽ được 2 1/12 và không bằng nhau."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Hãy tập 2/5 + 1/2.",
      "modelAnswer": "9/10",
      "marking": [
        "Viết lại cả hai phân số thành mẫu số chung là 10 thay vì cộng các tử số và mẫu số.",
        "Cho chín phần mười, lớn hơn một nửa như lẽ ra nó phải thế."
      ],
      "check": {
        "accepted": [
          "9/10",
          "0.9",
          "0,9"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Người học viết một phần ba cộng một phần tư bằng hai phần bảy và nói rằng họ đã cộng phần trên và phần dưới. Giải thích tại sao câu trả lời đó không thể đúng, sau đó đưa ra tổng đúng.",
      "modelAnswer": "Việc cộng các mẫu số sẽ cộng hai kích thước phần, tạo ra kích thước phần bằng một phần bảy không thuộc phân số nào. Tổng của hai phân số dương phải lớn hơn một trong hai phần cộng và hai phần bảy nhỏ hơn một phần ba, do đó nó không đạt được phép kiểm tra không cần tính toán. Các phân số trước tiên phải được viết theo cùng kích thước của một phần: một phần ba là bốn phần mười hai và một phần tư là ba phần mười hai, cộng lại thành bảy phần mười hai.",
      "marking": [
        "Nói rằng các mẫu số đặt tên cho kích thước các bộ phận và không thể thêm vào.",
        "Sử dụng kiểm tra kích thước: tổng phải vượt quá một trong hai phân số.",
        "Viết lại cả hai phân số ở dạng phần mười hai và cho kết quả là bảy phần mười hai."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Hãy tập 4 1/5 − 2 3/4. Đưa ra câu trả lời của bạn dưới dạng số hỗn số.",
      "modelAnswer": "1 9/20",
      "marking": [
        "Chuyển đổi cả hai số hỗn số thành phân số lớn hơn 1: 21/5 và 11/4.",
        "Sử dụng mẫu số chung của 20 và trừ 55/20 khỏi 84/20 để có 29/20.",
        "Chuyển đổi 29/20 trở lại 1 9/20."
      ],
      "check": {
        "accepted": [
          "1 9/20",
          "29/20",
          "1.45",
          "1,45"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "structured",
      "prompt": "Thợ làm bánh có bột mì 3 3/4 kg. Mỗi mẻ bánh đầy đủ đều sử dụng 2/3 kg. Tính toán số lượng lô đầy đủ. Tìm bao nhiêu bột còn lại.",
      "modelAnswer": "3 3/4 = 15/4. Chia cho 2/3 cũng giống như nhân với 3/2: 15/4 × 3/2 = 45/8 = 5 5/8. Vì vậy, toàn bộ lô 5 có thể được thực hiện. Năm lô sử dụng 5 × 2/3 = 10/3 kg. Bột còn lại là 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. 5/8 trong 5 5/8 là năm phần tám của một lô, không phải năm phần tám của một kilôgam.",
      "marking": [
        "Chuyển đổi 3 3/4 thành phân số lớn hơn 1 15/4 (M1).",
        "Thay thế phép chia cho 2/3 bằng phép nhân với 3/2 nghịch đảo của nó hoặc sử dụng phép chia có mẫu số chung tương đương (M1).",
        "Cung cấp 45/8 hoặc 5 5/8 (A1).",
        "Diễn giải thương số dưới dạng toàn bộ lô 5 (A1).",
        "Tìm khối lượng còn lại dưới dạng 5/12 kg, phân biệt nó với phần phân số của số lô (A1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Viết 3 3/4 dưới dạng phân số lớn hơn 1.",
            "marks": 1,
            "answer": 3.75,
            "accepted": [
              "15/4",
              "3,75",
              "3.75"
            ],
            "explanation": "Ba phần tư là mười hai phần tư, và ba phần tư còn lại là mười lăm phần tư. Vậy 3 3/4 = 15/4. Mẫu số vẫn là 4 vì các mảnh vẫn là 1/4."
          },
          {
            "id": "b",
            "prompt": "Hãy tập 3 3/4 ÷ 2/3. Hãy thể hiện kết quả làm việc của bạn và đưa ra câu trả lời dưới dạng hỗn số.",
            "marks": 2,
            "answer": 5.625,
            "accepted": [
              "45/8",
              "5 5/8",
              "5,625",
              "5625",
              "5.625",
              "5 625"
            ],
            "method": {
              "id": "b:M1",
              "marks": 1,
              "prompt": "Hiển thị phép chia được chuyển thành phép nhân với nghịch đảo hoặc phép chia có mẫu số chung tương đương.",
              "accept": [
                "15/4 × 3/2",
                "15/4 * 3/2",
                "15/4 ÷ 2/3",
                "45/12 ÷ 8/12",
                "45/12 / 8/12",
                "45 ÷ 8",
                "3 3/4 ÷ 2/3"
              ],
              "label": "một phép chia đúng cho 2/3 (nhân với 3/2 hoặc chia các phần tám thành các phần mười hai)"
            },
            "explanation": "15/4 ÷ 2/3 có nghĩa là có bao nhiêu hai phần ba vừa với mười lăm phần tư. Chia cho một phân số là nhân với nghịch đảo của nó: 15/4 × 3/2 = 45/8. Bốn mươi lăm phần tám là năm số nguyên và năm phần tám, vì vậy 5 5/8. Phương pháp mẫu số chung cho cùng số đếm: 45/12 ÷ 8/12 = 45 ÷ 8 = 5 5/8. Đối ứng là 3/2, không phải 2/3: câu hỏi không phải là yêu cầu 2/3 số bột."
          },
          {
            "id": "c",
            "prompt": "Người làm bánh có thể làm được bao nhiêu mẻ ĐẦY ĐỦ?",
            "marks": 1,
            "answer": 5,
            "accepted": [
              "5",
              "5 batches",
              "five"
            ],
            "explanation": "Bộ phận này đưa ra các lô 5 5/8. Năm mẻ đầy đủ sử dụng 5 × 2/3 = 10/3 = 3 1/3 kg, và lượng bột còn lại không đủ cho một mẻ 2/3 kg khác. Vì vậy người thợ làm bánh có thể làm cả mẻ 5. Phần phân số của thương là một phần của lô chứ không phải số kilôgam."
          },
          {
            "id": "d",
            "prompt": "Hỏi còn lại bao nhiêu bột? Đưa ra câu trả lời của bạn bằng kilogam.",
            "marks": 1,
            "answer": 0.4166666666666667,
            "tolerance": {
              "abs": 0.0001
            },
            "accepted": [
              "5/12",
              "5/12 kg",
              "5/12kg",
              "0,4167",
              "0.4167",
              "0,417",
              "0417",
              "0.417",
              "0 417"
            ],
            "unit": "kg",
            "explanation": "Năm lô sử dụng 5 × 2/3 = 10/3 kg. Trừ đi số bột mà người làm bánh đã bắt đầu bằng: 15/4 − 10/3 = 45/12 − 40/12 = 5/12 kg. 5/8 trong 5 5/8 là năm phần tám của một lô, không phải năm phần tám của một kilôgam. Một lô là 2/3 kg nên phần còn lại là 5/8 × 2/3 = 5/12 kg, phù hợp với phép trừ."
          }
        ]
      }
    },
    {
      "id": "a5",
      "kind": "structured",
      "prompt": "Hãy tập 2 1/3 × 3/4. Hiển thị công việc của bạn. Đưa ra câu trả lời của bạn dưới dạng hỗn số ở dạng đơn giản nhất.",
      "modelAnswer": "2 1/3 = 7/3. Nhân tử số và mẫu số sẽ được 7/3 × 3/4 = 21/12. Thừa số chung của 3 triệt tiêu: 21/12 = 7/4, tức là 1 3/4. Câu trả lời phải lớn hơn 3/4 khi nhân với một số lớn hơn một và nhỏ hơn 2 1/3 khi nhân với một số nhỏ hơn một.",
      "marking": [
        "Chuyển đổi 2 1/3 thành phân số lớn hơn 1 7/3 (M1).",
        "Nhân tử số và mẫu số, sau đó rút gọn 21/12 thành 7/4 hoặc 1 3/4 (A1)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Viết 2 1/3 dưới dạng phân số lớn hơn 1.",
            "marks": 1,
            "answer": 2.3333333333333335,
            "tolerance": {
              "abs": 0.0001
            },
            "accepted": [
              "7/3",
              "2,3333",
              "2.3333",
              "2,333",
              "2333",
              "2.333",
              "2 333"
            ],
            "explanation": "Hai cái nguyên là sáu phần ba, vì mỗi cái nguyên chứa ba phần ba. Cộng thêm một phần ba: sáu phần ba cộng với một phần ba là bảy phần ba, vậy 2 1/3 = 7/3. Mẫu số vẫn là ba vì các mảnh vẫn là phần ba."
          },
          {
            "id": "b",
            "prompt": "Hãy tập 2 1/3 × 3/4. Đưa ra câu trả lời của bạn dưới dạng hỗn số ở dạng đơn giản nhất.",
            "marks": 1,
            "answer": 1.75,
            "accepted": [
              "7/4",
              "1 3/4",
              "1,75",
              "1.75"
            ],
            "explanation": "Sử dụng phân số lớn hơn 1: 7/3 × 3/4 = 21/12. Cả 21 và 12 đều chia cho ba, vì vậy 21/12 = 7/4. Bảy phần tư là một trọn và ba phần tư, được viết là 1 3/4. Ba ở tử số và ba ở mẫu số triệt tiêu nhau trước khi nhân, đây là cách đơn giản hóa tương tự được thực hiện trước đó."
          }
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Thợ làm bánh có 4 cốc bột và mỗi ổ bánh cần 2/3 một cốc. Học sinh tính ra 4 × 2/3 = 8/3 và nói rằng các em có thể nướng hai chiếc bánh mì nhỏ. Cho đúng số lượng ổ bánh mì. Giải thích thao tác mà câu hỏi yêu cầu.",
      "whyItTransfers": "Người học phải quyết định xem tình huống đó là câu hỏi một phần hay câu hỏi bao nhiêu phần phù hợp, sau đó chọn thao tác phù hợp. Phép tính trong cả hai bài đọc đều dễ dàng; việc đọc là một khái niệm và nó vô hình trong một phép tính đơn thuần.",
      "answer": "Sáu ổ bánh mì, vì 4 ÷ 2/3 = 4 × 3/2 = 12/2 = 6: câu hỏi hỏi có bao nhiêu hai phần ba vừa với bốn chiếc cốc, vậy đó là phép chia. Phép nhân sẽ cho biết lượng bột mà 2 và 2/3 ổ bánh mì đã sử dụng, đây là một hướng sai - nó trả lời là bao nhiêu chứ không phải bao nhiêu.",
      "marking": [
        "Tặng ổ bánh 6.",
        "Viết phép chia 4 ÷ 2/3 và đánh giá nó hoặc đếm hai phần ba đến bốn.",
        "Giải thích rằng phép nhân sẽ trả lời là dùng bao nhiêu bột chứ không phải là đủ bao nhiêu ổ bánh."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Hãy tập 1/4 + 1/8.",
      "answer": "3/8, bởi vì một phần tư là hai phần tám và thêm một phần tám là ba.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Hãy tập 3/5 × 5/6.",
      "answer": "1/2, bởi vì mười lăm phần ba mươi rút gọn thành một nửa.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hãy tính 5/6 − 1/3 và giải thích tại sao mẫu số chung thứ sáu là mẫu số chung hữu ích.",
      "answer": "1/2. Một phần ba là hai phần sáu, và năm phần sáu trừ hai phần sáu là ba phần sáu, rút ​​gọn thành một nửa. Số thứ sáu có hiệu quả vì mẫu số hiện tại đã là bội số của ba.",
      "when": "month-later"
    },
    {
      "id": "x4",
      "prompt": "Chuyển đổi 3 2/5 thành một phân số lớn hơn 1, sau đó nhân nó với 5/17 và rút gọn.",
      "answer": "3 2/5 = 17/5. Nhân với 5/17 sẽ được 85/85, chính là 1. Việc chuyển đổi lần đầu tiên cho ra thừa số chung 17 và 5.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Mẫu số đặt tên cho kích thước của một phần. Tử số đếm những phần đó.",
    "Chỉ cộng hoặc trừ khi kích thước khớp nhau. Viết lại mẫu số chung trước.",
    "Nhân hai phân số nhỏ hơn 1 sẽ tìm được một phần của một phần. Tích nhỏ hơn một trong hai thừa số. Thừa số trên một có thể làm cho nó lớn hơn.",
    "Phép chia hỏi có bao nhiêu số chia phù hợp. Đó là lý do tại sao việc lật số chia và nhân sẽ cho cùng một số đếm.",
    "Hỗn số là số nguyên cộng với một phân số. Thay đổi nó thành một phân số lớn hơn 1 trước khi bạn cộng, trừ, nhân hoặc chia."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi phân số được đọc dưới dạng số đếm và kích thước bằng từ cũng như trong ký hiệu, vì vậy mẫu số không bao giờ được nghe dưới dạng số thứ hai cần cộng."
    },
    {
      "need": "dyslexia",
      "alternative": "Bước mẫu số chung được viết thành hai dòng riêng biệt trước phần tính tổng, do đó việc viết lại và cộng không bao giờ nằm ​​trên một dòng đông đúc."
    },
    {
      "need": "motor",
      "alternative": "Câu trả lời có thể được nhập dưới dạng tử số và mẫu số riêng biệt, do đó không cần phải vẽ phân số xếp chồng lên nhau trong một trường duy nhất."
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
