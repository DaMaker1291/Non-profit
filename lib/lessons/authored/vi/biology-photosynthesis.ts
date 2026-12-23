import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Quang hợp
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "photosynthesis",
  "version": "1.0.0",
  "subject": "biology",
  "curriculum": {
    "reference": "Sinh học GCSE, năng lượng sinh học: quang hợp và các yếu tố giới hạn",
    "level": "THCS đến GCSE",
    "note": "Phạm vi trích dẫn đối với nội dung chủ đề đã công bố; không có văn bản đặc tả được sao chép."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Nêu các chất tham gia và sản phẩm của quang hợp, và nơi quá trình này diễn ra. Nói cây dùng mỗi sản phẩm để làm gì.",
      "evidence": "Người học gọi carbon dioxide và nước là chất phản ứng, glucose và oxygen là sản phẩm, đặt quá trình này vào lục lạp và cho biết glucose được sử dụng để tăng trưởng, lưu trữ dưới dạng tinh bột hoặc hô hấp, trong khi oxygen rời khỏi lá."
    },
    {
      "statement": "Đọc tỉ lệ so với biểu đồ ánh sáng. Cho biết yếu tố nào giới hạn tỉ lệ tại một điểm.",
      "evidence": "Ở phần dốc của đường cong, người học gọi cường độ ánh sáng là giới hạn; tại đoạn nằm ngang, người học cho biết một yếu tố khác, chẳng hạn như nồng độ hoặc nhiệt độ carbon dioxide, đã chiếm ưu thế và đề xuất cách kiểm tra yếu tố đó."
    },
    {
      "statement": "Giải thích vì sao cây vừa làm thức ăn vừa hô hấp. Nói lý do tại sao quá trình trao đổi khí của lá lại diễn ra.",
      "evidence": "Người học nói rằng quá trình hô hấp diễn ra liên tục trong mọi tế bào sống, trong khi quá trình quang hợp chỉ diễn ra trong ánh sáng, vì vậy trong bóng tối, chiếc lá lấy oxygen và thải ra carbon dioxide và trong ánh sáng thì ngược lại."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "enzymes"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Enzim làm gì và điều gì xảy ra với nó khi nhiệt độ quá nóng?",
        "answer": "Nó xúc tác một phản ứng bằng cách giữ cơ chất của nó ở vị trí hoạt động. Quá nóng và vị trí hoạt động thay đổi hình dạng, do đó enzyme bị biến tính và tốc độ giảm.",
        "targets": [
          "enzymes"
        ]
      },
      {
        "id": "d2",
        "question": "Tại sao phản ứng bên trong tế bào ngừng tăng tốc khi enzyme bão hòa?",
        "answer": "Mọi vị trí hoạt động đều bị chiếm dụng nên việc bổ sung thêm chất nền không thể làm tăng tỉ lệ. Một cái gì đó khác ngoài nồng độ cơ chất đã trở nên hạn chế.",
        "targets": [
          "enzymes"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Khoai tây nằm trong tủ tối suốt một tháng. Nó phát triển một chồi mỏng, nhợt nhạt. Cùng một củ khoai tây trên bậu cửa sổ mọc ra một chồi ngắn màu xanh. Củ khoai tây có năng lượng dự trữ như nhau ở cả hai nơi. Trong tủ không có đèn.",
    "why": "Quang hợp biến năng lượng ánh sáng thành năng lượng hóa học trong glucose. Mọi thứ mà cây xanh tạo ra đều bắt đầu từ đó. Mọi chuỗi thức ăn cũng bắt đầu từ đó. Nhưng một cái cây không phải là một tấm pin mặt trời chỉ chạy dưới ánh sáng. Nó cũng hô hấp mọi lúc, trong mọi tế bào. Sự cân bằng giữa hai tỉ lệ đó giải thích sự trao đổi khí của lá. Nó tiêu thụ một loại khí vào ban ngày và loại kia vào ban đêm."
  },
  "explanation": [
    {
      "heading": "Phản ứng và nơi xảy ra",
      "paragraphs": [
        "Quang hợp lấy vào carbon dioxide và nước. Nó sử dụng năng lượng từ ánh sáng. Nó tạo ra glucose và giải phóng oxygen. Phương trình từ nói lên tất cả những điều này trong một dòng. Carbon dioxide cộng với nước tạo ra glucose cộng với oxygen. Phương trình ký hiệu cân bằng sử dụng sáu trong số đó. Sáu carbon dioxide cộng với sáu nước tạo ra một glucose và sáu oxygen. Phản ứng xảy ra bên trong lục lạp. Lục lạp chứa diệp lục. Chất diệp lục là sắc tố màu xanh lá cây hấp thụ ánh sáng. Tế bào lông hút không có lục lạp. Vì vậy, rễ cây không thể tự tạo ra đường. Rễ phụ thuộc vào những chiếc lá phía trên chúng.",
        "Glucose không chỉ là nhiên liệu. Một số glucose được sử dụng ngay lập tức trong quá trình hô hấp. Một số được biến thành tinh bột và được lưu trữ. Tinh bột là cách cây tiết kiệm đường cho ban đêm. Một số trở thành cellulose (xenlulôzơ) cho thành tế bào. Một số kết hợp với nitơ để tạo thành axit amin. Oxygen rời khỏi cây dưới dạng khí. Oxygen đến từ việc tách nước. Nó không đến từ carbon dioxide. Chi tiết đó mang lại điểm trong một kỳ thi. Oxygen rời khỏi lá bằng cách khuếch tán. Nồng độ bên trong lá cao hơn bên ngoài. Khuếch tán mang oxygen xuống hệ số góc đó."
      ]
    },
    {
      "heading": "Yếu tố chậm nhất quyết định tốc độ",
      "paragraphs": [
        "Nhiều ánh sáng hơn thường làm tăng tốc độ quang hợp. Sự gia tăng không tiếp tục mãi mãi. Trên biểu đồ tỉ lệ so với cường độ ánh sáng, đường này tăng lên. Phần đi lên có nghĩa là ánh sáng bị hạn chế. Ánh sáng là nguồn cung cấp ngắn nhất, vì vậy càng nhiều ánh sáng thì quang hợp càng tăng. Sau đó, đường cong sẽ nằm ngang. Ở phần phẳng, ánh sáng không còn bị hạn chế nữa. Nồng độ hoặc nhiệt độ carbon dioxide đã tiếp quản. Yếu tố cung cấp ít nhất là yếu tố giới hạn. Chỉ có yếu tố đó mới có thể tăng tốc độ lúc này. Enzymee thể hiện kiểu bão hòa tương tự.",
        "Carbon dioxide hoạt động theo cách tương tự như ánh sáng. Tăng nồng độ carbon dioxide và tốc độ tăng lên. Sau đó, đường cong lại nằm ngang. Nhà kính bổ sung carbon dioxide vì lý do này. Nhiệt độ hoạt động khác. Nhiệt độ ấm hơn làm tăng tốc độ phản ứng enzyme bên trong lục lạp. Trong một thời gian, tốc độ tăng theo nhiệt độ. Vượt qua mức tối ưu thì enzyme bị biến tính. Hình dạng của chúng bị phá hủy và chúng ngừng hoạt động. Tốc độ sau đó giảm mạnh và ánh sáng không thể cứu được nó. Cây quá nóng có vấn đề lớn hơn ánh sáng mờ."
      ]
    },
    {
      "heading": "Cây cối cũng hô hấp liên tục",
      "paragraphs": [
        "Hô hấp giải phóng năng lượng từ glucose. Nó xảy ra trong mọi tế bào sống. Nó xảy ra trong bóng tối và trong ánh sáng. Quang hợp cần chất diệp lục và ánh sáng. Vì vậy, một chiếc lá trong ánh sáng ban ngày sẽ chạy cả hai quá trình cùng một lúc. Ban đêm lá chỉ hô hấp. Cả hai quá trình đều sử dụng hai loại khí giống nhau, theo hướng ngược nhau. Hướng trao đổi khí tuân theo hai tỉ lệ đó. Trong bóng tối, oxygen đi vào và carbon dioxide đi ra ngoài. Trong ánh sáng mạnh, quá trình quang hợp thường nhanh hơn. Sau đó carbon dioxide đi vào và oxygen đi ra ngoài. Tại điểm bù, hai mức giá bằng nhau. Không có sự trao đổi khí ròng nào cả."
      ]
    },
    {
      "heading": "Kiểm tra tuyên bố, không chỉ nêu nó",
      "paragraphs": [
        "Rong ao trong nước tạo ra bong bóng oxygen. Di chuyển đèn ra xa hơn và ít bong bóng hơn. Tỉ lệ vẽ đồ thị theo khoảng cách và đường cong rơi xuống. Bong bóng chỉ là đại diện cho tỷ giá. Họ đếm một sản phẩm của quá trình quang hợp. Số lượng đó chỉ có ý nghĩa gì đó nếu không có gì khác thay đổi. Nhiệt độ, carbon dioxide và sức khỏe thực vật phải không đổi. Lặp lại mỗi lần đếm và để cây nghỉ giữa các lần đọc. Tuyên bố của về hệ số giới hạn là tuyên bố về một thử nghiệm công bằng. Thay đổi một yếu tố, giữ phần còn lại và tìm nơi tỉ lệ ngừng phản hồi. Nếu không có sự kiểm soát đó, sự thay đổi về tỷ giá có thể có nguyên nhân sai. Đây là điểm yếu thường gặp nhất trong các đáp án bài thi."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "biology.process",
      "body": "C là cacbon; H là hiđro; O là oxi. Phương trình cho biết 6 CO₂ và 6 H₂O dùng ánh sáng tạo C₆H₁₂O₆ (glucose) và 6 O₂.",
      "notation": "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
      "caption": "Chất diệp lục trong lục lạp hấp thụ ánh sáng để tách nước và cố định CO₂ thành glucose. Ôxi sinh ra khuếch tán ra khỏi lá vì nồng độ bên trong cao hơn bên ngoài.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "Cường độ ánh sáng",
          "yLabel": "Tốc độ quang hợp",
          "xMin": 0,
          "xMax": 10,
          "yMin": 0,
          "yMax": 12,
          "points": [
            {
              "x": 0,
              "y": 0
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 4,
              "y": 8
            },
            {
              "x": 6,
              "y": 10
            },
            {
              "x": 8,
              "y": 11
            }
          ]
        },
        "caption": "Khi cường độ ánh sáng tăng từ 0 lên 8, tốc độ quang hợp tăng từ 0 lên 11 đơn vị tương đối rồi chững lại; yếu tố khác như nồng độ CO₂ hoặc nhiệt độ trở thành yếu tố giới hạn."
      }
    },
    {
      "id": "r2",
      "kind": "biology.structure-function",
      "body": "Các tế bào mô giậu nằm sát mặt trên của lá và chứa nhiều lục lạp. Hình cho biết lớp này ở trên cao để đón nhiều ánh sáng nhất trước khi ánh sáng đi qua các lớp khác.",
      "notation": "lớp mô giậu: dày đặc lục lạp, ở lớp trên",
      "caption": "Cấu trúc phục vụ chức năng. Lục lạp nằm sâu bên dưới sẽ nhận ít ánh sáng hơn, còn lá vẫn phải chịu cùng chi phí xây dựng."
    },
    {
      "id": "r3",
      "kind": "biology.structure-function",
      "body": "Khí khổng ở mặt dưới lá mở ra khoảng gian bào giữa các tế bào xốp. Hình cho biết khoảng này cho khí một đường khuếch tán ngắn và ẩm, giúp trao đổi khí nhanh.",
      "notation": "khí khổng + khoảng gian bào: đường khuếch tán ngắn, diện tích bề mặt lớn",
      "caption": "Khuếch tán cần chênh lệch nồng độ và đường đi ngắn. Cấu trúc lá cho cả hai; lá khô, dày sẽ quang hợp kém ngay cả dưới nắng đầy đủ."
    },
    {
      "id": "r4",
      "kind": "biology.experiment",
      "body": "Cây rong đặt cách đèn 10, 20, 30 và 40 cm, đếm bọt khí ôxi mỗi phút. Hình cho biết số bọt khí cho biết tốc độ quang hợp khi nhiệt độ và khí cacbonic được giữ cố định, nên khoảng cách là biến duy nhất thay đổi.",
      "notation": "khoảng cách 10, 20, 30, 40 cm · đếm số bọt khí mỗi phút · kiểm soát các yếu tố khác",
      "caption": "Số bọt khí đại diện cho tốc độ quang hợp. Giữ cố định nhiệt độ và khí cacbonic để chắc chắn rằng chỉ khoảng cách đến đèn gây ra thay đổi."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Sinh viên đo tốc độ quang hợp của rong ao. Cường độ ánh sáng tăng lên. Tỷ giá tăng lên, sau đó chững lại. Giải thích điều gì xảy ra ở mỗi phần của đồ thị. Nói cách học sinh có thể kiểm tra lời giải thích.",
      "steps": [
        {
          "move": "Ở phần nổi lên, gọi ánh sáng là yếu tố giới hạn. Nhiều ánh sáng hơn cho tốc độ cao hơn.",
          "why": "Yếu tố bị hạn chế khi thay đổi nó sẽ thay đổi tốc độ. Sự gia tăng là bằng chứng trực tiếp. Ánh sáng là nguồn cung cấp ngắn nhất tại những điểm đó."
        },
        {
          "move": "Ở đoạn nằm ngang, ánh sáng không còn bị giới hạn. Một yếu tố khác đã tiếp quản. Carbon dioxide hoặc nhiệt độ có thể xảy ra.",
          "why": "Tỷ giá đã ngừng phản hồi thay đổi bạn đã thực hiện. Điều đó chỉ xảy ra khi một yếu tố khác đã trở thành điểm nghẽn."
        },
        {
          "move": "Kiểm tra nó. Chạy lại thí nghiệm với nhiều carbon dioxide hơn. Giữ ánh sáng, nhiệt độ và cây giống nhau. Xem nếu đoạn nằm ngang tăng lên.",
          "why": "Tuyên bố là carbon dioxide hiện giới hạn tỉ lệ. Kiểm tra công bằng chỉ thay đổi yếu tố đó. Nếu đoạn nằm ngang tăng lên, yêu cầu bồi thường sẽ được giữ nguyên. Nếu không, nhiệt độ là câu trả lời tốt hơn."
        }
      ],
      "answer": "Ánh sáng hạn chế phần tăng lên. Carbon dioxide hoặc nhiệt độ giới hạn đoạn nằm ngang. Tăng lượng carbon dioxide và giữ mọi thứ khác. Nếu đó là yếu tố giới hạn thì đoạn nằm ngang sẽ tăng lên."
    },
    {
      "id": "w2",
      "prompt": "Lá được niêm phong trong một buồng trong suốt. Trong ánh sáng mạnh, nồng độ carbon dioxide trong buồng giảm xuống; trong bóng tối nó trỗi dậy. Giải thích cả hai quan sát bằng cách sử dụng hai quá trình xảy ra trong chiếc lá.",
      "steps": [
        {
          "move": "Quang hợp lấy carbon dioxide vào. Quá trình hô hấp thải ra khí carbon dioxide. Cả hai đều đang xảy ra trong chiếc lá.",
          "why": "Chỉ một quá trình thôi thì không thể giải thích được quan sát. Cả hai luôn ở đó. Ánh sáng làm thay đổi tốc độ quang hợp."
        },
        {
          "move": "Trong điều kiện ánh sáng mạnh, quá trình quang hợp diễn ra nhanh hơn quá trình hô hấp. Hiệu ứng thực sự là carbon dioxide đi vào.",
          "why": "Tỷ giá hối đoái ròng là chênh lệch giữa hai tỷ giá. Nó không phải là một công tắc. Quang hợp sử dụng carbon dioxide nhanh hơn quá trình hô hấp tạo ra nó."
        },
        {
          "move": "Trong bóng tối, quá trình quang hợp đã dừng lại. Hô hấp tiếp tục. Hiệu ứng thực sự là carbon dioxide sẽ thoát ra ngoài.",
          "why": "Hô hấp không cần ánh sáng. Khi quá trình quang hợp ở mức 0, chỉ có quá trình hô hấp mới di chuyển được carbon dioxide. Nó thả nó ra."
        }
      ],
      "answer": "Trong ánh sáng, quá trình quang hợp đánh bại quá trình hô hấp. Lá hấp thụ khí carbon dioxide. Trong bóng tối, quá trình quang hợp dừng lại và quá trình hô hấp tiếp tục. Lá thải ra khí carbon dioxide."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Thực vật quang hợp thay vì hô hấp nên chỉ hấp thụ khí cacbonic.",
      "whyItFails": "Hô hấp xảy ra ở mọi tế bào sống, mọi lúc. Điều đó bao gồm thực vật và bao gồm cả ánh sáng ban ngày. Hô hấp là một chuỗi các phản ứng được kiểm soát theo từng bước. Quang hợp là một quá trình bổ sung. Nó không thay thế hô hấp. Nếu không hô hấp, cây không thể giải phóng năng lượng từ lượng glucose mà nó vừa tạo ra.",
      "correction": "Cả hai đều chạy trong ngày. Chỉ có hô hấp chạy vào ban đêm. Những gì bạn đo được là giá trị ròng của hai tỉ lệ. Đó là lý do tại sao hướng có thể đảo ngược.",
      "contrast": {
        "wrong": "thực vật hấp thụ khí cacbonic và thải ra oxygen, dừng hoàn toàn",
        "right": "cây luôn hô hấp và quang hợp dưới ánh sáng; trao đổi khí ròng phụ thuộc vào tỉ lệ nào lớn hơn"
      }
    },
    {
      "id": "m2",
      "belief": "Phần phẳng của biểu đồ cường độ ánh sáng có nghĩa là quá trình quang hợp đã dừng lại.",
      "whyItFails": "đoạn nằm ngang là tỉ lệ ngừng tăng. Nó không phải là một tỉ lệ ở mức 0. Quá trình quang hợp vẫn diễn ra ở đoạn nằm ngang. Thường thì ở đó nhanh hơn bất cứ nơi nào trước đó. Điều dừng lại là phản ứng với ánh sáng.",
      "correction": "Đọc đoạn nằm ngang như một sự thay đổi của yếu tố giới hạn. Một cái gì đó khác thiết lập tỉ lệ bây giờ. Nhiều ánh sáng hơn sẽ không giúp ích gì.",
      "contrast": {
        "wrong": "tốc độ bằng 0 nên quá trình quang hợp đã dừng lại",
        "right": "tỉ lệ không đổi và cao, vì vậy một yếu tố khác đã trở nên hạn chế"
      }
    },
    {
      "id": "m3",
      "belief": "Cây lấy thức ăn từ đất.",
      "whyItFails": "Đất cung cấp nước và khoáng chất. Nó không cung cấp năng lượng. Phần lớn khối lượng của cây đến từ carbon dioxide trong không khí. Quang hợp cố định carbon đó thành glucose. Cây có thể phát triển trong nước, không khí và ánh sáng. Cây trồng trong đất không có ánh sáng thì không thể.",
      "correction": "Giữ nguyên liệu thô ngoài năng lượng. Rễ lấy nước và chất khoáng. Ánh sáng và không khí cung cấp năng lượng và carbon. Glucose là thức ăn của thực vật và thực vật tạo ra nó.",
      "contrast": {
        "wrong": "cây ăn chất dinh dưỡng từ đất",
        "right": "cây tạo ra glucose từ carbon dioxide và nước bằng ánh sáng và lấy khoáng chất từ ​​đất"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Nhà kính được giữ ấm và đủ ánh sáng nhưng cây vẫn phát triển chậm. Đề xuất một thay đổi có thể làm tăng tốc độ quang hợp. Giải thích lý do của bạn.",
      "hint": "Ấm áp và đủ ánh sáng có nghĩa là hai yếu tố đã được cung cấp. Chất phản ứng nào chưa được đề cập?",
      "answer": "Tăng nồng độ carbon dioxide, ví dụ như bằng đèn đốt parafin hoặc hệ thống làm giàu CO₂, vì ánh sáng và nhiệt độ đã đủ nên carbon dioxide có thể là yếu tố giới hạn.",
      "feedback": {
        "correct": "Bạn đã xác định được yếu tố chưa được cung cấp và sử dụng ý tưởng về yếu tố giới hạn để biện minh cho sự thay đổi.",
        "incorrect": "Thêm nhiều ánh sáng hoặc nhiệt sẽ không giúp ích gì nếu những thứ đó đã đủ. Tìm chất phản ứng hoặc điều kiện mà lời nhắc chưa đề cập."
      }
    },
    {
      "id": "p2",
      "prompt": "Cả hai lá đều có cùng kích thước. Lá đa dạng có viền màu trắng. Giải thích tại sao lá cây quang hợp ít hơn lá xanh hoàn toàn.",
      "hint": "Phần màu trắng thiếu cái gì và chất đó có tác dụng gì?",
      "answer": "Các vùng màu trắng không chứa chất diệp lục nên chúng không thể hấp thụ năng lượng ánh sáng và không thể thực hiện quá trình quang hợp, để lại diện tích hiệu quả nhỏ hơn cho cùng một kích thước lá.",
      "feedback": {
        "correct": "Bạn đã liên kết sắc tố bị thiếu với hàm bị thiếu, đó là lý do từ cấu trúc đến chức năng mà chủ đề này yêu cầu.",
        "incorrect": "Lá không thiếu nước hoặc carbon dioxide. Kiểm tra xem vùng màu trắng không chứa gì."
      }
    },
    {
      "id": "p3",
      "prompt": "Lá trong điều kiện đủ ánh sáng được phát hiện có nồng độ oxygen bên trong cao hơn bên ngoài. Giải thích tại sao oxygen rời khỏi lá.",
      "hint": "Sự khuếch tán di chuyển các hạt từ nơi có nhiều hơn đến nơi có ít hơn.",
      "answer": "Quá trình quang hợp tạo ra oxygen nhanh hơn quá trình hô hấp sử dụng nó, do đó nồng độ bên trong lá cao hơn bên ngoài và oxygen khuếch tán theo chiều dốc.",
      "feedback": {
        "correct": "Bạn đã kết hợp hai tốc độ với hướng khuếch tán, đó là lời giải thích đầy đủ.",
        "incorrect": "Chiếc lá không đẩy oxygen ra ngoài. Đặt tên cho quá trình di chuyển nó và hệ số góc điều khiển nó."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Giải thích tại sao trao đổi khí thực của lá thay đổi giữa ngày và đêm.",
      "modelAnswer": "Quá trình hô hấp diễn ra liên tục trong tất cả các tế bào sống và giải phóng carbon dioxide trong khi lấy oxygen. Quang hợp chỉ xảy ra dưới ánh sáng, lấy khí cacbonic và thải ra Khí oxygen. Vào ban ngày, quá trình quang hợp thường nhanh hơn hô hấp, do đó quá trình trao đổi thực chất là hấp thụ carbon dioxide và giải phóng oxygen. Vào ban đêm, quá trình quang hợp dừng lại trong khi quá trình hô hấp vẫn tiếp tục, do đó quá trình trao đổi chất diễn ra ngược lại.",
      "marking": [
        "Cho biết quá trình hô hấp diễn ra liên tục và quá trình quang hợp chỉ diễn ra dưới ánh sáng.",
        "Nêu rõ hướng dẫn khí cho từng quy trình một cách chính xác.",
        "Giải thích trao đổi ròng là chênh lệch giữa hai tỷ giá chứ không phải là sự chuyển đổi giữa các quá trình.",
        "Áp dụng lý luận cho cả trường hợp ngày và đêm."
      ]
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Sinh viên tuyên bố rằng một cái cây được đặt trong một thùng chứa kín có ánh sáng cuối cùng sẽ ngừng quang hợp vì nó sử dụng hết lượng carbon dioxide. Giải thích điều gì thực sự sẽ xảy ra. Nói lý do tại sao yêu cầu bồi thường chỉ đúng một phần.",
      "modelAnswer": "Quá trình quang hợp sẽ chậm lại khi nồng độ carbon dioxide giảm xuống, vì carbon dioxide trở thành yếu tố giới hạn. Cây cũng hô hấp và thải ra carbon dioxide, do đó một lượng nhỏ khí carbon dioxide vẫn còn tồn tại trong thùng kín. Sau đó, quá trình quang hợp tiếp tục với tốc độ tương tự như quá trình hô hấp, đó là điểm bù và không có sự trao đổi ròng về carbon dioxide hoặc oxygen. Tuyên bố đúng là carbon dioxide trở nên hạn chế, nhưng sai là quá trình quang hợp dừng hoàn toàn.",
      "marking": [
        "Xác định carbon dioxide là yếu tố trở nên hạn chế.",
        "Nói rằng quá trình hô hấp tiếp tục và giải phóng carbon dioxide.",
        "Kết luận rằng tỷ giá giảm xuống giá trị thấp chứ không dừng lại đột ngột."
      ]
    },
    {
      "id": "a3",
      "kind": "gap-fill",
      "prompt": "Hoàn thành tóm tắt về quang hợp. Mỗi khoảng trống được đánh dấu là một câu trả lời hoàn chỉnh và ngân hàng từ chứa nhiều từ hơn khoảng trống.",
      "modelAnswer": "Carbon dioxide đi vào qua khí khổng và nước đến qua mạch gỗ. Trong lục lạp, diệp lục hấp thụ năng lượng ánh sáng. Các sản phẩm là glucose mà cây sử dụng để hô hấp hoặc dự trữ dưới dạng tinh bột và oxygen rời khỏi lá bằng cách khuếch tán.",
      "marking": [
        "Gọi tên carbon dioxide là khí được đưa vào.",
        "Gọi tên nước là chất phản ứng khác.",
        "Gọi lục lạp là bào quan.",
        "Gọi tên glucose là sản phẩm carbohydrate.",
        "Gọi tên khí oxi là khí thoát ra."
      ],
      "gaps": {
        "template": "Quang hợp lấy [[g1]] từ không khí và [[g2]] từ đất. Quá trình xảy ra trong [[g3]], nơi chất diệp lục hấp thụ ánh sáng. Cây tạo ra [[g4]] và giải phóng [[g5]].",
        "wordBank": [
          "carbon dioxide",
          "nước",
          "lục lạp",
          "glucose",
          "oxygen",
          "nitơ",
          "ti thể"
        ],
        "gaps": [
          {
            "id": "g1",
            "label": "Khí lấy vào từ không khí",
            "accepted": [
              "carbon dioxide",
              "CO2",
              "carbon dioxide gas",
              "khí carbon dioxide",
              "cacbon đioxit",
              "khí cacbonic"
            ]
          },
          {
            "id": "g2",
            "label": "Chất phản ứng lấy từ đất",
            "accepted": [
              "water",
              "H2O",
              "nước"
            ]
          },
          {
            "id": "g3",
            "label": "Bào quan nơi diễn ra quang hợp",
            "accepted": [
              "chloroplast",
              "chloroplasts",
              "lục lạp"
            ]
          },
          {
            "id": "g4",
            "label": "Sản phẩm carbohydrate",
            "accepted": [
              "glucose",
              "sugar",
              "đường",
              "chất đường"
            ]
          },
          {
            "id": "g5",
            "label": "Khí giải phóng ra",
            "accepted": [
              "oxygen",
              "O2",
              "oxygen gas",
              "khí oxygen",
              "khí oxi",
              "oxy"
            ]
          }
        ]
      }
    },
    {
      "id": "a4",
      "kind": "matching",
      "prompt": "Hãy ghép từng cấu trúc hoặc chất với vai trò của nó trong quá trình quang hợp.",
      "modelAnswer": "Chất diệp lục hấp thụ năng lượng ánh sáng; khí khổng cho carbon dioxide đi vào; lục lạp là cơ quan chứa diệp lục; mạch gỗ vận chuyển nước đến lá; và glucose là sản phẩm carbohydrate được sử dụng cho quá trình hô hấp hoặc được lưu trữ dưới dạng tinh bột.",
      "marking": [
        "Phù hợp với chất diệp lục với khả năng hấp thụ ánh sáng.",
        "Phù hợp với khí khổng với sự trao đổi khí.",
        "Làm cho lục lạp phù hợp với nơi quang hợp.",
        "Phù hợp với mạch gỗ với vận chuyển nước.",
        "Kết hợp glucose với sản phẩm carbohydrate."
      ],
      "matching": {
        "leftHeading": "Cấu trúc hoặc chất",
        "rightHeading": "Vai trò trong quang hợp",
        "left": [
          {
            "id": "m1",
            "text": "Chất diệp lục"
          },
          {
            "id": "m2",
            "text": "Khí khổng"
          },
          {
            "id": "m3",
            "text": "Lục lạp"
          },
          {
            "id": "m4",
            "text": "Mạch gỗ"
          },
          {
            "id": "m5",
            "text": "Glucose"
          }
        ],
        "right": [
          {
            "id": "r1",
            "text": "Hấp thụ năng lượng ánh sáng"
          },
          {
            "id": "r2",
            "text": "Cho carbon dioxide đi vào lá"
          },
          {
            "id": "r3",
            "text": "Bào quan nơi diễn ra quang hợp"
          },
          {
            "id": "r4",
            "text": "Vận chuyển nước đến lá"
          },
          {
            "id": "r5",
            "text": "Sản phẩm carbohydrate dùng cho hô hấp hoặc dự trữ dưới dạng tinh bột"
          }
        ],
        "pairs": {
          "m1": "r1",
          "m2": "r2",
          "m3": "r3",
          "m4": "r4",
          "m5": "r5"
        }
      }
    },
    {
      "id": "a5",
      "kind": "short-answer",
      "prompt": "Biểu đồ tốc độ so với cường độ ánh sáng tăng mạnh ở điều kiện ánh sáng yếu và sau đó trở nên phẳng ở 12 mm³ lượng oxygen mỗi phút trên đơn vị ánh sáng tùy ý 20. Nêu rõ yếu tố nào giới hạn tốc độ trên các đơn vị 20. Giải thích tại sao nhiều ánh sáng hơn không làm nó nổi lên.",
      "modelAnswer": "Trên các đơn vị 20, ánh sáng không còn là yếu tố giới hạn; đoạn nằm ngang được thiết lập bởi một yếu tố khác như nồng độ hoặc nhiệt độ carbon dioxide. Các phản ứng thu ánh sáng đã cung cấp đủ lượng mà các phản ứng sử dụng sản phẩm của họ có thể xử lý, do đó, lượng ánh sáng bổ sung không thể tăng tốc độ tổng thể. Biểu đồ được đọc bằng cách nhìn vào phần phẳng: biến trên trục hoành đã không còn là nút cổ chai.",
      "marking": [
        "Đọc đoạn nằm ngang khi ánh sáng không còn giới hạn tốc độ.",
        "Nêu tên một yếu tố giới hạn khác, chẳng hạn như nồng độ carbon dioxide hoặc nhiệt độ.",
        "Giải thích rằng yếu tố kia đã bão hòa hoặc thiếu hụt nên nhiều ánh sáng hơn không thể làm tăng tốc độ."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Hồ trở nên đục do tảo phát triển gần bề mặt. Cây cối sống dưới đáy hồ cách đó vài mét đang chết dần. Sử dụng các yếu tố giới hạn để giải thích tại sao cây chết. Đề xuất lý do tại sao việc bổ sung chất dinh dưỡng có thể làm tình trạng bệnh trở nên tồi tệ hơn.",
      "whyItTransfers": "Bối cảnh là một hệ sinh thái chứ không phải một chiếc lá và chuỗi nhân quả diễn ra thông qua sự thâm nhập của ánh sáng, quá trình quang hợp dưới lòng hồ và sự cạnh tranh trên bề mặt. Người học phải áp dụng cùng một lý luận về hệ số giới hạn mà không cần dùng biểu đồ hoặc sơ đồ được dán nhãn.",
      "answer": "Tảo hấp thụ ánh sáng ở gần bề mặt, do đó ít ánh sáng chạm tới đáy hơn và ánh sáng trở thành yếu tố giới hạn đối với thực vật ngập nước, chúng quang hợp quá chậm để tồn tại. Việc bổ sung chất dinh dưỡng sẽ nuôi tảo nhiều hơn, làm cho nước đục hơn và giảm sự thâm nhập của ánh sáng nhiều hơn.",
      "marking": [
        "Xác định ánh sáng là yếu tố giới hạn đối với cây ngập nước.",
        "Kết nối ánh sáng yếu với tốc độ quang hợp thấp hơn và cái chết của thực vật.",
        "Giải thích rằng các chất dinh dưỡng bổ sung làm tăng sự phát triển của tảo và làm giảm hơn nữa sự thâm nhập của ánh sáng."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Kể tên các chất phản ứng và sản phẩm của quá trình quang hợp và cơ quan nơi xảy ra quang hợp.",
      "answer": "Chất phản ứng carbon dioxide và nước; sản phẩm glucose và oxygen; trong lục lạp.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tại sao việc tăng nhiệt độ của cây quang hợp lại làm tăng tốc độ quang hợp lên một điểm rồi giảm mạnh?",
      "answer": "Điều kiện ấm hơn làm tăng tốc độ phản ứng do enzyme kiểm soát lên đến mức tối ưu; ngoài ra các enzyme bị biến tính và tốc độ giảm.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Cây được để trong bóng tối trong hai ngày. Giải thích vì sao lá cây vẫn thải ra khí cacbonic.",
      "answer": "Quá trình hô hấp vẫn tiếp tục ở tất cả các tế bào sống bất kể ánh sáng, giải phóng carbon dioxide, trong khi quá trình quang hợp đã dừng lại.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Quang hợp sử dụng năng lượng ánh sáng. Nó tạo ra glucose từ carbon dioxide và nước trong lục lạp.",
    "Yếu tố chậm nhất quyết định tỉ lệ. Đoạn nằm ngang có nghĩa là một yếu tố khác đang hạn chế.",
    "Cây cối luôn hô hấp. Trao đổi khí là mạng lưới của hai tỉ lệ.",
    "Cấu trúc phục vụ chức năng. Lục lạp, khí khổng và không gian không khí làm cho quá trình này diễn ra hiệu quả."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Sơ đồ quy trình được mô tả dưới dạng danh sách các bước được sắp xếp với trình điều khiển của từng bước được đặt tên và biểu đồ được đưa ra dưới dạng bảng các giá trị cùng với mô tả của nó."
    },
    {
      "need": "colour-vision",
      "alternative": "Các trường hợp sáng và tối trong biểu đồ được phân biệt bằng kiểu đường kẻ và nhãn chứ không phải bằng màu sắc."
    },
    {
      "need": "dyslexia",
      "alternative": "Hai quy trình được trình bày dưới dạng so sánh hai cột để có thể đọc xuyên suốt các trường hợp ngày và đêm thay vì trích xuất từ ​​văn xuôi."
    },
    {
      "need": "low-vision",
      "alternative": "Tất cả các sơ đồ có thể được phóng to và mọi nhãn đều có sẵn dưới dạng văn bản với cùng kích thước với bản sao nội dung."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Được viết cho OpenMind.",
      "reproduction": "none",
      "note": "Tất cả phần giải thích, ví dụ, bài luyện tập và đánh giá trong bài học này do OpenMind biên soạn."
    },
    {
      "sourceId": "gcse-biology-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Phạm vi được trích dẫn theo nội dung môn Sinh học GCSE đã công bố cho năng lượng sinh học.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Đội ngũ chương trình giảng dạy OpenMind",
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
      "translator": "OpenMind research-based Vietnamese draft; machine-translated draft awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
