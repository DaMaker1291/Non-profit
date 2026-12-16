import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Tọa độ
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "coordinates",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, algebra and graphs: coordinates in all four quadrants, straight-line graphs, and the intersection of two lines",
    "level": "Key Stage 3 to GCSE Foundation",
    "note": "Scope cited against the published GCSE mathematics subject content. No specification, textbook or commercial lesson text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Vẽ và đọc một cặp có thứ tự ở bất kỳ góc phần tư nào trong bốn góc phần tư. Điều này bao gồm tọa độ âm. Giải thích tại sao thứ tự của hai số lại là một phần của địa chỉ.",
      "evidence": "Người học đặt (3, -2) ba bên phải và hai bên dưới, phân biệt nó với (-3, 2) và với (2, 3), đặt tên cho góc phần tư và nói rằng tọa độ bằng 0 có nghĩa là không có chuyển động dọc theo trục đó."
    },
    {
      "statement": "Sử dụng một phương trình làm quy tắc. Xây dựng bảng giá trị. Vẽ các điểm và tham gia chúng. Quyết định bằng cách thay thế xem một điểm đã cho có nằm trên đường thẳng hay không.",
      "evidence": "Đối với y = 2x + 1, người học tạo ra các cặp (-1, -1), (0, 1), (1, 3) và (2, 5), và từ chối (2, 4) vì 2(2) + 1 = 5 chứ không phải 4."
    },
    {
      "statement": "Phân biệt đường ngang và đường dọc. Hỏi tọa độ nào sửa được phương trình của nó. Đọc nơi hai dòng gặp nhau.",
      "evidence": "Người học mô tả y = 3 nằm ngang ở độ cao 3 và x = -2 thẳng đứng tại -2, cho biết giao điểm của chúng là (-2, 3) và giải thích rằng giao điểm là cặp thỏa mãn cả hai phương trình."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "negatives"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Hãy tập -3 + 5.",
        "answer": "2. Bắt đầu ba vị trí còn lại của số không. Di chuyển sang phải năm vị trí. Bạn kết thúc hai vị trí bên phải số không. Vẽ tọa độ âm cũng giống như việc di chuyển dọc theo một trục.",
        "targets": [
          "negatives"
        ]
      },
      {
        "id": "d2",
        "question": "Hãy tính 2 × (-3) + 1.",
        "answer": "-5. Nhân đôi ba bên trái sẽ có sáu bên trái. Thêm một sẽ di chuyển một vị trí về số 0. Đó chính xác là cách một x âm đi vào y = 2x + 1.",
        "targets": [
          "negatives"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Thành phố được bố trí trên lưới. Nhà ga nằm ở trung tâm. Bạn bè nhắn tin 'gặp tôi tại (3, 2)'. Ba dãy nhà phía đông và hai dãy nhà phía bắc là một quán cà phê. Hai khối phía đông và ba khối phía bắc là con kênh. Hai con số giống nhau đặt tên cho hai địa điểm khác nhau. Tọa độ là một địa chỉ. Thứ tự là phần cho biết bạn rẽ vào đường nào trước tiên.",
    "why": "Lưới biến một cặp số thành một địa điểm. Nó biến một phương trình thành một tập hợp các vị trí. Đó là lý do tại sao đồ thị rất hữu ích. Hình ảnh không phải là trang trí. Nó chứa mọi cặp tuân theo một quy tắc. Ba câu hỏi giúp mọi biểu đồ sau này có thể đọc được. Số nào nằm ngang, số nào nằm dọc? Tọa độ 0 có nghĩa là gì? Phương trình xác định đại lượng nào? Người học trả lời được ba câu đó có thể vẽ ra một điểm. Người học đó có thể kiểm tra xem một điểm có nằm trên một đường thẳng hay không. Người học đó có thể phân biệt đường ngang và đường thẳng đứng. Và người học đó có thể đọc được nơi hai đường giao nhau. Việc vượt qua cũng giống như giải hai phương trình cùng một lúc."
  },
  "explanation": [
    {
      "heading": "Cặp là một cuộc hành trình: đi trước, rồi đi lên",
      "paragraphs": [
        "Số đầu tiên trong (x, y) là tọa độ ngang. Thứ hai là theo chiều dọc. Bắt đầu tại điểm gốc (0, 0). Khi đó (3, -2) có nghĩa là di chuyển sang phải ba vị trí và xuống hai vị trí. Thứ tự theo bảng chữ cái: x trước y. Nó cũng tuân theo cách nói tham chiếu bản đồ. Hướng đông đến trước hướng bắc. Dọc theo hành lang là đến trước khi lên cầu thang. Hai trục chia mặt phẳng thành bốn góc phần tư. Ở phía trên bên phải, cả hai tọa độ đều dương. Ở phía trên bên trái, x là âm và y là dương. Ở phía dưới bên trái, cả hai đều âm. Ở phía dưới bên phải, x là dương và y là âm.",
        "Tọa độ 0 của là thông tin, không phải là số bị thiếu. (0, 3) có nghĩa là không có chuyển động ngang nào cả. Vậy điểm nằm trên trục thẳng đứng, hướng lên trên 3 điểm. (4, 0) có nghĩa là không có chuyển động thẳng đứng nên nó nằm trên trục ngang, bốn bên phải. Đó là lý do tại sao các trục là các đường x = 0 và y = 0. Hoán đổi hai số phản ánh điểm trong dòng y = x. (2, 5) là hai bên phải và năm bên trên. (5, 2) năm bên phải và hai bên trên. Chúng là những nơi khác nhau, trừ khi hai số bằng nhau. Hệ số góc hoặc khoảng cách đọc từ sai cũng sẽ sai."
      ]
    },
    {
      "heading": "Phương trình là quy tắc xác định điểm nào thuộc về",
      "paragraphs": [
        "y = 2x + 1 không đặt tên cho ảnh. Nó nêu một mối quan hệ. Chọn một x, nhân đôi nó, thêm một. Kết quả là y thuộc về nó. Chọn x = -1, 0, 1 và 2. Sau đó là y = -1, 1, 3 và 5. Vậy cả bốn cặp đều thỏa mãn quy tắc. Đó là (-1, -1), (0, 1), (1, 3) và (2, 5). Vẽ các cặp đó và nối chúng. Bạn nhận được một đường thẳng. Sự thẳng thắn là một thực tế về quy tắc. Mỗi bước của 1 trong x sẽ thêm một hằng số 2 vào y. Đường cong qua các điểm từ quy tắc tuyến tính hiển thị độ trượt số học trong bảng. Nó không phải là một khám phá về quy tắc.",
        "Điểm A nằm trên đường thẳng khi hai tọa độ của nó thỏa mãn phương trình. Kiểm tra (2, 4). Thay thế x = 2: 2(2) + 1 = 5. Điểm y là 4. Vì vậy (2, 4) không có trên mạng. Nó nằm bên dưới một đơn vị (2, 5). Bài kiểm tra không phải là tùy chọn. Biểu đồ được đọc bằng mắt có thể là một hình vuông. Bàn có thể giữ một tờ giấy và sau đó hình ảnh sẽ được vẽ một cách trung thực. Giao điểm là điểm tại đó x = 0. Đây rồi (0, 1). Đường thẳng cắt trục hoành nơi y = 0. Tìm điều đó bằng cách giải 2x + 1 = 0. Đừng đọc nó ra khỏi bàn."
      ]
    },
    {
      "heading": "Các đường ngang và dọc cố định một tọa độ",
      "paragraphs": [
        "Dòng có phương trình chỉ chứa y sẽ cố định chiều cao. Mọi điểm trên y = 3 đều có y = 3, bất kể x của nó là gì. Vì vậy (0, 3), (2, 3) và (-1, 3) đều có trên đó. Dòng chạy theo chiều ngang. Đường A có phương trình chỉ chứa x cố định vị trí nằm ngang. Mọi điểm trên x = -2 đều có x = -2. Vì vậy (-2, 0), (-2, 3) và (-2, -1) đều có trên đó. Dòng chạy theo chiều dọc. Chữ cái của phương trình cho bạn biết tọa độ nào được ghim. Tọa độ được ghim quyết định hướng. được ghim y có nghĩa là đường ngang. ghim x có nghĩa là đường thẳng đứng.",
        "Đây cũng là lý do tại sao các trục có những phương trình đó. Trục ngang là y = 0. Trục tung là x = 0. Chúng không còn là hai dòng nữa để ghi nhớ. Các trục là những đường trong đó một tọa độ luôn bằng 0. Đường A như y = 2x đi qua gốc tọa độ. Thay thế x = 0 sẽ cho y = 0. Dòng như y = 2x + 1 thì không. Giao điểm của nó là 1. Đọc phần chặn trên biểu đồ là một sự thay thế được ngụy trang. Kiểm tra theo cách đó sẽ bảo vệ bạn khỏi trục bị gắn nhãn sai. Nó cũng bảo vệ bạn khỏi quy mô không đồng đều."
      ]
    },
    {
      "heading": "Giao nhau là cặp thỏa mãn cả hai quy tắc",
      "paragraphs": [
        "Nơi hai đường thẳng cắt nhau, điểm đó nằm trên cả hai. Vậy tọa độ của nó thỏa mãn cả hai phương trình cùng một lúc. Giả sử y = x + 3 và y = 2x + 1 gặp nhau. Sau đó tại ngã tư x + 3 = 2x + 1. Điều đó mang lại x = 2, và sau đó là y = 5. Điểm (2, 5) thỏa mãn quy tắc đầu tiên, vì 5 = 2 + 3. Nó thỏa mãn điều kiện thứ hai, vì 5 = 2(2) + 1. Đó chính là ý nghĩa của việc giải một cặp phương trình đồng thời. Biểu đồ là hình ảnh của câu trả lời. Nó không phải là một phương pháp khác.",
        "Đồ thị chỉ trung thực như các trục của nó. Giả sử tỉ lệ ngang và dọc khác nhau. Khi đó, một đường có hệ số góc 1 có thể trông dốc hơn đường có hệ số góc 2. Các góc đọc của hình ảnh không đáng tin cậy. Tọa độ đọc dựa trên nhãn vẫn còn. Luôn đặt tên cho các trục. Kiểm tra tỉ lệ trước khi bạn mô tả một hình dạng. Bài kiểm tra số học giải quyết khiếu nại về một điểm, một đường hoặc một giao điểm. Thay thế và so sánh. Điều đó hoạt động bất cứ điều gì hình ảnh xuất hiện."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "maths.expression",
      "body": "Cặp là một cuộc hành trình từ cội nguồn. Số đầu tiên di chuyển theo chiều ngang. Thứ hai di chuyển theo chiều dọc. Các biển báo chỉ đường nào.",
      "notation": "(3, -2) = 3 sang phải, 2 xuống · (-3, 2) = 3 sang trái, 2 lên · (0, -4) = không dịch ngang, 4 xuống",
      "caption": "Hoán đổi những con số hoán đổi cuộc hành trình. (3, -2) ở dưới cùng bên phải và (-3, 2) ở trên cùng bên trái. 0 có nghĩa là không có chuyển động dọc theo trục đó. Đó là lý do tại sao (0, -4) nằm trên trục thẳng đứng, không nằm trong góc phần tư.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "x",
          "yLabel": "y",
          "xMin": 0,
          "xMax": 4,
          "yMin": 0,
          "yMax": 5,
          "points": [
            {
              "x": 1,
              "y": 2
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 3,
              "y": 1
            }
          ]
        },
        "caption": "Trên mặt phẳng tọa độ Oxy, điểm (2; 4) có hoành độ 2 và tung độ 4."
      }
    },
    {
      "id": "r2",
      "kind": "maths.expression",
      "body": "Một phương trình cho một y cho mỗi x. Bảng biến quy tắc thành điểm. Điểm A chỉ thuộc về khi cặp của nó thỏa mãn quy tắc.",
      "notation": "y = 2x + 1 · x = -1, 0, 1, 2 · y = -1, 1, 3, 5 · thử (2, 4): 2(2) + 1 = 5, không phải 4",
      "caption": "Điểm (2, 5) nằm trên đường thẳng. Quy tắc tạo ra 5 từ x = 2. (2, 4) là một đơn vị ở dưới nó và không đạt được bài kiểm tra tương tự. Phần chặn (0, 1) là hàng của bảng nơi x = 0."
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "Dòng có phương trình chỉ chứa y sẽ cố định chiều cao. Vì vậy nó nằm ngang. Đường A có phương trình chỉ chứa x cố định vị trí nằm ngang. Vì vậy, nó là theo chiều dọc.",
      "notation": "y = 3: (0, 3), (2, 3), (-1, 3) · x = -2: (-2, 0), (-2, 3), (-2, -1) · giao điểm (-2, 3)",
      "caption": "Mọi điểm trên y = 3 đều có chiều cao 3, bất kể x của nó là gì. Điều đó tạo thành một đường ngang. Mọi điểm trên x = -2 đều có x = -2, bất kể chiều cao của nó. Họ gặp nhau một lần tại (-2, 3). Đó là một cặp thỏa mãn cả hai."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Vẽ A(3, -2), B(-3, 2) và C(0, -4) trên một lưới. Mô tả hành trình đến từng điểm. Tên nơi mỗi người nằm.",
      "steps": [
        {
          "move": "Đối với A(3, -2), di chuyển 3 ngay từ đầu. Sau đó di chuyển 2 xuống. nằm ở góc phần tư phía dưới bên phải.",
          "why": "Số đầu tiên là ngang và số thứ hai là dọc. Điểm trừ trên 2 sẽ đưa đường di chuyển theo chiều dọc xuống dưới. Nó không gửi nó sang trái."
        },
        {
          "move": "Đối với B(-3, 2), di chuyển 3 sang trái rồi 2 lên trên. B nằm ở góc phần tư phía trên bên trái.",
          "why": "Điểm trừ thuộc về hoành độ. Vì thế nó chỉ đảo chiều di chuyển ngang. B không phải là A với dấu đã thay đổi."
        },
        {
          "move": "Đối với C(0, -4), không di chuyển theo chiều ngang. Đi 4 xuống. C nằm trên trục tung, không nằm trong góc phần tư.",
          "why": "Tọa độ 0 A có nghĩa là điểm không bao giờ rời khỏi trục đó. C nằm trên trục tung Oy vì x = 0. Nó sẽ chỉ nằm trên trục hoành Ox nếu y của nó là 0."
        },
        {
          "move": "Kiểm tra thứ tự. là (3, -2), không phải (-2, 3). Đọc ngược cặp này sẽ đặt A ở trên cùng bên trái, trong đó có B.",
          "why": "Đảo ngược cặp không phải là một sai sót nhỏ. Nó di chuyển điểm đến một góc phần tư khác. Nói to hành trình khi bạn kiểm tra: 'ba đúng, hai xuống'."
        }
      ],
      "answer": "là 3 bên phải và 2 ở dưới, ở phía dưới bên phải. B là 3 bên trái và 2 ở trên, ở trên cùng bên trái. C là 4 hướng xuống, trên trục tung."
    },
    {
      "id": "w2",
      "prompt": "Hoàn thành bảng cho y = 2x - 1. Sử dụng x = -1, 0, 1 và 2. Vẽ các điểm và tham gia chúng. Sau đó quyết định xem (3, 4) có nằm trên đường thẳng hay không.",
      "steps": [
        {
          "move": "Thay thế mỗi x. 2(-1) - 1 = -3. 2(0) - 1 = -1. 2(1) - 1 = 1. 2(2) - 1 = 3.",
          "why": "Bảng là quy tắc được áp dụng bốn lần. Xử lý x âm trước. Nhân đôi -1 sẽ mang lại -2 chứ không phải +2 và điều đó giữ cho hàng đầu tiên ở đúng."
        },
        {
          "move": "Các cặp là (-1, -3), (0, -1), (1, 1) và (2, 3). Hãy vẽ chúng. Nối chúng bằng một đường thẳng.",
          "why": "Mỗi cặp là (x, y), theo thứ tự đó. Các điểm thẳng hàng vì mỗi bước của 1 trong x sẽ thêm 2 vào y. chao đảo có nghĩa là một hàng bị sai."
        },
        {
          "move": "Đường thẳng cắt trục tung tại (0, -1). Đó chính là giá trị của y khi x = 0.",
          "why": "Phần chặn là một mục trong bảng, không phải là một thực tế riêng biệt. Phương trình và bảng phải cho cùng một điểm."
        },
        {
          "move": "Kiểm tra (3, 4). Thay x = 3 vào quy tắc: 2(3) - 1 = 5. Điểm y là 4. Vì vậy (3, 4) không có trên mạng. (3, 5) là.",
          "why": "Điểm A chỉ thuộc khi cả hai tọa độ đều thỏa mãn phương trình. Sự thay thế là một bài kiểm tra. Biểu đồ được đọc bằng mắt có thể dễ dàng là một hình vuông."
        }
      ],
      "answer": "Bảng: -3, -1, 1, 3 cho x = -1, 0, 1, 2. Chặn (0, -1). (3, 4) không có trên mạng. Quy tắc cho 5 tại x = 3."
    },
    {
      "id": "w3",
      "prompt": "Trên một lưới, hãy mô tả các dòng y = 3 và x = -2. Cho biết địa điểm họ gặp nhau.",
      "steps": [
        {
          "move": "y = 3 sửa chiều cao ở 3. Các điểm như (0, 3), (2, 3) và (-1, 3) đều thỏa mãn điều đó. Vì vậy, đường thẳng nằm ngang.",
          "why": "Phương trình chỉ chứa y nên x tự do. Tọa độ ngang tự do với chiều cao cố định sẽ tạo ra đường từ trái sang phải."
        },
        {
          "move": "x = -2 sửa vị trí nằm ngang tại -2. Các điểm như (-2, 0), (-2, 3) và (-2, -1) đều thỏa mãn điều đó. Vì vậy, đường thẳng đứng.",
          "why": "Ở đây y tự do và x được ghim. Chữ cái trong phương trình là tọa độ không thể thay đổi. Chính điều đó quyết định hướng đi."
        },
        {
          "move": "Việc vượt biển phải thỏa mãn cả hai. X của nó là -2 và y của nó là 3. Vậy là đúng (-2, 3).",
          "why": "Điểm A trên cả hai đường phải tuân theo cả hai phương trình cùng một lúc. Đọc đoạn gạch ngang trên hình. Sau đó kiểm tra nó bằng cách thay thế. Cả hai tuyến đường đều đưa ra câu trả lời giống nhau."
        }
      ],
      "answer": "y = 3 nằm ngang ở độ cao 3. x = -2 thẳng đứng tại -2. Họ gặp nhau tại (-2, 3)."
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "(2, 5) và (5, 2) đặt tên cho cùng một điểm. Cả hai đều sử dụng số 2 và 5.",
      "whyItFails": "Thứ tự là địa chỉ. (2, 5) là hai bên phải và năm bên trên. (5, 2) năm bên phải và hai bên trên. Hoán đổi cặp phản ánh điểm trong dòng y = x. Vì vậy, hai điểm là những nơi khác nhau, trừ khi các số bằng nhau. Mỗi lần đọc gradient hoặc giao lộ sau này sẽ kế thừa lỗi.",
      "correction": "Nói to hành trình trước khi vẽ đồ thị: 'hai bên phải, năm bên trên'. Viết x trước y mọi lúc. Trên bản đồ, sử dụng hướng đông trước khi hướng bắc. Nếu một điểm có vẻ sai, hãy kiểm tra thứ tự của nó trước. Sau đó kiểm tra số học.",
      "contrast": {
        "wrong": "(2, 5) và (5, 2) ở cùng một nơi",
        "right": "(2, 5) là 2 đúng và 5 tăng; (5, 2) là 5 đúng và 2 cao hơn"
      }
    },
    {
      "id": "m2",
      "belief": "(0, 3) nằm trên trục hoành Ox, vì tọa độ đầu tiên là 0.",
      "whyItFails": "zero x có nghĩa là không có chuyển động ngang. Vì vậy điểm không bao giờ rời khỏi trục thẳng đứng. Nó là 3 hướng lên, trên trục tung Oy. Trục hoành Ox là tập hợp các điểm có y = 0, chẳng hạn như (4, 0). Nó không phải là tập hợp các điểm với x = 0.",
      "correction": "Hỏi tọa độ nào cố định bằng 0. Sau đó đặt tên cho trục khác. Trục tung là x = 0. Trục ngang là y = 0. Vẽ điểm và nhìn vào trục mà nó nằm trên đó. Đừng suy luận từ vị trí của số trong cặp.",
      "contrast": {
        "wrong": "(0, 3) nằm trên trục hoành Ox",
        "right": "(0, 3) nằm trên trục tung Oy; (3, 0) nằm trên trục hoành Ox"
      }
    },
    {
      "id": "m3",
      "belief": "y = 3 là một đường thẳng đứng, vì phương trình bắt đầu bằng y.",
      "whyItFails": "Phương trình cố định y, tức là chiều cao, cho mọi điểm. x là miễn phí. có chiều cao cố định với vị trí nằm ngang tự do vẽ một đường ngang. Dòng x = 3 thì làm điều ngược lại. Nó cố định vị trí nằm ngang, sao cho đường thẳng đó là thẳng đứng.",
      "correction": "Chọn hai điểm thỏa mãn phương trình. Nếu chúng có chung y và khác nhau ở x thì đường thẳng nằm ngang. Nếu chúng có chung điểm x và khác nhau về y thì đó là đường thẳng đứng. Chữ hiện tại là tọa độ được ghim. Tọa độ được ghim quyết định hướng.",
      "contrast": {
        "wrong": "y = 3 thẳng đứng",
        "right": "y = 3 nằm ngang ở độ cao 3; x = 3 thẳng đứng tại 3"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Điểm A là vị trí 4 bên trái và 3 vị trí phía dưới gốc. Viết tọa độ của nó và đặt tên cho góc phần tư mà nó nằm trong đó.",
      "hint": "Bên trái là hướng ngang âm và hướng xuống là hướng dọc âm. Viết di chuyển ngang đầu tiên.",
      "answer": "Điểm là (-4, -3). Cả hai tọa độ đều âm nên nó nằm ở góc phần tư phía dưới bên trái, góc phần tư thứ ba.",
      "feedback": {
        "correct": "Bạn tiếp tục di chuyển theo chiều ngang trước và xác định hướng cho cả hai âm bản, thay vì coi các dấu hiệu như một vật trang trí.",
        "incorrect": "Bên trái làm cho x âm và xuống làm cho y âm, do đó cặp này là (-4, -3) theo thứ tự đó. Việc viết (-3, -4) sẽ là 3 bên trái và 4 xuống, một điểm khác."
      }
    },
    {
      "id": "p2",
      "prompt": "Hoàn thành bảng giá trị của x = 0, 1 và 2. Sử dụng y = 3x - 2. Sau đó quyết định xem (2, 5) có nằm trên đường thẳng hay không.",
      "hint": "Thay thế mỗi x vào quy tắc. Đối với phần cuối cùng, hãy so sánh y mà quy tắc tạo ra với y trong cặp chứ không chỉ x.",
      "answer": "Bảng là y = -2, 1 và 4 dành cho x = 0, 1 và 2. Tại x = 2 quy tắc cho 3(2) - 2 = 4, nhưng điểm có y = 5, vì vậy (2, 5) không có trên đường dây; (2, 4) là.",
      "feedback": {
        "correct": "Bạn đã sử dụng quy tắc để tạo bảng và sử dụng lại quy tắc đó để kiểm tra điểm, đây là thao tác tương tự theo hai hướng.",
        "incorrect": "Quy tắc cho 4 khi x = 2, không phải 5, vì vậy (2, 5) là một đơn vị phía trên đường thẳng. Điểm A chỉ nằm trên đường thẳng khi quy tắc tạo ra y từ x của nó."
      }
    },
    {
      "id": "p3",
      "prompt": "Hãy mô tả các dòng y = -1 và x = 4. Cho biết địa điểm họ gặp nhau.",
      "hint": "Hỏi tọa độ nào sửa được từng phương trình. cố định y cho đường ngang; một x cố định cho một đường thẳng đứng.",
      "answer": "y = -1 nằm ngang ở độ cao -1; x = 4 thẳng đứng tại 4. Họ gặp nhau tại (4, -1), một cặp có x là 4 và y là -1.",
      "feedback": {
        "correct": "Bạn đặt tên cho hướng từ tọa độ sửa từng phương trình, sau đó kết hợp hai giá trị cố định đó để tìm giao điểm.",
        "incorrect": "y = -1 cố định chiều cao nên nằm ngang; x = 4 cố định vị trí nằm ngang nên thẳng đứng. Đường giao nhau là (4, -1), không phải (-1, 4)."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Điểm A P là vị trí của 2 bên trái và 5 vị trí lên so với điểm gốc. Viết tọa độ của P. Đặt tên cho góc phần tư của nó. Nói tại sao (2, 5) lại là điểm khác. Người học nói (0, 3) nằm trên trục hoành Ox. Sửa chúng. Kiểm tra (4, 7) bằng cách thay thế trong y = 2x - 1.",
      "modelAnswer": "P là (-2, 5), ở góc phần tư trên cùng bên trái. (2, 5) là 2 đúng và 5 ở trên. (-2, 5) ở bên trái 2 và 5 ở trên. Dấu của hoành độ di chuyển điểm qua trục tung. Vậy là 2 nơi khác nhau. (0, 3) không có chuyển động ngang. Vì vậy, nó nằm trên trục tung Oy, hướng lên trên ba. Điểm A trên trục hoành Ox có y = 0, chẳng hạn như (3, 0). Bây giờ hãy kiểm tra (4, 7). Thay x = 4 thành y = 2x - 1: 2(4) - 1 = 7. Cái đó bằng điểm của y. Vì vậy (4, 7) nằm trên đường thẳng. Sự thay thế kiểm tra cả hai tọa độ cùng một lúc. Đọc nó ra khỏi biểu đồ có thể là một hình vuông.",
      "marking": [
        "Viết P là (-2, 5) và đặt tên cho góc phần tư thứ hai, trên cùng bên trái.",
        "Giải thích rằng dấu của hoành độ, không chỉ kích thước, phân biệt (2, 5) với (-2, 5).",
        "Sửa (0, 3) theo trục tung Oy và đưa ra ví dụ về một điểm trên trục hoành Ox với y = 0.",
        "Thay thế x = 4 vào quy tắc, thu được 7 và kết luận rằng (4, 7) phù hợp."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "Điểm A là điểm 3 ở bên phải và 4 ở vị trí thấp hơn so với gốc tọa độ. Viết tọa độ của nó.",
      "modelAnswer": "(3, -4)",
      "marking": [
        "Viết nước đi ngang trước: 3.",
        "Sử dụng số âm cho xu hướng đi xuống: -4, cho (3, -4)."
      ],
      "check": {
        "accepted": [
          "(3, -4)",
          "(3,-4)",
          "3, -4",
          "3,-4"
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Đường thẳng x = -2 cắt trục hoành Ox ở đâu? Cho tọa độ của đường giao nhau.",
      "modelAnswer": "(-2, 0)",
      "marking": [
        "Sử dụng x = -2 cho đường thẳng đứng.",
        "Đặt y = 0 trên trục hoành Ox, cho ra (-2, 0)."
      ],
      "check": {
        "accepted": [
          "(-2, 0)",
          "(-2,0)",
          "-2, 0",
          "-2,0"
        ]
      }
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Bảng cho ra y = 2x − 1. Các giá trị x là −1, 0, 1 và 2. Hoàn thành bảng. Vẽ các điểm và tham gia chúng. Đọc giá trị của y khi x = 1,5. Giải thích tại sao điểm (2, 3) nằm trên đường thẳng.",
      "modelAnswer": "Các giá trị y là −3, −1, 1 và 3. Vẽ và nối, chúng tạo thành một đường thẳng. Tại x = 1,5, đường dây nằm ở giữa đường. Nó nằm giữa y = 1 và y = 3. Vậy y = 2. Điểm (2, 3) nằm trên đường thẳng. Thay thế x = 2 sẽ cho 2 × 2 − 1 = 3. Điều đó khớp với tung độ của nó.",
      "marking": [
        "Hoàn thành bảng với −3, −1, 1 và 3.",
        "Vẽ và nối các điểm, đồng thời đọc y = 2 tại x = 1,5.",
        "Thay thế x = 2 thành y = 2x − 1 và hiển thị kết quả là 3, do đó (2, 3) thuộc về."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Ứng dụng đi bộ hiển thị hai con đường thẳng băng qua công viên: con đường A là y = x + 3 và con đường B là y = 2x + 1. Hai điểm kiểm tra được đánh dấu tại (-2, 1) và (2, 5). Chứng minh rằng cả hai điểm kiểm tra đều nằm trên đường A. Quyết định xem đường nào cũng nằm trên đường B. Tìm nơi các đường giao nhau mà không vẽ chúng. Giải thích ý nghĩa của việc vượt qua. Nói lý do tại sao một bức tranh có thể đánh lừa về hệ số góc.",
      "whyItTransfers": "Bài học vẽ một bảng, kiểm tra một điểm theo một quy tắc và đọc một điểm giao nhau. Ở đây, người học phải kiểm tra hai điểm theo hai quy tắc, sử dụng điểm chung làm giao điểm, giải cặp đại số mà không dùng lưới, sau đó suy luận về ý nghĩa của giao điểm chung cũng như thang đo bị biến dạng có thể và không thể hiển thị. Số học rất quen thuộc; quyết định về những sự kiện nào đang được so sánh là mới.",
      "answer": "Đối với đường dẫn A, (-2, 1) cho -2 + 3 = 1 và (2, 5) cho 2 + 3 = 5, vì vậy cả hai điểm kiểm tra đều nằm trên đó. Đối với đường B, (-2, 1) cho 2(-2) + 1 = -3, không phải 1 nên không nằm trên B; (2, 5) cho 2(2) + 1 = 5, đúng vậy. Giao điểm là điểm thỏa mãn cả hai quy tắc: x + 3 = 2x + 1, do đó x = 2 và y = 5, là (2, 5), điểm kiểm tra mà cả hai đường dẫn đều chia sẻ. Sự giao nhau đó là nghiệm của cặp phương trình: chính một cặp giá trị làm cho cả hai phát biểu đều đúng cùng một lúc. So sánh hệ số góc bằng mắt là không đáng tin cậy khi các trục có tỉ lệ khác nhau, vì các bước bằng nhau trên hai trục khi đó sẽ có khoảng cách khác nhau trên trang; tọa độ đọc trên nhãn vẫn chính xác, nhưng góc biểu kiến ​​thì không.",
      "marking": [
        "Thay thế cả hai điểm kiểm tra vào y = x + 3 và cho thấy rằng cả hai đều thỏa mãn điều đó.",
        "Kiểm tra cả hai điểm kiểm tra trong y = 2x + 1 và xác định (2, 5) là điểm kiểm tra trên cả hai đường dẫn.",
        "Giải x + 3 = 2x + 1 để thu được x = 2, sau đó là y = 5 và tên (2, 5) làm đường giao nhau.",
        "Giải thích rằng giao điểm là cặp thỏa mãn cả hai phương trình và tỉ lệ trục không bằng nhau khiến cho hệ số góc thị giác trở thành một so sánh không đáng tin cậy."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Viết tọa độ điểm 5 đặt ở bên trái và 2 đặt lên kể từ gốc tọa độ.",
      "answer": "(-5, 2): di chuyển ngang là âm đến trước, di chuyển dọc là dương đến thứ hai.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Quyết định xem (3, 8) có nằm trên đường y = 3x - 1 hay không, thể hiện sự thay thế.",
      "answer": "Thay x = 3 sẽ được 3(3) - 1 = 8, bằng y của điểm, vì vậy (3, 8) thẳng hàng.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Hãy mô tả các đường thẳng y = -2 và x = 4 và cho biết điểm chúng gặp nhau.",
      "answer": "y = -2 cố định chiều cao nên nằm ngang tại -2; x = 4 cố định vị trí nằm ngang nên thẳng đứng tại 4. Họ gặp nhau tại (4, -2).",
      "when": "month-later"
    }
  ],
  "summary": [
    "Cặp là (x, y). Đầu tiên di chuyển theo chiều ngang, sau đó theo chiều dọc. Thứ tự là địa chỉ và việc hoán đổi các số sẽ di chuyển điểm.",
    "Tọa độ 0 của có nghĩa là không có chuyển động dọc theo trục đó. Trục tung là x = 0. Trục hoành là y = 0.",
    "Một phương trình là một quy tắc mà các điểm thuộc về. Xây dựng một bảng để vẽ đường. Thay thế để quyết định xem một điểm nhất định có nằm trên đó hay không.",
    "cố định y cho một đường ngang. cố định x cho đường thẳng đứng. Tọa độ được ghim quyết định hướng.",
    "Nơi hai đường thẳng cắt nhau, tọa độ thỏa mãn cả hai phương trình cùng một lúc. Đó là ý nghĩa của việc giải quyết chúng đồng thời."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi điểm được mô tả dưới dạng một hướng và một khoảng cách bằng chữ cũng như một cặp số và mỗi bảng được viết dưới dạng danh sách các cặp (x, y) theo thứ tự, vì vậy không có câu trả lời nào phụ thuộc vào việc nhìn thấy lưới."
    },
    {
      "need": "low-vision",
      "alternative": "Tọa độ và phương trình được thiết lập trong bài đọc theo kích thước người học đã chọn. Hình vẽ trong kế hoạch được mô tả bằng chú thích và câu trả lời của bài học này nêu tên điểm bằng từ cũng như ký hiệu."
    },
    {
      "need": "dyslexia",
      "alternative": "Di chuyển theo chiều ngang luôn được nêu trước di chuyển theo chiều dọc và quy tắc được áp dụng theo bốn bước được đánh số ngắn thay vì một bảng dày đặc, do đó người đọc có thể theo dõi từng thao tác một."
    },
    {
      "need": "colour-vision",
      "alternative": "Các góc phần tư và đường thẳng được đặt tên theo tọa độ và các từ chỉ hướng — trên cùng bên trái, nằm ngang ở độ cao 3 — không bao giờ theo màu sắc. Không có nội dung nào trong bài yêu cầu người học phân biệt các đường nét bằng màu sắc."
    },
    {
      "need": "motor",
      "alternative": "Tất cả các câu trả lời thực hành và đánh giá đều được đánh máy. Không cần kéo điểm, vẽ đường hoặc nhấp vào lưới để thể hiện phương pháp."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Written for OpenMind.",
      "reproduction": "none",
      "note": "All explanations, examples, practice, assessments and the two-path park transfer are original to OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for algebra and graphs.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "OpenMind curriculum team",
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
      "translator": "OpenMind research-based Vietnamese draft; machine-translated draft awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
