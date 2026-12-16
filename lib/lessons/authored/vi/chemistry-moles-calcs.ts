import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Tính toán số mol
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "moles-calcs",
  "version": "1.0.0",
  "subject": "chemistry",
  "curriculum": {
    "reference": "GCSE Chemistry, quantitative chemistry: the mole, relative formula mass, concentration, reacting masses and limiting reactants",
    "level": "Key Stage 4 / GCSE",
    "note": "Scope cited against published GCSE subject content for quantitative chemistry. Every explanation, example, practice item and assessment is original; no specification text, examination question or mark scheme is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Giải thích mol như một số hạt cố định. Sử dụng công thức khối lượng tương đối để chuyển khối lượng thành số mol.",
      "evidence": "Người học tính khối lượng công thức tương đối của NaOH là 40, chuyển 8,0 g thành 0,20 mol và đảo ngược phép tính để thu hồi 8,0 g từ 0,20 mol."
    },
    {
      "statement": "Tính khối lượng chất tan trong dung dịch. Sử dụng nồng độ và khối lượng của nó. Trước tiên hãy đổi centimet khối thành decimet khối.",
      "evidence": "Người học tính toán rằng 25,0 cm³ của dung dịch 0,100 mol/dm³ chứa 0,00250 mol và giải thích tại sao việc sử dụng 25 thay vì 0,0250 sẽ là lỗi factor-of-1000."
    },
    {
      "statement": "Sử dụng các hệ số của phương trình đã cân bằng làm tỉ lệ mol. Tính khối lượng sản phẩm tạo thành.",
      "evidence": "Đối với C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, người học chuyển đổi 4,4 g của propan thành 0,10 mol, áp dụng tỉ lệ 1:4 cho nước và thu được 0,40 mol hoặc 7,2 g của nước."
    },
    {
      "statement": "Tìm chất phản ứng giới hạn. Chia mỗi lượng cho hệ số của nó và so sánh. Hãy sử dụng nó để tạo ra nhiều sản phẩm nhất.",
      "evidence": "Cho 4,0 mol H₂ và 1,0 mol O₂ cho 2H₂ + O₂ → 2H₂O, người học xác định oxygen là giới hạn và tính 2,0 mol của nước, để lại 2,0 mol của hydro trong dư thừa."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "atoms-elements",
      "compounds-mixtures",
      "proportion"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Công thức CO₂ cho bạn biết điều gì về các nguyên tử trong một phân tử?",
        "answer": "Một phân tử CO₂ có một nguyên tử carbon và hai nguyên tử oxygen. Chỉ số thuộc về ký hiệu ngay trước nó. Vì vậy 2 chỉ tăng gấp đôi lượng oxygen. Nó không tăng gấp đôi toàn bộ công thức.",
        "targets": [
          "atoms-elements"
        ]
      },
      {
        "id": "d2",
        "question": "Hợp chất có công thức cố định. Hỗn hợp có thể khác nhau. Tại sao điều đó lại quan trọng khi bạn đếm các hạt?",
        "answer": "Công thức của hợp chất cố định tỉ lệ nguyên tử của nó. Một đơn vị công thức luôn chứa cùng số lượng của từng loại nguyên tử. Hỗn hợp có thể chứa các tỉ lệ khác nhau của các bộ phận của nó. Vì vậy, một công thức hạt cố định không thể mô tả được một hỗn hợp.",
        "targets": [
          "compounds-mixtures"
        ]
      },
      {
        "id": "d3",
        "question": "Công thức sử dụng trứng 2 cho mỗi 200 g bột mì. Việc gọi trứng là thành phần hạn chế có nghĩa là gì?",
        "answer": "Số lượng trứng đặt ra bao nhiêu công thức nấu ăn đầy đủ mà bạn có thể thực hiện. Bột có thể còn sót lại. Nhiều bột mì hơn không thể làm được công thức khác một khi hết trứng. Số lượng giới hạn được sử dụng trước tiên theo tỉ lệ mà công thức cần.",
        "targets": [
          "proportion"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Bạn không thể đếm từng hạt 6,02 × 10²³. Bạn có thể cân một mẫu. Mol tham gia hai hành động đó. Đó là một số lượng hạt cố định. Khối lượng của một mol tính bằng gam bằng khối lượng công thức tương đối của chất đó. Khối lượng đó là khối lượng mol, tính bằng gam trên mol. Vì vậy, một nhà hóa học có thể biến số đọc trên cân thành số lượng hạt. Sau đó số đếm quay trở lại thành một khối sản phẩm.",
    "why": "Mọi phép tính hóa học đều thực hiện cùng một động thái. Lấy số mol trước. Sau đó sử dụng một tỉ lệ. Không thể so sánh khối lượng, thể tích dung dịch và phương trình cân bằng. Mol mang lại cho họ một đơn vị chung. Nó cũng quyết định phản ứng có thể tạo ra điều gì. Chất phản ứng hết đầu tiên sẽ làm nắp sản phẩm. Điều đó đúng cho dù bạn thêm bao nhiêu chất phản ứng khác vào."
  },
  "explanation": [
    {
      "heading": "Mol là số đếm có thể cân được",
      "paragraphs": [
        "Mol là một lượng chất. Nó chứa các hạt 6,02 × 10²³. Con số đó là hằng số Avogadro. Mol không phải là khối lượng hay thể tích. Đó là một sự đếm. Đơn vị này lớn vì nguyên tử rất nhỏ.",
        "Con số được chọn là có lý do. Khối lượng của một mol tính bằng gam bằng khối lượng công thức tương đối. Một mol của carbon-12 là 12 g. Một mol nước có giá trị bằng 18 g. Một mol natri hydroxit là 40 g. Mỗi mẫu chứa cùng một số đơn vị công thức. Quần chúng khác nhau.",
        "Khối lượng công thức tương đối được viết Mr. Thêm khối lượng nguyên tử tương đối của mỗi nguyên tử trong công thức. Đối với NaOH, ông = 23 + 16 + 1 = 40. Đối với CO₂, ông = 12 + 2 × 16 = 44. Chỉ số thuộc về nguyên tử ngay trước nó. Vì vậy 2 trong CO₂ chỉ tăng gấp đôi lượng oxygen.",
        "Mr là một tỉ lệ. Nó không có đơn vị. Khối lượng mol là khối lượng của một mol. Đơn vị của nó là g/mol. Số của nó bằng Mr. Liên kết là n = m ÷ M. Ở đây n là số mol, m có khối lượng tính bằng gam và M là khối lượng mol. Kiểm tra đơn vị: gam ÷ gam trên mol lá mol. Viết Mr bằng đơn vị sẽ trộn tỉ lệ với khối lượng."
      ]
    },
    {
      "heading": "Làm việc theo mol, sau đó chuyển về đơn vị được yêu cầu",
      "paragraphs": [
        "Hầu hết các câu hỏi đều đưa ra một số lượng và yêu cầu một số lượng khác. Trước tiên hãy đổi số lượng đã cho thành số mol. Sau đó sử dụng liên kết hóa học. Sau đó đổi đáp án thành đơn vị yêu cầu. Thứ tự này giữ cho số học và tỉ lệ tách biệt nhau.",
        "Lấy 8,0 g của natri hydroxit. Ông = 40, vậy M = 40 g/mol. Sau đó là n = 8,0 ÷ 40 = 0,20 mol. Quay lại theo cách khác: m = 0,20 × 40 = 8,0 g. Bước ngược lại là kiểm tra. Nó phải trả lại khối lượng trong câu hỏi.",
        "Câu hỏi giải đưa ra nồng độ và thể tích thay vì khối lượng. Nồng độ là lượng chất tan có trong một deximét khối dung dịch. Đơn vị của nó là mol/dm³. Một decimét khối là 1000 cm³. Vì vậy, trước tiên hãy chia âm lượng trong cm³ cho 1000. Sau đó sử dụng n = c × V, với V trong dm³.",
        "Lấy 25,0 cm³ của 0,100 mol/dm³ natri hydroxit. V = 25,0 ÷ 1000 = 0,0250 dm³. Sau đó là n = 0,100 × 0,0250 = 0,00250 mol. Sử dụng 25 thay vì 0,0250 sẽ mang lại 2,5 mol. Đó là một ngàn lần quá lớn cho một khối lượng nhỏ như vậy.",
        "Các liên kết tương tự hoạt động ngược lại. Để tìm nồng độ, hãy sử dụng c = n ÷ V. Để tìm ổ đĩa, hãy sử dụng V = n ÷ c. Viết đơn vị ở mỗi lần thay thế. Số phù hợp ở đơn vị này có thể vô lý ở đơn vị khác."
      ]
    },
    {
      "heading": "Phương trình cân bằng cho tỉ lệ mol",
      "paragraphs": [
        "Các hệ số của phương trình cân bằng cho biết tỉ lệ các hạt phản ứng. Lấy 2H₂ + O₂ → 2H₂O. Hai phân tử hydro gặp nhau một phân tử oxygen. Họ tạo ra hai phân tử nước. Tăng quy mô và tỉ lệ là như nhau. Hai mol hydro phản ứng với một mol oxygen. Họ tạo ra hai mol nước.",
        "Các hệ số không phải là khối lượng. Hai mol H₂ có khối lượng khoảng 4 g. Một mol O₂ có khối lượng khoảng 32 g. Tỉ lệ của 4 so với 32 là tỉ lệ khối lượng. Nó không phải là tỉ lệ phản ứng. Trước tiên hãy đổi từng khối lượng thành mol.",
        "Đốt propan là một ví dụ đầy đủ. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Tỉ lệ là propan 1 mol và oxygen 5 mol. Nó cung cấp cho 3 mol carbon dioxide và nước 4 mol. Lấy 4,4 g của propan. Khối lượng mol của nó là 44 g/mol. Vậy n = 4,4 ÷ 44 = 0,10 mol. Tỉ lệ sau đó cho ra 0,40 mol nước. Khối lượng của nó là 0,40 × 18 = 7,2 g.",
        "Tỉ lệ thuộc về phương trình cân bằng. Nó không thuộc về mẫu. khối lượng propan khác nhau làm thay đổi số mol phản ứng. Nó không thay đổi tỉ lệ 1:4. Cân bằng phương trình đầu tiên. Một phương trình không cân bằng không cho tỉ lệ đáng tin cậy."
      ]
    },
    {
      "heading": "Chất phản ứng hết hết trước",
      "paragraphs": [
        "Chất phản ứng thường không được cung cấp theo tỉ lệ chính xác. Một trong số chúng được sử dụng hết trước tiên. Chất phản ứng đó là chất phản ứng hết. Nó giới hạn số lượng sản phẩm. Chất phản ứng còn lại dư thừa. Một số còn sót lại. Chất phản ứng giới hạn không phải lúc nào cũng là chất có khối lượng nhỏ hơn. Không phải lúc nào cũng là người có ít mol hơn.",
        "Chia lượng chất phản ứng cho hệ số của nó. Thương số nhỏ nhất đánh dấu chất phản ứng giới hạn. Lấy 2H₂ + O₂ → 2H₂O với 4,0 mol H₂ và 1,0 mol O₂. Hydro tạo ra 4,0 ÷ 2 = 2,0. Oxygen tạo ra 1,0 ÷ 1 = 1,0. Oxi có thương số nhỏ hơn. Vì vậy oxygen hạn chế phản ứng. Sản phẩm là 2,0 mol nước. Sau đó còn lại 2,0 mol của hydro.",
        "kiểm tra nhanh các từ cũng cho ra câu trả lời tương tự. Hai mol hydro cần một mol oxygen. Bốn mol hydro sẽ cần hai mol oxygen. Chỉ có một ở đó. Vì vậy, oxygen hết trước. Việc kiểm tra đó dễ nói hơn. Việc so sánh chia theo hệ số vẫn hoạt động trong mọi trường hợp.",
        "Khi bạn có chất phản ứng giới hạn, hãy sử dụng số lượng của nó theo tỉ lệ. Không thêm sản phẩm từ cả hai chất phản ứng. Không sử dụng lượng dư thừa như thể tất cả đều phản ứng. Chất phản ứng hết sẽ thu được nhiều sản phẩm nhất."
      ]
    },
    {
      "heading": "Kiểm tra đơn vị, độ lớn và tính toán ngược",
      "paragraphs": [
        "Ba lần kiểm tra bắt được hầu hết các lỗi mol. Đầu tiên là đơn vị. Khối lượng mol ÷ là gam cho số mol. Nồng độ thể tích × trong dm³ cho số mol. Khối lượng mol của × là gam. Thứ hai, kích thước. vài gam hợp chất thường bằng một phần mol. Thứ ba, ngược lại. Nhân câu trả lời của bạn lại và xem liệu giá trị bắt đầu có trả về hay không.",
        "Giữ chuyển đổi âm lượng ngoài tỉ lệ. Thay đổi 25,0 cm³ thành 0,0250 dm³ là một bước đo lường. Áp dụng các hệ số là một bước hóa học. Một dòng không có nhãn che giấu bước nào sai.",
        "Chỉ làm tròn ở cuối. Cung cấp cho đơn vị câu hỏi yêu cầu. 0,0025 mol rõ ràng. Riêng 0,0025 có thể là khối lượng, thể tích hoặc số đếm. Câu trả lời tập trung cần mol/dm³. Câu trả lời hàng loạt cần gram. Một câu trả lời số lượng cần mol.",
        "Cuối cùng, hãy hỏi xem câu trả lời có hợp lý về mặt hóa học không. Phản ứng không thể tạo ra nhiều sản phẩm hơn mức chất phản ứng giới hạn cho phép. Dung dịch không thể chứa nhiều chất tan hơn lượng bạn đưa vào. Khối lượng không thể xuất hiện từ đâu cả. Các con số và hóa học phải phù hợp."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "chemistry.formula",
      "body": "Liên kết này biến khối lượng đo được thành một lượng. Khối lượng mol là khối lượng của một mol. Nó chuyển đổi gram thành mol. Số của nó bằng khối lượng công thức tương đối, không có đơn vị.",
      "notation": "n = m ÷ M m = n × M M tính bằng g/mol Mᵣ không có đơn vị",
      "caption": "Đối với natri hydroxit, Mr = 23 + 16 + 1 = 40. Vậy M = 40 g/mol. Sau đó là 8,0 g ÷ 40 g/mol = 0,20 mol. Quay lại: 0,20 mol × 40 g/mol = 8,0 g.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "2 mol H₂",
              "units": 2,
              "shade": true
            },
            {
              "label": "1 mol O₂",
              "units": 1
            }
          ],
          "totalLabel": "3 mol"
        },
        "caption": "Tỉ lệ 2 mol H₂ và 1 mol O₂ là 2 : 1; tổng cộng 3 mol khí."
      }
    },
    {
      "id": "r2",
      "kind": "chemistry.formula",
      "body": "Nồng độ là lượng trên một thể tích dung dịch. Thay đổi âm lượng thành decimet khối trước khi thay thế. Một dm³ là 1000 cm³.",
      "notation": "c = n ÷ V n = c × V V tính bằng dm³ cm³ ÷ 1000 = dm³",
      "caption": "25,0 cm³ = 0,0250 dm³. Vậy 0,100 mol/dm³ × 0,0250 dm³ = 0,00250 mol. Sử dụng 25 dm³ sẽ lớn hơn gấp nghìn lần."
    },
    {
      "id": "r3",
      "kind": "chemistry.equation",
      "body": "Các hệ số là tỉ lệ mol. Chúng không phải là một tỉ lệ khối lượng. Chuyển đổi mọi khối lượng thành mol trước khi bạn sử dụng chúng.",
      "notation": "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O 1 mol : 5 mol : 3 mol : 4 mol",
      "caption": "4,4 g của propan là 0,10 mol, vì Mr(C₃H₈) = 44. Vậy khối lượng mol của nó là M = 44 g/mol. Tỉ lệ 1:4 sau đó cho ra 0,40 mol nước. Khối lượng đó là 7,2 g."
    },
    {
      "id": "r4",
      "kind": "chemistry.particle-model",
      "body": "Một mol của bất kỳ chất nào đều chứa cùng số hạt. Bản thân các hạt có khối lượng khác nhau. mol nước chứa các đơn vị công thức 6,02 × 10²³. Một mol carbon dioxide cũng vậy. Khối lượng của chúng khác nhau vì H₂O và CO₂ có công thức khối lượng tương đối khác nhau.",
      "notation": "1 mol H₂O = 6,02 × 10²³ đơn vị công thức ≈ 18 g · 1 mol CO₂ = 6,02 × 10²³ đơn vị công thức ≈ 44 g",
      "caption": "Số lượng là như nhau. Khối lượng của mỗi hạt là không. Vì vậy, một mol liên kết số lượng hạt với khối lượng có thể cân được. Bản thân nó không phải là một khối lượng cố định."
    },
    {
      "id": "r5",
      "kind": "chemistry.calculation",
      "body": "Chất phản ứng thường không có tỉ lệ chính xác. Chia mỗi lượng cho hệ số của nó. Thương số nhỏ nhất thuộc về chất phản ứng giới hạn. Chất phản ứng đó kiểm soát sản phẩm.",
      "notation": "2H₂ + O₂ → 2H₂O · 4,0 mol H₂ ÷ 2 = 2,0 · 1,0 mol O₂ ÷ 1 = 1,0 · O₂ là chất phản ứng hết · tạo thành 2,0 mol H₂O",
      "caption": "Oxygen hết trước. Vậy sản phẩm dừng ở 2,0 mol, mặc dù hydro vẫn còn đó. 2,0 mol của hydro còn lại là lượng hydro dư thừa."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tìm số mol trong 8,0 g của natri hydroxit, NaOH. Sử dụng Na = 23, O = 16 và H = 1. Sau đó tìm khối lượng 0,20 mol của NaOH.",
      "steps": [
        {
          "move": "Thêm mọi nguyên tử trong công thức để có được khối lượng công thức tương đối.",
          "why": "NaOH có một natri, một oxygen và một hydro. Vậy 23 + 16 + 1 = 40. Khối lượng công thức tương đối là 40, không có đơn vị. Khối lượng mol là 40 g/mol. Đó là khối lượng của một mol."
        },
        {
          "move": "Chia khối lượng cho khối lượng mol. Đây n = m ÷ M = 8,0 ÷ 40.",
          "why": "Kiểm tra đơn vị: gam ÷ gam trên mol = mol. Chia cho khối lượng mol biến khối lượng thành số lượng hạt. Bạn có thể cân khối lượng đó trên một chiếc cân."
        },
        {
          "move": "Bạn nhận được n = 0,20 mol. Sau đó đảo ngược bước cho phần thứ hai.",
          "why": "0,20 × 40 = 8,0 g. Lấy lại khối lượng ban đầu cho thấy sự phân chia và khối lượng mol bằng nhau."
        }
      ],
      "answer": "Ông(NaOH) = 23 + 16 + 1 = 40. Vậy M = 40 g/mol. 8,0 g ÷ 40 g/mol = 0,20 mol. Khối lượng của 0,20 mol là 0,20 mol × 40 g/mol = 8,0 g."
    },
    {
      "id": "w2",
      "prompt": "Dung dịch có nồng độ 0,100 mol/dm³. Tìm lượng chất tan có trong 25,0 cm³ của dung dịch.",
      "steps": [
        {
          "move": "Thay đổi âm lượng từ cm khối sang decimet khối.",
          "why": "Nồng độ nằm trong mol/dm³. Vì vậy âm lượng phải ở mức dm³. Một dm³ là 1000 cm³. Vậy 25,0 cm³ = 0,0250 dm³."
        },
        {
          "move": "Nhân nồng độ theo thể tích: n = c × V.",
          "why": "0,100 mol/dm³ × 0,0250 dm³ mang lại 0,00250 mol. Các đơn vị dm³ hủy bỏ. Mol còn sót lại."
        },
        {
          "move": "Kiểm tra kích thước và tính toán ngược lại.",
          "why": "thể tích nhỏ của dung dịch yếu sẽ chứa một lượng nhỏ. Chia 0,00250 cho 0,0250 để được 0,100 mol/dm³. Đó là sự tập trung mà bạn đã bắt đầu."
        }
      ],
      "answer": "25,0 cm³ = 0,0250 dm³. n = 0,100 × 0,0250 = 0,00250 mol."
    },
    {
      "id": "w3",
      "prompt": "Phương trình là 2H₂ + O₂ → 2H₂O. Bạn trộn 4,0 mol của hydro với 1,0 mol của oxygen. Tìm chất phản ứng giới hạn. Làm việc ra nhiều nước nhất được hình thành. Hỏi còn lại bao nhiêu hydro?",
      "steps": [
        {
          "move": "Chia lượng chất phản ứng cho hệ số của nó.",
          "why": "Hydro: 4,0 ÷ 2 = 2,0. Oxygen: 1,0 ÷ 1 = 1,0. Thương số nhỏ nhất đánh dấu chất phản ứng hết trước. Đó là oxygen."
        },
        {
          "move": "Sử dụng số lượng giới hạn với tỉ lệ sản phẩm.",
          "why": "Một mol O₂ tạo ra hai mol H₂O. Vậy 1,0 mol của O₂ tạo thành 2,0 mol của H₂O. Oxygen tạo ra sản phẩm chứ không phải lượng hydro lớn hơn."
        },
        {
          "move": "Trừ đi lượng hydro đã phản ứng từ lượng hydro được cung cấp.",
          "why": "Hai mol H₂ phản ứng với một mol O₂. Vì vậy 2,0 mol của H₂ được sử dụng. Từ 4,0 mol, điều đó khiến 2,0 mol dư thừa hydro."
        }
      ],
      "answer": "Lượng oxygen bị hạn chế vì 1,0 ÷ 1 nhỏ hơn 4,0 ÷ 2. Phản ứng tạo ra 2,0 mol nước. 2,0 mol của hydro không phản ứng."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "mol là một khối lượng, vì vậy một mol của mỗi chất có cùng khối lượng.",
      "whyItFails": "Mol là số lượng hạt 6,02 × 10²³. Nó không phải là một khối lượng cố định. Một mol của carbon-12 là 12 g. Một mol nước có giá trị bằng 18 g. Các hạt của chúng có khối lượng khác nhau. Số lượng là như nhau. Khối lượng của mỗi hạt là không.",
      "correction": "Giữ số đếm và khối lượng cách nhau. Một mol luôn chứa số hạt Avogadro. Khối lượng của nó tính bằng gam bằng khối lượng công thức tương đối của chất đó.",
      "contrast": {
        "wrong": "một mol của bất kỳ chất nào đều có trọng lượng như nhau vì mol là khối lượng",
        "right": "một mol chứa cùng số lượng hạt, nhưng khối lượng của nó bằng khối lượng công thức tương đối của chất đó tính bằng gam"
      }
    },
    {
      "id": "m2",
      "belief": "Các hệ số trong phương trình cân bằng có thể được sử dụng trực tiếp dưới dạng tỷ số khối lượng.",
      "whyItFails": "Các hệ số đếm hạt, không phải gram. Hai mol hydro bằng khoảng 4 g. Một mol oxygen có giá trị bằng 32 g. Vì vậy tỉ lệ khối lượng không phải là 2 so với 1. Sử dụng khối lượng làm hệ số sẽ cho ra sản phẩm sai.",
      "correction": "Trước tiên hãy chuyển đổi mọi khối lượng thành mol. Áp dụng hệ số tỉ lệ cho lượng. Sau đó đổi sản phẩm trở lại đơn vị được yêu cầu.",
      "contrast": {
        "wrong": "2H₂ + O₂ → 2H₂O có nghĩa là 2 g của hydro phản ứng với 1 g của oxygen",
        "right": "phương trình có nghĩa là 2 mol của hydro phản ứng với 1 mol của oxygen; chuyển đổi gam thành mol trước khi sử dụng tỉ lệ đó"
      }
    },
    {
      "id": "m3",
      "belief": "Chất phản ứng giới hạn là chất có khối lượng nhỏ hơn. Hoặc là người có ít mol hơn.",
      "whyItFails": "Chất phản ứng hết hết trước. Nó hết theo tỉ lệ mà phương trình cần. Chất phản ứng với lượng nhỏ hơn vẫn có thể bị dư thừa. Điều đó xảy ra khi phương trình cần ít hơn nhiều. So sánh số lượng thô có thể gọi tên chất phản ứng sai.",
      "correction": "Chia mỗi lượng cho hệ số của nó. So sánh các thương số. Thương số nhỏ nhất là chất phản ứng giới hạn. Sử dụng lượng của nó để tìm ra sản phẩm.",
      "contrast": {
        "wrong": "oxygen bị hạn chế vì 1 mol nhỏ hơn 4 mol của hydro",
        "right": "oxygen bị hạn chế vì 1,0 ÷ 1 nhỏ hơn 4,0 ÷ 2 khi bao gồm các hệ số"
      }
    },
    {
      "id": "m4",
      "belief": "Thể tích tính bằng centimet khối có thể được thay thế trực tiếp thành n = c × V.",
      "whyItFails": "Nồng độ là số lượng trên mỗi decimet khối. Nó không phải là mỗi centimet khối. Đặt 25,0 cm³ vào dưới dạng 25 dm³ làm cho câu trả lời 1000 trở nên quá lớn. Số học chỉ có giá trị khi các đơn vị khớp nhau.",
      "correction": "Trước tiên hãy thay đổi âm lượng thành dm³. Chia cm khối cho 1000. Sau đó nhân với nồng độ trong mol/dm³. Đơn vị âm lượng bị hủy bỏ.",
      "contrast": {
        "wrong": "25,0 cm³ của 0,100 mol/dm³ chứa 0,100 × 25 = 2,5 mol",
        "right": "25,0 cm³ = 0,0250 dm³, vậy lượng là 0,100 × 0,0250 = 0,00250 mol"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tính khối lượng công thức tương đối của canxi cacbonat, CaCO₃. Sử dụng Ca = 40, C = 12 và O = 16. Sau đó tính số mol trong 10,0 g của CaCO₃.",
      "hint": "Thêm một canxi, một carbon và ba oxygen. Sau đó chia khối lượng cho tổng.",
      "answer": "Mᵣ(CaCO₃) = 40 + 12 + 3 × 16 = 100, vậy M = 100 g/mol. n = 10,0 ÷ 100 = 0,10 mol.",
      "feedback": {
        "correct": "Chính xác. Ba oxygen đóng góp 48, vì vậy khối lượng mol là 100 g/mol và 10,0 g là 0,10 mol.",
        "incorrect": "Kiểm tra chỉ số dưới về oxygen: CaCO₃ có ba nguyên tử oxygen, đóng góp 3 × 16 = 48. Khối lượng mol là 40 + 12 + 48 = 100 g/mol, vì vậy hãy chia 10,0 cho 100."
      }
    },
    {
      "id": "p2",
      "prompt": "Dung dịch chứa 0,0500 mol của chất tan trong 250 cm³ của dung dịch. Tính nồng độ của nó trong mol/dm³.",
      "hint": "Chuyển đổi 250 cm³ thành dm³ trước khi chia số lượng cho âm lượng.",
      "answer": "250 cm³ = 0,250 dm³. c = n ÷ V = 0,0500 ÷ 0,250 = 0,200 mol/dm³.",
      "feedback": {
        "correct": "Đúng. Âm lượng là 0,250 dm³ và chia 0,0500 mol cho nó sẽ được 0,200 mol/dm³.",
        "incorrect": "Không chia cho 250. Chuyển đổi âm lượng trước: 250 cm³ = 0,250 dm³, sau đó chia 0,0500 cho 0,250."
      }
    },
    {
      "id": "p3",
      "prompt": "Đối với C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, 0,10 mol của propan cháy hoàn toàn. Tính lượng khí cacbonic tạo thành và khối lượng của nó. Sử dụng M(CO₂) = 44 g/mol.",
      "hint": "Hệ số của CO₂ là 3, trong khi hệ số của propan là 1. Áp dụng tỉ lệ đó trước khi chuyển đổi sang khối lượng.",
      "answer": "Tỉ lệ propan và carbon dioxide là 1:3, do đó 0,10 mol của propan cho 0,30 mol của CO₂. Khối lượng của nó là 0,30 mol × 44 g/mol = 13,2 g.",
      "feedback": {
        "correct": "Đúng. Nhân với 3 để biết tỉ lệ mol, sau đó nhân với 44 để biết khối lượng.",
        "incorrect": "Phương trình tạo ra ba mol CO₂ cho mỗi một mol propan. Sử dụng 0,10 × 3 = 0,30 mol, sau đó nhân với 44 g/mol."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tìm số mol trong 5,0 g của canxi cacbonat, CaCO₃. Sử dụng M = 100 g/mol.",
      "modelAnswer": "0,050 mol",
      "marking": [
        "Sử dụng khối lượng n = khối lượng mol ÷.",
        "Thay thế 5,0 g và 100 g/mol; đơn vị g/mol thuộc khối lượng mol M.",
        "Tặng 0,050 mol kèm theo thiết bị."
      ],
      "check": {
        "accepted": [
          "0.050 mol",
          "0,050 mol",
          "0.05 mol",
          "0,05 mol",
          "0.050",
          "0,050",
          "0.05",
          "0,05"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Tìm lượng chất tan có trong 40,0 cm³ của dung dịch 0,250 mol/dm³. Đưa ra câu trả lời bằng số mol và cho thấy sự thay đổi âm lượng.",
      "modelAnswer": "0,0100 mol",
      "marking": [
        "Chuyển đổi 40,0 cm³ thành 0,0400 dm³ bằng cách chia cho 1.000.",
        "Sử dụng n = c × V = 0,250 × 0,0400.",
        "Tặng 0,0100 mol kèm theo thiết bị."
      ],
      "check": {
        "accepted": [
          "0.0100 mol",
          "0,0100 mol",
          "0.01 mol",
          "0,01 mol",
          "0.0100",
          "0,0100",
          "0.01",
          "0,01"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Phương trình là 2H₂ + O₂ → 2H₂O. Bạn trộn 4,0 mol của hydro với 1,0 mol của oxygen. Tìm chất phản ứng giới hạn. Làm việc ra nhiều nước nhất được hình thành. Nói tại sao chất phản ứng kia lại dư thừa.",
      "modelAnswer": "Chia mỗi lượng cho hệ số của nó. Hydro tạo ra 4,0 ÷ 2 = 2,0. Oxygen tạo ra 1,0 ÷ 1 = 1,0. Oxi có thương số nhỏ hơn. Vì vậy oxygen bị hạn chế. Một mol oxygen tạo ra hai mol nước. Vậy 2,0 mol tạo thành nước. Hai mol hydro phản ứng với một mol oxygen đó. Điều đó khiến 2,0 mol của 4,0 mol ban đầu của hydro không được sử dụng. Hydro đang dư thừa. Lượng oxygen được cung cấp nhiều hơn lượng oxygen có thể sử dụng.",
      "marking": [
        "Chia mỗi lượng chất phản ứng cho hệ số của nó.",
        "Xác định oxygen là chất phản ứng hết.",
        "Sử dụng tỉ lệ oxygen-nước 1:2 để thu được 2,0 mol của nước.",
        "Giải thích rằng 2,0 mol của hydro còn lại vì chỉ có lượng đó phản ứng."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "12,0 g của magie phản ứng hoàn toàn với axit clohydric dư: Mg + 2HCl → MgCl₂ + H₂. Tìm khối lượng khí hiđro tạo thành. Sử dụng M(Mg) = 24 g/mol và M(H₂) = 2 g/mol.",
      "modelAnswer": "Lượng magie là n = m ÷ M = 12,0 g ÷ 24 g/mol = 0,50 mol. Phương trình cho một mol H₂ ứng với mỗi mol Mg. Vậy 0,50 mol thuộc dạng H₂. Khối lượng của nó là m = n × M = 0,50 mol × 2 g/mol = 1,0 g. Axit dư thừa. Vì vậy magiê là chất phản ứng hết.",
      "marking": [
        "Chuyển đổi 12,0 g của Mg thành 0,50 mol bằng khối lượng mol của nó.",
        "Áp dụng tỉ lệ mol 1:1 Mg-to-H₂ để thu được 0,50 mol của H₂.",
        "Chuyển đổi 0,50 mol của H₂ thành 1,0 g bằng M(H₂) = 2 g/mol.",
        "Xác định magiê là hạn chế vì axit dư thừa."
      ]
    },
    {
      "id": "a5",
      "kind": "short-answer",
      "prompt": "Khối lượng 0,25 mol của carbon dioxide, CO₂ là bao nhiêu? Sử dụng M(CO₂) = 44 g/mol.",
      "modelAnswer": "11 g",
      "marking": [
        "Sử dụng m = n × M.",
        "Thay thế 0,25 mol và 44 g/mol để có được 11 g kèm theo thiết bị."
      ],
      "check": {
        "accepted": [
          "11 g",
          "11g",
          "11",
          "eleven grams"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Học sinh có 10,0 g chứa canxi cacbonat, CaCO₃ và axit clohydric dư thừa. Phản ứng là CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Tính khối lượng khí cacbonic có thể sinh ra. Sử dụng M(CaCO₃) = 100 g/mol và M(CO₂) = 44 g/mol.",
      "whyItTransfers": "Bài học sử dụng quá trình đốt cháy propan để nối khối lượng, số mol và tỉ số cân bằng trong phương trình. Ở đây, người học phải áp dụng cùng một chuỗi cho một phản ứng khác với tỉ lệ khí 1:1 và một chất phản ứng dư, thay vì lặp lại các số propan.",
      "answer": "10,0 g của CaCO₃ là 10,0 ÷ 100 = 0,10 mol. Phương trình cho một mol CO₂ cho mỗi mol CaCO₃, do đó 0,10 mol của CO₂ có dạng. Khối lượng của nó là 0,10 × 44 = 4,4 g. Lượng axit dư thừa nên không làm hạn chế sản phẩm; canxi cacbonat là chất phản ứng hết.",
      "marking": [
        "Tính số lượng CaCO₃ dưới dạng 0,10 mol.",
        "Áp dụng tỉ lệ mol 1:1 để thu được 0,10 mol của CO₂.",
        "Chuyển đổi 0,10 mol của CO₂ thành 4,4 g.",
        "Xác định CaCO₃ là giới hạn vì lượng axit vượt quá."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Nêu rõ mol là gì và giải thích tại sao một mol nước và một mol khí cacbonic có khối lượng khác nhau.",
      "answer": "Mol là các hạt 6,02 × 10²³. Một mol nước có khối lượng khoảng 18 g và một mol carbon dioxide có khối lượng 44 g vì các hạt của chúng có khối lượng công thức tương đối khác nhau, mặc dù số lượng hạt giống nhau.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tính lượng chất tan có trong 50,0 cm³ của dung dịch 0,200 mol/dm³.",
      "answer": "50,0 cm³ = 0,0500 dm³. n = c × V = 0,200 × 0,0500 = 0,0100 mol.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Đối với N₂ + 3H₂ → 2NH₃, 2,0 mol của nitơ được trộn với 3,0 mol của hydro. Xác định chất phản ứng giới hạn và tính lượng amoniac tạo thành.",
      "answer": "Nitơ: 2,0 ÷ 1 = 2,0. Hydro: 3,0 ÷ 3 = 1,0. Hydro đang bị hạn chế. Phương trình cho hai mol amoniac cho mỗi ba mol hydro, do đó 3,0 mol của hydro tạo ra 2,0 mol của amoniac.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Mol là các hạt 6,02 × 10²³. Một mol có khối lượng tính bằng gam bằng khối lượng công thức tương đối. Khối lượng đó là khối lượng mol, tính bằng g/mol.",
    "Thay đổi khối lượng thành mol bằng n = m ÷ M. Thay đổi âm lượng thành dm³ trước khi bạn sử dụng n = c × V.",
    "Các hệ số của phương trình cân bằng cho tỉ lệ mol. Họ không đưa ra tỉ lệ khối lượng. Trước tiên hãy chuyển đổi mọi khối lượng thành mol.",
    "Chất phản ứng giới hạn có lượng nhỏ nhất chia cho hệ số của nó. Nó giới hạn sản phẩm. Chất phản ứng còn lại dư thừa."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi công thức được đọc cùng với đơn vị của nó và mỗi lần thay thế đều được theo sau bởi các từ kiểm tra đơn vị của nó: gam chia cho gam trên mol sẽ cho ra số mol."
    },
    {
      "need": "colour-vision",
      "alternative": "Chất phản ứng giới hạn được xác định bằng thương số và từ giới hạn, không phải bằng màu sắc. Chất phản ứng dư được dán nhãn bằng văn bản và lượng còn lại được nêu."
    },
    {
      "need": "dyslexia",
      "alternative": "Các phép tính tuân theo bố cục bốn dòng cố định: công thức, thay thế, số học, trả lời bằng đơn vị. Bố cục tương tự được sử dụng trong tất cả các ví dụ và đánh giá đã làm việc."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các câu trả lời đều được gõ. Không cần phải kéo hoặc cân bằng phương trình nào bằng cách di chuyển các ô và có thể nhập câu trả lời mol bằng các chữ số thông thường như 0,0025."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, calculations, practice items, assessments and the calcium carbonate transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-chemistry-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against published GCSE chemistry subject content for quantitative chemistry and the mole.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-10",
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
