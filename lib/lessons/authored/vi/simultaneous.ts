import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "simultaneous",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán GCSE, đại số: hệ phương trình bậc nhất hai ẩn, phương pháp cộng, phương pháp thế và biểu diễn hình học",
    "level": "Trung học cơ sở đến GCSE",
    "note": "Phạm vi được trích dẫn dựa trên nội dung môn Toán GCSE đã công bố. Tất cả giải thích, ví dụ, bài tập, đánh giá và phần chuyển đổi giá vé đều là nguyên bản. Không sao chép từ bất kỳ chương trình, sách giáo khoa hay đề thi nào."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Giải thích tại sao một phương trình bậc nhất hai ẩn không thể xác định được một cặp giá trị duy nhất.",
      "evidence": "Người học nêu được x + y = 10 có vô số cặp giá trị, đưa ra ít nhất hai ví dụ và giải thích rằng cần một phương trình thứ hai độc lập để xác định một cặp giá trị cụ thể."
    },
    {
      "statement": "Giải hệ phương trình bằng phương pháp cộng, bao gồm cả các trường hợp cần nhân các vế với một số trước.",
      "evidence": "Người học giải hệ 2x + 3y = 12 và 4x − 3y = 6 bằng cách cộng để khử y, thu được x = 3 và y = 2, rồi kiểm tra lại cả hai phương trình gốc."
    },
    {
      "statement": "Giải hệ phương trình bằng phương pháp thế khi một phương trình đã ở dạng y = ... .",
      "evidence": "Người học thế y = 2x + 1 vào 3x + 2y = 16, giải 7x + 2 = 16 để có x = 2, rồi thế ngược lại để có y = 5."
    },
    {
      "statement": "Giải thích nghiệm theo đồ thị và phân biệt giữa trường hợp có một nghiệm, vô nghiệm hoặc vô số nghiệm.",
      "evidence": "Người học giải thích rằng nghiệm là giao điểm của hai đường thẳng, các đường thẳng song song dẫn đến vô nghiệm, và hai đường thẳng trùng nhau dẫn đến vô số nghiệm."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Giải 2x + 5 = 17, trình bày từng phép toán nghịch đảo.",
        "answer": "Trừ 5 cho cả hai vế để có 2x = 12, sau đó chia cho 2 để có x = 6. Cùng một phép toán được thực hiện trên cả hai vế nên phương trình vẫn cân bằng.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d2",
        "question": "Nếu y = 3x + 2 và x = 4, thì y bằng bao nhiêu?",
        "answer": "Thế 4 vào x: y = 3 × 4 + 2 = 14. Biểu thức cho biết giá trị y trực tiếp sau khi biết x.",
        "targets": [
          "linear-equations"
        ]
      },
      {
        "id": "d3",
        "question": "Hai phương trình độc lập nghĩa là gì?",
        "answer": "Nghĩa là không phương trình nào có thể thu được từ phương trình kia bằng cách biến đổi hoặc nhân các vế. Hai phương trình độc lập cung cấp các thông tin khác nhau, đó là lý do tại sao khi kết hợp lại, chúng có thể xác định được hai ẩn số.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một rạp chiếu phim bán vé người lớn giá £9 và vé trẻ em giá £5. Một buổi tối, có 40 vé được bán ra với tổng doanh thu là £260. Có bao nhiêu vé người lớn và vé trẻ em đã được bán?",
    "why": "Hai điều kiện thường ràng buộc cùng hai đại lượng. Một phương trình bậc nhất hai ẩn có nhiều cặp giá trị, nhưng hai phương trình độc lập có thể xác định được một cặp duy nhất: đồ thị của chúng cắt nhau tại điểm nghiệm, và phương pháp cộng hoặc thế sẽ tìm ra nghiệm đó bằng đại số."
  },
  "explanation": [
    {
      "heading": "Một phương trình là một mối quan hệ, không phải một giá trị",
      "paragraphs": [
        "Một phương trình như x + y = 10 đúng với nhiều cặp giá trị. Các cặp (1, 9), (4, 6) và (10, 0) đều thỏa mãn. Nó xác định một mối quan hệ, không phải một cặp duy nhất. Phương trình thứ hai bổ sung một mối quan hệ khác. Với x − y = 4, chỉ có cặp (7, 3) thỏa mãn cả hai. Các phương trình là độc lập khi phương trình này không thể biến đổi thành phương trình kia. Nếu phương trình thứ hai là 2x + 2y = 20, nó sẽ lặp lại phương trình thứ nhất.",
        "Đồ thị cho thấy có bao nhiêu nghiệm tồn tại. Mỗi phương trình bậc nhất là một đường thẳng. Mọi điểm trên đường thẳng đó là một cặp giá trị phù hợp với nó. Nghiệm nằm trên cả hai đường thẳng, vì vậy đó là giao điểm của chúng. Hai đường thẳng không song song sẽ cắt nhau tại một điểm. Các đường thẳng song song không bao giờ cắt nhau. Hai đường thẳng trùng nhau sẽ cắt nhau tại mọi điểm. Đại số và hình ảnh phải thống nhất với nhau. Khi chúng không thống nhất, một trong hai đã bị sai.",
        "Một nghiệm là một cặp giá trị, không phải hai đáp số riêng biệt. Một cặp chỉ hoàn chỉnh khi cả hai giá trị đều thỏa mãn cả hai phương trình. Kiểm tra một phương trình là chưa đủ. Một cặp có thể nằm trên đường thẳng này nhưng không nằm trên đường thẳng kia. Hãy thay cả hai giá trị vào cả hai phương trình ban đầu. Cả hai đều phải đúng."
      ],
      "taught": {
        "paragraphs": [
          "Một phương trình như x + y = 10 đúng với rất nhiều cặp giá trị: (1, 9), (4, 6) và (10, 0) đều thỏa mãn. Nó xác định một mối quan hệ, chứ không phải một cặp giá trị duy nhất. Phương trình thứ hai bổ sung thêm một mối quan hệ nữa: với x − y = 4, chỉ có cặp (7, 3) thỏa mãn cả hai. Hai phương trình phải thỏa mãn đồng thời được gọi là hệ phương trình; chúng độc lập khi phương trình này không thể biến đổi thành phương trình kia, trong khi 2x + 2y = 20 thực chất chỉ lặp lại phương trình đầu tiên.",
          "Trên đồ thị, mỗi phương trình bậc nhất là một đường thẳng và mọi điểm trên đó là một cặp giá trị thỏa mãn. Nghiệm nằm trên cả hai đường thẳng, nên nó chính là giao điểm của chúng. Hai đường thẳng không song song cắt nhau tại một điểm, hai đường thẳng song song không bao giờ cắt nhau và hai đường thẳng trùng nhau cắt nhau ở mọi điểm. Nghiệm là một cặp giá trị, do đó cả hai giá trị phải được kiểm tra lại trong cả hai phương trình ban đầu."
        ],
        "keyTerms": [
          "hệ phương trình",
          "độc lập",
          "nghiệm"
        ],
        "question": "Phương trình x + y = 10 có bao nhiêu nghiệm khi đứng một mình?",
        "choices": [
          {
            "text": "Vô số cặp giá trị.",
            "correct": true,
            "why": "Bất kỳ cặp nào có tổng bằng 10 đều thỏa mãn, chẳng hạn như (1, 9), (4, 6) và (10, 0), vì vậy có vô số cặp giá trị."
          },
          {
            "text": "Đúng một cặp giá trị.",
            "correct": false,
            "why": "Có nhiều cặp có tổng bằng 10, ví dụ như (1, 9) và (4, 6). Một phương trình đơn lẻ không cố định một cặp duy nhất."
          },
          {
            "text": "Không có nghiệm nào.",
            "correct": false,
            "why": "Các cặp như (1, 9) và (4, 6) thỏa mãn x + y = 10, nên nghiệm vẫn tồn tại."
          },
          {
            "text": "Đúng hai cặp giá trị.",
            "correct": false,
            "why": "Có nhiều hơn hai cặp rất nhiều. Lấy ví dụ (0, 10), (5, 5) và (10, 0) đều thỏa mãn."
          }
        ],
        "why": "Nhiều cặp có tổng bằng 10, chẳng hạn như (1, 9), (4, 6) và (10, 0), nên một phương trình bậc nhất có vô số nghiệm.",
        "rule": "Một phương trình bậc nhất hai ẩn có vô số cặp giá trị; hai phương trình bậc nhất độc lập có thể xác định một cặp giá trị duy nhất.",
        "formula": {
          "notation": "x + y = 10: (1, 9), (4, 6), (10, 0) đều thỏa mãn\nthêm x − y = 4:\ncộng vế: 2x = 14 → x = 7\n7 + y = 10 → y = 3\nkiểm tra: 7 − 3 = 4 ✓",
          "meaning": "Mỗi phương trình bậc nhất là một đường thẳng gồm các cặp giá trị. Việc thêm phương trình độc lập thứ hai sẽ chọn ra điểm duy nhất mà hai đường thẳng gặp nhau.",
          "example": "Các phương trình x + y = 10 và x − y = 4 cho ta (7, 3). Kiểm tra cả hai: 7 + 3 = 10 và 7 − 3 = 4, do đó cặp giá trị này thỏa mãn cả hai mối quan hệ."
        },
        "quickGo": {
          "prompt": "Phương trình 2x + 2y = 20 có bao nhiêu nghiệm khi đứng một mình?",
          "choices": [
            {
              "text": "Vô số cặp giá trị.",
              "correct": true,
              "why": "Chia cho 2 ta được x + y = 10, nên bất kỳ cặp nào có tổng bằng 10 đều thỏa mãn, chẳng hạn như (0, 10) hoặc (5, 5)."
            },
            {
              "text": "Đúng một cặp giá trị.",
              "correct": false,
              "why": "Nhiều cặp thỏa mãn, ví dụ như (0, 10) và (5, 5). Một phương trình cho ra một mối quan hệ, chứ không phải một cặp duy nhất."
            },
            {
              "text": "Không có nghiệm nào.",
              "correct": false,
              "why": "Các cặp như (0, 10) thỏa mãn 2x + 2y = 20, nên nghiệm vẫn tồn tại."
            },
            {
              "text": "Đúng hai cặp giá trị.",
              "correct": false,
              "why": "Có vô số cặp giá trị, bởi vì 2x + 2y = 20 chính là phương trình x + y = 10."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Phương pháp cộng đại số loại bỏ một ẩn bằng cách kết hợp các phương trình",
      "paragraphs": [
        "Cộng cùng một lượng vào hai vế sẽ giữ cho phương trình luôn đúng. Hai phương trình đúng có thể được cộng vế theo vế. Kết quả thu được là một phương trình đúng khác. Khi một ẩn có hệ số đối nhau, nó sẽ bị triệt tiêu. Hãy lấy 2x + 3y = 12 và 4x − 3y = 6. Cộng lại ta được 6x = 18, vậy x = 3. Các hạng tử chứa y đã biến mất vì +3y và −3y triệt tiêu nhau bằng không.",
        "Khi đã biết một ẩn, hãy thế giá trị đó vào một trong hai phương trình ban đầu. Thay x = 3 vào 2x + 3y = 12. Ta có 6 + 3y = 12. Vậy 3y = 6 và y = 2. Kiểm tra lại với phương trình kia: 12 − 6 = 6, điều này đúng. Cặp số (3, 2) thỏa mãn cả hai phương trình, nên đó là nghiệm của hệ.",
        "Nếu các hệ số không khớp nhau, hãy nhân một hoặc cả hai phương trình với một số thích hợp. Lấy 3x + 2y = 16 và x + y = 6. Nhân phương trình thứ hai với 2 ta được 2x + 2y = 12. Trừ phương trình này cho phương trình đầu tiên ta được x = 4. Thế ngược lại vào phương trình ta tìm được y = 2. Lưu ý phải nhân cả phương trình, không chỉ nhân một hạng tử."
      ],
      "taught": {
        "paragraphs": [
          "Việc cộng các lượng bằng nhau vào cả hai vế giữ cho phương trình không đổi, và hai phương trình đúng có thể được cộng từng vế. Khi một ẩn số có hệ số bằng nhau và đối nhau, nó sẽ triệt tiêu: 2x + 3y = 12 cộng 4x − 3y = 6 cho ta 6x = 18, nên x = 3. Thay x = 3 vào một trong hai phương trình: 6 + 3y = 12 cho ta 3y = 6 và y = 2. Kiểm tra (3, 2) trong phương trình thứ hai: 12 − 6 = 6.",
          "Nếu các hệ số không khớp nhau, hãy sử dụng phương pháp cộng đại số sau khi nhân cả hai vế của một hoặc cả hai phương trình. Với 3x + 2y = 16 và x + y = 6, nhân đôi phương trình thứ hai cho ta 2x + 2y = 12; trừ phương trình này vào phương trình đầu cho ta x = 4, sau đó thay ngược lại cho ta y = 2. Hãy nhân cả phương trình, không chỉ một hạng tử."
        ],
        "keyTerms": [
          "triệt tiêu",
          "hệ số",
          "thay"
        ],
        "question": "Giải hệ phương trình 2x + 3y = 12 và 4x − 3y = 6.",
        "choices": [
          {
            "text": "x = 3, y = 2",
            "correct": true,
            "why": "Cộng hai phương trình cho 6x = 18, nên x = 3. Thay vào phương trình cho 6 + 3y = 12, nên y = 2."
          },
          {
            "text": "x = 2, y = 3",
            "correct": false,
            "why": "Các giá trị này bị đổi chỗ. Cộng hai phương trình cho 6x = 18, nên x = 3, sau đó y = 2."
          },
          {
            "text": "x = 3, y = 6",
            "correct": false,
            "why": "Kết quả này quên chia 6 cho 3. Từ 6 + 3y = 12, 3y = 6 cho y = 2."
          },
          {
            "text": "x = 2, y = 2",
            "correct": false,
            "why": "Cộng hai phương trình cho 6x = 18, không phải 12, nên x = 3. Sau đó y = 2, ta được (3, 2)."
          }
        ],
        "why": "Cộng các phương trình triệt tiêu 3y: 6x = 18, nên x = 3. Sau đó 6 + 3y = 12 cho y = 2.",
        "rule": "Để khử một ẩn số, hãy cộng các phương trình khi hệ số của ẩn đó bằng nhau và đối nhau, trừ chúng khi các hệ số bằng nhau, và nhân tỉ lệ phương trình trước khi các hệ số khác nhau.",
        "formula": {
          "notation": "2x + 3y = 12\n4x − 3y = 6\ncộng: 6x = 18 → x = 3\nthay vào: 6 + 3y = 12 → 3y = 6 → y = 2\nkiểm tra: 4(3) − 3(2) = 6 ✓",
          "meaning": "Cộng hoặc trừ hai phương trình để loại bỏ một ẩn số. Thay ngược vào một phương trình ban đầu để tìm giá trị còn lại.",
          "example": "Với 3x + 2y = 16 và x + y = 6, nhân đôi phương trình thứ hai cho 2x + 2y = 12. Trừ vào phương trình đầu còn x = 4, sau đó 4 + y = 6 cho y = 2."
        },
        "quickGo": {
          "prompt": "Giải hệ phương trình 2x + 3y = 19 và 4x − 3y = 11.",
          "choices": [
            {
              "text": "x = 5, y = 3",
              "correct": true,
              "why": "Cộng hai phương trình triệt tiêu 3y: 6x = 30, nên x = 5. Sau đó 10 + 3y = 19 cho 3y = 9, nên y = 3."
            },
            {
              "text": "x = 3, y = 5",
              "correct": false,
              "why": "Kiểm tra cả hai phương trình: 2(3) + 3(5) = 21, không phải 19. Cộng hai phương trình cho x = 5, sau đó y = 3."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Với x = 5, 10 + 3y = 19 cho 3y = 9, nên y = 3, không phải 2."
            },
            {
              "text": "x = 6, y = 3",
              "correct": false,
              "why": "Cộng hai phương trình cho 6x = 30, nên x = 5, không phải 6. Sau đó y = 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Phương pháp thế dùng một phương trình để biểu thị một ẩn",
      "paragraphs": [
        "Khi một phương trình có dạng y = ..., phương pháp thế thường nhanh hơn. Xét y = 2x + 1 và 3x + 2y = 16. Thay y trong phương trình thứ hai bằng 2x + 1. Ta được 3x + 2(2x + 1) = 16. Khai triển: 3x + 4x + 2 = 16. Vậy 7x = 14 và x = 2. Sau đó y = 2 × 2 + 1 = 5. Cặp giá trị (2, 5) thỏa mãn cả hai phương trình.",
        "Hãy xem biểu thức được thế là một đại lượng. Viết 2(2x + 1) thành 4x + 1 sẽ bỏ mất tích 1 × 2. Điều đó làm thay đổi phương trình và kết quả. Dấu ngoặc giúp giữ nguyên biểu thức khi di chuyển. Hãy khai triển cẩn thận sau khi thế. Bước đó bảo vệ nghiệm của bạn.",
        "Phương pháp thế cũng hiệu quả khi không có phương trình nào bắt đầu bằng y = .... Hãy biến đổi một phương trình để đưa x hoặc y về làm chủ ngữ. Công việc đó tương tự như giải phương trình một ẩn. Hãy chọn ẩn có hệ số là 1 hoặc −1 nếu có thể. Khi đó bạn sẽ tránh được phân số. Phương pháp này có cùng ý tưởng với phương pháp cộng đại số. Mỗi cách đều rút gọn hệ hai ẩn về một ẩn duy nhất."
      ],
      "taught": {
        "paragraphs": [
          "Khi một phương trình có dạng y = ..., phương pháp thế thường nhanh hơn. Đối với y = 2x + 1 và 3x + 2y = 16, hãy thay y trong phương trình thứ hai bằng 2x + 1: 3x + 2(2x + 1) = 16. Khai triển ta được 3x + 4x + 2 = 16, vì vậy 7x = 14 và x = 2; sau đó y = 2 × 2 + 1 = 5, cho ta cặp số (2, 5).",
          "Coi biểu thức được thế là một đại lượng và giữ nguyên dấu ngoặc, vì nếu viết 2(2x + 1) thành 4x + 1 thì sẽ làm mất việc nhân đôi số 1. Phương pháp thế cũng hiệu quả khi không có phương trình nào bắt đầu bằng y = ...: hãy biến đổi một phương trình để x hoặc y trở thành biến chính, chọn hệ số là 1 hoặc −1 để tránh phân số. Mỗi phương pháp đều quy cặp phương trình về một phương trình với một ẩn số."
        ],
        "keyTerms": [
          "phương pháp thế",
          "biểu thức",
          "biến chính"
        ],
        "question": "Giải hệ phương trình y = 2x + 1 và 3x + 2y = 16.",
        "choices": [
          {
            "text": "x = 2, y = 5",
            "correct": true,
            "why": "Thế vào: 3x + 2(2x + 1) = 16 cho ra 7x + 2 = 16, vì vậy x = 2 và y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 5, y = 2",
            "correct": false,
            "why": "Các giá trị này bị đảo ngược. Phương pháp thế cho kết quả x = 2, và sau đó y = 2(2) + 1 = 5."
          },
          {
            "text": "x = 2, y = 1",
            "correct": false,
            "why": "Cách này chỉ sử dụng +1 trong y = 2x + 1 và quên mất 2x. Với x = 2, y = 4 + 1 = 5."
          },
          {
            "text": "x = 3, y = 7",
            "correct": false,
            "why": "Kiểm tra trong 3x + 2y = 16: 9 + 14 = 23, không phải 16. Phương pháp thế cho kết quả x = 2 và y = 5."
          }
        ],
        "why": "Việc thay thế y cho ra 3x + 2(2x + 1) = 16, vì vậy 7x = 14, x = 2 và y = 5.",
        "rule": "Phương pháp thế thay thế một ẩn số bằng một biểu thức từ phương trình còn lại, quy cặp phương trình về một phương trình bậc nhất một ẩn.",
        "formula": {
          "notation": "y = 2x + 1 và 3x + 2y = 16\n3x + 2(2x + 1) = 16\n3x + 4x + 2 = 16 → 7x = 14 → x = 2\ny = 2(2) + 1 = 5\nkiểm tra: 3(2) + 2(5) = 16 ✓",
          "meaning": "Dấu ngoặc giữ toàn bộ biểu thức đi cùng nhau trong khi nó thay thế y. Khai triển sau đó tạo ra một phương trình một ẩn, và biểu thức bậc nhất cho ta y.",
          "example": "Trong 3x + 2(2x + 1), số 2 nhân với cả hai hạng tử, cho ra 4x + 2 thay vì 4x + 1. Việc kiểm tra trong phương trình thứ hai xác nhận cặp số (2, 5)."
        },
        "quickGo": {
          "prompt": "Giải hệ phương trình 3x + y = 11 và y = x + 3.",
          "choices": [
            {
              "text": "x = 2, y = 5",
              "correct": true,
              "why": "Thay thế y: 3x + (x + 3) = 11, vì vậy 4x = 8 và x = 2. Sau đó y = 2 + 3 = 5."
            },
            {
              "text": "x = 5, y = 2",
              "correct": false,
              "why": "Các giá trị này bị đảo ngược. Phương pháp thế cho kết quả x = 2, sau đó y = 2 + 3 = 5."
            },
            {
              "text": "x = 2, y = 3",
              "correct": false,
              "why": "Cách này sao chép +3 nhưng bỏ quên x trong y = x + 3. Với x = 2, y = 2 + 3 = 5."
            },
            {
              "text": "x = 4, y = 7",
              "correct": false,
              "why": "Kiểm tra 3x + y = 11: 12 + 7 = 19, không phải 11. Phương pháp thế cho kết quả x = 2 và y = 5."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Không có nghiệm và vô số nghiệm cũng là những đáp án thực tế",
      "paragraphs": [
        "Hai đường thẳng có cùng hệ số góc nhưng khác tung độ gốc sẽ không bao giờ cắt nhau. Khi đó, cặp phương trình này không có nghiệm. Đại số thể hiện điều này qua một khẳng định sai, ví dụ như 0 = 5. Đó không phải là lỗi tính toán. Các phương trình đang cho biết rằng không có cặp giá trị nào thỏa mãn cả hai. Đừng cố ép tìm một giá trị x tại thời điểm đó.",
        "Hai phương trình mô tả cùng một đường thẳng sẽ có vô số nghiệm. Nhân x + y = 4 với 2, ta được 2x + 2y = 8. Đó chính là cùng một mối quan hệ. Phương pháp cộng đại số khi đó sẽ cho ra 0 = 0, một khẳng định đúng với mọi điểm. Đáp án chính là toàn bộ đường thẳng đó, không phải chỉ một cặp giá trị. Nhận biết trường hợp này giúp người học tránh việc tự bịa ra đáp án.",
        "Trong một bài toán thực tế, số lượng nghiệm đều mang ý nghĩa. Một điểm giao nhau nghĩa là một điểm hòa vốn. Không có điểm giao nhau nghĩa là hai mô hình chi phí không bao giờ gặp nhau. Vô số nghiệm nghĩa là hai mô tả đó thực chất là một. Hãy chuyển đổi đại số trở lại tình huống thực tế. Một đáp án đơn thuần là “không có nghiệm” có thể trông giống như thất bại trong khi đó chính là đáp án đúng."
      ],
      "taught": {
        "paragraphs": [
          "Hai đường thẳng song song có cùng hệ số góc nhưng khác tung độ gốc sẽ không bao giờ cắt nhau, vì vậy cặp phương trình này không có nghiệm. Phép khử sẽ dẫn đến một mệnh đề sai như 0 = 5, đây không phải là lỗi tính toán: các phương trình cho thấy không có cặp giá trị nào thỏa mãn cả hai. Đừng cố ép tìm một giá trị cho x tại điểm đó.",
          "Hai phương trình trùng nhau mô tả cùng một đường thẳng sẽ có vô số nghiệm: nhân x + y = 4 với 2 ta được 2x + 2y = 8, đây là cùng một mối quan hệ, và phép khử cho kết quả 0 = 0, luôn đúng với mọi điểm trên đường thẳng. Trong thực tế, một điểm cắt là điểm hòa vốn duy nhất, không có điểm cắt nghĩa là hai mô hình chi phí không bao giờ gặp nhau, và vô số điểm cắt nghĩa là hai mô tả này là như nhau."
        ],
        "keyTerms": [
          "đường thẳng song song",
          "vô số nghiệm",
          "trùng nhau"
        ],
        "question": "Điều gì xảy ra khi bạn giải hệ phương trình x + y = 4 và 2x + 2y = 8?",
        "choices": [
          {
            "text": "Vô số nghiệm vì hai phương trình cùng mô tả một đường thẳng.",
            "correct": true,
            "why": "Chia 2x + 2y = 8 cho 2 ta được x + y = 4, vì vậy mọi điểm trên đường thẳng đó đều thỏa mãn cả hai phương trình."
          },
          {
            "text": "Không có nghiệm vì các đường thẳng song song với nhau.",
            "correct": false,
            "why": "Các phương trình này tương đương nhau, không phải song song. Nhân x + y = 4 với 2 sẽ cho chính xác 2x + 2y = 8."
          },
          {
            "text": "Một nghiệm (0, 4).",
            "correct": false,
            "why": "(0, 4) là một nghiệm, nhưng mọi điểm khác trên x + y = 4 cũng là nghiệm, vì vậy có vô số nghiệm."
          },
          {
            "text": "Một nghiệm (1, 3).",
            "correct": false,
            "why": "(1, 3) là một nghiệm, nhưng không phải nghiệm duy nhất. Hai phương trình mô tả cùng một đường thẳng, nên mọi điểm trên đó đều là nghiệm."
          }
        ],
        "why": "Phương trình thứ hai chỉ là phương trình thứ nhất nhân với 2, vì vậy phép khử cho kết quả 0 = 0 và mọi điểm trên đường thẳng đều là nghiệm.",
        "rule": "Các đường thẳng song song cho thấy không có nghiệm, cùng một đường thẳng cho thấy vô số nghiệm, và các đường thẳng cắt nhau tại một điểm cho thấy có đúng một nghiệm.",
        "formula": {
          "notation": "song song, tung độ gốc khác nhau → không có nghiệm; phép khử cho 0 = 5 (sai)\nx + y = 4 và 2x + 2y = 8 → phép khử cho 0 = 0 (luôn đúng) → vô số cặp nghiệm\ncặp đường thẳng cắt nhau 2x + 3y = 12 và 4x − 3y = 6 → một cặp nghiệm (3, 2)",
          "meaning": "Kết quả của phép khử cho biết có bao nhiêu nghiệm: một phương trình sai nghĩa là không có nghiệm, một đẳng thức đúng nghĩa là vô số nghiệm, và một giá trị xác định cho một ẩn nghĩa là có một cặp nghiệm.",
          "example": "Vì 2(x + y = 4) là 2x + 2y = 8, phương trình thứ hai không thêm điều kiện mới nào. Mọi điểm trên x + y = 4 đều là nghiệm."
        },
        "quickGo": {
          "prompt": "Hệ phương trình y = 2x + 1 và y = 2x + 4 có bao nhiêu nghiệm?",
          "choices": [
            {
              "text": "Không có nghiệm, vì hai đường thẳng song song với nhau.",
              "correct": true,
              "why": "Cả hai đường thẳng đều có hệ số góc là 2 nhưng tung độ gốc khác nhau, nên chúng không bao giờ cắt nhau và không có nghiệm."
            },
            {
              "text": "Một nghiệm, vì chúng cắt nhau.",
              "correct": false,
              "why": "Hệ số góc bằng nhau làm cho các đường thẳng song song, nên chúng không bao giờ cắt nhau. Không có nghiệm."
            },
            {
              "text": "Vô số nghiệm, vì hệ số góc trùng nhau.",
              "correct": false,
              "why": "Chỉ riêng hệ số góc trùng nhau là chưa đủ, nó làm cho các đường thẳng song song. Tung độ gốc khác nhau có nghĩa là chúng không bao giờ gặp nhau."
            },
            {
              "text": "Hai nghiệm, vì chúng là các đường thẳng.",
              "correct": false,
              "why": "Hai đường thẳng cắt nhau tối đa tại một điểm; các đường thẳng này song song và không bao giờ gặp nhau, nên không có nghiệm."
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
      "body": "x và y là hai ẩn số không có đơn vị. Cộng 2x + 3y = 12 và 4x − 3y = 6 sẽ khử được y, cho 6x = 18, từ đó x = 3 và y = 2.",
      "notation": "2x + 3y = 12   ·   4x − 3y = 6   ·   cộng: 6x = 18   ·   x = 3, y = 2",
      "caption": "Các số hạng chứa y là +3y và −3y nên chúng khử lẫn nhau. Phương trình mới cho ta x, và thế ngược lại ta được y."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x và y là tọa độ, không đơn vị. Đồ thị biểu diễn mỗi phương trình là đường thẳng; x + y = 10 và x − y = 4 cắt nhau tại (7, 3), nơi cả hai đều đúng.",
      "notation": "x + y = 10 và x − y = 4   ·   giao điểm (7, 3)",
      "caption": "Điểm (7, 3) nằm trên cả hai đường thẳng. Kiểm tra: 7 + 3 = 10 và 7 − 3 = 4. Các đường thẳng song song không có điểm chung. Các đường thẳng trùng nhau có vô số điểm chung."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x và y là hai ẩn số không có đơn vị. Thế y = 2x + 1 vào 3x + 2y = 16 ta được 7x + 2 = 16, từ đó x = 2 và y = 5.",
      "notation": "y = 2x + 1 vào 3x + 2y = 16   →   3x + 2(2x + 1) = 16   →   7x + 2 = 16   →   x = 2, y = 5",
      "caption": "Dấu ngoặc giữ 2x + 1 đi cùng nhau trong quá trình thế. Khai triển nó trước sẽ cho một phương trình theo x."
    },
    {
      "id": "r4",
      "kind": "maths.proof",
      "body": "A, B, C và D là các đại lượng không có đơn vị. Nếu A = B và C = D thì A + C = B + D: cộng các đại lượng bằng nhau vào các đại lượng bằng nhau sẽ giữ cho phương trình luôn đúng.",
      "notation": "nếu A = B và C = D thì A + C = B + D",
      "caption": "Đây là nguyên tắc cân bằng tương tự được dùng trong một phương trình. Các đại lượng bằng nhau được cộng vào các đại lượng bằng nhau nên kết quả vẫn đúng."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Giải hệ phương trình 2x + 3y = 12 và 4x − 3y = 6.",
      "steps": [
        {
          "move": "Cộng hai phương trình lại. 2x + 4x = 6x, và 3y + (−3y) = 0. Vế phải cho ta 12 + 6 = 18. Vậy 6x = 18.",
          "why": "Hệ số của y bằng nhau và đối dấu nhau. Phép cộng làm cho các số hạng chứa y triệt tiêu và để lại một phương trình theo x."
        },
        {
          "move": "Chia cho 6: x = 3.",
          "why": "Phương trình mới chỉ chứa ẩn x. Chia cho hệ số của nó ta tìm được x."
        },
        {
          "move": "Thế x = 3 vào 2x + 3y = 12. 6 + 3y = 12, suy ra 3y = 6 và y = 2.",
          "why": "Khi đã biết một ẩn, bất kỳ phương trình nào cũng trở thành phương trình một ẩn."
        },
        {
          "move": "Kiểm tra (3, 2) vào cả hai phương trình: 2 × 3 + 3 × 2 = 12 và 4 × 3 − 3 × 2 = 6.",
          "why": "Một nghiệm phải thỏa mãn cả hai phương trình ban đầu, chứ không chỉ phương trình được dùng để thế."
        }
      ],
      "answer": "x = 3, y = 2"
    },
    {
      "id": "w2",
      "prompt": "Giải hệ phương trình y = 2x + 1 và 3x + 2y = 16 bằng phương pháp thế.",
      "steps": [
        {
          "move": "Thay y trong 3x + 2y = 16 bằng 2x + 1. Ta được 3x + 2(2x + 1) = 16.",
          "why": "Phương trình đầu tiên biểu diễn y theo x. Điều đó để lại một ẩn trong phương trình thứ hai."
        },
        {
          "move": "Khai triển ngoặc. 3x + 4x + 2 = 16, suy ra 7x + 2 = 16.",
          "why": "Mỗi số hạng bên trong ngoặc được nhân với 2. Bỏ quên số +2 sẽ làm sai phương trình."
        },
        {
          "move": "Trừ 2 và chia cho 7: 7x = 14, suy ra x = 2. Sau đó y = 2 × 2 + 1 = 5.",
          "why": "Phương trình một ẩn cho ta x. Biểu thức của y sau đó cho ta giá trị của nó."
        },
        {
          "move": "Kiểm tra (2, 5) trong 3x + 2y = 16: 6 + 10 = 16.",
          "why": "Phương trình thứ hai được dùng để thế. Kiểm tra lại giúp phát hiện lỗi nhân phá ngoặc."
        }
      ],
      "answer": "x = 2, y = 5"
    },
    {
      "id": "w3",
      "prompt": "Một nhà hát bán được 40 vé. Vé người lớn có giá £9 và vé trẻ em có giá £5. Tổng số tiền thu được là £260. Tính số lượng vé người lớn và vé trẻ em.",
      "steps": [
        {
          "move": "Gọi a là số vé người lớn và c là số vé trẻ em. Viết a + c = 40 và 9a + 5c = 260.",
          "why": "Một phương trình đếm số vé. Phương trình kia tính tiền. Chúng là các sự kiện độc lập về cùng hai đại lượng."
        },
        {
          "move": "Nhân phương trình đầu tiên với 5: 5a + 5c = 200. Trừ nó khỏi phương trình tiền: 4a = 60.",
          "why": "Hệ số c bằng nhau giúp phép trừ loại bỏ được c. Phần còn lại là chênh lệch chi phí cho mỗi vé người lớn."
        },
        {
          "move": "Chia cho 4: a = 15. Sau đó c = 40 − 15 = 25.",
          "why": "Số lượng vé người lớn được tìm trước. Phương trình đếm vé sau đó cho ta số vé trẻ em."
        },
        {
          "move": "Kiểm tra số tiền: 15 × 9 + 25 × 5. Ta có 135 + 125 = 260.",
          "why": "Tổng số tiền xác nhận rằng cả số lượng vé và giá tiền đều đã được sử dụng chính xác."
        }
      ],
      "answer": "15 vé người lớn và 25 vé trẻ em"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Cộng hai phương trình lại luôn luôn khử được một ẩn.",
      "whyItFails": "Phép cộng chỉ khử được một ẩn khi các hệ số của nó bằng nhau và đối dấu. Lấy ví dụ 2x + 3y = 12 và 4x + 3y = 18. Cộng lại ta được 6x + 6y = 30, phương trình này vẫn chứa cả hai ẩn. Phép trừ mới khử được y vì các hệ số bằng nhau và có cùng dấu. Hãy chọn phép toán dựa vào các hệ số.",
      "correction": "So sánh các hệ số của một ẩn. Dấu đối nhau thì cộng. Dấu giống nhau thì trừ. Nếu không phải cả hai trường hợp trên, hãy nhân với một số trước để làm cho chúng khớp nhau.",
      "contrast": {
        "wrong": "luôn cộng các phương trình để khử một biến",
        "right": "cộng khi hệ số đối nhau, trừ khi hệ số bằng nhau; nếu không thì nhân tỉ lệ trước"
      }
    },
    {
      "id": "m2",
      "belief": "Khi đã tìm được x, giá trị y nào cũng được.",
      "whyItFails": "Đáp án là một cặp số và cả hai giá trị phải thỏa mãn cả hai phương trình. Thay x = 3 vào 2x + 3y = 12. Khi đó 6 + 3y = 12, vậy y bắt buộc phải bằng 2. Nếu chọn y = 0 thì ta được 6 chứ không phải 12. Một cặp số chỉ là nghiệm khi cả hai giá trị đều đúng.",
      "correction": "Thay giá trị đã biết vào một phương trình ban đầu. Giải tìm ẩn còn lại. Sau đó kiểm tra lại cặp giá trị trong phương trình kia.",
      "contrast": {
        "wrong": "x = 3 nên chọn y nào cũng đúng",
        "right": "x = 3 bắt buộc y = 2 trong phương trình 2x + 3y = 12"
      }
    },
    {
      "id": "m3",
      "belief": "Hai phương trình luôn luôn có đúng một nghiệm.",
      "whyItFails": "Hai đường thẳng có thể song song. Khi đó chúng không bao giờ cắt nhau và không có nghiệm nào cả. Chúng cũng có thể là cùng một đường thẳng. Khi đó mọi điểm trên đường thẳng đó đều là nghiệm. x + y = 4 và 2x + 2y = 8 thực chất là một mối quan hệ. Do đó có vô số cặp nghiệm. Số lượng nghiệm thuộc về cặp phương trình đó.",
      "correction": "So sánh hệ số góc và tung độ gốc, hoặc đọc kết quả từ quá trình khử. Một phát biểu sai có nghĩa là vô nghiệm. Một phát biểu luôn đúng có nghĩa là có vô số nghiệm.",
      "contrast": {
        "wrong": "mọi hệ phương trình bậc nhất đều có một nghiệm",
        "right": "đường thẳng song song cho ta vô nghiệm, đường thẳng trùng nhau cho ta vô số nghiệm, và đường thẳng cắt nhau cho ta một nghiệm"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Giải hệ phương trình x + y = 10 và x − y = 4.",
      "hint": "Cộng hai phương trình lại. Các số hạng chứa y đối nhau nên chúng sẽ triệt tiêu. Sau đó thế giá trị x vào một trong hai phương trình.",
      "answer": "x = 7, y = 3",
      "feedback": {
        "correct": "Cộng lại ta được 2x = 14, suy ra x = 7. Thế vào ta được y = 3. Cặp giá trị này thỏa mãn cả hai phương trình.",
        "incorrect": "Phép cộng khử được y vì +y và −y triệt tiêu nhau. 2x = 14, suy ra x = 7. Sau đó thay vào 7 + y = 10 ta tìm được y = 3."
      }
    },
    {
      "id": "p2",
      "prompt": "Giải hệ phương trình 3x + y = 11 và y = x + 3.",
      "hint": "Thế x + 3 thay cho y vào phương trình đầu tiên. Khai triển cẩn thận, sau đó giải tìm x.",
      "answer": "x = 2, y = 5",
      "feedback": {
        "correct": "Phép thế cho ta 3x + x + 3 = 11, suy ra 4x = 8 và x = 2. Sau đó y = 2 + 3 = 5. Kiểm tra 6 + 5 = 11 thỏa mãn phương trình đầu tiên.",
        "incorrect": "Thay y bằng cả biểu thức x + 3. 3x + (x + 3) = 11, suy ra 4x + 3 = 11 và x = 2. Sau đó y = 5."
      }
    },
    {
      "id": "p3",
      "prompt": "Giải hệ phương trình 2x + 3y = 16 và x + y = 6.",
      "hint": "Nhân phương trình thứ hai với 2 để hệ số của x khớp nhau. Sau đó trừ hai phương trình.",
      "answer": "x = 2, y = 4",
      "feedback": {
        "correct": "Nhân phương trình x + y = 6 với 2 ta được 2x + 2y = 12. Trừ phương trình này khỏi 2x + 3y = 16 ta còn lại y = 4. Khi đó x + 4 = 6, suy ra x = 2. Kiểm tra: 4 + 12 = 16.",
        "incorrect": "Nhân tỉ lệ cả phương trình thứ hai: 2x + 2y = 12. Trừ đi từ 2x + 3y = 16 ta được y = 4, rồi suy ra x = 2. Cặp nghiệm là (2, 4), không phải (4, 2)."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Giải hệ phương trình x + y = 12 và x − y = 2.",
      "modelAnswer": "x = 7, y = 5",
      "marking": [
        "Cộng hai phương trình để khử ẩn y và thu được 2x = 14.",
        "Thay ngược lại x = 7 để thu được y = 5 và kiểm tra lại cả hai phương trình."
      ],
      "check": {
        "accepted": [
          "x = 7, y = 5",
          "x=7,y=5",
          "7,5"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một người học giải hệ phương trình 2x + 3y = 12 và 4x + 3y = 18 bằng cách cộng hai phương trình và thu được 6x + 6y = 30. Hãy giải thích tại sao việc cộng lại không giúp ích gì. Nêu rõ phép tính nào sẽ khử được ẩn y. Giải hệ phương trình đó.",
      "modelAnswer": "Việc cộng không khử được ẩn y vì cả hai phương trình đều có +3y, nên các hệ số của y cộng lại thành +6y thay vì triệt tiêu lẫn nhau. Trừ phương trình thứ nhất cho phương trình thứ hai sẽ khử được ẩn y vì 3y − 3y = 0. Điều đó cho ta 2x = 6, vậy x = 3. Thay vào phương trình 2x + 3y = 12 ta được 6 + 3y = 12, vậy y = 2. Nghiệm là x = 3, y = 2, và nghiệm này thỏa mãn cả hai phương trình. Phép cộng chỉ là phép tính đúng khi các hệ số của ẩn được chọn là hai số đối nhau.",
      "marking": [
        "Giải thích rằng việc cộng các hệ số có cùng dấu tạo ra 6y thay vì khử ẩn y.",
        "Chọn phép trừ và thu được 2x = 6, vậy x = 3.",
        "Thay ngược lại để tìm y = 2 và kiểm tra cả hai phương trình."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Giải hệ phương trình y = x + 2 và 2x + y = 11.",
      "modelAnswer": "x = 3, y = 5",
      "marking": [
        "Thay x + 2 vào vị trí của y để thu được 3x + 2 = 11.",
        "Giải tìm được x = 3 và tìm ra y = 5, sau đó kiểm tra lại cặp nghiệm."
      ],
      "check": {
        "accepted": [
          "x = 3, y = 5",
          "x=3,y=5",
          "3,5"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Đồ thị của các hàm số y = x + 2 và y = 2x − 1 cắt nhau tại điểm (3, 5). Hãy giải thích giao điểm này biểu diễn điều gì. Kiểm tra xem điểm (3, 5) có thỏa mãn cả hai phương trình hay không. Giải thích tại sao hai đường thẳng không song song lại có đúng một giao điểm.",
      "modelAnswer": "Giao điểm là cặp giá trị thỏa mãn đồng thời cả hai phương trình: x = 3 và y = 5 là nghiệm của hệ phương trình. Kiểm tra: 3 + 2 = 5 ở phương trình thứ nhất, và 2 × 3 − 1 = 5 ở phương trình thứ hai. Hai đường thẳng có hệ số góc khác nhau là 1 và 2, nên chúng không song song và bắt buộc phải cắt nhau tại đúng một điểm; sau điểm cắt đó, khoảng cách giữa chúng tăng dần và chúng không bao giờ gặp lại nhau nữa.",
      "marking": [
        "Giải thích giao điểm là nghiệm đồng thời của hệ phương trình, không chỉ là một điểm nằm trên một đường thẳng.",
        "Thay điểm (3, 5) vào cả hai phương trình và chỉ ra 5 = 5 ở mỗi phương trình.",
        "Giải thích rằng các hệ số góc khác nhau nghĩa là hai đường thẳng không song song, chúng cắt nhau đúng một lần."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một trung tâm giải trí bán được 120 lượt vé trong một tháng. Một vé người lớn có giá £6 và một vé trẻ em có giá £3.50. Tổng doanh thu là £570. Hãy tìm số lượng vé người lớn và vé trẻ em đã bán. Sau đó, hãy giải thích nghiệm này sẽ biểu diễn điều gì nếu tổng doanh thu là £600, và giải trường hợp đó nếu nó có nghiệm.",
      "whyItTransfers": "Người học phải lập một phương trình về số lượng và một phương trình về tiền, chọn một thừa số nhân thích hợp để khử một ẩn, rồi diễn giải kết quả. Tổng doanh thu thứ hai làm thay đổi vế phải của phương trình tiền tệ, buộc người học phải giải một hệ phương trình mới và so sánh thay vì dùng lại đáp án cũ. Bài toán cũng hỏi xem hệ phương trình mới có khả thi trong thực tế hay không, giúp gắn kết đại số với ngữ cảnh thực tế.",
      "answer": "Gọi a là số vé người lớn và c là số vé trẻ em. Ta có a + c = 120 và 6a + 3.5c = 570. Nhân phương trình thứ nhất với 3.5: 3.5a + 3.5c = 420. Trừ phương trình này khỏi phương trình doanh thu: 2.5a = 150, vậy a = 60. Suy ra c = 60. Kiểm tra: 60 × 6 + 60 × 3.5 = 360 + 210 = 570. Với doanh thu £600, ta có 6a + 3.5c = 600 kết hợp với a + c = 120 cho ra 2.5a = 180, vậy a = 72 và c = 48. Cả hai số lượng đều nguyên và không âm, nên trường hợp £600 là khả thi; số tiền chênh lệch £30 đến từ việc thay thế 12 vé trẻ em bằng 12 vé người lớn, mỗi vé có giá cao hơn £2.50.",
      "marking": [
        "Viết cả hai phương trình và quy đồng/nhân hệ số phương trình số lượng một cách chính xác.",
        "Khử một ẩn để thu được 60 vé người lớn và 60 vé trẻ em với tổng tiền £570.",
        "Lặp lại phương pháp cho trường hợp £600 và thu được 72 vé người lớn và 48 vé trẻ em.",
        "Kiểm tra tổng số và giải thích sự thay đổi như là việc thay thế vé trẻ em bằng vé người lớn."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Giải hệ phương trình x + y = 9 và x − y = 3.",
      "answer": "x = 6, y = 3, vì khi cộng hai phương trình ta được 2x = 12 và khi thay vào ta tìm được y = 3.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tại sao một cặp đường thẳng song song lại không có nghiệm đồng thời?",
      "answer": "Một nghiệm là một điểm nằm trên cả hai đường thẳng. Hai đường thẳng song song không bao giờ gặp nhau, nên không có điểm nào nằm trên cả hai đường thẳng đó, và hệ phương trình không có cặp giá trị chung nào.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Giải hệ phương trình 2x + y = 10 và y = x + 1.",
      "answer": "Thay x + 1 vào vị trí của y: 2x + x + 1 = 10, ta được 3x = 9, suy ra x = 3 và y = 4. Kiểm tra: 6 + 4 = 10.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bạn có thể giải thích tại sao một phương trình bậc nhất hai ẩn không xác định được một cặp giá trị duy nhất không?",
    "Bạn có thể giải các hệ phương trình bằng phương pháp cộng đại số, nhân thêm hệ số cho phương trình khi cần thiết không?",
    "Bạn có thể giải các hệ phương trình bằng phương pháp thế khi y được cho dưới dạng một biểu thức không?",
    "You can interpret a solution as the intersection of two lines?",
    "Bạn có thể phân biệt một nghiệm với trường hợp vô nghiệm hoặc có vô số nghiệm và kiểm tra lại cặp nghiệm trong cả hai phương trình không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Hai phương trình được đọc thành các câu riêng biệt với tên các phép tính được gọi rõ, và nghiệm được đọc như một cặp giá trị thay vì một chuỗi tọa độ."
    },
    {
      "need": "dyslexia",
      "alternative": "Phương pháp khử ẩn được trình bày mỗi bước một dòng, với tên phép tính được ghi rõ giữa các phương trình, giúp dễ dàng nhận biết việc triệt tiêu mà không phải dò qua một khối ký hiệu dày đặc."
    },
    {
      "need": "colour-vision",
      "alternative": "Hai đường thẳng trong biểu diễn đồ họa được phân biệt bằng phương trình và nhãn dán của chúng cũng như bằng phong cách trực quan, và giao điểm được gọi tên trong chú thích."
    },
    {
      "need": "motor",
      "alternative": "Cả hai giá trị đều được nhập từ bàn phím; không cần phải kéo thả đường thẳng hay nhấp chuột vào một điểm giao nhau."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All teaching prose, examples, practice, assessments and the leisure-centre transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for simultaneous equations.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Đội ngũ chương trình giảng dạy OpenMind",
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

export const VIETNAMESE_TITLE = "Hệ phương trình";
