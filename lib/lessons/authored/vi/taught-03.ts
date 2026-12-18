import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_03: Record<string, TaughtLesson> = {
  "fraction-ops": {
    "hook": "Một công thức yêu cầu 2/3 cốc. Cái bình được đánh dấu ở phần mười hai. Hai phần ba không phải là một lượng khác nhau trong phần mười hai; đó là lượng tương tự được tính ở những phần nhỏ hơn. Hầu hết các lỗi về phân số đều đến từ việc trộn các kích thước của các phần chứ không phải từ phép tính số học.",
    "why": "Mẫu số ghi kích thước của một phần và tử số đếm các phần. Số lượng chỉ có thể được thêm khi kích thước phù hợp. Phép nhân tìm ra một phần của một phần, chia đếm xem có bao nhiêu phù hợp và các hỗn số phải được đổi thành phân số lớn hơn 1 trước khi thực hiện các phép tính đó.",
    "summary": [
      "Bạn có thể giải thích tại sao phân số phải có các phần bằng nhau trước khi cộng hoặc trừ không?",
      "Bạn có thể viết lại phân số có mẫu số chung không?",
      "Bạn có thể nhân các phân số và giải thích tại sao kết quả lại nhỏ hơn một trong hai thừa số không?",
      "Bạn có thể chia các phân số bằng cách nhân với nghịch đảo không?",
      "Bạn có thể chuyển một hỗn số thành một phân số lớn hơn 1 trước khi tính toán không?"
    ],
    "sections": [
      {
        "heading": "Mẫu số là kích thước",
        "paragraphs": [
          "Một phân số mang hai thông tin. Mẫu số là số dưới cùng và gọi tên kích thước của một phần. Phần tư lớn hơn phần sáu vì cùng một phần được cắt thành ít phần hơn. Tử số là số trên cùng và đếm xem bạn có bao nhiêu phần. Ba phần tư cộng với một phần tư có tác dụng trực tiếp vì cả hai đều tính các phần tư: bốn phần tư tạo nên một tổng thể.",
          "Một phần ba cộng với một phần tư không thể được cộng bằng cách đếm đỉnh và đáy. Các phần được tính có kích thước khác nhau, một phần ba và một phần tư. Điều này giống như cộng ba mét thành bốn centimet: trước tiên bạn phải chuyển đổi sang một đơn vị. Mẫu số chung là kích thước được chia sẻ làm cho số lượng có thể so sánh được."
        ],
        "keyTerms": [
          "mẫu số",
          "tử số",
          "mẫu số chung"
        ],
        "question": "Tại sao bạn không thể cộng 1/3 + 1/4 bằng cách cộng phần trên và phần dưới?",
        "choices": [
          {
            "text": "Phần ba và phần tư là kích thước phần khác nhau",
            "correct": true,
            "why": "Số đếm đề cập đến các phần có kích thước khác nhau nên chúng phải được viết lại bằng mẫu số chung trước khi cộng."
          },
          {
            "text": "Vì mẫu số đều lẻ",
            "correct": false,
            "why": "Mẫu số lẻ và chẵn không quyết định phương pháp. Vấn đề là kích thước các bộ phận khác nhau."
          },
          {
            "text": "Vì đáp án phải lớn hơn 1",
            "correct": false,
            "why": "1/3 + 1/4 nhỏ hơn một. Vấn đề là kích thước mảnh khác nhau chứ không phải kích thước của câu trả lời."
          },
          {
            "text": "Bạn có thể thêm phần trên và phần dưới",
            "correct": false,
            "why": "Cộng phần trên và phần dưới sẽ được 2/7, nhỏ hơn 1/3. Tổng các phân số dương phải lớn hơn cả hai phần cộng."
          }
        ],
        "why": "Chỉ có thể cộng số lượng các phần có kích thước bằng nhau, vì vậy trước tiên các phân số cần có mẫu số chung.",
        "rule": "Mẫu số đặt tên cho kích thước của một phần, vì vậy các phân số chỉ có thể được cộng hoặc trừ khi mẫu số của chúng khớp với nhau.",
        "formula": {
          "notation": "1/3 + 1/4 ≠ 2/7\n3/4 + 1/4 = 4/4 = 1\n2/5 + 1/5 = 3/5",
          "meaning": "Khi mẫu số bằng nhau thì cộng các tử số và giữ nguyên mẫu số. Khi chúng khác nhau, hãy viết lại trước.",
          "example": "Ba phần tư và một phần tư là bốn phần tư, là một. Hai phần năm và một phần năm là ba phần năm."
        },
        "quickGo": {
          "prompt": "Tổng nào có thể được cộng trực tiếp mà không cần chuyển đổi phân số trước?",
          "choices": [
            {
              "text": "2/7 + 3/7",
              "correct": true,
              "why": "Cả hai phân số đều tính thứ bảy nên các tử số cộng trực tiếp: 2/7 + 3/7 = 5/7."
            },
            {
              "text": "1/2 + 1/3",
              "correct": false,
              "why": "Một nửa và một phần ba có kích thước khác nhau. Viết lại chúng dưới dạng thứ sáu trước khi thêm."
            },
            {
              "text": "3/4 + 2/5",
              "correct": false,
              "why": "Phần tư và phần năm có kích thước khác nhau. Cần có mẫu số chung là 20."
            },
            {
              "text": "1/6 + 1/8",
              "correct": false,
              "why": "Thứ sáu và thứ tám có kích thước khác nhau. Viết lại cả hai với mẫu số chung trước."
            }
          ],
          "why": "Cả hai phân số đều tính thứ bảy nên các tử số cộng trực tiếp: 2/7 + 3/7 = 5/7."
        }
      },
      {
        "heading": "Mẫu số chung thay đổi tên chứ không phải số lượng",
        "paragraphs": [
          "Nhân tử số và mẫu số của một phân số với cùng một số sẽ được một phân số bằng nhau. Một phần ba trở thành 4/12 khi cả hai số được nhân với 4. Một phần tư trở thành 3/12 khi cả hai số được nhân với 3. Các mảnh nhỏ hơn và có nhiều mảnh hơn nên mỗi phân số vẫn giữ nguyên giá trị của nó.",
          "Mẫu số chung là mẫu số chung. Bội chung nhỏ nhất của các mẫu số giữ cho các số nhỏ nhất, nhưng bất kỳ bội chung nào cũng có tác dụng và có thể cần rút gọn ở phần cuối. Phép trừ cần viết lại tương tự. Không bao giờ cộng các mẫu số: hai kích thước cộng lại sẽ mô tả một kích thước mảnh mới không thuộc phân số nào."
        ],
        "keyTerms": [
          "phân số bằng nhau",
          "bội chung nhỏ nhất",
          "mẫu số chung"
        ],
        "question": "1/3 được viết lại trong phần mười hai là gì?",
        "choices": [
          {
            "text": "4/12",
            "correct": true,
            "why": "Nhân tử số và mẫu số của 1/3 với 4 để được 4/12, có cùng giá trị ở những phần nhỏ hơn."
          },
          {
            "text": "3/12",
            "correct": false,
            "why": "Điều này chỉ nhân mẫu số với 4. Tử số phải được nhân với cùng một thừa số."
          },
          {
            "text": "1/12",
            "correct": false,
            "why": "Điều này làm thay đổi mẫu số mà không chia tỉ lệ cho tử số, do đó phân số nhỏ hơn nhiều."
          },
          {
            "text": "4/9",
            "correct": false,
            "why": "Điều này thêm 3 vào cả hai số thay vì nhân với cùng một thừa số."
          }
        ],
        "why": "Phần ba trở thành phần mười hai bằng cách nhân trên và dưới với 4, được 4/12.",
        "rule": "Nhân tử số và mẫu số với cùng một số sẽ tạo thành một phân số có kích thước bằng nhau.",
        "formula": {
          "notation": "1/3 + 1/4\n= (1 × 4)/(3 × 4) + (1 × 3)/(4 × 3)\n= 4/12 + 3/12\n= 7/12\n5/6 − 1/4 = 10/12 − 3/12 = 7/12",
          "meaning": "Mỗi phân số được đổi tên với mẫu số chung là 12. Sau đó, chỉ có tử số được cộng hoặc trừ.",
          "example": "Đối với 1/3 + 1/4, bội chung nhỏ nhất của 3 và 4 là 12. Bốn phần mười hai cộng với ba phần mười hai là bảy phần mười hai."
        },
        "quickGo": {
          "prompt": "Tính 1/2 + 1/5.",
          "choices": [
            {
              "text": "7/10",
              "correct": true,
              "why": "Viết lại 1/2 thành 5/10 và 1/5 thành 2/10. Khi đó 5/10 + 2/10 = 7/10."
            },
            {
              "text": "2/7",
              "correct": false,
              "why": "Điều này thêm các tử số và mẫu số. Các mẫu số phải được thực hiện giống nhau trước tiên."
            },
            {
              "text": "3/10",
              "correct": false,
              "why": "Điều này chuyển đổi 1/5 thành 2/10 nhưng để lại 1/2 là một phần mười. Một nửa là năm phần mười."
            },
            {
              "text": "1/7",
              "correct": false,
              "why": "Đây không phải là tổng của hai phân số. Sử dụng phần mười: 5/10 + 2/10 = 7/10."
            }
          ],
          "why": "Viết lại 1/2 thành 5/10 và 1/5 thành 2/10. Khi đó 5/10 + 2/10 = 7/10."
        }
      },
      {
        "heading": "Phương tiện nhân của. Chia có nghĩa là có bao nhiêu phù hợp.",
        "paragraphs": [
          "Nhân các phân số tìm được một phần của một phần. Hai phần ba của ba phần năm được tìm thấy bằng cách nhân các tử số và nhân các mẫu số: (2 × 3)/(3 × 5) = 6/15 = 2/5. Khi cả hai phân số đều là phân số nhỏ hơn 1 dưới 1 thì tích nhỏ hơn một trong hai thừa số. Thừa số lớn hơn 1 có thể làm cho tích lớn hơn, như 3/2 × 8/3 = 4.",
          "Phép chia hỏi có bao nhiêu số chia nằm trong số bị chia. Hai phần ba chia cho một phần sáu hỏi có bao nhiêu phần sáu vừa với hai phần ba. Vì hai phần ba là bốn phần sáu nên câu trả lời là 4. Chia cho một phân số cũng giống như nhân với phân số nghịch đảo của nó: lật phân số thứ hai và nhân. Số chia nhỏ hơn 1, do đó thương lớn hơn số bị chia, như kết quả dự đoán phù hợp."
        ],
        "keyTerms": [
          "nghịch đảo",
          "phân số nhỏ hơn 1",
          "số bị chia"
        ],
        "question": "2/3 × 3/5 ở dạng đơn giản nhất là gì?",
        "choices": [
          {
            "text": "2/5",
            "correct": true,
            "why": "Nhân tử số và mẫu số: (2 × 3)/(3 × 5) = 6/15, rút ​​gọn thành 2/5."
          },
          {
            "text": "5/8",
            "correct": false,
            "why": "Điều này thêm tử số và mẫu số thay vì nhân chúng."
          },
          {
            "text": "6/8",
            "correct": false,
            "why": "Tử số 6 đúng nhưng mẫu số phải là 3 × 5 = 15 chứ không phải 3 + 5 = 8."
          },
          {
            "text": "2/15",
            "correct": false,
            "why": "Điều này nhân các tử số sai. Hai lần ba là sáu, vậy tích là 6/15 = 2/5."
          }
        ],
        "why": "Nhân thẳng để được 6/15, sau đó chia trên và dưới cho 3 để được 2/5.",
        "rule": "Nhân thẳng các phân số để tìm một phần của một phần và chia cho một phân số bằng cách nhân với phân số nghịch đảo của nó.",
        "formula": {
          "notation": "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15 = 2/5\n2/3 1/6 = 2/3 × 6/1 = 12/3 = 4\n3/2 × 8/3 = 24/6 = 4",
          "meaning": "Phép nhân nhân số lượng và kích thước. Phép chia nhân với nghịch đảo của số chia vì nó đếm xem có bao nhiêu ước số phù hợp.",
          "example": "Ba nửa nhân tám phần ba là bốn, lớn hơn tám phần ba. Một yếu tố trên một có nhiều hơn một bản sao."
        },
        "quickGo": {
          "prompt": "Tính 3/4 1/8.",
          "choices": [
            {
              "text": "6",
              "correct": true,
              "why": "Ba phần tư là sáu phần tám, vậy sáu phần tám nằm gọn trong ba phần tư. Ngoài ra 3/4 × 8/1 = 24/4 = 6."
            },
            {
              "text": "3/32",
              "correct": false,
              "why": "Điều này nhân 3/4 với 1/8 thay vì chia. Chia cho 1/8 sử dụng nghịch đảo 8/1."
            },
            {
              "text": "1/6",
              "correct": false,
              "why": "Điều này làm đảo ngược số bị chia thay vì số chia. Giữ 3/4 và nhân với 8/1."
            },
            {
              "text": "2",
              "correct": false,
              "why": "Kiểm tra xem có phù hợp không: ba phần tư là sáu phần tám, không phải hai phần tám."
            }
          ],
          "why": "Ba phần tư là sáu phần tám, vậy sáu phần tám nằm gọn trong ba phần tư. Ngoài ra 3/4 × 8/1 = 24/4 = 6."
        }
      },
      {
        "heading": "Hỗn số và phân số không đúng tên có cùng số lượng",
        "paragraphs": [
          "Một hỗn số như 2 3/4 là hai số nguyên cộng với ba phần tư. Mỗi số nguyên là 4/4, vậy hai số nguyên là 8/4. Cộng 3/4 sẽ được phân số lớn hơn 1 là 11/4. Để chuyển đổi bất kỳ hỗn số nào, hãy nhân toàn bộ số với mẫu số và cộng tử số, giữ nguyên mẫu số.",
          "Chỉ cộng, trừ, nhân hoặc chia sau khi thay đổi hỗn số thành phân số lớn hơn 1. Phép nhân không được phép nhân toàn bộ phần và phần phân số riêng biệt: 1 1/2 × 2 2/3 là 3/2 × 8/3 = 24/6 = 4, không phải 2 1/3. Sau khi tính toán, chỉ chuyển về hỗn số nếu câu hỏi yêu cầu một số."
        ],
        "keyTerms": [
          "hỗn số",
          "phân số lớn hơn 1"
        ],
        "question": "2 3/4 là phân số lớn hơn 1 là bao nhiêu?",
        "choices": [
          {
            "text": "11/4",
            "correct": true,
            "why": "Hai số nguyên bằng 8/4, cộng 3/4 bằng 11/4."
          },
          {
            "text": "23/4",
            "correct": false,
            "why": "Điều này viết các chữ số 2 và 3 cạnh nhau. Toàn bộ số 2 phải được nhân với 4 trước tiên."
          },
          {
            "text": "5/4",
            "correct": false,
            "why": "Phép này cộng 2 + 3 cho tử số nhưng để lại mẫu số 4. Mỗi số nguyên bằng 4/4, vậy hai số nguyên đóng góp 8/4."
          },
          {
            "text": "9/4",
            "correct": false,
            "why": "Đây là 2 1/4. Hai số nguyên đóng góp 8/4, và còn 3 phần tư nữa, cho 11/4."
          }
        ],
        "why": "Hai phần tư cộng lại thành tám phần tư, và cộng thêm ba phần tư nữa thành mười một phần tư.",
        "rule": "Hỗn số là một số nguyên cộng với một phân số; chuyển đổi nó thành một phân số lớn hơn 1 trước khi tính toán.",
        "formula": {
          "notation": "2 3/4 = (2 × 4 + 3)/4 = 11/4\n3 1/3 + 2 1/2 = 10/3 + 5/2 = 20/6 + 15/6 = 35/6 = 5 5/6\n1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
          "meaning": "Nhân toàn bộ số với mẫu số rồi cộng tử số. Sau đó sử dụng các phân số lớn hơn 1 để tính toán.",
          "example": "Đối với 3 1/3 + 2 1/2, đổi thành 10/3 và 5/2, sau đó thành 20/6 và 15/6. Tổng là 35/6, ​​tức là 5 5/6."
        },
        "quickGo": {
          "prompt": "Tính 2 1/4 × 1 1/3.",
          "choices": [
            {
              "text": "3",
              "correct": true,
              "why": "Đổi sang phân số không đúng: 9/4 × 4/3 = 36/12 = 3."
            },
            {
              "text": "2 1/12",
              "correct": false,
              "why": "Điều này nhân toàn bộ phần và phần phân số riêng biệt. Hỗn số là một số và phải được chuyển đổi trước tiên."
            },
            {
              "text": "9/4",
              "correct": false,
              "why": "Đây chỉ là phần không chính xác đầu tiên. Cả hai yếu tố phải được nhân lên."
            },
            {
              "text": "4",
              "correct": false,
              "why": "Kiểm tra số học: 9/4 × 4/3 = 36/12 = 3, không phải 4."
            }
          ],
          "why": "Đổi sang phân số không đúng: 9/4 × 4/3 = 36/12 = 3."
        }
      }
    ]
  },
  "factors-primes": {
    "hook": "Một người thợ xếp có 36 ô vuông và muốn có một hình chữ nhật không có khoảng trống. Cô ấy có thể tạo 1 hàng 36, 2 hàng 18, 3 hàng 12, 4 hàng 9 hoặc 6 hàng 6. 36 ô giống nhau sẽ tạo ra các hình chữ nhật khác nhau và mỗi ô là một cặp nhân tố.",
    "why": "Thừa số và bội số là hai hướng của một phép nhân: 6 × 6 = 36 biến 6 thành ước của 36 và 36 thành bội của 6. Phép phân tích thành thừa số nguyên tố chia một số thành các khối cơ bản của nó. Khi đó, ước chung cao nhất và bội chung nhỏ nhất đến từ các số nguyên tố chung và lũy thừa cao nhất, và cách diễn đạt của một bài toán sẽ cho bạn biết cái nào được yêu cầu.",
    "summary": [
      "Bạn có thể phân biệt một thừa số từ bội số không?",
      "Bạn có thể cho biết một số là số nguyên tố hay hợp số không?",
      "Bạn có thể xây dựng cây nhân tố và viết kết quả bằng ký hiệu chỉ số không?",
      "Bạn có thể tìm được ƯCLN và BCNN từ việc phân tích thừa số nguyên tố không?",
      "Bạn có thể sử dụng cách diễn đạt của một bài toán để lựa chọn giữa ƯCLN và BCNN không?"
    ],
    "sections": [
      {
        "heading": "Một thừa số chia, một bội số được tạo thành bằng cách nhân",
        "paragraphs": [
          "Ước của một số nguyên chia nó một cách chính xác không có số dư. Các ước của 36 là 1, 2, 3, 4, 6, 9, 12, 18 và 36. Chúng tạo thành các cặp thừa số như 4 × 9 = 36. Bội của 6 là 6 lần một số nguyên: 6, 12, 18, 24, 30, v.v. Vậy 9 là ước của 36 và 36 là bội của 9.",
          "Một số nguyên tố có đúng hai ước số khác nhau là 1 và chính nó. Các số nguyên tố bắt đầu là 2, 3, 5, 7, 11 và 13. Số 1 chỉ có một thừa số nên không phải là số nguyên tố. Một hợp số có nhiều hơn hai ước số, chẳng hạn như 4 = 2 × 2 hoặc 9 = 3 × 3. Số 2 là số nguyên tố chẵn duy nhất vì mọi số chẵn khác đều chia hết cho 2."
        ],
        "keyTerms": [
          "ước",
          "bội",
          "số nguyên tố",
          "hợp số"
        ],
        "question": "Tuyên bố nào là đúng?",
        "choices": [
          {
            "text": "9 là ước của 36 và 36 là bội của 9",
            "correct": true,
            "why": "9 × 4 = 36, vậy 9 chia hết cho 36 và 36 là 9 nhân một số nguyên."
          },
          {
            "text": "9 là bội của 36",
            "correct": false,
            "why": "Bội của 36 ít nhất là 36. Chín nhỏ hơn nên không thể là bội số dương của 36."
          },
          {
            "text": "36 là ước của 9",
            "correct": false,
            "why": "36 lớn hơn 9 và không chia hết chính xác. Liên kết chạy theo cách khác."
          },
          {
            "text": "9 vừa là thừa số vừa là bội của 36",
            "correct": false,
            "why": "9 là ước của 36, ​​nhưng không phải là bội số. Một số chỉ là bội của 36 nếu nó gấp 36 lần một số nguyên."
          }
        ],
        "why": "9 chia chính xác cho 36, biến 9 thành ước của 36 và 36 là bội của 9.",
        "rule": "Một thừa số chia chính xác một số, bội số là số nhân với một số nguyên và một số nguyên tố có đúng hai thừa số khác nhau.",
        "formula": {
          "notation": "9 × 4 = 36\n9 là ước của 36\n36 là bội của 9\n36: 1×36, 2×18, 3×12, 4×9, 6×6\nsố nguyên tố: 2, 3, 5, 7, 11, 13,...",
          "meaning": "Mỗi phép nhân liên kết một cặp thừa số với một bội số. Một số nguyên tố không có cặp thừa số nào ngoài 1 và chính nó.",
          "example": "Các cặp thừa số 36 dừng ở 6 × 6 vì thừa số tiếp theo sẽ lặp lại một cặp. Số 1 không phải là số nguyên tố, trong khi số 2 là số nguyên tố chẵn duy nhất."
        },
        "quickGo": {
          "prompt": "Số nào là số nguyên tố?",
          "choices": [
            {
              "text": "7",
              "correct": true,
              "why": "Các thừa số dương duy nhất của 7 là 1 và 7, nên nó có đúng hai thừa số và là số nguyên tố."
            },
            {
              "text": "9",
              "correct": false,
              "why": "9 = 3 × 3 có thừa số thứ ba là 3 nên nó là hợp số."
            },
            {
              "text": "1",
              "correct": false,
              "why": "1 chỉ có một ước duy nhất là chính nó. Một số nguyên tố cần chính xác hai yếu tố khác nhau."
            },
            {
              "text": "15",
              "correct": false,
              "why": "15 = 3 × 5 có thừa số 3 và 5 cộng với 1 và 15 nên nó là hợp số."
            }
          ],
          "why": "Các thừa số dương duy nhất của 7 là 1 và 7, nên nó có đúng hai thừa số và là số nguyên tố."
        }
      },
      {
        "heading": "Phân tích ra thừa số nguyên tố chia một số thành số nguyên tố",
        "paragraphs": [
          "Cây thừa số chia một số thành các cặp thừa số cho đến khi mọi nhánh đều kết thúc bằng một số nguyên tố. Đối với 36, chia thành 4 × 9, sau đó 4 thành 2 × 2 và 9 thành 3 × 3. Các lá nguyên tố là 2, 2, 3 và 3, do đó phân tích ra thừa số nguyên tố là 2 × 2 × 3 × 3. Phép chia đầu tiên khác nhau sẽ cho cùng một số nguyên tố theo thứ tự khác.",
          "Kí hiệu lũy thừa đếm các yếu tố lặp lại. Vậy 2 × 2 × 3 × 3 = 2 × 3 ×. Việc phân tích nhân tử chỉ kết thúc khi mọi thừa số đều là số nguyên tố; 2 × 2 × 9 chưa kết thúc vì 9 là hợp số. Phân tích ra thừa số nguyên tố duy nhất có nghĩa là mọi số nguyên trên 1 đều có chính xác một tích các số nguyên tố, ngoài thứ tự, điều này làm cho cây nhân tử trở thành một công cụ đáng tin cậy."
        ],
        "keyTerms": [
          "phân tích ra thừa số nguyên tố",
          "cây thừa số",
          "kí hiệu lũy thừa"
        ],
        "question": "36 là tích của thừa số nguyên tố bằng bao nhiêu?",
        "choices": [
          {
            "text": "2×3×2",
            "correct": true,
            "why": "Các lá nguyên tố là 2, 2, 3 và 3 nên 36 = 2 × 2 × 3 × 3 = 2² × 3²."
          },
          {
            "text": "4 × 9",
            "correct": false,
            "why": "Đây là cặp thừa số 36, nhưng cả 4 và 9 đều là hợp số. Tiếp tục chia cho đến khi mọi thừa số đều là số nguyên tố."
          },
          {
            "text": "2 × 18",
            "correct": false,
            "why": "Điều này có 18 là một yếu tố tổng hợp. Chia nó thành 2 × 3 × 3."
          },
          {
            "text": "2 × 3 × 6",
            "correct": false,
            "why": "Số này vẫn chứa 6 = 2 × 3, là hợp số. Sản phẩm hoàn thiện có bốn yếu tố chính."
          }
        ],
        "why": "Việc tách 36 hoàn toàn sẽ cho hai số 2 và hai số 3, được viết bằng ký hiệu chỉ số là 2² × 3².",
        "rule": "Phân tích ra thừa số nguyên tố chia một số thành số nguyên tố và ký hiệu chỉ số ghi lại các thừa số nguyên tố lặp lại.",
        "formula": {
          "notation": "36 = 4 × 9\n4 = 2 × 2, 9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2 2 × 3 2\n60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5",
          "meaning": "Tiếp tục tách các nhánh ghép cho đến khi tất cả các lá đều nguyên tố. Các số nguyên tố giống hệt nhau lặp đi lặp lại được thu thập bằng một chỉ mục.",
          "example": "Đối với 60, chia thành 6 × 10, thì 6 = 2 × 3 và 10 = 2 × 5. Các số nguyên tố là 2, 2, 3 và 5, cho kết quả 2² × 3 × 5."
        },
        "quickGo": {
          "prompt": "Viết 72 dưới dạng tích các thừa số nguyên tố ở dạng chỉ số.",
          "choices": [
            {
              "text": "2³ × 3²",
              "correct": true,
              "why": "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."
            },
            {
              "text": "8 × 9",
              "correct": false,
              "why": "Cả 8 và 9 đều là hợp số. Một thừa số nguyên tố có thể chỉ chứa các thừa số nguyên tố."
            },
            {
              "text": "2×3³",
              "correct": false,
              "why": "Số này bằng 4 × 27 = 108. Các lũy thừa phải là 2³ và 3² để có 72."
            },
            {
              "text": "2 × 36",
              "correct": false,
              "why": "36 là hợp số và phải được chia thành 2 × 2 × 3 × 3."
            }
          ],
          "why": "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."
        }
      },
      {
        "heading": "ƯCLN lấy số nguyên tố chung, BCNN lấy lũy thừa cao nhất",
        "paragraphs": [
          "Viết cả hai số dưới dạng phân tích ra thừa số nguyên tố. Với 24 = 2³ × 3 và 36 = 2² × 3², ước chung lớn nhất (ƯCLN) là số lớn nhất chia hết cả hai. Ước chung chỉ có thể dùng các thừa số nguyên tố có trong cả hai danh sách, và không được nhiều bản sao hơn lũy thừa nhỏ hơn, nên ƯCLN = 2² × 3 = 12.",
          "Bội chung nhỏ nhất (BCNN) là số nhỏ nhất mà cả 24 và 36 đều chia thành. Cần có đủ số nguyên tố để tạo nên mỗi số, vì vậy hãy lấy mọi số nguyên tố có lũy thừa cao nhất: BCNN = 2³ × 3² = 72. Đối với hai số, ƯCLN × BCNN bằng tích của các số, điều này mang lại một phép kiểm tra hữu ích: 12 × 72 = 864 = 24 × 36."
        ],
        "keyTerms": [
          "ước chung lớn nhất",
          "bội chung nhỏ nhất",
          "phân tích ra thừa số nguyên tố"
        ],
        "question": "Ước chung lớn nhất của 24 và 36 là bao nhiêu?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "24 = 2³ × 3 và 36 = 22 × 3 2. Các số nguyên tố chung có lũy thừa thấp hơn cho 22 × 3 = 12."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Sáu là ước chung nhưng không phải là hệ số cao nhất. Mười hai cũng chia cả hai số."
          },
          {
            "text": "72",
            "correct": false,
            "why": "72 là bội chung nhỏ nhất, không phải là ước chung. Nó lớn hơn cả hai số."
          },
          {
            "text": "864",
            "correct": false,
            "why": "Đây là tích 24 × 36. Ước chung phải chia cả hai số một cách chính xác và không lớn hơn số nhỏ hơn."
          }
        ],
        "why": "Các số nguyên tố chung là 2² và 3, và tích của chúng là 12.",
        "rule": "Ước chung cao nhất sử dụng các số nguyên tố chung có lũy thừa thấp hơn và bội chung thấp nhất sử dụng mọi số nguyên tố có lũy thừa cao nhất.",
        "formula": {
          "notation": "24 = 2³ × 3\n36 = 2 × 3\nƯCLN = 2² × 3 = 12\nBCNN = 2³ × 3² = 72\nkiểm tra: 12 × 72 = 864 = 24 × 36",
          "meaning": "Các yếu tố được chia sẻ lấy sức mạnh giá trị nhỏ nhất của mỗi số nguyên tố được chia sẻ. Bội chung chiếm lũy thừa tối đa của mọi số nguyên tố hiện tại.",
          "example": "Với 18 = 2 × 3² và 30 = 2 × 3 × 5, ƯCLN là 2 × 3 = 6 và BCNN là 2 × 3² × 5 = 90."
        },
        "quickGo": {
          "prompt": "Tìm bội chung nhỏ nhất của 12 và 18.",
          "choices": [
            {
              "text": "36",
              "correct": true,
              "why": "12 = 22 × 3 và 18 = 2 × 3 2. Lấy lũy thừa cao nhất sẽ có 2 2 × 3 2 = 36."
            },
            {
              "text": "6",
              "correct": false,
              "why": "Sáu là ước chung cao nhất, không phải bội chung nhỏ nhất."
            },
            {
              "text": "216",
              "correct": false,
              "why": "Đây là tích 12 × 18. Đây là bội chung nhưng không phải là bội số thấp nhất."
            },
            {
              "text": "54",
              "correct": false,
              "why": "54 là bội của 18 nhưng không phải của 12 nên nó không phải là bội chung."
            }
          ],
          "why": "12 = 22 × 3 và 18 = 2 × 3 2. Lấy lũy thừa cao nhất sẽ có 2 2 × 3 2 = 36."
        }
      },
      {
        "heading": "Ngữ cảnh cho biết câu hỏi nhân tố hoặc câu hỏi nhiều yếu tố",
        "paragraphs": [
          "Cách diễn đạt của một vấn đề sẽ cho bạn biết nên sử dụng ƯCLN hay BCNN. Chia hai lượng thành các gói hoặc nhóm giống hệt nhau mà không còn lại gì sẽ yêu cầu một ước chung; tín hiệu lớn nhất hoặc lớn nhất ước chung cao nhất, ƯCLN. Các sự kiện lặp lại ở những khoảng thời gian khác nhau và gặp lại nhau lần đầu tiên sẽ yêu cầu một bội chung; tiếp theo hoặc thấp nhất báo hiệu bội chung nhỏ nhất, BCNN.",
          "Luôn kiểm tra câu trả lời theo ý nghĩa. ƯCLN phải chia cả hai số và không lớn hơn một trong hai. BCNN phải là bội của cả hai và ít nhất phải lớn bằng cả hai. Một ước chung không phải là cao nhất hoặc bội chung không phải là thấp nhất sẽ trả lời một câu hỏi yếu hơn và chưa kết thúc."
        ],
        "keyTerms": [
          "ƯCLN",
          "BCNN",
          "ước chung",
          "bội chung"
        ],
        "question": "Hai tiếng chuông cùng vang vào lúc 09:00. Một chiếc đổ chuông cứ sau 18 phút và chiếc còn lại cứ sau 24 phút. Lần tiếp theo họ gọi điện cho nhau là khi nào?",
        "choices": [
          {
            "text": "10:12",
            "correct": true,
            "why": "Cuộc họp tiếp theo diễn ra tại BCNN(18, 24) = 72 phút sau 09:00 tức là 10:12."
          },
          {
            "text": "10:00",
            "correct": false,
            "why": "Đây là 60 phút sau 09:00, không phải là bội của 18 hay 24 phút."
          },
          {
            "text": "09:42",
            "correct": false,
            "why": "Đây là 42 phút sau 09:00, không phải là bội chung của 18 và 24."
          },
          {
            "text": "10:24",
            "correct": false,
            "why": "Đây là 84 phút sau 09:00. bội chung nhỏ nhất là 72 phút nên hai người gặp nhau sớm hơn."
          }
        ],
        "why": "Lần tiếp theo, các chuông gặp nhau sau bội chung thấp nhất của 18 và 24, tức là 72 phút.",
        "rule": "Các gói giống nhau yêu cầu ƯCLN, trong khi lặp lại các sự kiện trùng khớp tiếp theo sẽ yêu cầu BCNN và câu trả lời phải đáp ứng điều kiện mạnh nhất.",
        "formula": {
          "notation": "18 = 2 × 3²\n24 = 2³ × 3\nBCNN = 2³ × 3² = 72 phút\n09:00 + 72 phút = 10:12",
          "meaning": "Thời gian họp phải là bội của cả hai khoảng thời gian. Bội chung thấp nhất cho cuộc gặp đầu tiên sau khi bắt đầu.",
          "example": "Cho 24 thước kẻ và 36 cây bút chì đóng thành từng gói giống nhau, số lớn nhất trong mỗi gói là ƯCLN(24, 36) = 12, được 2 gói thước kẻ và 3 gói bút chì."
        },
        "quickGo": {
          "prompt": "Một giáo viên có 40 quầy màu đỏ và 60 quầy màu xanh và làm những gói giống nhau, sử dụng một màu cho mỗi gói. Số lượng quầy lớn nhất trong mỗi gói là bao nhiêu?",
          "choices": [
            {
              "text": "20",
              "correct": true,
              "why": "Kích thước gói lớn nhất phải chia cả 40 và 60. ƯCLN(40, 60) = 20."
            },
            {
              "text": "10",
              "correct": false,
              "why": "Mười là ước chung nhưng không phải là ước lớn nhất. Hai mươi cũng chia cả hai số."
            },
            {
              "text": "120",
              "correct": false,
              "why": "120 là bội chung nhỏ nhất Kích thước gói phải chia cả hai số lượng, vì vậy nó không thể vượt quá 40."
            },
            {
              "text": "2.400",
              "correct": false,
              "why": "Đây là tích 40×60. Một ước chung phải chia cả hai số đếm một cách chính xác và đủ nhỏ cho mỗi gói."
            }
          ],
          "why": "Kích thước gói lớn nhất phải chia cả 40 và 60. ƯCLN(40, 60) = 20."
        }
      }
    ]
  }
};
