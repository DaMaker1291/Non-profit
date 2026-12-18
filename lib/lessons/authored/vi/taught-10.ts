import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_10: Record<string, TaughtLesson> = {
  "electricity-circuits": {
    "hook": "Hai bóng đèn giống hệt nhau. Một pin. Đấu dây lần lượt từng cái một. Cả hai đều trông mờ mịt. Bây giờ nối chúng cạnh nhau. Cung cấp cho mỗi bóng đèn đường dẫn riêng trở lại pin. Cả hai đều sáng như chỉ một bóng đèn.",
    "why": "Các bóng đèn không thay đổi. Pin không thay đổi. Vì vậy, sự khác biệt phải nằm ở những gì mỗi bóng đèn nhận được. Một mạch điện là một câu chuyện năng lượng được kể bằng hai loại tiền tệ. Cường độ dòng điện tích chảy và không bao giờ được sử dụng hết. Năng lượng cho mỗi lần sạc được chuyển giao và sử dụng hết. Hãy tách hai cái đó ra, và chủ đề này rất đơn giản.",
    "summary": [
      "Bạn có thể giải thích tại sao cường độ dòng điện trong bóng đèn không dùng hết được không?",
      "Bạn có thể giải thích những biện pháp hiệu điện thế?",
      "Bạn có thể sử dụng V = I R và đặt tên cho giả định của nó không?",
      "Bạn có thể tính được cường độ dòng điện và hiệu điện thế nối tiếp, song song không?"
    ],
    "sections": [
      {
        "heading": "Cường độ dòng điện là điện tích đi qua, không phải điện tích đã sử dụng hết",
        "paragraphs": [
          "Mạch điện là một đường dẫn kín cho điện tích. Cường độ dòng điện là tốc độ điện tích đi qua một điểm. Ta đo nó bằng ampe; một ampe là một culông mỗi giây.",
          "Culông là một lượng điện tích lớn. Điện tích không được tạo ra và cũng không bị mất đi. Vì vậy, trong một mạch kín, cùng một lượng điện tích đi qua mọi điểm. Cường độ dòng điện trước và sau bóng đèn là như nhau.",
          "Bóng đèn không dùng hết dòng điện. Nó lấy năng lượng từ điện tích đi qua. Đó là lý do ampe kế chỉ cùng một giá trị ở mọi nơi trong đoạn mạch nối tiếp.",
          "Ampe kế là dụng cụ đo cường độ dòng điện. Hai số đọc ở hai bên một linh kiện không phải là dòng vào và dòng ra. Nếu dòng điện bị dùng hết, điện tích sẽ tích tụ bên trong bóng đèn; không có định luật vật lí nào cho phép điều đó."
        ],
        "keyTerms": [
          "cường độ dòng điện",
          "điện tích",
          "ampe",
          "ampe kế"
        ],
        "question": "Một bóng đèn nằm trong một vòng nối tiếp. So sánh cường độ dòng điện sau bóng đèn với cường độ dòng điện trước bóng đèn như thế nào?",
        "choices": [
          {
            "text": "Nó giống nhau",
            "correct": true,
            "why": "Điện tích được bảo toàn, do đó, cùng một điện tích sẽ truyền qua mọi điểm trong một đoạn mạch nối tiếp."
          },
          {
            "text": "Nó nhỏ hơn vì bóng đèn sử dụng hết điện năng",
            "correct": false,
            "why": "Bóng đèn truyền năng lượng chứ không tích điện. Cường độ dòng điện không được sử dụng hết."
          },
          {
            "text": "Nó lớn hơn vì bóng đèn thêm điện tích",
            "correct": false,
            "why": "Bóng đèn không tạo ra điện tích; điện tích được bảo toàn."
          },
          {
            "text": "Nó bằng 0 sau bóng đèn",
            "correct": false,
            "why": "Vòng dây đóng nên cường độ dòng điện tiếp tục chạy sau bóng đèn."
          }
        ],
        "why": "Điện tích được bảo toàn nên cường độ dòng điện giống nhau trong toàn bộ mạch điện.",
        "rule": "Cường độ dòng điện là tốc độ cường độ dòng điện tích và điện tích không bao giờ được sử dụng hết trong mạch.",
        "quickGo": {
          "prompt": "Một bóng đèn nhận được gì từ điện tích đi qua nó?",
          "choices": [
            {
              "text": "Năng lượng",
              "correct": true,
              "why": "Bóng đèn chuyển năng lượng từ điện tích thành ánh sáng và nhiệt."
            },
            {
              "text": "Thù lao",
              "correct": false,
              "why": "Điện tích không được sử dụng hết; điện tích tương tự tiếp tục đi vòng quanh."
            },
            {
              "text": "Hiện hành",
              "correct": false,
              "why": "Cường độ dòng điện là tốc độ cường độ dòng điện tích và giữ nguyên nối tiếp."
            },
            {
              "text": "Sức chống cự",
              "correct": false,
              "why": "Điện trở là một đặc tính của bóng đèn, không phải là thứ mà điện tích từ bỏ."
            }
          ],
          "why": "Bóng đèn chuyển năng lượng từ điện tích thành ánh sáng và nhiệt."
        }
      },
      {
        "heading": "Hiệu điện thế là năng lượng trên mỗi lần sạc và đó là những gì được chia sẻ",
        "paragraphs": [
          "Pin cung cấp cho mỗi culông một lượng năng lượng nhất định. Khi điện tích đi qua một linh kiện, một phần năng lượng thoát ra dưới dạng ánh sáng và nhiệt. Hiệu điện thế giữa hai đầu linh kiện tính năng lượng đó trên mỗi culông.",
          "Hiệu điện thế là năng lượng truyền cho mỗi culông đi qua. Đơn vị của nó là vôn; một vôn là một jun trên culông. Vì vậy cả số và đơn vị đều là một phần của câu trả lời.",
          "Trong đoạn mạch nối tiếp, điện tích lần lượt đi qua từng linh kiện. Năng lượng trên mỗi culông được chia cho từng linh kiện. Vì vậy các hiệu điện thế cộng lại bằng hiệu điện thế của nguồn.",
          "Trong đoạn mạch song song, mỗi nhánh nối thẳng với nguồn. Mỗi nhánh nhận toàn bộ năng lượng trên mỗi culông, nên mỗi nhánh có đủ hiệu điện thế của nguồn. Cường độ dòng điện sau đó chia ra vì điện tích có nhiều đường đi.",
          "Vôn kế đo hiệu điện thế. Nó được mắc song song với linh kiện, không mắc nối tiếp."
        ],
        "keyTerms": [
          "hiệu điện thế",
          "vôn",
          "vôn kế"
        ],
        "question": "Hai bóng đèn giống hệt nhau mắc nối tiếp vào nguồn điện 12 V. Hiệu điện thế giữa mỗi bóng đèn là bao nhiêu?",
        "choices": [
          {
            "text": "6V",
            "correct": true,
            "why": "Hiệu điện thế nguồn được chia đều nên mỗi bóng đèn có 12 2 = 6 V."
          },
          {
            "text": "12 V",
            "correct": false,
            "why": "Nối tiếp hiệu điện thế được chia sẻ; mỗi bóng đèn không nhận được nguồn cung cấp đầy đủ."
          },
          {
            "text": "24V",
            "correct": false,
            "why": "Các hiệu điện thế thêm vào nguồn cung cấp, do đó, mỗi hiệu điện thế nhỏ hơn 12 V, không lớn hơn."
          },
          {
            "text": "0 V",
            "correct": false,
            "why": "Cả hai bóng đèn đều nằm ngang nguồn cung cấp và mỗi bóng đèn đều có hiệu điện thế."
          }
        ],
        "why": "Trong nối tiếp hiệu điện thế thêm vào hiệu điện thế cung cấp.",
        "rule": "Hiệu điện thế là năng lượng trên mỗi culông; nối tiếp nó được chia sẻ và song song đó, mỗi chi nhánh sẽ nhận được toàn bộ nguồn cung.",
        "quickGo": {
          "prompt": "Hai bóng đèn mắc song song vào nguồn điện 6V. Hiệu điện thế giữa mỗi bóng đèn là bao nhiêu?",
          "choices": [
            {
              "text": "6V",
              "correct": true,
              "why": "Mỗi nhánh song song nằm thẳng qua nguồn cung cấp, do đó mỗi nhánh có đủ 6 V."
            },
            {
              "text": "3V",
              "correct": false,
              "why": "Điều đó đúng khi mắc nối tiếp các bóng đèn giống hệt nhau chứ không phải mắc song song."
            },
            {
              "text": "12 V",
              "correct": false,
              "why": "Các nhánh song song không thêm hiệu điện thế; mỗi cái đều nhận được hiệu điện thế cung cấp."
            },
            {
              "text": "0 V",
              "correct": false,
              "why": "Mỗi nhánh được kết nối qua nguồn cung cấp."
            }
          ],
          "why": "Mỗi nhánh song song nằm thẳng qua nguồn cung cấp, do đó mỗi nhánh có đủ 6 V."
        }
      },
      {
        "heading": "Sự phản kháng là sự đối lập tạo ra dòng chảy",
        "paragraphs": [
          "Điện trở đo mức một linh kiện cản dòng điện. Đơn vị của nó là ôm. Với một linh kiện ở nhiệt độ ổn định, cường độ dòng điện tỉ lệ thuận với hiệu điện thế.",
          "Tỉ lệ thuận nghĩa là khi đại lượng này tăng gấp đôi thì đại lượng kia cũng tăng gấp đôi. Hằng số trong liên hệ đó là điện trở. Vì vậy hiệu điện thế bằng cường độ dòng điện nhân với điện trở.",
          "Sắp xếp lại công thức là kĩ năng hằng ngày. Điện trở bằng hiệu điện thế chia cho cường độ dòng điện; cường độ dòng điện bằng hiệu điện thế chia cho điện trở.",
          "Quy tắc đó giả định nhiệt độ không đổi. Dây tóc bóng đèn nóng lên khi phát sáng, và điện trở của nó tăng khi nóng hơn. Vì vậy đồ thị cường độ dòng điện theo hiệu điện thế cong, không phải đường thẳng.",
          "Gọi tên giả định là một phần của việc dùng phương trình một cách trung thực. Một số linh kiện được thiết kế để phá vỡ giả định đó. Nhiệt điện trở thay đổi điện trở theo nhiệt độ. Điốt chỉ cho dòng điện đi qua một chiều."
        ],
        "keyTerms": [
          "điện trở",
          "ôm",
          "nhiệt điện trở",
          "điốt"
        ],
        "question": "Nguồn 12 V truyền cường độ dòng điện 3 A qua một điện trở. Sức đề kháng của nó là gì?",
        "choices": [
          {
            "text": "4 Ω",
            "correct": true,
            "why": "R = V ÷ I = 12 V 3 A = 4 Ω."
          },
          {
            "text": "36 Ω",
            "correct": false,
            "why": "Chỉ nhân nếu bạn muốn hiệu điện thế từ cường độ dòng điện và điện trở; ở đây chia."
          },
          {
            "text": "0,25 Ω",
            "correct": false,
            "why": "Điều đó chia cường độ dòng điện theo hiệu điện thế, một cách sai lầm."
          },
          {
            "text": "4V",
            "correct": false,
            "why": "Điện trở được đo bằng ôm, không phải vôn."
          }
        ],
        "why": "Sắp xếp lại V = I R thành R = V ÷ I.",
        "rule": "V = I R giữ cho một linh kiện ở nhiệt độ không đổi và điện trở được đo bằng ôm.",
        "formula": {
          "notation": "V = tôi R",
          "meaning": "V là hiệu điện thế tính bằng vôn, I là cường độ dòng điện tính bằng ampe và R là điện trở tính bằng ôm.",
          "example": "Nguồn 12 V dẫn dòng 3 A qua điện trở cho R = 12 3 = 4 Ω."
        },
        "quickGo": {
          "prompt": "Tại sao đồ thị cường độ dòng điện-hiệu điện thế của bóng đèn dây tóc lại cong?",
          "choices": [
            {
              "text": "Điện trở của nó tăng lên khi nó nóng lên",
              "correct": true,
              "why": "Dây tóc nóng lên nên điện trở của nó tăng lên và đồ thị không phải là đường thẳng."
            },
            {
              "text": "Điện trở của nó không đổi",
              "correct": false,
              "why": "Một điện trở không đổi sẽ tạo ra một đường thẳng đi qua gốc tọa độ."
            },
            {
              "text": "Hiệu điện thế của nó luôn bằng không",
              "correct": false,
              "why": "Bóng đèn có hiệu điện thế chạy qua nó; đường cong là do nhiệt."
            },
            {
              "text": "Nó ngừng tuân theo sự bảo toàn điện tích",
              "correct": false,
              "why": "Điện tích vẫn được bảo toàn; chỉ có giả định nhiệt độ không đổi là không thành công."
            }
          ],
          "why": "Dây tóc nóng lên nên điện trở của nó tăng lên và đồ thị không phải là đường thẳng."
        }
      },
      {
        "heading": "Nối tiếp và song song là hệ quả, không phải quy ước",
        "paragraphs": [
          "Trong đoạn mạch nối tiếp chỉ có một đường đi. Dòng điện không còn lối khác, nên nó như nhau dọc khắp mạch. Các điện trở cộng lại vì điện tích lần lượt bị đẩy qua từng chướng ngại.",
          "Đoạn mạch song song có nhiều đường đi. Dòng điện chia giữa các nhánh. Điện trở tương đương giảm: một đường mới giúp điện tích di chuyển dễ hơn, nên mạch song song hút nhiều dòng điện hơn từ cùng một nguồn.",
          "Cả hai quy tắc đều xuất phát từ hai sự thật giống nhau. Điện tích được bảo toàn tại nút giao. Năng lượng trên mỗi culông được bảo toàn quanh một vòng mạch kín.",
          "Người học có thể suy ra các quy tắc để bắt đầu một câu hỏi mới, kể cả câu hỏi chưa từng gặp. Một người chỉ học thuộc 'các điện trở cộng lại khi nối tiếp' sẽ không có gì để học lại; một mạch hỗn hợp cần cả hai quy tắc cùng lúc."
        ],
        "keyTerms": [
          "nối tiếp",
          "song song",
          "điện trở tương đương"
        ],
        "question": "Hai điện trở 6 Ω mắc nối tiếp trên nguồn điện 12 V. Cường độ dòng điện là gì?",
        "choices": [
          {
            "text": "1 A",
            "correct": true,
            "why": "Điện trở tương đương = 6 + 6 = 12 Ω; I = V ÷ R = 12 12 = 1 A."
          },
          {
            "text": "2 A",
            "correct": false,
            "why": "Điều đó chỉ sử dụng một điện trở 6 Ω thay vì tổng số 12 Ω."
          },
          {
            "text": "0,5 A",
            "correct": false,
            "why": "Điều đó sử dụng 24 Ω, nhưng điện trở nối tiếp cộng thêm 12 Ω."
          },
          {
            "text": "12 A",
            "correct": false,
            "why": "Chia 12 V cho 12 Ω, không để hiệu điện thế như cường độ dòng điện."
          }
        ],
        "why": "Nối tiếp các điện trở cộng lại thì dùng I = V ÷ R.",
        "rule": "Cường độ dòng điện mắc nối tiếp bằng nhau và điện trở cộng thêm; song song hiệu điện thế là như nhau và cường độ dòng điện thêm vào.",
        "quickGo": {
          "prompt": "Hai bóng đèn 3 Ω mắc song song trên nguồn điện 6 V. Tổng cường độ dòng điện từ nguồn cung cấp là gì?",
          "choices": [
            {
              "text": "4 A",
              "correct": true,
              "why": "Mỗi nhánh lấy 6 ÷ 3 = 2 A nên tổng là 2 + 2 = 4 A."
            },
            {
              "text": "1 A",
              "correct": false,
              "why": "Điều đó sử dụng điện trở tương đương là 6 Ω, nhưng điện trở song song thấp hơn."
            },
            {
              "text": "2 A",
              "correct": false,
              "why": "Đó là cường độ dòng điện trong một nhánh chứ không phải toàn bộ."
            },
            {
              "text": "12 A",
              "correct": false,
              "why": "Chia mỗi hiệu điện thế nhánh cho điện trở của nó trước khi thêm."
            }
          ],
          "why": "Mỗi nhánh lấy 6 ÷ 3 = 2 A nên tổng là 2 + 2 = 4 A."
        }
      }
    ]
  },
  "moles-calcs": {
    "hook": "Bạn không thể đếm từng hạt 6,02 × 10³. Bạn có thể cân một mẫu. Mol tham gia hai hành động đó. Đó là một số lượng hạt cố định. Khối lượng của một mol tính bằng gam bằng khối lượng phân tử tương đối của chất đó. Khối lượng đó là khối lượng mol, tính bằng gam trên mol. Vì vậy, một nhà hóa học có thể biến số đọc trên cân thành số lượng hạt, sau đó chuyển số đếm thành khối lượng sản phẩm.",
    "why": "Mọi phép tính hóa học đều thực hiện cùng một động thái. Lấy số mol trước. Sau đó sử dụng một tỉ lệ. Không thể so sánh khối lượng, thể tích dung dịch và phương trình cân bằng. Mol mang lại cho họ một đơn vị chung. Nó cũng quyết định phản ứng nào có thể tạo ra: chất phản ứng cạn kiệt đầu tiên sẽ tạo thành sản phẩm.",
    "summary": [
      "Bạn có thể chuyển đổi khối lượng thành mol và ngược lại không?",
      "Bạn có thể chuyển đổi nồng độ và thể tích thành số mol?",
      "Bạn có thể sử dụng một phương trình cân bằng làm tỉ lệ mol và chỉ ra kết quả không?",
      "Bạn có thể xác định chất phản ứng hết?"
    ],
    "sections": [
      {
        "heading": "Mol là một con số có thể cân được",
        "paragraphs": [
          "Một mol là một lượng chất. Nó chứa 6,02 × 10³ hạt. Con số đó là hằng số Avogadro. Một mol không phải là khối lượng hay thể tích; đó là một sự đếm.",
          "Khối lượng của một mol tính bằng gam bằng khối lượng phân tử tương đối. Một mol cacbon-12 là 12 g, một mol nước khoảng 18 g và một mol natri hydroxit là 40 g. Mỗi mẫu chứa cùng một số đơn vị công thức.",
          "Khối lượng phân tử tương đối, Mr, được tìm thấy bằng cách cộng khối lượng nguyên tử tương đối của mỗi nguyên tử trong công thức. Đối với NaOH, Mr = 23 + 16 + 1 = 40. Đối với CO₂, Mr = 12 + 2 × 16 = 44. Khối lượng mol M là khối lượng của một mol tính bằng g/mol và n = m ÷ M."
        ],
        "keyTerms": [
          "mol",
          "hằng số Avogadro",
          "khối lượng phân tử tương đối",
          "khối lượng mol"
        ],
        "question": "Khối lượng mol của CO₂ là bao nhiêu? (C = 12, O = 16)",
        "choices": [
          {
            "text": "44 g/mol",
            "correct": true,
            "why": "Mr = 12 + 2 × 16 = 44. Khối lượng mol có cùng số nhưng có đơn vị là g/mol."
          },
          {
            "text": "12 g/mol",
            "correct": false,
            "why": "12 chỉ là sự đóng góp cacbon. Thêm hai nguyên tử oxy: 12 + 32 = 44."
          },
          {
            "text": "32 g/mol",
            "correct": false,
            "why": "32 chỉ là hai nguyên tử oxy. Thêm cacbon: 12 + 32 = 44."
          },
          {
            "text": "28 g/mol",
            "correct": false,
            "why": "28 là khối lượng mol của cacbon monoxit, CO. Cacbon đioxit có hai oxy: 44."
          }
        ],
        "why": "Mr = 12 + 2 × 16 = 44. Khối lượng mol có cùng số nhưng có đơn vị là g/mol.",
        "rule": "Một mol là 6,02 × 10³ hạt và khối lượng của nó tính bằng gam bằng khối lượng phân tử tương đối; n = m -> M.",
        "formula": {
          "notation": "n = m -> M",
          "meaning": "n là mol, m là khối lượng tính bằng gam và M là khối lượng mol tính bằng g/mol. Công thức khối lượng tương đối Mr không có đơn vị; M có đơn vị g/mol.",
          "example": "NaOH: 8,0 g ÷ 40 g/mol = 0,20 mol. Kiểm tra: 0,20 mol × 40 g/mol = 8,0 g."
        },
        "quickGo": {
          "prompt": "Có bao nhiêu mol trong 10,0 g CaCO₃? (M = 100 g/mol)",
          "choices": [
            {
              "text": "0.100 mol",
              "correct": true,
              "why": "n = m ÷ M = 10,0 100 = 0.100 mol."
            },
            {
              "text": "0,0100 mol",
              "correct": false,
              "why": "Đó chia cho 1000 thay vì 100. n = 10,0 100 = 0.100 mol."
            },
            {
              "text": "1,00 mol",
              "correct": false,
              "why": "Một mol CaCO₃ là 100 g. 10,0 g là một phần mười số đó, 0.100 mol."
            },
            {
              "text": "10,0 mol",
              "correct": false,
              "why": "Điều đó coi gram như mol. Chia cho khối lượng mol 100 g/mol: 0.100 mol."
            }
          ],
          "why": "n = m ÷ M = 10,0 100 = 0.100 mol."
        }
      },
      {
        "heading": "Làm việc theo mol, sau đó chuyển về đơn vị được yêu cầu",
        "paragraphs": [
          "Hầu hết câu hỏi cho một đại lượng và yêu cầu một đại lượng khác. Trước tiên hãy đổi đại lượng đã cho thành số mol. Sau đó dùng tỉ lệ hóa học. Cuối cùng đổi đáp án sang đơn vị được hỏi.",
          "Lấy 8,0 g natri hiđroxit. Mr = 40 nên khối lượng mol của nó là M = 40 g/mol. Khi đó n = 8,0 ÷ 40 = 0,20 mol. Ngược lại: m = 0,20 × 40 = 8,0 g. Làm ngược lại là một cách kiểm tra.",
          "Câu hỏi về đáp án cho nồng độ và thể tích thay vì khối lượng. Nồng độ mol là lượng chất tan trong một đềximét khối dung dịch, tính bằng mol/dm³. Một đềximét khối bằng 1000 cm³, nên hãy chia thể tích tính bằng cm³ cho 1000 trước. Sau đó dùng n = c × V."
        ],
        "keyTerms": [
          "nồng độ mol",
          "đềximét khối",
          "khối lượng mol"
        ],
        "question": "Lượng natri hydroxit 25,0 mol/dm³ có trong 0.100 cm³ là bao nhiêu?",
        "choices": [
          {
            "text": "0,00250 mol",
            "correct": true,
            "why": "V = 25,0 1000 = 0,0250 dm³. Khi đó n = c × V = 0.100 × 0,0250 = 0,00250 mol."
          },
          {
            "text": "2,50 mol",
            "correct": false,
            "why": "Điều đó sử dụng 25 dm³ thay vì 0,0250 dm³. Chia cm³ cho 1000 trước. n = 0,00250 mol."
          },
          {
            "text": "0.250 mol",
            "correct": false,
            "why": "Số đó chia cho 100 thay vì 1000. 25,0 cm³ là 0,0250 dm³, vì vậy n = 0,00250 mol."
          },
          {
            "text": "0,0250 mol",
            "correct": false,
            "why": "0,0250 là âm lượng tính bằng dm³, không phải số lượng. Nhân với 0.100 mol/dm³ để có 0,00250 mol."
          }
        ],
        "why": "V = 25,0 1000 = 0,0250 dm³. Khi đó n = c × V = 0.100 × 0,0250 = 0,00250 mol.",
        "rule": "Trước tiên hãy chuyển đổi số lượng đã cho thành số mol, sau đó áp dụng liên kết hóa học, sau đó chuyển đổi sang đơn vị được yêu cầu.",
        "formula": {
          "notation": "n = c × V",
          "meaning": "n là mol, c là nồng độ tính bằng mol/dm³ và V là thể tích tính bằng dm³. Chuyển đổi cm³ thành dm³ bằng cách chia cho 1000.",
          "example": "25,0 cm³ = 0,0250 dm³. 0.100 mol/dm³ × 0,0250 dm³ = 0,00250 mol."
        },
        "quickGo": {
          "prompt": "Khối lượng của 0.250 mol CaCO₃ là bao nhiêu? (M = 100 g/mol)",
          "choices": [
            {
              "text": "25,0 g",
              "correct": true,
              "why": "m = n × M = 0.250 × 100 = 25,0 g."
            },
            {
              "text": "0,00250 g",
              "correct": false,
              "why": "Đó là chia cho 100 thay vì nhân. m = 0.250 × 100 = 25,0 g."
            },
            {
              "text": "250 g",
              "correct": false,
              "why": "Nó lớn gấp mười lần. m = 0.250 × 100 = 25,0 g."
            },
            {
              "text": "100 g",
              "correct": false,
              "why": "100 g là một mol. 0.250 mol là một phần tư số đó, 25,0 g."
            }
          ],
          "why": "m = n × M = 0.250 × 100 = 25,0 g."
        }
      },
      {
        "heading": "Phương trình cân bằng cho tỉ lệ mol",
        "paragraphs": [
          "Các hệ số của phương trình cân bằng cho biết tỉ lệ mol trong đó các hạt phản ứng. Trong 2H₂ + O₂ → 2H₂O, hai mol hydro phản ứng với một mol oxy tạo thành hai mol nước.",
          "Các hệ số không phải là khối lượng. Hai mol H₂ có khối lượng khoảng 4 g và một mol O₂ có khối lượng khoảng 32 g. Trước tiên hãy đổi từng khối lượng thành mol.",
          "Đốt propan là một ví dụ đầy đủ. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Lấy 4,4 g propan, có M = 44 g/mol. Khi đó n = 4,4 ÷ 44 = 0,10 mol. Tỉ lệ cho 0,40 mol nước. Khối lượng của nó là 0,40 × 18 = 7,2 g."
        ],
        "keyTerms": [
          "tỉ lệ mol",
          "hệ số",
          "phương trình cân bằng"
        ],
        "question": "Trong C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, có bao nhiêu mol nước tạo thành từ 0,10 mol propan?",
        "choices": [
          {
            "text": "0,40 mol",
            "correct": true,
            "why": "Tỉ lệ mol là 1 propan: 4 nước. 0,10 mol × 4 = 0,40 mol nước."
          },
          {
            "text": "0,10 mol",
            "correct": false,
            "why": "Đó là lượng propan. Phương trình cho 4 nước cho mỗi 1 propan, nên nó là 0,40 mol."
          },
          {
            "text": "0,30 mol",
            "correct": false,
            "why": "Hệ số của nước là 4 chứ không phải 3. 0,10 × 4 = 0,40 mol."
          },
          {
            "text": "0.020 mol",
            "correct": false,
            "why": "Đó là chia theo tỉ lệ thay vì nhân. 0,10 × 4 = 0,40 mol."
          }
        ],
        "why": "Tỉ lệ mol là 1 propan: 4 nước. 0,10 mol × 4 = 0,40 mol nước.",
        "rule": "Sử dụng các hệ số của phương trình cân bằng dưới dạng tỉ lệ mol, không bao giờ sử dụng tỉ lệ khối lượng.",
        "formula": {
          "notation": "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
          "meaning": "Các hệ số cho tỉ lệ mol: 1 mol propan: 5 mol oxy: 3 mol cacbon đioxit: 4 mol nước.",
          "example": "4,4 g C₃H₈ ÷ 44 g/mol = 0,10 mol. 0,10 × 4 = 0,40 mol H₂O. 0,40 × 18 = 7,2 g."
        },
        "quickGo": {
          "prompt": "Khối lượng cacbon đioxit tạo thành từ 0,30 mol là bao nhiêu? (M = 44 g/mol)",
          "choices": [
            {
              "text": "13,2 gam",
              "correct": true,
              "why": "m = n × M = 0,30 × 44 = 13,2 g."
            },
            {
              "text": "0,0068 g",
              "correct": false,
              "why": "Đó chia cho 44 thay vì nhân. m = 0,30 × 44 = 13,2 g."
            },
            {
              "text": "1,32 g",
              "correct": false,
              "why": "Số đó nhân với 4,4 thay vì 44. m = 0,30 × 44 = 13,2 g."
            },
            {
              "text": "44 g",
              "correct": false,
              "why": "44 g là một mol. 0,30 mol nhỏ hơn một mol nên khối lượng là 13,2 g."
            }
          ],
          "why": "m = n × M = 0,30 × 44 = 13,2 g."
        }
      },
      {
        "heading": "Chất phản ứng hết hết trước",
        "paragraphs": [
          "Chất phản ứng thường không được cho theo đúng tỉ lệ. Một chất sẽ hết trước. Chất đó là chất phản ứng hết; nó giới hạn lượng sản phẩm tạo ra. Chất phản ứng còn lại là chất dư.",
          "Chia lượng mỗi chất phản ứng cho hệ số của nó. Thương nhỏ nhất chỉ ra chất phản ứng hết. Với 2H₂ + O₂ → 2H₂O, nếu có 4,0 mol H₂ và 1,0 mol O₂ thì hiđro cho 4,0 ÷ 2 = 2,0 còn oxi cho 1,0 ÷ 1 = 1,0. Oxi có thương nhỏ hơn nên nó là chất phản ứng hết.",
          "Sản phẩm thu được là 2,0 mol nước và còn lại 2,0 mol hiđro. Khi đã biết chất phản ứng hết, hãy dùng lượng của nó theo tỉ lệ. Không dùng lượng chất dư như thể tất cả đều phản ứng."
        ],
        "keyTerms": [
          "chất phản ứng hết",
          "chất dư",
          "thương"
        ],
        "question": "Trong 2H₂ + O₂ → 2H₂O với 4,0 mol H₂ và 1,0 mol O₂, chất nào chất phản ứng hết?",
        "choices": [
          {
            "text": "Ôxy",
            "correct": true,
            "why": "Chia mỗi lượng cho hệ số của nó: H₂ cho 4,0  2 = 2,0, O₂ cho 1,0  1 = 1,0. Thương nhỏ nhất là oxy nên oxy chất phản ứng hết."
          },
          {
            "text": "Hydro",
            "correct": false,
            "why": "Hydro cho 4,0 2 = 2,0 và oxy cho 1,0 ÷ 1 = 1,0. Oxy có thương nhỏ hơn nên oxy bị hạn chế."
          },
          {
            "text": "Nước",
            "correct": false,
            "why": "Nước là sản phẩm, không phải là chất phản ứng. Chất phản ứng hết là oxy."
          },
          {
            "text": "Cũng không hạn chế",
            "correct": false,
            "why": "Số tiền không theo tỉ lệ 2:1. Oxy hết trước nên bị hạn chế."
          }
        ],
        "why": "Chia mỗi lượng cho hệ số của nó: H₂ cho 4,0  2 = 2,0, O₂ cho 1,0  1 = 1,0. Thương nhỏ nhất là oxy nên oxy chất phản ứng hết.",
        "rule": "Chất phản ứng hết có lượng nhỏ nhất chia cho hệ số của nó và nó làm giới hạn sản phẩm.",
        "formula": {
          "notation": "giới hạn = nhỏ nhất (mol ữhệ số)",
          "meaning": "Chia số mol của mỗi chất phản ứng cho hệ số của nó trong phương trình cân bằng. Thương nhỏ nhất xác định chất phản ứng hết.",
          "example": "H₂: 4,0 2 = 2,0; O₂: 1,0 ÷ 1 = 1,0. Oxy đang bị hạn chế."
        },
        "quickGo": {
          "prompt": "Có bao nhiêu mol nước tạo thành từ 2,0 mol H₂ và 2,0 mol O₂?",
          "choices": [
            {
              "text": "2,0 mol",
              "correct": true,
              "why": "H₂ cho 2,0 2 = 1,0 và O₂ cho 2,0 1 = 2,0. Hydro đang bị hạn chế. Tỉ lệ cho 2,0 2 × 2 = 2,0 mol nước."
            },
            {
              "text": "4,0 mol",
              "correct": false,
              "why": "Điều đó giả định tất cả oxy phản ứng. Hydro có tính giới hạn: 2,0 mol H₂ tạo ra 2,0 mol H₂O."
            },
            {
              "text": "1,0 mol",
              "correct": false,
              "why": "Điều đó chỉ sử dụng một hydro cho mỗi nước. Phương trình cần hai H₂ trên O₂, tạo ra 2,0 mol nước."
            },
            {
              "text": "3,0 mol",
              "correct": false,
              "why": "Điều đó thêm các chất phản ứng thay vì sử dụng chất phản ứng hết. 2,0 mol H₂ cho 2,0 mol nước."
            }
          ],
          "why": "H₂ cho 2,0 2 = 1,0 và O₂ cho 2,0 1 = 2,0. Hydro đang bị hạn chế. Tỉ lệ cho 2,0 2 × 2 = 2,0 mol nước."
        }
      },
      {
        "heading": "Kiểm tra đơn vị, độ lớn và tính toán ngược",
        "paragraphs": [
          "Ba lần kiểm tra bắt được hầu hết lỗi về mol. Thứ nhất, đơn vị: gam ÷ khối lượng mol cho ra số mol, nồng độ mol × thể tích tính bằng dm³ cho ra số mol, và mol × khối lượng mol cho ra số gam. Thứ hai, độ lớn: vài gam một hợp chất thường chỉ là một phần mol. Thứ ba, làm ngược lại: nhân đáp án lên và xem có trở về giá trị ban đầu không.",
          "Giữ riêng bước đổi thể tích khỏi tỉ lệ mol. Đổi 25,0 cm³ thành 0,0250 dm³ là bước đo lường. Áp dụng các hệ số là bước hóa học.",
          "Chỉ làm tròn ở bước cuối và ghi đơn vị mà câu hỏi yêu cầu. Đáp án nồng độ cần mol/dm³, đáp án khối lượng cần gam và đáp án lượng chất cần mol. Cuối cùng hãy tự hỏi đáp án có hợp lí về mặt hóa học không: một phản ứng không thể tạo ra nhiều sản phẩm hơn mức chất phản ứng hết cho phép."
        ],
        "keyTerms": [
          "khối lượng mol",
          "nồng độ mol",
          "chất phản ứng hết"
        ],
        "question": "Một học sinh tính 0,0025 cho một lượng tính bằng mol nhưng không viết đơn vị. Tại sao đơn vị này lại cần thiết?",
        "choices": [
          {
            "text": "Nếu không có đơn vị thì số có thể là khối lượng, thể tích hoặc số lượng",
            "correct": true,
            "why": "Đơn vị cho bạn biết con số đó đo lường điều gì. 0,0025 mol là một lượng, trong khi 0,0025 g là khối lượng và 0,0025 dm³ là thể tích."
          },
          {
            "text": "Đơn vị không quan trọng trong hóa học",
            "correct": false,
            "why": "Đơn vị quan trọng vì chúng cho biết số lượng được đo. Không có chúng, con số là mơ hồ."
          },
          {
            "text": "Đơn vị thay đổi số",
            "correct": false,
            "why": "Đơn vị không thay đổi số; nó dán nhãn những gì con số đo lường."
          },
          {
            "text": "Một đơn vị làm cho câu trả lời là một tỉ lệ",
            "correct": false,
            "why": "Tỉ lệ không có đơn vị. Mol, gam và dm³ là đơn vị đo lượng, khối lượng và thể tích."
          }
        ],
        "why": "Đơn vị cho bạn biết con số đó đo lường điều gì. 0,0025 mol là một lượng, trong khi 0,0025 g là khối lượng và 0,0025 dm³ là thể tích.",
        "rule": "Kiểm tra đơn vị, kích thước và phép tính ngược lại và chỉ làm tròn ở cuối.",
        "quickGo": {
          "prompt": "Phép tính nào cho số mol từ một khối lượng?",
          "choices": [
            {
              "text": "Gam -> khối lượng mol",
              "correct": true,
              "why": "n = m -> M. Gam chia cho gam trên mol lá mol."
            },
            {
              "text": "Gam × khối lượng mol",
              "correct": false,
              "why": "Phép nhân cho số gam bình phương trên mỗi mol chứ không phải số mol. Chia khối lượng cho khối lượng mol."
            },
            {
              "text": "Số mol × khối lượng mol",
              "correct": false,
              "why": "Điều đó mang lại khối lượng tính bằng gam. Để lấy số mol từ khối lượng, hãy chia cho khối lượng mol."
            },
            {
              "text": "Nồng độ → thể tích",
              "correct": false,
              "why": "Điều đó mang lại mol/dm⁶, không phải mol. Số mol = nồng độ × thể tích."
            }
          ],
          "why": "n = m -> M. Gam chia cho gam trên mol lá mol."
        }
      }
    ]
  }
};
