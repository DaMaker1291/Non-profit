import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Công, công suất và hiệu suất
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "conceptId": "work-power",
  "subject": "physics",
  "curriculum": {
    "reference": "Vật lí GCSE, năng lượng: công, công suất và hiệu suất",
    "level": "Giai đoạn 4",
    "note": "Phạm vi tham chiếu nội dung môn Vật lí GCSE đã công bố về công, công suất và hiệu suất. Các ví dụ về nâng vật và máy móc là nguyên bản của OpenMind."
  },
  "objectives": [
    {
      "statement": "Tính công thực hiện khi một lực làm vật dịch chuyển một quãng đường theo hướng của lực.",
      "evidence": "Với một vật khối lượng 2 kg được nâng lên 1.5 m, người học tính được công thắng trọng lực là 29.4 J."
    },
    {
      "statement": "Tính công suất bằng công thực hiện chia cho thời gian và nêu đơn vị.",
      "evidence": "Người học tính được rằng thực hiện 29.4 J công trong 0.5 s cần công suất 58.8 W."
    },
    {
      "statement": "Tính hiệu suất bằng đầu ra có ích chia cho đầu vào tổng cộng và giải thích năng lượng còn lại đi đâu.",
      "evidence": "Người học tính được hiệu suất 0.75 cho một động cơ dùng 200 J để sinh ra 150 J công có ích và giải thích được 50 J đã truyền ra môi trường xung quanh."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "energy-conservation"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Nguyên lí bảo toàn năng lượng được phát biểu như thế nào?",
        "answer": "Năng lượng không thể tự sinh ra hay tự mất đi; nó chỉ được truyền giữa các dạng dự trữ, còn tổng năng lượng thì không đổi.",
        "targets": [
          "energy-conservation"
        ]
      },
      {
        "id": "d2",
        "question": "Thế năng hấp dẫn là gì và được tính như thế nào?",
        "answer": "Là năng lượng dự trữ của một vật được nâng lên trong trường hấp dẫn; gần mặt đất, nó được tính bằng mgh.",
        "targets": [
          "energy-conservation"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Nâng một chiếc hộp lên giá và vác nó lên thang có thể thực hiện cùng một công thắng trọng lực, nhưng vác lên thang mất nhiều thời gian hơn. Công đo năng lượng mà lực đã truyền đi; công suất đo tốc độ truyền năng lượng đó. Một bóng đèn 60 W truyền 60 J mỗi giây, còn một ấm đun 1,200 W truyền cũng 60 J đó chỉ trong một phần hai mươi giây.",
    "why": "Công và công suất thường bị dùng lẫn như nhau để chỉ sự vất vả, và điều đó che mất phần vật lí. Công là lực nhân với độ dịch chuyển theo hướng của lực, nên mang một chiếc hộp theo phương ngang không thực hiện công thắng trọng lực dù việc đó rất mỏi. Công suất là tốc độ truyền năng lượng, còn hiệu suất so sánh đầu ra có ích với đầu vào tổng cộng."
  },
  "explanation": [
    {
      "heading": "Công là lực nhân với độ dịch chuyển theo hướng của lực",
      "paragraphs": [
        "Một lực thực hiện công khi nó làm vật dịch chuyển dọc theo đường tác dụng của chính nó. Công thức là W = Fs. F là lực tính bằng niutơn, còn s là độ dịch chuyển tính bằng mét. Độ dịch chuyển phải được đo dọc theo lực. Đơn vị là jun, tức một niutơn mét. Nâng một vật khối lượng 2 kg lên 1.5 m. Trọng lượng là 2 × 9.8 = 19.6 N. Khi đó công là 19.6 × 1.5 = 29.4 J. Công đó chính là năng lượng được đưa vào dạng dự trữ thế năng hấp dẫn. Hạ vật xuống cùng một quãng đường thì dạng dự trữ đó trả lại năng lượng.",
        "Lực và độ dịch chuyển phải cùng hướng thì cả quãng đường mới được tính. Một chiếc hộp được mang ngang qua phòng không tăng độ cao. Trọng lượng của nó hút thẳng xuống, còn chuyển động lại theo phương ngang. Hai phương này vuông góc, nên trọng lượng không thực hiện công. Công thức giả định lực không đổi. Nó cũng giả định lực hướng dọc theo chuyển động. Khi không như vậy, chỉ dùng thành phần của lực dọc theo đường đó. Một xe đẩy được đẩy dọc theo sàn là trường hợp đơn giản. Lực đẩy tác dụng dọc theo chuyển động, nên toàn bộ lực đẩy được tính. Lực ma sát tác dụng ngược chiều, nên ma sát thực hiện công âm. Người mang hộp vẫn thấy mỏi. Các sợi cơ thực hiện công bên trong, và đó là một lực khác."
      ],
      "taught": {
        "paragraphs": [
          "Một lực thực hiện công khi nó làm vật dịch chuyển dọc theo đường tác dụng của chính nó. Công thức là W = Fs. F là lực tính bằng niutơn, còn s là độ dịch chuyển tính bằng mét. Độ dịch chuyển phải được đo dọc theo lực. Đơn vị là jun, tức một niutơn mét.",
          "Nâng một vật khối lượng 2 kg lên 1.5 m. Trọng lượng là 2 × 9.8 = 19.6 N. Khi đó công là 19.6 × 1.5 = 29.4 J. Công đó chính là năng lượng được đưa vào dạng dự trữ thế năng hấp dẫn. Hạ vật xuống cùng một quãng đường thì dạng dự trữ đó trả lại năng lượng.",
          "Lực và độ dịch chuyển phải cùng hướng thì cả quãng đường mới được tính. Một chiếc hộp được mang ngang qua phòng không tăng độ cao. Trọng lượng của nó hút thẳng xuống, còn chuyển động lại theo phương ngang. Hai phương này vuông góc, nên trọng lượng không thực hiện công.",
          "Công thức giả định lực không đổi. Nó cũng giả định lực hướng dọc theo chuyển động. Khi không như vậy, chỉ dùng thành phần của lực dọc theo đường đó. Một xe đẩy được đẩy dọc theo sàn là trường hợp đơn giản. Lực đẩy tác dụng dọc theo chuyển động, nên toàn bộ lực đẩy được tính. Lực ma sát tác dụng ngược chiều, nên ma sát thực hiện công âm.",
          "Người mang hộp vẫn thấy mỏi. Các sợi cơ thực hiện công bên trong, và đó là một lực khác."
        ],
        "keyTerms": [
          "công",
          "độ dịch chuyển",
          "jun"
        ],
        "question": "Một lực 50 N làm một thùng hàng dịch chuyển 4 m theo hướng của lực. Công thực hiện là bao nhiêu?",
        "choices": [
          {
            "text": "200 J",
            "correct": true,
            "why": "W = F s = 50 N × 4 m = 200 J."
          },
          {
            "text": "54 J",
            "correct": false,
            "why": "Phải nhân lực với quãng đường, không phải cộng chúng."
          },
          {
            "text": "12.5 J",
            "correct": false,
            "why": "Kết quả này là chia lực cho quãng đường thay vì nhân."
          },
          {
            "text": "200 N",
            "correct": false,
            "why": "Công được đo bằng jun, không phải niutơn."
          }
        ],
        "why": "Công là lực nhân với độ dịch chuyển theo hướng của lực.",
        "rule": "Công là W = Fs, đo bằng jun, và chỉ độ dịch chuyển dọc theo lực mới được tính.",
        "quickGo": {
          "prompt": "Một chiếc hộp được mang ngang qua phòng ở độ cao không đổi. Trọng lực thực hiện công bao nhiêu lên nó?",
          "choices": [
            {
              "text": "Bằng không, vì trọng lực vuông góc với chuyển động",
              "correct": true,
              "why": "Trọng lượng hướng xuống, còn chuyển động theo phương ngang, nên không có độ dịch chuyển dọc theo lực."
            },
            {
              "text": "m g h, vì chiếc hộp có trọng lượng",
              "correct": false,
              "why": "Độ cao không thay đổi, nên độ dịch chuyển theo phương thẳng đứng bằng không."
            },
            {
              "text": "Bằng lực nhân với chiều dài căn phòng",
              "correct": false,
              "why": "Lực và độ dịch chuyển vuông góc, nên thành phần của chúng dọc theo lực bằng không."
            },
            {
              "text": "Công âm",
              "correct": false,
              "why": "Ở đây trọng lực thực hiện công bằng không, không phải công âm."
            }
          ],
          "why": ""
        },
        "formula": {
          "notation": "W = Fs",
          "meaning": "W là công tính bằng jun, F là lực tính bằng niutơn, s là độ dịch chuyển tính bằng mét dọc theo lực.",
          "example": "Một trọng lượng 19.6 N được nâng 1.5 m cho W = 19.6 × 1.5 = 29.4 J."
        }
      }
    },
    {
      "heading": "Công suất là tốc độ thực hiện công",
      "paragraphs": [
        "Công suất là P = W/t, được đo bằng oát. Một oát là một jun trên giây. Thực hiện 29.4 J công trong 0.5 s thì cần 58.8 W. Cùng công đó làm trong 2 s thì chỉ cần 14.7 W. Năng lượng truyền đi là như nhau. Chỉ có tốc độ thay đổi. Một bóng đèn 60 W truyền 60 J mỗi giây. Một ấm đun 1,200 W truyền 60 J trong một phần hai mươi giây. Máy mạnh hơn không phải lúc nào cũng thực hiện nhiều công hơn. Nó thực hiện cùng công đó nhanh hơn. Tổng công bằng công suất nhân thời gian, nên W = Pt.",
        "Ý tưởng này đúng cho mọi dạng dự trữ hay truyền năng lượng. Công suất điện là P = VI. Công suất cơ của một lực không đổi là P = Fv. Điểm chung là năng lượng trên mỗi giây. Phép tính này giả định tốc độ không đổi. Một thang máy đi lên với tốc độ đều có công suất đều. Thang máy khởi hành từ trạng thái nghỉ thì không. Khi tốc độ thay đổi, hãy dùng công suất trung bình. Bạn cũng có thể tính năng lượng cho từng đoạn rồi cộng lại."
      ],
      "taught": {
        "paragraphs": [
          "Công suất là P = W/t, được đo bằng oát. Một oát là một jun trên giây. Thực hiện 29.4 J công trong 0.5 s thì cần 58.8 W. Cùng công đó làm trong 2 s thì chỉ cần 14.7 W.",
          "Năng lượng truyền đi là như nhau. Chỉ có tốc độ thay đổi. Một bóng đèn 60 W truyền 60 J mỗi giây. Một ấm đun 1,200 W truyền 60 J trong một phần hai mươi giây. Máy mạnh hơn không phải lúc nào cũng thực hiện nhiều công hơn. Nó thực hiện cùng công đó nhanh hơn.",
          "Tổng công bằng công suất nhân thời gian, nên W = Pt. Ý tưởng này đúng cho mọi dạng dự trữ hay truyền năng lượng. Công suất điện là P = VI. Công suất cơ của một lực không đổi là P = Fv. Điểm chung là năng lượng trên mỗi giây.",
          "Phép tính này giả định tốc độ không đổi. Một thang máy đi lên với tốc độ đều có công suất đều. Thang máy khởi hành từ trạng thái nghỉ thì không. Khi tốc độ thay đổi, hãy dùng công suất trung bình. Bạn cũng có thể tính năng lượng cho từng đoạn rồi cộng lại."
        ],
        "keyTerms": [
          "công suất",
          "oát",
          "công suất trung bình"
        ],
        "question": "Một máy thực hiện 600 J công trong 3 s. Công suất của máy là bao nhiêu?",
        "choices": [
          {
            "text": "200 W",
            "correct": true,
            "why": "P = W ÷ t = 600 J ÷ 3 s = 200 W."
          },
          {
            "text": "1,800 W",
            "correct": false,
            "why": "Chỉ nhân công với thời gian khi muốn tính năng lượng từ công suất; ở đây phải chia."
          },
          {
            "text": "600 W",
            "correct": false,
            "why": "Phải chia cho 3 s chứ không chỉ lấy 600 J."
          },
          {
            "text": "200 J",
            "correct": false,
            "why": "Công suất được đo bằng oát, không phải jun."
          }
        ],
        "why": "Công suất là công chia cho thời gian.",
        "rule": "Công suất là P = W/t, đo bằng oát, và nó đo tốc độ truyền năng lượng.",
        "quickGo": {
          "prompt": "Một động cơ 2,000 W chạy trong 1 s. Một động cơ 100 W chạy trong 100 s. Động cơ nào thực hiện nhiều công hơn?",
          "choices": [
            {
              "text": "Động cơ 100 W, với 10,000 J",
              "correct": true,
              "why": "W = P t: 2,000 × 1 = 2,000 J, còn 100 × 100 = 10,000 J."
            },
            {
              "text": "Động cơ 2,000 W, vì nó mạnh hơn",
              "correct": false,
              "why": "Công suất là tốc độ. Tổng công còn phụ thuộc vào thời gian chạy."
            },
            {
              "text": "Hai động cơ thực hiện cùng một công",
              "correct": false,
              "why": "2,000 J và 10,000 J không bằng nhau."
            },
            {
              "text": "Cả hai đều không thực hiện công",
              "correct": false,
              "why": "Cả hai đều truyền năng lượng, nên cả hai đều thực hiện công."
            }
          ],
          "why": ""
        },
        "formula": {
          "notation": "P = W/t",
          "meaning": "P là công suất tính bằng oát, W là công tính bằng jun, t là thời gian tính bằng giây.",
          "example": "29.4 J được truyền trong 0.5 s cho 58.8 W."
        }
      }
    },
    {
      "heading": "Hiệu suất so sánh đầu ra có ích với đầu vào tổng cộng",
      "paragraphs": [
        "Hiệu suất so sánh đầu ra có ích với đầu vào tổng cộng. Lấy năng lượng có ích chia cho năng lượng được cung cấp. Một động cơ tiêu thụ 200 J và sinh ra 150 J công có ích. Hiệu suất của nó là 150/200 = 0.75. Nhân với 100 để viết thành 75%. 50 J còn lại không hề mất đi. Nó được truyền ra môi trường xung quanh, chủ yếu dưới dạng nhiệt và âm thanh. Một máy thực tế không thể có hiệu suất lớn hơn 1.",
        "Mô hình giả định đầu vào và đầu ra ứng với cùng một khoảng thời gian. Nó cũng giả định ta đã tính đến mọi dạng dự trữ năng lượng. Khi sạc điện thoại, bộ sạc nóng lên. Vì vậy phần có ích của đầu vào nhỏ hơn 1. Năng lượng cũng có thể nằm lại bên trong máy một lúc. Khi đó một phép đo ngắn có thể cho kết quả lớn hơn 1, trông như không thể xảy ra. Đó không phải là định luật bị sai. Năng lượng còn thiếu nằm ở một dạng dự trữ mà ta đã bỏ sót. Đo trong khoảng thời gian đủ dài thì tổng lại cân bằng."
      ],
      "taught": {
        "paragraphs": [
          "Hiệu suất so sánh đầu ra có ích với đầu vào tổng cộng. Lấy năng lượng có ích chia cho năng lượng được cung cấp. Một động cơ tiêu thụ 200 J và sinh ra 150 J công có ích. Hiệu suất của nó là 150/200 = 0.75. Nhân với 100 để viết thành 75%.",
          "50 J còn lại không hề mất đi. Nó được truyền ra môi trường xung quanh, chủ yếu dưới dạng nhiệt và âm thanh. Một máy thực tế không thể có hiệu suất lớn hơn 1.",
          "Mô hình giả định đầu vào và đầu ra ứng với cùng một khoảng thời gian. Nó cũng giả định ta đã tính đến mọi dạng dự trữ năng lượng. Khi sạc điện thoại, bộ sạc nóng lên. Vì vậy phần có ích của đầu vào nhỏ hơn 1.",
          "Năng lượng cũng có thể nằm lại bên trong máy một lúc. Khi đó một phép đo ngắn có thể cho kết quả lớn hơn 1, trông như không thể xảy ra. Đó không phải là định luật bị sai. Năng lượng còn thiếu nằm ở một dạng dự trữ mà ta đã bỏ sót. Đo trong khoảng thời gian đủ dài thì tổng lại cân bằng."
        ],
        "keyTerms": [
          "hiệu suất",
          "đầu ra có ích",
          "đầu vào tổng cộng"
        ],
        "question": "Một động cơ dùng 200 J và sinh ra 150 J công có ích. Hiệu suất của nó là bao nhiêu?",
        "choices": [
          {
            "text": "75%",
            "correct": true,
            "why": "Hiệu suất = 150 ÷ 200 = 0.75, tức 75%."
          },
          {
            "text": "50%",
            "correct": false,
            "why": "Kết quả này dùng 50 J bị thất thoát, không phải 150 J đầu ra có ích."
          },
          {
            "text": "133%",
            "correct": false,
            "why": "Hiệu suất không thể vượt quá 100%; phải chia phần có ích cho đầu vào tổng cộng."
          },
          {
            "text": "150%",
            "correct": false,
            "why": "Phải chia cho đầu vào tổng cộng 200 J, không phải lấy đầu ra có ích làm phần trăm."
          }
        ],
        "why": "Hiệu suất là đầu ra có ích chia cho đầu vào tổng cộng.",
        "rule": "Hiệu suất so sánh đầu ra có ích với đầu vào tổng cộng và không thể vượt quá 1.",
        "quickGo": {
          "prompt": "Một bóng đèn dùng 100 J năng lượng điện và tạo ra 20 J ánh sáng có ích. Hiệu suất của nó là bao nhiêu?",
          "choices": [
            {
              "text": "20%",
              "correct": true,
              "why": "20 ÷ 100 = 0.2, tức 20%."
            },
            {
              "text": "80%",
              "correct": false,
              "why": "80% là phần truyền ra môi trường xung quanh, không phải phần có ích."
            },
            {
              "text": "5%",
              "correct": false,
              "why": "Kết quả này chia đầu vào tổng cộng cho đầu ra có ích, ngược chiều."
            },
            {
              "text": "100%",
              "correct": false,
              "why": "Chỉ 20 J trong 100 J là ánh sáng có ích."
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
      "kind": "physics.equation",
      "body": "W là công tính bằng jun; F là lực tính bằng niutơn; s là quãng đường tính bằng mét. Phương trình W = Fs nói rằng công bằng lực nhân với quãng đường.",
      "notation": "W = Fs",
      "caption": "Một trọng lượng 19.6 N được nâng 1.5 m cho W = 19.6 × 1.5 = 29.4 J. Độ dịch chuyển phải dọc theo lực."
    },
    {
      "id": "r2",
      "kind": "physics.equation",
      "body": "P là công suất tính bằng oát; W là công tính bằng jun; t là thời gian tính bằng giây. Phương trình P = W/t nói rằng công suất bằng công chia cho thời gian.",
      "notation": "P = W/t",
      "caption": "29.4 J được truyền trong 0.5 s cho 58.8 W. Cùng công đó làm trong 2 s chỉ cho 14.7 W, vì tốc độ thấp hơn."
    },
    {
      "id": "r3",
      "kind": "physics.units",
      "body": "W là công tính bằng J; P là công suất tính bằng W; F là lực tính bằng N; s là quãng đường tính bằng m; t là thời gian tính bằng s. Phần chú giải cho thấy các đơn vị đó trong W = Fs và P = W/t.",
      "notation": "W: J · P: W · F: N · s: m · t: s",
      "caption": "Một jun là một niutơn mét, và một oát là một jun trên giây. Chia jun cho giây được oát; nhân niutơn với mét được jun."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Một vật khối lượng 2 kg được nâng thẳng đứng lên 1.5 m. Tính công thắng trọng lực, lấy g = 9.8 N/kg.",
      "steps": [
        {
          "move": "Tính trọng lượng: W = mg = 2 kg × 9.8 N/kg = 19.6 N.",
          "why": "Lực nâng phải cân bằng với trọng lượng để nâng vật với tốc độ đều, nên lực cần thiết chính là trọng lượng."
        },
        {
          "move": "Dùng công = lực × quãng đường: W = 19.6 N × 1.5 m.",
          "why": "Độ dịch chuyển theo phương thẳng đứng, cùng hướng với lực nâng, nên cả quãng đường đều được tính."
        },
        {
          "move": "Thay số: W = 29.4 J.",
          "why": "Jun là đơn vị của năng lượng được truyền đi. Công đó được dự trữ dưới dạng thế năng hấp dẫn."
        }
      ],
      "answer": "Công thắng trọng lực là 29.4 J."
    },
    {
      "id": "w2",
      "prompt": "Một động cơ dùng 200 J năng lượng điện và sinh ra 150 J công cơ học có ích. Tính hiệu suất và năng lượng bị thất thoát.",
      "steps": [
        {
          "move": "Dùng hiệu suất = đầu ra có ích / đầu vào tổng cộng = 150 J / 200 J.",
          "why": "Hiệu suất so sánh năng lượng có ích với tổng năng lượng được cung cấp. Hai đại lượng phải cùng đơn vị."
        },
        {
          "move": "Chia: hiệu suất = 0.75, tức 75%.",
          "why": "Tỉ số này không có đơn vị. Nhân với 100 để biểu diễn dưới dạng phần trăm."
        },
        {
          "move": "Năng lượng thất thoát = 200 J − 150 J = 50 J.",
          "why": "Theo định luật bảo toàn năng lượng, phần năng lượng còn thiếu được truyền ra môi trường xung quanh, thường dưới dạng nhiệt và âm thanh, chứ không bị mất đi."
        }
      ],
      "answer": "Hiệu suất là 0.75, và 50 J được truyền ra môi trường xung quanh."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Mang hộp theo phương ngang vẫn thực hiện công thắng trọng lực vì người mang thấy mỏi.",
      "whyItFails": "Trọng lượng tác dụng thẳng xuống trong khi độ dịch chuyển theo phương ngang, nên lực và độ dịch chuyển vuông góc và công thắng trọng lực bằng không. Sự mỏi đến từ việc cơ bắp thực hiện công bên trong và từ việc tăng tốc, nâng đỡ chiếc hộp, chứ không phải từ việc nâng nó lên.",
      "correction": "Chỉ dùng thành phần của lực dọc theo độ dịch chuyển. Với việc mang ngang ở độ cao không đổi, trọng lượng theo phương thẳng đứng không có độ dịch chuyển theo hướng của nó.",
      "contrast": {
        "wrong": "Mang hộp ngang qua phòng thực hiện công bằng mgh.",
        "right": "Mang hộp ở độ cao không đổi không thực hiện công thắng trọng lực; nâng nó lên thì có."
      }
    },
    {
      "id": "m2",
      "belief": "Máy mạnh hơn luôn thực hiện nhiều công hơn.",
      "whyItFails": "Công suất là tốc độ thực hiện công, không phải tổng công. Một động cơ 2,000 W chạy 1 s thực hiện 2,000 J, còn động cơ 100 W chạy 100 s thực hiện 10,000 J. Máy mạnh hơn có thể làm việc nhanh hơn, nhưng tổng công còn phụ thuộc vào thời gian.",
      "correction": "Nhân công suất với thời gian để so sánh tổng công. Dùng P = W/t và biến đổi thành W = Pt khi biết công suất và thời gian.",
      "contrast": {
        "wrong": "Động cơ 2,000 W thực hiện nhiều công hơn vì công suất của nó cao hơn.",
        "right": "Tổng công phụ thuộc vào công suất và thời gian; động cơ 100 W chạy lâu hơn có thể thực hiện nhiều công hơn."
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Một lực 50 N làm thùng hàng dịch chuyển 4 m theo hướng của lực. Tính công thực hiện.",
      "hint": "Nhân lực (niutơn) với quãng đường (mét).",
      "answer": "W = 50 N × 4 m = 200 J.",
      "feedback": {
        "correct": "Bạn đã nhân lực với độ dịch chuyển và ghi năng lượng bằng jun.",
        "incorrect": "Công là 50 × 4 = 200 J. Chia cho quãng đường sẽ ra lực, không phải công."
      }
    },
    {
      "id": "p2",
      "prompt": "Một máy thực hiện 600 J công trong 3 s. Tính công suất của máy.",
      "hint": "Chia công (jun) cho thời gian (giây).",
      "answer": "P = 600 J / 3 s = 200 W.",
      "feedback": {
        "correct": "Bạn đã chia công cho thời gian và giữ đơn vị oát.",
        "incorrect": "Công suất là 600/3 = 200 W. Nhân sẽ cho 1,800 J s, không phải công suất."
      }
    },
    {
      "id": "p3",
      "prompt": "Một bóng đèn dùng 100 J năng lượng điện và tạo ra 20 J ánh sáng có ích. Hiệu suất của nó là bao nhiêu?",
      "hint": "Chia đầu ra có ích cho đầu vào tổng cộng, rồi nhân với 100 nếu muốn viết dưới dạng phần trăm.",
      "answer": "20/100 = 0.2, tức 20%.",
      "feedback": {
        "correct": "Bạn đã so sánh đầu ra có ích với đầu vào tổng cộng.",
        "incorrect": "Hiệu suất là 20 J / 100 J = 0.2. 80 J còn lại được truyền đi dưới dạng nhiệt."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tính công khi nâng 5 kg lên 2.0 m. Lấy g = 9.8 N/kg. Nêu đơn vị.",
      "modelAnswer": "98 J",
      "marking": [
        "Tính trọng lượng là 5 × 9.8 = 49 N.",
        "Nhân với 2.0 m để được 98 J kèm đơn vị."
      ],
      "check": {
        "accepted": [
          "98 J",
          "98J"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Một máy truyền 900 J năng lượng trong 6.0 s. Tính công suất của máy và nêu đơn vị.",
      "modelAnswer": "150 W",
      "marking": [
        "Dùng P = W/t.",
        "Chia 900 cho 6.0 để được 150 W kèm đơn vị."
      ],
      "check": {
        "accepted": [
          "150 W",
          "150W"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "short-answer",
      "prompt": "Một động cơ dùng 500 J năng lượng điện và sinh ra 375 J công cơ học có ích. Tính hiệu suất dưới dạng phân số và cho biết nó có nhỏ hơn 1 hay không.",
      "modelAnswer": "0.75, nhỏ hơn 1",
      "marking": [
        "Dùng hiệu suất = đầu ra có ích / đầu vào tổng cộng.",
        "Chia 375 cho 500 để được 0.75 và nêu rằng 0.75 < 1."
      ],
      "check": {
        "accepted": [
          "0.75, which is below 1",
          "0.75 (below 1)",
          "75%, below 1",
          "0.75",
          "75%",
          "0.75 (75%)"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Giải thích vì sao mang hộp theo phương ngang không thực hiện công thắng trọng lực. Giải thích vì sao hiệu suất không thể vượt quá 1.",
      "modelAnswer": "Trọng lượng tác dụng theo phương thẳng đứng trong khi độ dịch chuyển theo phương ngang, nên lực không có thành phần dọc theo độ dịch chuyển và công thắng trọng lực bằng không. Hiệu suất là đầu ra có ích chia cho đầu vào tổng cộng. Năng lượng được bảo toàn, nên đầu ra có ích không thể lớn hơn đầu vào tổng cộng; phần chênh lệch được truyền ra môi trường xung quanh, và hiệu suất lớn hơn 1 sẽ có nghĩa là năng lượng được tạo ra.",
      "marking": [
        "Giải thích rằng với việc mang ngang, lực và độ dịch chuyển vuông góc với nhau.",
        "Định nghĩa hiệu suất là đầu ra có ích trên đầu vào tổng cộng.",
        "Dùng định luật bảo toàn năng lượng để loại trừ hiệu suất lớn hơn 1."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một máy bơm nâng 30 kg nước lên độ cao 5 m mỗi 10 s. Tính công thực hiện mỗi giây và công suất có ích của máy bơm. Tính hiệu suất nếu máy bơm tiêu thụ 200 W. Nêu một giả thiết.",
      "whyItTransfers": "Bài học tính công và công suất cho một lần nâng. Máy bơm lặp lại việc nâng liên tục, nên người học phải kết hợp mgh với tốc độ rồi so sánh công suất có ích với công suất đầu vào.",
      "answer": "Công mỗi lần nâng = mgh = 30 × 9.8 × 5 = 1,470 J. Làm việc này mỗi 10 s cho công suất có ích 147 W. Hiệu suất = 147/200 = 0.735, tức 73.5%. Phép tính giả định nước được nâng với tốc độ đều, toàn bộ nước được nâng đều lên cùng độ cao, và bỏ qua các hao phí khác ngoài phần chênh lệch giữa đầu vào và đầu ra.",
      "marking": [
        "Tính công mỗi lần nâng là 1,470 J.",
        "Chia cho 10 s để được 147 W.",
        "Chia công suất có ích cho công suất đầu vào để được khoảng 73.5% và nêu một giả thiết."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Công là gì và đơn vị của công là gì?",
      "answer": "Công là lực nhân với độ dịch chuyển theo hướng của lực, được đo bằng jun.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Công suất là gì và được tính như thế nào?",
      "answer": "Công suất là tốc độ truyền năng lượng, P = W/t, được đo bằng oát.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hiệu suất được tính như thế nào?",
      "answer": "Năng lượng đầu ra có ích chia cho năng lượng đầu vào tổng cộng, thường được biểu diễn dưới dạng phần trăm.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Em có thể tính công bằng W = Fs và giải thích vì sao mang vật theo phương ngang không thực hiện công thắng trọng lực không?",
    "Em có thể tính công suất bằng P = W/t không?",
    "Em có thể giải thích vì sao máy mạnh hơn không phải lúc nào cũng thực hiện nhiều công hơn không?",
    "Em có thể tính hiệu suất và nói năng lượng thất thoát đi đâu không?"
  ],
  "contract": "openmind.lesson/1.0",
  "version": "1.0.0",
  "declaredStatus": "draft",
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mọi biểu thức, bảng và đồ thị đều được diễn đạt bằng lời, nên người đọc không nhìn thấy bố cục vẫn nghe được mỗi phần biểu diễn điều gì."
    },
    {
      "need": "motor",
      "alternative": "Câu trả lời được gõ vào ô thông thường hoặc chọn bằng nút chuẩn; không cần kéo thả, vẽ hay di chuyển con trỏ theo thời gian."
    },
    {
      "need": "dyslexia",
      "alternative": "Phần lời giải được chia thành các dòng ngắn có nhãn, và thuật ngữ mới được định nghĩa ngay khi xuất hiện lần đầu thay vì để trong bảng thuật ngữ riêng."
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
      "attribution": "Scope cited against the published curriculum for GCSE Physics, energy: work, power and efficiency.",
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

export const VIETNAMESE_TITLE = "Công, công suất và hiệu suất";
