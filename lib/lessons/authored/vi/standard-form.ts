import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "standard-form",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán học GCSE, số: ký hiệu khoa học (standard form), chuyển đổi giữa dạng thường và ký hiệu khoa học, so sánh độ lớn, và tính toán với các số ở dạng ký hiệu khoa học",
    "level": "Key Stage 3 đến GCSE",
    "note": "Phạm vi được trích dẫn dựa trên nội dung môn Toán GCSE đã xuất bản. Tất cả các giải thích, ví dụ, bài tập thực hành, đánh giá và tác vụ truyền dữ liệu đều là bản gốc. Không sao chép nội dung đặc tả, đoạn trích sách giáo khoa hoặc câu hỏi thi nào."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Viết một số rất lớn hoặc rất nhỏ dưới dạng ký hiệu khoa học và giải thích dấu của số mũ dựa trên hướng di chuyển của dấu phẩy thập phân.",
      "evidence": "Người học viết 3.600.000 thành 3,6 × 10⁶ và 0,00042 thành 4,2 × 10⁻⁴, nêu rõ rằng dịch chuyển dấu phẩy sáu chữ số sang trái cho số mũ dương và bốn chữ số sang phải cho số mũ âm."
    },
    {
      "statement": "Chuyển đổi một số từ dạng ký hiệu khoa học trở lại dạng thường mà không làm mất hoặc thêm dư số không.",
      "evidence": "Người học viết 5,08 × 10³ thành 5.080 và 2,7 × 10⁻² thành 0,027, đặt các chữ số từ phần hệ số thay vì đoán số lượng chữ số không."
    },
    {
      "statement": "Nhân và chia các số ở dạng ký hiệu khoa học bằng cách kết hợp các hệ số và áp dụng các quy tắc về số mũ cho lũy thừa của 10.",
      "evidence": "Người học tính (3 × 10⁵) × (4 × 10⁻²) thành 1,2 × 10⁴ và (6 × 10⁷) ÷ (3 × 10³) thành 2 × 10⁴, điều chỉnh hệ số khi nó nằm ngoài phạm vi từ 1 đến 10."
    },
    {
      "statement": "So sánh hai số ở dạng ký hiệu khoa học theo bậc độ lớn của chúng, và sử dụng so sánh đó để đánh giá một khẳng định về quy mô.",
      "evidence": "Người học nêu rằng 3,4 × 10⁴ gấp mười lần 3,4 × 10³ vì số mũ chênh lệch nhau một đơn vị, mà không cần khai triển số nào."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "indices-intro",
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Trong số 4072, số 4 có giá trị là bao nhiêu, và số 7 có giá trị là bao nhiêu?",
        "answer": "Số 4 đứng ở hàng nghìn, vì nó cách hàng đơn vị bốn vị trí về bên trái. Số 7 đứng ở hàng chục, vì nó cách hàng đơn vị một vị trí về bên trái. Dịch chuyển một vị trí sang trái sẽ nhân giá trị của chữ số đó lên mười lần.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "10³ × 10² bằng bao nhiêu, và điều gì xảy ra với các số mũ khi nhân các lũy thừa có cùng cơ số?",
        "answer": "10³ × 10² = 10⁵. Các số mũ cộng lại vì thừa số đầu tiên đóng góp ba lần mười và thừa số thứ hai đóng góp thêm hai lần mười nữa, tổng cộng là năm lần mười nhân với nhau.",
        "targets": [
          "indices-intro"
        ]
      },
      {
        "id": "d3",
        "question": "10⁻² dưới dạng phân số là bao nhiêu, và tại sao số mũ âm lại tạo ra một phân số thay vì một số âm?",
        "answer": "10⁻² = 1 ÷ 10² = 1/100. Số mũ âm ghi lại phép chia cho số thừa số mười tương ứng, không phải là một giá trị âm; kết quả là số dương và nhỏ hơn một.",
        "targets": [
          "indices-intro"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Mặt Trời cách Trái Đất khoảng 150.000.000 km. Một sợi tóc người có chiều rộng khoảng 0,00007 m. Làm thế nào để bạn viết cả hai số này với một hệ số ngắn gọn và một lũy thừa của 10?",
    "why": "Khoa học sử dụng các kích thước chênh lệch nhau nhiều lũy thừa của 10, trong đó việc thiếu một chữ số không sẽ làm thay đổi kết quả đi mười lần. Dạng ký hiệu khoa học giữ các chữ số trong hệ số và ghi lại quy mô dưới dạng lũy thừa của 10."
  },
  "explanation": [
    {
      "heading": "Hệ số chứa các chữ số; lũy thừa chứa thang đo",
      "paragraphs": [
        "Một số ở dạng chuẩn khi có dạng A × 10ⁿ. A lớn hơn hoặc bằng 1 và nhỏ hơn 10. n là một số nguyên. A mang các chữ số và 10ⁿ mang độ lớn. Các chữ số của 3.600.000 là 3 và 6, nên A là 3.6. Trong số 3.6, dấu phẩy nằm sau số 6. Trong số 3.600.000, nó nằm sau đó sáu vị trí về bên phải. Dịch chuyển dấu phẩy sáu vị trí sang trái, bạn được 3.6. Vậy 3.600.000 là 3.6 × 10⁶. Số mũ dương vì số ban đầu lớn hơn 3.6.",
        "Một số nhỏ hơn một sẽ dịch chuyển theo hướng ngược lại. Chữ số khác 0 đầu tiên của 0.00042 là 4. Dấu phẩy phải dịch chuyển bốn vị trí sang phải để đứng sau nó, tạo thành 4.2. Hệ số bây giờ lớn hơn số ban đầu. Lũy thừa của mười phải làm cho nó nhỏ lại: 4.2 × 10⁻⁴. Số mũ âm không phải là giá trị âm. Nó ghi lại phép chia cho bốn lần mười. Vì vậy 4.2 × 10⁻⁴ là dương, trong khi −4.2 × 10⁴ là âm.",
        "Phạm vi 1 ≤ A < 10 làm cho dạng này là duy nhất. Nếu không có điều kiện này, 36 × 10⁵ và 0.36 × 10⁷ đều thỏa mãn. Một đại lượng sẽ có hai câu trả lời trông khác nhau. Việc cố định A từ 1 đến 10 giúp mỗi số khác 0 chỉ có một dạng chuẩn duy nhất. Số 0 là trường hợp ngoại lệ. Nó không có chữ số đầu tiên khác 0, nên được viết là 0."
      ],
      "taught": {
        "paragraphs": [
          "Một số được viết ở dạng chuẩn khi nó có dạng A × 10ⁿ, trong đó A lớn hơn hoặc bằng 1 và nhỏ hơn 10, còn n là một số nguyên. Hệ số A chứa các chữ số và 10ⁿ chứa độ lớn của số đó. Các chữ số của 3,600,000 là 3 và 6, vậy A là 3.6; dấu phẩy di chuyển sáu vị trí sang trái, cho ta 3.6 × 10⁶. Số mũ là số dương vì số ban đầu lớn hơn 3.6.",
          "Với một số nhỏ hơn một, dấu phẩy di chuyển theo hướng ngược lại. Trong số 0.00042, chữ số khác 0 đầu tiên là 4, và dấu phẩy di chuyển bốn vị trí sang phải để được 4.2, vậy số đó là 4.2 × 10⁻⁴. Số mũ âm ghi lại việc chia cho lũy thừa của mười; nó không làm cho giá trị của số đó trở nên âm. Phạm vi 1 ≤ A < 10 giúp dạng chuẩn là duy nhất, và số không là trường hợp ngoại lệ, được viết là 0."
        ],
        "keyTerms": [
          "dạng chuẩn",
          "hệ số",
          "số mũ"
        ],
        "question": "Số nào được viết ở dạng chuẩn?",
        "choices": [
          {
            "text": "3.6 × 10⁶",
            "correct": true,
            "why": "Hệ số 3.6 nằm trong khoảng từ 1 đến 10 và số mũ 6 là một số nguyên, nên đây là dạng chuẩn."
          },
          {
            "text": "36 × 10⁵",
            "correct": false,
            "why": "36 không nhỏ hơn 10. Chia hệ số cho 10 và cộng 1 vào số mũ ta được 3.6 × 10⁶."
          },
          {
            "text": "0.36 × 10⁷",
            "correct": false,
            "why": "0.36 nhỏ hơn 1. Nhân nó với 10 và giảm số mũ đi 1 ta được 3.6 × 10⁶."
          },
          {
            "text": "10 × 10⁶",
            "correct": false,
            "why": "10 không nhỏ hơn 10. Hệ số phải thỏa mãn 1 ≤ A < 10, vì vậy ta viết là 1 × 10⁷."
          }
        ],
        "why": "Dạng chuẩn cần hệ số từ 1 đến dưới 10, nên chỉ có 3.6 × 10⁶ là phù hợp.",
        "rule": "Một số được viết ở dạng chuẩn khi nó có dạng A × 10ⁿ với 1 ≤ A < 10 và n là một số nguyên.",
        "formula": {
          "notation": "3,600,000 = 3.6 × 10⁶\n0.00042 = 4.2 × 10⁻⁴\nphạm vi: 1 ≤ A < 10\n−4.2 × 10⁴ là số âm, trong khi 4.2 × 10⁻⁴ là số dương",
          "meaning": "Hệ số giữ các chữ số trong khoảng từ 1 đến 10. Số mũ dương làm cho số đó lớn hơn; số mũ âm làm cho nó nhỏ hơn hệ số.",
          "example": "Di chuyển dấu phẩy sang trái từ 3,600,000 đến 3.6 mất sáu vị trí, nên số mũ là +6. Di chuyển sang phải từ 0.00042 đến 4.2 mất bốn vị trí, nên số mũ là −4."
        },
        "quickGo": {
          "prompt": "Viết 0.00063 ở dạng chuẩn.",
          "choices": [
            {
              "text": "6.3 × 10⁻⁴",
              "correct": true,
              "why": "Đặt dấu phẩy sau chữ số khác 0 đầu tiên là 6, ta được 6.3. Dấu phẩy di chuyển bốn vị trí sang phải, nên số mũ là −4."
            },
            {
              "text": "6.3 × 10⁻³",
              "correct": false,
              "why": "Dấu phẩy di chuyển bốn vị trí từ 0.00063 đến 6.3, không phải ba. Số mũ là −4."
            },
            {
              "text": "63 × 10⁻⁵",
              "correct": false,
              "why": "63 không nhỏ hơn 10, vì vậy đây không phải là dạng chuẩn. Nó bằng 6.3 × 10⁻⁴."
            },
            {
              "text": "6.3 × 10⁴",
              "correct": false,
              "why": "Số ban đầu nhỏ hơn 1, nên số mũ phải là số âm: 6.3 × 10⁻⁴."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Chuyển ngược lại là đặt lại chữ số, không phải đếm số 0",
      "paragraphs": [
        "Chuyển 5.08 × 10³ về số thập phân thông thường. Dịch dấu phẩy sang phải ba hàng: 5.08, 50.8, 508, rồi 5080. Các chữ số 5, 0 và 8 giữ nguyên thứ tự. Chỉ có dấu phẩy dịch chuyển. Đáp án là 5,080, không phải 508,000 hay 5,008. Đếm số 0 bằng mắt thường là nguyên nhân dẫn đến sai sót. Hệ số có thể đã chứa sẵn chữ số 0. Hãy đặt các chữ số từ hệ số sang thay vì đếm số 0.",
        "Số mũ âm làm dịch chuyển dấu phẩy sang trái. Với 2.7 × 10⁻², dịch sang trái hai hàng: 0.27, rồi 0.027. Chữ số 0 trước dấu phẩy không phải là chữ số có nghĩa. Nó chỉ đánh dấu vị trí của dấu phẩy. Quy tắc này áp dụng cho mọi hệ số. Số mũ cho biết số hàng cần dịch chuyển. Dấu của nó cho biết hướng dịch chuyển. Hãy viết bước trung gian một lần để tránh dịch chuyển dấu phẩy quá xa.",
        "Kiểm tra độ lớn của đáp án so với số mũ. Số mũ dương cho kết quả lớn hơn hoặc bằng hệ số. Số mũ âm cho kết quả nhỏ hơn một. Nếu 2.7 × 10⁻² cho ra kết quả là 270, nghĩa là hướng dịch chuyển đã sai. Các chữ số có thể vẫn đúng. Phép kiểm tra chỉ tốn một giây và giúp phát hiện ra những lỗi mà việc đếm các chữ số 0 dễ dàng bỏ qua."
      ],
      "taught": {
        "paragraphs": [
          "Để đổi 5.08 × 10³ thành số thập phân thông thường, ta dịch dấu thập phân sang phải ba hàng: 5.08, 50.8, 508, rồi đến 5,080. Các chữ số 5, 0 và 8 giữ nguyên thứ tự; chỉ có dấu thập phân di chuyển. Hệ số có thể chứa chữ số 0, vì vậy hãy xác định đúng vị trí của từng chữ số thay vì chỉ đếm số chữ số 0.",
          "Số mũ âm làm dấu thập phân dịch sang trái: 2.7 × 10⁻² trở thành 0.027 sau khi dịch sang trái hai hàng. Chữ số 0 đứng trước dấu thập phân thể hiện giá trị theo vị trí, không phải chữ số có nghĩa. Hãy kiểm tra độ lớn so với số mũ: số mũ dương cho một số ít nhất bằng hệ số, còn số mũ âm cho một số nhỏ hơn 1."
        ],
        "keyTerms": [
          "dấu thập phân",
          "số thập phân thông thường",
          "giá trị theo vị trí"
        ],
        "question": "Viết 5.08 × 10³ dưới dạng số thập phân thông thường.",
        "choices": [
          {
            "text": "5,080",
            "correct": true,
            "why": "Dịch dấu thập phân sang phải ba hàng: 5.08 → 50.8 → 508 → 5,080."
          },
          {
            "text": "5,008",
            "correct": false,
            "why": "Đáp án này coi chữ số 0 trong 5.08 như một hàng cần dịch. Dịch sang phải ba hàng sẽ cho 5,080."
          },
          {
            "text": "508",
            "correct": false,
            "why": "Đáp án này mới dịch dấu thập phân sang phải hai hàng. Dịch sang phải ba hàng từ 5.08 cho 5,080."
          },
          {
            "text": "50,800",
            "correct": false,
            "why": "Đáp án này dịch dấu thập phân sang phải bốn hàng. Số mũ là 3 nên đáp án là 5,080."
          }
        ],
        "why": "Số mũ 3 làm dấu thập phân dịch sang phải ba hàng, biến 5.08 thành 5,080.",
        "rule": "Để đổi từ dạng chuẩn, hãy dịch dấu thập phân số hàng bằng số mũ: sang phải nếu số mũ dương và sang trái nếu số mũ âm.",
        "formula": {
          "notation": "5.08 × 10³: dịch sang phải 3 hàng → 5,080\n2.7 × 10⁻²: dịch sang trái 2 hàng → 0.027\n4.07 × 10³: dịch sang phải 3 hàng → 4,070",
          "meaning": "Số mũ cho biết cần dịch dấu thập phân bao nhiêu hàng, còn dấu của số mũ cho biết dịch theo hướng nào. Hãy giữ nguyên thứ tự các chữ số của hệ số khi dịch.",
          "example": "Trong 5.08 × 10³, chữ số 0 nằm giữa 5 và 8, vì vậy đáp án là 5,080, không phải 5,008. Cách kiểm tra là dịch dấu thập phân ngược lại ba hàng để thu được 5.08."
        },
        "quickGo": {
          "prompt": "Viết 3.4 × 10⁻³ dưới dạng số thập phân thông thường.",
          "choices": [
            {
              "text": "0.0034",
              "correct": true,
              "why": "Dịch dấu thập phân sang trái ba hàng từ 3.4: 0.34, 0.034, 0.0034."
            },
            {
              "text": "0.034",
              "correct": false,
              "why": "Đáp án này mới dịch dấu thập phân sang trái hai hàng. Số mũ là −3 nên phải dịch ba hàng để được 0.0034."
            },
            {
              "text": "3,400",
              "correct": false,
              "why": "Đáp án này dịch dấu thập phân sai hướng. Số mũ âm làm số nhỏ hơn 1, nên kết quả là 0.0034."
            },
            {
              "text": "0.00034",
              "correct": false,
              "why": "Đáp án này dịch dấu thập phân sang trái bốn hàng. Số mũ là −3 nên kết quả là 0.0034."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Phép nhân và phép chia tách phần chữ số khỏi phần lũy thừa",
      "paragraphs": [
        "Phép nhân có thể được sắp xếp lại. (3 × 10⁵) × (4 × 10⁻²) là (3 × 4) × (10⁵ × 10⁻²). Các hệ số cho 12. Các lũy thừa cho 10³. Kết quả là 12 × 10³, không phải dạng chuẩn. 12 không nhỏ hơn 10. Viết 12 thành 1.2 × 10¹ rồi cộng các lũy thừa: 1.2 × 10⁴. Việc điều chỉnh đó không phải chỉ để cho gọn. Nó khôi phục một khoảng giá trị duy nhất được phép.",
        "Phép chia trừ các số mũ. Tách việc tính thành phần hệ số và phần lũy thừa: (6 ÷ 3) × (10⁷ ÷ 10³). Đó là 2 × 10⁴. Một hệ số nhỏ hơn 1 cần chuyển một thừa số mười trở lại. (2 × 10³) ÷ (8 × 10⁵) cho 0.25 × 10⁻². Chuyển một thừa số 10 từ phần lũy thừa sang để được 2.5 × 10⁻³. Số mũ giảm đi một vì hệ số đã tăng lên mười lần.",
        "Phép cộng và phép trừ cần có cùng lũy thừa trước. 4.2 × 10⁵ + 3.5 × 10⁴ không phải là 7.7 × 10⁹. Hãy làm cho lũy thừa nhỏ hơn khớp với lũy thừa lớn hơn: 3.5 × 10⁴ = 0.35 × 10⁵. Sau đó cộng 4.2 + 0.35 = 4.55, nên đáp án là 4.55 × 10⁵. Số mũ giữ nguyên ở mức lớn hơn. Hệ số có thể cần được viết lại sau đó. Hãy tách riêng ba phương pháp."
      ],
      "taught": {
        "paragraphs": [
          "Khi nhân các số ở dạng chuẩn, ta sắp xếp lại các phần: (3 × 10⁵) × (4 × 10⁻²) = (3 × 4) × (10⁵ × 10⁻²) = 12 × 10³. Hệ số 12 không nhỏ hơn 10, nên viết 12 = 1.2 × 10¹ rồi cộng số mũ để được 1.2 × 10⁴. Các quy tắc lũy thừa giúp kết hợp các lũy thừa của 10, còn các hệ số thì nhân với nhau.",
          "Khi chia, ta chia các hệ số và trừ các số mũ: (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴. Nếu hệ số rơi xuống dưới 1, ta chuyển một thừa số 10: (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³. Khi cộng hoặc trừ, trước tiên hãy viết lại cả hai số với cùng một lũy thừa của 10: 4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵."
        ],
        "keyTerms": [
          "các quy tắc lũy thừa",
          "lũy thừa của 10",
          "dạng chuẩn"
        ],
        "question": "Tính (3 × 10⁵) × (4 × 10⁻²) ở dạng chuẩn.",
        "choices": [
          {
            "text": "1.2 × 10⁴",
            "correct": true,
            "why": "Nhân các hệ số: 3 × 4 = 12. Cộng các số mũ: 5 + (−2) = 3, được 12 × 10³ = 1.2 × 10⁴."
          },
          {
            "text": "12 × 10³",
            "correct": false,
            "why": "Giá trị này bằng nhau nhưng chưa ở dạng chuẩn, vì 12 không nhỏ hơn 10. Nó được viết thành 1.2 × 10⁴."
          },
          {
            "text": "1.2 × 10³",
            "correct": false,
            "why": "Khi đổi 12 thành 1.2, ta bớt đi một thừa số 10 ở hệ số, nên số mũ phải tăng lên 10⁴."
          },
          {
            "text": "1.2 × 10⁷",
            "correct": false,
            "why": "Số mũ 5 + (−2) bằng 3, không phải 7. Cộng 5 với 2 là đã bỏ qua dấu âm của −2."
          }
        ],
        "why": "Nhân 3 với 4 được 12, cộng các số mũ được 10³, rồi viết 12 × 10³ thành 1.2 × 10⁴.",
        "rule": "Để nhân hoặc chia các số ở dạng chuẩn, ta kết hợp các hệ số và áp dụng các quy tắc lũy thừa cho các lũy thừa của 10, sau đó điều chỉnh hệ số trở lại trong khoảng từ 1 đến 10.",
        "formula": {
          "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴\n(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴\n(2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³\n4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵",
          "meaning": "Các hệ số được nhân hoặc chia như những số thông thường. Các lũy thừa của 10 tuân theo các quy tắc lũy thừa, và hệ số được điều chỉnh nếu nó vượt ra ngoài khoảng từ 1 đến 10.",
          "example": "Chia 2 cho 8 được 0.25, nhỏ hơn 1. Viết 0.25 thành 2.5 × 10⁻¹ làm tăng số mũ thêm 1, được 2.5 × 10⁻³."
        },
        "quickGo": {
          "prompt": "Tính (8 × 10⁶) ÷ (2 × 10²) ở dạng chuẩn.",
          "choices": [
            {
              "text": "4 × 10⁴",
              "correct": true,
              "why": "Chia các hệ số: 8 ÷ 2 = 4. Trừ các số mũ: 6 − 2 = 4, nên đáp án là 4 × 10⁴."
            },
            {
              "text": "4 × 10⁸",
              "correct": false,
              "why": "Đáp án này cộng các số mũ thay vì trừ. Phép chia thì trừ: 6 − 2 = 4."
            },
            {
              "text": "4 × 10³",
              "correct": false,
              "why": "Trừ các số mũ cho 6 − 2 = 4, không phải 3. Đáp án là 4 × 10⁴."
            },
            {
              "text": "16 × 10⁴",
              "correct": false,
              "why": "Đáp án này nhân 8 với 2 thay vì chia. Hệ số là 8 ÷ 2 = 4."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Số mũ là nhãn cho bậc độ lớn",
      "paragraphs": [
        "So sánh số mũ trước hệ số. 3.4 × 10⁴ và 3.4 × 10³ có cùng hệ số. Số thứ nhất gấp mười lần số thứ hai vì số mũ của nó lớn hơn một đơn vị. 9 × 10³ nhỏ hơn 1.1 × 10⁴, dù 9 lớn hơn 1.1. Số mũ quyết định, vì nó nhân thêm một lần mười. Khi số mũ bằng nhau, hệ số sẽ quyết định.",
        "Đây là cách nói về bậc độ lớn. Một bậc trong số mũ tương ứng với một thừa số mười. Ba bậc là một thừa số nghìn. Nói một đại lượng lớn hơn hai bậc là đang nói về số mũ. Điều đó không cho biết gì về hệ số chính xác. Cách nói này cố ý mang tính gần đúng. Như vậy rất phù hợp với các phép đo chỉ có một hoặc hai chữ số có nghĩa.",
        "Nhãn này còn phơi bày độ chính xác giả tạo. Viết 150,000,000 km gợi ý rằng mọi chữ số 0 đều đã được đo. Thực ra không phải vậy. Viết 1.5 × 10⁸ km cho biết hai chữ số có nghĩa và một thang đo. Số lượng chữ số trong hệ số là một tuyên bố về độ chính xác. Dạng chuẩn giúp tuyên bố đó hiện rõ. Người học đọc số mũ sẽ thấy cả độ lớn lẫn sự trung thực."
      ],
      "taught": {
        "paragraphs": [
          "Hãy so sánh số mũ trước hệ số. 3.4 × 10⁴ lớn gấp mười lần 3.4 × 10³ vì số mũ của nó lớn hơn một đơn vị. 9 × 10³ nhỏ hơn 1.1 × 10⁴ dù 9 lớn hơn 1.1, vì số mũ nhân thêm một lần mười. Khi số mũ bằng nhau, hệ số quyết định.",
          "Mỗi bước của số mũ là một thừa số 10, ba bước là một thừa số một nghìn, vì vậy bậc độ lớn là một cách so sánh gần đúng về quy mô. Dạng chuẩn cũng làm cho các chữ số có nghĩa trở nên rõ ràng: viết 150,000,000 km gợi ý rằng mọi chữ số 0 đều được đo, trong khi 1.5 × 10⁸ km nêu hai chữ số có nghĩa và một quy mô."
        ],
        "keyTerms": [
          "bậc độ lớn",
          "số mũ",
          "chữ số có nghĩa"
        ],
        "question": "Số nào lớn hơn: 9 × 10³ hay 1.1 × 10⁴?",
        "choices": [
          {
            "text": "1.1 × 10⁴, vì số mũ của nó lớn hơn.",
            "correct": true,
            "why": "9 × 10³ = 9,000 và 1.1 × 10⁴ = 11,000. Số mũ lớn hơn lấn át hệ số nhỏ hơn."
          },
          {
            "text": "9 × 10³, vì 9 lớn hơn 1.1.",
            "correct": false,
            "why": "Không thể so sánh trực tiếp các hệ số khi số mũ khác nhau. 9 × 10³ là 9,000, còn 1.1 × 10⁴ là 11,000."
          },
          {
            "text": "Hai số bằng nhau.",
            "correct": false,
            "why": "9 × 10³ là 9,000 và 1.1 × 10⁴ là 11,000, nên hai số không bằng nhau."
          },
          {
            "text": "9 × 10³, vì 10³ có ba chữ số 0.",
            "correct": false,
            "why": "1.1 × 10⁴ có lũy thừa của 10 lớn hơn, là 10,000, nên nó là số lớn hơn."
          }
        ],
        "why": "Số mũ quyết định trước: 10⁴ lớn gấp mười lần 10³, nên 1.1 × 10⁴ = 11,000 lớn hơn 9 × 10³ = 9,000.",
        "rule": "Khi so sánh các số ở dạng chuẩn, hãy so sánh số mũ trước, vì mỗi bước của số mũ là một thừa số 10; chỉ khi số mũ bằng nhau mới cần so sánh các hệ số.",
        "formula": {
          "notation": "9 × 10³ = 9,000\n1.1 × 10⁴ = 11,000\nvậy 1.1 × 10⁴ > 9 × 10³\nsố mũ lớn hơn một đơn vị = ×10\n3.4 × 10⁴ = 34,000; 3.4 × 10³ = 3,400",
          "meaning": "Số mũ lớn hơn luôn làm cho số lớn hơn, bất kể hệ số là gì, vì mỗi bước của số mũ nhân thêm mười lần. Các số có số mũ bằng nhau được so sánh dựa vào hệ số.",
          "example": "Bước nhảy từ 10² lên 10³ là một thừa số 10, cũng giống như từ 10⁰ lên 10¹. Đó là lí do vì sao chỉ một bước thay đổi số mũ trong dạng chuẩn đã lấn át một thay đổi nhỏ của hệ số."
        },
        "quickGo": {
          "prompt": "Số nào lớn hơn: 4.8 × 10⁵ hay 8.1 × 10⁴?",
          "choices": [
            {
              "text": "4.8 × 10⁵, vì số mũ của nó lớn hơn.",
              "correct": true,
              "why": "Hãy so sánh số mũ trước: 10⁵ lớn gấp mười lần 10⁴, nên 4.8 × 10⁵ = 480,000 lớn hơn 8.1 × 10⁴ = 81,000."
            },
            {
              "text": "8.1 × 10⁴, vì 8.1 lớn hơn 4.8.",
              "correct": false,
              "why": "Khi số mũ khác nhau, số mũ quyết định trước. 8.1 × 10⁴ là 81,000, còn 4.8 × 10⁵ là 480,000."
            },
            {
              "text": "Hai số bằng nhau.",
              "correct": false,
              "why": "480,000 và 81,000 không bằng nhau. Số mũ lớn hơn cho số lớn hơn."
            },
            {
              "text": "8.1 × 10⁴, vì 10⁴ là một lũy thừa lớn hơn 10⁵.",
              "correct": false,
              "why": "10⁵ lớn hơn 10⁴, không phải nhỏ hơn. Số mũ lớn hơn thuộc về 4.8 × 10⁵."
            }
          ],
          "why": ""
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Dạng chuẩn viết một số thành một hệ số từ 1 đến dưới 10 nhân với một lũy thừa của 10. Các phương trình cho thấy 3,600,000 = 3.6 × 10⁶ và 0.00042 = 4.2 × 10⁻⁴.",
      "notation": "3,600,000 = 3.6 × 10⁶   ·   0.00042 = 4.2 × 10⁻⁴",
      "caption": "Với 3,600,000, dấu thập phân dịch sang trái sáu hàng, nên số mũ là dương sáu. Với 0.00042, dấu thập phân dịch sang phải bốn hàng, nên số mũ là âm bốn. Các chữ số không hề thay đổi. Chỉ có độ lớn được ghi lại."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Ở dạng chuẩn, nhân hệ số và cộng lũy thừa của 10. Phép tính cho thấy (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³, rồi 12 = 1.2 × 10¹ cho 1.2 × 10⁴.",
      "notation": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴",
      "caption": "Các hệ số cho 12 và các lũy thừa cho 10³. Viết 12 thành 1.2 × 10¹, tức là cộng thêm một vào số mũ. Đáp án là 1.2 × 10⁴, không phải 12 × 10³."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Ở dạng chuẩn, chia hệ số và trừ lũy thừa của 10. Phép tính cho thấy (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴ và (2 × 10³) ÷ (8 × 10⁵) = 2.5 × 10⁻³.",
      "notation": "(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴   ·   (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³",
      "caption": "Phép chia thứ nhất cho một hệ số đã nằm trong khoảng cho phép. Phép chia thứ hai cho 0.25. Nhân nó với mười và giảm số mũ đi một. Giá trị không thay đổi."
    },
    {
      "id": "r4",
      "kind": "maths.number-line",
      "body": "Trên thang lôgarit, mỗi lũy thừa của 10 cách lũy thừa kế tiếp một khoảng bằng nhau, vì các khoảng cách bằng nhau có nghĩa là các thừa số bằng nhau. Trục cho thấy từ 10⁰ đến 10¹ là một thừa số mười, giống như từ 10² đến 10³.",
      "notation": "10⁰ —— 10¹ —— 10² —— 10³   ·   mỗi bước là ×10",
      "caption": "Một bước nhảy từ 10² đến 10³ là một thừa số mười. Từ 10⁰ đến 10¹ cũng vậy. Đó là lí do vì sao so sánh các số mũ là so sánh các bậc độ lớn. Nó cũng giải thích vì sao một bậc số mũ lớn hơn hẳn một thay đổi nhỏ của hệ số."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Viết 0.000072 ở dạng chuẩn và giải thích dấu của số mũ.",
      "steps": [
        {
          "move": "Tìm chữ số khác không đầu tiên, đó là 7. Đặt dấu thập phân ngay sau nó để được 7.2.",
          "why": "Hệ số phải nằm từ 1 đến dưới 10. Vì vậy dấu thập phân đặt sau chữ số khác không đầu tiên, không phải sau một chữ số 0."
        },
        {
          "move": "Đếm số hàng dấu thập phân đã dịch chuyển từ 0.000072 đến 7.2. Nó dịch sang phải năm hàng.",
          "why": "Mỗi hàng là một thừa số mười. Số hàng trở thành độ lớn của số mũ."
        },
        {
          "move": "Số ban đầu nhỏ hơn một, nên số mũ âm: 7.2 × 10⁻⁵.",
          "why": "Dịch dấu thập phân sang phải làm hệ số lớn hơn. Lũy thừa của 10 phải chia cho năm lần mười để đưa độ lớn trở lại."
        },
        {
          "move": "Kiểm tra bằng cách dịch dấu thập phân sang trái năm hàng từ 7.2. Nó trở về 0.000072.",
          "why": "Bước làm ngược phải cho ra số ban đầu. Nếu không, số mũ hoặc dấu của nó đã sai."
        }
      ],
      "answer": "7.2 × 10⁻⁵"
    },
    {
      "id": "w2",
      "prompt": "Tính (3 × 10⁵) × (4 × 10⁻²), đưa đáp án về dạng chuẩn.",
      "steps": [
        {
          "move": "Nhân các hệ số: 3 × 4 = 12.",
          "why": "Các hệ số là những số thường. Chúng nhân với nhau riêng, tách khỏi các lũy thừa của mười."
        },
        {
          "move": "Cộng các số mũ: 10⁵ × 10⁻² = 10³, vì 5 + (−2) = 3.",
          "why": "Nhân các lũy thừa cùng cơ số thì cộng các số mũ. Số mũ âm bớt đi các thừa số mười."
        },
        {
          "move": "Kết hợp để được 12 × 10³, rồi viết 12 thành 1.2 × 10¹.",
          "why": "12 nằm ngoài khoảng cho phép. Hệ số phải nằm từ 1 đến dưới 10. Phần còn lại là một lũy thừa của mười."
        },
        {
          "move": "Cộng thêm lũy thừa: 1.2 × 10¹ × 10³ = 1.2 × 10⁴.",
          "why": "Số mười lấy từ hệ số được trả lại vào số mũ. Giá trị không đổi."
        }
      ],
      "answer": "1.2 × 10⁴"
    },
    {
      "id": "w3",
      "prompt": "Một vi khuẩn có khối lượng khoảng 9.5 × 10⁻¹³ kg. Một hạt cát có khối lượng khoảng 2.5 × 10⁻⁵ kg. Hạt cát nặng hơn vi khuẩn bao nhiêu lần?",
      "steps": [
        {
          "move": "Chia hai khối lượng: (2.5 × 10⁻⁵) ÷ (9.5 × 10⁻¹³).",
          "why": "Tỉ số của hai khối lượng cho biết cái này nặng gấp bao nhiêu lần cái kia. Phép chia là phép tính dùng để so sánh độ lớn."
        },
        {
          "move": "Chia các hệ số: 2.5 ÷ 9.5 ≈ 0.263.",
          "why": "Các số được xử lí riêng, tách khỏi phần thang bậc. Sau đó có thể kiểm tra từng phần."
        },
        {
          "move": "Trừ các số mũ: −5 − (−13) = 8, nên lũy thừa là 10⁸.",
          "why": "Chia các lũy thừa thì trừ các số mũ. Trừ đi một số mũ âm tức là cộng thêm độ lớn của nó, cho ra một lũy thừa dương lớn."
        },
        {
          "move": "Tỉ số khoảng 0.263 × 10⁸, tức là 2.63 × 10⁷ sau một lần dịch chuyển.",
          "why": "Hệ số phải ít nhất là 1. Nhân nó với mười và giảm số mũ đi một. Độ lớn không đổi."
        }
      ],
      "answer": "nặng hơn khoảng 2.6 × 10⁷ lần"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Số mũ âm làm cho cả số trở thành số âm.",
      "whyItFails": "Số mũ ghi lại việc chia cho một lũy thừa của mười. Nó không nói gì về dấu của hệ số. 4.2 × 10⁻⁴ nghĩa là 4.2 chia cho 10,000. Kết quả là 0.00042 và là số dương. Dấu trừ ở phía trước, như trong −4.2 × 10⁴, là một điều riêng. Nhầm lẫn hai điều này biến một số đo dương rất nhỏ thành một số âm.",
      "correction": "Hãy đọc số mũ như một chỉ dẫn về việc dịch chuyển. Dấu dương nghĩa là số thường lớn hơn hệ số. Dấu âm nghĩa là nó nhỏ hơn. Hệ số mang dấu của giá trị, không phải số mũ.",
      "contrast": {
        "wrong": "4.2 × 10⁻⁴ là số âm vì số mũ âm",
        "right": "4.2 × 10⁻⁴ là số dương và bằng 0.00042; số mũ âm ghi lại việc chia cho mười nghìn"
      }
    },
    {
      "id": "m2",
      "belief": "Để chuyển ngược lại, hãy đếm số chữ số 0 được viết ra và viết bấy nhiêu chữ số.",
      "whyItFails": "Số mũ đếm số hàng đã dịch chuyển. Nó không đếm số chữ số 0 hiện trong hệ số. 5.08 × 10³ có một chữ số 0 bên trong hệ số. Số mũ là ba và dạng thường là 5,080. Đếm chữ số 0 có thể cho ra 5,008 hoặc 500,800. Hãy đặt các chữ số từ hệ số rồi dịch dấu thập phân.",
      "correction": "Dịch dấu thập phân một hàng cho mỗi đơn vị của số mũ. Viết các chữ số theo đúng thứ tự. Số mũ đếm số lần dịch chuyển, không đếm số chữ số 0.",
      "contrast": {
        "wrong": "5.08 × 10³ có một chữ số 0, nên nó là 5,008",
        "right": "5.08 × 10³ dịch dấu thập phân ba hàng, cho ra 5,080"
      }
    },
    {
      "id": "m3",
      "belief": "Khi nhân ở dạng chuẩn, ta cũng nhân các lũy thừa của mười với nhau.",
      "whyItFails": "Nhân 10⁵ với 10⁻² cho 10³, không phải 10⁻¹⁰. Các số mũ được cộng. Nhân các lũy thừa như vậy là nhầm lẫn hai quy tắc về số mũ. Một quy tắc cộng các số mũ, quy tắc kia nhân các số mũ. Các hệ số thì nhân với nhau, còn các lũy thừa kết hợp bằng cách cộng các số mũ.",
      "correction": "Hãy làm theo hai dòng. Nhân các hệ số, rồi cộng các số mũ. Kiểm tra độ lớn. Tích của 10⁵ và 10⁻² phải nằm gần 10³.",
      "contrast": {
        "wrong": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10⁻¹⁰",
        "right": "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Viết 0.00063 ở dạng chuẩn.",
      "hint": "Tìm chữ số khác không đầu tiên và đặt dấu thập phân ngay sau nó. Đếm số hàng dấu thập phân đã dịch chuyển. Số nhỏ hơn một, nên dấu của số mũ suy ra từ đó.",
      "answer": "6.3 × 10⁻⁴. Dấu thập phân dịch sang phải bốn hàng và số ban đầu nhỏ hơn một.",
      "feedback": {
        "correct": "Hệ số nằm từ 1 đến dưới 10. Số mũ đếm bốn hàng. Dấu trừ ghi lại rằng số ban đầu nhỏ hơn một.",
        "incorrect": "Chữ số khác không đầu tiên là 6, nên hệ số là 6.3. Dấu thập phân dịch chuyển bốn hàng từ 0.00063 đến 6.3. Số ban đầu nhỏ hơn một, nên số mũ là âm bốn."
      }
    },
    {
      "id": "p2",
      "prompt": "Viết 4.07 × 10³ dưới dạng số thường.",
      "hint": "Dịch dấu thập phân sang phải ba hàng. Giữ các chữ số 4, 0 và 7 theo đúng thứ tự. Không đếm các chữ số 0 trong hệ số.",
      "answer": "4,070",
      "feedback": {
        "correct": "Bạn đã dịch dấu thập phân ba hàng và giữ chữ số 0 bên trong hệ số. Số thường là 4,070, không phải 4,007.",
        "incorrect": "Số mũ 3 nghĩa là dịch sang phải ba hàng: 4.07, rồi 40.7, rồi 407, rồi 4,070. Chữ số 0 nằm giữa 4 và 7. Nó là một phần của hệ số."
      }
    },
    {
      "id": "p3",
      "prompt": "Tính (5 × 10⁶) ÷ (2 × 10²). Đưa đáp án về dạng chuẩn.",
      "hint": "Chia các hệ số và trừ các số mũ. Nếu hệ số nằm từ 1 đến dưới 10, hãy dừng ở đó.",
      "answer": "2.5 × 10⁴",
      "feedback": {
        "correct": "Phép chia hệ số cho 2.5 và phép trừ số mũ cho 10⁴. Đáp án đã ở dạng chuẩn.",
        "incorrect": "Chia 5 cho 2 được 2.5. Sau đó trừ các số mũ: 6 − 2 = 4. Đáp án là 2.5 × 10⁴, không phải 2.5 × 10³ hay 2.5 × 10⁸."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Viết 0.00000082 ở dạng chuẩn.",
      "modelAnswer": "8.2 × 10⁻⁷",
      "marking": [
        "Đặt dấu thập phân sau chữ số khác 0 đầu tiên để được hệ số nằm giữa 1 và 10.",
        "Đếm bảy lần dịch chuyển và dùng số mũ âm vì số ban đầu nhỏ hơn 1."
      ],
      "check": {
        "accepted": [
          "8.2 × 10⁻⁷",
          "8.2 x 10^-7",
          "8.2*10^-7"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một học sinh viết 0.00036 thành 36 × 10⁻⁵. Hãy giải thích vì sao cách viết này không phải dạng chuẩn. Đưa ra đáp án đúng ở dạng chuẩn.",
      "modelAnswer": "Hệ số 36 không nằm giữa 1 và 10, nên cách biểu diễn này không phải dạng chuẩn dù giá trị của nó đúng. Viết lại 36 thành 3.6 × 10¹ và kết hợp các lũy thừa: 3.6 × 10¹ × 10⁻⁵ = 3.6 × 10⁻⁴. Giá trị không đổi, nhưng hệ số giờ đã nằm trong khoảng yêu cầu. Điều này cũng cho thấy 36 × 10⁻⁵ và 3.6 × 10⁻⁴ là cùng một số được viết theo hai cách.",
      "marking": [
        "Chỉ ra rằng hệ số phải lớn hơn hoặc bằng 1 và nhỏ hơn 10, nên 36 nằm ngoài khoảng cho phép.",
        "Viết lại 36 thành 3.6 × 10¹ và kết hợp các lũy thừa một cách chính xác.",
        "Đưa ra 3.6 × 10⁻⁴ và giải thích rằng giá trị không thay đổi."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Tính (2.4 × 10³) × (5 × 10⁴). Trả lời bằng dạng chuẩn.",
      "modelAnswer": "1.2 × 10⁸",
      "marking": [
        "Nhân các hệ số để được 12 và cộng các số mũ để được 10⁷.",
        "Viết lại 12 × 10⁷ thành 1.2 × 10⁸ để hệ số nằm giữa 1 và 10."
      ],
      "check": {
        "accepted": [
          "1.2 × 10⁸",
          "1.2 x 10^8",
          "1.2*10^8"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một công ty lưu trữ quảng cáo trung tâm dữ liệu của mình có dung lượng 8.4 × 10¹⁵ byte. Một điện thoại thông minh có dung lượng 1.28 × 10¹¹ byte. Công ty khẳng định trung tâm dữ liệu chứa lượng dữ liệu gấp khoảng 10,000 lần điện thoại. Hãy kiểm tra khẳng định này bằng dạng chuẩn. Nêu tỉ số với hai chữ số có nghĩa.",
      "whyItTransfers": "Học sinh phải chọn phép chia thay vì phép nhân, trừ đúng một cặp số mũ không chứa số âm, rồi diễn giải kết quả như một khẳng định về bậc độ lớn. Tình huống là mới, nhưng cấu trúc vẫn là phép so sánh đã dùng trong bài: chia các hệ số, trừ các số mũ và đọc thừa số mười còn lại như một thang đo.",
      "answer": "Tỉ số là (8.4 × 10¹⁵) ÷ (1.28 × 10¹¹). Các hệ số cho 8.4 ÷ 1.28 = 6.5625, và các số mũ cho 10⁴, nên tỉ số là 6.5625 × 10⁴, hay khoảng 6.6 × 10⁴. Như vậy là khoảng 66,000 lần, không phải 10,000 lần. Khẳng định của công ty thấp hơn thực tế khoảng 6.6 lần; xét theo bậc độ lớn, tỉ số này gần mức năm bậc độ lớn hơn là bốn bậc độ lớn.",
      "marking": [
        "Thiết lập phép chia hai đại lượng ở dạng chuẩn.",
        "Chia các hệ số và trừ các số mũ một cách chính xác để được 6.5625 × 10⁴.",
        "Đổi kết quả thành khoảng 66,000 và so sánh với 10,000 được khẳng định, lưu ý rằng khẳng định này thấp hơn thực tế.",
        "Nêu tỉ số với hai chữ số có nghĩa là 6.6 × 10⁴."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Viết 7,200,000 ở dạng chuẩn.",
      "answer": "7.2 × 10⁶, vì dấu thập phân dịch sang trái sáu vị trí từ 7,200,000 đến 7.2.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Số nào lớn hơn, 9.1 × 10³ hay 1.2 × 10⁴? Hãy giải thích mà không khai triển số nào.",
      "answer": "1.2 × 10⁴ lớn hơn. Số mũ của nó lớn hơn một đơn vị, nên nó được nhân thêm một thừa số mười; 1.2 × 10⁴ = 12,000, còn 9.1 × 10³ = 9,100. Số mũ quyết định trước hệ số.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tính (8 × 10⁻³) ÷ (4 × 10⁻⁶) và trả lời ở dạng chuẩn.",
      "answer": "Chia các hệ số để được 2 và trừ các số mũ: −3 − (−6) = 3. Đáp án là 2 × 10³, tức là 2,000.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Em có thể viết các số lớn và nhỏ ở dạng chuẩn và giải thích dấu của số mũ không?",
    "Em có thể đổi một số từ dạng chuẩn trở lại dạng thường mà không làm mất các chữ số 0 không?",
    "Em có thể nhân và chia các số ở dạng chuẩn và điều chỉnh hệ số không?",
    "Em có thể cộng hoặc trừ các số ở dạng chuẩn bằng cách làm khớp các lũy thừa của mười không?",
    "Em có thể so sánh các số ở dạng chuẩn theo số mũ và giải thích các bậc độ lớn không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi lũy thừa của mười được đọc thành một câu, chẳng hạn ba phẩy sáu nhân mười lũy thừa sáu, và mọi lần dịch chuyển được mô tả là bao nhiêu vị trí sang trái hoặc sang phải thay vì mô tả sự dịch chuyển trực quan của dấu thập phân."
    },
    {
      "need": "low-vision",
      "alternative": "Kí hiệu được đặt cùng cỡ chữ phóng to với phần văn xuôi, và số mũ được đọc trong tên truy cập đồng thời được vẽ dưới dạng chỉ số trên để không phụ thuộc vào kiểu chữ nhỏ được nâng lên."
    },
    {
      "need": "dyslexia",
      "alternative": "Phương pháp chuyển đổi được trình bày thành ba bước được đánh số — tìm chữ số đầu tiên, dịch dấu thập phân, đếm số lần dịch chuyển — mỗi bước một dòng thay vì một đoạn văn dày đặc."
    },
    {
      "need": "motor",
      "alternative": "Tất cả câu trả lời đều được gõ; không cần kéo dấu thập phân hay dùng thanh trượt tương tác."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Được viết cho OpenMind.",
      "reproduction": "none",
      "note": "Tất cả phần giải thích, ví dụ, bài tập thực hành, câu hỏi đánh giá và tình huống chuyển giao về trung tâm dữ liệu đều là nội dung gốc của OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Phạm vi được đối chiếu với nội dung môn Toán GCSE đã công bố về dạng chuẩn.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Nhóm chương trình giảng dạy OpenMind",
      "role": "instructional author",
      "authoredAt": "2026-11-11",
      "method": "ai-assisted-then-edited"
    }
  ],
  "reviews": [],
  "learnerTesting": [],
  "translations": [
    {
      "language": "vi",
      "status": "machine",
      "translator": "OpenMind machine draft; awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const VIETNAMESE_TITLE = "Ký hiệu khoa học";
