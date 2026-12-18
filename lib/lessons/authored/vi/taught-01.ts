import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_01: Record<string, TaughtLesson> = {
  "place-value": {
    "hook": "Người bán hàng đọc bảng giá là bốn mươi lăm chứ không phải bốn và năm. Hai chữ số có hình dạng giống như chỉ riêng chữ số 4 và 5. Vị trí của họ tạo ra sự khác biệt gì?",
    "why": "Một số viết không phải là một danh sách các chữ số. Mỗi cột có giá trị cố định riêng và chữ số trong đó cho biết cột đó có bao nhiêu giá trị. Quy tắc này cho phép mười ký hiệu viết mỗi số và giải thích tại sao việc nhớ số thập phân và số so sánh đều có tác dụng.",
    "summary": [
      "Bạn có thể đặt tên giá trị của bất kỳ chữ số nào trong cột của nó không?",
      "Bạn có thể giải thích tại sao di chuyển một cột sang trái sẽ nhân một giá trị với mười không?",
      "Bạn có thể sử dụng số 0 làm phần giữ chỗ và so sánh các số theo từng cột không?"
    ],
    "sections": [
      {
        "heading": "Mỗi cột có giá trị riêng",
        "paragraphs": [
          "Mỗi chữ số trong một số là viết tắt của số lượng của cột đó. Trong 4.782, số 4 có nghĩa là bốn nghìn, số 7 có nghĩa là bảy trăm, số 8 có nghĩa là tám chục và số 2 có nghĩa là hai đơn vị. Cộng những lượng đó lại và bạn sẽ có được con số đó. Di chuyển một chữ số sang cột khác sẽ thay đổi giá trị của nó.",
          "Tách số là chia số đó thành các số lượng của cột đó. Ví dụ: 4.782 = 4.000 + 700 + 80 + 2. Đọc to từng cột trước khi nói số nguyên để giá trị vị trí của mỗi chữ số vẫn rõ ràng."
        ],
        "keyTerms": [
          "giá trị vị trí",
          "tách số",
          "chữ số",
          "cột"
        ],
        "question": "Trong số 4.782, số 7 có giá trị bao nhiêu?",
        "choices": [
          {
            "text": "700",
            "correct": true,
            "why": "Số 7 nằm ở cột hàng trăm nên nó đếm được bảy trăm."
          },
          {
            "text": "7",
            "correct": false,
            "why": "Bảy chính là chữ số. Cột của nó làm cho nó có giá trị bảy trăm."
          },
          {
            "text": "70",
            "correct": false,
            "why": "Đó là cột hàng chục, nơi có số 8. Số 7 là một cột xa hơn bên trái."
          },
          {
            "text": "7.000",
            "correct": false,
            "why": "Đó là cột hàng nghìn, nơi có số 4."
          }
        ],
        "why": "Giá trị của một chữ số xuất phát từ cột của nó. Tám là hàng chục, bảy là hàng trăm, bốn là hàng nghìn.",
        "rule": "Giá trị của một chữ số là chữ số của nó nhân với giá trị của cột của nó.",
        "formula": {
          "notation": "4.782 = 4.000 + 700 + 80 + 2\n605 = 600 + 5\n4 nghìn, 7 trăm, 8 chục, 2 đơn vị",
          "meaning": "Dạng khai triển ghi giá trị của mỗi cột. Cột 0 không thêm gì vào tổng, nhưng nó vẫn giữ vị trí của nó trong số được viết.",
          "example": "Trong 4.782 chữ số 7 có giá trị 700 vì nó nằm ở vị trí thứ ba từ bên phải, trong cột hàng trăm."
        },
        "quickGo": {
          "prompt": "Trong 2.940, số 9 có giá trị bao nhiêu?",
          "choices": [
            {
              "text": "900",
              "correct": true,
              "why": "Số 9 nằm ở cột hàng trăm nên giá trị của nó là chín trăm."
            },
            {
              "text": "90",
              "correct": false,
              "why": "Đó sẽ là cột hàng chục, nơi có số 4."
            },
            {
              "text": "9",
              "correct": false,
              "why": "Chữ số 9 nằm cách ba cột tính từ bên phải nên nó có giá trị lớn hơn chín cột rất nhiều."
            },
            {
              "text": "9.000",
              "correct": false,
              "why": "Đó là cột hàng nghìn, nơi có số 2."
            }
          ],
          "why": "Số 9 nằm ở cột hàng trăm nên giá trị của nó là chín trăm."
        }
      },
      {
        "heading": "Mỗi cột là mười cột bên phải",
        "paragraphs": [
          "Mỗi cột có giá trị gấp mười lần cột bên phải nó. Mười đơn vị là một chục, mười chục là một trăm, mười trăm là một nghìn. Di chuyển một chữ số sang trái một cột sẽ nhân giá trị của nó với 10. Di chuyển một cột sang phải sẽ chia giá trị của nó cho 10.",
          "Quy luật tiếp tục ở bên phải dấu thập phân. Cột đầu tiên sau dấu thập phân đếm phần mười, cột tiếp theo đếm phần trăm và mỗi cột là một phần mười của cột bên trái. Dấu thập phân đánh dấu nơi cột đơn vị dừng lại. Nó không phải là một bức tường giữa hai con số riêng biệt."
        ],
        "keyTerms": [
          "phần mười",
          "phần trăm",
          "dấu thập phân",
          "cột"
        ],
        "question": "Một trăm bằng bao nhiêu chục?",
        "choices": [
          {
            "text": "10",
            "correct": true,
            "why": "Một trăm là mười nhóm mười đơn vị, nên mười chục là một trăm."
          },
          {
            "text": "100",
            "correct": false,
            "why": "Đây là số đơn vị trong một trăm chứ không phải số hàng chục."
          },
          {
            "text": "1",
            "correct": false,
            "why": "Một mười chỉ là 10. Một trăm chứa mười chục."
          },
          {
            "text": "1.000",
            "correct": false,
            "why": "Một nghìn là mười trăm, tức là một trăm chục."
          }
        ],
        "why": "Mỗi cột bằng mười cột bên phải nên một trăm là mười chục.",
        "rule": "Di chuyển một cột sang trái sẽ nhân giá trị của một chữ số với mười và di chuyển một cột sang phải sẽ chia giá trị đó cho mười.",
        "formula": {
          "notation": "1 trăm = 10 chục = 100 đơn vị\n3,5 = 3 đơn vị + 5 phần mười = 3,50\n7,04 = 7 đơn vị + 0 phần mười + 4 phần trăm",
          "meaning": "Giá trị theo vị trí tiếp tục ở bên phải dấu thập phân: phần mười rồi phần trăm. Số 0 ở cuối không có giá trị gì.",
          "example": "Số 5 trong 3,5 tính bằng năm phần mười, vì nó nằm ở cột đầu tiên sau dấu thập phân."
        },
        "quickGo": {
          "prompt": "Giá trị của số 6 trong 1.268 là bao nhiêu?",
          "choices": [
            {
              "text": "6 phần trăm",
              "correct": true,
              "why": "Số 6 nằm ở cột thứ hai sau dấu thập phân nên nó đếm được sáu phần trăm hay 0,06."
            },
            {
              "text": "6 phần mười",
              "correct": false,
              "why": "Cột thứ mười là vị trí đầu tiên sau dấu thập phân và giữ vị trí thứ 2."
            },
            {
              "text": "6 cái",
              "correct": false,
              "why": "Cột hàng đơn vị ở bên trái dấu thập phân và chứa số 1."
            },
            {
              "text": "6 phần nghìn",
              "correct": false,
              "why": "Cột phần nghìn ở xa hơn bên phải một vị trí và chứa số 8."
            }
          ],
          "why": "Số 6 nằm ở cột thứ hai sau dấu thập phân nên nó đếm được sáu phần trăm hay 0,06."
        }
      },
      {
        "heading": "Số 0 giữ một cột mở",
        "paragraphs": [
          "Chữ số 0 ở giữa một số giữ các chữ số khác ở đúng cột của chúng. Nó là một phần giữ chỗ, không phải một lượng. Trong 3.040, số 0 giữ cột hàng trăm mở. Loại bỏ nó và mọi chữ số ở bên trái của nó sẽ dịch chuyển sang phải: 3.040 trở thành 340, một con số rất khác.",
          "Đừng quyết định số nào lớn hơn bằng cách đếm các chữ số. Tìm cột ngoài cùng bên trái nơi các số khác nhau và so sánh ở đó. Cột đó có giá trị hơn tất cả các cột bên phải của nó cộng lại. Chỉ khi các chữ số khớp nhau thì bạn mới di chuyển sang phải một cột."
        ],
        "keyTerms": [
          "giữ chỗ",
          "cột",
          "chữ số"
        ],
        "question": "Số nào là ba nghìn bốn mươi?",
        "choices": [
          {
            "text": "3.040",
            "correct": true,
            "why": "Số 3 ở hàng nghìn, số 0 giữ cột hàng trăm và số 4 ở hàng chục."
          },
          {
            "text": "340",
            "correct": false,
            "why": "Số này không có cột hàng nghìn. Các chữ số dịch chuyển sang phải khi số 0 bị xóa."
          },
          {
            "text": "3.004",
            "correct": false,
            "why": "Ở đây số 0 ở dạng hàng chục và số 4 ở dạng đơn vị, đọc là ba nghìn lẻ bốn."
          },
          {
            "text": "30.040",
            "correct": false,
            "why": "Số này có 3 phần mười nghìn, tức là ba mươi nghìn bốn mươi."
          }
        ],
        "why": "Số 0 ở cột hàng trăm giữ nguyên số 3 ở hàng nghìn và số 4 ở hàng chục.",
        "rule": "Số 0 giữ một cột mở và cột ngoài cùng bên trái khác nhau sẽ quyết định số nào lớn hơn.",
        "formula": {
          "notation": "3.040 = 3.000 + 40\n3.400 = 3.000 + 400\nvậy 3.040 < 3.400\n4.099 < 4.100 (hàng trăm: 0 < 1)",
          "meaning": "Dạng mở rộng cho thấy số 0 giữ cột hàng trăm như thế nào. So sánh từ bên trái tìm ra sự khác biệt đầu tiên quyết định.",
          "example": "Cả 4.099 và 4.100 đều có bốn nghìn. Cột hàng trăm có 0 trên 1, vì vậy 4.100 lớn hơn."
        },
        "quickGo": {
          "prompt": "Cái nào lớn hơn: 5.099 hay 5.100?",
          "choices": [
            {
              "text": "5.100",
              "correct": true,
              "why": "Hàng nghìn trùng khớp. Trong cột hàng trăm, 1 lớn hơn 0 nên 5.100 lớn hơn."
            },
            {
              "text": "5.099",
              "correct": false,
              "why": "Số 99 trông có vẻ lớn nhưng đó là số hàng chục và số một. Cột hàng trăm quyết định đầu tiên."
            },
            {
              "text": "Chúng bằng nhau",
              "correct": false,
              "why": "Chúng khác nhau 1. Cột hàng trăm là 0 trên 5.099 và 1 trên 5.100."
            },
            {
              "text": "Không thể xác định",
              "correct": false,
              "why": "So sánh các cột từ bên trái. Sự khác biệt đầu tiên là ở cột hàng trăm."
            }
          ],
          "why": "Hàng nghìn trùng khớp. Trong cột hàng trăm, 1 lớn hơn 0 nên 5.100 lớn hơn."
        }
      }
    ]
  },
  "multiplication": {
    "hook": "Một hội trường có mười bốn hàng hai mươi ba chiếc ghế. Không ai đếm từng chiếc ghế. Những chiếc ghế tạo thành một hình chữ nhật và hình chữ nhật có thể được cắt thành những mảnh dễ dàng: mười hàng hai mươi ba và bốn hàng hai mươi ba.",
    "why": "Phép nhân nối các nhóm bằng nhau. Việc chia một số theo giá trị vị trí sẽ cắt một tích cứng thành các tích dễ, sau đó cộng các phần lại. Giá trị vị trí cũng giải thích tại sao hàng chục của phép nhân dịch chuyển sang trái một cột và tại sao nhân với một số bên dưới một sẽ làm cho tích nhỏ hơn.",
    "summary": [
      "Bạn có thể mô tả phép nhân thành các nhóm bằng nhau và gọi tên các thừa số và tích không?",
      "Bạn có thể chia một số theo giá trị vị trí để nhân không?",
      "Bạn có thể giải thích tại sao tích riêng chục dịch chuyển sang trái một cột không?",
      "Bạn có thể dự đoán được tích lớn hơn hay nhỏ hơn trước khi tính toán không?"
    ],
    "sections": [
      {
        "heading": "Phép nhân nối các nhóm bằng nhau",
        "paragraphs": [
          "Phép nhân kết hợp các nhóm bằng nhau. Bốn nhóm ba tạo thành mười hai, cũng là 3 + 3 + 3 + 3. Một mảng hiển thị các nhóm giống nhau như hàng và cột, ví dụ bốn hàng gồm ba bộ đếm. Mỗi thừa số là một trong những số được nhân và tích là tổng số.",
          "Bảng cửu chương lưu trữ các tích này để chúng không cần phải xây dựng lại mỗi lần. Phép nhân có tính chất giao hoán: hoán đổi các thừa số sẽ khiến tích không thay đổi, do đó 4 × 3 và 3 × 4 đều bằng 12. Biết cả hai thứ tự sẽ nhân đôi số thực tế mà bạn có thể sử dụng."
        ],
        "keyTerms": [
          "thừa số",
          "tích",
          "mảng",
          "tính chất giao hoán"
        ],
        "question": "Một mâm có 4 hàng 3 cốc. Có bao nhiêu cốc?",
        "choices": [
          {
            "text": "12",
            "correct": true,
            "why": "Bốn nhóm ba người bằng nhau tạo thành 4 × 3 = 12 chiếc cốc."
          },
          {
            "text": "7",
            "correct": false,
            "why": "Bảy là 4 + 3, thêm một hàng vào một nhóm. Có bốn nhóm ba."
          },
          {
            "text": "4",
            "correct": false,
            "why": "Bốn là số hàng chứ không phải tổng số cốc."
          },
          {
            "text": "3",
            "correct": false,
            "why": "Ba là số cốc trong một hàng, không phải ở cả bốn hàng."
          }
        ],
        "why": "Bốn nhóm bằng nhau của ba nhân lên thành mười hai; cộng 4 + 3 sẽ trộn hai số sai.",
        "rule": "Phép nhân đếm một số nhóm bằng nhau và việc hoán đổi hai thừa số sẽ khiến kết quả không thay đổi.",
        "formula": {
          "notation": "4 nhóm 3\n4 × 3 = 3 + 3 + 3 + 3 = 12\nthừa số × thừa số = tích\n6 × 7 = 7 × 6 = 42",
          "meaning": "Một yếu tố đếm các nhóm và yếu tố kia đếm kích thước của mỗi nhóm. Tích là tổng thể.",
          "example": "Sáu hàng bảy chỗ tạo thành 42 chỗ. Bảy hàng sáu ghế cũng bằng 42, vì thứ tự của các thừa số không quan trọng."
        },
        "quickGo": {
          "prompt": "Biểu thức nào thể hiện 5 nhóm 6?",
          "choices": [
            {
              "text": "5 × 6",
              "correct": true,
              "why": "Năm nhóm bằng nhau với sáu nhóm trong mỗi nhóm là tích 5 × 6."
            },
            {
              "text": "5 + 6",
              "correct": false,
              "why": "Sự bổ sung tham gia một nhóm năm với một nhóm sáu. Câu hỏi này có năm nhóm sáu."
            },
            {
              "text": "6 − 5",
              "correct": false,
              "why": "Phép trừ tìm thấy sự khác biệt. Nó không tính các nhóm bằng nhau."
            },
            {
              "text": "6 5",
              "correct": false,
              "why": "Tách số chia sẻ hoặc nhóm một lượng. Năm nhóm sáu là một phép nhân."
            }
          ],
          "why": "Năm nhóm bằng nhau với sáu nhóm trong mỗi nhóm là tích 5 × 6."
        }
      },
      {
        "heading": "Chia theo giá trị vị trí",
        "paragraphs": [
          "Để nhân một số lớn hơn, hãy tách số nó theo giá trị vị trí và nhân mỗi phần với cùng một thừa số. Đối với 23 × 4, chia 23 thành 20 và 3. Khi đó 20 × 4 = 80 và 3 × 4 = 12, và 80 + 12 = 92. Tính chất phân phối chứng minh điều này: số nhân đạt tới mọi phần của số được nhân.",
          "Phương pháp lưới vẽ sự tách số giống như một hình chữ nhật được cắt thành hai khối. Phép nhân ngắn ghi nó vào cột. Khi 3 × 4 có kết quả là 12, viết 2 số một và ghi một số mười vào cột hàng chục. Việc nhớ là sự đổi mười đơn vị lấy một mười, vì vậy các cột giữ nguyên giá trị vị trí của chúng."
        ],
        "keyTerms": [
          "tách số",
          "tính chất phân phối",
          "phương pháp lưới",
          "nhớ"
        ],
        "question": "23 × 4 là gì?",
        "choices": [
          {
            "text": "92",
            "correct": true,
            "why": "Chia 23 thành 20 và 3. Khi đó 20 × 4 = 80 và 3 × 4 = 12, và 80 + 12 = 92."
          },
          {
            "text": "83",
            "correct": false,
            "why": "Điều này chỉ cộng 3 × 4 = 12 kém hoặc giảm hàng chục. Tích đầy đủ là 80 + 12 = 92."
          },
          {
            "text": "86",
            "correct": false,
            "why": "Điều này có vẻ như tăng gấp đôi. Nhân mỗi phần giá trị vị trí với 4: 80 + 12 = 92."
          },
          {
            "text": "812",
            "correct": false,
            "why": "Điều này viết các tích riêng cạnh nhau mà không cần thêm chúng: 80 và 12 không thể nằm trong các cột riêng biệt như vậy."
          }
        ],
        "why": "Tách số 23 thành 20 và 3, nhân cả hai phần với 4, sau đó cộng các tích riêng.",
        "rule": "Để nhân theo giá trị theo vị trí, hãy chia số thành các phần cột, nhân mỗi phần với cùng một thừa số và cộng kết quả.",
        "formula": {
          "notation": "23 × 4 = (20 + 3) × 4\n= 20×4 + 3×4\n= 80 + 12\n= 92\n34 × 6 = 30 × 6 + 4 × 6 = 180 + 24 = 204",
          "meaning": "Tính chất phân phối nhân mỗi phần của số được nhân với thừa số. Thêm hai phần sẽ trả về tích đầy đủ.",
          "example": "Đối với 34 × 6, nhân 30 với 6 để được 180 và 4 với 6 để được 24. Cộng sẽ được 204."
        },
        "quickGo": {
          "prompt": "Tính ra 47 × 3.",
          "choices": [
            {
              "text": "141",
              "correct": true,
              "why": "Chia 47 thành 40 và 7. Khi đó 40 × 3 = 120, 7 × 3 = 21 và 120 + 21 = 141."
            },
            {
              "text": "121",
              "correct": false,
              "why": "Điều này cộng lại 120 + 1. Phần một là 7 × 3 = 21, không phải 1."
            },
            {
              "text": "147",
              "correct": false,
              "why": "Điều này coi 7 × 3 là 27. Tích đúng là 21 và 120 + 21 = 141."
            },
            {
              "text": "132",
              "correct": false,
              "why": "Điều này thêm 12 thay vì 21 cho phần một. 40 × 3 = 120 và 7 × 3 = 21."
            }
          ],
          "why": "Chia 47 thành 40 và 7. Khi đó 40 × 3 = 120, 7 × 3 = 21 và 120 + 21 = 141."
        }
      },
      {
        "heading": "Tích một phần thứ hai di chuyển sang trái một cột",
        "paragraphs": [
          "Đối với 23 × 14, chia 14 thành 10 và 4. Mười hàng 23 cho 230 và bốn hàng cho 92. Đây là những tích riêng. Tổng của chúng là 322. 1 trong 14 nằm ở cột hàng chục nên nó đếm mười chứ không phải một. Đó là lý do tại sao tích riêng thứ hai dịch chuyển sang trái một cột trong phương pháp viết.",
          "Mô hình diện tích có bốn khối: mười x hai mươi, mười x ba, bốn x hai mươi và bốn x ba. Diện tích của chúng là 200, 30, 80 và 12, cộng lại thành 322. Mỗi chữ số đều đáp ứng mọi chữ số, vì vậy bốn khối chiếm toàn bộ hình chữ nhật."
        ],
        "keyTerms": [
          "tích riêng",
          "dịch chuyển",
          "mô hình diện tích"
        ],
        "question": "23 × 14 là gì?",
        "choices": [
          {
            "text": "322",
            "correct": true,
            "why": "23 × 10 = 230 và 23 × 4 = 92, vậy 230 + 92 = 322."
          },
          {
            "text": "115",
            "correct": false,
            "why": "Điều này cộng 23 và 92. Tích hàng chục là 230, không phải 23, vì 1 trong 14 có giá trị mười."
          },
          {
            "text": "230",
            "correct": false,
            "why": "Đây chỉ là tích riêng phần chục. Bốn số vẫn cần cộng 92."
          },
          {
            "text": "92",
            "correct": false,
            "why": "Đây chỉ là một phần tích. Nó để lại 10 hàng 23."
          }
        ],
        "why": "1 trong 14 đếm được 10, vì vậy 23 × 10 = 230 là tích riêng đầu tiên, khi đó 23 × 4 = 92.",
        "rule": "Khi nhân với một số có hai chữ số, mỗi chữ số nhân số nguyên ở trên và tích hàng chục dịch chuyển sang trái một cột.",
        "formula": {
          "notation": "23 × 14 = 23 × 10 + 23 × 4\n= 230 + 92\n= 322\n34 × 12 = 340 + 68 = 408",
          "meaning": "Chia 14 thành 10 và 4 cho hai tích riêng. Tích hàng chục lớn hơn mười lần nên được dịch chuyển sang trái một cột.",
          "example": "Đối với 34 × 12, mười lô 34 là 340 và hai lô là 68. Việc cộng sẽ được 408."
        },
        "quickGo": {
          "prompt": "Tính 17 × 13.",
          "choices": [
            {
              "text": "221",
              "correct": true,
              "why": "17 × 10 = 170 và 17 × 3 = 51, vậy 170 + 51 = 221."
            },
            {
              "text": "68",
              "correct": false,
              "why": "Điều này cộng 17 và 51. Tích hàng chục là 170, mười nhân 17, không phải 17."
            },
            {
              "text": "201",
              "correct": false,
              "why": "Kiểm tra phép cộng: 170 + 51 = 221, không phải 201."
            },
            {
              "text": "191",
              "correct": false,
              "why": "Điều này cộng lại 170 + 21. Tích số 1 là 17 × 3 = 51, không phải 21."
            }
          ],
          "why": "17 × 10 = 170 và 17 × 3 = 51, vậy 170 + 51 = 221."
        }
      },
      {
        "heading": "Dự đoán kích thước trước khi bạn làm việc",
        "paragraphs": [
          "Phép nhân không phải lúc nào cũng làm cho số lớn hơn. Khi số nhân nhỏ hơn 1 thì tích nhỏ hơn thừa số kia vì phép nhân với một phân số thích hợp sẽ chiếm một phần của số đó. Một nửa một nửa là một phần tư, vì vậy 0,5 × 0,5 = 0,25. Số nhân trên 1 làm cho tích lớn hơn.",
          "Đối với số thập phân, nhân các chữ số thành số nguyên và đếm tổng số chữ số thập phân trong các thừa số để đặt dấu thập phân. Sau đó kiểm tra kích thước. Trong 0,4 × 0,6, bốn nhân sáu là 24 và hai chữ số thập phân cho 0,24, thấp hơn 0,4 như mong đợi. Một ước lượng phát hiện sai điểm trước khi nó được chấp nhận."
        ],
        "keyTerms": [
          "số nhân",
          "chữ số thập phân",
          "ước lượng"
        ],
        "question": "Tích nào phải nhỏ hơn 0,4?",
        "choices": [
          {
            "text": "0,4 × 0,6",
            "correct": true,
            "why": "Số nhân 0,6 nhỏ hơn 1, do đó lấy sáu phần mười của 0,4 sẽ cho kết quả nhỏ hơn 0,4."
          },
          {
            "text": "0,4 × 1,5",
            "correct": false,
            "why": "Số nhân 1,5 lớn hơn 1 nên tích lớn hơn 0,4."
          },
          {
            "text": "0,4 × 2",
            "correct": false,
            "why": "Nhân với 2 nhân đôi 0,4 nên tích lớn hơn."
          },
          {
            "text": "0,4 × 1,2",
            "correct": false,
            "why": "Số nhân 1,2 lớn hơn 1 nên tích lớn hơn 0,4."
          }
        ],
        "why": "Số nhân nhỏ hơn 1 lấy một phần của thừa số kia, làm cho tích nhỏ hơn.",
        "rule": "Nhân với một số dưới 1 sẽ làm cho tích số nhỏ hơn thừa số kia, còn nhân với một số trên 1 sẽ làm cho tích số đó lớn hơn.",
        "formula": {
          "notation": "0,4 × 0,6:\n4 × 6 = 24\n1 + 1 = 2 chữ số thập phân\n0,4 × 0,6 = 0,24\n0,24 < 0,4 vì 0,6 < 1\n0,5 × 0,5 = 0,25",
          "meaning": "Vị trí thập phân của các thừa số cộng lại. Việc kiểm tra kích thước sử dụng số nhân: dưới 1 sẽ thu nhỏ thừa số khác, trên 1 sẽ tăng thừa số đó.",
          "example": "Một nửa của một nửa là một phần tư, vì vậy 0,5 × 0,5 = 0,25, nhỏ hơn cả hai thừa số. Nhân 0,5 với 2 sẽ bằng 1, số này lớn hơn."
        },
        "quickGo": {
          "prompt": "Không tính toán thì 0,7 × 0,8 lớn hơn hay nhỏ hơn 0,7?",
          "choices": [
            {
              "text": "Ít hơn",
              "correct": true,
              "why": "Số nhân 0,8 nhỏ hơn 1, vì vậy 0,7 × 0,8 chiếm tám phần mười của 0,7 và nhỏ hơn 0,7."
            },
            {
              "text": "Hơn",
              "correct": false,
              "why": "Số nhân dưới 1 chiếm một phần của số. Nó không làm tăng nó."
            },
            {
              "text": "Bình đẳng",
              "correct": false,
              "why": "Nhân với 0,8 sẽ thay đổi số lượng trừ khi thừa số kia bằng 0."
            },
            {
              "text": "Không thể quyết định được nếu không tính toán",
              "correct": false,
              "why": "So sánh số nhân với 1: 0,8 là dưới 1, xác định hướng."
            }
          ],
          "why": "Số nhân 0,8 nhỏ hơn 1, vì vậy 0,7 × 0,8 chiếm tám phần mười của 0,7 và nhỏ hơn 0,7."
        }
      }
    ]
  }
};
