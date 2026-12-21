import type { AuthoredLesson } from "../../../lesson-contract";

export const VIETNAMESE_LESSON: AuthoredLesson = {
  "conceptId": "sound-acoustics",
  "subject": "physics",
  "curriculum": {
    "reference": "Vật lí GCSE, chuyên đề sóng: âm thanh, tiếng vang, tần số và cộng hưởng",
    "level": "Giai đoạn 4 (Key Stage 4)",
    "note": "Phạm vi trích dẫn theo nội dung môn Vật lí GCSE đã công bố về sóng âm và tiếng vang. Các ví dụ về tiếng vang và ống là nguyên bản."
  },
  "objectives": [
    {
      "statement": "Giải thích rằng âm thanh là sóng dọc và cần có môi trường truyền.",
      "evidence": "Người học giải thích rằng các hạt dao động song song với phương truyền và không có hạt thì không có âm thanh."
    },
    {
      "statement": "Dùng hệ thức tiếng vang để tính khoảng cách từ thời gian đo được.",
      "evidence": "Với độ trễ tiếng vang 0.6 s và tốc độ 340 m/s, người học chia đôi và tính được bức tường cách 102 m."
    },
    {
      "statement": "Dùng v = fλ để liên hệ tốc độ, tần số và bước sóng của âm thanh.",
      "evidence": "Với âm thanh 170 Hz truyền với tốc độ 340 m/s, người học tính được bước sóng 2 m."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "waves-basics"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Sóng ngang và sóng dọc khác nhau ở điểm nào?",
        "answer": "Với sóng ngang, dao động vuông góc với phương truyền. Với sóng dọc, dao động theo đúng phương truyền.",
        "targets": [
          "waves-basics"
        ]
      },
      {
        "id": "d2",
        "question": "Tần số sóng đo đại lượng nào?",
        "answer": "Số dao động toàn phần trong một giây, tính bằng hertz.",
        "targets": [
          "waves-basics"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Tiếng chuông trong một bình thủy tinh sẽ nhỏ dần khi không khí bị hút ra ngoài. Chuông vẫn rung, nhưng không còn gì để truyền dao động tới tai bạn. Âm thanh là sóng áp suất truyền trong môi trường, không phải một chất tự nó di chuyển. Trong không khí, âm thanh truyền với tốc độ khoảng 340 m/s. Tiếng vang từ bức tường cách 100 m quay về sau khoảng nửa giây.",
    "why": "Âm thanh là chủ đề sóng mà ở đó môi trường truyền đóng vai trò quan trọng nhất. Tần số quyết định độ cao, biên độ quyết định độ to và môi trường quyết định tốc độ. Tiếng vang biến tốc độ đó thành phép đo khoảng cách. Sóng dừng trong ống và trên dây lí giải các nốt nhạc. Bài học này nối mô hình hạt với các phép đo."
  },
  "explanation": [
    {
      "heading": "Âm thanh là sóng áp suất dọc",
      "paragraphs": [
        "Một nguồn rung đẩy và kéo không khí xung quanh nó. Các hạt khí chuyển động qua lại dọc theo đúng đường mà âm thanh truyền. Các nhà khoa học gọi đó là sóng dọc. Các hạt chuyển động tụ lại với nhau ở một số chỗ và tản ra ở những chỗ khác. Những phần tụ lại gọi là nén. Những phần tản ra gọi là dãn. Các hạt không đi từ chuông đến tai bạn. Chúng chuyển lực đẩy cho các hạt bên cạnh. Nhờ vậy âm thanh đi qua cả căn phòng mà không cần không khí đến tai bạn.",
        "Âm thanh cần một vật liệu để truyền qua. Vật liệu đó gọi là môi trường truyền. Trong chân không không có hạt nào để nén. Vì thế chuông trong bình rỗng hoàn toàn không phát ra âm thanh. Chuông vẫn rung, nhưng không có gì mang dao động đi. Ánh sáng có thể truyền qua chân không, đó là lí do phim chiếu cảnh nổ im lặng trong vũ trụ. Mô hình đơn giản giả định không khí là môi trường liên tục và độ biến thiên áp suất nhỏ. Với khí rất loãng hoặc âm thanh rất to, ta cần một mô hình cẩn thận hơn."
      ],
      "taught": {
        "paragraphs": [
          "Một nguồn rung đẩy và kéo không khí xung quanh nó. Các hạt khí chuyển động qua lại dọc theo đúng đường mà âm thanh truyền. Các nhà khoa học gọi đó là sóng dọc.",
          "Các hạt chuyển động tụ lại với nhau ở một số chỗ và tản ra ở những chỗ khác. Những phần tụ lại gọi là nén. Những phần tản ra gọi là dãn.",
          "Các hạt không đi từ chuông đến tai bạn. Chúng chuyển lực đẩy cho các hạt bên cạnh. Nhờ vậy âm thanh đi qua cả căn phòng mà không cần không khí đến tai bạn.",
          "Âm thanh cần một vật liệu để truyền qua. Vật liệu đó gọi là môi trường truyền. Trong chân không không có hạt nào để nén. Vì thế chuông trong bình rỗng hoàn toàn không phát ra âm thanh.",
          "Chuông vẫn rung, nhưng không có gì mang dao động đi. Ánh sáng có thể truyền qua chân không, đó là lí do phim chiếu cảnh nổ im lặng trong vũ trụ. Mô hình đơn giản giả định không khí là môi trường liên tục và độ biến thiên áp suất nhỏ. Với khí rất loãng hoặc âm thanh rất to, ta cần một mô hình cẩn thận hơn."
        ],
        "keyTerms": [
          "sóng dọc",
          "nén",
          "dãn",
          "môi trường truyền"
        ],
        "question": "Vì sao âm thanh không thể truyền qua chân không?",
        "choices": [
          {
            "text": "Không có hạt nào để mang dao động đi",
            "correct": true,
            "why": "Âm thanh là sóng cơ học; chân không không có môi trường để nén và truyền nhiễu động đi tiếp."
          },
          {
            "text": "Vì âm thanh không phải là sóng",
            "correct": false,
            "why": "Âm thanh là sóng áp suất dọc."
          },
          {
            "text": "Vì ánh sáng truyền nhanh hơn",
            "correct": false,
            "why": "Tốc độ ánh sáng không liên quan; dù thế nào âm thanh vẫn cần môi trường truyền."
          },
          {
            "text": "Vì chân không quá lạnh",
            "correct": false,
            "why": "Nhiệt độ không phải lí do; chính việc không có hạt mới là lí do."
          }
        ],
        "why": "Âm thanh cần môi trường truyền vì nó được mang đi bởi dao động của các hạt.",
        "rule": "Âm thanh là sóng áp suất dọc và cần môi trường truyền để lan truyền.",
        "quickGo": {
          "prompt": "Trong sóng âm truyền trong không khí, các hạt khí chuyển động như thế nào?",
          "choices": [
            {
              "text": "Qua lại dọc theo phương truyền",
              "correct": true,
              "why": "Âm thanh là sóng dọc, nên các hạt dao động dọc theo đường sóng truyền."
            },
            {
              "text": "Lên xuống vuông góc với phương truyền",
              "correct": false,
              "why": "Đó là mô tả sóng ngang, không phải âm thanh trong không khí."
            },
            {
              "text": "Từ nguồn đi suốt đến tai bạn",
              "correct": false,
              "why": "Các hạt chuyển lực đẩy đi tiếp; chúng không đi hết cả quãng đường."
            },
            {
              "text": "Chúng hoàn toàn không chuyển động",
              "correct": false,
              "why": "Các hạt dao động quanh vị trí cân bằng của chúng."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Tần số là độ cao, biên độ là độ to",
      "paragraphs": [
        "Tần số là số lần không khí rung trong mỗi giây. Ta đo bằng hertz, nghĩa là số lần trong một giây. Tần số cao nghe thành âm cao. Tần số thấp nghe thành âm trầm. Hầu hết mọi người nghe được từ khoảng 20 Hz đến 20 kHz. Giới hạn trên giảm dần khi người ta lớn tuổi. Hạ âm nằm dưới ngưỡng nghe được. Siêu âm nằm trên ngưỡng đó. Cả hai đều vẫn là sóng âm và đều có thể đo được.",
        "Biên độ là độ lớn của sự biến thiên áp suất. Biên độ lớn hơn nghe thành âm to hơn. Độ to được đo bằng decibel, trên một thang chia tăng nhanh. Chỉ cần tăng vài decibel cũng có thể là năng lượng tăng rất nhiều. Gấp đôi biên độ không làm gấp đôi số đọc decibel. Môi trường truyền và nhiệt độ của nó quyết định tốc độ âm thanh. Trong không khí ở nhiệt độ phòng, âm thanh truyền với tốc độ khoảng 340 m/s. Âm thanh truyền nhanh hơn trong nước và nhanh hơn nữa trong thép."
      ],
      "taught": {
        "paragraphs": [
          "Tần số là số lần không khí rung trong mỗi giây. Ta đo bằng hertz, nghĩa là số lần trong một giây. Tần số cao nghe thành âm cao. Tần số thấp nghe thành âm trầm.",
          "Hầu hết mọi người nghe được từ khoảng 20 Hz đến 20 kHz. Giới hạn trên giảm dần khi người ta lớn tuổi. Hạ âm nằm dưới ngưỡng nghe được. Siêu âm nằm trên ngưỡng đó. Cả hai đều vẫn là sóng âm và đều có thể đo được.",
          "Biên độ là độ lớn của sự biến thiên áp suất. Biên độ lớn hơn nghe thành âm to hơn. Độ to được đo bằng decibel, trên một thang chia tăng nhanh. Chỉ cần tăng vài decibel cũng có thể là năng lượng tăng rất nhiều. Gấp đôi biên độ không làm gấp đôi số đọc decibel.",
          "Môi trường truyền và nhiệt độ của nó quyết định tốc độ âm thanh. Trong không khí ở nhiệt độ phòng, âm thanh truyền với tốc độ khoảng 340 m/s. Âm thanh truyền nhanh hơn trong nước và nhanh hơn nữa trong thép."
        ],
        "keyTerms": [
          "tần số",
          "độ cao",
          "biên độ",
          "độ to",
          "decibel"
        ],
        "question": "Một âm thanh trở nên to hơn nhưng vẫn giữ nguyên độ cao. Đại lượng nào đã thay đổi?",
        "choices": [
          {
            "text": "Biên độ tăng",
            "correct": true,
            "why": "Độ to do biên độ quyết định, nên âm to hơn có biên độ lớn hơn."
          },
          {
            "text": "Tần số tăng",
            "correct": false,
            "why": "Tần số quyết định độ cao. Độ cao không đổi nên tần số cũng không đổi."
          },
          {
            "text": "Tốc độ âm thanh tăng",
            "correct": false,
            "why": "Môi trường truyền quyết định tốc độ, không phải độ to."
          },
          {
            "text": "Bước sóng tăng gấp đôi",
            "correct": false,
            "why": "Thay đổi độ to là thay đổi biên độ, không phải thay đổi bước sóng."
          }
        ],
        "why": "Độ to do biên độ quyết định, còn độ cao do tần số quyết định.",
        "rule": "Tần số quyết định độ cao, biên độ quyết định độ to, môi trường truyền quyết định tốc độ.",
        "quickGo": {
          "prompt": "Một sóng âm có tần số 170 Hz và truyền với tốc độ 340 m/s. Bước sóng của nó là bao nhiêu?",
          "choices": [
            {
              "text": "2 m",
              "correct": true,
              "why": "λ = v ÷ f = 340 m/s ÷ 170 Hz = 2 m."
            },
            {
              "text": "170 m",
              "correct": false,
              "why": "Hãy chia tốc độ cho tần số, đừng lấy tần số làm kết quả."
            },
            {
              "text": "340 m",
              "correct": false,
              "why": "Đó là tốc độ, không phải bước sóng."
            },
            {
              "text": "0.5 m",
              "correct": false,
              "why": "Đó là chia tần số cho tốc độ, ngược công thức."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Tiếng vang và sóng dừng",
      "paragraphs": [
        "Tiếng vang là sự phản xạ âm thanh trên một bề mặt cứng. Âm thanh đi tới bức tường rồi quay lại. Nếu cả đi lẫn về mất t giây thì quãng đường tổng cộng là vt mét. Bức tường chỉ cách nửa quãng đó, nên d = vt/2. Một tiếng vỗ tay quay về sau 0.6 s đã đi 204 m. Bức tường cách 102 m. Quên hệ số hai là lỗi thường gặp. Nó làm kết quả gấp đôi và đặt bức tường xa quá mức.",
        "Âm thanh phản xạ ở hai đầu ống hoặc dây. Các sóng phản xạ có thể cộng lại thành sóng dừng. Sóng dừng có những điểm đứng yên, gọi là nút. Nó cũng có những điểm dao động mạnh nhất, gọi là bụng sóng. Ống hở hai đầu chứa nửa bước sóng ở nốt thấp nhất. Vậy bước sóng bằng hai lần chiều dài ống, và f = v/(2L). Ống kín một đầu chứa một phần tư bước sóng. Nhạc cụ thật không phải ống đơn giản. Hình dạng và đầu hở làm nốt nhạc lệch đi một chút."
      ],
      "taught": {
        "paragraphs": [
          "Tiếng vang là sự phản xạ âm thanh trên một bề mặt cứng. Âm thanh đi tới bức tường rồi quay lại. Nếu cả đi lẫn về mất t giây thì quãng đường tổng cộng là vt mét. Bức tường chỉ cách nửa quãng đó, nên d = vt/2.",
          "Một tiếng vỗ tay quay về sau 0.6 s đã đi 204 m. Bức tường cách 102 m. Quên hệ số hai là lỗi thường gặp. Nó làm kết quả gấp đôi và đặt bức tường xa quá mức.",
          "Âm thanh phản xạ ở hai đầu ống hoặc dây. Các sóng phản xạ có thể cộng lại thành sóng dừng. Sóng dừng có những điểm đứng yên, gọi là nút. Nó cũng có những điểm dao động mạnh nhất, gọi là bụng sóng.",
          "Ống hở hai đầu chứa nửa bước sóng ở nốt thấp nhất. Vậy bước sóng bằng hai lần chiều dài ống, và f = v/(2L). Ống kín một đầu chứa một phần tư bước sóng. Nhạc cụ thật không phải ống đơn giản. Hình dạng và đầu hở làm nốt nhạc lệch đi một chút."
        ],
        "keyTerms": [
          "tiếng vang",
          "sóng dừng",
          "nút",
          "bụng sóng"
        ],
        "question": "Một tiếng vang quay về sau 0.4 s. Nếu âm thanh truyền với tốc độ 340 m/s thì vật phản xạ cách bao xa?",
        "choices": [
          {
            "text": "68 m",
            "correct": true,
            "why": "d = v t / 2 = 340 × 0.4 / 2 = 68 m."
          },
          {
            "text": "136 m",
            "correct": false,
            "why": "Đó là quãng đường cả đi lẫn về. Vật phản xạ chỉ cách nửa quãng đó."
          },
          {
            "text": "340 m",
            "correct": false,
            "why": "Hãy nhân tốc độ với thời gian rồi chia hai."
          },
          {
            "text": "34 m",
            "correct": false,
            "why": "Đó là chia cho 4 thay vì 2."
          }
        ],
        "why": "Thời gian tiếng vang là cả đi lẫn về, nên khoảng cách một chiều bằng nửa quãng đường tổng cộng.",
        "rule": "Khoảng cách tiếng vang là d = vt/2 vì âm thanh đi tới vật phản xạ rồi quay lại.",
        "quickGo": {
          "prompt": "Một âm thanh có tần số 500 Hz và bước sóng 0.68 m. Tốc độ của nó là bao nhiêu?",
          "choices": [
            {
              "text": "340 m/s",
              "correct": true,
              "why": "v = f λ = 500 Hz × 0.68 m = 340 m/s."
            },
            {
              "text": "500 m/s",
              "correct": false,
              "why": "Hãy nhân tần số với bước sóng; đừng lấy tần số làm tốc độ."
            },
            {
              "text": "0.68 m/s",
              "correct": false,
              "why": "Đó là bước sóng, không phải tốc độ."
            },
            {
              "text": "735 m/s",
              "correct": false,
              "why": "Hãy chia tần số cho bước sóng, không phải nhân."
            }
          ],
          "why": ""
        },
        "formula": {
          "notation": "d = vt/2",
          "meaning": "d là khoảng cách tiếng vang một chiều, tính bằng mét; v là tốc độ âm thanh, tính bằng mét trên giây; t là thời gian cả đi lẫn về, tính bằng giây.",
          "example": "Với tốc độ 340 m/s và thời gian đi về 0.6 s, d = 340 × 0.6 ÷ 2 = 102 m."
        }
      }
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "physics.equation",
      "body": "d là khoảng cách tiếng vang một chiều, tính bằng mét; v là tốc độ âm thanh, tính bằng mét trên giây; t là thời gian cả đi lẫn về, tính bằng giây. Công thức d = vt/2 nghĩa là khoảng cách bằng tốc độ nhân tổng thời gian rồi chia hai.",
      "notation": "d = vt/2",
      "caption": "Với tốc độ 340 m/s và thời gian đi về 0.6 s, quãng đường tổng cộng là 204 m, vậy vật phản xạ cách 102 m."
    },
    {
      "id": "r2",
      "kind": "physics.equation",
      "body": "v là tốc độ sóng, tính bằng mét trên giây; f là tần số, tính bằng hertz; λ là bước sóng, tính bằng mét. Phương trình sóng nói rằng với mọi sóng, kể cả sóng âm, tốc độ bằng tần số nhân bước sóng.",
      "notation": "v = fλ",
      "caption": "Âm thanh 170 Hz truyền với 340 m/s có bước sóng 2 m. Nếu tốc độ không đổi, gấp đôi tần số thì bước sóng giảm một nửa."
    },
    {
      "id": "r3",
      "kind": "physics.units",
      "body": "v là tốc độ, tính bằng mét trên giây; f là tần số, tính bằng hertz; λ và d là bước sóng và khoảng cách, tính bằng mét; t và s là thời gian và giây; m là mét. Bảng chú giải cho biết đơn vị dùng trong các công thức.",
      "notation": "v: m/s · f: Hz · λ: m · t: s · d: m",
      "caption": "Hertz nghĩa là trên giây. Nhân hertz với mét được mét trên giây, nên đơn vị hai vế của phương trình sóng khớp nhau."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Một tiếng vỗ tay quay về dưới dạng tiếng vang sau 0.6 s. Nếu âm thanh truyền với tốc độ 340 m/s thì bức tường cách bao xa?",
      "steps": [
        {
          "move": "Dùng quãng đường = tốc độ × thời gian cho cả đi lẫn về: 340 m/s × 0.6 s = 204 m.",
          "why": "Trong thời gian đo được, âm thanh đi tới tường rồi quay lại, nên quãng đường tổng cộng bằng tốc độ nhân thời gian."
        },
        {
          "move": "Chia đôi quãng đường tổng cộng: 204 m / 2 = 102 m.",
          "why": "Bức tường nằm ở điểm quay đầu của chuyến đi khứ hồi, nên khoảng cách một chiều bằng nửa quãng đường tổng cộng."
        },
        {
          "move": "Bức tường cách 102 m.",
          "why": "Kết quả là khoảng cách nên có đơn vị mét. Thời gian đo được là cả đi lẫn về, không phải một chiều."
        }
      ],
      "answer": "Bức tường cách 102 m."
    },
    {
      "id": "w2",
      "prompt": "Một sóng âm có tần số 170 Hz và truyền với tốc độ 340 m/s. Hãy tính bước sóng.",
      "steps": [
        {
          "move": "Biến đổi v = fλ thành λ = v/f.",
          "why": "Bước sóng là đại lượng cần tìm. Chia tốc độ cho tần số sẽ tách được nó ra."
        },
        {
          "move": "Thay số: λ = 340 m/s / 170 Hz.",
          "why": "Hertz là trên giây, nên mét trên giây chia cho trên giây còn lại mét."
        },
        {
          "move": "λ = 2 m.",
          "why": "Bước sóng là khoảng cách giữa hai lần nén liên tiếp. Nếu tốc độ không đổi, tần số thấp hơn sẽ cho bước sóng dài hơn."
        }
      ],
      "answer": "Bước sóng là 2 m."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Âm thanh có thể truyền qua chân không vì nó là sóng.",
      "whyItFails": "Âm thanh là sóng cơ học được truyền nhờ tương tác giữa các hạt. Chân không không có hạt để nén, nên không có môi trường truyền nhiễu động. Chỉ là sóng thì chưa đủ; loại sóng mới là điều quan trọng.",
      "correction": "Hãy tự hỏi sóng đó có cần môi trường truyền không. Sóng âm và sóng nước thì cần; sóng điện từ như ánh sáng thì không.",
      "contrast": {
        "wrong": "Âm thanh là sóng nên nó truyền được trong không gian.",
        "right": "Âm thanh cần môi trường truyền; trong chân không không có gì mang dao động đi."
      }
    },
    {
      "id": "m2",
      "belief": "Có thể nhân thời gian tiếng vang với tốc độ để được khoảng cách tới tường.",
      "whyItFails": "Thời gian tiếng vang là cả đi lẫn về, nên âm thanh đã đi gấp đôi khoảng cách tới tường. Dùng nguyên thời gian sẽ cho khoảng cách gấp đôi đáp án đúng.",
      "correction": "Hãy chia đôi quãng đường khứ hồi hoặc chia đôi thời gian trước khi nhân. Viết d = vt/2 và giữ hệ số hai cho rõ ràng.",
      "contrast": {
        "wrong": "340 × 0.6 = 204 m tới tường",
        "right": "340 × 0.6 / 2 = 102 m tới tường"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Vì sao âm thanh không thể đi từ chuông tới tai bạn qua chân không?",
      "hint": "Hãy nghĩ xem sóng âm cần gì để truyền năng lượng đi tiếp.",
      "answer": "Âm thanh được mang đi bởi dao động của các hạt, mà chân không không có hạt nào để dao động.",
      "feedback": {
        "correct": "Bạn đã nối yêu cầu về môi trường truyền với mô hình hạt.",
        "incorrect": "Chân không không có hạt, nên không có môi trường để mang các phần nén và dãn của sóng âm."
      }
    },
    {
      "id": "p2",
      "prompt": "Một tiếng vang quay về sau 0.4 s. Nếu âm thanh truyền với tốc độ 340 m/s thì vật phản xạ cách bao xa?",
      "hint": "Âm thanh đi cả đi lẫn về, nên hãy chia quãng đường tổng cộng cho hai.",
      "answer": "340 × 0.4 / 2 = 68 m.",
      "feedback": {
        "correct": "Bạn đã chia đôi quãng đường khứ hồi.",
        "incorrect": "Quãng đường tổng cộng là 136 m, nên vật phản xạ cách 68 m. Quên chia đôi sẽ cho khoảng cách gấp đôi."
      }
    },
    {
      "id": "p3",
      "prompt": "Một âm thanh có tần số 500 Hz và bước sóng 0.68 m. Tốc độ của nó là bao nhiêu?",
      "hint": "Biến đổi phương trình sóng để tốc độ bằng tần số nhân bước sóng, rồi thay hai giá trị vào.",
      "answer": "v = 500 Hz × 0.68 m = 340 m/s.",
      "feedback": {
        "correct": "Bạn đã dùng v = fλ và giữ đúng đơn vị.",
        "incorrect": "Tốc độ là 500 × 0.68 = 340 m/s. Nếu chia thì được bước sóng hoặc chu kì, không phải tốc độ."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Một tiếng vang quay về sau 0.8 s. Nếu âm thanh truyền với tốc độ 340 m/s thì bức tường cách bao xa? Ghi rõ đơn vị.",
      "modelAnswer": "136 m",
      "marking": [
        "Tính quãng đường khứ hồi là 340 × 0.8 = 272 m.",
        "Chia đôi được 136 m kèm đơn vị."
      ],
      "check": {
        "accepted": [
          "136 m",
          "136m"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Một âm thanh 250 Hz truyền với tốc độ 340 m/s. Bước sóng của nó là bao nhiêu? Ghi rõ đơn vị.",
      "modelAnswer": "1.36 m",
      "marking": [
        "Biến đổi v = fλ thành λ = v/f.",
        "Chia 340 cho 250 được 1.36 m kèm đơn vị."
      ],
      "check": {
        "accepted": [
          "1.36 m",
          "1.36m"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Một nốt nhạc được làm to hơn mà không đổi độ cao. Hãy nêu đại lượng sóng nào tăng và đại lượng nào giữ nguyên.\nCho biết bước sóng thay đổi thế nào. Tốc độ trong không khí không đổi.",
      "modelAnswer": "Biên độ đã tăng, làm âm thanh to hơn. Tần số giữ nguyên nên độ cao không đổi. Vì tốc độ trong cùng loại không khí không đổi và v = fλ, bước sóng cũng không đổi.",
      "marking": [
        "Xác định biên độ là đại lượng đã tăng.",
        "Xác định tần số không đổi, nên độ cao không đổi.",
        "Nêu rằng bước sóng giữ nguyên khi tần số và tốc độ không đổi."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Giải thích vì sao âm thanh không thể truyền qua chân không. Giải thích cách tiếng vang đo khoảng cách.\nCho biết vì sao phải chia đôi thời gian đo được.",
      "modelAnswer": "Âm thanh là sóng dọc được mang đi bởi dao động của các hạt, nên nó cần môi trường truyền; chân không không có hạt. Tiếng vang là sự phản xạ, và thời gian đo được là thời gian âm thanh đi tới vật phản xạ rồi quay lại. Vì thế khoảng cách một chiều bằng tốc độ nhân nửa thời gian, d = vt/2.",
      "marking": [
        "Giải thích âm thanh cần môi trường gồm các hạt.",
        "Mô tả tiếng vang là sóng âm bị phản xạ.",
        "Dùng lập luận khứ hồi để giải thích vì sao chia đôi thời gian."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Một ống hở hai đầu dài 0.5 m. Tốc độ âm thanh trong ống là 340 m/s. Hãy tìm tần số cơ bản. Giải thích vì sao ống phát ra nốt nhạc mà không cần dây. Nêu một giả định.",
      "whyItTransfers": "Bài học dùng thời gian tiếng vang và phương trình sóng. Chiếc ống đưa vào sóng dừng với điều kiện biên, nên người học phải nối bước sóng với chiều dài ống trước khi dùng v = fλ.",
      "answer": "Với ống hở hai đầu, nốt thấp nhất có bụng sóng ở mỗi đầu và một nút ở giữa. Vậy chiều dài ống bằng nửa bước sóng. Do đó λ = 2L = 1.0 m. Tiếp theo f = v/λ = 340/1.0 = 340 Hz. Cột không khí cộng hưởng vì các phản xạ ở đầu hở tăng cường những tần số nhất định. Phép tính giả định tốc độ là 340 m/s trên toàn ống, ống đồng đều và bỏ qua hiệu chỉnh đầu ống.",
      "marking": [
        "Liên hệ bước sóng cơ bản với hai lần chiều dài ống.",
        "Dùng v = fλ để được 340 Hz.",
        "Giải thích cộng hưởng và nêu giả định về ống hoặc tốc độ."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Vì sao âm thanh cần môi trường truyền?",
      "answer": "Nó được mang đi bởi dao động của các hạt, nên không có hạt thì không có gì để truyền nhiễu động đi tiếp.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tần số của âm thanh quyết định điều gì?",
      "answer": "Độ cao của nó; tần số cao hơn nghe thành nốt cao hơn.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Làm thế nào tính khoảng cách tới vật phản xạ từ thời gian tiếng vang?",
      "answer": "Dùng d = vt/2, vì âm thanh đi tới đó rồi quay lại.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Em có thể giải thích vì sao âm thanh cần môi trường truyền không?",
    "Em có thể phân biệt độ cao với độ to nhờ tần số và biên độ không?",
    "Em có thể tính khoảng cách tiếng vang bằng d = vt/2 không?",
    "Em có thể dùng v = f λ để tìm bước sóng hoặc tốc độ không?"
  ],
  "contract": "openmind.lesson/1.0",
  "version": "1.0.0",
  "declaredStatus": "draft",
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mọi biểu thức, bảng và đồ thị đều được diễn giải bằng lời, nên người đọc không nhìn thấy bố cục vẫn hiểu được từng phần biểu diễn gì."
    },
    {
      "need": "motor",
      "alternative": "Câu trả lời được gõ vào ô thông thường hoặc chọn bằng nút chuẩn; không cần kéo, vẽ hay di chuyển chuột có tính giờ."
    },
    {
      "need": "dyslexia",
      "alternative": "Phần trình bày được chia thành các dòng ngắn có nhãn, và mỗi thuật ngữ mới được định nghĩa ngay chỗ xuất hiện đầu tiên thay vì trong bảng chú giải riêng."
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
      "attribution": "Scope cited against the published curriculum for GCSE Physics, waves: sound, echoes, frequency and resonance.",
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

export const VIETNAMESE_TITLE = "Âm thanh";
