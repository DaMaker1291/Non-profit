import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "proportion",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "Toán học GCSE, tỉ lệ, tỉ lệ thức và các tỉ lệ thay đổi: tỉ lệ thuận và tỉ lệ nghịch, hệ số tỉ lệ và đồ thị của các mối quan hệ tỉ lệ",
    "level": "Key Stage 3 đến GCSE Cơ bản và Nâng cao",
    "note": "Phạm vi tham chiếu theo nội dung chương trình đã công bố. Bài học suy ra các mối quan hệ tỉ lệ thuận và tỉ lệ nghịch từ các đại lượng không đổi của chúng, sử dụng bảng và đồ thị, đồng thời không coi mọi đường thẳng đều là tỉ lệ thuận. Không sao chép tài liệu hay sách giáo khoa."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Quyết định xem hai đại lượng có tỉ lệ thuận hay không bằng cách kiểm tra xem thương của chúng có không đổi hay không, và tìm hệ số tỉ lệ.",
      "evidence": "Cho một bảng trong đó mọi giá trị y chia cho x đều bằng 3.5, người học xác định đó là tỉ lệ thuận, viết y = 3.5x, và giải thích tại sao một bảng có các hiệu số không đổi nhưng thương số thì không thì không phải là tỉ lệ thuận."
    },
    {
      "statement": "Sử dụng tỉ lệ thuận để tính toán thay đổi đại lượng, bao gồm cả đại lượng không có trong bảng, và kiểm tra kết quả với suất đơn vị.",
      "evidence": "Người học tìm thấy 5 kg có giá £12.50, tính đơn giá là £2.50 mỗi kg, và sử dụng đơn giá đó để tìm giá của 8 kg là £20 thay vì cộng £12.50 và £7.50 bằng cách đoán mò."
    },
    {
      "statement": "Nhận biết tỉ lệ nghịch từ một tích không đổi, sử dụng y = k/x, và phân biệt nó với một mối quan hệ chỉ giảm dần.",
      "evidence": "Người học chỉ ra rằng sáu công nhân làm mất tám ngày và bốn công nhân làm mất mười hai ngày vì cả hai đều cho ra kết quả 48 ngày công, và loại bỏ y = 10 − x khỏi tỉ lệ nghịch vì tích của nó không phải là một hằng số."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "ratio"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Một công thức nấu ăn sử dụng 2 phần bột với 3 phần sữa. Phân số nào biểu thị lượng bột trong hỗn hợp?",
        "answer": "2/5. Tổng cộng có 2 + 3 = 5 phần, do đó lượng bột chiếm hai trong năm phần đó; 2/3 là so sánh lượng bột với sữa chứ không phải với tổng số phần.",
        "targets": [
          "ratio"
        ]
      },
      {
        "id": "d2",
        "question": "Rút gọn tỉ số 18 : 24.",
        "answer": "3 : 4, sau khi chia cả hai phần cho 6. Phép so sánh không thay đổi vì cả hai đại lượng đều được chia cho cùng một số.",
        "targets": [
          "ratio"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Một cửa hàng bán khoai tây với giá £2.50 một kg. Cửa hàng khác tính phí giao hàng £5 cộng với £2 một kg. Cả hai mức giá đều tăng theo trọng lượng, nhưng chỉ có một bên là tỉ lệ thuận. Đó là bên nào, và làm thế nào để bạn biết?",
    "why": "Tỉ lệ là toán học của một tỉ suất cố định. Tỉ lệ thuận giữ cho thương số không đổi, trong khi tỉ lệ nghịch giữ cho tích số không đổi. Hãy kiểm tra tính bất biến trước khi viết bất kỳ phương trình nào."
  },
  "explanation": [
    {
      "heading": "Tỉ lệ thuận có thương không đổi",
      "paragraphs": [
        "Hai đại lượng có tỉ lệ thuận khi mỗi đại lượng là một bội số cố định của đại lượng kia. Viết dưới dạng phương trình là y = kx, trong đó k là hệ số tỉ lệ. Chia y cho x với bất kỳ cặp giá trị tương ứng nào, bạn sẽ thu được k. Thương số này vừa là phép kiểm tra vừa là đáp án chỉ trong một bước. Một quầy hàng ngoài chợ tính giá 2.50 bảng cho mỗi kilôgam táo. Mọi khối lượng đều cho cùng một thương số là 2.50. Nhân khối lượng lên gấp đôi thì giá tiền cũng tăng gấp đôi. Tỷ lệ càng lớn thì đường thẳng càng dốc. Các điểm nằm trên một đường thẳng đi qua gốc tọa độ (0, 0).",
        "Một đường thẳng đứng độc lập không chứng minh được tỉ lệ thuận. Một chiếc taxi tính phí khởi hành là 3 bảng cộng thêm 2 bảng cho mỗi kilômet. Chi phí của nó là 2d + 3, đây là một đường thẳng nhưng không tỉ lệ thuận. Với d = 4, thương số là 2.75. Với d = 9, thương số là 2.33. Phí khởi hành chỉ trả một lần nên không bao giờ tăng theo quãng đường. Đó là lý do tại sao đường thẳng bắt buộc phải đi qua gốc tọa độ. Phép kiểm tra thương số sẽ phát hiện ngay các khoản phí cố định ẩn bên trong."
      ],
      "taught": {
        "paragraphs": [
          "Hai đại lượng tỉ lệ thuận với nhau khi đại lượng này bằng một bội số cố định của đại lượng kia, được viết là y = kx, trong đó k là hệ số tỉ lệ. Ta chia y cho x của bất kỳ cặp giá trị tương ứng nào để tìm k. Với giá 2,50 bảng một kilôgam, mọi khối lượng đều cho thương số là 2,50; gấp đôi khối lượng thì gấp đôi chi phí. Các điểm biểu diễn nằm trên một đường thẳng đi qua gốc tọa độ.",
          "Chỉ riêng một đường thẳng thì chưa đủ để chứng minh tỉ lệ thuận. Một hãng taxi tính phí 2 bảng khởi điểm cộng thêm 2 bảng cho mỗi kilôgam/kilômét, nên C = 2d + 3; tại d = 4 thì thương số là 11/4 = 2,75, và tại d = 9 thì thương số là 21/9 ≈ 2,33. Khoản phí cố định ban đầu không tăng theo quãng đường, do đó thương số thay đổi và đường thẳng không đi qua gốc tọa độ."
        ],
        "keyTerms": [
          "tỉ lệ thuận",
          "hệ số tỉ lệ",
          "gốc tọa độ"
        ],
        "question": "Bảng cho biết khối lượng 2 kg → 5 bảng, 4 kg → 10 bảng và 6 kg → 15 bảng. Chi phí có tỉ lệ thuận với khối lượng không?",
        "choices": [
          {
            "text": "Có, vì mọi cặp giá trị đều cho kết quả 2,5 khi lấy chi phí chia cho khối lượng.",
            "correct": true,
            "why": "5 ÷ 2 = 2,5; 10 ÷ 4 = 2,5 và 15 ÷ 6 = 2,5. Thương số không đổi nên chi phí tỉ lệ thuận."
          },
          {
            "text": "Không, vì chi phí tăng theo khối lượng.",
            "correct": false,
            "why": "Đại lượng tỉ lệ thuận cũng tăng khi đại lượng kia tăng. Phép thử là thương số không đổi, và ở đây thương số bằng 2,5."
          },
          {
            "text": "Có, vì bất kỳ đường thẳng nào cũng tỉ lệ thuận.",
            "correct": false,
            "why": "Đường thẳng có kèm theo khoản phí cố định thì không tỉ lệ thuận. Đường thẳng phải đi qua gốc tọa độ và thương số bằng 2,5 ở đây."
          },
          {
            "text": "Không, vì 2, 4 và 6 không tỉ lệ với nhau.",
            "correct": false,
            "why": "Khối lượng có tỉ lệ 1 : 2 : 3 và chi phí cũng có tỉ lệ tương tự. Thương số luôn bằng 2,5."
          }
        ],
        "why": "Chia mỗi mức chi phí cho khối lượng tương ứng: 5/2 = 10/4 = 15/6 = 2,5, vậy thương số không đổi và mối quan hệ là tỉ lệ thuận.",
        "rule": "Hai đại lượng tỉ lệ thuận khi thương số của chúng không đổi, do đó y = kx và đồ thị đi qua gốc tọa độ.",
        "formula": {
          "notation": "y = kx, k = y ÷ x\n2 kg → 5 bảng: k = 5 ÷ 2 = 2,5\n4 kg → 10 bảng: k = 10 ÷ 4 = 2,5\n6 kg → 15 bảng: k = 15 ÷ 6 = 2,5\ntaxi: 11 bảng ÷ 4 = 2,75, 21 bảng ÷ 9 ≈ 2,33   (không đổi)",
          "meaning": "Thương số không đổi là phép thử cho tỉ lệ thuận. Phí cố định cộng thêm vào một mức giá làm thay đổi thương số, do đó mối quan hệ là hàm số bậc nhất nhưng không tỉ lệ thuận.",
          "example": "Với giá 2,50 bảng một kilôgam, 5 kg có giá 12,50 bảng và 8 kg có giá 20 bảng. Cả hai thương số đều bằng 2,50 và đồ thị là đường thẳng đi qua (0, 0)."
        },
        "quickGo": {
          "prompt": "Năm kilôgam táo có giá 16 bảng và tám kilôgam có giá 25,60 bảng. Điều này có thể hiện tỉ lệ thuận không, và k bằng bao nhiêu?",
          "choices": [
            {
              "text": "Có, k = 3,20 bảng mỗi kg.",
              "correct": true,
              "why": "16 ÷ 5 = 3,20 và 25,60 ÷ 8 = 3,20. Thương số không đổi, vậy chi phí tỉ lệ thuận với khối lượng với k = 3,20."
            },
            {
              "text": "Không, vì tổng giá tiền thay đổi theo trọng lượng.",
              "correct": false,
              "why": "Tỉ lệ thuận cho phép tổng số thay đổi. Phép thử là thương số có giữ nguyên hay không, và cả hai phép chia đều ra 3,20."
            },
            {
              "text": "Có, k = 16 bảng mỗi kg.",
              "correct": false,
              "why": "16 bảng là tổng chi phí cho 5 kg. Hằng số là chi phí của 1 kg: 16 ÷ 5 = 3,20 bảng."
            },
            {
              "text": "Không, vì thương số thay đổi.",
              "correct": false,
              "why": "16 ÷ 5 = 3,20 và 25,60 ÷ 8 = 3,20, nên thương số là như nhau."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Tìm hằng số tỷ lệ, sau đó sử dụng nó",
      "paragraphs": [
        "Hằng số là giá trị cho một đơn vị. Giả sử 3 chiếc bút có giá 1.20 bảng Anh. Chia 1.20 cho 3 để thu được 0.40 bảng Anh cho mỗi chiếc bút. Do đó, k = 0.4 và phương trình chi phí là C = 0.4n. Khi đó, việc tính giá cho bất kỳ số lượng bút nào cũng trở nên nhanh chóng. Bảy chiếc bút có giá 7 × 0.40 = 2.80 bảng Anh. Mười hai chiếc bút có giá 12 × 0.40 = 4.80 bảng Anh. Một công thức nấu ăn cũng hoạt động theo cách tương tự. Bốn trăm gam bột mì phục vụ cho năm người. Tám mươi gam cho mỗi người sau đó phục vụ bảy người với 560 gam. Phương pháp này hoạt động khi số lượng mới không phải là một phép gấp đôi đơn giản. Việc gấp đôi và chia đôi sẽ thất bại với các số như số bảy.",
        "Một bảng giá trị thể hiện ý tưởng tương tự trong các cột. Tính thương cho mỗi hàng bên cạnh các số. Khi mọi thương đều khớp nhau, các cặp nằm trong tỷ lệ thuận. Giá trị được chia sẻ đó chính là k. Giữ đơn vị đi kèm hằng số để ý nghĩa luôn rõ ràng. Tổng số tiếp tục tăng không giải quyết được vấn đề. Tiền cước taxi tăng lên, nhưng các thương của nó không khớp nhau. Một tốc độ chẳng hạn như dặm trên giờ cũng là một thương số không đổi. Nó cho bạn biết tốc độ cho mỗi giờ của một chuyến đi ổn định."
      ],
      "taught": {
        "paragraphs": [
          "Hằng số là giá trị cho một đơn vị. Nếu 3 chiếc bút có giá £1.20, hãy chia 1.20 cho 3 để được £0.40 cho mỗi chiếc bút, do đó k = 0.4 và C = 0.4n. Khi đó 7 chiếc bút có giá 7 × 0.40 = £2.80 và 12 chiếc bút có giá 12 × 0.40 = £4.80. Một công thức nấu ăn cũng hoạt động theo cách tương tự: 400 g bột phục vụ cho năm người là 80 g cho mỗi người, vì vậy bảy người cần 560 g.",
          "Trong một bảng, hãy chia mỗi giá trị đầu ra cho giá trị đầu vào tương ứng và ghi lại thương số ở cạnh hàng. Khi mọi thương số đều khớp nhau, các cặp giá trị này tỉ lệ thuận trực tiếp với nhau và giá trị chung đó là hằng số. Giữ nguyên đơn vị cùng với hằng số và kiểm tra cặp giá trị mới bằng cách chia lại. Tốc độ đơn vị ổn định, chẳng hạn như dặm trên giờ, cũng là một thương số không đổi."
        ],
        "keyTerms": [
          "hằng số",
          "tốc độ đơn vị",
          "thương số"
        ],
        "question": "Ba chiếc bút có giá £1.20. Giá của bảy chiếc bút với cùng tốc độ là bao nhiêu?",
        "choices": [
          {
            "text": "£2.80",
            "correct": true,
            "why": "Một chiếc bút có giá £1.20 ÷ 3 = £0.40, vì vậy bảy chiếc bút có giá 7 × £0.40 = £2.80."
          },
          {
            "text": "£1.20",
            "correct": false,
            "why": "Đây là giá của ba chiếc bút, không phải bảy chiếc. Một chiếc bút có giá £0.40, vì vậy bảy chiếc có giá £2.80."
          },
          {
            "text": "£8.40",
            "correct": false,
            "why": "Phép tính này nhân £1.20 với 7, coi £1.20 là giá của một chiếc bút. Giá của một đơn vị là £0.40."
          },
          {
            "text": "£1.60",
            "correct": false,
            "why": "£1.60 là giá của bốn chiếc bút với giá £0.40 mỗi chiếc. Bảy chiếc bút có giá £2.80."
          }
        ],
        "why": "Tìm giá của một chiếc bút: £1.20 ÷ 3 = £0.40. Sau đó nhân với 7 để được £2.80.",
        "rule": "Tìm hằng số bằng cách chia một đại lượng cho đại lượng tương ứng của nó, sau đó nhân số lượng mới với hằng số đó.",
        "formula": {
          "notation": "3 chiếc bút có giá £1.20\nmột chiếc bút = £1.20 ÷ 3 = £0.40\nC = 0.4n\n7 chiếc bút: 7 × 0.40 = £2.80\n12 chiếc bút: 12 × 0.40 = £4.80",
          "meaning": "Chia cho số lượng cho ta giá trị của một đơn vị, đó chính là hằng số. Nhân với một số lượng mới sẽ áp dụng cùng một tỉ lệ.",
          "example": "Nếu 400 g bột phục vụ cho 5 người, một người cần 80 g. Bảy người cần 7 × 80 = 560 g, cách làm này vẫn đúng ngay cả khi số lượng mới không phải là một số gấp đôi đơn giản."
        },
        "quickGo": {
          "prompt": "Bốn chiếc bút có giá £6. Với cùng tỉ lệ đó, mười chiếc bút có giá bao nhiêu?",
          "choices": [
            {
              "text": "£15",
              "correct": true,
              "why": "Một chiếc bút có giá £6 ÷ 4 = £1.50, vì vậy mười chiếc bút có giá 10 × £1.50 = £15."
            },
            {
              "text": "£12",
              "correct": false,
              "why": "£12 là giá của tám chiếc bút với giá £1.50 mỗi chiếc. Mười chiếc bút có giá £15."
            },
            {
              "text": "£10",
              "correct": false,
              "why": "Điều này giả định £1 cho một chiếc bút. Tốc độ đơn vị là £6 ÷ 4 = £1.50, cho ra kết quả £15 cho mười chiếc bút."
            },
            {
              "text": "£24",
              "correct": false,
              "why": "Phép tính này nhân £6 với 4 thay vì tính theo tỉ lệ cho mười chiếc bút. Mười chiếc bút có giá £15."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Tỉ lệ nghịch có tích không đổi",
      "paragraphs": [
        "Hai đại lượng tỉ lệ nghịch với nhau khi tích của chúng không đổi. Do đó xy = k, hay có thể viết lại thành y = k/x. Bốn công nhân hoàn thành một công việc trong 6 ngày. Tổng khối lượng công việc là 4 × 6 = 24 ngày-công. Với 3 công nhân, ta lấy 24 chia cho 3 để được 8 ngày. Gấp đôi số công nhân thì thời gian giảm đi một nửa, vì tổng khối lượng công việc là cố định. Ở đây k = 24 và phương trình là d = 24/w. Quá trình in ấn cũng là tỉ lệ nghịch. Sáu máy cần 10 phút, vậy mười hai máy cần 5 phút.",
        "Đồ thị dốc xuống không chứng minh được đó là tỉ lệ nghịch. Một bồn tắm chứa 100 lít nước và chảy đi 2 lít mỗi phút. Lượng nước còn lại là 100 − 2t lít. Tại t = 5, tích là 5 × 90 = 450. Tại t = 10, tích là 10 × 80 = 800. Các tích khác nhau, vì vậy cặp đại lượng này không tỉ lệ nghịch. Hãy vẽ các trục bắt đầu từ số không khi bạn biểu diễn cặp đại lượng đó. Phép kiểm tra tích giúp phân biệt tổng cố định được chia đều với lượng đang giảm dần. Bất kỳ quy tắc nào dạng này đều giả định tốc độ không đổi trên toàn bộ phạm vi. Hãy kiểm tra giả định đó trước khi bạn tin tưởng vào công thức."
      ],
      "taught": {
        "paragraphs": [
          "Hai đại lượng tỉ lệ nghịch với nhau khi tích của chúng không đổi, nghĩa là xy = k và y = k/x. Bốn công nhân làm việc trong 6 ngày mất 4 × 6 = 24 ngày-công; ba công nhân mất 24 ÷ 3 = 8 ngày. Khi tổng khối lượng công việc cố định, việc tăng gấp đôi số công nhân sẽ làm giảm một nửa thời gian. Sáu máy làm việc trong 10 phút mất 60 phút-máy, vì vậy mười hai máy mất 5 phút.",
          "Một đồ thị dốc xuống không chứng minh đó là tỉ lệ nghịch. Một bồn tắm chứa 100 lít nước và thoát với tốc độ 2 lít một phút, còn lại 100 − 2t lít. Tại t = 5 tích là 5 × 90 = 450, và tại t = 10 tích là 10 × 80 = 800; các tích khác nhau, nên đây không phải là tỉ lệ nghịch. Hãy nhân cặp giá trị để kiểm tra tích không đổi và kiểm tra xem tốc độ có giữ nguyên trong phạm vi đó hay không."
        ],
        "keyTerms": [
          "tỉ lệ nghịch",
          "tích không đổi",
          "ngày-công"
        ],
        "question": "Bốn công nhân mất 6 ngày để hoàn thành một công việc. Ba công nhân mất bao lâu để làm xong cùng công việc đó với tốc độ tương tự?",
        "choices": [
          {
            "text": "8 ngày",
            "correct": true,
            "why": "Tổng khối lượng công việc là 4 × 6 = 24 ngày-công. Ba công nhân mất 24 ÷ 3 = 8 ngày."
          },
          {
            "text": "4.5 ngày",
            "correct": false,
            "why": "Đây là cách tính theo tỉ lệ thuận bằng cách nhân 6 ngày với 3/4. Ít công nhân hơn thì mất nhiều thời gian hơn, vì vậy đáp án đúng là 8 ngày."
          },
          {
            "text": "7 ngày",
            "correct": false,
            "why": "Đây là phép cộng thêm một ngày cho một công nhân ít hơn. Tổng khối lượng công việc là 24 ngày-công, nên ba công nhân cần 8 ngày."
          },
          {
            "text": "24 ngày",
            "correct": false,
            "why": "24 là tổng số ngày-công, không phải là số ngày để ba công nhân hoàn thành. Chia cho 3 để có được 8 ngày."
          }
        ],
        "why": "Công việc đó cần 4 × 6 = 24 ngày-công, nên ba công nhân cần 24 ÷ 3 = 8 ngày.",
        "rule": "Hai đại lượng tỉ lệ nghịch với nhau khi tích của chúng không đổi, nghĩa là y = k/x và việc tăng đại lượng này làm giảm đại lượng kia khi tổng số là cố định.",
        "formula": {
          "notation": "xy = k, y = k/x\n4 công nhân × 6 ngày = 24 ngày-công\n3 công nhân: 24 ÷ 3 = 8 ngày\nkiểm tra: 3 × 8 = 24\n8 máy × 3 giờ = 24 giờ-máy\n6 máy: 24 ÷ 6 = 4 giờ",
          "meaning": "Tổng khối lượng công việc là tích không đổi. Chia nó cho số công nhân hoặc số máy mới sẽ cho biết thời gian mới.",
          "example": "Một bồn tắm thoát nước với tốc độ ổn định có thể tích giảm dần, nhưng tích thời gian × thể tích sẽ thay đổi: 5 × 90 = 450 và 10 × 80 = 800. Chỉ riêng việc giảm đi thì không phải là tỉ lệ nghịch."
        },
        "quickGo": {
          "prompt": "Năm máy mất 12 giờ để hoàn thành một công việc. Sáu máy mất bao lâu để làm xong cùng công việc đó với tốc độ tương tự?",
          "choices": [
            {
              "text": "10 giờ",
              "correct": true,
              "why": "Tổng khối lượng công việc là 5 × 12 = 60 giờ-máy. Sáu máy mất 60 ÷ 6 = 10 giờ."
            },
            {
              "text": "14.4 giờ",
              "correct": false,
              "why": "Cách tính này dùng tỉ lệ thuận, 12 × 6/5 = 14.4. Nhiều máy hơn thì hoàn thành nhanh hơn, nên tích 60 là cố định và thời gian là 10 giờ."
            },
            {
              "text": "13 giờ",
              "correct": false,
              "why": "Nhiều máy hơn sẽ giảm thời gian, không phải tăng lên. 60 giờ-máy ÷ 6 = 10 giờ."
            },
            {
              "text": "2 giờ",
              "correct": false,
              "why": "Đây là phép chia 12 cho 6 trực tiếp thay vì sử dụng tích cố định 60 giờ-máy. 60 ÷ 6 = 10 giờ."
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
      "body": "x, y và k là các đại lượng và tỉ lệ không có đơn vị; m là khối lượng tính bằng kg; C là giá thành tính bằng £. Các công thức cho biết y = kx và C = 2.50m: chia y cho x ta được k = 2.50.",
      "notation": "y = kx   ·   k = y/x   ·   C = 2.50m   ·   5 kg → £12.50, nên k = 2.50",
      "caption": "Thương số chính là phép thử và hằng số. Năm ki-lô-gam với giá £2.50 một ki-lô-gam cho ra £12.50. Tám ki-lô-gam cho ra £20, vì mỗi ki-lô-gam đều thêm cùng một lượng."
    },
    {
      "id": "r2",
      "kind": "maths.graph",
      "body": "x và y là hai đại lượng trong bảng, không có đơn vị. Bảng và đường thẳng cho thấy y = 3.5x, vì chia y cho x luôn thu được 3.5.",
      "notation": "x: 2, 4, 6   ·   y: 7, 14, 21   ·   y/x = 3.5 mỗi lần   ·   y = 3.5x",
      "caption": "Thương số là 3.5 cho mỗi cặp. Đó là bằng chứng cho tỉ lệ thuận. Đồ thị đi lên đều đặn và đi qua gốc tọa độ. Một đường thẳng có chi phí bắt đầu cố định sẽ đi lên nhưng không qua gốc tọa độ.",
      "figure": {
        "spec": {
          "kind": "scatter",
          "xLabel": "ki-lô-gam",
          "yLabel": "giá thành (£)",
          "xMin": 0,
          "xMax": 7,
          "yMin": 0,
          "yMax": 24,
          "points": [
            {
              "x": 2,
              "y": 7
            },
            {
              "x": 4,
              "y": 14
            },
            {
              "x": 6,
              "y": 21
            }
          ],
          "line": {
            "gradient": 3.5,
            "intercept": 0
          }
        },
        "caption": "Ba cặp điểm nằm trên một đường thẳng đi qua gốc tọa độ. 2 kg có giá £7, 4 kg có giá £14 và 6 kg có giá £21. Hệ số góc của nó là 3.5, cùng một thương số mà mỗi hàng trong bảng đưa ra. Việc đi qua gốc tọa độ là điều làm cho nó trở nên tỉ lệ."
      }
    },
    {
      "id": "r3",
      "kind": "maths.expression",
      "body": "x, y và k là hai đại lượng thay đổi và tích hằng số của chúng, tất cả đều không có đơn vị. Các phương trình cho biết xy = k và y = k/x: ở đây 6 × 8 = 48 công nhân-ngày.",
      "notation": "xy = k   ·   y = k/x   ·   6 công nhân × 8 ngày = 48 công nhân-ngày   ·   4 công nhân → 48 ÷ 4 = 12 ngày",
      "caption": "Sáu công nhân làm trong tám ngày và bốn công nhân làm trong mười hai ngày đều cho ra 48 công nhân-ngày. Tổng công việc là cố định, vì vậy nhân hai đại lượng là đại lượng bất biến. Tích số không chỉ là số công nhân, cũng không chỉ là số ngày."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Năm ki-lô-gam khoai tây có giá £12.50 với mức giá cố định cho mỗi ki-lô-gam. Hãy tìm giá của tám ki-lô-gam.",
      "steps": [
        {
          "move": "Kiểm tra xem giá thành có tỉ lệ thuận với khối lượng hay không. Tìm giá của một ki-lô-gam: 12.50 ÷ 5 = £2.50.",
          "why": "Giá cố định trên mỗi ki-lô-gam nghĩa là thương số là hằng số. Chia giá thành cho khối lượng để tìm ra nó. Chia cho năm ta được đơn giá, đây là hệ số tỉ lệ."
        },
        {
          "move": "Viết mối quan hệ dưới dạng C = 2.50m. C là giá thành tính bằng bảng và m là khối lượng tính bằng ki-lô-gam.",
          "why": "Phương trình ghi lại hằng số một lần và làm cho nó có thể tái sử dụng. Đây không phải là một phương pháp mới. Nó là đơn giá được viết cho bất kỳ khối lượng nào."
        },
        {
          "move": "Thay m = 8: C = 2.50 × 8 = 20. Tám ki-lô-gam có giá £20. Kiểm tra: 20 ÷ 8 = 2.50, cùng một đơn giá.",
          "why": "Phép thế áp dụng hằng số cho khối lượng mới. Phép kiểm tra cho thấy cặp mới có cùng thương số với cặp đầu tiên. Đáp án là £20, không phải £12.50 cộng với một con số đoán mò."
        }
      ],
      "answer": "£20"
    },
    {
      "id": "w2",
      "prompt": "Sáu công nhân có thể hoàn thành một công việc trong tám ngày. Giả sử họ làm việc với cùng tốc độ, bốn công nhân sẽ mất bao lâu?",
      "steps": [
        {
          "move": "Tìm khối lượng công việc cố định. Nhân số công nhân với số ngày: 6 × 8 = 48 công nhân-ngày.",
          "why": "Công việc là cùng một tổng khối lượng. Vì vậy, tích của số công nhân và số ngày là hằng số. Đây là tính chất bất biến của tỉ lệ nghịch."
        },
        {
          "move": "Viết 4 × d = 48. Bốn công nhân vẫn phải hoàn thành đúng 48 công nhân-ngày đó.",
          "why": "Ít công nhân hơn, nhưng mỗi người vẫn làm việc với cùng tốc độ. Tổng công việc không thay đổi. Tích số giữ nguyên là 48, vì vậy số ngày phải tăng lên."
        },
        {
          "move": "Chia cả hai vế cho 4: d = 48 ÷ 4 = 12. Bốn công nhân mất mười hai ngày. Kiểm tra: 4 × 12 = 48.",
          "why": "Phép chia tách riêng thời gian mới. Phép kiểm tra cho thấy tích số khớp với cặp đầu tiên. Đáp án là mười hai ngày, không phải tám cộng hai."
        }
      ],
      "answer": "12 ngày"
    },
    {
      "id": "w3",
      "prompt": "Bảng hiển thị x = 2, 5, 8 và y = 7, 17.5, 28. Hãy quyết định xem y có tỉ lệ thuận với x hay không, và viết mối quan hệ đó.",
      "steps": [
        {
          "move": "Chia mỗi y cho x tương ứng của nó. 7 ÷ 2 = 3.5. 17.5 ÷ 5 = 3.5. 28 ÷ 8 = 3.5.",
          "why": "Tỉ lệ thuận đòi hỏi cùng một thương số cho mọi cặp. Một thương số khác biệt nghĩa là mối liên hệ không phải là tỉ lệ thuận, ngay cả khi các giá trị đầu ra tăng lên."
        },
        {
          "move": "Thương số luôn là 3.5. Vì vậy mối quan hệ là tỉ lệ thuận và k = 3.5.",
          "why": "Một thương số không đổi chính là ý nghĩa của tỉ lệ thuận. Hằng số nhân với mỗi x để cho ra y tương ứng. Nó không phải là khoảng cách giữa các giá trị y kế tiếp."
        },
        {
          "move": "Viết y = 3.5x. Kiểm tra với cặp thứ ba: 3.5 × 8 = 28, khớp với bảng.",
          "why": "Phương trình tạo ra mọi cặp. Đưa một trong các giá trị đầu vào ban đầu vào và nhận lại giá trị đầu ra của nó. Đó là phép kiểm tra để xác nhận hằng số đã được áp dụng đúng."
        }
      ],
      "answer": "Có, y = 3.5x"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Mọi mối quan hệ đường thẳng đều là tỉ lệ thuận.",
      "whyItFails": "Tỉ lệ thuận đòi hỏi một thương số không đổi và một đồ thị đi qua gốc tọa độ. Đường thẳng y = 3x + 2 là đường thẳng, nhưng thương số của nó thay đổi. Tại x = 1, thương số là 5. Tại x = 2, nó là 4. Số +2 là một lượng cố định không tỉ lệ với x. Vì vậy, gấp đôi x không làm gấp đôi y.",
      "correction": "Kiểm tra thương số, đừng kiểm tra hình dạng. Chia y cho x cho ít nhất hai cặp. Kết quả khác nhau nghĩa là mối quan hệ là tuyến tính nhưng không tỉ lệ thuận. Đồ thị cũng phải đi qua gốc tọa độ.",
      "contrast": {
        "wrong": "y = 3x + 2 là tỉ lệ thuận vì đồ thị của nó là đường thẳng",
        "right": "y = 3x là tỉ lệ thuận. y = 3x + 2 có một chi phí cố định, nên thương số của nó thay đổi"
      }
    },
    {
      "id": "m2",
      "belief": "Nếu một đại lượng tăng lên trong khi đại lượng kia giảm đi, thì đó là mối quan hệ tỉ lệ nghịch.",
      "whyItFails": "Một mối quan hệ giảm dần có thể tuân theo bất kỳ quy tắc nào. Lượng y = 100 − 2x giảm khi x tăng. Tích của nó với x không phải là hằng số. Tại x = 5, tích là 450. Tại x = 10, nó là 800. Tỉ lệ nghịch đòi hỏi tích số phải giữ nguyên. Khi đó, cùng một tổng được chia cho một số lượng thay đổi.",
      "correction": "Nhân cặp số lại. Đừng đánh giá chỉ dựa trên hướng. Một tích xy không đổi nghĩa là tỉ lệ nghịch. Một tích số thay đổi nghĩa là sự sụt giảm đến từ thứ khác.",
      "contrast": {
        "wrong": "bể đang cạn dần, vì vậy thời gian và thể tích tỉ lệ nghịch với nhau",
        "right": "thể tích giảm, nhưng chỉ có tích số không đổi mới làm cho mối quan hệ là tỉ lệ nghịch"
      }
    },
    {
      "id": "m3",
      "belief": "Hệ số tỉ lệ là lượng được cộng thêm mỗi lần. Vì vậy một bảng có các bước tăng đều nhau là tỉ lệ thuận.",
      "whyItFails": "Các bước tăng đều nhau nghĩa là hiệu số không đổi, không phải thương số không đổi. Hãy lấy dãy 3, 6, 9, 12. Các bước của nó bằng nhau. Thương số của nó luôn là 3: 3/1 = 6/2 = 9/3 = 12/4 = 3. Vì vậy nó tỉ lệ thuận. Bây giờ lấy 5, 8, 11, 14. Các bước của nó cũng bằng nhau. Nhưng các thương số là 5, 4, 3.67 và 3.5. Vì vậy nó không tỉ lệ thuận. Bước tăng bằng nhau không thể quyết định. Phép kiểm tra thương số mới quyết định.",
      "correction": "Tìm k bằng cách chia một giá trị đầu ra cho đầu vào của nó. Sau đó kiểm tra cùng thương số đó trên cặp khác. Một hiệu số không đổi không phải là một tỉ số không đổi.",
      "contrast": {
        "wrong": "5, 8, 11, 14 có bước tăng không đổi là 3, nên nó tỉ lệ thuận",
        "right": "5/1, 8/2, 11/3 và 14/4 không bằng nhau, nên mối quan hệ không tỉ lệ thuận"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Bốn cái bút giá £6. Với cùng mức giá đó, mười cái bút giá bao nhiêu?",
      "hint": "Tìm giá của một cái bút trước. Chia £6 cho bốn. Sau đó nhân đơn giá đó với mười.",
      "answer": "£15, vì một cái bút giá £1.50 và 10 × 1.50 = 15",
      "feedback": {
        "correct": "Bạn đã tìm được đơn giá và sử dụng nó cho mười cái bút. Cùng một thương số áp dụng cho cả hai cặp.",
        "incorrect": "Bốn cái bút giá £6, vì vậy một cái bút giá £1.50. Mười cái bút giá gấp mười lần, tức là £15. Cộng £6 và £9 chỉ đúng nếu may mắn."
      }
    },
    {
      "id": "p2",
      "prompt": "Năm máy móc mất mười hai giờ để hoàn thành một công việc. Sáu máy móc sẽ mất bao lâu với cùng tốc độ đó?",
      "hint": "Tổng công việc là không đổi. Nhân số máy với số giờ để có máy-giờ. Sau đó chia cho sáu.",
      "answer": "10 giờ, vì 5 × 12 = 60 máy-giờ và 60 ÷ 6 = 10",
      "feedback": {
        "correct": "Bạn đã sử dụng tích số không đổi, không phải hiệu số không đổi. Vì vậy, chiếc máy bổ sung đã rút ngắn công việc một lượng đúng.",
        "incorrect": "Công việc cố định là 5 × 12 = 60 máy-giờ. Sáu máy mất 60 ÷ 6 = 10 giờ, không phải mười hai trừ một. Tích số mới là thứ giữ nguyên không đổi."
      }
    },
    {
      "id": "p3",
      "prompt": "y tỉ lệ nghịch với x. Khi x = 5, y = 8. Tìm y khi x = 10.",
      "hint": "Tỉ lệ nghịch có tích số không đổi. Nhân 5 với 8 để tìm hằng số. Sau đó chia cho x mới.",
      "answer": "4, vì 5 × 8 = 40 và 40 ÷ 10 = 4",
      "feedback": {
        "correct": "Bạn đã sử dụng tích số không đổi và kiểm tra 10 × 4 = 40 nữa. Mối quan hệ tỉ lệ nghịch được giữ vững.",
        "incorrect": "Hằng số là 5 × 8 = 40. Giá trị mới là 40 ÷ 10 = 4, không phải 8 ÷ 2 do đoán mò. Gấp đôi x làm giảm một nửa y chỉ vì tích số vẫn là 40."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "y tỉ lệ thuận với x. Khi x = 6, y = 18. Tìm y khi x = 10.",
      "modelAnswer": "30",
      "marking": [
        "Tìm hằng số từ 18 ÷ 6 = 3.",
        "Nhân hằng số với 10 để được 30."
      ],
      "check": {
        "accepted": [
          "30"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một người học nói y = 3x + 2 là tỉ lệ thuận vì gấp đôi x sẽ làm gấp đôi phần 3x. Hãy giải thích tại sao mối quan hệ này không phải là tỉ lệ thuận.",
      "modelAnswer": "Tỉ lệ thuận yêu cầu thương số y/x phải là hằng số và đồ thị phải đi qua gốc tọa độ. Đối với y = 3x + 2, khi x = 1, y = 5 và y/x = 5; khi x = 2, y = 8 và y/x = 4. Thương số đã thay đổi, vì vậy mối quan hệ không phải là tỉ lệ thuận. Gấp đôi x làm gấp đôi 3x, nhưng số 2 cố định vẫn chỉ được cộng một lần; 2(3x + 2) = 6x + 4, trong khi thay 2x vào công thức ta được 6x + 2, nên các kết quả đầu ra không cùng tỉ lệ. Đường biểu diễn là đường thẳng nhưng có tung độ gốc là 2, không phải là 0.",
      "marking": [
        "Nêu rằng tỉ lệ thuận yêu cầu một thương số không đổi và đồ thị đi qua gốc tọa độ.",
        "Tính hai thương số, ví dụ 5/1 và 8/2, và chỉ ra rằng chúng khác nhau.",
        "Giải thích rằng số 2 cố định không thay đổi theo x, vì vậy gấp đôi x không làm gấp đôi y."
      ]
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "y tỉ lệ nghịch với x. Khi x = 3, y = 4. Tìm y khi x = 6.",
      "modelAnswer": "2",
      "marking": [
        "Tìm tích số không đổi 3 × 4 = 12.",
        "Chia 12 cho giá trị x mới để được 2."
      ],
      "check": {
        "accepted": [
          "2"
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Thời gian hành trình của một người đi xe đạp tỉ lệ nghịch với tốc độ trung bình trên một quãng đường cố định. Ở tốc độ 15 km/h, hành trình mất 40 phút. Hành trình mất bao lâu ở tốc độ 20 km/h, và tốc độ trung bình nào sẽ làm hành trình mất 30 phút?",
      "whyItTransfers": "Người học phải chọn tỉ lệ nghịch từ một tình huống thực tế, tìm hằng số từ thời gian và tốc độ thay vì từ số lượng công nhân, sau đó sử dụng cùng một hằng số đó theo hai chiều. Các đơn vị khác với các ví dụ trong bài học, vì vậy cần phải hiểu giá trị bất biến thay vì chỉ khớp với một bảng đã nhớ.",
      "answer": "Hằng số là 15 × 40 = 600 km-phút. Ở tốc độ 20 km/h, thời gian là 600 ÷ 20 = 30 phút. Đối với hành trình 30 phút, tốc độ là 600 ÷ 30 = 20 km/h, phù hợp với kết quả đầu tiên. Tích số giữ nguyên là 600 vì quãng đường là như nhau; gấp đôi tốc độ sẽ giảm một nửa thời gian, nhưng chỉ vì quãng đường được cố định.",
      "marking": [
        "Nhân 15 với 40 để tìm hằng số 600.",
        "Chia 600 cho 20 để được 30 phút.",
        "Chia 600 cho 30 để được 20 km/h.",
        "Giải thích rằng quãng đường cố định làm cho tích số không đổi, vì vậy mối quan hệ là tỉ lệ nghịch."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Nếu y tỉ lệ thuận với x và y = 12 khi x = 4, hãy tìm y khi x = 7.",
      "answer": "21. Hằng số là 12 ÷ 4 = 3, nên y = 3 × 7 = 21; thương số là 3 cho cả hai cặp.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Nếu y tỉ lệ nghịch với x và y = 5 khi x = 6, hãy tìm y khi x = 15.",
      "answer": "2. Tích số là 30, nên y = 30 ÷ 15 = 2; tích số là 30 cho cả hai cặp.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Một bảng cho biết x = 1, 2, 3 và y = 4, 7, 10. y có tỉ lệ thuận với x không? Giải thích trong một câu.",
      "answer": "Không: các thương số là 4, 3.5 và 3.33, vì vậy chúng không phải là hằng số. Các hiệu số bằng nhau là 3 cho thấy một mối quan hệ tuyến tính, không phải là mối quan hệ tỉ lệ thuận.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bạn có thể kiểm tra tỉ lệ thuận bằng cách kiểm tra thương số không đổi và gốc tọa độ không?",
    "Bạn có thể tìm hằng số tỉ lệ và sử dụng nó để tính toán một đại lượng không?",
    "Bạn có thể nhận biết tỉ lệ nghịch từ tích số không đổi và sử dụng y = k/x không?",
    "Bạn có thể phân biệt các mối quan hệ tỉ lệ với các đường chỉ đơn thuần là tăng hoặc giảm không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Mỗi mối quan hệ được đọc thành một câu — y bằng k nhân x, hoặc x nhân y bằng k — và mỗi bảng được mô tả bằng các cặp giá trị thay vì chỉ dựa vào vị trí cột."
    },
    {
      "need": "dyslexia",
      "alternative": "Bài kiểm tra được viết trên một dòng riêng trước phần đại số: chia đối với tỉ lệ thuận, nhân đối với tỉ lệ nghịch, sau đó viết phương trình."
    },
    {
      "need": "motor",
      "alternative": "Các câu trả lời được nhập dưới dạng một giá trị hoặc một phương trình ngắn; không cần vẽ đồ thị hoặc kéo thả để thể hiện mối quan hệ."
    },
    {
      "need": "colour-vision",
      "alternative": "Đồ thị được mô tả bằng tung độ gốc và thương số không đổi của nó, vì vậy sự khác biệt màu sắc giữa các đường không bao giờ là bằng chứng duy nhất."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Viết cho OpenMind.",
      "reproduction": "none",
      "note": "Tất cả các giải thích, bảng biểu, ví dụ đã giải, mục thực hành và phần chuyển giao về xe đạp đều là bản gốc của OpenMind."
    },
    {
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Phạm vi được trích dẫn đối chiếu với nội dung môn Toán GCSE đã xuất bản về tỉ số, tỉ lệ và tỉ lệ thay đổi.",
      "reproduction": "none"
    }
  ],
  "authors": [
    {
      "author": "Nhóm chương trình giảng dạy OpenMind",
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

export const VIETNAMESE_TITLE = "Tỉ lệ";
