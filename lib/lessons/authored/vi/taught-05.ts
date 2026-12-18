import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_05: Record<string, TaughtLesson> = {
  "order-ops": {
    "hook": "Hai người đọc cùng một biểu thức: 2 + 3 × 4. Một người được 20 và người kia được 14. Cả hai đều không phạm lỗi số học. Họ không đồng ý về phép tính nào được thực hiện trước và biểu thức bằng văn bản không có giọng điệu để giải quyết.",
    "why": "Một thứ tự phép tính đã được thống nhất cho phép mọi đầu đọc đều nhận được giá trị như nhau. Phép nhân chạy trước phép cộng vì tích đã bằng một lượng. Dấu ngoặc để một bài toán cho biết lượng đó có ý nghĩa gì. Biết được thứ tự và lý do giúp có thể đọc, đánh giá và xây dựng biểu thức một cách đáng tin cậy.",
    "summary": [
      "Bạn có thể giải thích tại sao phép nhân chạy trước phép cộng không?",
      "Bạn có thể làm theo dấu ngoặc đơn, lũy thừa, phép nhân và chia, sau đó là phép cộng và phép trừ không?",
      "Bạn có thể làm việc từ trái sang phải trong một cấp bậc không?",
      "Bạn có thể thêm dấu ngoặc để đạt được giá trị mục tiêu và kiểm tra kết quả không?"
    ],
    "sections": [
      {
        "heading": "Một biểu thức phải có nghĩa là một điều",
        "paragraphs": [
          "Một biểu thức có nhiều phép tính cần có một cách đọc được thống nhất. Thứ tự thực hiện phép tính là thỏa thuận đó. Nếu không có nó, 2 + 3 × 4 có thể được đọc từ trái sang phải là 5 × 4 = 20 hoặc với kết quả đầu tiên là 2 + 12 = 14. Máy tính và bảng tính tuân theo cùng một thứ tự đã thống nhất.",
          "Phép nhân liên kết chặt chẽ hơn vì tích là một lượng. Ba lần bốn là mười hai, được tạo thành từ bốn nhóm ba. Số 2 ở phía trước được cộng vào toàn bộ lượng đó một lần. Đọc từ trái sang phải coi số 3 là số cần cộng trước khi nhân, làm thay đổi biểu thức."
        ],
        "keyTerms": [
          "thứ tự thực hiện phép tính",
          "phép tính",
          "tích"
        ],
        "question": "Giá trị của 2 + 3 × 4 là bao nhiêu?",
        "choices": [
          {
            "text": "14",
            "correct": true,
            "why": "Trước tiên hãy nhân: 3 × 4 = 12, sau đó cộng 2 để được 14."
          },
          {
            "text": "20",
            "correct": false,
            "why": "Điều này thêm 2 + 3 đầu tiên. Phép nhân có trước phép cộng nên 3 × 4 phải chạy trước."
          },
          {
            "text": "24",
            "correct": false,
            "why": "Điều này nhân tất cả các số. Chỉ có 3 và 4 được nhân lên, sau đó thêm 2."
          },
          {
            "text": "9",
            "correct": false,
            "why": "Phép cộng này cộng 2 + 3 rồi cộng 4. Biểu thức chứa dấu nhân."
          }
        ],
        "why": "Tích 3 × 4 là một lượng 12 và 2 được thêm vào nó một lần.",
        "rule": "Một biểu thức có một giá trị được thỏa thuận: thực hiện phép nhân trước phép cộng vì tích là một lượng duy nhất.",
        "formula": {
          "notation": "2 + 3 × 4\n= 2 + 12\n= 14\n(2 + 3) × 4 = 20",
          "meaning": "Phép nhân được thực hiện đầu tiên. Dấu ngoặc sẽ thay đổi phần nào được coi là một lượng.",
          "example": "Đối với 4 + 3 × 5, nhân 3 × 5 = 15 rồi cộng 4 để được 19. Trong ngoặc, (4 + 3) × 5 = 35."
        },
        "quickGo": {
          "prompt": "5 + 2 × 6 là bao nhiêu?",
          "choices": [
            {
              "text": "17",
              "correct": true,
              "why": "Nhân 2 × 6 = 12 trước, sau đó cộng 5 để được 17."
            },
            {
              "text": "42",
              "correct": false,
              "why": "Điều này cộng 5 + 2 = 7 trước rồi nhân với 6. Phép nhân phải đến trước."
            },
            {
              "text": "30",
              "correct": false,
              "why": "Số này nhân với 5 × 6 và bỏ qua 2. Tích là 2 × 6 = 12, sau đó cộng 5."
            },
            {
              "text": "12",
              "correct": false,
              "why": "Điều này tính ra 2 × 6 nhưng quên thêm 5."
            }
          ],
          "why": "Nhân 2 × 6 = 12 trước, sau đó cộng 5 để được 17."
        }
      },
      {
        "heading": "Dấu ngoặc, lũy thừa, rồi nhân và chia",
        "paragraphs": [
          "Thứ tự là: dấu ngoặc trước, sau đó là lũy thừa (còn gọi là chỉ số), sau đó là phép nhân và chia, sau đó là phép cộng và phép trừ. Trước tiên hãy làm việc bên trong dấu ngoặc trong cùng. Phép nhân và phép chia có cùng thứ hạng nên khi cả hai đều xuất hiện, hãy thực hiện từ trái sang phải. Phép cộng và phép trừ cũng chia sẻ thứ hạng và thực hiện từ trái sang phải.",
          "lũy thừa là một cách ngắn gọn để viết phép nhân lặp đi lặp lại. Trong 2³, cơ số là 2 và số mũ 3 có nghĩa là 2 × 2 × 2 = 8. Tính lũy thừa trước khi nhân kết quả với bất kỳ giá trị nào xung quanh nó. Phép chia và phép nhân có cùng cấp bậc nên 12 ÷ 3 × 2 = 4 × 2 = 8 chứ không phải 2; phép chia chỉ áp dụng cho số ngay sau nó."
        ],
        "keyTerms": [
          "dấu ngoặc",
          "lũy thừa",
          "cơ số",
          "từ trái sang phải"
        ],
        "question": "3 + 2³ × 2 là bao nhiêu?",
        "choices": [
          {
            "text": "19",
            "correct": true,
            "why": "Công suất 2³ = 8. Khi đó 8 × 2 = 16 và 3 + 16 = 19."
          },
          {
            "text": "22",
            "correct": false,
            "why": "Điều này cộng 3 + 8 = 11 trước rồi nhân đôi. Phép nhân có trước phép cộng."
          },
          {
            "text": "16",
            "correct": false,
            "why": "Điều này tính ra 2³ × 2 = 16 nhưng bỏ đi 3."
          },
          {
            "text": "11",
            "correct": false,
            "why": "Điều này tính ra 3 + 2³ = 11 nhưng không nhân với 2 ở cuối."
          }
        ],
        "why": "Thực hiện lũy thừa trước, sau đó là nhân, sau đó là cộng.",
        "rule": "Thực hiện các phép tính trong ngoặc, lũy thừa, nhân và chia, sau đó cộng và trừ, chỉ sử dụng từ trái sang phải cho các phép tính có cùng hạng.",
        "formula": {
          "notation": "3 + 2³ × 2\n= 3 + 8 × 2\n= 3 + 16\n= 19\n36 ÷ (2 + 4) × 3 = 36 6 × 3 = 6 × 3 = 18",
          "meaning": "Công suất được đánh giá trước phép nhân và dấu ngoặc được đánh giá trước phép chia. Các phép tính có thứ hạng bằng nhau chạy từ trái sang phải.",
          "example": "Bên trong 36 ÷ (2 + 4) × 3, dấu ngoặc là 6. Khi đó 36 ÷ 6 = 6 và 6 × 3 = 18."
        },
        "quickGo": {
          "prompt": "Tính 20 ÷ 5 × 2.",
          "choices": [
            {
              "text": "8",
              "correct": true,
              "why": "Phép chia và phép nhân có hạng bằng nhau nên tính từ trái qua phải: 20 ÷ 5 = 4, sau đó 4 × 2 = 8."
            },
            {
              "text": "2",
              "correct": false,
              "why": "Điều này nhân 5 × 2 đầu tiên. Phép chia và phép nhân có cùng thứ hạng nên hãy chia trước từ bên trái."
            },
            {
              "text": "4",
              "correct": false,
              "why": "Điều này chia 20 cho 5 và dừng lại. Biểu thức vẫn có × 2 để áp dụng."
            },
            {
              "text": "40",
              "correct": false,
              "why": "Số này nhân với 2 trước khi chia cho 5. Từ trái sang phải yêu cầu phép chia trước."
            }
          ],
          "why": "Phép chia và phép nhân có hạng bằng nhau nên tính từ trái qua phải: 20 ÷ 5 = 4, sau đó 4 × 2 = 8."
        }
      },
      {
        "heading": "Bạn có thể thêm dấu ngoặc, không chỉ tuân theo chúng",
        "paragraphs": [
          "Có thể thêm dấu ngoặc để cho biết phần nào của biểu thức là một lượng. Những số giống nhau có thể cho các giá trị khác nhau với cách nhóm khác nhau: 3 + 4 × 5 = 23, trong khi (3 + 4) × 5 = 35. Dấu ngoặc đơn là công cụ để thể hiện cách nhóm mà bạn muốn nói, chứ không chỉ là một quy tắc cần tuân theo.",
          "Để chọn vị trí đặt dấu ngoặc, hãy làm ngược lại từ giá trị đích. Trong 8 + 2 × 5, giá trị không được đóng ngoặc là 18. Để đạt 50, phép cộng phải được nhóm trước: (8 + 2) × 5. Sau khi viết dấu ngoặc, hãy thay thế các số trở lại để kiểm tra xem giá trị đó có phải là giá trị bạn muốn hay không."
        ],
        "keyTerms": [
          "dấu ngoặc",
          "thay",
          "nhóm"
        ],
        "question": "Dấu ngoặc phải đi đâu để 3 + 4 × 5 bằng 35?",
        "choices": [
          {
            "text": "(3 + 4) × 5",
            "correct": true,
            "why": "Dấu ngoặc tạo thành 7 và 7 × 5 = 35."
          },
          {
            "text": "3 + (4 × 5)",
            "correct": false,
            "why": "Điều này đóng dấu phép nhân, vốn đã xảy ra đầu tiên, vì vậy giá trị vẫn là 23."
          },
          {
            "text": "(3 + 4 × 5)",
            "correct": false,
            "why": "Việc gói toàn bộ biểu thức sẽ không thêm nhóm mới. Phép nhân vẫn chạy trước và giá trị là 23."
          },
          {
            "text": "Không cần dấu ngoặc",
            "correct": false,
            "why": "Không có dấu ngoặc, 4 × 5 chạy đầu tiên và giá trị là 23, không phải 35."
          }
        ],
        "why": "Nhóm 3 + 4 trước tiên sẽ là 7 và nhân với 5 sẽ được mục tiêu là 35.",
        "rule": "Dấu ngoặc đặt phần nào của biểu thức là một lượng và tính toán ngược lại từ mục tiêu sẽ hiển thị vị trí của chúng.",
        "formula": {
          "notation": "3 + 4 × 5 = 23\n(3 + 4) × 5 = 7 × 5 = 35\n6 + 2 × 3 = 12\n(6 + 2) × 3 = 8 × 3 = 24",
          "meaning": "Di chuyển dấu ngoặc sẽ thay đổi nhóm mà không thay đổi số. Phần được nhóm được đánh giá đầu tiên.",
          "example": "Các số 6, 2 và 3 là 12 không có dấu ngoặc và 24 có dấu ngoặc xung quanh phép cộng. Các con số không thay đổi; nhóm đã làm."
        },
        "quickGo": {
          "prompt": "Chèn dấu ngoặc sao cho 8 + 2 × 5 bằng 50.",
          "choices": [
            {
              "text": "(8 + 2) × 5",
              "correct": true,
              "why": "Dấu ngoặc tạo thành 10 và 10 × 5 = 50."
            },
            {
              "text": "8 + (2 × 5)",
              "correct": false,
              "why": "Điều này đóng dấu phép nhân, đã chạy đầu tiên. Giá trị vẫn là 18."
            },
            {
              "text": "(8 + 2 × 5)",
              "correct": false,
              "why": "Đặt khung toàn bộ biểu thức không thay đổi gì cả. Phép nhân vẫn chạy trước, cho kết quả 18."
            },
            {
              "text": "Không cần dấu ngoặc",
              "correct": false,
              "why": "Không có dấu ngoặc thì giá trị là 8 + 10 = 18, không phải 50."
            }
          ],
          "why": "Dấu ngoặc tạo thành 10 và 10 × 5 = 50."
        }
      }
    ]
  },
  "indices-intro": {
    "hook": "Một tờ giấy dày khoảng 0,1 mm. Gấp nó làm đôi mười lần. Liệu ngăn xếp có dày 10 × 2 = 20 lớp hay nhiều hơn không?",
    "why": "Chỉ mục là cách viết tắt của phép nhân lặp lại, không phải là một thao tác mới. Quy tắc lũy thừa tuân theo việc đếm các bản sao của cùng một cơ số và chúng mở rộng đến các số mũ 0, âm và phân số.",
    "summary": [
      "Bạn có thể giải thích một số mũ dưới dạng số lượng các yếu tố lặp lại và đánh giá sức mạnh không?",
      "Bạn có thể sử dụng các quy tắc nhân, chia và lũy thừa cho cùng một cơ số và cho biết tại sao chúng có tác dụng không?",
      "Bạn có thể giải thích tại sao a⁰ = 1 và tại sao số mũ âm lại cho tỉ lệ nghịch đảo không?",
      "Bạn có thể tính số mũ phân số dưới dạng nghiệm và lũy thừa không?",
      "Bạn có thể phát hiện ra lũy thừa bị đặt sai chỗ hoặc luật áp dụng sai và kiểm tra bằng cách thay thế không?"
    ],
    "sections": [
      {
        "heading": "Chỉ mục đếm số bản sao. Nó không nhân lên.",
        "paragraphs": [
          "Ký hiệu aⁿ có nghĩa là n bản sao của a nhân với nhau. Trong a⁵ = a × a × a × a × a, a là cơ số, số được nhân và 5 là số mũ, còn gọi là số mũ. Chỉ mục đếm số bản sao; nó không phải là một số nhân, nên 3⁴ = 3 × 3 × 3 × 3 = 81, không phải 3 × 4 = 12.",
          "Quyền hạn tăng nhanh: 2¹⁰ = 1024, không phải 20 và việc nhân đôi số mũ sẽ bình phương giá trị. Ký hiệu xuất hiện theo các đơn vị như 5² = 25 cm² cho diện tích và 5³ = 125 cm³ cho thể tích. Trong đại số, x · x · x = x³. Hệ số là số nhân với phần chữ cái, vì vậy 2x³ có nghĩa là 2 × x³, trong khi (2x)³ = 8x³ vì dấu ngoặc bao gồm số 2 ở lũy thừa."
        ],
        "keyTerms": [
          "cơ số",
          "số mũ",
          "hệ số"
        ],
        "question": "3⁴ là gì?",
        "choices": [
          {
            "text": "81",
            "correct": true,
            "why": "3⁴ = 3 × 3 × 3 × 3 = 81. Số mũ đếm bốn bản sao của cơ sở 3."
          },
          {
            "text": "12",
            "correct": false,
            "why": "Điều này nhân cơ số với số mũ: 3 × 4. Chỉ mục đếm số bản sao, vì vậy câu trả lời là 81."
          },
          {
            "text": "64",
            "correct": false,
            "why": "64 là 4³, không phải 3⁴. Cơ sở là 3 và số mũ là 4."
          },
          {
            "text": "27",
            "correct": false,
            "why": "27 là 3³, ít hơn một bản sao của 3. 3⁴ cần bốn bản sao, cho ra 81."
          }
        ],
        "why": "3⁴ có nghĩa là bốn bản sao của 3 nhân và 3 × 3 × 3 × 3 = 81.",
        "rule": "Một chỉ mục đếm xem có bao nhiêu bản sao của cơ sở được nhân với nhau chứ không phải cơ sở được nhân với bao nhiêu.",
        "formula": {
          "notation": "3⁴ = 3 × 3 × 3 × 3 = 81\n2x³ = 2 × x³\n(2x)³ = 2³ × x³ = 8x³\n5² = 25 cm² và 5³ = 125 cm³",
          "meaning": "Số tăng lên đếm số bản sao của cơ sở. Một hệ số bên ngoài công suất sẽ nhân công suất; một dấu ngoặc đặt hệ số bên trong lũy ​​thừa.",
          "example": "Với x = 2, 2x³ = 2 × 8 = 16, trong khi (2x)³ = 4³ = 64. Dấu ngoặc thay đổi số nào được lập phương."
        },
        "quickGo": {
          "prompt": "2⁵ là gì?",
          "choices": [
            {
              "text": "32",
              "correct": true,
              "why": "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, năm bản sao của 2 nhân."
            },
            {
              "text": "10",
              "correct": false,
              "why": "Điều này nhân 2 với 5. Chỉ mục đếm năm bản sao của 2, cho kết quả 32."
            },
            {
              "text": "25",
              "correct": false,
              "why": "25 là 5², không phải 2⁵. Cơ số là 2 và được nhân 5 lần."
            },
            {
              "text": "64",
              "correct": false,
              "why": "64 là 2⁶, sáu bản sao của 2. 2⁵ có năm bản sao, cho ra 32."
            }
          ],
          "why": "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, năm bản sao của 2 nhân."
        }
      },
      {
        "heading": "Nhân thêm số đếm. Phép chia trừ chúng.",
        "paragraphs": [
          "Viết a² × a³ dưới dạng (a × a)(a × a × a) cho thấy năm bản sao của a, do đó a² × a³ = a⁵. Quy tắc lũy thừa cho phép nhân này cộng các số mũ và chỉ áp dụng cho các lũy thừa có cùng cơ số: 2³ × 2² = 2⁵, nhưng 2³ × 3² không thể trở thành một lũy thừa vì các bản sao có các số khác nhau.",
          "Phép chia hủy các bản sao: a⁵ ữa² = a³, do đó aᵐ ữaⁿ = aᵐ⁻ⁿ đối với cơ số khác 0. Các hệ số được xử lý riêng biệt với các lũy thừa: 3a² × 4a³ = 12a⁵ và 8x⁵ ÷ 2x² = 4x³. Lũy thừa của lũy thừa là một quy luật khác: (a²)³ có nghĩa là ba nhóm gồm hai bản sao, vì vậy (aᵐ)ⁿ = aᵐⁿ."
        ],
        "keyTerms": [
          "quy tắc lũy thừa",
          "lũy thừa",
          "cùng cơ số"
        ],
        "question": "a² × a³ là gì?",
        "choices": [
          {
            "text": "một⁵",
            "correct": true,
            "why": "Nhân lũy thừa của cùng một cơ số sẽ cộng các số mũ: 2 + 3 = 5."
          },
          {
            "text": "một⁶",
            "correct": false,
            "why": "Điều này nhân các số mũ. Đó là quy luật lũy thừa của một lũy thừa chứ không phải quy quy tắc nhân."
          },
          {
            "text": "một¹",
            "correct": false,
            "why": "Điều này trừ đi các số mũ, đó là quy quy tắc chia chứ không phải phép nhân."
          },
          {
            "text": "2a⁵",
            "correct": false,
            "why": "Không có hệ số nào xuất hiện trong sản phẩm. a² × a³ chỉ đơn giản là a⁵."
          }
        ],
        "why": "Viết ra các bản sao: hai bản sao theo sau là ba bản sao tạo thành năm bản sao, do đó các số mũ cộng lại.",
        "rule": "Nhân lũy thừa của cùng một cơ số bằng cách cộng các số mũ, chia bằng cách trừ chúng và nâng lũy ​​thừa lên lũy thừa bằng cách nhân các số mũ.",
        "formula": {
          "notation": "a² × a³ = (a × a)(a × a × a) = a⁵\na⁵ -> a² = a³\n(a²)³ = a⁶\n3a² × 4a³ = 12a⁵\n8x⁵ 2x² = 4x³",
          "meaning": "Phép nhân nối các nhóm bản sao, do đó số lượng sẽ cộng lại. Bộ phận hủy bỏ các bản sao, do đó số đếm sẽ bị trừ đi. Sức mạnh của một sức mạnh tạo nên nhiều nhóm, nên số lượng tăng lên gấp bội.",
          "example": "Với a = 2, a² × a³ = 4 × 8 = 32 = 2⁵, không phải 2⁶ = 64. Việc thay thế cho thấy rằng việc cộng các số mũ là đúng cho phép nhân."
        },
        "quickGo": {
          "prompt": "Rút gọn 5⁴ × 5³ thành một lũy thừa.",
          "choices": [
            {
              "text": "5⁷",
              "correct": true,
              "why": "Cơ số 5 giống nhau nên cộng các số mũ: 4 + 3 = 7."
            },
            {
              "text": "5¹²",
              "correct": false,
              "why": "Điều này nhân các số mũ. Phép nhân cộng tổng số bản sao, cho kết quả 5⁷."
            },
            {
              "text": "5¹",
              "correct": false,
              "why": "Điều này trừ các số mũ, quy tắc chia. Phép nhân cho 5⁷."
            },
            {
              "text": "10⁷",
              "correct": false,
              "why": "Cơ số vẫn là 5 khi nhân lũy thừa của 5. Chỉ có số mũ thay đổi."
            }
          ],
          "why": "Cơ số 5 giống nhau nên cộng các số mũ: 4 + 3 = 7."
        }
      },
      {
        "heading": "Các số mũ 0 và âm tiếp tục mô hình.",
        "paragraphs": [
          "Đối với mọi cơ số khác 0, a⁰ = 1. Chia aⁿ cho aⁿ: quy tắc chia cho a⁰, trong khi giá trị bằng chính số chia cho chính nó, bằng 1. Ví dụ: 5³ ÷ 5³ = 125 ÷ 125 = 1, do đó 5⁰ = 1. Số 0 lũy thừa 0 không xác định, vì chia cho 0 không có ý nghĩa.",
          "Số mũ âm có nghĩa là nghịch đảo: a⁻ⁿ = 1/aⁿ đối với cơ số khác 0. Quy tắc chia cho 2² ÷ 2⁵ = 2⁻³, và phép chia tương tự là 4 ữữ 32 = 1/8, do đó 2⁻³ = 1/8. Các lũy thừa giảm dần 32, 16, 8, 4, 2, 1, 1/2, 1/4 hiển thị mỗi hạng tử giảm một nửa. Số mũ âm di chuyển lũy thừa xuống dưới thanh phân số; nó không làm cho giá trị âm."
        ],
        "keyTerms": [
          "không xác định",
          "nghịch đảo",
          "số mũ âm"
        ],
        "question": "2⁻³ là gì?",
        "choices": [
          {
            "text": "1/8",
            "correct": true,
            "why": "Số mũ âm có nghĩa là nghịch đảo: 2⁻³ = 1/2³ = 1/8."
          },
          {
            "text": "−8",
            "correct": false,
            "why": "Số mũ âm ghi lại phép chia chứ không phải dấu âm. 2⁻³ = 1/8."
          },
          {
            "text": "−6",
            "correct": false,
            "why": "Điều này nhân 2 với −3. Số mũ âm có nghĩa là nghịch đảo, vì vậy câu trả lời là 1/8."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Điều này nhân 2 với 3 và bỏ qua số mũ âm. 2⁻³ = 1/8."
          }
        ],
        "why": "Số mũ âm có nghĩa là 1 trên lũy thừa dương: 1/2³ = 1/8.",
        "rule": "Đối với mọi cơ số khác 0, a⁰ = 1 và a⁻ⁿ = 1/aⁿ, do đó số mũ âm có nghĩa là giá trị nghịch đảo chứ không phải là giá trị âm.",
        "formula": {
          "notation": "aⁿ ữaⁿ = a⁰ = 1\n5³ 5³ = 125 125 = 1\n2 ÷ 2⁵ = 2⁻³ = 4 ÷ 32 = 1/8\n2⁻³ = 1/2³ = 1/8",
          "meaning": "Chia các lũy thừa bằng nhau cho số mũ bằng 0, số mũ này phải bằng 1. Tiếp tục phép trừ dưới 0 sẽ cho số mũ âm, nghĩa là nghịch đảo.",
          "example": "Sức mạnh của 2 giảm dần: 32, 16, 8, 4, 2, 1, 1/2, 1/4. Mỗi bước chia cho 2, nên 2⁻¹ = 1/2 và 2⁻² = 1/4; các giá trị vẫn tích cực."
        },
        "quickGo": {
          "prompt": "4⁻² là gì?",
          "choices": [
            {
              "text": "1/16",
              "correct": true,
              "why": "4⁻² = 1/4² = 1/16. Số mũ âm lấy nghịch đảo của bình phương."
            },
            {
              "text": "−16",
              "correct": false,
              "why": "Số mũ này âm nhưng giá trị lại dương: 1/4² = 1/16."
            },
            {
              "text": "−8",
              "correct": false,
              "why": "Điều này nhân 4 với −2. Số mũ âm có nghĩa là nghịch đảo, không phải phép nhân."
            },
            {
              "text": "1/8",
              "correct": false,
              "why": "8 là 2³, không phải 4². 4² = 16, vậy 4⁻² = 1/16."
            }
          ],
          "why": "4⁻² = 1/4² = 1/16. Số mũ âm lấy nghịch đảo của bình phương."
        }
      },
      {
        "heading": "Một số mũ phân số là một căn. Vẫn còn hai cái bẫy.",
        "paragraphs": [
          "Số mũ phân số có nghĩa là căn. Nếu a¹⁄² × a¹⁄² = a¹, thì a¹⁄² nhân với chính nó sẽ cho ra a, do đó a¹⁄² = √a với a ≥ 0. Nói chung aᵐ⁄ⁿ = (ⁿ√a)ᵐ: mẫu số của số mũ phân số cho biết căn số và tử số cho biết lũy thừa. Ví dụ: 16³⁄⁴ = (⁴√16)³ = 2³ = 8 và 27²⁄³ = (³√27)² = 3² = 9. Số mũ phân số không có nghĩa là nhân với phân số.",
          "Vẫn còn hai cái bẫy. Đầu tiên, lũy thừa chỉ thuộc về cơ số của nó: 2x³ có nghĩa là 2 × x³, trong khi (2x)³ = 8x³. Thứ hai, không sử dụng quy tắc nhân trong phép cộng: a² × a³ = a⁵, nhưng a² + a³ không phải là a⁵. Thay thế có nghĩa là đặt một số nhỏ vào vị trí của chữ cái và tính cả hai bên; quy tắc thất bại ở a = 2 không phải là quy tắc."
        ],
        "keyTerms": [
          "căn",
          "số mũ phân số",
          "thay"
        ],
        "question": "16¹⁄2 là gì?",
        "choices": [
          {
            "text": "4",
            "correct": true,
            "why": "Số mũ nửa có nghĩa là căn bậc hai và √16 = 4 vì 4 × 4 = 16."
          },
          {
            "text": "8",
            "correct": false,
            "why": "Nửa này chia đôi 16. Một nửa số mũ có nghĩa là căn bậc hai, không phải một nửa số."
          },
          {
            "text": "256",
            "correct": false,
            "why": "Bình phương này là 16. Việc nâng lên lũy thừa 2 khác với số mũ 1/2; √16 = 4."
          },
          {
            "text": "32",
            "correct": false,
            "why": "Con số này nhân đôi 16. Số mũ 1/2 yêu cầu căn bậc hai là 4."
          }
        ],
        "why": "Số mũ 1/2 có nghĩa là căn bậc hai và 4 × 4 = 16, do đó 16¹⁄² = 4.",
        "rule": "Số mũ phân số lấy căn (mẫu số) và lũy thừa (tử số) và thay thế một số nhỏ sẽ kiểm tra bất kỳ yêu cầu số mũ nào.",
        "formula": {
          "notation": "a¹⁄² = √a\naᵐ⁄ⁿ = (ⁿ√a)ᵐ\n16³⁄⁴ = (⁴√16)³ = 2³ = 8\n272⁄³ = (³√27)2 = 32 = 9",
          "meaning": "Mẫu số của số mũ phân số cho biết căn nào cần lấy và tử số cho biết áp dụng lũy ​​thừa nào. Lấy căn trước sẽ giữ cho số lượng nhỏ.",
          "example": "16³⁄⁴ là 8, không phải 16 × 3/4 = 12. Lấy căn bậc 4 của 16 để được 2, sau đó lập phương 2 để được 8."
        },
        "quickGo": {
          "prompt": "81¹⁄2 là gì?",
          "choices": [
            {
              "text": "9",
              "correct": true,
              "why": "Một nửa số mũ có nghĩa là căn bậc hai và 9 × 9 = 81, do đó 81¹⁄² = 9."
            },
            {
              "text": "40,5",
              "correct": false,
              "why": "Điều này chia đôi 81. Số mũ phân số có nghĩa là căn bậc hai, không nhân với phân số."
            },
            {
              "text": "162",
              "correct": false,
              "why": "Con số này nhân đôi 81. Số mũ 1/2 yêu cầu căn bậc hai là 9."
            },
            {
              "text": "6.561",
              "correct": false,
              "why": "Bình phương này là 81. Số mũ 1/2 lấy căn bậc hai, cho kết quả là 9."
            }
          ],
          "why": "Một nửa số mũ có nghĩa là căn bậc hai và 9 × 9 = 81, do đó 81¹⁄² = 9."
        }
      }
    ]
  }
};
