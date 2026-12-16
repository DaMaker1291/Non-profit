import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Mạch điện
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "electricity-circuits",
  "version": "1.0.0",
  "subject": "physics",
  "curriculum": {
    "reference": "GCSE Physics, electricity: current, potential difference and resistance",
    "level": "Key Stage 3 to GCSE",
    "note": "Scope cited from the published subject content; no specification text reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Sử dụng mối liên hệ giữa hiệu điện thế, dòng điện và điện trở. Tìm một trong ba số khi biết hai số còn lại.",
      "evidence": "Với nguồn điện 12 vôn điều khiển ba ampe, người học sẽ sắp xếp lại điện trở bằng hiệu điện thế chia cho dòng điện và trả lời là 4 ohm với thiết bị."
    },
    {
      "statement": "Dự đoán những gì được chia sẻ trong một mạch nối tiếp và trong một mạch song song. Nói xem đó là sự khác biệt cường độ dòng điện hay tiềm năng. Chứng minh dự đoán từ bảo tồn.",
      "evidence": "Người học nói rằng dòng điện bằng nhau tại mọi điểm trong một vòng nối tiếp vì điện tích không thể chồng lên nhau và hiệu điện thế tăng thêm do năng lượng trên mỗi coulomb được truyền theo từng giai đoạn."
    },
    {
      "statement": "Giải thích tại sao bóng đèn thứ hai mắc song song vẫn sáng như trước. Giải thích tại sao bóng đèn thứ hai nối tiếp làm mờ cả hai bóng đèn.",
      "evidence": "Người học gán trường hợp song song cho mỗi nhánh có hiệu điện thế cung cấp đầy đủ và trường hợp nối tiếp cho hiệu điện thế cung cấp được chia sẻ giữa hai điện trở."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "energy-conservation"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Pin sẽ làm gì với dòng điện chạy qua nó?",
        "answer": "Nó cung cấp năng lượng cho điện tích. Mỗi Coulomb rời đi với nhiều năng lượng hơn khi nó đến. Năng lượng trên mỗi coulomb là sự khác biệt tiềm năng.",
        "targets": [
          "energy-conservation"
        ]
      },
      {
        "id": "d2",
        "question": "Đèn pin sử dụng năng lượng 20 joules trong bốn giây. Sức mạnh của nó là gì và con số này có ý nghĩa gì?",
        "answer": "Năm watt. Điều đó có nghĩa là năm joules năng lượng được truyền đi mỗi giây.",
        "targets": [
          "energy-conservation"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Hai bóng đèn giống hệt nhau. Một pin. Đấu dây lần lượt từng cái một. Cả hai đều trông mờ mịt. Bây giờ nối chúng cạnh nhau. Cung cấp cho mỗi bóng đèn đường dẫn riêng trở lại pin. Cả hai đều sáng như chỉ một bóng đèn.",
    "why": "Các bóng đèn không thay đổi. Pin không thay đổi. Vì vậy, sự khác biệt phải nằm ở những gì mỗi bóng đèn nhận được. Mạch là một câu chuyện năng lượng được kể bằng hai loại tiền tệ. Dòng điện tích chảy và không bao giờ được sử dụng hết. Năng lượng cho mỗi lần tích điện được chuyển giao và sử dụng hết. Hãy tách hai cái đó ra, và chủ đề này rất đơn giản."
  },
  "explanation": [
    {
      "heading": "Cường độ dòng điện là điện tích đi qua, không phải điện tích đã sử dụng hết",
      "paragraphs": [
        "Mạch là một đường dẫn kín để tích điện. Cường độ dòng điện là tốc độ mà điện tích đi qua một điểm. Chúng tôi đo nó bằng ampe. Một ampe là một coulomb mỗi giây. Coulomb là một lượng điện tích lớn. Điện tích không bao giờ được thực hiện và không bao giờ bị mất. Vì vậy, trong một vòng lặp, cùng một điện tích sẽ đi qua mọi điểm. Dòng điện trước bóng đèn và sau bóng đèn đều như nhau.",
        "Bóng đèn không sử dụng hết dòng điện. Nó lấy năng lượng từ điện tích đi qua. Đó là lý do tại sao ampe kế chỉ số giống nhau ở mọi nơi trong vòng lặp nối tiếp. Ampe kế là đồng hồ đo dòng điện. Hai số đọc ở hai bên của một thành phần không phải là trước và sau. Nếu dòng điện cạn kiệt, điện tích sẽ tích tụ bên trong bóng đèn. Không có gì trong vật lý cho phép điều đó."
      ]
    },
    {
      "heading": "Sự khác biệt tiềm năng là năng lượng trên mỗi lần tích điện và đó là những gì được chia sẻ",
      "paragraphs": [
        "Pin cung cấp cho mỗi coulomb một lượng năng lượng nhất định. Khi điện tích đi qua một bộ phận, một phần năng lượng sẽ thoát ra dưới dạng ánh sáng và nhiệt. Sự khác biệt tiềm năng giữa thành phần đó sẽ tính năng lượng. Đó là năng lượng được truyền cho mỗi coulomb đi qua. Đơn vị của nó là volt. Một volt là một joule trên coulomb. Vì vậy, số và đơn vị của nó đều là một phần của câu trả lời.",
        "Trong một vòng lặp nối tiếp, điện tích lần lượt truyền qua từng thành phần. Năng lượng trên mỗi coulomb được phân bổ theo từng giai đoạn. Vì vậy, sự khác biệt tiềm năng thêm vào hiệu điện thế cung cấp. Trong mạch song song, mỗi nhánh nằm thẳng qua nguồn. Mỗi nhánh nhận được toàn bộ năng lượng trên mỗi coulomb. Vì vậy, mỗi nhánh có hiệu điện thế cung cấp đầy đủ. Dòng điện sau đó sẽ tách ra vì điện tích có nhiều tuyến đường. Vôn kế đo hiệu điện thế. Nó được kết nối xuyên suốt một thành phần, không phù hợp với nó."
      ]
    },
    {
      "heading": "Sự phản điện trở là sự đối lập tạo ra dòng chảy",
      "paragraphs": [
        "Điện trở đo lường mức độ một thành phần chống lại dòng điện. Đơn vị của nó là ohm. Đối với một bộ phận ở nhiệt độ ổn định, dòng điện tỉ lệ thuận với hiệu điện thế. Tỉ lệ có nghĩa là cái này tăng gấp đôi khi cái kia tăng gấp đôi. Hằng số trong liên kết đó là điện trở. Vì vậy, sự khác biệt tiềm năng bằng điện trở cường độ dòng điện. Sắp xếp lại là kỹ năng hàng ngày. Điện trở là hiệu điện thế chia cho dòng điện. Dòng điện là hiệu điện thế chia cho điện trở.",
        "Quy tắc đó giả định nhiệt độ không đổi. Bóng đèn dây tóc nóng lên khi nó phát sáng. Điện trở của nó tăng lên khi nó nóng hơn. Vì vậy, đồ thị của dòng điện và đường cong hiệu điện thế. Đường này không thẳng. Đặt tên giả định là một phần của việc sử dụng phương trình một cách trung thực. Một số thành phần phá vỡ giả định có mục đích. Điện trở nhiệt thay đổi điện trở theo nhiệt độ. Diode chỉ cho dòng điện đi qua một chiều."
      ]
    },
    {
      "heading": "Nối tiếp và song song là hệ quả, không phải quy ước",
      "paragraphs": [
        "Trong nối tiếp có một con đường. Dòng chảy không còn nơi nào khác để đi. Vì vậy, nó giống nhau trong suốt vòng lặp. Các điện trở tăng thêm vì điện tích lần lượt được đẩy qua từng chướng ngại vật. Song song có một số con đường. Dòng điện phân chia giữa chúng. Tổng điện trở giảm. Đường dẫn mới của giúp dòng điện tích dễ dàng di chuyển hơn. Vì vậy, mạch song song sẽ hút nhiều dòng điện hơn từ cùng một nguồn cung cấp.",
        "Cả hai quy tắc đều xuất phát từ hai sự thật giống nhau. Điện tích được bảo toàn tại điểm giao nhau. Năng lượng trên mỗi coulomb được bảo toàn xung quanh một vòng lặp. Người học có thể rút ra các quy tắc có thể bắt đầu một câu hỏi mới. Câu hỏi đó có thể là câu hỏi họ chưa từng thấy. Người học đã ghi nhớ 'các phần bổ sung trong nối tiếp' không có gì để học lại. Mạch kết hợp cần cả hai quy tắc cùng một lúc."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "physics.equation",
      "body": "Mối liên hệ giữa sự khác biệt tiềm năng, dòng điện và điện trở. Sắp xếp lại trước khi bạn thay thế. Sau đó, số lượng bạn muốn chỉ ở bên trái.",
      "notation": "V = I R",
      "caption": "V là hiệu điện thế tính bằng vôn. I là dòng điện tính bằng ampe. R là điện trở tính bằng ohm. Phương trình đúng cho một thành phần ở nhiệt độ không đổi.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "I (A)",
          "yLabel": "U (V)",
          "xMin": 0,
          "xMax": 1,
          "yMin": 0,
          "yMax": 16,
          "points": [
            {
              "x": 0.2,
              "y": 4
            },
            {
              "x": 0.4,
              "y": 8
            },
            {
              "x": 0.6,
              "y": 12
            }
          ],
          "line": {
            "gradient": 20,
            "intercept": 0
          }
        },
        "caption": "Định luật Ôm: đồ thị hiệu điện thế U theo cường độ dòng điện I là đường thẳng; ở đây điện trở là 20 Ω vì U = 20I."
      }
    },
    {
      "id": "r2",
      "kind": "physics.units",
      "body": "Mỗi ký hiệu là một đại lượng có đơn vị. Đơn vị là yếu tố làm cho câu trả lời có thể kiểm tra được.",
      "notation": "U tính bằng vôn (V) · I tính bằng ampe (A) · R tính bằng ôm (Ω) · P tính bằng oát (W)",
      "caption": "Câu trả lời là bốn không phải là câu trả lời. Bốn ohms là một câu trả lời. Bốn volt sẽ là một tuyên bố khác về mạch điện."
    },
    {
      "id": "r3",
      "kind": "physics.model",
      "body": "Hai mạch cạnh nhau. Trong mạch nối tiếp có một đường đi qua cả hai bóng đèn. Cùng một dòng điện chạy qua mỗi bóng đèn. Hiệu điện thế cung cấp phân chia giữa chúng. Trong mạch song song mỗi bóng đèn có một nhánh riêng. Mỗi nhánh có hiệu điện thế cung cấp đầy đủ. Dòng điện phân chia giữa các nhánh.",
      "notation": "nối tiếp: một đường đi · song song: hai nhánh trên cùng nguồn",
      "caption": "Các mũi tên quan trọng. Dòng điện nối tiếp có một đường đi. Song song đó, nó tách ra ở điểm nối và nối lại. Nhãn hiệu điện thế được ghi trên mỗi nhánh. Nó không được viết trên toàn bộ mạch."
    },
    {
      "id": "r4",
      "kind": "physics.graph",
      "body": "Dòng điện chống lại hiệu điện thế, đối với điện trở cố định và đối với bóng đèn dây tóc. Điện trở cho một đường thẳng đi qua gốc tọa độ. Đường cong bóng đèn tăng lên khi nó nóng lên. Sức đề điện trở của nó tăng lên với nó.",
      "notation": "điện trở: đường thẳng qua gốc · bóng đèn: đường cong dốc dần rồi thoải ra",
      "caption": "Hệ số góc của đường thẳng bằng một trên điện trở. Hệ số góc có nghĩa là hệ số góc. Đường cong không phải là một sai lầm. Giả định nhiệt độ không đổi đã không còn được giữ vững."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Nguồn cung cấp 12 volt truyền dòng điện ba ampe qua một điện trở. Tìm điện trở của nó.",
      "steps": [
        {
          "move": "Viết phương trình. Sắp xếp lại theo số lượng yêu cầu: R = V / I.",
          "why": "Câu hỏi đưa ra V và I. Nó yêu cầu R. Vì vậy, R phải ở một mình trước khi bất kỳ số nào được nhập. Thay thế trước và sắp xếp lại sau là nơi bắt đầu xảy ra lỗi."
        },
        {
          "move": "Thay thế các giá trị: R = 12 / 3.",
          "why": "Hiệu điện thế 12 vôn và ba ampe đã có sẵn ở đúng đơn vị. Vì vậy không cần chuyển đổi. Viết đơn vị bên cạnh các số cho biết ý nghĩa của phép chia."
        },
        {
          "move": "Tính và nêu đơn vị: R = 4 Ω.",
          "why": "Vôn chia cho ampe sẽ cho ra ohm. trần bốn không cho biết đó là đơn vị nào. Nó có thể là 4 ohm, 4 volt hoặc 4 ampe."
        }
      ],
      "answer": "4 Ω"
    },
    {
      "id": "w2",
      "prompt": "Hai điện trở 6 ohm được mắc nối tiếp qua nguồn điện 12 volt. Tìm cường độ dòng điện qua mạch và hiệu điện thế giữa mỗi điện trở.",
      "steps": [
        {
          "move": "Tìm tổng điện trở: R = 6 + 6 = 12 Ω.",
          "why": "Trong nối tiếp điện tích lần lượt đi qua cả hai điện trở. Thế là hai trở ngại cộng lại. Dòng điện giống nhau chạy qua mỗi cái."
        },
        {
          "move": "Sắp xếp lại V = I R để có được dòng điện một mình. Sau đó là I = V / R = 12 / 12.",
          "why": "Hiệu điện thế cung cấp tác động lên toàn bộ tổ hợp nối tiếp. Vì vậy tổng điện trở là ước số phù hợp cho tổng dòng điện."
        },
        {
          "move": "Tính toán: I = 1 A. Sau đó tìm từng điểm khác biệt tiềm năng: V = I R = 1 × 6.",
          "why": "Dòng điện qua cả hai điện trở là như nhau. Vì vậy, mỗi người mất một amp. Mỗi hiệu điện thế là sáu volt. Cả hai thêm vào nguồn cung cấp mười hai volt. Sự bổ sung đó là việc kiểm tra sổ sách kế toán năng lượng."
        }
      ],
      "answer": "1 A, với 6 V trên mỗi điện trở"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Dòng điện được sử dụng hết khi nó chạy quanh mạch. Vì vậy, bóng đèn sử dụng một phần của nó.",
      "whyItFails": "Điện tích được bảo toàn. Nếu bóng đèn sử dụng hết dòng điện, điện tích sẽ tích tụ bên trong bóng đèn. Không có gì trong vật lý cho phép điều đó. Những gì bóng đèn cần là năng lượng, không phải điện tích. Vậy cường độ dòng điện sau bóng đèn bằng cường độ dòng điện trước bóng đèn.",
      "correction": "Giữ hai loại tiền tệ cách nhau. Điện tích chảy quanh vòng và không bao giờ dùng hết. Năng lượng mỗi lần tích điện được chuyển giao tại mỗi thành phần. Một ampe kế đọc cùng một giá trị quanh một vòng lặp nối tiếp. Việc đọc vôn kế là một trong những thay đổi.",
      "contrast": {
        "wrong": "dòng điện sau bóng đèn nhỏ hơn vì bóng đèn đã sử dụng hết điện",
        "right": "cường độ dòng điện là như nhau; bóng đèn truyền năng lượng từ điện tích đi qua nó"
      }
    },
    {
      "id": "m2",
      "belief": "Hiệu điện thế ở mọi nơi trong mạch nối tiếp đều như nhau.",
      "whyItFails": "Sự khác biệt tiềm năng là năng lượng được truyền trên mỗi coulomb. Trong một vòng lặp nối tiếp, mỗi coulomb lần lượt đi qua từng thành phần. Giả sử mọi thành phần đều lấy hiệu điện thế cung cấp đầy đủ. Khi đó điện tích sẽ thu được năng lượng mà nó chưa bao giờ được cung cấp. Vì vậy, sự khác biệt tiềm năng phải thêm vào hiệu điện thế cung cấp.",
      "correction": "Trong nối tiếp dòng điện ở mọi nơi đều như nhau. Sự khác biệt tiềm năng thêm vào. Song song đó, sự khác biệt tiềm năng là như nhau ở mọi nhánh. Các dòng điện thêm vào. Hai quy tắc là hình ảnh phản chiếu của nhau.",
      "contrast": {
        "wrong": "loạt: 12 V trên mỗi hai bóng đèn",
        "right": "sê-ri: 6 V trên mỗi bóng đèn trong số hai bóng đèn bằng nhau, thêm vào 12 V"
      }
    },
    {
      "id": "m3",
      "belief": "Thêm một bóng đèn thứ hai song song làm cho mạch khó đẩy dòng điện qua hơn. Thế là cả hai bóng đèn đều mờ.",
      "whyItFails": "Nhánh song song cung cấp một tuyến đường sạc khác. Điều đó làm cho nó dễ chảy hơn, không khó hơn. Tổng điện trở giảm, do đó nguồn cung cấp nhiều dòng điện hơn. Mỗi nhánh vẫn nằm thẳng qua nguồn cung. Vì vậy, mỗi bóng đèn vẫn giữ được hiệu điện thế đầy đủ và vẫn sáng như trước.",
      "correction": "Trong nối tiếp các điện trở thêm. Mọi thành phần đều dùng chung hiệu điện thế nên cả hai đều mờ. Song song mỗi nhánh nhìn thấy hiệu điện thế cung cấp đầy đủ. Độ sáng không thay đổi và pin cung cấp tổng dòng điện nhiều hơn.",
      "contrast": {
        "wrong": "song song: hai bóng đèn chia sẻ 12 V, do đó mỗi bóng đèn có 6 V",
        "right": "song song: mỗi nhánh nhận được 12 V và dòng điện cộng thêm"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Điện trở có điện trở 8 ohm mang dòng điện hai ampe. Sự khác biệt tiềm năng trên nó là gì?",
      "hint": "Bạn được yêu cầu V và phương trình đã chỉ có V ở bên trái.",
      "answer": "16 V",
      "feedback": {
        "correct": "Bạn đã thay thế vào V = I R và giữ nguyên đơn vị: hai ampe nhân tám ohm là mười sáu vôn.",
        "incorrect": "Kiểm tra số lượng bạn đã tính toán. Chia thay vì nhân sẽ cho một phần tư, đây là câu trả lời giống như điện trở cho câu hỏi về hiệu điện thế."
      }
    },
    {
      "id": "p2",
      "prompt": "Ba bóng đèn giống hệt nhau mắc nối tiếp vào nguồn điện 12V. Hiệu điện thế giữa mỗi bóng đèn là bao nhiêu và dòng điện chạy qua mỗi bóng đèn là bao nhiêu nếu mỗi bóng đèn có điện trở 4 ohm?",
      "hint": "Hiệu điện thế cung cấp được chia đều vì các bóng đèn giống hệt nhau. Tìm tổng điện trở trước, sau đó là dòng điện.",
      "answer": "4 V trên mỗi bóng đèn và dòng điện 1 A",
      "feedback": {
        "correct": "Hiệu điện thế 12 volt dùng chung giữa ba bóng đèn giống hệt nhau là 4 volt, mỗi bóng đèn 12 volt trên 12 ohm là một amp.",
        "incorrect": "Nếu bạn cấp cho mỗi bóng đèn 12 vôn thì hiệu điện thế sẽ tăng thêm 36 vôn từ nguồn điện 12 vôn. Trong loạt các hiệu điện thế chia sẻ và cường độ dòng điện là chung."
      }
    },
    {
      "id": "p3",
      "prompt": "Hai bóng đèn được mắc song song qua nguồn điện 6V. Mỗi cái có điện trở 3 ohm. Tìm dòng điện trong mỗi nhánh. Sau đó tìm tổng dòng điện từ nguồn cung cấp.",
      "hint": "Mỗi nhánh nằm ngay đối diện với nguồn điện, vì vậy mỗi nhánh có đủ 6 volt. Trước tiên hãy xử lý một nhánh.",
      "answer": "2 A ở mỗi nhánh, tổng cộng là 4 A",
      "feedback": {
        "correct": "Mỗi nhánh nhận đủ sáu vôn và rút ra hai ampe, và dòng điện tăng thêm tại điểm nối vì điện tích được bảo toàn.",
        "incorrect": "Nếu bạn giảm một nửa hiệu điện thế giữa các nhánh, bạn coi mạch song song như thể nó nối tiếp. Mỗi nhánh được kết nối thẳng qua nguồn cung cấp."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Giải thích tại sao bóng đèn thứ hai song song không làm mờ bóng đèn thứ nhất. Giải thích tại sao bóng đèn nối tiếp thứ hai lại làm được điều đó.",
      "modelAnswer": "Song song, mỗi nhánh nằm thẳng qua nguồn cung. Vì vậy, mỗi bóng đèn có sự khác biệt tiềm năng cung cấp đầy đủ. Mỗi bóng đèn truyền cùng một năng lượng trên mỗi coulomb như trước. Nguồn cung cấp tổng dòng điện lớn hơn vì có hai tuyến. Trong nối tiếp có một tuyến đường. Điện tích đi qua cả hai bóng đèn. Sự khác biệt về tiềm năng cung cấp được chia sẻ giữa họ. Mỗi bóng đèn truyền ít năng lượng hơn trên mỗi coulomb. Vì vậy, cả hai đều mờ hơn.",
      "marking": [
        "Nói rằng mỗi nhánh song song có đầy đủ sự khác biệt về tiềm năng cung cấp.",
        "Nói rằng trong nối tiếp sự khác biệt tiềm năng được chia sẻ giữa các thành phần.",
        "Liên kết sự chênh lệch điện thế giữa một bóng đèn với năng lượng được truyền trên mỗi coulomb và do đó với độ sáng.",
        "Giải thích sự thay đổi dòng điện tổng trong trường hợp song song như một tuyến bổ sung, không phải là sự thay đổi đối với từng nhánh."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Nguồn cung cấp 12 volt được kết nối với tổ hợp nối tiếp của điện trở 4 ohm và điện trở 8 ohm. Tìm cường độ dòng điện và hiệu điện thế trên mỗi điện trở.",
      "modelAnswer": "Tổng điện trở là mười hai ohms. Vậy dòng điện là một amp. Điện trở bốn ohm mất bốn volt. Điện trở 8 ohm mất 8 volt. Bốn và tám thêm vào nguồn cung cấp mười hai volt.",
      "marking": [
        "Thêm điện trở cho sự kết hợp nối tiếp.",
        "Sử dụng I = V / R với tổng điện trở để tìm một amp.",
        "Sử dụng V = I R trên mỗi điện trở riêng biệt để có được hiệu điện thế 4 vôn và 8 vôn, đồng thời kiểm tra xem chúng bổ sung vào nguồn điện."
      ]
    },
    {
      "id": "a3",
      "kind": "structured",
      "prompt": "Nguồn cung cấp 12 V được kết nối qua điện trở 4 Ω. Trả lời cả ba phần, hiển thị phép tính cho từng phần.",
      "modelAnswer": "Phần (a): I = V ÷ R = 12 ÷ 4 = 3 A. Phần (b): V = I R = 0,50 × 4 = 2 V. Phần (c): Q = I t = 3 × 20 = 60 C.",
      "marking": [
        "Sử dụng hiệu điện thế = cường độ dòng điện có điện trở ÷ cho phần (a).",
        "Cung cấp 3 A với đơn vị ampe cho phần (a).",
        "Sử dụng hiệu điện thế = dòng điện trở × cho phần (b).",
        "Cung cấp 2 V với đơn vị volt cho phần (b).",
        "Sử dụng thời gian × cường độ dòng điện sạc = cho bộ phận (c).",
        "Cho 60 C với đơn vị Coulomb của phần (c)."
      ],
      "structured": {
        "parts": [
          {
            "id": "a",
            "prompt": "Tính cường độ dòng điện qua điện trở. Đưa ra câu trả lời của bạn trong A.",
            "marks": 2,
            "answer": 3,
            "unit": "A",
            "unitRequired": true,
            "accepted": [
              "3 A",
              "3A"
            ],
            "method": {
              "id": "a:M1",
              "marks": 1,
              "prompt": "Hiển thị phép tính bạn đã sử dụng",
              "accept": [
                "12 / 4",
                "12 ÷ 4",
                "12/4",
                "12 ÷ 4 = 3"
              ],
              "label": "voltage ÷ resistance"
            },
            "explanation": "Dòng điện là hiệu điện thế chia cho điện trở. Vậy 12 V ÷ 4 Ω = 3 A. Đơn vị ampe thuộc về câu trả lời. Cường độ dòng điện là đại lượng được tính toán, không phải hiệu điện thế."
          },
          {
            "id": "b",
            "prompt": "Dòng điện được đổi thành 0,50 A. Tính hiệu điện thế trên cùng một điện trở. Đưa ra câu trả lời của bạn trong V.",
            "marks": 2,
            "answer": 2,
            "unit": "V",
            "unitRequired": true,
            "accepted": [
              "2 V",
              "2V",
              "2,0 V",
              "2.0 V"
            ],
            "method": {
              "id": "b:M1",
              "marks": 1,
              "prompt": "Hiển thị phép tính bạn đã sử dụng",
              "accept": [
                "0,5 × 4",
                "0,50 × 4",
                "0,5*4",
                "0,50*4",
                "0,5 x 4",
                "0,50 x 4",
                "0.5 × 4",
                "0.50 × 4",
                "0.5*4",
                "0.50*4",
                "0.5 x 4",
                "0.50 x 4"
              ],
              "label": "current × resistance"
            },
            "explanation": "Sự khác biệt tiềm năng là cường độ dòng điện nhân với điện trở. Vậy 0,50 A × 4 Ω = 2 V. Dòng điện nhỏ hơn mang lại hiệu điện thế nhỏ hơn trên cùng một điện trở. Đó là liên kết tỉ lệ mà phương trình mô tả."
          },
          {
            "id": "c",
            "prompt": "Dòng điện 3 A chạy cho 20 s. Tính điện tích đã chuyển. Đưa ra câu trả lời của bạn ở C.",
            "marks": 2,
            "answer": 60,
            "unit": "C",
            "unitRequired": true,
            "accepted": [
              "60 C",
              "60C"
            ],
            "method": {
              "id": "c:M1",
              "marks": 1,
              "prompt": "Hiển thị phép tính bạn đã sử dụng",
              "accept": [
                "3 × 20",
                "3*20",
                "3 x 20",
                "3 × 20 = 60"
              ],
              "label": "current × time"
            },
            "explanation": "Điện tích cường độ dòng điện được nhân với thời gian. Vậy 3 A × 20 s = 60 C. Nhân với thời gian sẽ cộng điện tích trôi qua mỗi giây. Vì vậy, câu trả lời là tổng điện tích chứ không phải tỉ lệ."
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "diagram",
      "prompt": "Nối từng thành phần mạch với vị trí của nó trong bản vẽ.",
      "modelAnswer": "Pin là cặp đường thẳng song song bên trái. Điện trở là hình chữ nhật trên dây trên cùng. Ampe kế là hình tròn được đánh dấu A ở bên phải. Dây kết nối là đường nối các bộ phận.",
      "marking": [
        "Nhận biết biểu tượng pin.",
        "Nhận biết biểu tượng điện trở.",
        "Nhận biết biểu tượng ampe kế.",
        "Nhận biết một dây kết nối."
      ],
      "diagram": {
        "width": 380,
        "height": 190,
        "caption": "Một mạch điện hình chữ nhật. Pin ở dây bên trái. Điện trở ở dây trên. Ampe kế, kí hiệu A, ở dây bên phải. Vị trí 1 đánh dấu pin trên dây trái. Vị trí 2 đánh dấu điện trở trên dây trên. Vị trí 3 đánh dấu ampe kế, kí hiệu A, trên dây phải. Vị trí 4 đánh dấu dây nối trên dây trên.",
        "shapes": [
          {
            "kind": "line",
            "x1": 40,
            "y1": 40,
            "x2": 340,
            "y2": 40
          },
          {
            "kind": "line",
            "x1": 340,
            "y1": 40,
            "x2": 340,
            "y2": 140
          },
          {
            "kind": "line",
            "x1": 340,
            "y1": 140,
            "x2": 40,
            "y2": 140
          },
          {
            "kind": "line",
            "x1": 40,
            "y1": 140,
            "x2": 40,
            "y2": 40
          },
          {
            "kind": "line",
            "x1": 28,
            "y1": 78,
            "x2": 52,
            "y2": 78
          },
          {
            "kind": "line",
            "x1": 32,
            "y1": 92,
            "x2": 48,
            "y2": 92
          },
          {
            "kind": "rect",
            "x": 160,
            "y": 31,
            "width": 60,
            "height": 18
          },
          {
            "kind": "circle",
            "cx": 340,
            "cy": 90,
            "r": 16
          },
          {
            "kind": "text",
            "x": 335,
            "y": 96,
            "text": "A",
            "size": 15
          }
        ],
        "targets": [
          {
            "id": "battery",
            "x": 16,
            "y": 85
          },
          {
            "id": "resistor",
            "x": 190,
            "y": 22
          },
          {
            "id": "ammeter",
            "x": 365,
            "y": 120
          },
          {
            "id": "wire",
            "x": 100,
            "y": 40
          }
        ],
        "labels": [
          {
            "id": "l1",
            "text": "Pin: thành phần tạo hiệu điện thế",
            "targetId": "battery"
          },
          {
            "id": "l2",
            "text": "Điện trở: thành phần cản dòng điện",
            "targetId": "resistor"
          },
          {
            "id": "l3",
            "text": "Ampe kế: dụng cụ đo cường độ dòng điện",
            "targetId": "ammeter"
          },
          {
            "id": "l4",
            "text": "Dây nối: đường dẫn điện tích đi quanh mạch",
            "targetId": "wire"
          }
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Xe có hai bóng đèn pha giống hệt nhau. Khi cả hai được kết nối, pin sẽ cung cấp nhiều dòng điện hơn so với một pin. Sinh viên cho biết điều này chứng tỏ bóng đèn thứ hai đang sử dụng thêm năng lượng mà bóng đèn thứ nhất không còn sử dụng được nữa. Sử dụng các quy tắc song song để giải thích điều gì sẽ xảy ra. Giải thích tại sao bóng đèn thứ nhất không bị ảnh hưởng.",
      "whyItTransfers": "Việc cài đặt là một phương tiện chứ không phải là một mạch điện và lời giải thích sai là hợp lý vì tổng dòng điện thực sự tăng lên. Người học phải tách số lượng nhánh khỏi số lượng cung, đây là lý do tương tự trong bối cảnh không có sơ đồ.",
      "answer": "Các bóng đèn mắc song song, vì vậy mỗi nhánh có hiệu điện thế pin đầy đủ và tạo ra dòng điện như nhau. Pin cung cấp tổng dòng điện nhiều hơn vì có hai nhánh chứ không phải vì bóng đèn đầu tiên bị mất gì cả. Năng lượng trên culông của bóng đèn thứ nhất không đổi nên độ sáng của nó không đổi.",
      "marking": [
        "Xác định kết nối song song và cho biết mỗi nhánh có hiệu điện thế cung cấp đầy đủ.",
        "Phân biệt dòng tổng và dòng nhánh.",
        "Kết luận rằng hiệu điện thế của bóng đèn thứ nhất và do đó độ sáng của nó không thay đổi."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "hai điện trở ohm và sáu ohm mắc song song trên nguồn điện 12 volt. Dòng điện ở mỗi nhánh là bao nhiêu?",
      "answer": "Sáu ampe ở nhánh 2 ohm và hai ampe ở nhánh 6 ohm.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Giải thích, dưới dạng năng lượng trên culông, số vôn kế có hiệu điện thế 6 volt trên một bóng đèn có ý nghĩa gì.",
      "answer": "Sáu joules năng lượng được truyền từ điện tích đến môi trường xung quanh bóng đèn, trên mỗi coulomb điện tích truyền qua nó - dưới dạng ánh sáng và nhiệt.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Đồ thị dòng điện-hiệu điện thế của bóng đèn dây tóc cong lên. Điều đó cho bạn biết điều gì về điện trở của nó khi nó nóng lên và giả định nào trong V = I R đã không còn đúng nữa?",
      "answer": "Điện trở tăng khi dây tóc nóng lên, do đó đồ thị không phải là một đường thẳng. Giả định rằng nhiệt độ không đổi đã không còn đúng nữa.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Điện tích được bảo toàn và chảy. Năng lượng mỗi lần tích điện được truyền đi. Sự khác biệt cường độ dòng điện và tiềm năng là hai ý tưởng được đo lường.",
    "Trong nối tiếp dòng điện ở mọi nơi đều như nhau. Sự khác biệt tiềm năng thêm vào. Song song đó, sự khác biệt tiềm năng là như nhau trên mỗi nhánh. Các dòng điện thêm vào.",
    "V = I R giữ cho một bộ phận ở nhiệt độ không đổi. Đơn vị này là một phần của câu trả lời.",
    "Độ sáng tuân theo năng lượng được truyền trên mỗi coulomb. Đó là sự khác biệt tiềm năng trên bóng đèn."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Sơ đồ mạch được mô tả dưới dạng các thành phần được kết nối theo thứ tự đọc, với nhãn hiệu điện thế của mỗi nhánh được thông báo trước các thành phần mà nó thuộc về."
    },
    {
      "need": "low-vision",
      "alternative": "Mô hình mạch có thể được xem ở quy mô lớn bằng các mũi tên có độ tương phản cao và mọi giá trị cũng được in dưới dạng văn bản bên cạnh sơ đồ."
    },
    {
      "need": "dyslexia",
      "alternative": "Hai quy tắc mạch được đưa ra dưới dạng một cặp câu ngắn phù hợp và các ví dụ hoạt động tuân theo cùng một nối tiếp đơn vị sắp xếp lại, thay thế, mỗi lần."
    },
    {
      "need": "motor",
      "alternative": "Không cần có sự tương tác: các trường hợp song song và nối tiếp được hiển thị cạnh nhau thay vì do người học xây dựng."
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
      "sourceId": "gcse-physics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE physics subject content for electricity.",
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
