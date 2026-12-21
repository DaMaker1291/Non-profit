import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Cung, hình quạt và đường tròn
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "circle-area-arc",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán GCSE, hình học và đo lường: cung, hình quạt và đường tròn",
    "level": "Key Stage 4 (giai đoạn GCSE)",
    "note": "Phạm vi được trích dẫn theo nội dung môn Toán GCSE đã công bố về đường tròn, cung và hình quạt. Các ví dụ là do OpenMind tự biên soạn."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Tìm diện tích của một hình quạt. Tìm độ dài cung của nó. Làm cả hai bằng cách lấy một phân số của cả đường tròn.",
      "evidence": "Với hình quạt có bán kính 6 cm và góc 60°, người học tính được diện tích là 6π cm² và độ dài cung là 2π cm."
    },
    {
      "statement": "Tìm chu vi của một hình quạt. Cộng hai bán kính vào cung.",
      "evidence": "Người học tính chu vi của hình quạt 60° là 12 + 2π cm, chứ không phải chỉ 2π."
    },
    {
      "statement": "Nói tại sao phân số θ/360 lại đúng cho cả diện tích lẫn chu vi đường tròn. Dùng nó để kiểm tra mỗi kết quả so với cả đường tròn.",
      "evidence": "Người học nói rằng hình quạt chiếm cùng một phân số diện tích và đường biên của đường tròn, rồi kiểm tra rằng mỗi kết quả của hình quạt đều nhỏ hơn cả đường tròn."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "area-perimeter"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Diện tích của một đường tròn là gì? Bán kính của nó là r.",
        "answer": "πr². Bán kính được bình phương, không phải nhân đôi. Bán kính là đoạn thẳng từ tâm ra mép đường tròn.",
        "targets": [
          "area-perimeter"
        ]
      },
      {
        "id": "d2",
        "question": "Chu vi của một đường tròn bán kính r là gì?",
        "answer": "2πr. Cũng có thể viết là πd. Chu vi là độ dài đi hết một vòng. Đường kính dài gấp đôi bán kính.",
        "targets": [
          "area-perimeter"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một chiếc bánh pizza được cắt thành sáu miếng bằng nhau. Mỗi miếng là một phần sáu chiếc bánh, nên nó có một phần sáu diện tích và một phần sáu viền bánh. Góc ở tâm là 60°. Làm thế nào mà chỉ một phân số đó lại cho ta cả diện tích miếng bánh lẫn độ dài viền của nó?",
    "why": "Hai công thức hình quạt trông giống nhau, nên người học hay nhầm công thức nào dùng bán kính bình phương. Ý tưởng về phân số giúp em không cần phân vân như thế. Hình quạt là một miếng của cùng đường tròn, nên cùng một phân số áp dụng cho diện tích và cho đường biên của nó. Bài học cũng phân biệt rõ độ dài cung với chu vi."
  },
  "explanation": [
    {
      "heading": "Góc ở tâm cho ta phân số",
      "paragraphs": [
        "Một vòng đầy là 360 độ. Hình quạt là một miếng tròn được cắt ra bởi hai bán kính. Góc ở tâm cho biết miếng đó lớn bao nhiêu. Chia góc đó cho 360. Kết quả là phân số của đường tròn mà hình quạt chiếm. Ở 60°, phân số là một phần sáu. Ở 90°, là một phần tư. Ở 180°, là một nửa. Miếng 30° là một phần mười hai. Miếng 120° là một phần ba. Phân số này so sánh hai góc, nên nó không có đơn vị. Nó đúng cho mọi phần của cùng một đường tròn.",
        "Cung là phần cong của đường biên. Độ dài của nó là phân số đó của chu vi. Chu vi đường tròn là 2πr, nên cung là (θ/360) × 2πr. Diện tích hình quạt là cùng phân số đó của diện tích đường tròn. Diện tích đường tròn là πr², nên diện tích hình quạt là (θ/360) × πr². Hai công thức trông giống nhau. Chỉ có cái toàn thể mà phân số ấy lấy ra là khác nhau. π xấp xỉ 3.14 với mọi đường tròn."
      ],
      "taught": {
        "paragraphs": [
          "Một vòng đầy là 360 độ. Hình quạt là một miếng được cắt bởi hai bán kính, và góc ở tâm cho biết miếng đó lớn bao nhiêu. Chia góc đó cho 360, kết quả là phân số của đường tròn mà hình quạt chiếm: ở 60° là một phần sáu, ở 90° là một phần tư, ở 180° là một nửa. Phân số này so sánh hai góc, nên nó không có đơn vị.",
          "Cung là phần cong của đường biên, và độ dài của nó là phân số đó của chu vi: cung = (θ/360) × 2πr. Diện tích hình quạt là cùng phân số đó của diện tích đường tròn: diện tích = (θ/360) × πr². Hai công thức trông giống nhau; chỉ có cái toàn thể mà phân số ấy lấy ra là khác nhau. π xấp xỉ 3.14 với mọi đường tròn."
        ],
        "keyTerms": [
          "hình quạt",
          "bán kính",
          "cung",
          "chu vi đường tròn"
        ],
        "question": "Hình quạt có góc ở tâm 120° chiếm bao nhiêu phần của cả đường tròn?",
        "choices": [
          {
            "text": "1/3",
            "correct": true,
            "why": "Phân số là θ ÷ 360 = 120 ÷ 360 = 1/3."
          },
          {
            "text": "1/6",
            "correct": false,
            "why": "Đây là 60 ÷ 360. Với 120°, phân số là 120 ÷ 360 = 1/3."
          },
          {
            "text": "1/2",
            "correct": false,
            "why": "Đây là 180 ÷ 360. Với 120°, phân số là 1/3."
          },
          {
            "text": "1/4",
            "correct": false,
            "why": "Đây là 90 ÷ 360. Với 120°, phân số là 1/3."
          }
        ],
        "why": "Phân số là θ ÷ 360 = 120 ÷ 360 = 1/3.",
        "rule": "Hình quạt chiếm θ/360 của cả đường tròn, nên diện tích của nó là θ/360 của πr² và cung của nó là θ/360 của 2πr.",
        "formula": {
          "notation": "phân số = θ/360\nđộ dài cung = (θ/360) × 2πr\ndiện tích hình quạt = (θ/360) × πr²\nθ = 60°, r = 6: phân số 1/6, cung (1/6) × 12π = 2π, diện tích (1/6) × 36π = 6π",
          "meaning": "Phân số theo góc nhân với cả chu vi để ra cung, và nhân với cả diện tích để ra diện tích hình quạt.",
          "example": "Với hình quạt 90° bán kính 8: phân số 1/4, cung 1/4 × 16π = 4π cm, diện tích 1/4 × 64π = 16π cm²."
        },
        "quickGo": {
          "prompt": "Một đường tròn có bán kính 10 cm. Diện tích của hình quạt 90° là bao nhiêu?",
          "choices": [
            {
              "text": "25π cm²",
              "correct": true,
              "why": "Phân số 90/360 = 1/4, và 1/4 × π × 10² = 25π cm²."
            },
            {
              "text": "100π cm²",
              "correct": false,
              "why": "Đây là diện tích cả đường tròn πr². Hình quạt 90° là một phần tư của nó: 25π cm²."
            },
            {
              "text": "50π cm²",
              "correct": false,
              "why": "Đây là một nửa đường tròn. Hình quạt 90° là một phần tư, cho 25π cm²."
            },
            {
              "text": "5π cm²",
              "correct": false,
              "why": "Kết quả này dùng r thay vì r². Diện tích là 1/4 × π × 100 = 25π cm²."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Chu vi không giống độ dài cung",
      "paragraphs": [
        "Đường biên của hình quạt có ba phần. Một phần là cung. Hai phần còn lại là hai bán kính từ tâm. Mỗi bán kính chạy từ tâm đến đầu mút của cung. Vậy chu vi là cung cộng 2r. Hình quạt 60° bán kính 6 cm có cung 2π cm. Chu vi của nó là 2π + 12 cm. Người học viết 2π cm mới chỉ đo phần cong. Hai cạnh thẳng vẫn là một phần của quãng đường bao quanh. Hãy nghĩ đến một miếng bánh pizza. Viền bánh là cung. Hai cạnh bị cắt là hai bán kính.",
        "Nửa đường tròn là một cách kiểm tra tốt cho quy tắc này. Góc của nó là 180°, nên phân số là một nửa. Cung của nó là nửa chu vi, tức πr. Cạnh thẳng của nó là đường kính, tức 2r. Vậy chu vi là πr + 2r. Đường tròn đầy đủ không có bán kính thẳng nào trên biên. Đó là lý do chu vi của nó chỉ là 2πr. Quy tắc phân số vẫn đúng trong mọi trường hợp. Chỉ có phần khép hai đầu là thay đổi."
      ],
      "taught": {
        "paragraphs": [
          "Đường biên của hình quạt có ba phần: một cung và hai bán kính từ tâm đến hai đầu mút của cung. Độ dài cung chỉ là phần cong; chu vi là cung cộng 2r. Hình quạt 60° bán kính 6 cm có cung (1/6) × 2π × 6 = 2π cm, nên chu vi là 2π + 12 cm. Người học viết 2π cm mới chỉ đo phần cong; hai cạnh thẳng vẫn là một phần của quãng đường bao quanh.",
          "Nửa đường tròn là một cách kiểm tra tốt. Góc của nó là 180°, nên phân số là một nửa; cung là nửa chu vi, πr, còn cạnh thẳng là đường kính, 2r, cho chu vi πr + 2r. Đường tròn đầy đủ không có bán kính thẳng nào trên biên, nên chu vi chỉ là 2πr. Quy tắc phân số đúng trong mọi trường hợp; chỉ có phần khép hai đầu là thay đổi."
        ],
        "keyTerms": [
          "chu vi",
          "độ dài cung",
          "nửa đường tròn",
          "đường kính"
        ],
        "question": "Hình quạt có bán kính 5 cm và độ dài cung 4 cm. Chu vi của nó là bao nhiêu?",
        "choices": [
          {
            "text": "14 cm",
            "correct": true,
            "why": "Chu vi = cung + 2r = 4 + 2 × 5 = 14 cm."
          },
          {
            "text": "4 cm",
            "correct": false,
            "why": "4 cm chỉ là cung. Chu vi cộng thêm hai bán kính: 4 + 5 + 5 = 14 cm."
          },
          {
            "text": "9 cm",
            "correct": false,
            "why": "Kết quả này cộng một bán kính vào cung. Hình quạt có hai bán kính thẳng, nên 4 + 2 × 5 = 14 cm."
          },
          {
            "text": "10 cm",
            "correct": false,
            "why": "Đây chỉ là 2r và bỏ sót cung. Chu vi = 4 + 10 = 14 cm."
          }
        ],
        "why": "Chu vi = cung + 2r = 4 + 2 × 5 = 14 cm.",
        "rule": "Chu vi của hình quạt là độ dài cung cộng hai bán kính, không phải chỉ cung.",
        "formula": {
          "notation": "chu vi hình quạt = cung + 2r\ncung với θ = 60°, r = 6: (1/6) × 12π = 2π cm\nchu vi = 2π + 12 cm ≈ 18.28 cm\nnửa đường tròn: cung πr + đường kính 2r\nđường tròn đầy đủ: chỉ 2πr",
          "meaning": "Hai bán kính thẳng khép kín miếng quạt, nên chúng thuộc chu vi của nó. Đường tròn đầy đủ không có những cạnh thẳng như vậy.",
          "example": "Hình quạt 90° bán kính 10 có cung 1/4 × 20π = 5π cm và chu vi 5π + 20 cm, trong khi diện tích là 1/4 × 100π = 25π cm²."
        },
        "quickGo": {
          "prompt": "Hình quạt có bán kính 4 cm và góc ở tâm 90°. Chu vi của nó là bao nhiêu?",
          "choices": [
            {
              "text": "2π + 8 cm",
              "correct": true,
              "why": "Cung = 1/4 × 8π = 2π, và cộng hai bán kính cho 2π + 8 cm."
            },
            {
              "text": "2π cm",
              "correct": false,
              "why": "Đây chỉ là cung. Chu vi còn gồm hai bán kính thẳng, thêm 8 cm: 2π + 8 cm."
            },
            {
              "text": "8π + 8 cm",
              "correct": false,
              "why": "Kết quả này dùng cả chu vi 8π. Cung 90° là một phần tư, 2π, nên chu vi = 2π + 8 cm."
            },
            {
              "text": "π + 8 cm",
              "correct": false,
              "why": "Kết quả này chia đôi cung: 1/4 × 8π = 2π, không phải π. Chu vi = 2π + 8 cm."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Kiểm tra mỗi hình quạt so với cả đường tròn",
      "paragraphs": [
        "Mỗi kết quả của hình quạt đều phải nhỏ hơn cả đường tròn. Diện tích của nó nhỏ hơn πr². Cung của nó ngắn hơn 2πr. Điều đó đúng với mọi góc nhỏ hơn 360°. Một diện tích lớn hơn πr² không thể đúng. Một cung dài hơn chu vi cũng không thể đúng. Kết quả bằng cả đường tròn nghĩa là phân số hóa ra bằng 1. Hãy kiểm tra lại góc bạn đã đặt vào. Một phần sáu của 36π là 6π. Con số đó nhỏ hơn 36π nhiều, nên nó hợp lý. Miếng 300° thì lớn, nhưng diện tích của nó vẫn nhỏ hơn πr².",
        "Đơn vị đi theo phép toán. Diện tích nhân hai độ dài với nhau, nên nó dùng đơn vị vuông. Độ dài cung và chu vi là độ dài, nên chúng dùng đơn vị của bán kính. Bán kính 6 cm cho diện tích theo cm². Nó cho cung và chu vi theo cm. Hãy để ý đơn vị khi kiểm tra một kết quả. Diện tích hình quạt ghi bằng cm nghĩa là đã dùng nhầm 2πr. Nếu đề bài hỏi cm², nó muốn diện tích, không phải cung. Hãy cho đơn vị trong câu trả lời khớp với đơn vị trong đề bài."
      ],
      "taught": {
        "paragraphs": [
          "Mỗi kết quả của hình quạt đều phải nhỏ hơn cả đường tròn: diện tích nhỏ hơn πr² và cung ngắn hơn 2πr. Một phần sáu của 36π là 6π, nhỏ hơn 36π nhiều, nên hợp lý; miếng 300° thì lớn, nhưng diện tích vẫn nhỏ hơn πr². Kết quả bằng cả đường tròn nghĩa là phân số hóa ra bằng 1, nên hãy kiểm tra lại góc đã đặt vào.",
          "Đơn vị đi theo phép toán. Diện tích nhân hai độ dài, nên dùng đơn vị vuông; độ dài cung và chu vi là độ dài, nên dùng đơn vị của bán kính. Bán kính 6 cm cho diện tích theo cm² còn cung và chu vi theo cm. Nếu đề hỏi cm², nó muốn diện tích, không phải cung. Hãy cho đơn vị trong câu trả lời khớp với đơn vị trong đề bài."
        ],
        "keyTerms": [
          "đơn vị vuông",
          "phân số",
          "bán kính"
        ],
        "question": "Một học sinh tính diện tích hình quạt là 2π cm với đường tròn bán kính 6 cm. Lỗi có khả năng nhất là gì?",
        "choices": [
          {
            "text": "Bạn ấy đã dùng 2πr, tức chu vi, thay vì πr².",
            "correct": true,
            "why": "Diện tích cần cm², nên kết quả tính bằng cm cho thấy đã dùng công thức độ dài 2πr thay vì πr²."
          },
          {
            "text": "Bạn ấy đã dùng sai phân số của góc.",
            "correct": false,
            "why": "Sai phân số sẽ đổi con số chứ không đổi đơn vị. cm (không phải cm²) cho thấy đã dùng công thức độ dài 2πr thay vì πr²."
          },
          {
            "text": "Bạn ấy quên cộng hai bán kính.",
            "correct": false,
            "why": "Cộng hai bán kính là để tính chu vi, không phải diện tích. Đơn vị cm cho thấy lỗi: đã dùng chu vi 2πr thay vì πr²."
          },
          {
            "text": "Bạn ấy đã bình phương bán kính hai lần.",
            "correct": false,
            "why": "Bình phương hai lần vẫn giữ đơn vị vuông, không phải cm. Đơn vị cm cho thấy đã dùng công thức độ dài 2πr."
          }
        ],
        "why": "Diện tích phải có đơn vị cm² và dùng πr²; kết quả tính bằng cm từ 2πr là độ dài cung.",
        "rule": "Hãy kiểm tra rằng diện tích hình quạt nhỏ hơn πr², cung nhỏ hơn 2πr, và đơn vị của kết quả khớp với diện tích (đơn vị vuông) hay độ dài.",
        "formula": {
          "notation": "kiểm tra: diện tích hình quạt < πr², cung < 2πr\nr = 6, θ = 60°: cung 2π cm, diện tích 6π cm²\nđơn vị diện tích: cm²\nđơn vị cung và chu vi: cm\ndiện tích hình quạt 300° = (5/6)πr² < πr²",
          "meaning": "Hình quạt luôn là một phần của đường tròn chứa nó, nên cả diện tích lẫn cung đều phải nhỏ hơn cả đường tròn. Đơn vị cho biết kết quả là diện tích hay độ dài.",
          "example": "Với r = 6 và θ = 60°, diện tích cả đường tròn là 36π cm² và diện tích hình quạt là 6π cm², tức một phần sáu. Cung là 2π cm, một phần sáu của chu vi 12π cm."
        },
        "quickGo": {
          "prompt": "Hình quạt có bán kính 8 cm và góc 45°. Diện tích hình quạt đúng kèm đơn vị là bao nhiêu?",
          "choices": [
            {
              "text": "8π cm²",
              "correct": true,
              "why": "(45/360) × π × 8² = 1/8 × 64π = 8π cm²."
            },
            {
              "text": "2π cm²",
              "correct": false,
              "why": "2π là độ dài cung, đơn vị cm, không phải diện tích. Diện tích = 1/8 × 64π = 8π cm²."
            },
            {
              "text": "8π cm",
              "correct": false,
              "why": "Kết quả này có đơn vị độ dài, nhưng diện tích cần đơn vị vuông. Con số 8π đúng cho diện tích: 8π cm²."
            },
            {
              "text": "64π cm²",
              "correct": false,
              "why": "Đây là diện tích cả đường tròn. Hình quạt 45° là một phần tám: 8π cm²."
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
      "body": "r là bán kính tính bằng cm; θ là góc của hình quạt tính bằng độ; π là pi, tỉ số đường tròn, không có đơn vị. Công thức cho θ/360 của πr² (r bình phương, r × r) để tính diện tích và θ/360 của 2πr để tính độ dài cung.",
      "notation": "Diện tích hình quạt = (θ/360) × πr²\nĐộ dài cung = (θ/360) × 2πr",
      "caption": "Ở đây θ = 60° và r = 6. Phân số là một phần sáu. Diện tích là 6π cm². Cung là 2π cm. Mỗi cái là một phần sáu của đại lượng đầy đủ."
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "r là bán kính tính bằng cm; θ là góc của hình quạt tính bằng độ; π là pi, tỉ số đường tròn, không có đơn vị. Công thức nói rằng chu vi cộng cung (θ/360 × 2πr) với hai bán kính.",
      "notation": "Chu vi hình quạt = độ dài cung + 2r = (θ/360) × 2πr + 2r",
      "caption": "Hình quạt 60° bán kính 6 có chu vi 2π + 12 cm. Số 12 đến từ hai cạnh thẳng. Nó không đến từ cung."
    },
    {
      "id": "r3",
      "kind": "maths.graph",
      "body": "Góc của hình quạt là một phân số của một vòng đầy. Phân số đó nối góc với độ dài và với diện tích.",
      "notation": "60° / 360° = 1/6; 90° / 360° = 1/4; 180° / 360° = 1/2",
      "caption": "Phân số không có đơn vị. Nó nhân với độ dài hoặc diện tích của cả đường tròn mà không đổi giá trị của chúng. Đó là lý do một ý tưởng dùng được cho cả hai công thức."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tìm diện tích hình quạt có bán kính 6 cm và góc ở tâm 60°. Trả lời theo π.",
      "steps": [
        {
          "move": "Viết phân số: 60/360 = 1/6.",
          "why": "Góc là một phần sáu của một vòng đầy. Vậy diện tích là một phần sáu diện tích đường tròn."
        },
        {
          "move": "Tính diện tích cả đường tròn: π × 6² = 36π cm².",
          "why": "Bán kính được bình phương, không phải nhân đôi. Diện tích đầy đủ là cái mà phân số rút gọn."
        },
        {
          "move": "Nhân: (1/6) × 36π = 6π cm².",
          "why": "Kết quả nhỏ hơn 36π, đúng như hình quạt phải thế. Đơn vị là xăng-ti-mét vuông, vì đây là diện tích."
        }
      ],
      "answer": "6π cm², xấp xỉ 18.85 cm²."
    },
    {
      "id": "w2",
      "prompt": "Tìm chu vi của cùng hình quạt đó. Bán kính là 6 cm và góc là 60°.",
      "steps": [
        {
          "move": "Tìm độ dài cung: (1/6) × 2π × 6 = 2π cm.",
          "why": "Cung là cùng phân số đó của chu vi. Chu vi là 12π, nên một phần sáu là 2π."
        },
        {
          "move": "Cộng hai bán kính: 2π + 6 + 6.",
          "why": "Đường biên gồm hai cạnh thẳng từ tâm. Không chỉ là phần cong."
        },
        {
          "move": "Chu vi là 12 + 2π cm. Xấp xỉ 18.28 cm.",
          "why": "Hai cạnh thẳng cho 12 cm. Cung cho khoảng 6.28 cm. Tổng lớn hơn mỗi phần."
        }
      ],
      "answer": "12 + 2π cm, xấp xỉ 18.28 cm."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Diện tích hình quạt là (θ/360) × 2πr.",
      "whyItFails": "2πr là chu vi. Đó là một độ dài. Một phân số của độ dài vẫn là độ dài, không phải diện tích. Diện tích cần hai thừa số độ dài. Vậy công thức diện tích dùng πr². Hai công thức trông giống nhau vì cùng dùng một phân số. Nhưng cái toàn thể của chúng khác nhau.",
      "correction": "Hãy xác định đề bài hỏi gì. Nó hỏi độ dài quanh đường biên hay diện tích bên trong. Dùng 2πr cho cung và πr² cho diện tích. Rồi gắn đơn vị đúng.",
      "contrast": {
        "wrong": "Diện tích hình quạt = (60/360) × 2π × 6 = 2π cm",
        "right": "Diện tích hình quạt = (60/360) × π × 6² = 6π cm²"
      }
    },
    {
      "id": "m2",
      "belief": "Chu vi của hình quạt chỉ là độ dài cung của nó.",
      "whyItFails": "Cung chỉ là phần cong của đường biên. Hình quạt còn có hai bán kính thẳng. Chúng chạy từ tâm đến hai đầu mút của cung. Chỉ báo cáo cung là đếm thiếu quãng đường bao quanh hình.",
      "correction": "Cộng cung với 2r. Hình quạt 60° bán kính 6 có chu vi 2π + 12 cm. Không phải 2π cm.",
      "contrast": {
        "wrong": "Chu vi = 2π cm",
        "right": "Chu vi = 2π + 12 cm"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Hình quạt có bán kính 4 cm và góc 90°. Tìm diện tích của nó.",
      "hint": "Một phần tư diện tích đường tròn, πr².",
      "answer": "Một phần tư của 16π là 4π cm².",
      "feedback": {
        "correct": "Bạn đã dùng phân số một phần tư và công thức diện tích.",
        "incorrect": "90° là một phần tư của 360°, và diện tích đầy đủ là 16π. Diện tích hình quạt là 4π cm²."
      }
    },
    {
      "id": "p2",
      "prompt": "Hình quạt có bán kính 10 cm và góc 36°. Tìm độ dài cung của nó.",
      "hint": "36° là một phần mười của một vòng đầy; chu vi là 20π.",
      "answer": "Một phần mười của 20π là 2π cm.",
      "feedback": {
        "correct": "Bạn đã áp dụng phân số cho chu vi chứ không phải cho diện tích.",
        "incorrect": "Chu vi là 2π × 10 = 20π. Một phần mười của nó là 2π cm, một độ dài."
      }
    },
    {
      "id": "p3",
      "prompt": "Hình quạt có bán kính 5 cm và góc 180°. Chu vi của nó là bao nhiêu?",
      "hint": "Đường biên của nửa đường tròn là cung cộng đường kính.",
      "answer": "Cung = 5π cm; chu vi = 5π + 10 cm.",
      "feedback": {
        "correct": "Bạn đã cộng đường kính, tức hai bán kính ghép lại.",
        "incorrect": "Cung là nửa chu vi, 5π. Cạnh thẳng là đường kính, 10 cm, nên chu vi là 5π + 10 cm."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tìm diện tích hình quạt có bán kính 6 cm. Góc của nó là 60°. Trả lời theo π.",
      "modelAnswer": "6π",
      "marking": [
        "Dùng phân số 60/360 = 1/6.",
        "Nhân với πr² = 36π để được 6π."
      ],
      "check": {
        "accepted": [
          "6π",
          "6 pi",
          "6π cm²",
          "6 pi cm²"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Tìm độ dài cung của cùng hình quạt đó. Bán kính là 6 cm và góc là 60°. Trả lời theo π.",
      "modelAnswer": "2π",
      "marking": [
        "Dùng cùng phân số 1/6 trên chu vi.",
        "Nhân 1/6 với 12π để được 2π."
      ],
      "check": {
        "accepted": [
          "2π",
          "2 pi",
          "2π cm",
          "2 pi cm"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Nói tại sao phân số θ/360 đúng cho cả diện tích và độ dài cung. Nói tại sao chu vi hình quạt không chỉ là độ dài cung của nó.",
      "modelAnswer": "Hình quạt là phần đường tròn quét bởi một góc θ. Vậy nó là θ/360 của cả đường tròn. Phân số đó áp dụng cho diện tích πr². Nó cũng áp dụng cho chu vi 2πr. Cả hai đều là thuộc tính của cùng một cái toàn thể. Cung chỉ là phần cong của đường biên. Chu vi còn gồm hai bán kính. Chúng chạy từ tâm đến hai đầu mút của cung. Vậy chu vi là cung cộng 2r.",
      "marking": [
        "Giải thích hình quạt là cùng một phân số của cả đường tròn ở cả hai đại lượng.",
        "Nêu πr² và 2πr là hai cái toàn thể mà phân số nhân vào.",
        "Phân biệt cung với hai bán kính thẳng trong chu vi."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một đường chạy có hai đoạn thẳng dài 80 m và hai đầu nửa đường tròn bán kính 30 m. Tính tổng độ dài một vòng chạy. Tìm diện tích được bao. Nói phần nào dùng công thức đường tròn và phần nào không.",
      "whyItTransfers": "Bài học chỉ xét một hình quạt. Đường chạy kết hợp phần thẳng và phần cong, lại hỏi cả đường biên lẫn diện tích, nên người học phải tách hình và tránh áp dụng công thức hình quạt cho hình chữ nhật.",
      "answer": "Hai nửa đường tròn ghép thành một đường tròn đầy đủ bán kính 30: chu vi 60π m, diện tích 900π m². Hai đoạn thẳng thêm 160 m vào đường biên. Hình chữ nhật ở giữa có kích thước 80 m × 60 m, diện tích 4800 m². Tổng một vòng = 160 + 60π m; tổng diện tích = 4800 + 900π m².",
      "marking": [
        "Ghép hai nửa đường tròn thành một đường tròn và dùng đúng chu vi và diện tích.",
        "Cộng cả hai đoạn thẳng vào đường biên.",
        "Tách riêng diện tích hình chữ nhật với diện tích phần đường tròn."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Hình quạt 90° là bao nhiêu phần của đường tròn?",
      "answer": "Một phần tư, vì 90/360 = 1/4.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Công thức độ dài cung của hình quạt là gì?",
      "answer": "(θ/360) × 2πr, tức cùng phân số đó của chu vi.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hai phần nào tạo nên chu vi của hình quạt?",
      "answer": "Cung và hai bán kính, nên chu vi = cung + 2r.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Em có dùng được θ/360 để tìm phân số đường tròn mà hình quạt chiếm không?",
    "Em có tính được độ dài cung bằng θ/360 × 2πr và diện tích hình quạt bằng θ/360 × πr² không?",
    "Em có tìm được chu vi hình quạt bằng cách cộng cung với hai bán kính không?",
    "Em có kiểm tra được kết quả hình quạt so với cả đường tròn và dùng đúng đơn vị không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mọi biểu thức, bảng và hình vẽ đều được diễn đạt lại bằng lời, nên người đọc không nhìn được bố cục vẫn nghe được mỗi phần biểu diễn điều gì."
    },
    {
      "need": "motor",
      "alternative": "Câu trả lời được gõ vào ô thường hoặc chọn bằng nút chuẩn; không cần kéo, vẽ hay di chuyển con trỏ theo thời gian."
    },
    {
      "need": "dyslexia",
      "alternative": "Bài giải được chia thành những dòng ngắn có nhãn, và thuật ngữ mới được định nghĩa ngay chỗ xuất hiện đầu tiên thay vì ở bảng thuật ngữ riêng."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "The explanation, examples, practice, assessment, transfer task and retrieval prompts are original to OpenMind."
    },
    {
      "sourceId": "curriculum-citation",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published curriculum for GCSE Mathematics, geometry and measures: arcs, sectors and circles.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-12",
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

export const VIETNAMESE_TITLE = "Cung, hình quạt và đường tròn";
