import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "ratio",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán học GCSE, tỷ lệ, tỷ lệ thức và tốc độ thay đổi: ký hiệu tỷ lệ, rút gọn và tỷ lệ tương đương, chia một đại lượng theo tỷ lệ cho trước, và các tỷ lệ trong ngữ cảnh",
    "level": "Từ Giai đoạn 3 đến GCSE Foundation",
    "note": "Phạm vi được trích dẫn dựa trên nội dung môn học đã công bố. Bài học phân biệt rõ phần-với-phần và phần-với-tổng, và coi tỷ lệ là phép so sánh hơn là phân số. Không có văn bản quy định hay sách giáo khoa nào được sao chép lại."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Giải thích tỷ lệ như một phép so sánh các phần, và cho biết toàn bộ là bao nhiêu khi các phần được kết hợp lại.",
      "evidence": "Đối với tỷ lệ 3 : 2, học viên xác định ba phần của loại này và hai phần của loại khác, nêu rõ tổng cộng có năm phần, và viết hai phần chia là 3/5 và 2/5 của tổng thể thay vì 3/2 và 2/3."
    },
    {
      "statement": "Rút gọn một tỷ lệ và lập tỷ lệ tương đương bằng cách nhân hoặc chia mọi phần cho cùng một số khác không.",
      "evidence": "Học viên rút gọn 18 : 24 thành 3 : 4 bằng cách chia cả hai phần cho 6, và giải thích tại sao cộng 1 vào cả hai phần của 3 : 2 lại cho ra 4 : 3, vốn không tương đương."
    },
    {
      "statement": "Chia một đại lượng theo tỷ lệ cho trước, bao gồm tỷ lệ có các phần mang đơn vị khác nhau, và kiểm tra lại để đảm bảo các phần chia tạo lại được tổng thể.",
      "evidence": "Học viên chia £84 theo tỷ lệ 5 : 2 thành £60 và £24, đồng thời chuyển đổi 1.5 m : 50 cm thành 150 : 50 trước khi rút gọn thành 3 : 1."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "fractions",
      "division",
      "multiplication"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Một lớp học có 12 học sinh nữ và 18 học sinh nam. Hỏi học sinh nữ chiếm mấy phần của lớp học?",
        "answer": "12/30, rút gọn thành 2/5. Mẫu số là toàn bộ lớp học, 12 + 18 = 30, không phải số lượng học sinh nam.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d2",
        "question": "Rút gọn 15/20 và cho biết bạn đã chia cả hai phần cho số nào.",
        "answer": "3/4, sau khi chia tử số và mẫu số cho 5. Giá trị được giữ nguyên vì cả hai phần đều được chia cho cùng một số.",
        "targets": [
          "fractions"
        ]
      },
      {
        "id": "d3",
        "question": "84 chia cho 7 bằng bao nhiêu?",
        "answer": "12. Chia theo tỷ lệ sẽ chia đại lượng cho tổng số phần, do đó phép chia này được giả định là biết trước. Nếu học viên chưa nắm vững, hãy sử dụng bài học phép chia để xây dựng lại phương pháp giá trị theo vị trí trước khi tiếp tục.",
        "targets": [
          "division"
        ]
      },
      {
        "id": "d4",
        "question": "5 nhân với 12 bằng bao nhiêu?",
        "answer": "60. Mỗi phần chia là giá trị của một phần nhân với số phần của nó. Nếu học viên chưa nắm vững, hãy tách 12 thành 10 và 2 rồi nhân từng phần với 5.",
        "targets": [
          "multiplication"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một chai nước cốt trái cây ghi tỷ lệ một phần nước cốt với bốn phần nước. Nếu bạn hiểu đó là một phần tư nước cốt, thì đồ uống sẽ đậm đặc hơn hay loãng hơn so với dự định?",
    "why": "Tỷ lệ so sánh một phần với một phần khác, trong khi phân số so sánh một phần với toàn bộ. Việc cộng các phần lại trước sẽ cho biết toàn bộ, và mô hình tương tự cũng được dùng để rút gọn, chia và đổi đơn vị."
  },
  "explanation": [
    {
      "heading": "Tỉ số so sánh phần này với phần kia",
      "paragraphs": [
        "Tỉ số đặt hai số lượng cạnh nhau, ví dụ như 3 : 2. Nó cho biết có ba phần thuộc loại này và hai phần thuộc loại kia. Dấu hai chấm đơn giản chỉ là đang so sánh các số lượng với nhau. Nó không có nghĩa là chia, và cũng không có nghĩa là phân số. Tỉ số đếm xem có bao nhiêu phần của mỗi loại. Nó không cho biết độ lớn của từng phần là bao nhiêu. Vì vậy, 3 : 2, 6 : 4 và 30 : 20 đều mô tả cùng một hỗn hợp. Mỗi phiên bản đều có chung một tỉ lệ là ba phần so với hai phần. Một chai nước ép cô đặc có thể ghi tỉ lệ là một phần nước ép với bốn phần nước lọc. Đó là một tỉ số, và nó không có nghĩa là một phần tư là nước ép. Nước ép chia sẻ đồ uống với bốn phần nước lọc.",
        "Khi bạn muốn biết tỉ lệ của một phần so với toàn bộ, trước tiên hãy cộng các phần lại với nhau. Một hỗn hợp tỉ lệ 3 : 2 có tổng cộng năm phần. Số lượng đầu tiên chiếm 3/5 hỗn hợp. Số lượng thứ hai chiếm 2/5 hỗn hợp. Viết 3/2 là đang so sánh phần này với phần kia, không phải là tỉ lệ của phần đó so với toàn bộ. Thay vào đó, hãy đặt từng phần trên tổng số phần. Hai phân số cộng lại phải bằng một, vì chúng cùng nhau tạo nên toàn bộ. Kiểm tra: 3/5 + 2/5 = 5/5 = 1. Hãy cộng các phần của mọi tỉ số trước khi bạn viết phân số. Đây là bước mà hầu hết các lỗi sai về tỉ số bắt đầu. Người học thường đặt phần này lên trên phần kia. Sử dụng sai tổng số phần sẽ làm thay đổi mọi kết quả chia sẻ theo sau."
      ],
      "taught": {
        "paragraphs": [
          "Tỉ số đặt hai đại lượng cạnh nhau, ví dụ 3 : 2. Điều này có nghĩa là ba phần của loại này và hai phần của loại kia. Dấu hai chấm so sánh các đại lượng với nhau; nó không có nghĩa là phép chia hay biểu thị phân số. Do đó, 3 : 2, 6 : 4 và 30 : 20 đều chỉ cùng một hỗn hợp.",
          "Để viết tỉ số so với tổng thể, trước tiên hãy cộng các phần lại với nhau. Một hỗn hợp có tỉ số 3 : 2 gồm tổng cộng năm phần, vì vậy đại lượng thứ nhất chiếm 3/5 của tổng thể và đại lượng thứ hai chiếm 2/5. Cách viết 3/2 so sánh phần này với phần kia, chứ không phải với tổng thể. Hai phần này phải cộng lại bằng 1."
        ],
        "keyTerms": [
          "tỉ số",
          "phần",
          "tổng thể"
        ],
        "question": "Một loại đồ uống được pha theo tỉ số 1 : 4 (nước ép : nước lọc). Phân số chỉ lượng nước ép trong đồ uống là bao nhiêu?",
        "choices": [
          {
            "text": "1/5",
            "correct": true,
            "why": "Tỉ số có tổng cộng 1 + 4 = 5 phần, vì vậy nước ép chiếm 1 trong số 5 phần đó: 1/5."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Đây chỉ là so sánh nước ép với nước lọc. Toàn bộ đồ uống bao gồm cả hai phần, nên nước ép chiếm 1/5."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Đây là phần nước lọc. Nước ép chiếm 1 phần trong 5 phần, nên là 1/5."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Hai đại lượng có tỉ số 1 : 4, không bằng nhau. Nước ép chiếm 1/5 đồ uống."
          }
        ],
        "why": "Cộng các phần lại: 1 + 4 = 5. Nước ép là một phần trong năm phần, vì vậy phân số của nó là 1/5.",
        "rule": "Tỉ số so sánh các phần với nhau, vì vậy hãy cộng các phần lại để tìm tổng thể trước khi viết một phần dưới dạng phân số.",
        "formula": {
          "notation": "1 : 4 nước ép : nước lọc\ncác phần = 1 + 4 = 5\nphần nước ép = 1/5\nphần nước lọc = 4/5\nkiểm tra: 1/5 + 4/5 = 1",
          "meaning": "Tỉ số đếm các phần, nên tổng thể là tổng của các phần. Mỗi phần là số lượng phần của nó trên tổng số phần.",
          "example": "Hỗn hợp 3 : 2 có năm phần, nên các phần của nó là 3/5 và 2/5, chứ không phải 3/2 và 2/3. Các phân số đó cộng lại bằng 1."
        },
        "quickGo": {
          "prompt": "Một hỗn hợp sơn sử dụng màu đỏ và màu trắng theo tỉ số 3 : 5. Phân số chỉ lượng sơn màu đỏ trong hỗn hợp là bao nhiêu?",
          "choices": [
            {
              "text": "3/8",
              "correct": true,
              "why": "Hỗn hợp có 3 + 5 = 8 phần, và 3 trong số đó là màu đỏ, nên màu đỏ chiếm 3/8."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Đây chỉ là so sánh màu đỏ với màu trắng. Toàn bộ hỗn hợp có 8 phần, nên màu đỏ chiếm 3/8."
            },
            {
              "text": "5/8",
              "correct": false,
              "why": "Đây là phần màu trắng. Màu đỏ chiếm 3 trong số 8 phần, nên là 3/8."
            },
            {
              "text": "5/3",
              "correct": false,
              "why": "Đây là so sánh màu trắng với màu đỏ và lớn hơn một tổng thể. Màu đỏ chiếm 3/8 hỗn hợp."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Các tỉ số bằng nhau được tạo ra bằng cách nhân mọi phần với cùng một số",
      "paragraphs": [
        "Nhân mọi phần với cùng một số thì phép so sánh vẫn giữ nguyên. Bắt đầu từ 3 : 2, nhân cả hai phần với bốn ta được 12 : 8. Lượng hỗn hợp nhiều hơn, nhưng tỉ lệ pha trộn vẫn y hệt. Muốn rút gọn một tỉ số, ta chia mọi phần cho một ước chung. Lấy 18 : 24. Cả hai phần đều chia hết cho 6, nên dạng đơn giản nhất là 3 : 4. Tương tự, 6 : 9 rút gọn thành 2 : 3 sau khi chia cho 3. Một tỉ số ở dạng đơn giản nhất không còn số tự nhiên nào chia hết cho mọi phần. Quy tắc này giả định mọi phần được nhân với cùng một thừa số. Nhân cả hai phần với cùng một số thì phép so sánh không đổi.",
        "Thêm cùng một lượng vào mỗi phần không phải là nhân theo tỉ lệ. Từ 3 : 2, thêm một vào cả hai phần ta được 4 : 3. Đó là một tỉ lệ pha trộn khác. Ba phần so với hai phần không giống bốn phần so với ba phần. Nếu nhân đôi một công thức bằng cách thêm một cốc vào mỗi nguyên liệu thì món ăn sẽ có vị sai. Chỉ khi nhân hoặc chia mọi phần cho cùng một số thì phép so sánh mới được giữ nguyên. Trừ đi cùng một lượng cũng không đúng, vì cùng lí do. Lấy 6 : 4. Trừ 2 ở mỗi phần. Ta được 4 : 2, tức là 2 : 1. Phần chia đã thay đổi, nên tỉ số cũng thay đổi."
      ],
      "taught": {
        "paragraphs": [
          "Nhân mọi phần của một tỉ số với cùng một số sẽ giữ nguyên tỉ lệ so sánh. Bắt đầu từ 3 : 2, nhân cả hai phần với 4 ta được 12 : 8: hỗn hợp lớn hơn nhưng tỉ lệ vẫn giữ nguyên. Để rút gọn một tỉ số, hãy chia mọi phần cho một thừa số chung, chẳng hạn 18 : 24 chia cho 6 để được 3 : 4. Một tỉ số ở dạng tối giản không còn số nguyên lớn hơn 1 nào chia hết cho mọi phần.",
          "Cộng hoặc trừ cùng một lượng ở mỗi phần sẽ làm thay đổi tỉ số. Từ 3 : 2, cộng 1 vào cả hai phần ta được 4 : 3, một hỗn hợp khác; từ 6 : 4, trừ mỗi phần đi 2 ta được 4 : 2 = 2 : 1, cũng là một hỗn hợp khác. Chỉ có phép nhân hoặc chia mọi phần cho cùng một số khác 0 mới tạo ra tỉ số tương đương."
        ],
        "keyTerms": [
          "tỉ số tương đương",
          "rút gọn",
          "dạng tối giản"
        ],
        "question": "Tỉ số nào tương đương với 3 : 2?",
        "choices": [
          {
            "text": "12 : 8",
            "correct": true,
            "why": "Nhân cả 3 và 2 với 4 ta được 12 : 8, đây là phép so sánh tỉ lệ 3 với 2 tương tự."
          },
          {
            "text": "4 : 3",
            "correct": false,
            "why": "Cộng 1 vào mỗi phần. Phép cộng làm thay đổi tỉ lệ so sánh; 3 : 2 được nhân lên với tỉ lệ 4 là 12 : 8."
          },
          {
            "text": "9 : 4",
            "correct": false,
            "why": "Bình phương mỗi phần. Phép bình phương không phải là nhân với cùng một thừa số: 3 : 2 sẽ thành 9 : 6 nếu nhân với 3."
          },
          {
            "text": "6 : 5",
            "correct": false,
            "why": "Cộng 3 vào mỗi phần. Chỉ có phép nhân hoặc chia mọi phần mới giữ nguyên tỉ số tương đương."
          }
        ],
        "why": "Nhân cả hai phần của 3 : 2 với 4 ta được 12 : 8, do đó tỉ lệ so sánh vẫn giữ nguyên.",
        "rule": "Nhân hoặc chia mọi phần của một tỉ số với cùng một số khác 0 sẽ tạo ra một tỉ số tương đương, nhưng cộng hoặc trừ cùng một lượng sẽ làm thay đổi nó.",
        "formula": {
          "notation": "3 : 2 × 4 = 12 : 8\n18 : 24 ÷ 6 = 3 : 4\n3 : 2 cộng 1 vào mỗi phần = 4 : 3   (hỗn hợp khác)\n6 : 4 trừ 2 = 4 : 2 = 2 : 1   (hỗn hợp khác)",
          "meaning": "Nhân mọi phần với cùng một thừa số sẽ giữ nguyên tỉ lệ so sánh. Phép cộng hoặc trừ làm thay đổi kích thước tương đối, do đó làm thay đổi hỗn hợp.",
          "example": "18 : 24 được rút gọn thành 3 : 4 bằng cách chia cả hai phần cho 6. Dạng tối giản không còn thừa số nguyên chung nào."
        },
        "quickGo": {
          "prompt": "Dạng tối giản của 24 : 36 là gì?",
          "choices": [
            {
              "text": "2 : 3",
              "correct": true,
              "why": "Chia cả hai phần cho ước chung lớn nhất của chúng là 12: 24 ÷ 12 = 2 và 36 ÷ 12 = 3."
            },
            {
              "text": "4 : 6",
              "correct": false,
              "why": "Cả hai phần vẫn chia hết cho 2, nên đây chưa phải là dạng tối giản. Chia cho 12 ta được 2 : 3."
            },
            {
              "text": "3 : 2",
              "correct": false,
              "why": "Phép tính này đảo ngược thứ tự so sánh. 24 : 36 được rút gọn thành 2 : 3."
            },
            {
              "text": "12 : 18",
              "correct": false,
              "why": "Cả hai phần vẫn chia hết cho 6, nên đây chưa phải là dạng tối giản. Chia cho 12 ta được 2 : 3."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Chia một đại lượng theo tỉ số nghĩa là xác định giá trị của từng phần",
      "paragraphs": [
        "Để chia một số tiền hoặc đại lượng theo tỉ số, trước tiên hãy cộng các phần của tỉ số lại với nhau. Ví dụ với tỉ số 3 : 5, tổng số phần là tám. Hãy chia đại lượng đó cho tám để tìm giá trị của một phần, sau đó nhân với số phần tương ứng. Bây giờ, hãy chia 80 bảng Anh theo tỉ số 3 : 5. Một phần là £80 ÷ 8 = £10. Phần thứ nhất là 3 × £10 = £30. Phần thứ hai là 5 × £10 = £50. Kiểm tra lại: £30 + £50 = £80. Việc kiểm tra rất quan trọng vì nó giúp phát hiện nếu tổng số phần bị sai. Nếu các phần sau khi chia không cộng lại bằng tổng ban đầu, hãy kiểm tra lại tổng số phần.",
        "Mô hình sơ đồ đoạn thẳng thể hiện cách lập luận tương tự bằng các ô vuông. Hãy vẽ tám ô vuông bằng nhau, ba ô cho phần thứ nhất và năm ô cho phần thứ hai. Đánh dấu giá trị của một ô vuông. Nếu bạn chia cho ba hoặc năm thay vì tám, sẽ bị thừa các ô vuông. Tổng số ô luôn bằng tổng của các phần trong tỉ số. Hãy quy đổi về cùng một đơn vị trước khi chia hoặc so sánh. Một mét rưỡi bằng 150 cm. Do đó, tỉ số 1.5 m : 50 cm trở thành 150 : 50, rút gọn thành 3 : 1. Nếu để nguyên mét so với xăng-ti-mét thì sẽ là so sánh hai đại lượng khác loại. Phương pháp này giả định rằng mọi phần đều có giá trị như nhau."
      ],
      "taught": {
        "paragraphs": [
          "Để chia một đại lượng theo tỉ số, ta cộng các phần lại để tìm tổng số phần, chia tổng đại lượng cho tổng số phần đó để tìm giá trị của một phần, sau đó nhân với số phần tương ứng. Đối với tỉ số 3 : 5, tổng số phần là 8 phần; chia £80 ta được một phần là £10, từ đó có £30 và £50. Kiểm tra lại bằng cách cộng các phần chia lại sẽ được đúng £80.",
          "Mô hình sơ đồ thanh thể hiện cùng một lập luận bằng các ô bằng nhau, được vẽ tổng số phần và tô màu cho từng phần chia. Cần quy đổi đơn vị trước khi so sánh hoặc chia: 1.5 m : 50 cm trở thành 150 cm : 50 cm, cho ta 150 : 50 = 3 : 1. Việc để mét kết hợp với xăng-ti-mét là so sánh các đơn vị không cùng loại. Phương pháp này giả định rằng mỗi phần có giá trị đơn vị như nhau."
        ],
        "keyTerms": [
          "chia",
          "mô hình sơ đồ thanh",
          "đơn vị"
        ],
        "question": "Chia £80 theo tỉ số 3 : 5. Các phần chia là bao nhiêu?",
        "choices": [
          {
            "text": "£30 và £50",
            "correct": true,
            "why": "Có 3 + 5 = 8 phần, vậy một phần là £80 ÷ 8 = £10. Các phần chia là 3 × £10 = £30 và 5 × £10 = £50."
          },
          {
            "text": "£50 và £30",
            "correct": false,
            "why": "Phương án này bị ngược thứ tự các phần chia. 3 phần đứng trước: £30, sau đó là 5 phần: £50."
          },
          {
            "text": "£3 và £5",
            "correct": false,
            "why": "Đây là số phần, không phải giá trị tiền. Một phần là £10, cho ra £30 và £50."
          },
          {
            "text": "£15 và £25",
            "correct": false,
            "why": "Các giá trị này dùng giá trị một phần là £5. Tổng cộng có 8 phần chia £80, nên một phần phải là £10."
          }
        ],
        "why": "Tổng cộng có 8 phần, vì vậy một phần là £80 ÷ 8 = £10, cho ta 3 phần = £30 và 5 phần = £50.",
        "rule": "Để chia một đại lượng, ta cộng các phần lại, lấy đại lượng chia cho tổng số phần, sau đó nhân với từng phần chia.",
        "formula": {
          "notation": "£80 theo 3 : 5\ncác phần = 3 + 5 = 8\nmột phần = £80 ÷ 8 = £10\ncác phần chia = 3 × £10 = £30 và 5 × £10 = £50\nkiểm tra: £30 + £50 = £80\n1.5 m : 50 cm = 150 : 50 = 3 : 1",
          "meaning": "Đại lượng được chia đều cho tổng số phần. Mỗi phần chia được cấu thành từ số phần của nó.",
          "example": "Một mô hình sơ đồ thanh gồm tám ô bằng nhau thể hiện ba ô tương ứng với £30 và năm ô tương ứng với £50. Mỗi ô trị giá £10."
        },
        "quickGo": {
          "prompt": "Chia 45 theo tỉ số 4 : 5.",
          "choices": [
            {
              "text": "20 và 25",
              "correct": true,
              "why": "Có 4 + 5 = 9 phần, vậy một phần là 45 ÷ 9 = 5. Các phần chia là 4 × 5 = 20 và 5 × 5 = 25."
            },
            {
              "text": "25 và 20",
              "correct": false,
              "why": "Phương án này bị ngược thứ tự các phần chia. 4 phần đứng trước: 20, sau đó là 5 phần: 25."
            },
            {
              "text": "4 và 5",
              "correct": false,
              "why": "Đây là số phần, không phải các phần chia. Một phần trị giá 5, cho ra 20 và 25."
            },
            {
              "text": "22 và 23",
              "correct": false,
              "why": "Cách chia này gần như bằng nhau và bỏ qua tỉ số 4 : 5. Một phần là 5, cho ra 20 và 25."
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
      "body": "Tỉ số 3 : 2 cho biết ba phần so với hai phần, tổng cộng năm phần bằng nhau. Các phần chia là 3/5 và 2/5 của toàn bộ, không phải 3/2 hoặc 2/3.",
      "notation": "3 : 2   →   3 phần với 2 phần   →   3 + 2 = 5 phần tổng cộng   →   3/5 và 2/5 của toàn bộ",
      "caption": "Tỉ số 3 : 2 có tổng cộng năm phần. Phần chia thứ nhất gồm ba trong số năm phần đó. Phần chia thứ hai gồm hai phần. Các phân số của toàn bộ là 3/5 và 2/5. Chúng không phải là 3/2 và 2/3."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Thanh được chia thành năm ô bằng nhau: ba ô được tô màu cho 3 và hai ô trống cho 2. Sơ đồ cho biết tỉ số 3 : 2 gồm ba phần và hai phần của một tổng thể.",
      "notation": "3 : 2   →   [ ][ ][ ] | [ ][ ]   →   năm phần bằng nhau",
      "caption": "Thanh có năm ô vì 3 + 2 = 5. Ba ô được tô màu bằng ba phần năm của thanh. Hai ô trống bằng hai phần năm. Chỉ có ba ô là sai, vì phần chia thứ hai cần hai ô.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "3 phần",
              "units": 3,
              "shade": true
            },
            {
              "label": "2 phần",
              "units": 2
            }
          ],
          "totalLabel": "5 phần bằng nhau"
        },
        "caption": "Một thanh được chia thành năm ô bằng nhau: ba ô được tô màu và hai ô trống. Toàn bộ là năm phần. Phần được tô màu là 3/5. Phần trống là 2/5."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Phép tính cho biết 1.5 m : 50 cm được đổi sang cùng một đơn vị: 150 cm : 50 cm, sau đó là 150 : 50, rút gọn thành 3 : 1.",
      "notation": "1.5 m : 50 cm   →   150 cm : 50 cm   →   150 : 50   →   3 : 1",
      "caption": "Một mét rưỡi là 150 centimét. Phép so sánh là 150 với 50. Rút gọn thành 3 : 1. Viết 1.5 : 50 là so sánh mét với centimét, tạo ra tỉ số không có ý nghĩa."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Rút gọn 18 : 24 và viết mỗi phần chia thành phân số của toàn bộ.",
      "steps": [
        {
          "move": "Tìm một số chia hết cho cả hai phần. Số 6 chia hết cho 18 và 24, vậy chia cả hai cho 6.",
          "why": "Chia mọi phần cho cùng một số giúp giữ nguyên phép so sánh. Các phần được gộp thành các nhóm lớn hơn. Hỗn hợp không thay đổi."
        },
        {
          "move": "Tỉ số rút gọn là 3 : 4. Cộng các phần để tìm tổng: 3 + 4 = 7.",
          "why": "Tổng là tổng của các phần. Tỉ số rút gọn có tổng cộng bảy phần bằng nhau. Kết hợp hai phần chia lại tạo thành một tổng thể."
        },
        {
          "move": "Phần chia thứ nhất là 3 trong số 7 phần. Phần thứ hai là 4 trong số 7 phần. Các phân số là 3/7 và 4/7. Kiểm tra lại thấy 3/7 + 4/7 = 1.",
          "why": "Phân số của toàn bộ sử dụng tổng làm mẫu số. Hai phần chia phải cộng lại bằng một. Chúng cùng nhau tạo thành toàn bộ. Do đó 3 : 4 có nghĩa là 3/7 và 4/7, không phải 3/4 và 4/3."
        }
      ],
      "answer": "3 : 4; các phần chia là 3/7 và 4/7 của toàn bộ"
    },
    {
      "id": "w2",
      "prompt": "Chia số tiền £84 theo tỉ số 5 : 2.",
      "steps": [
        {
          "move": "Cộng các phần: 5 + 2 = 7 phần bằng nhau tổng cộng.",
          "why": "Tỉ số cho biết mỗi phần chia nhận được bao nhiêu phần. Tỉ số không cho biết giá trị của một phần là bao nhiêu. Cộng các phần lại cho ra số lượng các ô bằng nhau."
        },
        {
          "move": "Chia £84 cho 7 để tìm giá trị của một phần. 84 ÷ 7 = £12.",
          "why": "Bảy phần bằng nhau tạo thành £84. Do đó một phần là £84 chia cho bảy. Mọi phần chia được xây dựng từ giá trị đơn vị này."
        },
        {
          "move": "Nhân mỗi phần của tỉ số với £12. 5 × 12 = £60 và 2 × 12 = £24. Kiểm tra £60 + £24 = £84.",
          "why": "Phần chia thứ nhất nhận năm trong bảy phần. Phần thứ hai nhận hai phần. Vậy các phần chia bằng năm và hai lần giá trị đơn vị. Phép kiểm tra cho thấy các phần chia tái tạo lại £84 mà không bị mất mát gì."
        }
      ],
      "answer": "£60 và £24"
    },
    {
      "id": "w3",
      "prompt": "Viết tỉ số 1.5 m : 50 cm về dạng đơn giản nhất.",
      "steps": [
        {
          "move": "Đổi cả hai đại lượng về cùng một đơn vị. 1.5 m bằng 150 cm, vậy tỉ số trở thành 150 cm : 50 cm.",
          "why": "Tỉ số so sánh các đại lượng cùng loại. Mét và centimét là các đơn vị có kích thước khác nhau. Quy đổi trước giúp đưa cả hai số về cùng một đơn vị. Đó là điều mà phép so sánh yêu cầu."
        },
        {
          "move": "Bỏ đơn vị chung. Chia cả hai phần cho 50. 150 ÷ 50 = 3 và 50 ÷ 50 = 1.",
          "why": "Cả hai đại lượng bây giờ đều ở đơn vị centimét. Có thể bỏ đơn vị chung ra khỏi tỉ số. Chia cả hai số cho cùng một thừa số giúp đơn giản hóa phép so sánh."
        },
        {
          "move": "Dạng đơn giản nhất là 3 : 1. Chiều dài thứ nhất gấp ba lần chiều dài thứ hai.",
          "why": "Tỉ số rút gọn cho biết 150 cm gấp ba lần 50 cm. Số 3 và số 1 là phép so sánh. Chúng không phải là các phép đo ban đầu. Kiểm tra: 3 × 50 = 150."
        }
      ],
      "answer": "3 : 1"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tỉ số 3 : 2 nghĩa là phần chia thứ nhất bằng 3/2 của toàn bộ.",
      "whyItFails": "Phân số 3/2 so sánh phần thứ nhất với phần thứ hai. Nó không so sánh một phần với toàn bộ. Toàn bộ chứa cả hai phần chia, nên có 3 + 2 = 5 phần. Phần chia thứ nhất là 3/5. Phần thứ hai là 2/5. Phần chia 3/2 sẽ lớn hơn một tổng thể. Thành phần thứ hai sẽ không có chỗ chứa.",
      "correction": "Cộng các phần trước để tìm tổng. Sau đó đặt mỗi phần lên trên tổng đó. Với tỉ số 3 : 2, các phần chia là 3/5 và 2/5. Hai phân số đó cộng lại bằng 1.",
      "contrast": {
        "wrong": "3 : 2 nghĩa là 3/2 của hỗn hợp là thành phần thứ nhất",
        "right": "3 : 2 chia hỗn hợp thành năm phần. Phần thứ nhất là 3/5 và phần thứ hai là 2/5"
      }
    },
    {
      "id": "m2",
      "belief": "Cộng cùng một lượng vào cả hai phần sẽ giữ cho tỉ số tương đương.",
      "whyItFails": "Phép cộng làm thay đổi kích thước của các phần. Nó không tỉ lệ hóa chúng cùng nhau. Từ 3 : 2, cộng thêm một cho ra 4 : 3. Bốn so với ba là một phép so sánh khác với ba so với hai. Phần chia thứ nhất tăng từ ba phần năm lên bốn phần bảy. Chỉ có nhân hoặc chia mọi phần mới giữ nguyên phép so sánh.",
      "correction": "Thay đổi tỉ lệ bằng phép nhân hoặc phép chia, không bằng phép cộng. Nhân cả hai phần với cùng một thừa số để tạo ra mẻ lớn hơn. Chia cả hai cho một thừa số chung để rút gọn. Cộng thêm một số sẽ làm thay đổi tỉ số.",
      "contrast": {
        "wrong": "Cộng 1 vào cả hai phần giữ cho hỗn hợp không đổi. 3 : 2 trở thành 4 : 3",
        "right": "Nhân cả hai phần với 2 cho ra 6 : 4, vẫn là ba với hai"
      }
    },
    {
      "id": "m3",
      "belief": "Có thể rút gọn tỉ số mà không cần quy đổi các đơn vị khác nhau trước.",
      "whyItFails": "Tỉ số chỉ so sánh các đại lượng ở cùng một đơn vị. Tỉ số 1.5 m : 50 cm không phải là 1.5 : 50. Số thứ nhất đếm số mét. Số thứ hai đếm số centimét. Chia chúng là so sánh một mét với một centimét. Kết quả ra nhỏ hơn một trăm lần.",
      "correction": "Quy đổi cả hai đại lượng về một đơn vị chung trước khi rút gọn. 1.5 m thành 150 cm. Vậy tỉ số là 150 : 50, rút gọn thành 3 : 1.",
      "contrast": {
        "wrong": "1.5 m : 50 cm rút gọn thành 1.5 : 50",
        "right": "1.5 m : 50 cm là 150 cm : 50 cm. Rút gọn thành 3 : 1"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Rút gọn tỉ số 24 : 36.",
      "hint": "Tìm số lớn nhất chia hết cho cả hai phần. Cả hai đều là bội của mười hai. Chia mỗi phần cho mười hai.",
      "answer": "2 : 3. Cả hai phần đều chia hết cho 12. 24 ÷ 12 = 2 và 36 ÷ 12 = 3",
      "feedback": {
        "correct": "Cả hai phần đã được chia cho cùng một thừa số. Phép so sánh không thay đổi. Tỉ số đang ở dạng đơn giản nhất.",
        "incorrect": "Thừa số chung lớn nhất là 12. 24 chia cho 12 là 2 và 36 chia cho 12 là 3. Vậy dạng đơn giản nhất là 2 : 3. Chỉ chia một phần sẽ làm thay đổi phép so sánh."
      }
    },
    {
      "id": "p2",
      "prompt": "Chia số 45 theo tỉ số 4 : 5.",
      "hint": "Cộng các phần trước. Bốn phần cộng năm phần thành chín phần bằng nhau. Một phần là 45 chia cho chín.",
      "answer": "20 và 25. 4 + 5 = 9, vậy một phần là 45 ÷ 9 = 5. Sau đó 4 × 5 = 20 và 5 × 5 = 25",
      "feedback": {
        "correct": "Các phần đã được cộng lại để tìm tổng. Một phần đã được định giá. Cả hai phần chia đều được kiểm tra với 45.",
        "incorrect": "Có chín phần bằng nhau, vậy một phần là 5. Các phần chia là bốn phần và năm phần: 20 và 25. Chia 45 cho bốn hoặc năm sẽ dùng một phần chia làm tổng thể."
      }
    },
    {
      "id": "p3",
      "prompt": "Bột mì và đường được trộn theo tỉ số 5 : 2. Công thức dùng 300 g bột mì. Cần bao nhiêu đường? Tổng khối lượng là bao nhiêu?",
      "hint": "Năm phần bột mì là 300 g. Tìm khối lượng của một phần trước. Sau đó dùng hai phần cho đường.",
      "answer": "120 g đường và tổng cộng 420 g. Một phần là 300 ÷ 5 = 60 g. Vậy đường là 2 × 60 = 120 g. Tổng là 300 + 120 = 420 g.",
      "feedback": {
        "correct": "Bạn đã tính giá trị của một phần từ bột mì. Bạn dùng nó cho đường và tính tổng. Tỉ số được áp dụng giống nhau trong mỗi trường hợp.",
        "incorrect": "Năm phần bột mì là 300 g, vậy một phần là 60 g. Đường gồm hai phần, tức 120 g. Tổng là 300 + 120 = 420 g. Chia 300 cho 2 sẽ làm đảo ngược tỉ số."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Rút gọn tỉ số 45 : 60.",
      "modelAnswer": "3 : 4",
      "marking": [
        "Chia cả hai vế cho cùng một thừa số chung, ở đây là 15.",
        "Đưa ra tỉ số ở dạng tối giản là 3 : 4."
      ],
      "check": {
        "accepted": [
          "3 : 4",
          "3:4",
          "3 to 4"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một học viên nói rằng 3 : 2 có nghĩa là phần thứ nhất bằng 3/2 của tổng thể. Hãy giải thích điểm chưa đúng. Viết hai phần dưới dạng phân số của tổng thể.",
      "modelAnswer": "Tỉ số 3 : 2 so sánh phần thứ nhất với phần thứ hai chứ không phải với tổng thể. Tổng thể bao gồm cả hai phần, do đó có 3 + 2 = 5 phần bằng nhau. Do đó, phần thứ nhất bằng 3/5 của tổng thể và phần thứ hai bằng 2/5. Phân số 3/2 so sánh phần thứ nhất với phần thứ hai, và nó lớn hơn một đơn vị vì phần thứ nhất lớn hơn phần thứ hai; nó không thể là một phần của tổng thể khi phần thứ hai cũng phải nằm trong đó. Phép kiểm tra là 3/5 + 2/5 = 1, vậy hai phần tạo thành toàn bộ hỗn hợp.",
      "marking": [
        "Xác định rằng tỉ số so sánh phần với phần, trong khi phân số của tổng thể so sánh phần với tổng số.",
        "Cộng các phần lại để có tổng thể gồm năm phần.",
        "Đưa ra 3/5 và 2/5 rồi kiểm tra tổng của chúng bằng một."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Chia số 72 theo tỉ số 5 : 4.",
      "modelAnswer": "40 và 32",
      "marking": [
        "Cộng các phần để có chín phần bằng nhau và chia 72 cho 9.",
        "Nhân 5 và 4 với giá trị của một phần là 8."
      ],
      "check": {
        "accepted": [
          "40 and 32",
          "40:32",
          "40,32",
          "40 and 32 pounds"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Rút gọn tỉ số 1.5 m : 50 cm. Hãy giải thích tại sao phải đổi đơn vị trước khi rút gọn tỉ số.",
      "modelAnswer": "1.5 m bằng 150 cm, vậy tỉ số là 150 cm : 50 cm. Lúc này các đơn vị đã giống nhau, nên cả hai vế có thể chia cho 50 để thu được 3 : 1. Nếu không đổi đơn vị, 1.5 : 50 sẽ so sánh mét với centimét, và hai số sẽ đếm các đơn vị có kích thước khác nhau; tỉ số sẽ không mô tả đúng phép so sánh.",
      "marking": [
        "Đổi 1.5 m thành 150 cm.",
        "Rút gọn 150 : 50 thành 3 : 1.",
        "Giải thích rằng tỉ số so sánh số lượng cùng một đơn vị, nên các đơn vị phải khớp nhau trước."
      ]
    },
    {
      "id": "a5",
      "kind": "constructed-response",
      "prompt": "Một hỗn hợp sơn sử dụng màu xanh và màu trắng theo tỉ số 2 : 5. Một thợ sơn có 1.2 lít màu xanh và 4 lít màu trắng. Nếu dùng hết lượng màu xanh, cần bao nhiêu lít màu trắng và còn lại bao nhiêu? Nếu dùng hết lượng màu trắng thay vào đó, cần bao nhiêu lít màu xanh? Màu nào là màu giới hạn hỗn hợp?",
      "modelAnswer": "Cứ mỗi 2 lít màu xanh thì hỗn hợp cần 5 lít màu trắng, vậy 1.2 lít màu xanh cần 1.2 × 5/2 = 3 lít màu trắng. Điều đó để lại 4 − 3 = 1 lít màu trắng. Dùng hết 4 lít màu trắng sẽ cần 4 × 2/5 = 1.6 lít màu xanh, nhiều hơn 0.4 lít so với lượng thợ sơn có. Do đó màu xanh là màu giới hạn: lượng kho màu trắng dư dã cho tất cả màu xanh, nhưng màu xanh không đủ cho tất cả màu trắng.",
      "marking": [
        "Quy đổi tỉ số từ 2 phần màu xanh thành 1.2 lít, không cộng cùng một lượng vào cả hai vế.",
        "Tìm ra cần 3 lít màu trắng và còn lại 1 lít.",
        "Tìm ra cần 1.6 lít màu xanh cho toàn bộ màu trắng và xác định màu xanh là yếu tố giới hạn."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một hỗn hợp bê tông sử dụng xi măng và cát theo tỉ số khối lượng 1 : 4. Một thợ xây có 150 kg xi măng và 750 kg cát. Nếu thợ xây dùng hết 150 kg xi măng, cần bao nhiêu cát, còn lại bao nhiêu cát, và sẽ cần bao nhiêu xi măng nếu dùng hết 750 kg cát thay vào đó?",
      "whyItTransfers": "Học viên phải chọn tổng thể từ một kho thực tế thay vì chia một tổng đã cho sẵn. Tỉ số không đổi, nhưng câu hỏi yêu cầu xác định nguyên liệu nào giới hạn hỗn hợp, do đó các phép tính phải gắn liền với một quyết định. Đó là một nhiệm vụ khác so với việc chia một đại lượng đã cho, mặc dù vẫn dùng các phần tương tự.",
      "answer": "Với 150 kg xi măng, tỉ số 1 : 4 đòi hỏi 4 × 150 = 600 kg cát, vậy còn lại 750 − 600 = 150 kg cát. Để dùng hết 750 kg cát với cùng tỉ số đó, lượng xi măng cần thiết là 750 ÷ 4 = 187.5 kg, nhiều hơn 37.5 kg so với lượng thợ xây có. Do đó xi măng là nguyên liệu giới hạn; việc dùng hết cát sẽ đòi hỏi nhiều xi măng hơn chứ không phải một tỉ số khác.",
      "marking": [
        "Sử dụng tỉ số để tính 600 kg cát cho 150 kg xi măng.",
        "Thực hiện phép trừ để tìm ra còn lại 150 kg cát.",
        "Chia 750 cho 4 để tìm ra 187.5 kg xi măng và nêu rõ thợ xây thiếu 37.5 kg.",
        "Giải thích rằng tỉ số vẫn giữ nguyên 1 : 4; chỉ có các số lượng có sẵn mới quyết định nguyên liệu nào giới hạn mẻ trộn."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Rút gọn 16 : 24.",
      "answer": "2 : 3, vì cả hai vế đều chia hết cho 8. Phép so sánh không thay đổi; các phần đơn giản đã được gom nhóm thành các đơn vị lớn hơn.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Chia 35 theo tỉ số 2 : 5.",
      "answer": "10 và 25. Có bảy phần, một phần là 5, và các phần chia là 2 × 5 và 5 × 5.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Một tỉ số là 4 : 5 và tổng là 63. Hai phần chia là gì?",
      "answer": "28 và 35. Có chín phần, 63 ÷ 9 = 7, và 4 × 7 = 28 trong khi 5 × 7 = 35.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bạn có thể giải thích tỉ số là một phép so sánh các phần và tìm ra tổng thể không?",
    "Bạn có thể viết mỗi phần dưới dạng phân số của tổng thể không?",
    "Bạn có thể rút gọn tỉ số và tạo ra một tỉ số tương đương bằng cách phóng tỉ lệ không?",
    "Bạn có thể chia một đại lượng theo tỉ số cho trước và kiểm tra các phần chia không?",
    "Bạn có thể đổi đơn vị trước khi rút gọn tỉ số chẳng hạn như 1.5 m : 50 cm không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi tỉ số được đọc thành lời — ba phần hai — và mô hình thanh được mô tả là ba ô được tô màu trên tổng số năm ô bằng nhau, do đó dấu hai chấm không bao giờ là tín hiệu duy nhất."
    },
    {
      "need": "dyslexia",
      "alternative": "Các phần được liệt kê trên các dòng riêng biệt trước khi ký hiệu tỉ số xuất hiện, và mỗi ví dụ chia sẻ đều lặp lại ba bước giống nhau: cộng các phần, tìm giá trị một phần, nhân mỗi phần chia."
    },
    {
      "need": "motor",
      "alternative": "Tất cả câu trả lời được gõ bằng số hoặc cụm từ ngắn; không cần kéo thả hay tô màu để thể hiện phương pháp tỉ số."
    },
    {
      "need": "colour-vision",
      "alternative": "Nhãn của mô hình thanh nêu rõ số lượng phần và phần chia của mỗi nhóm, vì vậy hai nhóm không phụ thuộc vào sự khác biệt về màu sắc."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Được viết cho OpenMind.",
      "reproduction": "none",
      "note": "Tất cả phần giải thích, ví dụ, luyện tập, đánh giá và bài chuyển giao pha trộn cụ thể do OpenMind biên soạn."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Phạm vi được trích dẫn theo nội dung môn Toán GCSE đã công bố cho phần tỉ lệ, tỉ lệ thức và tốc độ thay đổi.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Đội ngũ chương trình giảng dạy OpenMind",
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
      "translator": "OpenMind machine draft; awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const VIETNAMESE_TITLE = "Tỷ lệ";
