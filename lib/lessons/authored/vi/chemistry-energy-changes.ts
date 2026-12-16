import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Biến đổi năng lượng
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "energy-changes",
  "version": "1.1.0",
  "subject": "chemistry",
  "curriculum": {
    "reference": "GCSE Chemistry, energy changes: exothermic and endothermic reactions, bond energies, reaction profiles and calorimetry",
    "level": "Key Stage 3 to GCSE",
    "note": "Scope cited against the published subject content for energy changes. All explanations, examples, practice items and assessments are original; no specification text, examination question or mark scheme is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Phân loại phản ứng tỏa nhiệt hoặc thu nhiệt. Sử dụng sự thay đổi nhiệt độ và ký hiệu ΔH. Nói những gì dấu hiệu mô tả.",
      "evidence": "Đối với máy sưởi tay, túi chườm lạnh và quá trình đốt cháy khí mê-tan, người học cho biết môi trường xung quanh ấm hay mát, đưa ra ký hiệu ΔH và giải thích rằng ký hiệu đó mô tả hệ thống chứ không phải nhiệt kế."
    },
    {
      "statement": "Tính ΔH từ enthalpy liên kết. Nói tại sao câu trả lời chỉ là ước tính.",
      "evidence": "Đối với H₂ + Cl₂ → 2HCl, người học thêm các liên kết bị phá vỡ (436 + 243 = 679), thêm các liên kết được hình thành (2 × 432 = 864), báo cáo ΔH = −185 kJ/mol và nói rằng enthalpy liên kết trung bình làm cho kết quả gần đúng."
    },
    {
      "statement": "Sử dụng q = m c ΔT để tìm nhiệt lượng trao đổi. Chia nó cho số mol để có được ΔH trên mỗi mol.",
      "evidence": "Người học tính toán q cho khối lượng đã nêu và độ tăng nhiệt độ, chuyển đổi joules thành kilôgam, chia cho lượng đã phản ứng và gán dấu hiệu cho biết nước ấm lên hay nguội đi."
    },
    {
      "statement": "Cho biết năng lượng hoạt hóa ngoài ΔH trên hồ sơ phản ứng. Nói những gì chất xúc tác thay đổi.",
      "evidence": "Người học đánh dấu Eₐ là mức tăng từ chất phản ứng lên đỉnh và ΔH là sự khác biệt giữa mức chất phản ứng và mức sản phẩm, sau đó tuyên bố rằng chất xúc tác làm giảm Eₐ mà không di chuyển cả hai mức."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "rates-reaction",
      "energy-conservation"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Hydro và oxygen không phản ứng ở nhiệt độ phòng. Phản ứng tỏa ra rất nhiều năng lượng. Tại sao nó không xảy ra?",
        "answer": "Các phân tử phải va chạm trước tiên. Va chạm phải mang đủ năng lượng để phá vỡ liên kết. Sau đó, liên kết mới có thể hình thành. Ở nhiệt độ phòng rất ít va chạm có năng lượng đó. Vì thế phản ứng diễn ra rất chậm. Nó vẫn giải phóng năng lượng tổng thể. Nó chỉ là quá chậm để xem.",
        "targets": [
          "rates-reaction"
        ]
      },
      {
        "id": "d2",
        "question": "Bóng rơi xuống, chạm sàn và dừng lại. Năng lượng của nó có bị phá hủy không? Nói xem nó đã đi đâu.",
        "answer": "Không. Kho động năng của quả bóng đã trống rỗng. Năng lượng được chuyển đến kho nhiệt của quả bóng, sàn nhà và không khí. Một số trong đó đã trở thành âm thanh. Tổng năng lượng của hệ thống rộng hơn là như nhau.",
        "targets": [
          "energy-conservation"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Mở máy sưởi tay ra và nó nóng lên. Bẻ một túi lạnh và nó sẽ lạnh. Cả hai đều là phản ứng hóa học. Cả hai đều không được cắm điện. Sự khác biệt là hướng của năng lượng. Trong máy sưởi tay, sản phẩm giữ ít enthalpy hơn chất phản ứng. Năng lượng dự phòng rời đi dưới dạng nhiệt. Trong túi lạnh, sản phẩm giữ được nhiều hơn. Năng lượng bổ sung đó đến từ bàn tay của bạn.",
    "why": "Thay đổi năng lượng là cách hóa học tự chi trả. Nhiên liệu rất hữu ích vì đốt nó sẽ giải phóng năng lượng. Túi lạnh rất hữu ích vì hòa tan muối sẽ hấp thụ năng lượng. Kế toán tương tự giải thích một hồ sơ phản ứng. Nó giải thích tại sao mặt cắt có một ngọn đồi. Nó giải thích tại sao chất xúc tác lại tạo ra phản ứng nhanh hơn. Nó không làm cho phản ứng giải phóng nhiều năng lượng hơn. Nó cũng giải thích kết quả đo nhiệt lượng. Độ tăng nhiệt độ của phải được chia cho lượng phản ứng. Một định nghĩa về tỏa nhiệt không thể trả lời những câu hỏi đó."
  },
  "explanation": [
    {
      "heading": "Dấu hiệu ΔH cho biết năng lượng đã đi theo hướng nào",
      "paragraphs": [
        "Enthalpy là năng lượng mà một hệ giữ ở áp suất không đổi. Phản ứng có thể thay đổi sự nắm giữ đó. Các sản phẩm có thể ngồi thấp hơn các chất phản ứng. Họ có thể ngồi cao hơn. ΔH là sự khác biệt. Đó là sản phẩm trừ chất phản ứng. Khi sản phẩm giữ ít hơn, ΔH là âm. Phản ứng đó tỏa nhiệt. Năng lượng thoát ra khỏi hệ thống làm ấm môi trường xung quanh. Khi sản phẩm giữ được nhiều hơn, ΔH là dương. Phản ứng đó là phản ứng thu nhiệt. Nó lấy năng lượng từ môi trường xung quanh nên chúng nguội đi.",
        "Nhiệt kế đọc môi trường xung quanh chứ không phải hệ thống. Đó là lý do tại sao dấu của ΔH có thể có vẻ ngược với cảm giác. Phản ứng tỏa nhiệt có ΔH âm. Nó vẫn làm cho dung dịch ấm hơn. Phản ứng thu nhiệt có ΔH dương. Nó làm cho dung dịch lạnh hơn. Phản ứng không nóng cũng không lạnh vẫn có thể thay đổi năng lượng. Sự thay đổi có thể nhỏ. Phản ứng cũng có thể chậm. Nhiệt sau đó rời đi nhanh như khi nó đến."
      ]
    },
    {
      "heading": "Phá vỡ liên kết tốn năng lượng; làm liên kết sẽ trả lại tiền",
      "paragraphs": [
        "Liên kết cộng hóa trị là sự sắp xếp ổn định của các electron dùng chung. Việc kéo các nguyên tử ra xa nhau sẽ tốn năng lượng. Vì vậy, mọi liên kết bị phá vỡ trong chất phản ứng đều là một chi phí. Sự hình thành liên kết mới sẽ giải phóng năng lượng. Vì vậy, mỗi liên kết được thực hiện trong các sản phẩm đều là một khoản thanh toán. Phản ứng tỏa nhiệt khi khoản thanh toán lớn hơn chi phí. Phá vỡ một liên kết không giải phóng năng lượng. Sổ cái tổng thể chỉ đơn giản là có nhiều khoản vào hơn là ra.",
        "Enthalpy liên kết là mức trung bình. Mỗi cái được đo cho một liên kết ở trạng thái khí. Vì vậy, tổng số là ước tính, không phải là giá trị chính xác. Cùng một liên kết O–H có enthalpy hơi khác nhau trong nước và trong rượu. Bảng này đưa ra mức trung bình trên nhiều hợp chất. Phương pháp dự đoán dấu hiệu tốt. Nó cũng dự đoán kích thước thô. Nó không thể thay thế nhiệt lượng kế khi cần một giá trị chính xác. Việc tính toán cũng giả định mọi lần phá vỡ liên kết được liệt kê. Điều đó đúng với các nguyên tử. Cơ chế có thể phá vỡ các liên kết khác nhau."
      ]
    },
    {
      "heading": "Đo nhiệt lượng đo nhiệt lượng, sau đó mol chia nó",
      "paragraphs": [
        "Vật chứa nước được gọi là nhiệt lượng kế. Thí nghiệm đo nhiệt lượng cho phép phản ứng làm nóng hoặc làm mát một khối lượng nước đã biết. Năng lượng trao đổi là khối lượng của nước nhân với nhiệt dung riêng của nó. Nhân số đó với sự thay đổi nhiệt độ. Nhiệt dung riêng là năng lượng cần thiết để tăng một gam lên một độ C. Đối với nước, nó là khoảng 4,18 joules trên gam trên độ. Kết quả, q, là nhiệt lượng của lượng phản ứng trong thí nghiệm đó. Đó không phải là sức nóng cho cả một mol.",
        "Để báo cáo ΔH trên mỗi mol, chia q cho số mol đã phản ứng. Chuyển đổi joules thành kilôgam trước khi bạn báo cáo kilôgam trên mỗi mol. Sau đó chọn dấu hiệu từ sự thay đổi nhiệt độ. Nếu nước ấm lên thì phản ứng tỏa nhiệt. Vậy ΔH âm. Sự phân chia là nơi có nhiều câu trả lời sai. q là tổng năng lượng. Nó không có ý nghĩa trên mỗi mol cho đến khi nó được chia cho số lượng."
      ]
    },
    {
      "heading": "Hồ sơ cho thấy rào cản và sự khác biệt",
      "paragraphs": [
        "Cấu hình phản ứng biểu thị năng lượng theo tiến trình của phản ứng. Các chất phản ứng ngồi ở một cấp độ. Các sản phẩm ngồi ở một nơi khác. Giữa họ là một đỉnh cao. Sự leo thang từ chất phản ứng đến đỉnh là năng lượng hoạt hóa. Đó là năng lượng mà các hạt va chạm cần ít nhất để bắt đầu phản ứng. Sự khác biệt giữa hai cấp độ là ΔH. Đó là hai chiều cao khác nhau. Làm họ bối rối là lỗi mà sơ đồ bộc lộ rõ ​​nhất.",
        "Chất xúc tác mở ra một con đường khác. Nó hạ thấp đỉnh điểm để nhiều va chạm hơn có đủ năng lượng. Tỉ lệ sau đó tăng lên. Chất xúc tác không làm dịch chuyển mức chất phản ứng hoặc sản phẩm. Vậy ΔH không thay đổi. Đối với phản ứng tỏa nhiệt, sản phẩm nằm bên dưới chất phản ứng. Đối với một phản ứng nhiệt họ ngồi ở trên. Hồ sơ là một bản phác thảo. Nó cho thấy rào cản và sự khác biệt. Nó không hiển thị từng bước của một cơ chế thực sự."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "chemistry.equation",
      "body": "Phương trình cân bằng xác định có bao nhiêu liên kết bị phá vỡ và có bao nhiêu hình thức. Một phân tử hydro và một phân tử clo tổng cộng phá vỡ ba liên kết. Hai phân tử hydro clorua sau đó tạo thành hai liên kết mới.",
      "notation": "H₂ + Cl₂ → 2HCl",
      "caption": "Phương trình được cân bằng. Mỗi bên có hai nguyên tử hydro và hai nguyên tử clo. Sử dụng H–H 436, Cl–Cl 243 và H–Cl 432 kJ/mol. Sau đó là ΔH = 679 − 864 = −185 kJ/mol.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 600,
          "max": 900,
          "ticks": [
            {
              "value": 600,
              "label": "600"
            },
            {
              "value": 900,
              "label": "900"
            }
          ],
          "marks": [
            {
              "value": 864,
              "label": "Chất phản ứng",
              "tone": "muted"
            },
            {
              "value": 679,
              "label": "Sản phẩm"
            }
          ],
          "jump": {
            "from": 864,
            "to": 679,
            "label": "ΔH = −185 kJ"
          }
        },
        "caption": "Trong phản ứng tỏa nhiệt, enthalpy của sản phẩm giảm 185 kJ so với chất phản ứng; ΔH = −185 kJ."
      }
    },
    {
      "id": "r2",
      "kind": "chemistry.calculation",
      "body": "Phương trình đo nhiệt lượng tính lượng nhiệt mà nước thu được. Khối lượng phải tính bằng gam. Nhiệt dung riêng phải tính bằng joules trên gam trên độ. Sự thay đổi nhiệt độ phải tính bằng độ C. Kết quả là joules.",
      "notation": "q = m × c × ΔT",
      "caption": "Nước có khối lượng 100 g và ấm lên bởi 6,8 °C. Sau đó q = 100 × 4,18 × 6,8 = 2842,4 J. Đó là nhiệt lượng của lượng phản ứng. Nó chưa phải là một sự thay đổi enthalpy trên mỗi mol."
    },
    {
      "id": "r3",
      "kind": "chemistry.particle-model",
      "body": "Ở cực đại, các hạt va chạm có đủ năng lượng để bắt đầu phá vỡ liên kết cũ. Đỉnh cao là trạng thái chuyển tiếp. Nó không phải là một sản phẩm ổn định. Các hạt không chạm tới nó sẽ bị bật ra không thay đổi. Đó là lý do tại sao một phản ứng thuận lợi vẫn có thể diễn ra chậm.",
      "notation": "chất phản ứng → trạng thái chuyển tiếp → sản phẩm",
      "caption": "Rào cản là năng lượng hoạt hóa. Hiệu giữa mức chất phản ứng và mức sản phẩm là ΔH. Chất xúc tác làm giảm rào cản. Nó không thay đổi sự khác biệt."
    },
    {
      "id": "r4",
      "kind": "chemistry.formula",
      "body": "Sổ cái liên kết là một phép trừ và thứ tự rất quan trọng. Thêm mọi liên kết bị phá vỡ trong các chất phản ứng. Thêm mọi liên kết được hình thành trong các sản phẩm. Sau đó trừ tổng số thứ hai từ số thứ nhất. Kết quả âm tính có nghĩa là các liên kết hình thành được giải phóng nhiều hơn các liên kết bị phá vỡ được hấp thụ.",
      "notation": "ΔH = Σ(năng lượng liên kết bị phá vỡ) − Σ(năng lượng liên kết được tạo thành)",
      "caption": "Đối với H₂ + Cl₂ → 2HCl: 679 − 864 = −185 kJ/mol. Câu trả lời là một ước tính. Enthalpy liên kết là giá trị trung bình, không phải giá trị cho phản ứng này."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Hãy tính ΔH cho H₂ + Cl₂ → 2HCl. Sử dụng H–H 436, Cl–Cl 243 và H–Cl 432 kJ/mol. Cho biết phản ứng đó là tỏa nhiệt hay thu nhiệt.",
      "steps": [
        {
          "move": "Liệt kê các liên kết bị phá vỡ trong các chất phản ứng: một H–H và một Cl–Cl.",
          "why": "Phá vỡ liên kết là chi phí năng lượng. Đếm mọi liên kết chất phản ứng bị phá vỡ trước khi bạn xem xét bất kỳ liên kết sản phẩm nào."
        },
        {
          "move": "Thêm enthalpy liên kết: 436 + 243 = 679 kJ/mol được hấp thụ.",
          "why": "Đây là mức trung bình cho các liên kết khí. Tổng ước tính năng lượng cần thiết để tách các chất phản ứng thành các nguyên tử."
        },
        {
          "move": "Liệt kê và cộng các liên kết được hình thành: hai liên kết H–Cl. Đó là 2 × 432 = 864 kJ/mol đã được phát hành.",
          "why": "Hai liên kết H–Cl hình thành. Phương trình cân bằng tạo ra hai phân tử hydro clorua chứ không phải một."
        },
        {
          "move": "Trừ đi năng lượng giải phóng từ năng lượng hấp thụ. ΔH = 679 − 864 = −185 kJ/mol.",
          "why": "Kết quả âm tính có nghĩa là liên kết hình thành được giải phóng nhiều hơn liên kết bị phá vỡ được hấp thụ. Vậy phản ứng có tỏa nhiệt."
        }
      ],
      "answer": "ΔH = −185 kJ/mol, nên phản ứng tỏa nhiệt."
    },
    {
      "id": "w2",
      "prompt": "Phản ứng làm tăng nhiệt độ của 100 g của nước lên 6,8 °C. Lượng phản ứng là 0,0500 mol. Lấy c = 4,18 J/g °C. Tính ΔH trên mỗi mol.",
      "steps": [
        {
          "move": "Tính nhiệt lượng mà nước thu được: q = 100 × 4,18 × 6,8 = 2842,4 J.",
          "why": "Khối lượng của nước, nhiệt dung riêng và độ tăng nhiệt độ của nước là các yếu tố đầu vào. Họ cùng nhau cung cấp năng lượng mà nó hấp thụ. Đơn vị là joules."
        },
        {
          "move": "Chuyển đổi nhiệt thành kilojoules: 2842,4 ÷ 1000 = 2,8424 kJ.",
          "why": "ΔH mỗi mol thường được báo cáo bằng kilôgam trên mỗi mol. Vì vậy, hãy chuyển đổi joules trước tiên."
        },
        {
          "move": "Chia cho lượng phản ứng: 2,8424 ÷ 0,0500 = 56,848 kJ/mol.",
          "why": "Thí nghiệm đo nhiệt lượng cho 0,0500 mol. Nó không đo được toàn bộ mol, vì vậy hãy chia tỉ lệ thành một mol."
        },
        {
          "move": "Chọn dấu hiệu. Nước ấm lên nên phản ứng tỏa nhiệt. Điều đó mang lại ΔH = −56,8 kJ/mol.",
          "why": "Nhiệt kế đo môi trường xung quanh. tăng nhiệt độ có nghĩa là hệ thống mất enthalpy đối với chúng."
        }
      ],
      "answer": "ΔH = −56,8 kJ/mol, nên phản ứng tỏa nhiệt."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Các liên kết bị phá vỡ sẽ giải phóng năng lượng, đó là lý do tại sao nhiên liệu cháy tỏa nhiệt.",
      "whyItFails": "Phá vỡ bất kỳ liên kết nào đều cần năng lượng. Liên kết là một sự sắp xếp ổn định. Kéo nó ra ngoài chi phí. Nhiên liệu cháy tỏa nhiệt vì một lý do khác. Các liên kết mới trong carbon dioxide và nước giải phóng nhiều năng lượng hơn. Các liên kết bị phá vỡ trong nhiên liệu và lượng oxygen được hấp thụ ít hơn. Nhiệt độ là sự khác biệt. Nó không đến từ sự tan vỡ.",
      "correction": "Viết sổ cái thành hai dòng. Liên kết bị phá vỡ là một chi phí. Liên kết được hình thành là một khoản thanh toán. Dấu hiệu của ΔH là thanh toán trừ đi chi phí.",
      "contrast": {
        "wrong": "các liên kết trong nhiên liệu bị đứt và giải phóng nhiệt",
        "right": "phá vỡ liên kết của nhiên liệu sẽ tiêu tốn năng lượng; hình thành carbon dioxide và nước giải phóng nhiều hơn, do đó sự chênh lệch để lại dưới dạng nhiệt"
      }
    },
    {
      "id": "m2",
      "belief": "Phản ứng tỏa nhiệt có ΔH dương vì nhiệt độ tăng.",
      "whyItFails": "ΔH mô tả hệ thống. Nhiệt độ mô tả môi trường xung quanh. Trong phản ứng tỏa nhiệt, hệ mất enthalpy với môi trường xung quanh. Vậy ΔH âm tính ngay cả khi nhiệt kế tăng. Phản ứng thu nhiệt có ΔH dương. Nó làm mát xung quanh.",
      "correction": "Quyết định dấu từ hướng truyền năng lượng. Đừng đọc nó ra khỏi nhiệt kế. Tỏa nhiệt có nghĩa là năng lượng rời khỏi hệ thống, vì vậy ΔH âm.",
      "contrast": {
        "wrong": "hỗn hợp nóng lên nên ΔH phải dương",
        "right": "hỗn hợp trở nên nóng hơn vì hệ thống giải phóng enthalpy nên ΔH âm"
      }
    },
    {
      "id": "m3",
      "belief": "q từ m c ΔT đã là sự thay đổi enthalpy trên mỗi mol.",
      "whyItFails": "q là nhiệt lượng trao đổi cho lượng phản ứng trong thí nghiệm đó. Đơn vị của nó là joules. Enthalpy trên mỗi mol cần q chia cho số mol. Sau đó chuyển đổi sang kilôgam trên mỗi mol. Lấy dấu từ sự thay đổi nhiệt độ. Chỉ riêng việc báo cáo q đã cung cấp tổng năng lượng. Tổng số đó phụ thuộc vào mức độ bạn tình cờ sử dụng.",
      "correction": "Mang theo các đơn vị. q tính bằng joules. n tính bằng mol. q ÷ n được tính bằng jun trên mol. Chuyển đổi sang kilôgam trên mol chỉ sau khi chia.",
      "contrast": {
        "wrong": "q = 2842,4 J, vậy ΔH = 2842,4 kJ/mol",
        "right": "q = 2842,4 J cho 0,0500 mol, do đó ΔH = −2,8424 ÷ 0,0500 = −56,8 kJ/mol"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Sử dụng enthalpy liên kết để tính ΔH cho N₂ + 3H₂ → 2NH₃. N≡N 945, H–H 436 và N–H 391 kJ/mol.",
      "hint": "Đếm ba liên kết H–H bị phá vỡ và sáu liên kết N–H được hình thành; các hệ số trong phương trình cân bằng quyết định cả hai số lượng.",
      "answer": "Liên kết bị phá vỡ = 945 + 3 × 436 = 2253 kJ/mol. Liên kết được hình thành = 6 × 391 = 2346 kJ/mol. ΔH = 2253 − 2346 = −93 kJ/mol, do đó phản ứng tỏa nhiệt.",
      "feedback": {
        "correct": "Chính xác. Sáu liên kết N–H đến từ hai phân tử NH₃, mỗi phân tử có ba liên kết N–H; dấu âm có nghĩa là các liên kết được hình thành được giải phóng nhiều hơn các liên kết bị phá vỡ được hấp thụ.",
        "incorrect": "Kiểm tra số lượng: ba liên kết H–H bị phá vỡ và hai phân tử NH₃ tạo thành sáu liên kết N–H. Sau đó trừ đi các liên kết được hình thành từ các liên kết bị phá vỡ."
      }
    },
    {
      "id": "p2",
      "prompt": "25,0 cm³ của 1,00 mol/dm³ axit clohydric được trung hòa bằng natri hydroxit dư. Nhiệt độ tăng 6,5 °C. Tính q, sau đó ΔH trên mỗi mol nước tạo thành. Giả sử dung dịch có khối lượng riêng và nhiệt dung riêng của nước.",
      "hint": "25,0 cm³ của dung dịch là về 25,0 g. Chuyển âm lượng sang dm³ trước khi tìm mol: 25,0 cm³ = 0,0250 dm³.",
      "answer": "q = 25,0 × 4,18 × 6,5 = 679,25 J = 0,679 kJ. Số mol axit = 1,00 × 0,0250 = 0,0250 mol và mỗi mol axit tạo thành một mol nước. ΔH = −0,679 ÷ 0,0250 = −27,2 kJ/mol.",
      "feedback": {
        "correct": "Chính xác. Dấu âm vì nhiệt độ tăng và phép chia cho 0,0250 mol là nguyên nhân biến nhiệt lượng đo được thành sự thay đổi enthalpy mol.",
        "incorrect": "Hai kiểm tra: 25,0 cm³ là 0,0250 dm³, không phải 25 dm³; và q phải được chia cho số mol trước khi nó được gọi là ΔH trên mỗi mol."
      }
    },
    {
      "id": "p3",
      "prompt": "Một phản ứng tỏa nhiệt có chất phản ứng ở 120 kJ/mol và sản phẩm ở 50 kJ/mol. Đỉnh cao của hồ sơ của nó là ở 270 kJ/mol. Nêu năng lượng hoạt hóa và ΔH. Giải thích những gì chất xúc tác thay đổi và những gì không.",
      "hint": "Eₐ là độ cao từ chất phản ứng đến cực đại; ΔH là mức của sản phẩm trừ đi mức của chất phản ứng.",
      "answer": "Eₐ = 270 − 120 = 150 kJ/mol. ΔH = 50 − 120 = −70 kJ/mol. Chất xúc tác làm giảm đỉnh, do đó Eₐ giảm, nhưng nó không làm thay đổi mức chất phản ứng hoặc sản phẩm, vì vậy ΔH vẫn ở −70 kJ/mol.",
      "feedback": {
        "correct": "Chính xác. Rào cản được đo từ các chất phản ứng, trong khi ΔH được đo giữa hai mức, đó là lý do tại sao chất xúc tác có thể thay đổi mức này mà không làm thay đổi mức kia.",
        "incorrect": "Eₐ là độ tăng từ chất phản ứng đến đỉnh (150 kJ/mol), không phải độ cao của đỉnh trên 0; ΔH là sản phẩm trừ chất phản ứng, vì vậy 50 − 120 = −70 kJ/mol."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Hãy tính ΔH cho H₂ + Br₂ → 2HBr. Sử dụng H–H 436, Br–Br 193 và H–Br 366 kJ/mol.",
      "modelAnswer": "ΔH = −103 kJ/mol",
      "marking": [
        "Thêm các liên kết bị phá vỡ: 436 + 193 = 629 kJ/mol.",
        "Thêm các liên kết được hình thành: 2 × 366 = 732 kJ/mol, sau đó báo cáo 629 − 732 = −103 kJ/mol."
      ],
      "check": {
        "accepted": [
          "−103 kJ/mol",
          "-103 kJ/mol",
          "ΔH = −103 kJ/mol",
          "ΔH = -103 kJ/mol",
          "−103",
          "-103"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Phản ứng làm tăng nhiệt độ của 50,0 g của nước lên 4,0 °C. Tính nhiệt lượng do nước thu được. Lấy c = 4,18 J/g °C.",
      "modelAnswer": "836 J",
      "marking": [
        "Sử dụng q = m c ΔT với khối lượng tính bằng gam và nhiệt độ thay đổi tính bằng độ.",
        "Báo cáo 50,0 × 4,18 × 4,0 = 836 J với thiết bị."
      ],
      "check": {
        "accepted": [
          "836 J",
          "836",
          "0.836 kJ",
          "0,836 kJ"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Chất xúc tác giúp phản ứng diễn ra nhanh hơn. Sự thay đổi enthalpy khi có và không có chất xúc tác là như nhau. Giải thích tại sao cả hai câu đều đúng.",
      "modelAnswer": "Chất xúc tác mở ra một con đường khác. Tuyến đường đó có năng lượng hoạt hóa thấp hơn. Vậy va chạm nhiều có đủ năng lượng để phản ứng. Tỉ lệ tăng lên. Chất xúc tác không làm thay đổi năng lượng của chất phản ứng hoặc sản phẩm. ΔH là sự khác biệt giữa hai cấp độ đó. Vậy ΔH không thay đổi. Chất xúc tác làm giảm rào cản giữa các cấp độ. Nó không di chuyển các cấp độ. Chất xúc tác cũng không được sử dụng hết. Vì vậy nó có thể lặp lại cùng một lộ trình nhiều lần.",
      "marking": [
        "Giải thích rằng chất xúc tác làm giảm năng lượng hoạt hóa bằng cách cung cấp một lộ trình thay thế.",
        "Liên kết rào cản thấp hơn với tỉ lệ va chạm thành công lớn hơn và do đó tốc độ nhanh hơn.",
        "Nói rằng mức năng lượng của chất phản ứng và sản phẩm, và do đó ΔH, không thay đổi."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Người học lên kế hoạch cho một thí nghiệm đo nhiệt lượng. Kẽm phản ứng với dung dịch đồng(II) sunfat. Mô tả các phép đo cần thiết. Giải thích cách tìm nhiệt lượng trao đổi. Sau đó giải thích cách tìm ΔH trên mỗi mol. Nêu một thay đổi làm giảm sự mất nhiệt.",
      "modelAnswer": "Đo một thể tích đã biết của dung dịch đồng (II) sunfat. Giả sử mật độ của nó là mật độ của nước, do đó bạn có được khối lượng của nó. Ghi lại nhiệt độ ban đầu. Thêm một lượng kẽm dư thừa đã biết. Khuấy. Ghi lại nhiệt độ cao nhất đạt được. Tính nhiệt lượng thu được từ dung dịch với q = m c ΔT, sử dụng c = 4,18 J/g °C. Tìm số mol đồng(II) sunfat đã phản ứng. Sử dụng nồng độ và khối lượng của nó. Chuyển đổi q thành kilôgam. Chia cho những mol đó. Phản ứng tỏa nhiệt nên dung dịch nóng lên và ΔH âm tính: ΔH = −q/n. Sử dụng cốc cách nhiệt hoặc nắp đậy. Điều đó làm giảm sự mất nhiệt ra môi trường xung quanh. Thêm kẽm nhanh chóng để không bỏ sót nhiệt độ cao nhất.",
      "marking": [
        "Đo thể tích hoặc khối lượng dung dịch, nhiệt độ ban đầu và nhiệt độ tối đa sau khi thêm kẽm.",
        "Sử dụng q = m c ΔT với khối lượng và độ tăng nhiệt độ của dung dịch, đồng thời chuyển đổi joules thành kilojoule.",
        "Chia q cho số mol đồng(II) sunfat đã phản ứng và cho ΔH dấu âm vì dung dịch ấm lên.",
        "Nêu tên một cải tiến thực sự, chẳng hạn như bình hoặc nắp cách nhiệt, giúp giảm thất thoát nhiệt ra môi trường xung quanh."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Gói lạnh chứa amoni nitrat rắn được tách ra khỏi nước bằng một con dấu. Khi miếng bịt bị rách, muối sẽ tan và gói trở nên lạnh. Giải thích lý do tại sao gói nguội đi, sử dụng ΔH và môi trường xung quanh. Dự đoán dấu hiệu của ΔH cho sự hòa tan.",
      "whyItTransfers": "Bài học sử dụng phản ứng giữa hai chất hoá học. Ở đây, quá trình đang được giải thể và người học phải chuyển cùng một cách tính toán hệ thống so với môi trường xung quanh sang một sự thay đổi vật lý chứ không phải là một phản ứng, sau đó chọn dấu theo hướng truyền năng lượng.",
      "answer": "Hòa tan amoni nitrat là phản ứng thu nhiệt: quá trình tiêu tốn nhiều năng lượng hơn năng lượng giải phóng. Hệ (muối và nước) tăng enthalpy, nên ΔH dương. Năng lượng đó đến từ môi trường xung quanh, bao gồm cả nước và gói hàng, do đó nhiệt năng của chúng giảm xuống và gói hàng có cảm giác lạnh. Năng lượng chưa bị phá hủy; nó đã di chuyển từ môi trường xung quanh vào hệ thống. Túi chườm rất hữu ích vì cảm giác lạnh kéo dài trong khi muối tiếp tục tan.",
      "marking": [
        "Xác định quá trình là thu nhiệt và cho ΔH một dấu dương.",
        "Giải thích rằng năng lượng được lấy từ môi trường xung quanh, làm giảm nhiệt độ của chúng.",
        "Sử dụng sự bảo toàn năng lượng thay vì nói cái lạnh được tạo ra hoặc năng lượng đó biến mất."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Nêu mối liên hệ giữa sự phá vỡ liên kết, sự hình thành liên kết và dấu của ΔH.",
      "answer": "Liên kết bị phá vỡ sẽ hấp thụ năng lượng và tạo ra liên kết sẽ giải phóng năng lượng. ΔH là năng lượng hấp thụ trừ đi năng lượng giải phóng; ΔH âm có nghĩa là lượng được giải phóng nhiều hơn là được hấp thụ, do đó phản ứng tỏa nhiệt.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Phản ứng làm tăng nhiệt độ của 150 g của nước lên 10,0 °C. Lấy c = 4,18 J/g °C, tính nhiệt lượng mà nước thu được.",
      "answer": "q = 150 × 4,18 × 10,0 = 6270 J, hoặc 6,27 kJ.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Giải thích tại sao năng lượng hoạt hóa trên sơ đồ phản ứng không bằng ΔH.",
      "answer": "Năng lượng hoạt hóa là độ cao từ chất phản ứng đến đỉnh mà rào cản va chạm phải được phá bỏ. ΔH là sự chênh lệch giữa mức chất phản ứng và mức sản phẩm. Chất xúc tác có thể hạ thấp rào cản mà không làm thay đổi ΔH.",
      "when": "month-later"
    }
  ],
  "summary": [
    "ΔH là enthalpy của sản phẩm trừ đi chất phản ứng. Nó là âm đối với tỏa nhiệt và dương đối với thu nhiệt.",
    "Phá vỡ liên kết tốn năng lượng. Làm liên kết giải phóng nó. Vì vậy, liên kết ΔH = bị phá vỡ liên kết − được hình thành. Enthalpy liên kết trung bình làm cho kết quả đó trở thành ước tính.",
    "Phép đo nhiệt lượng cho q = m c ΔT cho lượng đã phản ứng. Chia theo mol. Sau đó chuyển đổi sang kilôgam trên mỗi mol.",
    "Trên một cấu hình, Eₐ là độ cao từ chất phản ứng đến đỉnh. ΔH là sự khác biệt giữa hai cấp độ. Chất xúc tác chỉ thay đổi độ leo."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mọi phương trình và phép tính cũng được trình bày bằng chữ và cấu hình phản ứng được mô tả dưới dạng danh sách có thứ tự các mức và độ cao thay vì dưới dạng đường cong màu."
    },
    {
      "need": "colour-vision",
      "alternative": "Tỏa nhiệt và thu nhiệt được dán nhãn bằng từ ngữ và ký hiệu, không chỉ phân biệt bằng màu sắc; đỉnh cao và cấp độ của hồ sơ mang nhãn văn bản."
    },
    {
      "need": "dyslexia",
      "alternative": "Mỗi phép tính đều tuân theo cùng một mẫu bốn dòng: mối quan hệ, sự thay thế bằng đơn vị, kết quả tính bằng kilôgam và dấu hiệu với lý do của nó."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các câu trả lời đều được đánh máy hoặc chọn lọc; không cần phải kéo, vẽ hoặc thay đổi kích thước sơ đồ để hoàn thành bài học."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice items, assessments and the reaction-profile description are original to OpenMind."
    },
    {
      "sourceId": "gcse-chemistry-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE chemistry subject content for energy changes.",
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
      "lessonVersion": "1.1.0"
    }
  ]
};
