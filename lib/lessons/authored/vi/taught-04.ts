import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_04: Record<string, TaughtLesson> = {
  "decimals": {
    "hook": "Thời gian của hai vận động viên được in là 10,9 giây và 10,45 giây. Thời gian nào nhanh hơn? Số có nhiều chữ số hơn không tự động là số lớn hơn hoặc nhỏ hơn.",
    "why": "Số thập phân là cùng một hàng cột bạn đã sử dụng, được chuyển qua các cột đó. Dấu thập phân đánh dấu nơi cột đơn vị dừng lại. Khi bạn thấy rằng, so sánh số thập phân có nghĩa là so sánh các cột, nhân chúng có nghĩa là đếm các vị trí thập phân và số thập phân định kỳ có thể được chuyển trở lại thành phân số.",
    "summary": [
      "Bạn có thể đọc và so sánh các cột thập phân ở cả hai vế của điểm không?",
      "Bạn có thể giải thích tại sao số 0 ở cuối im lặng nhưng số 0 bên trong thì không?",
      "Bạn có thể nhân số thập phân và kiểm tra kích thước của câu trả lời không?",
      "Bạn có thể cho biết liệu một phân số có hữu hạn từ mẫu số của nó hay không?",
      "Bạn có thể giải thích điều gì làm cho số thập phân vô hạn tuần hoàn?",
      "Bạn có thể biến một số thập phân vô hạn tuần hoàn thành một phân số không?"
    ],
    "sections": [
      {
        "heading": "Điểm đánh dấu nơi dừng lại",
        "paragraphs": [
          "Bên trái dấu thập phân là các cột đơn vị, hàng chục và hàng trăm. Từ đó đi sang phải là phần mười, phần trăm và phần nghìn. Mỗi cột có giá trị bằng 1/10 cột bên trái của nó. Dấu thập phân ngăn cách cột đơn vị với cột phần mười.",
          "Đó là lý do 0,27 là hai phần mười và bảy phần trăm, tức 27/100. Mỗi chữ số thập phân nằm ở một cột, không phải hai số nối bằng dấu chấm. Để so sánh số thập phân, hãy viết chúng với cùng số chữ số thập phân rồi so sánh từ trái sang phải. Với 0,1 và 0,09, viết 0,10 và 0,09: cột phần mười là 1 so với 0, nên 0,1 lớn hơn."
        ],
        "keyTerms": [
          "dấu thập phân",
          "phần mười",
          "phần trăm",
          "chữ số thập phân"
        ],
        "question": "Số 7 trong 0,27 có ý nghĩa gì?",
        "choices": [
          {
            "text": "7 phần trăm",
            "correct": true,
            "why": "Số 7 nằm ở cột thứ hai sau dấu thập phân, tính đến phần trăm."
          },
          {
            "text": "7 phần mười",
            "correct": false,
            "why": "Cột thứ mười là vị trí đầu tiên sau dấu thập phân và giữ vị trí thứ 2."
          },
          {
            "text": "7 cái",
            "correct": false,
            "why": "Cột hàng đơn vị ở bên trái dấu thập phân và chứa số 0."
          },
          {
            "text": "7 chục",
            "correct": false,
            "why": "Cột hàng chục là hai vị trí ở bên trái của điểm. Không có chữ số ngồi ở đó."
          }
        ],
        "why": "Vị trí của chữ số sau dấu thập phân cho giá trị của nó: phần mười đầu tiên, phần trăm thứ hai.",
        "rule": "Các cột ở bên phải dấu thập phân đếm phần mười, phần trăm, v.v., mỗi phần mười của cột trước nó.",
        "formula": {
          "notation": "0,27 = 2 phần mười + 7 phần trăm = 27/100\n0,3 = 3/10 = 0,30\n0,1 = 0,10 > 0,09\n0,05 = 5/100",
          "meaning": "Cột của chữ số cuối cùng thiết lập mẫu số. Cho cả hai số có cùng chữ số thập phân xếp thành các cột để so sánh.",
          "example": "So sánh 0,1 với 0,09 là 0,10 và 0,09, cột phần mười có 1 so với 0, vì vậy 0,1 lớn hơn."
        },
        "quickGo": {
          "prompt": "Cái nào lớn hơn, 0,4 hay 0,38?",
          "choices": [
            {
              "text": "0,4",
              "correct": true,
              "why": "Viết 0,4 thành 0,40. Cột phần mười có 4 trên 3, nên 0,4 lớn hơn."
            },
            {
              "text": "0,38",
              "correct": false,
              "why": "Số 38 trông lớn hơn số 4 nhưng các chữ số nằm ở các cột khác nhau. Cột thứ mười quyết định."
            },
            {
              "text": "Chúng bằng nhau",
              "correct": false,
              "why": "0,4 = 0,40, lớn hơn 0,38 hai phần trăm."
            },
            {
              "text": "Cũng không thể so sánh được",
              "correct": false,
              "why": "Xếp hàng các chữ số thập phân rồi so sánh từ trái sang."
            }
          ],
          "why": "Viết 0,4 thành 0,40. Cột phần mười có 4 trên 3, nên 0,4 lớn hơn."
        }
      },
      {
        "heading": "Số 0 ở cuối là im lặng",
        "paragraphs": [
          "Số 0 ở cuối số thập phân đếm 0 của cột và không thay đổi gì. Vậy 2,7, 2,70 và 2,700 là cùng một số. Các số 0 bổ sung rất hữu ích khi bạn cần hai số hiển thị cùng chữ số thập phân, chẳng hạn như trước khi cộng hoặc trừ.",
          "Số 0 ngay sau dấu thập phân là khác nhau. Nó là một phần giữ chỗ giữ một cột mở. Trong 0,05, số 0 điền vào cột phần mười và số 5 đếm phần trăm, vì vậy 0,05 là năm phần trăm. Trong 0,5, số 5 đếm được phần mười, lớn hơn mười lần."
        ],
        "keyTerms": [
          "số 0 ở cuối",
          "giữ chỗ",
          "chữ số thập phân"
        ],
        "question": "Cái nào có cùng giá trị với 2,7?",
        "choices": [
          {
            "text": "2,70",
            "correct": true,
            "why": "Số 0 bổ sung nằm ở cột phần trăm và đếm 0 phần trăm, do đó giá trị không thay đổi."
          },
          {
            "text": "2,07",
            "correct": false,
            "why": "Ở đây số 0 nằm ở cột phần mười. Nó là một phần giữ chỗ, vì vậy 7 đếm phần trăm và giá trị nhỏ hơn nhiều."
          },
          {
            "text": "27,0",
            "correct": false,
            "why": "Thao tác này sẽ di chuyển dấu thập phân sang phải một vị trí, làm cho số lớn hơn gấp mười lần."
          },
          {
            "text": "0,27",
            "correct": false,
            "why": "Đây là 27 phần trăm, nhỏ hơn nhiều so với 2,7."
          }
        ],
        "why": "Số 0 ở cuối số thập phân không có giá trị gì; số 0 ngay sau dấu thập phân giữ một cột trống.",
        "rule": "Số 0 ở cuối trong số thập phân không thay đổi giá trị của nó, trong khi số 0 ngay sau dấu thập phân giữ cho một cột mở.",
        "formula": {
          "notation": "2,7 = 2,70 = 2.700\n0,05 = 5/100\n0,5 = 5/10 = 10 × 0,05\n4,2 = 4,20",
          "meaning": "Các số 0 ở cuối hiển thị các vị trí trống và có thể được thêm hoặc bớt một cách tự do. Không thể xóa số 0 bên trong vì nó đặt giá trị của chữ số tiếp theo.",
          "example": "Viết 4,2 thành 4,20 thẳng hàng với cột thứ trăm trước khi trừ đi 1,65 để các cột khớp nhau."
        },
        "quickGo": {
          "prompt": "Cái nào lớn hơn, 0,08 hay 0,8?",
          "choices": [
            {
              "text": "0,8",
              "correct": true,
              "why": "Viết chúng là 0,80 và 0,08. Cột phần mười có 8 so với 0, nên 0,8 lớn hơn."
            },
            {
              "text": "0,08",
              "correct": false,
              "why": "Tám phần trăm nhỏ hơn tám phần mười. Số 0 thêm vào không làm cho 0,08 lớn hơn."
            },
            {
              "text": "Chúng bằng nhau",
              "correct": false,
              "why": "0,8 = 0,80 = 80/100, trong khi 0,08 = 8/100. Chúng khác nhau gấp mười lần."
            },
            {
              "text": "Cũng không thể so sánh được",
              "correct": false,
              "why": "Cho cả hai chữ số thập phân, sau đó so sánh cột phần mười trước."
            }
          ],
          "why": "Viết chúng là 0,80 và 0,08. Cột phần mười có 8 so với 0, nên 0,8 lớn hơn."
        }
      },
      {
        "heading": "Nhân các chữ số rồi đếm các cột",
        "paragraphs": [
          "Để nhân hai số thập phân, trước tiên hãy nhân các chữ số như thể không có điểm. Sau đó đếm tổng số chữ số thập phân của hai thừa số đó. Sản phẩm có nhiều chữ số thập phân. Một phần mười nhân một phần mười bằng một phần trăm, vậy hai phần mười nhân ba phần mười là sáu phần trăm, 0,06.",
          "Kiểm tra kích thước của sản phẩm cũng như các chữ số. Nhân với một số dưới 1 lấy một phần số nên tích nhỏ hơn thừa số kia. Nhân với một số trên 1 sẽ làm cho số đó lớn hơn. Kiểm tra kích thước này sẽ phát hiện dấu thập phân được đặt sai cột."
        ],
        "keyTerms": [
          "chữ số thập phân",
          "tích",
          "thừa số"
        ],
        "question": "0,3 × 0,2 là bao nhiêu?",
        "choices": [
          {
            "text": "0,06",
            "correct": true,
            "why": "3 × 2 = 6. Cả hai thừa số đều có một chữ số thập phân nên đáp án có hai: 0,06."
          },
          {
            "text": "0,6",
            "correct": false,
            "why": "Điều này chỉ có một chữ số thập phân. Phần mười nhân phần mười cho phần trăm, nên cần có hai chỗ."
          },
          {
            "text": "6",
            "correct": false,
            "why": "Điều này bỏ qua hoàn toàn các vị trí thập phân. Cả hai hệ số đều nhỏ hơn một nên sản phẩm đều nhỏ hơn một."
          },
          {
            "text": "0.006",
            "correct": false,
            "why": "Điều này có ba chữ số thập phân. Tổng cộng chỉ có hai chữ số thập phân trong các thừa số."
          }
        ],
        "why": "Nhân các chữ số, sau đó cộng số thập phân của cả hai thừa số.",
        "rule": "Để nhân các số thập phân, hãy nhân các chữ số và đặt dấu thập phân để tích có tổng số chữ số thập phân ở cả hai thừa số.",
        "formula": {
          "notation": "0,4 × 0,3:\n4 × 3 = 12\n1 + 1 = 2 chữ số thập phân\n0,4 × 0,3 = 0,12\n0,5 × 0,6 = 0,30 = 0,3",
          "meaning": "Các chữ số được nhân thành số nguyên. Vị trí thập phân của các thừa số cộng lại sẽ cho ra vị trí thập phân của tích.",
          "example": "Không điểm bốn nhân không điểm ba là 0,12. Nó nhỏ hơn 0,4, vì phải lấy ba phần mười lượng."
        },
        "quickGo": {
          "prompt": "0,2 × 0,4 là bao nhiêu?",
          "choices": [
            {
              "text": "0,08",
              "correct": true,
              "why": "2 × 4 = 8 và có tổng cộng hai chữ số thập phân, vì vậy câu trả lời là 0,08."
            },
            {
              "text": "0,8",
              "correct": false,
              "why": "Điều này chỉ có một chữ số thập phân. Hai yếu tố mỗi vị trí cho hai vị trí trong sản phẩm."
            },
            {
              "text": "0.008",
              "correct": false,
              "why": "Số này có ba chữ số thập phân, quá nhiều một chữ số."
            },
            {
              "text": "8",
              "correct": false,
              "why": "Cả hai thừa số đều nhỏ hơn một nên tích của chúng phải nhỏ hơn một trong hai thừa số đó."
            }
          ],
          "why": "2 × 4 = 8 và có tổng cộng hai chữ số thập phân, vì vậy câu trả lời là 0,08."
        }
      },
      {
        "heading": "Một số phân số không hữu hạn",
        "paragraphs": [
          "Một số thập phân hữu hạn là hữu hạn. Ví dụ: 3/8 = 0,375 hữu hạn. Chia 1 cho 3 và mỗi bước đều có số dư là 1, nên chữ số 3 lặp lại mãi mãi: 1/3 = 0,333... Một số thập phân vô hạn tuần hoàn mãi mãi là tuần hoàn. Một phần sáu là 0,1666... ​​và một phần bảy là 0,142857142857..., trong đó khối 142857 lặp lại.",
          "Việc một phân số có hữu hạn hay không phụ thuộc vào mẫu số của nó sau khi rút gọn. Một số thập phân hữu hạn có thể được viết trên 10, 100 hoặc 1000 và những số đó chỉ được xây dựng từ các thừa số nguyên tố 2 và 5. Vì vậy, một phân số ở dạng đơn giản nhất chỉ kết thúc khi mẫu số của nó không có thừa số nguyên tố nào khác ngoài 2 hoặc 5. Mẫu số 12 có thừa số 3, do đó 5/12 tuần hoàn."
        ],
        "keyTerms": [
          "hữu hạn",
          "tuần hoàn",
          "thừa số nguyên tố",
          "mẫu số"
        ],
        "question": "Phân số nào có số thập phân hữu hạn?",
        "choices": [
          {
            "text": "3/8",
            "correct": true,
            "why": "8 = 2 × 2 × 2 chỉ có thừa số nguyên tố 2 nên 3/8 hữu hạn: 0,375."
          },
          {
            "text": "1/3",
            "correct": false,
            "why": "Mẫu số 3 không được xây dựng từ 2s và 5s. Một phần ba là 0,333... và tuần hoàn."
          },
          {
            "text": "5/12",
            "correct": false,
            "why": "12 = 2 × 2 × 3 chứa thừa số 3 nên phép chia không bao giờ có số dư bằng 0."
          },
          {
            "text": "2/7",
            "correct": false,
            "why": "Mẫu số 7 không phải là 2 hay 5, do đó số thập phân của nó lặp lại khối 285714."
          }
        ],
        "why": "Một phân số ở dạng đơn giản nhất chỉ kết thúc nếu mẫu số của nó không có thừa số nguyên tố nào ngoại trừ 2 và 5.",
        "rule": "Một phân số chỉ kết thúc dưới dạng số thập phân khi mẫu số tối giản của nó không chứa thừa số nguyên tố nào ngoại trừ 2 và 5; nếu không nó sẽ tuần hoàn.",
        "formula": {
          "notation": "3/8 = 0,375 (8 = 2^3)\n5/12 = 0,41666... (12 = 2^2 × 3)\n1/7 = 0,142857142857...",
          "meaning": "Các thừa số nguyên tố của mẫu số quyết định số thập phân có dừng lại hay không. Một hệ số khác 2 hoặc 5 buộc các chữ số phải quay vòng.",
          "example": "Tám chỉ được xây dựng từ 2 giây, vì vậy 3/8 dừng sau ba chữ số thập phân. Mười hai có thừa số 3 nên 5/12 lặp lại chữ số 6."
        },
        "quickGo": {
          "prompt": "Phân số nào đệ quy dưới dạng số thập phân?",
          "choices": [
            {
              "text": "2/9",
              "correct": true,
              "why": "9 = 3 × 3 có thừa số nguyên tố khác 2 hoặc 5 nên số thập phân lặp lại: 0.222..."
            },
            {
              "text": "1/4",
              "correct": false,
              "why": "4 = 2 × 2, vậy 1/4 hữu hạn ở 0,25."
            },
            {
              "text": "7/20",
              "correct": false,
              "why": "20 = 2 × 2 × 5, vậy 7/20 kết thúc ở 0,35."
            },
            {
              "text": "3/16",
              "correct": false,
              "why": "16 = 2 × 2 × 2 × 2, do đó 3/16 kết thúc ở 0,1875."
            }
          ],
          "why": "9 = 3 × 3 có thừa số nguyên tố khác 2 hoặc 5 nên số thập phân lặp lại: 0.222..."
        }
      },
      {
        "heading": "Một số thập phân vô hạn tuần hoàn có thể trở thành một phân số",
        "paragraphs": [
          "Số thập phân vô hạn tuần hoàn vẫn là số hữu tỉ, nghĩa là nó có thể được viết dưới dạng một số nguyên chia cho một số nguyên khác. Cho x = 0,272727... Khối lặp có hai chữ số nên nhân với 100 để di chuyển điểm qua một khối: 100x = 27,272727... Trừ x bỏ đuôi lặp: 99x = 27 nên x = 27/99 = 3/11.",
          "Hệ số nhân là 10 được nâng lên theo chiều dài của khối lặp lại. Khi chỉ một phần thập phân lặp lại, hãy dịch chuyển theo chiều dài khối và phần không lặp lại, sau đó trừ đi. Với 0,41666..., 100x − 10x = 90x = 37,5, nên phân số này có tử số 375 và mẫu số 900, rút ​​gọn thành 5/12. Lập luận tương tự cho thấy 0,999... bằng 1 chính xác."
        ],
        "keyTerms": [
          "số thập phân vô hạn tuần hoàn",
          "số hữu tỉ",
          "tử số"
        ],
        "question": "0.444... dưới dạng phân số ở dạng đơn giản nhất là bao nhiêu?",
        "choices": [
          {
            "text": "4/9",
            "correct": true,
            "why": "Đặt x = 0.444... Khi đó 10x − x = 9x = 4, do đó x = 4/9."
          },
          {
            "text": "4/10",
            "correct": false,
            "why": "4/10 = 0,4 điểm dừng sau một chữ số. Nó không bao gồm số 4 vô tận."
          },
          {
            "text": "44/100",
            "correct": false,
            "why": "44/100 = 0,44 cũng dừng lại. Số thập phân định kỳ không bao giờ kết thúc."
          },
          {
            "text": "4/99",
            "correct": false,
            "why": "Điều này xuất phát từ 99x = 4, sử dụng 100x. Khối một chữ số được loại bỏ bằng cách nhân với 10, do đó mẫu số là 9."
          }
        ],
        "why": "Nhân với 10 dòng ở phần đuôi lặp lại, phép trừ sẽ bỏ nó đi và để lại 9x = 4.",
        "rule": "Nhân một số thập phân vô hạn tuần hoàn với 10, tăng dần đến độ dài khối lặp lại, trừ số ban đầu và giải phân số.",
        "formula": {
          "notation": "x = 0,272727...\n100x = 27,272727...\n99x = 27\nx = 27/99 = 3/11\n0,999...: 10x − x = 9x = 9, do đó x = 1",
          "meaning": "Hai bản sao có đuôi lặp lại giống nhau sau dấu thập phân, do đó phép trừ sẽ bỏ nó đi. Độ dài khối đặt sức mạnh của mười.",
          "example": "Với 0,41666..., 100x − 10x = 90x = 37,5, do đó x = 375/900 = 5/12. Nó nhỏ hơn một và gần bằng 0,4."
        },
        "quickGo": {
          "prompt": "Viết 0,181818... dưới dạng phân số tối giản.",
          "choices": [
            {
              "text": "2/11",
              "correct": true,
              "why": "Khối 18 có hai chữ số, nên 100x − x = 99x = 18. Do đó x = 18/99 = 2/11."
            },
            {
              "text": "18/100",
              "correct": false,
              "why": "Đây là 0,18 và dừng lại. Số thập phân lặp lại cần mẫu số 99."
            },
            {
              "text": "9/50",
              "correct": false,
              "why": "Giá trị này bằng 18/100 = 0,18, dừng lại và không phải là giá trị định kỳ."
            },
            {
              "text": "18/999",
              "correct": false,
              "why": "Số này có ba số 9, sẽ phù hợp với khối lặp lại có ba chữ số. Ở đây khối có hai chữ số nên mẫu số là 99."
            }
          ],
          "why": "Khối 18 có hai chữ số, nên 100x − x = 99x = 18. Do đó x = 18/99 = 2/11."
        }
      }
    ]
  },
  "percentages": {
    "hook": "Hai cửa hàng đều quảng cáo giảm giá 15%. Một người lấy nó ra khỏi món đồ trị giá £40 và người kia lấy món đồ trị giá £400. Tỉ lệ phần trăm là như nhau, nhưng mức tiết kiệm thì không. Tại sao cùng một tỉ số phần trăm có thể cho hai lượng khác nhau?",
    "why": "Một phần trăm là một đơn vị cố định: một phần trăm của toàn thể. Đơn vị chung đó làm cho tỉ số phần trăm có thể so sánh được ngay cả khi toàn thể khác nhau. Chuyển đổi giữa các phân số, số thập phân và tỉ số phần trăm sử dụng cùng một giá trị trong các ký hiệu khác nhau. Việc tìm phần trăm của một lượng và đảo ngược phần trăm thay đổi đều sử dụng hệ số nhân.",
    "summary": [
      "Bạn có thể giải thích tỉ số phần trăm là bao nhiêu không?",
      "Bạn có thể biến một tỉ số phần trăm thành số thập phân hoặc số nhân không?",
      "Bạn có thể tìm tỉ số phần trăm của một lượng bằng cách sử dụng hệ số nhân và séc chia tách không?",
      "Bạn có thể kết hợp các thay đổi phần trăm và đảo ngược thay đổi phần trăm không?"
    ],
    "sections": [
      {
        "heading": "Một phần trăm là phần được tính bằng phần trăm",
        "paragraphs": [
          "Những từ phần trăm có nghĩa là trên một trăm. Một tỉ số phần trăm viết một phần có mẫu số 100, vì vậy 15% có nghĩa là mười lăm phần trăm. Nó bằng phân số 15/100 và số thập phân 0,15. Toàn thể là bất kể tỉ số phần trăm nào đang tác động lên: loại, mức giá hoặc tổng số thử nghiệm. Tỉ lệ phần trăm giống nhau của các số nguyên khác nhau sẽ cho số lượng khác nhau.",
          "Phân số thay đổi thành tỉ số phần trăm bằng cách chia tỉ lệ thành mẫu số 100 hoặc nhân với 100. Ba phần tư là 75 phần trăm, tức là 75%. Một phần của một nhóm không thể vượt quá 100%, nhưng số lượng có thể tăng hơn 100%: giá tăng lên 120% giá trị cũ là gấp 1,2 lần giá cũ. Tỉ lệ phần trăm dưới 1 là nhỏ chứ không phải bằng 0; 0,5% của 400 là 2, vì 0,005 × 400 = 2."
        ],
        "keyTerms": [
          "phần trăm",
          "phần trăm",
          "mẫu số",
          "toàn thể"
        ],
        "question": "15% là số thập phân là bao nhiêu?",
        "choices": [
          {
            "text": "0,15",
            "correct": true,
            "why": "Mười lăm phần trăm là mười lăm phần trăm, và chia 15 cho 100 được 0,15."
          },
          {
            "text": "0.015",
            "correct": false,
            "why": "Số này chia cho 1000. Phần trăm có nghĩa là phần trăm, nên chia cho 100."
          },
          {
            "text": "1,5",
            "correct": false,
            "why": "Số này chia cho 10. Mười lăm phần trăm nhỏ hơn một."
          },
          {
            "text": "150",
            "correct": false,
            "why": "Số này nhân 15 với 10 thay vì chia cho 100. Mười lăm phần trăm là 0,15."
          }
        ],
        "why": "Phần trăm có nghĩa là trên một trăm, vì vậy 15% là 15/100 = 0,15.",
        "rule": "Tỉ lệ phần trăm là phần chia của 100, do đó, nó chuyển đổi thành phân số trên 100 hoặc số thập phân chia cho 100.",
        "formula": {
          "notation": "15% = 15/100 = 0,15\n85% = 85/100 = 17/20 = 0,85\n3/4 = 75%\n0,5% = 0.005; 0.005 × 400 = 2",
          "meaning": "Mẫu số 100 được cố định cho một tỉ số phần trăm. Rút gọn 85/100 bằng cách chia cho 5 sẽ được 17/20 mà không làm thay đổi phần chia.",
          "example": "Tám mươi lăm phần trăm là tám mươi lăm phần trăm, rút gọn thành mười bảy phần trăm và bằng 0,85 ở dạng thập phân."
        },
        "quickGo": {
          "prompt": "Viết 0,32 dưới dạng phần trăm.",
          "choices": [
            {
              "text": "32%",
              "correct": true,
              "why": "Nhân 0,32 với 100 để được 32%. Ba mươi hai phần trăm là ba mươi hai phần trăm."
            },
            {
              "text": "3,2%",
              "correct": false,
              "why": "Số này nhân với 10 thay vì 100. Ba phẩy hai phần trăm là 0.032."
            },
            {
              "text": "320%",
              "correct": false,
              "why": "Con số này nhân với 1000. Ba trăm hai mươi phần trăm là 3,2 chứ không phải 0,32."
            },
            {
              "text": "0,32%",
              "correct": false,
              "why": "Điều này để lại số thập phân không thay đổi. Số thập phân trở thành phần trăm sau khi nhân với 100."
            }
          ],
          "why": "Nhân 0,32 với 100 để được 32%. Ba mươi hai phần trăm là ba mươi hai phần trăm."
        }
      },
      {
        "heading": "Tỉ lệ phần trăm của một lượng là phép nhân",
        "paragraphs": [
          "Để tìm phần trăm của một lượng, hãy biến phần trăm đó thành số thập phân và nhân lên. Mười lăm phần trăm của bốn mươi là 0,15 × 40 = 6. Hệ số nhân 0,15 là mười lăm phần trăm, do đó phép tính lấy phần đó của lượng. Phần mười phần trăm là một phần mười, đưa ra ước tính nhanh trước hoặc sau khi tính toán.",
          "Tỉ lệ phần trăm cũng có thể được chia thành các phần dễ dàng. Với 15% của 40, hãy tìm 10% = 4 và 5% = 2, sau đó cộng 4 + 2 = 6. Phép chia có hiệu quả vì 15% là 10% cộng 5%. Khi so sánh tỉ số phần trăm của các số nguyên khác nhau, hãy chuyển đổi từng số nguyên thành số lượng bằng cách sử dụng cơ số riêng của nó; một tỉ số phần trăm nhỏ hơn của một toàn thể lớn hơn có thể nhiều hơn."
        ],
        "keyTerms": [
          "phần trăm",
          "số thập phân",
          "số nhân"
        ],
        "question": "15% của 40 là bao nhiêu?",
        "choices": [
          {
            "text": "6",
            "correct": true,
            "why": "0,15 × 40 = 6. Ngoài ra, 10% của 40 là 4 và 5% là 2, cho 4 + 2 = 6."
          },
          {
            "text": "60",
            "correct": false,
            "why": "Con số này quá lớn gấp mười lần, như thể 15% chỉ là 1,5. Mười lăm phần trăm của 40 là 6."
          },
          {
            "text": "0,6",
            "correct": false,
            "why": "Điều này chia cho 100 thay vì nhân với 0,15. Kiểm tra bằng phương pháp chia: 4 + 2 = 6."
          },
          {
            "text": "4",
            "correct": false,
            "why": "Đây chỉ là 10% của 40. 5% còn lại cộng thêm 2, được 6."
          }
        ],
        "why": "Mười lăm phần trăm của 40 là 0,15 × 40 = 6, và phép chia 4 + 2 cũng cho kết quả là 6.",
        "rule": "Tỉ lệ phần trăm của một lượng được tìm thấy bằng cách nhân lượng đó với tỉ số phần trăm được viết dưới dạng số thập phân.",
        "formula": {
          "notation": "15% của 40 = 0,15 × 40 = 6\n10% của 40 = 4; 5% của 40 = 2\n4 + 2 = 6\n30% của 80 = 3 × 8 = 24",
          "meaning": "Hệ số thập phân thực hiện chia sẻ trong một bước. Việc chia tỉ số phần trăm thành 10% và 5% sẽ giúp bạn kiểm tra mà không cần sử dụng máy tính.",
          "example": "Đối với 30% của 80, mười phần trăm là 8 và ba trong số đó tạo thành 24. Hệ số thập phân 0,3 × 80 cho kết quả bằng 24."
        },
        "quickGo": {
          "prompt": "35% của 60 là bao nhiêu?",
          "choices": [
            {
              "text": "21",
              "correct": true,
              "why": "10% của 60 là 6, 30% là 18 và 5% là 3, nên 18 + 3 = 21. Ngoài ra 0,35 × 60 = 21."
            },
            {
              "text": "24",
              "correct": false,
              "why": "Đây là 40% của 60. Ba mươi lăm phần trăm cần 18 + 3 = 21."
            },
            {
              "text": "19",
              "correct": false,
              "why": "Kiểm tra phần chia: 30% là 18 và 5% là 3, nên tổng là 21 chứ không phải 19."
            },
            {
              "text": "3,5",
              "correct": false,
              "why": "Điều này di chuyển dấu thập phân sai. Sáu mươi lần 0,35 là 21."
            }
          ],
          "why": "10% của 60 là 6, 30% là 18 và 5% là 3, nên 18 + 3 = 21. Ngoài ra 0,35 × 60 = 21."
        }
      },
      {
        "heading": "Một thay đổi là một phép nhân, do đó hãy đảo ngược nó bằng cách chia",
        "paragraphs": [
          "Mức tăng 20% ​​nhân với 1,2. Mức giảm 20% nhân với 0,8. Những thay đổi liên tiếp sẽ nhân số nhân của chúng, do đó mức tăng 20% ​​sau đó là mức giảm 20% sẽ là 1,2 × 0,8 = 0,96. Số tiền cuối cùng là 96% lượng bắt đầu, không bằng lượng bắt đầu, vì tỉ số phần trăm thứ hai tác động lên lượng mới.",
          "Câu hỏi về tỉ số phần trăm ngược hoạt động ngược lại. Nếu một chiếc áo khoác có giá £48 sau khi giảm giá 20%, thì £48 là 80% giá ban đầu, vì vậy ban đầu × 0,8 = 48 và ban đầu = 48 0,8 = 60. Cộng 20% ​​vào £48 sẽ là £57,60, điều này sai vì khoản giảm giá được lấy từ giá ban đầu chứ không phải từ giá bán."
        ],
        "keyTerms": [
          "số nhân",
          "tỉ số phần trăm ngược",
          "liên tiếp"
        ],
        "question": "Giá tăng 20% ​​và sau đó giảm 20%. Giá cuối cùng so với lúc đầu là bao nhiêu?",
        "choices": [
          {
            "text": "96% sự khởi đầu",
            "correct": true,
            "why": "Hệ số nhân là 1,2 và 0,8 và 1,2 × 0,8 = 0,96, do đó giá cuối cùng là 96% so với giá ban đầu."
          },
          {
            "text": "Giống như lúc bắt đầu",
            "correct": false,
            "why": "Những thay đổi không bị hủy bỏ vì mức giảm được tính từ mức giá đã tăng. Số nhân cho kết quả là 0,96 chứ không phải 1."
          },
          {
            "text": "104% thời gian bắt đầu",
            "correct": false,
            "why": "Điều này thêm các thay đổi 20% và 20%. Những thay đổi liên tiếp nhân lên: 1,2 × 0,8 = 0,96."
          },
          {
            "text": "40% thời gian bắt đầu",
            "correct": false,
            "why": "Điều này trừ đi 80% từ 100% như thể những thay đổi được thêm vào. Thay vào đó hãy nhân các số nhân."
          }
        ],
        "why": "Hai số nhân liên tiếp là 1,2 và 0,8 và tích của chúng là 0,96.",
        "rule": "Một thay đổi phần trăm là một số nhân, những thay đổi liên tiếp sẽ nhân lên và đảo ngược một thay đổi sẽ chia cho số nhân của nó.",
        "formula": {
          "notation": "tăng 20%: × 1,20\ngiảm 20%: × 0,80\n1,20 × 0,80 = 0,96 → 96% thời điểm bắt đầu\n40 → 48 → 38,40\nngược lại: gốc = 48 0,8 = 60",
          "meaning": "Mỗi thay đổi phần trăm được áp dụng cho lượng tại thời điểm đó, do đó số nhân sẽ nhân lên. Chia cho số nhân sẽ đảo ngược một thay đổi.",
          "example": "£40 tăng 20% ​​lên £48, sau đó giảm 20% xuống £38,40. Để hoàn tác khoản giảm giá 20% từ £48, hãy chia cho 0,8 để nhận £60."
        },
        "quickGo": {
          "prompt": "Sau khi giảm giá 20%, một chiếc áo khoác có giá 64 bảng. Giá gốc là bao nhiêu?",
          "choices": [
            {
              "text": "£80",
              "correct": true,
              "why": "£64 là 80% của bản gốc. Chia 64 cho 0,8 để được 80 và kiểm tra 80 × 0,8 = 64."
            },
            {
              "text": "£76,80",
              "correct": false,
              "why": "Điều này thêm 20% của £64 vào £64. Mức giảm giá không giống như ban đầu nên hãy chia cho 0,8."
            },
            {
              "text": "£84",
              "correct": false,
              "why": "Điều này thêm £ 20 thay vì đảo ngược tỉ số phần trăm. Số nhân phải được chia ra."
            },
            {
              "text": "£51,20",
              "correct": false,
              "why": "Số này nhân 64 bảng với 0,8 thay vì chia. Giá bán đã bằng 80% giá gốc."
            }
          ],
          "why": "£64 là 80% của bản gốc. Chia 64 cho 0,8 để được 80 và kiểm tra 80 × 0,8 = 64."
        }
      }
    ]
  }
};
