import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_02: Record<string, TaughtLesson> = {
  "negatives": {
    "hook": "Bãi đỗ xe ngầm có số tầng là trừ một, trừ hai và trừ ba. Trừ hai không có nghĩa là bạn lấy đi hai chiếc xe. Đó là một tầng, hai tầng dưới đường phố. Số âm là một vị trí, không phải là lệnh trừ.",
    "why": "Nhiệt độ dưới 0, nợ, độ sâu và các điểm bên dưới trục đều sử dụng số âm. Dấu hiệu cho biết giá trị nằm ở phía nào của số 0. Các chữ số cho thấy nó cách 0 bao xa. Thứ tự, cộng, trừ và nhân các số âm đều tuân theo hình ảnh trục số đó và các phân số cũng tuân theo các quy tắc tương tự.",
    "summary": [
      "Bạn có thể sắp xếp các số âm trên một trục số không?",
      "Bạn có thể cộng số dương và số âm vào số 0 không?",
      "Bạn có thể trừ số âm và giải thích tại sao nó chuyển động đúng không?",
      "Bạn có thể áp dụng quy tắc ký hiệu cho sản phẩm không?",
      "Bạn có thể áp dụng quy tắc dấu cho thương số không?",
      "Bạn có thể so sánh và tính toán với phân số âm không?"
    ],
    "sections": [
      {
        "heading": "Dưới 0 vẫn là một vị trí",
        "paragraphs": [
          "Số âm là một vị trí trên trục số, bên trái số 0. Dấu hiệu cho biết số đó nằm ở cạnh nào của số 0 và các chữ số cho biết nó nằm cách bao xa so với số 0. Trừ bảy và dương bảy đều là bảy bước tính từ số 0, ở hai phía đối diện nhau. Trừ hai là hai bước còn lại của số không.",
          "Thứ tự phủ định gây ngạc nhiên cho những người so sánh các chữ số. Bảy lớn hơn hai, nhưng âm bảy nằm xa hơn âm hai, nên âm bảy nhỏ hơn. Đọc trục số từ trái sang phải theo thứ tự từ bé đến lớn. Nhiệt độ âm bảy lạnh hơn âm hai, điều này khẳng định sự so sánh."
        ],
        "keyTerms": [
          "số âm",
          "trục số",
          "vị trí"
        ],
        "question": "Số nào nhỏ hơn, −7 hay −2?",
        "choices": [
          {
            "text": "−7",
            "correct": true,
            "why": "−7 nằm xa hơn về bên trái trên trục số nên nó là số nhỏ hơn."
          },
          {
            "text": "−2",
            "correct": false,
            "why": "−2 gần bằng 0 và ở bên phải −7, vì vậy nó lớn hơn trong hai số."
          },
          {
            "text": "Chúng bằng nhau",
            "correct": false,
            "why": "Cả hai đều tiêu cực nhưng họ ngồi ở những vị trí khác nhau. −7 còn lại năm bước nữa."
          },
          {
            "text": "Không thể xác định",
            "correct": false,
            "why": "Đặt cả hai trên trục số: xa hơn bên trái là nhỏ hơn, nên −7 nhỏ hơn."
          }
        ],
        "why": "Trên trục số, các giá trị ở bên trái nhỏ hơn và −7 nằm bên trái −2.",
        "rule": "Số âm là vị trí bên trái của số 0 và giá trị còn lại trên trục số nhỏ hơn.",
        "formula": {
          "notation": "−7 < −2 < 0 < 2\n−7 còn 7 bước so với 0\n−2 là 2 bước còn lại của 0\ntầng: −3 < −2 < −1 < 0",
          "meaning": "Dấu hiệu cho biết cạnh của số 0 và các chữ số cho biết khoảng cách từ số 0. Đọc từ trái qua phải sắp xếp các giá trị từ nhỏ nhất đến lớn nhất.",
          "example": "Tầng có nhãn −3 nằm dưới tầng có nhãn −1. Nhiệt độ −5°C lạnh hơn −2°C vì ở xa hơn là −5."
        },
        "quickGo": {
          "prompt": "Đặt −4, 3, −9 và 0 theo thứ tự từ nhỏ nhất đến lớn nhất.",
          "choices": [
            {
              "text": "−9, −4, 0, 3",
              "correct": true,
              "why": "Đọc từ trái sang phải trên trục số: −9 là xa nhất bên trái, rồi −4, rồi 0, rồi 3."
            },
            {
              "text": "−4, −9, 0, 3",
              "correct": false,
              "why": "−9 ở xa hơn về bên trái so với −4, vì vậy −9 phải đứng trước."
            },
            {
              "text": "0, 3, −4, −9",
              "correct": false,
              "why": "Điều này bắt đầu với các giá trị không âm. Các giá trị âm nằm bên trái số 0 và nhỏ hơn."
            },
            {
              "text": "3, 0, −4, −9",
              "correct": false,
              "why": "Đây là giá trị lớn nhất đến nhỏ nhất, ngược lại với những gì được yêu cầu."
            }
          ],
          "why": "Đọc từ trái sang phải trên trục số: −9 là xa nhất bên trái, rồi −4, rồi 0, rồi 3."
        }
      },
      {
        "heading": "Cộng nước đi bên phải, trừ nước đi bên trái",
        "paragraphs": [
          "Cộng một số dương sẽ di chuyển sang phải trên trục số và cộng một số âm sẽ di chuyển sang trái. Trừ một số dương sẽ di chuyển sang trái. Trừ một số âm sẽ hoàn tác việc di chuyển sang trái, do đó nó sẽ di chuyển sang phải. Thao tác đặt tên cho bước di chuyển và ký hiệu đặt tên cho hướng đi.",
          "Đó là lý do tại sao 5 − (−3) = 8. Bắt đầu từ số 5 và loại bỏ bước di chuyển ba bước sang trái, điều này sẽ đưa bạn sang phải ba bước. Viết phép trừ của số âm bằng cách cộng kích thước dương của nó: 5 + 3 = 8. Kiểm tra bằng cách trừ ngược lại với 8 + (−3) = 5."
        ],
        "keyTerms": [
          "trục số",
          "hướng",
          "trừ"
        ],
        "question": "5 − (−3) là gì?",
        "choices": [
          {
            "text": "8",
            "correct": true,
            "why": "Phép trừ −3 di chuyển sang phải ba bước từ 5, vì vậy câu trả lời là 8."
          },
          {
            "text": "2",
            "correct": false,
            "why": "Điều này trừ kích thước 3 thay vì đảo ngược hướng của nó. Trừ một nước đi tiêu cực đúng."
          },
          {
            "text": "−8",
            "correct": false,
            "why": "Điều này di chuyển sang trái từ 5 và đưa ra dấu hiệu sai. Loại bỏ một bước di chuyển sang trái sẽ đưa bạn sang phải."
          },
          {
            "text": "−2",
            "correct": false,
            "why": "Điều này vừa trừ kích thước vừa đảo ngược sai cách. Bắt đầu ở số 5 và di chuyển sang phải 3."
          }
        ],
        "why": "Trừ một số âm là cộng kích thước dương của nó, nên 5 − (−3) = 5 + 3 = 8.",
        "rule": "Trên trục số, cộng nước đi sang phải, trừ nước đi sang trái và trừ nước đi âm sang phải.",
        "formula": {
          "notation": "5 − (−3) = 5 + 3 = 8\nkiểm tra: 8 + (−3) = 5\n3 − (−6) = 3 + 6 = 9\n−4 + 7 = 3",
          "meaning": "Loại bỏ nước đi bên trái sẽ đảo ngược nước đi đó thành nước đi bên phải. Viết lại dấu kép dưới dạng phép cộng sẽ làm cho hướng rõ ràng.",
          "example": "Bắt đầu từ số 5 và hoàn tác bước di chuyển sang trái của 3 vùng đất ở số 8. Cộng ngược lại âm sẽ có 8 + (−3) = 5, quay lại từ đầu."
        },
        "quickGo": {
          "prompt": "Làm bài tập 3-8.",
          "choices": [
            {
              "text": "−5",
              "correct": true,
              "why": "Bắt đầu ở vị trí thứ 3 và di chuyển sang trái 8 vị trí. Nước đi vượt qua 0 và hạ cánh ở −5."
            },
            {
              "text": "5",
              "correct": false,
              "why": "Điều này trừ số nhỏ hơn từ số lớn hơn. Bắt đầu từ số 3 và di chuyển sang trái, vì vậy câu trả lời là phủ định."
            },
            {
              "text": "−11",
              "correct": false,
              "why": "Điều này thêm kích thước và giữ một dấu hiệu tiêu cực. Phép trừ di chuyển sang trái từ 3, năm vị trí đến −5."
            },
            {
              "text": "11",
              "correct": false,
              "why": "Điều này cộng 3 và 8. Phép trừ di chuyển sang trái từ 3, cho −5."
            }
          ],
          "why": "Bắt đầu ở vị trí thứ 3 và di chuyển sang trái 8 vị trí. Nước đi vượt qua 0 và hạ cánh ở −5."
        }
      },
      {
        "heading": "Hai tiêu cực cho một tích cực",
        "paragraphs": [
          "Mỗi yếu tố tiêu cực sẽ lật tẩy dấu hiệu của một sản phẩm. Một lần lật làm cho sản phẩm âm và hai lần lật hủy để làm cho sản phẩm dương. Vì vậy (−2) × (−3) = 6. Phép chia tuân theo quy tắc tương tự vì phép chia hỏi số chia cho kết quả là bao nhiêu lần. Số dương chia cho số âm là số âm, số âm chia cho số âm là số dương.",
          "Một mẫu cho thấy tại sao quy tắc dấu là bắt buộc. Giữ thừa số thứ hai ở mức −3 và mỗi lần giảm thừa số thứ nhất xuống một đơn vị: 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. Tích tăng thêm 3 mỗi bước. Tiếp tục cho (−1) × (−3) = 3 và (−2) × (−3) = 6."
        ],
        "keyTerms": [
          "thừa số",
          "tích",
          "số âm"
        ],
        "question": "(−2) × (−3) là gì?",
        "choices": [
          {
            "text": "6",
            "correct": true,
            "why": "Cả hai yếu tố đều tiêu cực. Hai lần lật dấu cho kết quả dương và 2 × 3 = 6."
          },
          {
            "text": "−6",
            "correct": false,
            "why": "Một thừa số âm sẽ cho kết quả là −6. Với hai yếu tố tiêu cực, các dấu hiệu bị hủy bỏ."
          },
          {
            "text": "−5",
            "correct": false,
            "why": "Điều này trừ đi kích thước. Phép nhân sử dụng kích thước 2 và 3, nhân thành 6 và hai số âm cho kết quả dương."
          },
          {
            "text": "1",
            "correct": false,
            "why": "Điều này thêm các số thay vì nhân chúng. Tích số 2 × 3 mang dấu dương."
          }
        ],
        "why": "Hai thừa số âm lật dấu hai lần, trở về dương và kích thước nhân lên sáu.",
        "rule": "Mỗi thừa số âm đổi dấu, do đó hai thừa số âm cho một tích hoặc thương dương.",
        "formula": {
          "notation": "3 × (−3) = −9\n2 × (−3) = −6\n1 × (−3) = −3\n0 × (−3) = 0\n(−1) × (−3) = 3\n(−2) × (−3) = 6",
          "meaning": "Giữ một yếu tố cố định và giảm bớt yếu tố kia làm cho sản phẩm tăng lên theo quy mô của yếu tố cố định. Mẫu buộc kết quả âm-lần-âm phải dương.",
          "example": "Hai thừa số âm cho kết quả dương: (−2) × (−3) = 6. Với một thừa số âm, (−5) × 3 = −15."
        },
        "quickGo": {
          "prompt": "Tính (−4) × 5.",
          "choices": [
            {
              "text": "−20",
              "correct": true,
              "why": "Có một yếu tố âm nên tích âm. Bốn lần năm là 20, cho −20."
            },
            {
              "text": "20",
              "correct": false,
              "why": "Điều này bỏ qua dấu âm. Một yếu tố tiêu cực làm cho sản phẩm trở nên tiêu cực."
            },
            {
              "text": "−9",
              "correct": false,
              "why": "Điều này thêm các kích thước với một dấu âm. Phép nhân nhân 4 với 5, không cộng 4 và 5."
            },
            {
              "text": "9",
              "correct": false,
              "why": "Điều này thêm 4 và 5. Phép toán là phép nhân và một thừa số là số âm."
            }
          ],
          "why": "Có một yếu tố âm nên tích âm. Bốn lần năm là 20, cho −20."
        }
      },
      {
        "heading": "Một phân số cũng có thể ở dưới 0",
        "paragraphs": [
          "Phân số âm nằm bên trái số 0 trên cùng một trục số. Trừ ba phần tư và trừ hai phần ba đều âm, vì vậy hãy viết lại chúng với mẫu số chung để so sánh: −3/4 = −9/12 và −2/3 = −8/12. Vì −9/12 nằm xa hơn về bên trái nên −3/4 nhỏ hơn.",
          "Bốn phép tính sử dụng cùng quy tắc dấu như số nguyên. Chỉ cộng hoặc trừ các phân số sau khi tìm được mẫu số chung. Quyết định dấu của phép nhân hoặc phép chia trước khi làm việc với các kích thước và chia cho một phân số bằng cách nhân với phân số nghịch đảo của nó. Trong (−2/3) × (−1/2), hai số âm cho tích dương, còn tử số và mẫu số nhân với nhau thành 1/3."
        ],
        "keyTerms": [
          "mẫu số chung",
          "nghịch đảo",
          "tử số"
        ],
        "question": "Cái nào nhỏ hơn, −3/4 hay −2/3?",
        "choices": [
          {
            "text": "−3/4",
            "correct": true,
            "why": "Trong phần mười hai, −3/4 = −9/12 và −2/3 = −8/12. −9/12 nằm xa hơn về bên trái, vì vậy −3/4 nhỏ hơn."
          },
          {
            "text": "−2/3",
            "correct": false,
            "why": "−2/3 gần với 0 hơn −3/4. Về mặt tiêu cực, càng gần 0 nghĩa là càng lớn."
          },
          {
            "text": "Chúng bằng nhau",
            "correct": false,
            "why": "Kích thước của chúng khác nhau: 3/4 = 9/12 lớn hơn 8/12 = 2/3 và cả hai đều âm."
          },
          {
            "text": "Không thể xác định",
            "correct": false,
            "why": "Sử dụng mẫu số chung là 12: −9/12 nhỏ hơn −8/12."
          }
        ],
        "why": "Với mẫu số chung, −9/12 nằm xa hơn về bên trái so với −8/12, do đó −3/4 nhỏ hơn.",
        "rule": "Các phân số âm tuân theo cùng quy tắc về thứ tự trục số và dấu như số nguyên; tìm mẫu số chung trước khi so sánh hoặc cộng.",
        "formula": {
          "notation": "−3/4 = −9/12, −2/3 = −8/12\n−9/12 < −8/12, nên −3/4 < −2/3\n−2/3 + 1/4 = −8/12 + 3/12 = −5/12\n−3/4 2/5 = −(3/4 × 5/2) = −15/8",
          "meaning": "Một mẫu số chung làm cho kích thước mảnh bằng nhau. Để nhân và chia, hãy quyết định dấu trước, sau đó làm việc với kích thước và nghịch đảo.",
          "example": "−3/4 chia cho 2/5 có một giá trị âm, nên câu trả lời là âm. Nhân với 5/2 nghịch đảo sẽ được 15/8, vì vậy câu trả lời là −15/8."
        },
        "quickGo": {
          "prompt": "Tính −1/2 + 3/4.",
          "choices": [
            {
              "text": "1/4",
              "correct": true,
              "why": "Viết lại −1/2 thành −2/4. Khi đó −2/4 + 3/4 = 1/4."
            },
            {
              "text": "−1/4",
              "correct": false,
              "why": "Kiểm tra các dấu: −2 + 3 = 1, vậy tổng là dương, không âm."
            },
            {
              "text": "1/2",
              "correct": false,
              "why": "Điều này thay đổi −1/2 thành −1/4 trước khi cộng, làm thay đổi giá trị của nó. Sử dụng −2/4."
            },
            {
              "text": "5/4",
              "correct": false,
              "why": "Điều này thêm kích thước thay vì tử số có dấu. Các tử số là −2 và 3, tổng bằng 1."
            }
          ],
          "why": "Viết lại −1/2 thành −2/4. Khi đó −2/4 + 3/4 = 1/4."
        }
      }
    ]
  },
  "fractions": {
    "hook": "Hai người bạn gọi một chiếc bánh pizza cùng cỡ. Một người cắt miếng của cô ấy thành bốn lát bằng nhau và ăn một miếng. Người kia cắt miếng của mình thành tám lát bằng nhau và ăn một miếng. Cả hai ăn một miếng. Họ có ăn cùng một lượng pizza không?",
    "why": "Một phân số đảm nhận hai công việc riêng biệt trong hai số. Số dưới cùng đặt kích thước của mỗi phần. Số trên cùng đếm xem bạn có bao nhiêu mảnh. Việc hoán đổi các công việc đó gây ra hầu hết các lỗi phân số. Xem phân số dưới dạng điểm trên trục số cũng kết nối chúng với số thập phân và phần trăm.",
    "summary": [
      "Bạn có thể gọi tên tử số và mẫu số và cho biết mỗi cái có giá trị gì không?",
      "Bạn có thể tạo một phân số tương đương và so sánh hai phân số có cùng mẫu số không?",
      "Bạn có thể di chuyển giữa một phân số lớn hơn 1, một hỗn số và một điểm trên trục số không?",
      "Bạn có thể viết một giá trị dưới dạng phân số, số thập phân và phần trăm không?"
    ],
    "sections": [
      {
        "heading": "Một phân số đếm các mảnh có cùng kích thước",
        "paragraphs": [
          "Một phân số được viết dưới dạng hai số nguyên có một gạch nối giữa chúng. Mẫu số là số dưới cùng. Nó cho bạn biết một tổng thể được cắt thành bao nhiêu phần bằng nhau. Tử số là số trên cùng. Nó đếm xem bạn lấy bao nhiêu mảnh. Ở tỉ lệ 3/8, toàn bộ được cắt thành tám phần bằng nhau và bạn lấy ba phần trong số đó.",
          "Một phân số đơn vị có tử số là 1, chẳng hạn như 1/5 hoặc 1/8. Mẫu số quy định kích thước của một mảnh, vì vậy mẫu số lớn hơn sẽ làm cho mỗi mảnh nhỏ hơn. Cắt một chiếc bánh thành năm phần sẽ có kích thước lớn hơn so với cắt thành tám phần. Mỗi phần nhỏ hơn khi cùng một tổng thể được chia sẻ theo nhiều cách hơn."
        ],
        "keyTerms": [
          "tử số",
          "mẫu số",
          "phân số đơn vị"
        ],
        "question": "Một chiếc bánh pizza được cắt thành 8 lát bằng nhau và bạn ăn 3. Bạn đã ăn phần nào của chiếc bánh pizza?",
        "choices": [
          {
            "text": "3/8",
            "correct": true,
            "why": "Mẫu số 8 đếm tổng số lát bằng nhau và tử số 3 đếm số lát bạn đã ăn."
          },
          {
            "text": "8/3",
            "correct": false,
            "why": "Điều này đảo ngược công việc. Tám là số lát bằng nhau trong tổng thể chứ không phải số lượng đã ăn."
          },
          {
            "text": "3/5",
            "correct": false,
            "why": "Số dưới cùng phải tính cả 8 lát bằng nhau chứ không tính 5 lát còn lại."
          },
          {
            "text": "5/8",
            "correct": false,
            "why": "Điều này đếm 5 lát bạn chưa ăn. Tử số phải đếm 3 lát bạn đã ăn."
          }
        ],
        "why": "Mẫu số đếm tất cả các phần bằng nhau trong tổng thể và tử số đếm các phần được lấy.",
        "rule": "Một phân số gọi tên các phần bằng nhau: mẫu số xác định kích thước của các phần và tử số đếm các phần.",
        "formula": {
          "notation": "3/8: tử số 3, mẫu số 8\n1/8 là phân số đơn vị\n1/5 > 1/8",
          "meaning": "Toàn bộ được cắt thành 8 phần tám bằng nhau và lấy 3 phần trong số đó. Một phần năm lớn hơn một phần tám vì phần năm là những mảnh lớn hơn.",
          "example": "1/5 là một mảnh được cắt thành 5 phần. 1/8 là một mảnh từ cùng một nguyên khối được cắt thành 8 phần, nên 1/5 lớn hơn."
        },
        "quickGo": {
          "prompt": "Cái nào lớn hơn: một phần tư hay một phần sáu?",
          "choices": [
            {
              "text": "Một phần tư",
              "correct": true,
              "why": "Phần tư là những phần lớn hơn phần sáu vì cùng một tổng thể được cắt thành ít phần hơn."
            },
            {
              "text": "Một phần sáu",
              "correct": false,
              "why": "Mẫu số 6 lớn hơn nên mỗi phần sáu nhỏ hơn một phần tư. Mẫu số lớn hơn làm cho các phần nhỏ hơn."
            },
            {
              "text": "Chúng bằng nhau",
              "correct": false,
              "why": "Một phần tư là 3/12 và một phần sáu là 2/12, vì vậy chúng không bằng nhau."
            },
            {
              "text": "Không thể xác định",
              "correct": false,
              "why": "Cả hai đều là phân số đơn vị, vì vậy việc so sánh mẫu số sẽ giải quyết được: 4 < 6 có nghĩa là một phần tư lớn hơn."
            }
          ],
          "why": "Phần tư là những phần lớn hơn phần sáu vì cùng một tổng thể được cắt thành ít phần hơn."
        }
      },
      {
        "heading": "Một lượng, nhiều tên",
        "paragraphs": [
          "Nhân cả tử số và mẫu số với cùng một số khác 0 sẽ được một phân số bằng nhau. Các mảnh trở nên nhỏ hơn và có nhiều mảnh hơn nên tổng số lượng vẫn giữ nguyên. Nhân 2/3 trên và dưới với 5 sẽ được 10/15. Bạn đã đổi tên các phần mà không thay đổi giá trị.",
          "Để so sánh các phân số có mẫu số khác nhau, hãy viết lại chúng với mẫu số chung. Phần ba và phần tư đều trở thành phần mười hai: 2/3 = 8/12 và 3/4 = 9/12, do đó 3/4 lớn hơn. Để rút gọn một phân số, hãy chia trên và dưới cho một ước chung cho đến khi không còn thừa số nào trên 1. Chia 12/18 cho 6 được 2/3."
        ],
        "keyTerms": [
          "phân số bằng nhau",
          "mẫu số chung",
          "rút gọn",
          "ước chung"
        ],
        "question": "Phân số nào tương đương với 2/3?",
        "choices": [
          {
            "text": "4/6",
            "correct": true,
            "why": "Nhân tử số 2 và mẫu số 3 với 2 sẽ được 4/6, bằng chính số đó."
          },
          {
            "text": "4/5",
            "correct": false,
            "why": "Tử số tăng gấp đôi nhưng mẫu số tăng 2 thay vì tăng gấp đôi."
          },
          {
            "text": "2/6",
            "correct": false,
            "why": "Chỉ có mẫu số được nhân với 2, nên phân số này lớn bằng một nửa 2/3."
          },
          {
            "text": "3/4",
            "correct": false,
            "why": "3/4 lớn hơn 2/3. Nó không bằng nhau: 2/3 = 8/12 và 3/4 = 9/12."
          }
        ],
        "why": "Nhân phần trên và phần dưới với cùng một số sẽ giữ được phân số bằng nhau.",
        "rule": "Nhân hoặc chia tử số và mẫu số cho cùng một số khác 0 sẽ đổi tên một phân số mà không thay đổi giá trị của nó.",
        "formula": {
          "notation": "2/3 = (2 × 5)/(3 × 5) = 10/15\n3/4 = 9/12 và 2/3 = 8/12\nvậy 3/4 > 2/3\n12/18 = (12 6)/(18 6) = 2/3",
          "meaning": "Dòng đầu tiên tạo thành một phân số tương đương. Các đường ở giữa dùng mẫu số chung là 12 để so sánh. Dòng cuối cùng được rút gọn bằng thừa số chung là 6.",
          "example": "Các phần bằng nhau làm cho số lượng có thể so sánh được. Chín phần mười hai là một phần mười hai nhiều hơn tám phần mười hai, vì vậy ba phần tư lớn hơn hai phần ba."
        },
        "quickGo": {
          "prompt": "Cái nào lớn hơn, 3/5 hay 5/8?",
          "choices": [
            {
              "text": "5/8",
              "correct": true,
              "why": "Ở tuổi bốn mươi, 3/5 = 24/40 và 5/8 = 25/40. Hai mươi lăm phần bốn mươi thì lớn hơn."
            },
            {
              "text": "3/5",
              "correct": false,
              "why": "Số này chỉ trông lớn hơn vì mẫu số 5 của nó nhỏ hơn. Ở những năm bốn mươi là 24/40 so với 25/40."
            },
            {
              "text": "Chúng bằng nhau",
              "correct": false,
              "why": "Các phân số chênh nhau 1/40: 5/8 = 25/40 và 3/5 = 24/40."
            },
            {
              "text": "Cũng không thể so sánh được",
              "correct": false,
              "why": "Bất kỳ hai phân số nào cũng có thể được so sánh sau khi viết lại chúng với mẫu số chung."
            }
          ],
          "why": "Ở tuổi bốn mươi, 3/5 = 24/40 và 5/8 = 25/40. Hai mươi lăm phần bốn mươi thì lớn hơn."
        }
      },
      {
        "heading": "Phân số là một số trên một dòng",
        "paragraphs": [
          "Mỗi phân số nằm tại một điểm trên trục số. Điểm 3/4 nằm giữa 0 và 1, gần 1 hơn. Một phân số có tử số lớn hơn mẫu số là một phân số lớn hơn 1. Bảy phần tư là phân số lớn hơn 1 và nằm ngoài 1. Viết dưới dạng một phần tư và ba phần tư sẽ là một hỗn số.",
          "Để kiểm tra một phân số với một nửa, hãy nhân đôi tử số và so sánh kết quả với mẫu số. Đối với 3/8, nhân đôi 3 được 6, nhỏ hơn 8, do đó 3/8 nhỏ hơn một nửa. Tính năng này hoạt động khi mẫu số dương và nó kiểm tra nhanh trước khi chuyển đổi phân số để so sánh chúng."
        ],
        "keyTerms": [
          "phân số lớn hơn 1",
          "hỗn số",
          "trục số"
        ],
        "question": "Hỗn số nào bằng 7/4?",
        "choices": [
          {
            "text": "1 3/4",
            "correct": true,
            "why": "7/4 là 4/4 và 3/4, nên nó là một nguyên và ba phần tư."
          },
          {
            "text": "3 1/4",
            "correct": false,
            "why": "Đây sẽ là ngày 13/4. Nó đảo ngược toàn bộ và phần phân số."
          },
          {
            "text": "7 1/4",
            "correct": false,
            "why": "Đây sẽ là ngày 29/4. Bảy là tử số của phân số lớn hơn 1, không phải là số nguyên."
          },
          {
            "text": "4 3/4",
            "correct": false,
            "why": "Đây sẽ là ngày 19/4. Bốn là mẫu số, cho biết mỗi phần là một phần tư."
          }
        ],
        "why": "Bảy phần tư nhóm thành một nhóm gồm bốn phần tư và ba phần tư còn lại.",
        "rule": "Một phân số lớn hơn 1 và một hỗn số có cùng một điểm trên trục số và một phân số nhỏ hơn một nửa khi tử số nhân đôi của nó nhỏ hơn mẫu số.",
        "formula": {
          "notation": "7/4 = 4/4 + 3/4 = 1 3/4\n3/8: 2 × 3 = 6 < 8, vậy 3/8 < 1/2\n5/8: 2 × 5 = 10 > 8, vậy 5/8 > 1/2",
          "meaning": "Nhóm thứ tư biến phân số lớn hơn 1 thành một số hỗn hợp. Nhân đôi tử số sẽ so sánh nhanh với một nửa.",
          "example": "Bảy phần tư là một phần đầy đủ của bốn phần tư cộng thêm ba phần tư, một và ba phần tư trên trục số."
        },
        "quickGo": {
          "prompt": "5/12 lớn hơn hay nhỏ hơn một nửa?",
          "choices": [
            {
              "text": "Ít hơn một nửa",
              "correct": true,
              "why": "Nhân đôi tử số: 2 × 5 = 10, nhỏ hơn 12 nên 5/12 nhỏ hơn một nửa."
            },
            {
              "text": "Lớn hơn một nửa",
              "correct": false,
              "why": "Số này cần hai lần 5 để lớn hơn 12. Mười nhỏ hơn mười hai."
            },
            {
              "text": "Bằng một nửa",
              "correct": false,
              "why": "Một nửa của 12 là 6 và 5/12 nhỏ hơn 1/12 so với 6/12."
            },
            {
              "text": "Không thể so sánh với một nửa",
              "correct": false,
              "why": "Nhân đôi tử số sẽ so sánh trực tiếp bất kỳ phân số dương nào với một nửa."
            }
          ],
          "why": "Nhân đôi tử số: 2 × 5 = 10, nhỏ hơn 12 nên 5/12 nhỏ hơn một nửa."
        }
      },
      {
        "heading": "Số thập phân và phần trăm đặt tên giống nhau",
        "paragraphs": [
          "Phân số, số thập phân và phần trăm là ba ký hiệu cho một giá trị. Ba phần tư, 0,75 và 75% đều ở cùng một điểm. Dấu thập phân ngăn cách cột đơn vị với cột phần mười. Chuyển một phân số thành số thập phân sẽ chia tử số cho mẫu số.",
          "Tỉ lệ phần trăm là phần chia của 100, do đó, chuyển đổi số thập phân thành tỉ lệ phần trăm sẽ nhân với 100. Việc thay đổi ký hiệu không bao giờ làm thay đổi số lượng. Việc xem cùng một giá trị ở cả ba dạng giúp câu hỏi về tỉ lệ phần trăm trở nên dễ dàng hơn vì số thập phân thường là cách tính nhanh nhất."
        ],
        "keyTerms": [
          "số thập phân",
          "phần trăm",
          "dấu thập phân"
        ],
        "question": "Cặp nào có cùng giá trị với 3/4?",
        "choices": [
          {
            "text": "0,75 và 75%",
            "correct": true,
            "why": "Ba chia cho bốn là 0,75 và nhân 0,75 với 100 được 75%."
          },
          {
            "text": "0,34 và 34%",
            "correct": false,
            "why": "Điều này coi các chữ số của 3 và 4 là số thập phân. Chia 3 cho 4 để được 0,75."
          },
          {
            "text": "0,75 và 34%",
            "correct": false,
            "why": "0,75 là đúng, nhưng 0,75 tính theo phần trăm thì là 75% chứ không phải 34%."
          },
          {
            "text": "7,5 và 75%",
            "correct": false,
            "why": "Dấu thập phân là một vị trí quá xa bên phải. Ba phần tư là ít hơn một."
          }
        ],
        "why": "Chia tử số cho mẫu số cho số thập phân, sau đó nhân với 100 để có phần trăm.",
        "rule": "Phân số, số thập phân và phần trăm đều có thể đặt tên giống nhau: chia cho số thập phân và nhân với 100 để lấy phần trăm.",
        "formula": {
          "notation": "3/4 = 3 4 = 0,75\n0,75 × 100 = 75%\n1/5 = 0,20 = 20%",
          "meaning": "Chia tử số cho mẫu số sẽ được số thập phân. Tỉ lệ phần trăm là số thập phân đó nhân với 100.",
          "example": "Ba phần tư là vô ích điểm bảy năm. Nhân với 100 thì được bảy mươi lăm phần trăm. Giá trị không thay đổi."
        },
        "quickGo": {
          "prompt": "Viết 0,6 dưới dạng phần trăm.",
          "choices": [
            {
              "text": "60%",
              "correct": true,
              "why": "Nhân 0,6 với 100 để được 60%. Một tỉ lệ phần trăm được tính là phần trăm, vì vậy 0,6 là sáu mươi phần trăm."
            },
            {
              "text": "6%",
              "correct": false,
              "why": "Con số này nhân với 10 thay vì 100. Sáu phần trăm là 0,06, nhỏ hơn mười lần."
            },
            {
              "text": "0,6%",
              "correct": false,
              "why": "Đây là 0.006 dưới dạng số thập phân. Chuyển từ số thập phân sang phần trăm sẽ nhân với 100."
            },
            {
              "text": "600%",
              "correct": false,
              "why": "Con số này nhân với 1000. Sáu trăm phần trăm là 6, không phải 0,6."
            }
          ],
          "why": "Nhân 0,6 với 100 để được 60%. Một tỉ lệ phần trăm được tính là phần trăm, vì vậy 0,6 là sáu mươi phần trăm."
        }
      }
    ]
  }
};
