import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Tế bào
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "cells",
  "version": "1.0.0",
  "subject": "biology",
  "curriculum": {
    "reference": "GCSE Biology, cell biology: cell structure, specialised cells and surface area",
    "level": "Key Stage 3 to GCSE",
    "note": "Scope cited against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Kể tên các cấu trúc mà tế bào động vật có chung. Nói những gì mỗi người làm cho tế bào. Đừng chỉ dán nhãn cho nó.",
      "evidence": "Người học mô tả màng là ranh giới kiểm soát những gì đi vào và đi ra, tế bào chất là nơi xảy ra các phản ứng, nhân là nơi lưu trữ vật liệu di truyền và ty thể là nơi giải phóng năng lượng từ glucose."
    },
    {
      "statement": "Giải thích hình dạng của một tế bào chuyên biệt giúp nó thực hiện một công việc như thế nào.",
      "evidence": "Đối với tế bào lông rễ, người học liên kết phần mở rộng dài với diện tích bề mặt lớn hơn và do đó tốc độ hấp thụ nước và ion khoáng nhanh hơn."
    },
    {
      "statement": "Giải thích tại sao hầu hết các tế bào đều nhỏ. Sử dụng liên kết giữa diện tích bề mặt và thể tích.",
      "evidence": "Người học nói rằng khi tế bào phát triển, thể tích của nó tăng nhanh hơn diện tích bề mặt, do đó màng không còn có thể cung cấp đủ oxygen và loại bỏ đủ chất thải cho toàn bộ tế bào."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [],
    "check": [
      {
        "id": "d1",
        "question": "Đơn vị nhỏ nhất cấu tạo nên một sinh vật là gì?",
        "answer": "Tế bào. Một số sinh vật sống là một tế bào duy nhất. Mọi sinh vật sống lớn hơn đều được xây dựng từ nhiều tế bào hoạt động cùng nhau.",
        "targets": [
          "cells"
        ]
      },
      {
        "id": "d2",
        "question": "Ngôi nhà có tường, phòng và hệ thống sưởi ấm. Phần nào của tế bào giống như bức tường? Bộ phận nào giống như hệ thống sưởi ấm?",
        "answer": "Màng tế bào giống như bức tường. Nó ngăn cách bên trong với bên ngoài. Ty thể giống như hệ thống sưởi ấm. Chúng giải phóng năng lượng.",
        "targets": [
          "cells"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Phá vỡ bề mặt da của bạn. Khoảng cách sẽ đóng lại trong vòng vài ngày. Không có gì được thêm vào từ bên ngoài. Các ô ở mép vết cắt sẽ phân chia và lấp đầy khoảng trống. Ô có thể làm được điều này vì đây là một xưởng có thể tự sao chép. Vết cắt trên thân cây sẽ lành lại theo cách tương tự. Vết xước trên vảy cá và vết thương trên lá cũng vậy.",
    "why": "Tế bào là đơn vị nhỏ nhất có thể thực hiện mọi quá trình của sự sống. Nó cần vật chất. Nó giải phóng năng lượng. Nó xây dựng các phân tử. Nó sao chép hướng dẫn của chính nó. Hầu hết mọi câu hỏi trong sinh học đều hỏi tế bào đang làm gì. Đó là lý do tại sao các bộ phận bên trong nó lại quan trọng. Danh sách tên không phải là lời giải thích. Mỗi phần tồn tại vì một công việc. Hình dạng của tế bào là bằng chứng về chức năng của nó."
  },
  "explanation": [
    {
      "heading": "Ô là ranh giới bao quanh xưởng hóa chất",
      "paragraphs": [
        "Mỗi tế bào được bọc trong một màng. Màng là một lớp mỏng. Nó ngăn cách bên trong với bên ngoài. Nó cũng kiểm soát những gì đi qua. Sự kiểm soát đó là phần quan trọng. Bức tường trơn sẽ không cho thứ gì vào và không thứ gì thoát ra được. Tế bào không thể hấp thụ glucose hoặc oxygen. Nó không thể loại bỏ chất thải mà nó tạo ra. Bên trong màng là tế bào chất. Đó là một dung dịch nước. Hầu hết các phản ứng của tế bào đều xảy ra ở đó. Tế bào chất cũng chứa vật liệu di truyền. Vật liệu đó mang các hướng dẫn để xây dựng và vận hành tế bào. Mỗi bộ phận bên trong tế bào với nhiệm vụ riêng của nó được gọi là cơ quan.",
        "Tế bào động vật giữ vật liệu di truyền của chúng bên trong nhân. Chúng cũng chứa ty thể. Đây là những nơi năng lượng được giải phóng từ glucose. Sự giải phóng đó xảy ra trong quá trình hô hấp. Tế bào thực vật có những bộ phận cơ bản giống nhau. Họ thêm ba người nữa. Mỗi sự bổ sung sẽ trả lời một vấn đề mà cây trồng gặp phải. Một con vật không có vấn đề đó. Cây không thể di chuyển để tìm ánh sáng hoặc nước. Nó không thể sử dụng bộ xương để đứng thẳng."
      ]
    },
    {
      "heading": "Tế bào thực vật có thêm ba cấu trúc, mỗi cấu trúc có một lý do",
      "paragraphs": [
        "Tế bào thực vật có thành tế bào bên ngoài màng. Bức tường được làm bằng cellulose. Cellulose là một vật liệu mạnh. Sức mạnh đó giúp cây đứng vững mà không cần xương. Lớp màng vẫn còn đó, bên trong bức tường. Nó vẫn kiểm soát những gì đi vào. Vì vậy, tế bào thực vật không chỉ đơn giản là một cái hộp. Khi tế bào thực vật hút nước, không bào sẽ phồng lên. Nó đẩy màng vào tường. Áp lực đó giữ cho thân cây mềm mại thay vì mềm mại.",
        "Lục lạp giữ chất diệp lục. Chất diệp lục là một sắc tố màu xanh lá cây. Nó cần ánh sáng. Sau đó, cây tạo ra glucose từ carbon dioxide và nước. Tế bào lông hút không có lục lạp. Không có ánh sáng nào chạm tới nó dưới lòng đất. Đó là lý do tại sao cây phụ thuộc vào lá của nó để lấy đường. Không bào vĩnh viễn lưu trữ nước và các chất hòa tan. Nó ở trong tế bào, không giống như một giọt nhỏ tạm thời. Mỗi cấu trúc này là bằng chứng về cách sống của thực vật."
      ]
    },
    {
      "heading": "Chuyên môn hóa là hình thức thực hiện một công việc",
      "paragraphs": [
        "Hầu hết các tế bào trong một sinh vật lớn đều được chuyên biệt hóa. Điều đó có nghĩa là hình dạng và các bộ phận của chúng phù hợp với một nhiệm vụ. Tế bào hồng cầu có một vết lõm ở mỗi bên. Hình dạng đó được gọi là hai mặt lõm. Nó mang lại cho tế bào một bề mặt lớn so với thể tích của nó. Vì vậy tế bào có thể hấp thụ và giải phóng oxygen một cách nhanh chóng. Tế bào cũng mất nhân khi trưởng thành. Điều đó để lại nhiều chỗ hơn cho huyết sắc tố. Hemoglobin là sắc tố mang oxygen. Không có nhân, tế bào không thể tự phân chia hoặc tự sửa chữa. Nó sống được khoảng bốn tháng.",
        "Tế bào lông rễ có phần kéo dài và mỏng vào đất. Phần mở rộng làm tăng diện tích bề mặt của tế bào. Nước và các ion khoáng sau đó có thể đi qua màng nhanh hơn. Tế bào tinh trùng có đuôi để di chuyển. Nó cũng có nhiều ty thể. Những ty thể đó giải phóng năng lượng mà chuyển động cần. Tế bào thần kinh dài. Một tế bào có thể truyền tín hiệu đi một quãng đường dài. Trong mọi trường hợp, hình dạng không phải là vật trang trí. Đó là hình thức vật chất của công việc. Các ion khoáng cũng có thể được hấp thụ bằng vận chuyển tích cực. Vận chuyển tích cực là vận chuyển sử dụng năng lượng chứ không phải khuếch tán. Nó có thể đẩy một chất đi ngược lại hệ số góc. Hệ số góc là sự khác biệt về nồng độ."
      ]
    },
    {
      "heading": "Tại sao tế bào vẫn nhỏ",
      "paragraphs": [
        "Khi tế bào phát triển, thể tích của nó tăng nhanh hơn nhiều so với diện tích bề mặt. Khối lượng tăng theo chiều dài của khối lập phương. Diện tích tăng dần theo bình phương chiều dài. Ô có chiều rộng gấp đôi và âm lượng gấp tám lần. Nó chỉ có bốn lần màng. Oxygen và glucose đi qua màng. Chất thải cũng rời đi theo cách tương tự. Ô lớn không thể cung cấp nội thất đủ nhanh. Màng tốt hơn sẽ không khắc phục được điều đó.",
        "Vì vậy, một sinh vật lớn được xây dựng từ nhiều tế bào nhỏ. một số ô lớn sẽ không hoạt động. Các tế bào cần trao đổi nhanh được định hình để bổ sung bề mặt. Chúng được làm phẳng, kéo dài hoặc gấp lại. Tế bào lông rễ tuy nhỏ nhưng có phần kéo dài. Nó đạt được bề mặt mà không đạt được nhiều khối lượng. Lớp niêm mạc ruột non cũng hoạt động theo cách tương tự. Nó có hình chiếu giống ngón tay thay vì dạng ống nhẵn."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "biology.structure-function",
      "body": "Tế bào động vật có màng kiểm soát những gì đi vào và rời đi. Tế bào chất là nơi xảy ra các phản ứng. Hạt nhân giữ các hướng dẫn di truyền. Ty thể giải phóng năng lượng từ glucose. Ribôxôm tập hợp protein. Mỗi phần có một công việc chứ không phải là một cái tên, do đó danh sách này có ý nghĩa gì đó.",
      "notation": "màng sinh chất · tế bào chất · nhân · ti thể · ribôxôm",
      "caption": "Màng là ranh giới. Nó không phải là bức tường của một căn phòng, bởi vì nó chọn những gì xuyên qua. Ô bị mất quyền kiểm soát đó sẽ lấp đầy bất cứ thứ gì xung quanh nó. Nó cũng sẽ mất đi những chất cần thiết.",
      "figure": {
        "spec": {
          "kind": "venn",
          "labelA": "Tế bào động vật",
          "labelB": "Tế bào thực vật",
          "onlyA": 0,
          "onlyB": 3,
          "both": 4,
          "neither": 0
        },
        "caption": "Biểu đồ Ven so sánh tế bào động vật và tế bào thực vật: 4 phần chung; tế bào thực vật có thêm 3 phần riêng (thành tế bào cellulose, lục lạp, không bào lớn)."
      }
    },
    {
      "id": "r2",
      "kind": "biology.process",
      "body": "Oxygen di chuyển vào tế bào vì nồng độ của nó bên ngoài cao hơn bên trong. Vì vậy, nó khuếch tán xuống hệ số góc đó. Carbon dioxide di chuyển ngược lại vì lý do tương tự. Hô hấp làm cho nó nhanh hơn mức được sử dụng.",
      "notation": "oxygen: bên ngoài cao → bên trong thấp · carbon dioxide: bên trong cao → bên ngoài thấp",
      "caption": "Khuếch tán cần có sự khác biệt về nồng độ. Nó cũng cần một con đường ngắn. Ô phẳng giữ cả hai. Đó là lý do tại sao hình dạng của hồng cầu là một phần chức năng của nó. Đó không phải là sự ngẫu nhiên của bức vẽ."
    },
    {
      "id": "r3",
      "kind": "biology.structure-function",
      "body": "Tế bào lông rễ dài và mỏng. Hình dạng này cho diện tích bề mặt lớn tiếp xúc với đất. Diện tích rộng lớn đó cho phép nước và các ion khoáng đi qua nhanh hơn. ô tròn, ngắn có cùng âm lượng không thể quản lý được điều này.",
      "notation": "phần kéo dài → diện tích bề mặt lớn → hấp thụ nhanh hơn",
      "caption": "Phần mở rộng thêm một chút vào âm lượng của ô. Vì vậy, gần như tất cả lợi ích đều nằm ở bề mặt. Bộ tản nhiệt cũng thực hiện giao dịch tương tự. Nó được chế tạo bằng vây vì lý do tương tự."
    },
    {
      "id": "r4",
      "kind": "biology.structure-function",
      "body": "Tế bào thực vật có thành cellulose bên ngoài màng. Bức tường mạnh mẽ trong sự căng thẳng. Sức mạnh đó cho phép tế bào giữ được hình dạng của nó. Nó cũng cho phép cây đứng thẳng mà không cần bộ xương. Không bào ép màng vào tường, do đó mô vẫn vững chắc.",
      "notation": "thành tế bào: cellulose · không bào: dự trữ nước và trương lực",
      "caption": "Cây bị héo do mất nước. Không bào của nó đã co lại. Màng không còn bị ép vào tường nữa. Bức tường vẫn còn đó. Đó là lý do tại sao nhà máy không sụp đổ hoàn toàn."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tế bào lông rễ có phần kéo dài và mỏng vào đất. Giải thích hình dạng này giúp cây hấp thụ nước và ion khoáng như thế nào.",
      "steps": [
        {
          "move": "Đặt tên cho công việc của ô đầu tiên. Nó hấp thụ nước và các ion khoáng từ đất.",
          "why": "Hình dạng không có ý nghĩa gì nếu không có công việc. Không có công việc, phần mở rộng chỉ là một tính năng để ghi nhớ."
        },
        {
          "move": "Liên kết phần mở rộng với diện tích bề mặt. Hình dạng dài và mỏng tạo ra bề mặt màng lớn tiếp xúc với đất.",
          "why": "Sự hấp thụ xảy ra qua màng. Vì vậy, tỉ lệ phụ thuộc vào mức độ tiếp xúc của màng. Phần mở rộng dài hơn của hiển thị nhiều màng hơn cho cùng một thể tích."
        },
        {
          "move": "Liên kết diện tích bề mặt để đánh giá. Nhiều bề mặt hơn có nghĩa là nhiều nước và ion đi qua mỗi giây hơn.",
          "why": "Sự khuếch tán và vận chuyển tích cực đều phụ thuộc vào diện tích sẵn có. Hình dạng không làm thay đổi đất hoặc nhu cầu của cây trồng. Nó thay đổi tốc độ vật liệu có thể đi qua."
        }
      ],
      "answer": "Việc kéo dài giúp tế bào có diện tích bề mặt lớn tiếp xúc với đất. Vì vậy nước và ion khoáng có thể xuyên qua màng nhanh hơn. ô tròn, ngắn không thể làm được điều này."
    },
    {
      "id": "w2",
      "prompt": "Hồng cầu không có nhân. Sinh viên cho biết điều này có nghĩa nó không thể là một tế bào sống. Đánh giá yêu cầu của học sinh.",
      "steps": [
        {
          "move": "Nói những gì hạt nhân thường làm. Nó chứa các hướng dẫn di truyền và kiểm soát tế bào.",
          "why": "Tuyên bố này phụ thuộc vào mục đích sử dụng của hạt nhân. Ô không có ô nào đã mất đi thứ gì đó quan trọng. Vì vậy, yêu cầu bồi thường không phải là ngớ ngẩn."
        },
        {
          "move": "Giải thích những gì tế bào thu được. Nó có nhiều chỗ hơn cho huyết sắc tố, vì vậy mỗi tế bào mang nhiều oxygen hơn.",
          "why": "Sự thua lỗ là một sự đánh đổi, không phải là một thất bại. Tế bào chứa đầy huyết sắc tố mang nhiều oxygen hơn trên mỗi tế bào. Đó là công việc mà tế bào tồn tại."
        },
        {
          "move": "Kết luận rằng nó vẫn là một tế bào sống nhưng là một tế bào chuyên biệt không có khả năng phân chia.",
          "why": "Nó vẫn thực hiện hô hấp và các phản ứng khác. Vì vậy, nó còn sống nhờ thử nghiệm tương tự như các tế bào khác. Nó không thể tự sửa chữa hoặc phân chia. Đó là lý do tại sao cơ thể liên tục tạo ra tế bào mới từ tế bào lông hút. Tế bào lông hút không có tính chuyên biệt. Nó có thể phân chia và trở thành một loại tế bào khác."
        }
      ],
      "answer": "Yêu cầu bồi thường là sai. Tế bào còn sống vì nó vẫn thực hiện các phản ứng như hô hấp. Nhưng nó đã mất nhân để đổi lấy nhiều huyết sắc tố hơn. Vì thế nó không thể phân chia và chỉ tồn tại được khoảng bốn tháng."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Tế bào thực vật có thành tế bào thay vì màng.",
      "whyItFails": "Bức tường nằm bên ngoài màng. Nó không thay thế nó. Màng vẫn còn đó và nó vẫn kiểm soát những gì đi vào và đi ra. Ô chỉ có tường sẽ là ô mở. Bức tường mang lại sức mạnh. Màng mang lại sự kiểm soát.",
      "correction": "Vẽ bức tường như một lớp bên ngoài. Vẽ màng như một lớp bên trong riêng biệt. Sau đó hỏi xem mỗi người làm gì. Sức mạnh và sự lựa chọn là những công việc khác nhau, vì vậy tế bào thực vật cần cả hai.",
      "contrast": {
        "wrong": "tường là lớp bọc bên ngoài nên không cần màng",
        "right": "bức tường nằm ngoài màng; màng vẫn kiểm soát những gì đi qua"
      }
    },
    {
      "id": "m2",
      "belief": "Hồng cầu không có nhân vì chúng là tế bào đơn giản.",
      "whyItFails": "Chúng bắt đầu bằng một hạt nhân và mất nó khi chúng trưởng thành. Sự mất đi này là một sự chuyên biệt hóa, bởi vì nó nhường chỗ cho huyết sắc tố. Đó không phải là dấu hiệu cho thấy tế bào là nguyên thủy. Tế bào không bao giờ có nhân thì không thể giữ được các hướng dẫn tạo ra huyết sắc tố.",
      "correction": "Mô tả quá trình phát triển của tế bào. Tế bào lông hút phân chia và lấp đầy huyết sắc tố. Sau đó nó mất đi hạt nhân. Tế bào trưởng thành có tính chất chuyên biệt, không hề đơn giản.",
      "contrast": {
        "wrong": "không có nhân nghĩa là một tế bào đơn giản, sớm",
        "right": "nhân bị mất trong quá trình trưởng thành để tế bào có thể mang nhiều oxygen hơn"
      }
    },
    {
      "id": "m3",
      "belief": "Tế bào lớn hơn sẽ tốt hơn vì nó có nhiều chỗ hơn cho các phản ứng của tế bào.",
      "whyItFails": "Ô lớn hơn có nhiều âm lượng hơn. Nhưng diện tích bề mặt của nó tăng chậm hơn so với thể tích của nó. Oxygen và chất thải đi qua màng. Vì vậy, bên trong một tế bào lớn được cung cấp chậm hơn chứ không phải nhanh hơn. Kích thước là sự trao đổi giữa phòng và trao đổi.",
      "correction": "So sánh diện tích bề mặt với thể tích khi tế bào phát triển. Nếu trao đổi là giới hạn thì ô phải ở mức nhỏ. Hoặc nó phải thay đổi hình dạng để thêm bề mặt chứ không phải khối lượng.",
      "contrast": {
        "wrong": "Ô lớn hơn, nhiều không gian hơn nên hoạt động tốt hơn",
        "right": "tế bào lớn hơn, bề mặt trên một đơn vị thể tích ít hơn, do đó trao đổi trở nên hạn chế"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tế bào tinh trùng có nhiều ty thể ở phần tế bào ngay phía sau đầu của nó. Giải thích tại sao điều này lại hữu ích.",
      "hint": "Ti thể giải phóng chất gì và đuôi của tế bào tinh trùng cần có chất gì để di chuyển?",
      "answer": "Ty thể giải phóng năng lượng từ glucose trong quá trình hô hấp và đuôi cần năng lượng để di chuyển tế bào tinh trùng về phía trứng, vì vậy nhiều ty thể cung cấp năng lượng đó ở gần nơi nó được sử dụng.",
      "feedback": {
        "correct": "Bạn đã liên kết cấu trúc với nhu cầu năng lượng của chuyển động, đó là lý do câu hỏi này đang thử nghiệm.",
        "incorrect": "Ty thể không lưu trữ vật liệu di truyền của tinh trùng. Kể tên quá trình giải phóng năng lượng và bộ phận tế bào sử dụng năng lượng đó."
      }
    },
    {
      "id": "p2",
      "prompt": "Ô trong ao có chiều ngang 1 mm, lớn hơn nhiều so với ô thông thường. Giải thích một vấn đề mà điều này tạo ra cho tế bào.",
      "hint": "So sánh diện tích bề mặt của tế bào với thể tích của nó và suy nghĩ xem oxygen đi vào bên trong như thế nào.",
      "answer": "Thể tích của nó lớn so với diện tích bề mặt, do đó oxygen khuếch tán qua màng không thể đến bên trong đủ nhanh để cung cấp cho toàn bộ tế bào và chất thải không thể khuếch tán ra ngoài đủ nhanh.",
      "feedback": {
        "correct": "Bạn đã sử dụng mối quan hệ giữa diện tích bề mặt và thể tích thay vì chỉ nói rằng ô quá lớn.",
        "incorrect": "Bản thân việc lớn không phải là một vấn đề. Vấn đề là tỉ lệ giữa bề mặt và thể tích và tác động của nó đến sự khuếch tán."
      }
    },
    {
      "id": "p3",
      "prompt": "Cây không có nước và thân cây rũ xuống. Giải thích những gì đã xảy ra bên trong tế bào của thân cây.",
      "hint": "Điều gì thường ép màng vào thành tế bào?",
      "answer": "Các không bào bị mất nước và co lại nên không còn ép màng vào thành tế bào nữa. Nếu không có áp lực đó, các tế bào sẽ mất đi độ cứng và thân cây sẽ rũ xuống.",
      "feedback": {
        "correct": "Bạn đã kết nối sự mất nước với không bào, với áp lực lên thành và với hình dạng của cây.",
        "incorrect": "Thành tế bào vẫn chưa biến mất. Hãy suy nghĩ về những gì lấp đầy không bào và những gì ảnh hưởng đến áp suất bên trong tế bào."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Giải thích tại sao tế bào tinh trùng cần nhiều ty thể và đuôi. Sau đó giải thích tại sao hồng cầu lại không cần.",
      "modelAnswer": "Cả hai tế bào đều chuyên biệt cho một công việc cụ thể nên cấu trúc của chúng khác nhau. Tế bào tinh trùng phải di chuyển đến trứng. Nó có một cái đuôi để di chuyển. Nó cũng có nhiều ty thể để giải phóng năng lượng cần thiết cho chuyển động. Tế bào hồng cầu phải mang oxygen. Nó có hình dạng hai mặt lõm cho diện tích bề mặt lớn. Nó mất nhân để nhường chỗ cho huyết sắc tố. Nó không cần phải tự di chuyển hoặc phân chia. Vì vậy, một cái đuôi và nhiều ty thể sẽ chiếm không gian được sử dụng tốt hơn cho huyết sắc tố.",
      "marking": [
        "Nói rằng cả hai tế bào đều chuyên biệt cho các chức năng khác nhau.",
        "Liên kết đuôi của tế bào tinh trùng với chuyển động và ty thể của nó để giải phóng năng lượng.",
        "Liên kết hình dạng của tế bào hồng cầu với diện tích bề mặt và nhân bị thiếu của nó với khả năng chứa huyết sắc tố.",
        "Giải thích sự khác biệt là sự trao đổi giữa hai công việc chứ không phải là một ô sẽ tốt hơn."
      ]
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Tế bào lá và tế bào rễ đều có nguồn gốc từ cùng một cây. Giải thích một điểm khác biệt giữa chúng và cho biết tại sao nó tồn tại.",
      "modelAnswer": "Tế bào lá chứa lục lạp. Tế bào lông hút thì không. Ánh sáng đến được lá nhưng không đến được đất. Vì vậy chỉ có lá mới quang hợp được.",
      "marking": [
        "Nêu tên một sự khác biệt thực sự, chẳng hạn như lục lạp hoặc sự vắng mặt của ánh sáng dưới lòng đất.",
        "Giải thích sự khác biệt về chức năng của tế bào và môi trường của nó."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Cơ quan nào giải phóng năng lượng từ glucose trong tế bào động vật?",
      "modelAnswer": "Ty thể.",
      "marking": [
        "Kể tên ty thể.",
        "Phân biệt nó với hạt nhân, nơi lưu trữ các hướng dẫn thay vì giải phóng năng lượng."
      ],
      "check": {
        "accepted": [
          "mitochondrion",
          "mitochondria",
          "the mitochondrion",
          "the mitochondria"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Tế bào hình cầu có đường kính gấp đôi. Diện tích bề mặt của nó lớn hơn bốn lần, nhưng thể tích của nó lớn hơn tám lần. Giải thích tại sao điều này làm cho chỉ riêng sự khuếch tán không đủ để cung cấp oxygen và chất thải.",
      "modelAnswer": "Sự khuếch tán mang oxygen vào và đưa chất thải qua màng. Vì vậy, tỉ lệ phụ thuộc vào diện tích bề mặt có sẵn. Nhu cầu oxygen của tế bào phụ thuộc vào thể tích của nó. Mọi bộ phận của tế bào chất đều hô hấp. Khi đường kính tăng gấp đôi, diện tích bề mặt tăng gấp bốn lần. Âm lượng tăng theo hệ số tám. Vì vậy diện tích màng chỉ bằng một nửa cho mỗi đơn vị thể tích. Màng không còn có thể cung cấp đủ oxygen. Nó cũng không thể loại bỏ chất thải đủ nhanh. Vì vậy, chỉ khuếch tán thôi là không đủ. Tế bào phải ở kích thước nhỏ hoặc trở nên dẹt hoặc gấp lại.",
      "marking": [
        "Cho biết diện tích bề mặt tăng gấp bốn lần trong khi thể tích tăng gấp tám lần.",
        "Liên kết diện tích bề mặt với tốc độ trao đổi và thể tích với nhu cầu oxygen và sản xuất chất thải của tế bào.",
        "Kết luận rằng tỉ lệ diện tích bề mặt trên thể tích giảm một nửa, do đó chỉ khuếch tán không thể phục vụ toàn bộ tế bào.",
        "Sử dụng ý tưởng để giải thích tại sao hầu hết các tế bào vẫn có kích thước nhỏ hoặc có hình dạng dẹt hoặc gấp nếp."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Sinh vật đơn bào sống trong ao và lớn hơn nhiều so với một tế bào thông thường. Nó có hình dạng dẹt, giống như tấm và có nhiều không bào co bóp nhỏ để bơm nước ra ngoài. Giải thích hình dạng và không bào của nó giúp nó tồn tại như thế nào. Sử dụng diện tích bề mặt và thể tích trong câu trả lời của bạn.",
      "whyItTransfers": "Cơ thể không phải là một tế bào trong sơ đồ sách giáo khoa và không có cấu trúc nào được dán nhãn cho người học. Lý luận về diện tích bề mặt tương tự phải được áp dụng cho một hình dạng xa lạ và cho một vấn đề, cân bằng nước, mà bài học không nêu tên.",
      "answer": "Hình dạng phẳng của mang lại diện tích bề mặt lớn hơn so với thể tích của nó, do đó oxygen có thể khuếch tán vào và chất thải có thể khuếch tán ra ngoài đủ nhanh cho một tế bào lớn. Các không bào co bóp bơm lượng nước dư thừa đi vào nhờ thẩm thấu, vì sinh vật nước ngọt hấp thụ nước liên tục và nếu không sẽ trương lên và vỡ ra.",
      "marking": [
        "Liên kết hình dạng phẳng với tỉ lệ diện tích bề mặt trên thể tích lớn hơn và trao đổi nhanh hơn.",
        "Giải thích rằng nước thẩm thấu từ ao vào nước.",
        "Giải thích rằng không bào loại bỏ lượng nước dư thừa và ngăn cản tế bào vỡ ra."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Kể tên ba cấu trúc có ở tế bào thực vật nhưng không có ở tế bào động vật.",
      "answer": "Thành tế bào, lục lạp và không bào vĩnh viễn.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Tại sao tế bào lông rễ không có lục lạp?",
      "answer": "Lục lạp hấp thụ ánh sáng để quang hợp và không có ánh sáng nào chạm tới rễ dưới lòng đất nên tế bào không cần chúng.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Giải thích tại sao một tế bào phát triển quá lớn không thể chỉ dựa vào sự khuếch tán.",
      "answer": "Thể tích của nó tăng nhanh hơn diện tích bề mặt nên màng không thể cung cấp đủ oxygen hoặc loại bỏ chất thải đủ nhanh cho toàn bộ tế bào.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Tế bào là một đơn vị được bọc trong một màng. Những phản ứng của sự sống diễn ra bên trong nó. Mỗi cấu trúc tồn tại vì một công việc.",
    "Tế bào thực vật có thêm thành cellulose, lục lạp và không bào vĩnh viễn. Mỗi câu trả lời cho một vấn đề mà cây phải đối mặt.",
    "Ô chuyên dụng được định hình cho một công việc. Hình dáng là bằng chứng của công việc đó.",
    "Các tế bào vẫn nhỏ. Diện tích bề mặt tăng chậm hơn thể tích và điều đó hạn chế trao đổi."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi sơ đồ ô được mô tả dưới dạng một danh sách các cấu trúc với chức năng và vị trí của chúng, do đó phần mô tả mang tính chất giảng dạy chứ không chỉ có các nhãn."
    },
    {
      "need": "colour-vision",
      "alternative": "Các cấu trúc trong mỗi sơ đồ đều được dán nhãn bằng tên cũng như được tô bóng, vì vậy không có phần nào chỉ phụ thuộc vào màu sắc."
    },
    {
      "need": "dyslexia",
      "alternative": "Mỗi cấu trúc được giới thiệu theo cùng một mẫu ba phần — tên, công việc, lý do công việc đó quan trọng — vì vậy có thể dự đoán được lượng đọc."
    },
    {
      "need": "motor",
      "alternative": "Bài cần gõ hoặc chọn lọc, không được kéo; sơ đồ có thể đọc được mà không cần tương tác."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice and assessments in this lesson are original to OpenMind."
    },
    {
      "sourceId": "gcse-biology-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE biology subject content for cell biology.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
      "role": "instructional author",
      "authoredAt": "2026-11-07",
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
