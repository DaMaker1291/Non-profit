import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Lũy thừa: nhập môn
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "indices-intro",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: integer and fractional indices, roots, and the laws of indices for multiplying and dividing powers",
    "level": "Key Stage 3 to GCSE Foundation and Higher",
    "note": "Scope cited against the published GCSE mathematics subject content for number. The lesson derives the laws rather than asking for recall, and keeps the same-base condition explicit. No specification, textbook or commercial lesson text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Giải thích số mũ dưới dạng số lượng các yếu tố lặp lại. Tính lũy thừa mà không coi số mũ là một số nhân.",
      "evidence": "Người học nói 3⁴ là 3 × 3 × 3 × 3 = 81 chứ không phải 12, giải thích tại sao 2¹⁰ là 1024 chứ không phải 20 và đọc 2x³ là 2 × x³ chứ không phải (2x)³."
    },
    {
      "statement": "Sử dụng các luật nhân, chia và lũy thừa của các biểu thức có cùng cơ số. Nói tại sao mỗi luật đều đúng.",
      "evidence": "Người học đơn giản hóa 3a² × 4a³ thành 12a⁵, 8x⁵ ÷ 2x² thành 4x³ và (2x³)² × x⁴ thành 4x¹⁰, lấy số học chỉ mục từ các bản sao viết và từ chối kết hợp 2³ × 3² thành một sức mạnh."
    },
    {
      "statement": "Giải thích và tính các số mũ 0, âm và phân số. Rút ra chúng từ định luật chia và từ nghịch đảo của phép nhân.",
      "evidence": "Người học suy ra a⁰ = 1 từ aⁿ ÷ aⁿ, đánh giá 2⁻³ là 1/8 và đánh giá 27²⁄³ là 9 bằng cách lấy căn bậc ba trước khi bình phương, cho biết số nào là căn và số nào là lũy thừa."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "order-ops"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Đánh giá 2 + 3 × 4.",
        "answer": "14. Phép nhân đi trước phép cộng ở đây. Vì vậy 3 × 4 = 12, sau đó là 2 + 12 = 14. Đọc từ trái sang phải sẽ ra 20. Đó là câu trả lời cho lần kiểm tra tiếp theo.",
        "targets": [
          "order-ops"
        ]
      },
      {
        "id": "d2",
        "question": "Đánh giá (2 + 3) × 4.",
        "answer": "20. Dấu ngoặc được thực hiện đầu tiên. 2 + 3 = 5, sau đó là 5 × 4 = 20. Dấu ngoặc thay đổi thao tác nào thực hiện trước. Trong bài học này, dấu ngoặc cũng thay đổi cơ số của lũy thừa.",
        "targets": [
          "order-ops"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Tờ giấy có độ dày khoảng 0,1 mm. Gấp nó làm đôi mười lần. Ngăn xếp sẽ dày 0,1 × 2¹⁰ = 102,4 mm. Đó là về chiều rộng của bàn tay của bạn. Ngăn xếp có các lớp 1024. Nó không có các lớp 10 × 2 = 20. Số tăng nhỏ ở đây được gọi là số mũ. Chỉ mục đếm số lượng bản sao bạn nhân lên. Vì vậy, việc nhân đôi lặp đi lặp lại sẽ tăng nhanh hơn nhiều so với phép cộng lặp lại. Cách viết tắt tương tự cho thấy tại sao 2⁵ × 2³ = 2⁸. Nhưng 2⁵ + 2³ là 40. Luật nhân nối các bản sao. Ngoài ra thì không.",
    "why": "Chỉ mục không phải là một hoạt động mới. Nó là tốc ký cho phép nhân lặp đi lặp lại. Đó là lý do tại sao luật pháp rất đơn giản. Lấy a² × a³. Viết nó ra sẽ có năm bản sao của a, do đó số lượng sẽ cộng lại. Chia a⁵ cho a² sẽ loại bỏ hai trong số chúng. (a²)³ là ba nhóm gồm hai bản sao. Định luật chỉ đúng khi cơ số giống nhau. Các bản sao của các số khác nhau không thể đếm cùng nhau. Số 0, số mũ âm và phân số không phải là ba trường hợp ngoại lệ riêng biệt. lũy thừa a⁰ đến từ việc chia một lũy thừa cho chính nó. lũy thừa a⁻² đến từ việc thực hiện phép trừ dưới 0. lũy thừa a¹⁄² xuất phát từ việc hỏi số lần chính nó cho ra. Làm việc cả hai bên."
  },
  "explanation": [
    {
      "heading": "Chỉ mục đếm số bản sao. Nó không nhân lên.",
      "paragraphs": [
        "Ký hiệu aⁿ có nghĩa là n bản sao của a nhân với nhau. Vậy a⁵ = a × a × a × a × a. a là cơ số. Cơ số là số được nhân. 5 là chỉ mục. Một tên khác cho số mũ là số mũ. Chỉ mục đếm số bản sao. Nó không phải là một số nhân. 3⁴ = 3 × 3 × 3 × 3 = 81. Nó không phải là 3 × 4 = 12. Tương tự như vậy 2¹⁰ = 1024, không phải 20. Đánh giá một sức mạnh là tính ra giá trị của nó. Đây là lý do tại sao sức mạnh phát triển rất nhanh. Nhân đôi số mũ sẽ bình phương giá trị, vì a²ⁿ = (aⁿ)². Nhân đôi số nhân chỉ nhân đôi kết quả.",
        "Ký hiệu đã có sẵn trong đơn vị diện tích và thể tích. Hình vuông có cạnh 5 cm có diện tích 5² = 25 cm². Đó là 5 × 5 bình phương của 1 cm². Khối lập phương có cạnh 5 cm có thể tích 5³ = 125 cm³. Trong đại số, cách viết tắt tương tự giữ cho các biểu thức ngắn gọn. Tích x · x · x là x³. Sức mạnh chỉ thuộc về con số được viết trên đó. Vậy 2x³ có nghĩa là 2 × x³. 2 là hệ số. Hệ số là số nhân phần chữ cái. Dấu ngoặc thay đổi đế. (2x)³ = 8x³, trong khi 2x³ = 2 × x³."
      ]
    },
    {
      "heading": "Nhân thêm số đếm. Phép chia trừ chúng.",
      "paragraphs": [
        "Bắt đầu với a² × a³ = (a × a)(a × a × a) = a⁵. Hai nhóm bản sao được viết lần lượt. Vì vậy, số lượng của họ thêm vào. Nói chung aᵐ × aⁿ = aᵐ⁺ⁿ. Điều này chỉ đúng khi cơ số giống nhau. Điều kiện đó không phải là trang trí. 2³ × 2² = 2⁵. Nhưng 2³ × 3² không thể được viết dưới dạng một lũy thừa. Các bản sao có số lượng khác nhau. Giá trị của nó là 8 × 9 = 72, không phải 6⁵.",
        "Phòng hủy bản sao. Bây giờ chia a⁵ cho a². Hai bản sao bị hủy và còn lại ba bản. Vậy aᵐ ÷ aⁿ = aᵐ⁻ⁿ, miễn là a không bằng 0. Các hệ số được xử lý ngoài lũy thừa. Hệ số không phải là lũy thừa của cơ số. 3a² × 4a³ = (3 × 4)(a² × a³) = 12a⁵. Ngoài ra 8x⁵ ÷ 2x² = 4x³. Công suất được nâng lên thành công suất nhân các số mũ. (a²)³ có nghĩa là ba bản sao của a². Đó là sáu bản sao của a. Vậy (aᵐ)ⁿ = aᵐⁿ. Đây là một luật khác với phép nhân. Trộn lẫn cả hai là lỗi chỉ mục phổ biến nhất."
      ]
    },
    {
      "heading": "Các số mũ 0 và âm tiếp tục mô hình.",
      "paragraphs": [
        "Quy tắc là a⁰ = 1 cho mọi cơ số khác 0. Nó không phải là một định nghĩa được phát minh ra để lấp đầy khoảng trống. Chia aⁿ cho aⁿ. Điều đó mang lại aⁿ⁻ⁿ = a⁰. Ví dụ 5³ ÷ 5³ = 125 ÷ 125 = 1. Vậy 5⁰ = 1. Cơ số không được bằng 0. 0ⁿ ÷ 0ⁿ sẽ chia cho 0. 0⁰ không được xác định. Giá trị không được xác định khi quy tắc không đưa ra câu trả lời nào cả. Số 0 đến lũy thừa âm không được xác định vì lý do tương tự.",
        "Số mũ âm có nghĩa là nghịch đảo. Nghịch đảo là 1 chia cho số. Số mũ âm không phải là giá trị âm. Luật trừ tiếp tục đi xuống dưới 0. 2² ÷ 2⁵ = 2⁻³. Cùng một bộ phận là 4 ÷ 32 = 1/8. Vậy 2⁻³ = 1/8. Nói chung a⁻ⁿ = 1/aⁿ, miễn là a không bằng 0. Kết quả là dương bất cứ khi nào a dương. Các lũy thừa giảm dần của 2 hiển thị mẫu không có đại số. 32, 16, 8, 4, 2, 1, 1/2, 1/4. Mỗi học kỳ bằng một nửa học kỳ trước. Số mũ âm di chuyển lũy thừa xuống dưới thanh phân số. Nó không thay đổi dấu hiệu của câu trả lời."
      ]
    },
    {
      "heading": "Số mũ phân số là một căn. Vẫn còn hai cái bẫy.",
      "paragraphs": [
        "Số mũ phân số có nghĩa là căn. Căn số là số tự nhân với chính nó để có cơ số. Căn bậc hai của một bình phương là a. Căn bậc ba của một hình khối là a. Căn bậc 4 của a cho biết a khi nó được sử dụng bốn lần. Nếu a¹⁄² × a¹⁄² = a¹, thì a¹⁄² tự nhân với a. Vì vậy, a¹⁄² = √a, dành cho ≥ 0. Mẫu số của phân số là căn nguyên. Tử số là lũy thừa. Vậy aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Sau đó là 16³⁄⁴ = (⁴√16)³ = 2³ = 8. Căn bậc 4 của 16 là 2. Khi đó 2 lập phương là 8. Ngoài ra 27²⁄³ = (³√27)² = 3² = 9. Số mũ phân số không có nghĩa là nhân với phân số. 16³⁄⁴ là 8, không phải 12.",
        "Hai cái bẫy tồn tại ở mọi quy tắc trên. Đầu tiên là nơi lũy thừa thuộc về. ZQX0QZ có nghĩa là ZQX1QZ ZQX2QZ ZQX3QZ. Nhưng (ZQX4QZ có nghĩa là (ZQX5QZ) ZQX6QZ ZQX7QZ. Với ZQX8QZ ZQX9QZ ZQX10QZ, cái đầu tiên là ZQX11QZ và cái thứ hai là ZQX12QZ. Việc thiếu khung ZQX13QZ không phải là một sự khác biệt nhỏ. Cái bẫy thứ hai là sử dụng luật về thao tác sai. Phép nhân sẽ cho ZQX14QZ ZQX15QZ ZQX16QZ ZQX17QZ ZQX18QZ Nhưng ZQX19QZ ZQX20QZ ZQX21QZ không phải là ZQX22QZ. Với ZQX23QZ ZQX24QZ ZQX25QZ thì đó là ZQX26QZ ZQX27QZ ZQX28QZ ZQX29QZ ZQX30QZ, trong khi ZQX31QZ là ZQX32QZ. Khi nghi ngờ một luật, hãy thay thế một số nhỏ. Thay thế có nghĩa là đặt một số vào vị trí của chữ cái. Sau đó, tìm ra quy tắc ZQX34QZ ZQX35QZ ZQX36QZ không phải là quy tắc."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Mọi luật đều có thể nhìn thấy được khi bạn viết ra các bản sao. Luật nhân nối hai nhóm bản sao. Luật phân chia hủy bỏ các bản sao. Luật lũy thừa đếm các nhóm bản sao.",
      "notation": "a² × a³ = (a·a)(a·a·a) = a⁵ · a⁵ ÷ a² = a³ · (a²)³ = a⁶ · 3a² × 4a³ = 12a⁵",
      "caption": "Dòng đầu tiên có hai bản, sau đó là ba bản. Tổng cộng là năm, do đó các số mũ sẽ cộng lại. Dòng thứ hai hủy bỏ hai trong số năm bản sao. Ba còn lại, vì vậy các số mũ trừ đi. Dòng thứ ba là ba nhóm gồm hai bản sao. Tổng cộng là sáu, vì vậy các số mũ sẽ nhân lên. Hệ số 3 × 4 là riêng biệt. Nó tính toàn bộ các hạng tử, không phải bản sao của a.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 0,
          "max": 10,
          "ticks": [
            {
              "value": 0,
              "label": "0"
            },
            {
              "value": 10,
              "label": "10"
            }
          ],
          "marks": [
            {
              "value": 1,
              "label": "1"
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
              "value": 8,
              "label": "8"
            }
          ]
        },
        "caption": "Lũy thừa của 2: 1, 2, 4, 8; mỗi bước nhân thêm 2."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Danh sách lũy thừa giảm dần của hiển thị các số mũ bằng 0 và âm. Họ thực hiện cùng một khuôn mẫu. Chúng không phải là những định nghĩa mới.",
      "notation": "2⁵ 32 · 2⁴ 16 · 2³ 8 · 2² 4 · 2¹ 2 · 2⁰ 1 · 2⁻¹ 1/2 · 2⁻² 1/4 · mỗi số hạng bằng số hạng trước chia cho 2",
      "caption": "Mỗi bước chia cho 2. Đi qua 2¹ buộc 2⁰ = 1. Sau đó là 2⁻¹ = 1/2 và 2⁻² = 1/4. Các giá trị vẫn tích cực. Chỉ có số mũ trở nên tiêu cực. Số mũ âm ghi lại phép chia chứ không phải số âm."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Số mũ phân số được đọc thành hai phần. Mẫu số lấy căn. Sau đó tử số nâng kết quả lên lũy thừa.",
      "notation": "16³⁄⁴ = (⁴√16)³ = 2³ = 8 · 27²⁄³ = (³√27)² = 3² = 9 · aᵐ⁄ⁿ = (ⁿ√a)ᵐ",
      "caption": "Trật tự là một sự lựa chọn, không phải là một quy tắc. Bạn có thể lấy căn trước hoặc sau khi cấp nguồn. Lấy căn trước sẽ giữ cho số lượng nhỏ. Căn bậc 4 của 16 là 2, sau đó 2³ là 8. Nâng lên đầu tiên sẽ cho ra căn thứ tư của 4096. Đó là 8 tương tự, nhưng khó nhìn hơn."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Rút gọn 3a² × 4a³. Kiểm tra kết quả với a = 2.",
      "steps": [
        {
          "move": "Nhân các hệ số: 3 × 4 = 12.",
          "why": "Hệ số đếm toàn bộ bản sao của a² và a³. Nó không phải là lũy thừa của a nên luật số mũ không chạm tới nó. Nó tự nhân lên."
        },
        {
          "move": "Thêm các số mũ của cùng một cơ số: a² × a³ = a²⁺³ = a⁵.",
          "why": "Viết các bản sao ra. (a × a)(a × a × a) là năm bản sao của a. Dấu nhân đã tham gia các nhóm. Vì vậy, số lượng cộng lại và không nhân lên."
        },
        {
          "move": "Tham gia hai phần: 3a² × 4a³ = 12a⁵.",
          "why": "Biểu thức này gấp một số lần lũy thừa. Hệ số và công suất được nhân lên chứ không được cộng thêm. Viết 12a⁵ giữ hệ số nằm ngoài lũy thừa. Đó là ý nghĩa của biểu thức ban đầu."
        },
        {
          "move": "Kiểm tra với a = 2. Bản căn là 3 × 4 × 4 × 8 = 384. Và 12a⁵ là 12 × 32 = 384.",
          "why": "Sự thay thế phân biệt được câu trả lời căn và câu trả lời. Hệ số sai hoặc số mũ sai sẽ cho hai số khác nhau. Hoạt động gọn gàng không thể che giấu điều đó, vì cả 12 và 5 đều phải tồn tại."
        }
      ],
      "answer": "12a⁵"
    },
    {
      "id": "w2",
      "prompt": "Đơn giản hóa (2x³)² × x⁴. Kiểm tra kết quả với x = 2.",
      "steps": [
        {
          "move": "Bình phương hệ số. Nhân đôi số mũ bên trong dấu ngoặc. (2x³)² = 2² × x⁶ = 4x⁶.",
          "why": "Dấu ngoặc làm cho 2x³ trở thành cơ số. Vậy nguồn điện áp dụng cho cả hai phần: (2x³)(2x³). Hệ số là bình phương. Số mũ được nhân lên vì ba bản bình phương là sáu bản."
        },
        {
          "move": "Nhân với x⁴: 4x⁶ × x⁴ = 4x⁶⁺⁴ = 4x¹⁰.",
          "why": "Cả hai cơ số bây giờ đều là x. Vì vậy, luật nhân cộng các số đếm. Sáu bản và bốn bản thành mười. Hệ số 4 được giữ nguyên. Công suất x⁴ không có hệ số riêng nào ngoài 1."
        },
        {
          "move": "Kiểm tra với x = 2. (2 × 8)² = 256, sau đó là 256 × 16 = 4096. Và 4 × 2¹⁰ = 4 × 1024 = 4096.",
          "why": "Séc thực hiện các hoạt động ban đầu theo thứ tự ban đầu. Điều đó bao gồm khung. Vì vậy, nó bắt nguồn điện ở sai đế. Nó cũng bắt được một chỉ mục được thêm vào thay vì nhân lên."
        }
      ],
      "answer": "4x¹⁰"
    },
    {
      "id": "w3",
      "prompt": "Tính 27²⁄³ mà không cần máy tính.",
      "steps": [
        {
          "move": "Đọc mẫu số như một căn. 27¹⁄³ = ∛27 = 3, bởi vì 3³ = 27.",
          "why": "Mẫu số 3 hỏi 27 có khối số nào. Đó là căn bậc ba. Việc tìm thấy nó đầu tiên sẽ giữ cho số lượng nhỏ."
        },
        {
          "move": "Đọc tử số dưới dạng lũy ​​thừa. Nâng căn lên lũy thừa 2, do đó 3² = 9.",
          "why": "Tử số đếm xem bạn nhân bao nhiêu bản sao của căn. Căn bậc nhất, sau đó bình phương, cho cùng một câu trả lời. Số học dễ dàng hơn theo cách này."
        },
        {
          "move": "Kiểm tra bằng cách xoay vòng số mũ. 9³⁄² = (√9)³ = 3³ = 27. Điều đó trả về cơ số, vì vậy 27²⁄³ = 9 là nhất quán.",
          "why": "Các số mũ 2/3 và 3/2 nhân với 1. Thế là cái này tháo cái kia, và cái đế phải quay lại. sai root hoặc sai nguồn sẽ không quay trở lại 27."
        },
        {
          "move": "Nêu kết quả: 27²⁄³ = 9. Mẫu số 3 cho ra căn 3. Tử số 2 cho hình vuông 9.",
          "why": "Việc nói phần nào của chỉ mục đưa ra số nào sẽ làm cho cách có thể sử dụng lại được. 9 không phải là sự trùng hợp ngẫu nhiên của 27. Đó là căn bậc ba bình phương."
        }
      ],
      "answer": "9"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "a² × a³ = a⁶, bởi vì bạn nhân các số mũ khi bạn nhân lũy thừa.",
      "whyItFails": "Dấu nhân đã nối hai nhóm bản sao. Vì vậy, số lượng thêm. (a × a)(a × a × a) là năm bản, không phải sáu. Nhân các số mũ là quy tắc lũy thừa của lũy thừa. (a²)³ = a⁶ là một biểu thức khác. Hãy thử a = 2. Sau đó a² × a³ là 4 × 8 = 32. Đó là 2⁵, không phải 2⁶ = 64.",
      "correction": "Cộng các số mũ khi bạn nhân lũy thừa của cùng một cơ số. Trừ chúng khi bạn chia. Nhân chúng chỉ để có lũy thừa của một lũy thừa. Nếu ba quy tắc bị nhầm lẫn, hãy kiểm tra bằng một cơ số nhỏ.",
      "contrast": {
        "wrong": "a² × a³ = a⁶, vậy 2² × 2³ = 64",
        "right": "a² × a³ = a⁵, vậy 2² × 2³ = 32"
      }
    },
    {
      "id": "m2",
      "belief": "a⁻² là số âm, vì số mũ âm.",
      "whyItFails": "Dấu số mũ ghi phép chia. Nó không đặt dấu của giá trị. Tiếp tục duy trì sức mạnh giảm dần của 2. 2⁰ = 1, 2⁻¹ = 1/2 và 2⁻² = 1/4. Tất cả đều tích cực. Số mũ âm di chuyển lũy thừa xuống dưới thanh phân số. Vậy a⁻² = 1/a². Đối với một cơ số tích cực đó là tích cực.",
      "correction": "Viết lại số mũ âm dưới dạng nghịch đảo trước khi bạn tính toán nó. Quy tắc là a⁻ⁿ = 1/aⁿ. Sau đó lấy dấu từ cơ số, không phải từ mục lục. cơ số âm đối với lũy thừa chẵn là dương. Đó là một quy tắc riêng về căn cứ.",
      "contrast": {
        "wrong": "2⁻² = −4, vì số mũ âm",
        "right": "2⁻² = 1/2² = 1/4, dương"
      }
    },
    {
      "id": "m3",
      "belief": "2a³ = (2a)³, vì sức mạnh áp dụng cho toàn bộ nhiệm kỳ.",
      "whyItFails": "Nguồn chỉ thuộc về số được ghi trên đó. Trong 2a³ cơ số là a. Hệ số 2 nằm ngoài công suất. Trong (2a)³, dấu ngoặc làm cho 2a trở thành cơ số. Vì vậy, 2 cũng được lập phương. Với a = 2, 2a³ là 2 × 8 = 16. Và (2a)³ là 4³ = 64.",
      "correction": "Viết dấu ngoặc bất cứ khi nào hệ số nằm trong lũy ​​thừa. Đọc 2a³ dưới dạng 2 × a³. Đọc (2a)³ as 2³ × a³ = 8a³. Đưa một giá trị vào sẽ hiển thị sự khác biệt cùng một lúc.",
      "contrast": {
        "wrong": "2a³ = (2a)³ = 8a³",
        "right": "2a³ = 2 × a³, trong khi (2a)³ = 8a³"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Viết 5⁴ × 5³ dưới dạng lũy ​​thừa đơn.",
      "hint": "Cơ số là giống nhau ở cả hai yếu tố. Đếm các bản sao của 5: bốn ở lũy thừa thứ nhất và ba ở lũy thừa thứ hai.",
      "answer": "5⁷. Các bản sao là 5 × 5 × 5 × 5 và 5 × 5 × 5, tổng cộng là bảy bản, vì vậy các số mũ thêm vào: 4 + 3 = 7. Giá trị là 78.125, tức là 5⁷.",
      "feedback": {
        "correct": "Bạn đã cộng các số đếm vì các cơ số trùng khớp, đó chính xác là những gì luật nhân nói.",
        "incorrect": "Thêm các số mũ thay vì nhân chúng: 5⁴ × 5³ = 5⁴⁺³ = 5⁷. Bốn bản sao và ba bản sao tạo thành bảy bản sao, trong khi 5¹² sẽ là bốn nhóm gồm ba bản sao, một cách thể hiện khác."
      }
    },
    {
      "id": "p2",
      "prompt": "Rút gọn 8x⁵ ÷ 2x².",
      "hint": "Chia các hệ số riêng biệt với lũy thừa của x, sau đó trừ đi các số mũ vì đây là phép chia.",
      "answer": "4x³. Các hệ số cho 8 ÷ 2 = 4 và công suất cho x⁵⁻² = x³. Kiểm tra với x = 2: 8 × 32 = 256 và 2 × 4 = 8, vậy thương số là 32, tức là 4 × 8 = 4x³.",
      "feedback": {
        "correct": "Bạn tách hệ số khỏi lũy thừa và trừ các số mũ, sau đó kiểm tra kết quả bằng số.",
        "incorrect": "Chia các hệ số và trừ các số mũ: 8 ÷ 2 = 4 và 5 − 2 = 3, vậy đáp án là 4x³. Nhân các số mũ sẽ coi phép chia là lũy thừa của lũy thừa, nhưng thực tế không phải vậy."
      }
    },
    {
      "id": "p3",
      "prompt": "Đánh giá 2⁻³ và 16¹⁄².",
      "hint": "Số mũ âm có nghĩa là nghịch đảo, vì vậy hãy viết 2⁻³ là 1/2³ trước khi đánh giá. Số mũ nửa có nghĩa là căn bậc hai.",
      "answer": "2⁻³ = 1/2³ = 1/8, tức là 0,125. 16¹⁄² = √16 = 4, bởi vì 4 × 4 = 16. Cả hai câu trả lời đều không âm: số mũ âm ghi lại phép chia và số mũ phân số ghi lại nghiệm.",
      "feedback": {
        "correct": "Bạn viết lại số mũ âm dưới dạng số mũ nghịch đảo và số mũ phân số dưới dạng căn trước khi thực hiện bất kỳ phép tính nào.",
        "incorrect": "Viết lại trước: 2⁻³ = 1/2³ = 1/8, không phải −8, và 16¹⁄² = √16 = 4. Dấu hiệu của chỉ mục và kích thước của chỉ mục thực hiện các công việc khác nhau."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Giải thích lý do tại sao a⁰ = 1 lại dành cho ≠ 0. Giải thích tại sao a⁻² = 1/a². Sử dụng luật chia và một ví dụ bằng số trong mỗi trường hợp.",
      "modelAnswer": "Bắt đầu với luật chia, aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Nó đúng với ≠ 0, vì chia cho 0 là không xác định. Nếu m và n bằng nhau, luật sẽ cho aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰. Hãy viết phép chia đó ra. Đó là một số được chia cho chính nó, đó là 1. Vậy a⁰ phải là 1. Ví dụ 5³ ÷ 5³ = 125 ÷ 125 = 1. Luật quy định 5³⁻³ = 5⁰. Vậy 5⁰ = 1. Bây giờ chia một lũy thừa nhỏ hơn cho một lũy thừa lớn hơn. a² ÷ a⁴ = a²⁻⁴ = a⁻². Viết ra, sư đoàn hủy hai bản và để lại 1/a². Vậy a⁻² = 1/a². Ví dụ 3² ÷ 3⁴ = 9 ÷ 81 = 1/9. Luật quy định 3⁻², nên 3⁻² = 1/9. Số mũ âm xuất phát từ việc lấy số mũ nhỏ hơn trừ đi số mũ lớn hơn. Nó ghi lại một sự đối ứng. Nó không phải là một giá trị âm.",
      "marking": [
        "Nêu rõ luật chia và điều kiện của ≠ 0.",
        "Xuất phát a⁰ từ aⁿ ÷ aⁿ và một ví dụ bằng số như 5³ ÷ 5³ = 1.",
        "Xuất phát a⁻² từ lũy thừa nhỏ hơn chia cho lũy thừa lớn hơn hoặc từ việc tiếp tục mô hình dưới 0.",
        "Đưa ra một ví dụ bằng số như 3⁻² = 1/9 và cho biết rằng giá trị là dương chứ không phải âm."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Rút gọn 4x² × 3x⁵.",
      "modelAnswer": "12x⁷",
      "marking": [
        "Nhân các hệ số: 4 × 3 = 12.",
        "Thêm các số mũ của cùng một cơ số: 2 + 5 = 7, cho 12x⁷."
      ],
      "check": {
        "accepted": [
          "12x^7",
          "12x⁷",
          "12 x^7",
          "12x7"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Đánh giá 27²⁄³.",
      "modelAnswer": "9",
      "marking": [
        "Lấy căn bậc ba trước: 27¹⁄³ = 3.",
        "Bình phương căn bậc hai: 3² = 9."
      ],
      "check": {
        "accepted": [
          "9"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Tin đồn bắt đầu từ một người. Trong mỗi giờ, cứ một người nghe được ở giờ trước lại kể cho ba người mới. Viết số người nghe thấy nó trong giờ n dưới dạng lũy ​​thừa. Có bao nhiêu người nghe thấy nó trong giờ 4 và tổng cộng có bao nhiêu người đã nghe thấy nó vào thời điểm đó, kể cả người đầu tiên? Sau bao nhiêu giờ thì số người nghe được âm thanh đó trong một giờ đầu tiên lớn hơn 100? Giải thích tại sao đáp án không phải là 3n. Giải thích tại sao tổng số không phải là 3⁵.",
      "whyItTransfers": "Bài học đánh giá các lũy thừa đơn và đơn giản hóa các biểu thức đại số. Ở đây, người học phải lập mô hình một quy trình với lũy thừa, tính một giờ và tổng tích lũy, tìm giờ đầu tiên vượt qua ngưỡng và giải thích hai lỗi khác nhau - coi mức tăng trưởng là tuyến tính và coi tổng tích lũy là lũy thừa tiếp theo. Các luật số mũ rất quen thuộc; việc xây dựng biểu thức và tách số giờ khỏi tổng số lần chạy là những điều mới.",
      "answer": "Giờ 0 có 1 = 3⁰ người, giờ 1 có 3 = 3¹, giờ 2 có 9 = 3², nên giờ n có 3ⁿ người nghe mới. Giờ 4 có 3⁴ = 81. Tổng số theo giờ 4 là 1 + 3 + 9 + 27 + 81 = 121, tức là (3⁵ − 1)/2. Giờ 4 cho 81, dưới 100 và giờ 5 cho 3⁵ = 243, trên 100, do đó, số giờ đầu tiên vượt quá 100 trong giờ 5. Câu trả lời không phải là 3n: vào giờ 4 sẽ là. 12, bởi vì nó cộng thêm ba mỗi giờ thay vì nhân số người nghe của giờ trước với ba. Tổng số không phải là 3⁵ = 243: đó là số người nghe nó chỉ trong một giờ 5, trong khi tổng số được tính mỗi giờ kể cả giờ đầu tiên, vì vậy nó là 121.",
      "marking": [
        "Viết số giờ là 3ⁿ, xác định 3 là số nhân và n là số giờ.",
        "Tính 3⁴ = 81 trong giờ 4.",
        "Tính tổng số giờ thành 121 hoặc sử dụng (3⁵ − 1)/2 và phân biệt tổng số giờ chạy với số giờ.",
        "Tìm giờ 5 là giờ đầu tiên phía trên 100 (243) và giải thích tại sao 3n và 3⁵ đều là câu trả lời sai cho các câu hỏi khác nhau."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Viết a⁵ ÷ a² dưới dạng lũy ​​thừa đơn và cho biết các số mũ trải qua thao tác nào.",
      "answer": "a³, bởi vì năm bản sao của một chia cho hai bản sao hủy bỏ hai và để lại ba. Các số mũ bị trừ: 5 − 2 = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "7⁰ là gì và tại sao không phải là 0?",
      "answer": "7⁰ = 1. Chia 7ⁿ cho 7ⁿ sẽ được 7ⁿ⁻ⁿ = 7⁰ và một số khác 0 chia cho chính nó là 1. Giá trị không phải là 0 vì chỉ mục tính số bản sao; không có bản sao nào của một yếu tố để lại đồng nhất thức nhân, 1, chứ không phải là không có gì.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Đánh giá 25¹⁄² và 8¹⁄³.",
      "answer": "25¹⁄² = √25 = 5, bởi vì 5² = 25. 8¹⁄³ = ∛8 = 2, bởi vì 2³ = 8. Mẫu số của số mũ phân số là căn.",
      "when": "month-later"
    }
  ],
  "summary": [
    "aⁿ có nghĩa là n bản sao của a nhân với nhau. Chỉ mục đếm số bản sao. Nó không phải là một số nhân, vì vậy 3⁴ = 81, không phải 12.",
    "Nhân lũy thừa của cùng một cơ số sẽ cộng các số mũ. Phép chia trừ chúng. sức mạnh của một sức mạnh nhân chúng lên. Các căn cứ khác nhau không thể được tham gia.",
    "a⁰ = 1 cho ≠ 0, bởi vì aⁿ ÷ aⁿ = 1. Và a⁻ⁿ = 1/aⁿ. Vì vậy, số mũ âm có nghĩa là nghịch đảo. Nó không có nghĩa là một giá trị âm.",
    "aᵐ⁄ⁿ = (ⁿ√a)ᵐ. Mẫu số là căn số. Tử số là lũy thừa. Vậy 27²⁄³ = 9.",
    "Sức mạnh của chỉ thuộc về cơ số của nó. 2x³ = 2 × x³, trong khi (2x)³ = 8x³. Nếu nghi ngờ một luật, hãy nhập một số nhỏ. Sau đó tính toán cả hai bên."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mọi lũy thừa cũng được viết bằng chữ trong câu xung quanh (a lũy thừa 5, căn bậc ba của 27) và mỗi khai triển được đưa ra dưới dạng danh sách các thừa số, vì vậy không có câu trả lời nào phụ thuộc vào việc đọc vị trí số mũ trên."
    },
    {
      "need": "low-vision",
      "alternative": "Lũy thừa và nghiệm được đặt trong văn bản đọc theo kích cỡ mà người học đã chọn và ba định luật được lặp lại dưới dạng danh sách đơn giản thay vì chỉ bên trong sơ đồ hoặc nhãn nhỏ."
    },
    {
      "need": "dyslexia",
      "alternative": "Mỗi định luật được phát biểu trên một dòng riêng với điều kiện cơ số giống nhau bên cạnh và việc kiểm tra bằng số là một quy trình gồm hai bước: thay thế một giá trị nhỏ, đánh giá cả hai vế, so sánh."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các câu trả lời thực hành và đánh giá đều được đánh máy. Không cần kéo, vẽ hoặc chọn số mũ trên để thể hiện phương pháp."
    },
    {
      "need": "no-audio",
      "alternative": "Việc giảng dạy của bài học hoàn toàn bằng văn bản. Video kế hoạch tùy chọn không bắt buộc phải có cho bất kỳ mục tiêu nào và trạng thái chú thích của nó được đánh dấu là không xác định thay vì được mô tả là có chú thích."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice, assessment and the rumour-spreading transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for number: integer and fractional indices.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-09",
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
