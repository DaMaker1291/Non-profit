import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "rounding",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán GCSE, số: làm tròn, ước lượng và xấp xỉ",
    "level": "Giai đoạn 2 đến Giai đoạn 3",
    "note": "Mục tiêu được diễn đạt dựa trên nội dung môn học đã công bố; không sao chép văn bản quy định."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Làm tròn một số nguyên đến hàng chục, hàng trăm hoặc hàng nghìn gần nhất, và một số thập phân đến số chữ số thập phân cho trước.",
      "evidence": "Người học làm tròn 47 thành 50 và 43 thành 40, làm tròn 396 thành 400 ở hàng trăm gần nhất, và làm tròn 0.649 thành 0.65 ở hai chữ số thập phân, mỗi lần đều nêu tên hàng quyết định kết quả đó."
    },
    {
      "statement": "Chọn độ chính xác sao cho ước lượng hữu ích đối với câu hỏi được đặt ra.",
      "evidence": "Khi được hỏi liệu 198 nhân với 41 có thể bằng 81,180 không, người học ước lượng với 200 và 40 để được 8,000 và bác bỏ kết quả dựa trên độ lớn thay vì tính toán lại."
    },
    {
      "statement": "Giải thích tại sao việc làm tròn có thể làm thay đổi giá trị của một phép tính sau đó cũng như một số đơn lẻ.",
      "evidence": "Người học nói rằng việc làm tròn cả hai thừa số trước khi nhân có thể làm cho giá trị ước lượng lệch khỏi tích chính xác, vì vậy một ước lượng chỉ dùng để kiểm tra độ lớn chứ không thay thế phép tính."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Trong số 4,782, chữ số 7 nằm ở hàng nào và giá trị của nó là bao nhiêu?",
        "answer": "Hàng trăm, vì vậy chữ số 7 có giá trị bảy trăm.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Hàng nào có giá trị lớn hơn, hàng chục hay hàng trăm?",
        "answer": "Hàng trăm, vì mỗi hàng gấp mười lần hàng nằm bên phải nó.",
        "targets": [
          "place-value"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một sân vận động thông báo có khoảng bốn mươi tám nghìn người. Máy đếm cửa quay ghi nhận 47,832. Không ai nói dối và không ai có thêm 168 người. Số chính xác đã được thay thế bằng một số tròn gần đó, với độ lớn được chọn cho thông báo.",
    "why": "Làm tròn là thay thế một số bằng số gần nhất với độ chính xác đã chọn. Độ chính xác là giá trị hàng mà bạn làm tròn đến, vì vậy nó đến trước khi bất kỳ chữ số nào được đọc. Một chữ số bên phải hàng đó cho biết khoảng cách, và vị trí chính giữa là một quy ước cần phải được thống nhất."
  },
  "explanation": [
    {
      "heading": "Hàng làm tròn quyết định chữ số nào báo cáo khoảng cách",
      "paragraphs": [
        "Làm tròn đến hàng chục có nghĩa là kết quả phải là một bội của mười. Do đó, chữ số hàng đơn vị sẽ bị loại bỏ. Số đó nằm giữa hai số tròn chục kề nó. Số bốn mươi ba cách số bốn mươi là ba đơn vị và cách số năm mươi là bảy đơn vị. Số bốn mươi gần hơn, vì vậy 43 trở thành 40. Chữ số hàng đơn vị là 3, nhỏ hơn giá trị chính giữa là 5.",
        "Cách suy luận này lặp lại ở mọi độ chính xác. Làm tròn đến hàng trăm giúp giữ lại cột hàng trăm và xóa các cột còn lại. Bây giờ, chữ số hàng chục cho biết số đó cách mỗi số tròn trăm lân cận bao xa. Làm tròn đến hai chữ số thập phân giúp giữ lại hàng phần trăm và xóa các cột sau nó. Chữ số thập phân thứ ba sau đó sẽ đo khoảng cách. Chỉ một chữ số duy nhất quyết định kết quả. Tất cả các chữ số bên phải nó đều bị loại bỏ mà không cần xem xét.",
        "Quy tắc quen thuộc 'từ năm trở lên thì làm tròn lên' dựa trên một giả định. Nó giả định rằng số đó nằm chính xác ở giữa khi chữ số quyết định là 5. Số năm mươi lăm cách đều số năm mươi và sáu mươi. Quy tắc giả định rằng chúng ta làm tròn lên khi gặp trường hợp hòa như thế này. Hãy xem xét những gì theo sau chữ số quyết định. Với 4,749, chữ số quyết định là 4, vì vậy kết quả là 4,700. Với 4,751, chữ số quyết định là 5, vì vậy kết quả là 4,800.",
        "Việc chọn độ chính xác phải được thực hiện trước khi đọc bất kỳ chữ số nào. Câu hỏi quyết định độ chính xác nào là hữu ích. Số lượng đám đông trong sân vận động có thể làm tròn đến hàng nghìn là ổn. Sao kê ngân hàng cần con số chính xác đến từng xu. Khi đã chọn được độ chính xác, một chữ số sẽ báo cáo khoảng cách đó. Đó là cách độ chính xác kiểm soát kết quả."
      ],
      "taught": {
        "paragraphs": [
          "Độ chính xác là hàng mà bạn làm tròn đến đó. Làm tròn số 4,782 đến hàng trăm gần nhất nghĩa là kết quả phải là một bội của 100, vì vậy hàng trăm là hàng cuối cùng được giữ lại. Số này nằm giữa 4,700 và 4,800. Chỉ chữ số ngay bên phải của độ chính xác mới xác định được số nào gần hơn: ở đây chữ số hàng chục là 8.",
          "Chữ số quyết định từ 5 trở lên sẽ làm tăng chữ số được giữ lại; từ 0 đến 4 thì giữ nguyên. Tất cả các chữ số xa hơn về bên phải đều bị loại bỏ mà không ảnh hưởng đến lựa chọn. Cách này áp dụng cho mọi độ chính xác: đối với hai chữ số thập phân, hãy xem xét chữ số thập phân thứ ba; đối với hàng chục gần nhất, hãy xem xét chữ số hàng đơn vị."
        ],
        "keyTerms": [
          "độ chính xác",
          "gần nhất",
          "giá trị của chữ số"
        ],
        "question": "Làm tròn số 4,782 đến hàng trăm gần nhất.",
        "choices": [
          {
            "text": "4,800",
            "correct": true,
            "why": "Chữ số hàng trăm là 7 và chữ số hàng chục là 8. Vì 8 từ 5 trở lên, nên làm tròn lên thành 4,800."
          },
          {
            "text": "4,700",
            "correct": false,
            "why": "Lựa chọn này đọc sai chữ số. Chữ số hàng chục là 8 quyết định, không phải chữ số hàng đơn vị là 2."
          },
          {
            "text": "5,000",
            "correct": false,
            "why": "Đây là làm tròn đến hàng nghìn gần nhất, không phải hàng trăm gần nhất. Chữ số hàng chục là 8 chỉ làm tăng hàng trăm lên."
          },
          {
            "text": "4,780",
            "correct": false,
            "why": "Đây là làm tròn đến hàng chục gần nhất. Đến hàng trăm gần nhất, kết quả phải kết thúc bằng hai chữ số không."
          }
        ],
        "why": "Chữ số hàng chục nằm ngay bên phải hàng trăm, và 8 làm cho chữ số hàng trăm tăng lên.",
        "rule": "Xác định hàng bạn cần làm tròn đến, đọc chữ số đơn lẻ ngay bên phải nó, và làm tròn lên khi chữ số đó từ 5 trở lên.",
        "formula": {
          "notation": "4,782 đến hàng 100 gần nhất:\ngiữ hàng trăm: 7, đọc chữ số tiếp theo: 8\n8 ≥ 5 → làm tròn lên\n4,782 → 4,800\n4,749 đến hàng 100 gần nhất → 4,700",
          "meaning": "Độ chính xác đặt tên cho hàng cuối cùng được giữ lại. Chữ số tiếp theo đo lường giá trị lân cận nào gần hơn.",
          "example": "4,782 cách 4,800 là 18 đơn vị và cách 4,700 là 82 đơn vị, vì vậy 4,800 gần hơn. Chữ số hàng chục 8 là báo cáo về khoảng cách đó."
        },
        "quickGo": {
          "prompt": "Làm tròn số 3,951 đến hàng trăm gần nhất.",
          "choices": [
            {
              "text": "4,000",
              "correct": true,
              "why": "Chữ số hàng chục là 5, vì vậy chữ số hàng trăm là 9 được làm tròn lên. Mười trăm tạo thành một nghìn, nhớ sang để có 4,000."
            },
            {
              "text": "3,900",
              "correct": false,
              "why": "Lựa chọn này bỏ qua chữ số hàng chục là 5 và cắt bỏ. Vì 5 làm tròn lên, chữ số hàng trăm phải tăng lên."
            },
            {
              "text": "3,950",
              "correct": false,
              "why": "Đây là làm tròn đến hàng chục gần nhất, không phải hàng trăm gần nhất."
            },
            {
              "text": "3,000",
              "correct": false,
              "why": "Đây là làm tròn xuống hàng nghìn gần nhất thay vì làm tròn lên ở hàng trăm."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Điểm giữa là một lựa chọn, nên cần có sự thống nhất",
      "paragraphs": [
        "Một số số nằm chính xác ở giữa hai lựa chọn. Không có lựa chọn nào gần hơn, nên phép kiểm tra khoảng cách không thể phân định. Khi đó mọi người thống nhất một quy tắc. Trong toán học phổ thông, giá trị nằm chính giữa sẽ được làm tròn lên. Số 45 làm tròn đến hàng chục gần nhất sẽ thành 50. Một ví dụ khác, 0.65 làm tròn đến một chữ số thập phân sẽ thành 0.7. Đây là một quy ước chứ không phải sự thật hiển nhiên về các số. Những quy ước khác vẫn tồn tại, và máy tính cầm tay có thể sử dụng một trong số đó.",
        "Vì các trường hợp nằm chính giữa được giải quyết bằng thỏa thuận, nên bất kỳ câu trả lời nào cũng cần nêu rõ quy tắc đã áp dụng. Điều đó cũng giải thích tại sao làm tròn từng số trong danh sách trước khi cộng lại có thể cho kết quả tổng khác biệt. Mỗi quyết định làm tròn ở điểm giữa đều làm thay đổi tổng tạm tính theo một hướng. Nhiều thay đổi cùng hướng sẽ tạo ra sự khác biệt rõ rệt. Một câu trả lời cẩn thận sẽ nêu rõ quy tắc đã sử dụng, khi đó người đọc có thể kiểm chứng kết quả."
      ],
      "taught": {
        "paragraphs": [
          "Một số nằm chính giữa hai giá trị làm tròn sẽ cách đều cả hai, vì vậy chỉ dựa vào khoảng cách thì không thể chọn được. 0.65 nằm giữa 0.6 và 0.7. Trong toán học ở trường học, quy ước là khi gặp trường hợp hòa thì làm tròn lên, do đó 0.65 làm tròn đến một chữ số thập phân sẽ thành 0.7. Số bốn mươi lăm làm tròn đến hàng chục gần nhất sẽ thành 50.",
          "Đây là một quy ước, không phải là sự thật hiển nhiên về các con số, và các hệ thống khác đôi khi sử dụng quy tắc hòa khác. Hãy nêu rõ quy tắc bạn đã sử dụng. Việc làm tròn từng số trong một danh sách trước khi cộng lại cũng có thể làm thay đổi tổng, bởi vì mỗi trường hợp hòa đều đẩy tổng số chạy theo hướng đã thống nhất."
        ],
        "keyTerms": [
          "chính giữa",
          "quy ước",
          "hòa"
        ],
        "question": "0.65 làm tròn đến một chữ số thập phân theo quy tắc thông thường ở trường là bao nhiêu?",
        "choices": [
          {
            "text": "0.7",
            "correct": true,
            "why": "0.65 nằm chính giữa 0.6 và 0.7, và quy ước của trường học là làm tròn lên khi gặp trường hợp hòa."
          },
          {
            "text": "0.6",
            "correct": false,
            "why": "Lựa chọn này làm tròn xuống khi gặp trường hợp hòa. Quy ước của trường học làm tròn lên các trường hợp nằm chính giữa."
          },
          {
            "text": "0.65",
            "correct": false,
            "why": "Câu hỏi yêu cầu làm tròn đến một chữ số thập phân, vì vậy chỉ có một chữ số được giữ lại sau dấu phẩy."
          },
          {
            "text": "1.0",
            "correct": false,
            "why": "Số này không gần 0.65 nhất. Nó xa hơn nhiều so với cả 0.6 và 0.7."
          }
        ],
        "why": "Giá trị nằm chính giữa cần có một quy tắc hòa, và quy ước của trường học là làm tròn lên.",
        "rule": "Một số nằm chính giữa hai giá trị làm tròn được làm tròn lên theo quy ước của trường học, và quy tắc được sử dụng nên được nêu rõ.",
        "formula": {
          "notation": "0.65 nằm chính giữa 0.6 và 0.7\nquy ước trường học: hòa làm tròn lên\n0.65 → 0.7\n45 đến hàng chục gần nhất → 50\n2.34 → 2.3; 2.35 → 2.4",
          "meaning": "Khi hai khoảng cách bằng nhau, quy tắc hòa đã thống nhất sẽ quyết định. Theo quy ước, các trường hợp hòa sẽ làm tròn lên.",
          "example": "2.35 làm tròn đến một chữ số thập phân là nằm chính giữa, vì vậy nó làm tròn lên thành 2.4. Số 2.34 nhỏ hơn giá trị chính giữa, nên nó giữ nguyên là 2.3."
        },
        "quickGo": {
          "prompt": "3.45 làm tròn đến một chữ số thập phân sử dụng quy tắc hòa làm tròn lên là bao nhiêu?",
          "choices": [
            {
              "text": "3.5",
              "correct": true,
              "why": "3.45 nằm chính giữa 3.4 và 3.5, vì vậy quy tắc hòa làm tròn nó lên thành 3.5."
            },
            {
              "text": "3.4",
              "correct": false,
              "why": "Lựa chọn này làm tròn xuống khi gặp trường hợp hòa. Theo quy ước của trường học, giá trị nằm chính giữa được làm tròn lên."
            },
            {
              "text": "3.46",
              "correct": false,
              "why": "Số này có hai chữ số thập phân, không phải một, và chưa được làm tròn."
            },
            {
              "text": "4.0",
              "correct": false,
              "why": "Số này làm tròn đến số nguyên gần nhất, không phải làm tròn đến một chữ số thập phân."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Làm tròn liên tiếp và ước lượng không phải là kết quả chính xác",
      "paragraphs": [
        "Một chữ số làm tròn có thể khiến mọi chữ số đứng trước nó bị thay đổi. Hãy lấy số 9.96 làm tròn đến một chữ số thập phân. Chữ số hàng phần trăm là 6, đẩy hàng phần mười từ 9 lên 10. Số mười ở hàng phần mười chuyển sang hàng đơn vị. Do đó, kết quả là 10.0, không phải 9.10. Phép nhớ này hoạt động giống hệt phép cộng theo cột. Đó là lý do tại sao kết quả có thể có thêm một chữ số.",
        "Một ước lượng được thực hiện từ các giá trị làm tròn chỉ cho biết kích cỡ. Nó không bao giờ thay thế được giá trị chính xác. Hai trăm nhân bốn mươi bằng tám nghìn. Một kết quả như 81,180 có kích cỡ sai, vì vậy đã xảy ra lỗi ở đâu đó. Tuy nhiên, kết quả như 8,118 cũng phù hợp với kích cỡ đó. Chỉ phép nhân chính xác mới có thể quyết định được kết quả nào đúng. Ước lượng có thể giúp loại bỏ một đáp án sai, nhưng không thể dùng để khẳng định đáp án đó là đúng.",
        "Cách kiểm tra tương tự cũng áp dụng cho phép trừ hoặc phép chia. Hãy làm tròn cả hai số về kích cỡ dễ tính, sau đó thực hiện phép tính đơn giản. Một cửa hàng sử dụng cách này để phát hiện sai sót trong tổng tiền thu ngân trong tích tắc. Hãy nhớ rằng ước lượng chỉ cho biết độ lớn. Hãy ghi kết quả chính xác làm câu trả lời."
      ],
      "taught": {
        "paragraphs": [
          "Việc làm tròn lên một chữ số có thể cần nhớ sang hàng bên trái. Với số 9.96 làm tròn đến chữ số thập phân thứ nhất, chữ số 6 ở hàng phần trăm làm cho chữ số 9 ở hàng phần mười tăng lên thành 10. Mười phần mười được nhớ sang hàng đơn vị, vì vậy kết quả là 10.0, không phải 9.10. Hãy giữ nguyên số chữ số thập phân đã nêu vì số 0 thể hiện độ chính xác được yêu cầu.",
          "Phép ước lượng thay thế các số bằng các số đã được làm tròn, vì vậy nó chỉ báo cáo độ lớn. Nó có thể loại bỏ một đáp án sai về độ lớn, nhưng không thể khẳng định các chữ số chính xác. Với 412 × 19, 400 × 20 = 8,000 loại bỏ 81,200, tuy nhiên 7,940 cũng có độ lớn phù hợp. Chỉ có tính toán chính xác mới quyết định được giữa các đáp án hợp lý."
        ],
        "keyTerms": [
          "nhớ",
          "ước lượng"
        ],
        "question": "Kết quả làm tròn 9.96 đến chữ số thập phân thứ nhất là bao nhiêu?",
        "choices": [
          {
            "text": "10.0",
            "correct": true,
            "why": "Chữ số 6 ở hàng phần trăm làm hàng phần mười là 9 tăng lên. Điều này nhớ sang một đơn vị, vì vậy 9.96 trở thành 10.0."
          },
          {
            "text": "9.10",
            "correct": false,
            "why": "Một cột thập phân duy nhất không thể chứa 10. Mười phần mười nhớ sang hàng đơn vị để tạo thành 10.0."
          },
          {
            "text": "9.9",
            "correct": false,
            "why": "Đây là làm tròn xuống. Chữ số hàng phần trăm là 6, từ 5 trở lên, nên chữ số hàng phần mười phải làm tròn lên."
          },
          {
            "text": "10.96",
            "correct": false,
            "why": "Đây là làm tròn đến số nguyên nhưng vẫn để lại các chữ số thập phân cũ. Một chữ số thập phân chỉ để lại cột phần mười."
          }
        ],
        "why": "Mười phần mười nhớ sang hàng đơn vị, và hàng phần mười được hiển thị là 0 để giữ một chữ số thập phân.",
        "rule": "Khi làm tròn lên làm cho một chữ số thành 10, hãy nhớ sang cột bên trái tiếp theo và giữ số 0 ở vị trí được làm tròn.",
        "formula": {
          "notation": "9.96 đến 1 chữ số thập phân\nchữ số 6 ở hàng phần trăm làm 9 tăng lên\n9.9 + 0.1 = 10.0\nước lượng: 412 × 19 ≈ 400 × 20 = 8,000",
          "meaning": "Chữ số được làm tròn đạt đến mười và nhớ sang bên trái. Phép ước lượng cho biết độ lớn nhưng không cho biết các chữ số chính xác.",
          "example": "Tích chính xác 412 × 19 là 7,828, phù hợp với ước lượng 8,000. Đáp án 78,280 lớn gấp mười lần và bị loại."
        },
        "quickGo": {
          "prompt": "Phép ước lượng cho 298 × 41 ≈ 300 × 40 = 12,000. Kết quả nào là không thể?",
          "choices": [
            {
              "text": "121,770",
              "correct": true,
              "why": "Đây là khoảng mười lần 12,000, vì vậy độ lớn của nó vượt xa mức mà ước lượng cho phép."
            },
            {
              "text": "12,177",
              "correct": false,
              "why": "Đây gần với 12,000, vì vậy nó có độ lớn hợp lý. Phép ước lượng không thể loại bỏ nó."
            },
            {
              "text": "11,800",
              "correct": false,
              "why": "Đây gần với 12,000 và có độ lớn phù hợp. Phép ước lượng không thể chứng minh hoặc loại bỏ nó chỉ dựa trên độ lớn."
            },
            {
              "text": "12,500",
              "correct": false,
              "why": "Đây lớn hơn 12,000 một chút, là độ lớn hợp lý cho tích."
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
      "body": "Danh sách dưới đây cho thấy 47 được làm tròn thành 50, 396 được làm tròn thành 400, và 0.649 được làm tròn thành 0.65 đến hai chữ số thập phân, mỗi số đều được làm tròn đến hàng gần nhất.",
      "notation": "47 → 50 (làm tròn đến hàng chục) · 396 → 400 (làm tròn đến hàng trăm) · 0.649 → 0.65 (2 chữ số thập phân)",
      "caption": "Độ chính xác được chọn trước. Nó quyết định chữ số nào dùng để đo khoảng cách tới hai giá trị gần nhất. Làm tròn 47 đến hàng chục gần nhất thì chữ số hàng đơn vị sẽ quyết định. Làm tròn 0.649 đến hai chữ số thập phân thì chữ số ở hàng phần nghìn sẽ quyết định."
    },
    {
      "id": "r2",
      "kind": "maths.number-line",
      "body": "Trục số cho thấy 47 nằm giữa 40 và 50. Nó gần 50 hơn, vì vậy làm tròn đến hàng chục gần nhất ta được 50.",
      "notation": "40 — 45 — 47 — 50",
      "caption": "Bốn mươi bảy cách năm mươi ba đơn vị và cách bốn mươi bảy đơn vị. Hàng chục gần hơn là năm mươi, nên nó được làm tròn lên. Vạch chia ở giữa tại bốn mươi lăm là ranh giới mà quy tắc 5 quy định. Một số nằm bên trái vạch đó sẽ làm tròn xuống.",
      "figure": {
        "spec": {
          "kind": "number-line",
          "min": 40,
          "max": 50,
          "ticks": [
            {
              "value": 45,
              "label": "45 điểm giữa"
            }
          ],
          "marks": [
            {
              "value": 40,
              "label": "40",
              "tone": "muted"
            },
            {
              "value": 47,
              "label": "47"
            },
            {
              "value": 50,
              "label": "50",
              "tone": "muted"
            }
          ]
        },
        "caption": "47 cách 50 ba bước và cách 40 bảy bước, vạch tại 45 đánh dấu ranh giới ở giữa mà quy tắc quy định. Vì 47 nằm bên phải ranh giới đó nên nó làm tròn lên 50, không phải xuống 40; khoảng cách tới mỗi đầu là yếu tố quyết định lựa chọn."
      }
    },
    {
      "id": "r3",
      "kind": "maths.area-model",
      "body": "Hình ảnh cho thấy 4 chục và 7 đơn vị lẻ. Bảy gần với một hàng chục đầy đủ hơn, vì vậy làm tròn đến hàng chục gần nhất ta được 5 chục.",
      "notation": "4 chục + 7 đơn vị lẻ → 5 chục",
      "caption": "Bảy đơn vị lẻ nằm gần hơn với một hàng chục đầy đủ. Chúng xa hơn đối với một hàng trống. Đó là bài kiểm tra khoảng cách được vẽ dưới dạng hình ảnh. Các đơn vị lẻ từ 5 trở lên hoàn thành hàng tiếp theo, và từ 4 trở xuống thì giữ nguyên."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Làm tròn 4,782 đến hàng trăm gần nhất.",
      "steps": [
        {
          "move": "Xác định hàng cần làm tròn. Đó là hàng trăm, nơi chữ số 7 đang đứng.",
          "why": "Độ chính xác xác định hàng cuối cùng được giữ lại. Mọi hàng bên phải nó đều bị loại bỏ. Vì vậy, hãy xác định các hàng trước khi bạn quyết định."
        },
        {
          "move": "Đọc chữ số ngay bên phải nó. Đó là chữ số hàng chục, là 8.",
          "why": "Chữ số đó cho biết khoảng cách tới hai hàng trăm lân cận. Nó là chữ số duy nhất có thể thay đổi kết quả."
        },
        {
          "move": "Số 8 từ 5 trở lên, nên hàng trăm tăng lên và các chữ số còn lại bằng 0. Kết quả là 4,800.",
          "why": "4,782 cách 4,800 mười tám đơn vị và cách 4,700 tám mươi hai đơn vị. Số 8 là thứ cho bạn biết 4,800 gần hơn."
        }
      ],
      "answer": "4,800"
    },
    {
      "id": "w2",
      "prompt": "Làm tròn 0.649 đến hai chữ số thập phân, và giải thích tại sao câu trả lời cần một chữ số ở hàng phần nghìn.",
      "steps": [
        {
          "move": "Giữ lại hai cột sau dấu phẩy. Chữ số hàng phần trăm là chữ số cuối cùng được giữ.",
          "why": "Hai chữ số thập phân nghĩa là hàng phần mười và hàng phần trăm. Việc đặt tên cho hàng cần giữ lại giúp tránh làm tròn sai chữ số."
        },
        {
          "move": "Đọc chữ số thập phân thứ ba, là 9. Nó từ 5 trở lên, nên hàng phần trăm tăng thêm một.",
          "why": "Số 9 đo khoảng cách tới hàng phần trăm lân cận. Số này gần 0.65 hơn là 0.64."
        },
        {
          "move": "Viết 0.65, với hai chữ số thập phân và không thêm chữ số nào.",
          "why": "Một chữ số thứ ba sẽ đòi hỏi độ chính xác mà việc làm tròn vừa loại bỏ. Câu trả lời chỉ đưa ra độ chính xác được yêu cầu."
        }
      ],
      "answer": "0.65"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Chữ số cuối cùng của số quyết định việc làm tròn lên hay xuống.",
      "whyItFails": "Chữ số cuối cùng chỉ đo khoảng cách cho cột bên trái nó. Làm tròn 4,782 đến hàng trăm gần nhất bằng cách đọc số 2 và bạn nhận được 4,700. Cách đó tám mươi hai đơn vị. Số 4,800 chỉ cách mười tám đơn vị. Chữ số quan trọng nằm ngay bên phải hàng cần làm tròn. Chữ số cuối cùng không bao giờ là chữ số đó.",
      "correction": "Đầu tiên, hãy xác định hàng bạn đang làm tròn. Sau đó, đọc một chữ số ngay bên phải nó. Mọi chữ số xa hơn về bên phải đều bị bỏ qua mà không cần xem xét. Không chữ số nào trong số đó có thể thay đổi số lân cận gần hơn.",
      "contrast": {
        "wrong": "4,782 làm tròn đến hàng trăm gần nhất là 4,700, được quyết định bởi chữ số cuối là 2",
        "right": "4,782 làm tròn đến hàng trăm gần nhất là 4,800, được quyết định bởi số 8 ở hàng chục"
      }
    },
    {
      "id": "m2",
      "belief": "Một phép ước lượng gần với kết quả chứng minh câu trả lời là đúng.",
      "whyItFails": "Làm tròn thay đổi các số trước khi thực hiện tính toán. Vì vậy, ước lượng chỉ nêu ra độ lớn, không phải kiểm tra từng chữ số. Hai trăm nhân bốn mươi là tám nghìn. Cả 8,118 và 7,940 đều phù hợp với độ lớn đó, và tối đa chỉ có một kết quả là tích đúng. Ước lượng có thể loại bỏ một độ lớn sai. Nó không thể xác nhận một kết quả đúng.",
      "correction": "Sử dụng ước lượng để loại bỏ các câu trả lời có độ lớn sai. Sau đó thực hiện tính toán chính xác. Kiểm tra lại bằng cách khác, bằng phương pháp thứ hai hoặc tính ngược lại. Sự phù hợp về độ lớn là cần thiết, nhưng chưa đủ.",
      "contrast": {
        "wrong": "198 × 41 ≈ 8,000, nên 8,118 chắc chắn đúng",
        "right": "198 × 41 ≈ 8,000, giúp loại bỏ 81,180 nhưng vẫn để lại các chữ số cho phép tính chính xác"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Làm tròn 3,951 đến hàng trăm gần nhất.",
      "hint": "Tìm chữ số hàng trăm trước. Sau đó chỉ đọc chữ số ngay bên phải nó.",
      "answer": "4,000, vì chữ số hàng chục là 5 làm cho hàng trăm làm tròn lên và giá trị nhớ sang hàng nghìn",
      "feedback": {
        "correct": "Bạn đã thực hiện phép nhớ chính xác. Đây là nơi loại bài tập này thường bị sai.",
        "incorrect": "Chữ số hàng trăm là 9. Làm tròn lên thành mười trăm, và giá trị đó nhớ sang hàng nghìn."
      }
    },
    {
      "id": "p2",
      "prompt": "Làm tròn 6.487 đến hai chữ số thập phân.",
      "hint": "Xác định hàng cần giữ lại. Sau đó đọc chữ số ngay sau nó.",
      "answer": "6.49, vì chữ số thập phân thứ ba là 7",
      "feedback": {
        "correct": "Hai chữ số thập phân được giữ lại, và chữ số thứ ba đã quyết định câu trả lời.",
        "incorrect": "Chữ số hàng phần trăm là 8 và chữ số tiếp theo là 7. Vì vậy hàng phần trăm tăng lên 9."
      }
    },
    {
      "id": "p3",
      "prompt": "Ước lượng 397 × 21. Cho biết liệu 8,337 có hợp lý không.",
      "hint": "Làm tròn 397 thành 400 và 21 thành 20. Thay vào đó hãy nhân chúng.",
      "answer": "Khoảng 8,000, nên 8,337 là hợp lý nhưng ước lượng không thể xác nhận nó",
      "feedback": {
        "correct": "Bạn đã sử dụng ước lượng đúng với công dụng của nó, và không hơn thế.",
        "incorrect": "Bốn trăm nhân hai mươi là tám nghìn. Một câu trả lời gần tám nghìn là hợp lý, nhưng chưa được chứng minh."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Làm tròn số 0.649 đến hai chữ số thập phân.",
      "modelAnswer": "0.65",
      "marking": [
        "Giữ chính xác hai chữ số thập phân trong câu trả lời.",
        "Làm tròn chữ số ở hàng phần trăm lên trên vì chữ số thập phân thứ ba là 9.",
        "Loại bỏ 0.650 vì đây là câu trả lời có ba chữ số thập phân, dù giá trị bằng 0.65, vì không thể hiện đúng độ chính xác được yêu cầu."
      ],
      "check": {
        "accepted": [
          "0.65",
          ".65"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một người học làm tròn số 4,782 đến hàng trăm gần nhất và viết là 4,700, giải thích rằng chữ số cuối cùng là 2 nên số đó làm tròn xuống. Hãy giải thích sai lầm ở đâu.",
      "modelAnswer": "Họ đã nhìn vào chữ số cuối cùng thay vì chữ số ngay bên phải hàng trăm. Làm tròn đến hàng trăm gần nhất sẽ giữ nguyên hàng trăm và xóa bỏ hàng chục và hàng đơn vị, vì vậy chữ số hàng chục là 8 sẽ quyết định: 4,782 cách 4,800 mười tám đơn vị và cách 4,700 tám mươi hai đơn vị, nên 4,800 gần hơn. Chữ số 2 bị loại bỏ và không được xét đến.",
      "marking": [
        "Xác định rằng đã dùng sai chữ số để quyết định.",
        "Nêu tên chữ số hàng chục là chữ số báo hiệu khoảng cách.",
        "Đưa ra số 4,800 và giải thích bằng khoảng cách tới mỗi số tròn trăm lân cận."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Một học sinh muốn ước tính nhanh phép tính 48 × 21. Học sinh nên làm tròn cả hai số đến hàng chục gần nhất hay hàng trăm gần nhất? Giải thích lựa chọn nào cho ước tính hữu ích hơn và tại sao.",
      "modelAnswer": "Làm tròn cả hai số đến hàng chục gần nhất: 48 thành 50 và 21 thành 20, ta được 50 × 20 = 1,000. Kết quả này gần với giá trị chính xác 1,008 và giữ được quy mô của cả hai thừa số. Làm tròn đến hàng trăm sẽ cho 0 × 0 = 0 cho 48 và 21, làm mất đi giá trị ước tính. Độ chính xác phải phù hợp với quy mô của các số và mục đích của ước tính.",
      "marking": [
        "Chọn làm tròn đến hàng chục gần nhất thay vì hàng trăm gần nhất.",
        "Đưa ra ước tính 50 × 20 = 1,000 (hoặc một kết quả tương đương đúng).",
        "Giải thích rằng làm tròn đến hàng trăm làm mất đi quy mô của các số và khiến ước tính trở nên vô dụng."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Một học sinh làm tròn 2.49 thành 2.5 rồi nhân với 4, được 10. Tích chính xác là 9.96. Giải thích tại sao kết quả sau khi làm tròn lại lớn hơn. Nêu rõ liệu ước tính này còn hữu ích không.",
      "modelAnswer": "2.49 được làm tròn lên thành 2.5, nên thừa số sau khi làm tròn lớn hơn thừa số chính xác. Nhân với 4 giữ lại sự tăng lên đó, cho kết quả là 10 thay vì 9.96. Sự khác biệt là 0.04, là một số nhỏ, nên ước tính vẫn hữu ích để kiểm tra quy mô của kết quả, nhưng không được báo cáo đó là tích chính xác. Làm tròn làm thay đổi giá trị của phép tính sau đó, không chỉ làm thay đổi hình thức của số.",
      "marking": [
        "Xác định rằng 2.49 được làm tròn lên, nên thừa số làm tròn lớn hơn.",
        "Giải thích rằng sự tăng lên được chuyển vào tích, cho kết quả 10 thay vì 9.96.",
        "Nêu rõ rằng ước tính hữu ích để kiểm tra quy mô nhưng không phải là kết quả chính xác."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một tổ chức từ thiện báo cáo có 12,847 người tham dự sự kiện, và một tờ báo in 'khoảng 13,000'. Một tờ báo khác in 'khoảng 12,800'. Cả hai đều được làm tròn từ cùng một số liệu. Giải thích độ chính xác mỗi tờ báo đã chọn. Cho biết tờ báo nào hữu ích hơn cho người đọc đang kiểm tra sân vận động có 13,000 ghế ngồi.",
      "whyItTransfers": "Người học phải chọn độ chính xác cho một mục đích cụ thể thay vì chỉ cho một con số, và phải biện minh tại sao một cách làm tròn lại hữu ích hơn cách kia. Sự đánh giá đó là kỹ năng cần thiết, không thể hiện rõ trong một bài tập làm tròn đơn thuần.",
      "answer": "Tờ báo đầu tiên làm tròn đến hàng nghìn gần nhất và tờ thứ hai làm tròn đến hàng trăm gần nhất. Đối với câu hỏi về sân vận động, làm tròn đến hàng nghìn hữu ích hơn, vì phép so sánh là với sức chứa khoảng mười ba nghìn và 13,000 trả lời trực tiếp vấn đề đó.",
      "marking": [
        "Nêu tên độ chính xác mỗi tờ báo đã sử dụng.",
        "Kết nối việc chọn độ chính xác với câu hỏi người đọc đang đặt ra.",
        "Biện minh cho một lựa chọn thay vì khẳng định cả hai đều tốt như nhau."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Làm tròn 47 đến hàng chục gần nhất.",
      "answer": "50, vì nó cách 50 ba đơn vị và cách 40 bảy đơn vị.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Làm tròn 9.96 đến một chữ số thập phân.",
      "answer": "10.0, vì làm tròn hàng phần mười lên trên sẽ kéo theo sự thay đổi ở hàng đơn vị.",
      "when": "month-later"
    },
    {
      "id": "x3",
      "prompt": "Làm tròn 3,847 đến hàng trăm gần nhất và đến hàng chục gần nhất. Giải thích tại sao các câu trả lời lại khác nhau.",
      "answer": "Đến hàng trăm gần nhất là 3,800, vì chữ số hàng chục là 4. Đến hàng chục gần nhất là 3,850, vì chữ số hàng đơn vị là 7. Độ chính xác khác nhau làm thay đổi chữ số quyết định.",
      "when": "week-later"
    }
  ],
  "summary": [
    "Bạn có thể chọn độ chính xác và chỉ nhìn vào chữ số quyết định không?",
    "Bạn có thể giải thích tại sao các giá trị nằm giữa cần có quy ước thống nhất không?",
    "Bạn có thể xử lý việc làm tròn có nhớ và sử dụng ước tính để loại bỏ các kết quả có quy mô sai không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Cột làm tròn và chữ số quyết định được thông báo bằng tên, vì vậy người dùng có thể đưa ra quyết định mà không cần nhìn chữ số nào nằm kế bên."
    },
    {
      "need": "dyslexia",
      "alternative": "Các số được hiển thị với tiêu đề cột và chữ số quyết định được đóng khung, vì vậy vị trí đang đọc được làm nổi bật thay vì phải suy luận."
    },
    {
      "need": "colour-vision",
      "alternative": "Chữ số quyết định được đánh dấu bằng khung và nhãn, không bao giờ chỉ bằng màu sắc."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Viết cho OpenMind.",
      "reproduction": "none",
      "note": "Tất cả các giải thích, ví dụ, thực hành và đánh giá trong bài học này là bản gốc của OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Phạm vi được trích dẫn dựa trên nội dung môn toán GCSE đã công bố.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Đội ngũ chương trình OpenMind",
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
      "translator": "OpenMind machine draft; awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const VIETNAMESE_TITLE = "Làm tròn và ước lượng";
