import type { AuthoredLesson } from "../../../lesson-contract";

// Machine draft translation (vi). Structure, ids, numbers, answers and marks match the English lesson.
// No native teacher has reviewed this file.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "addition",
  "version": "1.0.0",
  "subject": "maths",
  "curriculum": {
    "reference": "GCSE Mathematics, number: addition and written methods",
    "level": "Key Stage 2 to Key Stage 3",
    "note": "Objective phrased against the published subject content; no specification text is reproduced."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Cộng hai số nguyên bằng phương pháp đặt tính, căn thẳng hàng các giá trị hàng, và nhớ (chuyển) nhóm mười sang cột tiếp theo.",
      "evidence": "Người học tính 47 cộng 25 bằng 72 và thể hiện việc đổi mười đơn vị lấy một chục, thay vì viết tổng hai chữ số trong cùng một cột."
    },
    {
      "statement": "Giải thích tại sao phép cộng cho cùng một tổng dù thay đổi thứ tự, và sử dụng điều đó để chọn thứ tự dễ hơn.",
      "evidence": "Người học tính lại 198 cộng 203 thành 200 cộng 201, hoặc thêm 2 vào một số và bớt 2 ở số kia, và khẳng định tổng không đổi."
    },
    {
      "statement": "Kiểm tra phép cộng bằng cách ước lượng trước và cộng ngược lại.",
      "evidence": "Người học ước lượng 47 cộng 25 khoảng 75, loại bỏ đáp án 612 vì không thể xảy ra, và kiểm tra phép trừ bằng cách cộng các phần lại."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "place-value"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Trong số 47, chữ số 4 có giá trị bao nhiêu, và chữ số 7 có giá trị bao nhiêu?",
        "answer": "Số 4 có giá trị là bốn mươi và số 7 có giá trị là bảy, dựa vào vị trí cột của chúng.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d2",
        "question": "Bao nhiêu đơn vị thì bằng một chục?",
        "answer": "Mười đơn vị bằng một chục, đó là lý do tại sao một cột đạt đến mười có thể được đổi thành một chục.",
        "targets": [
          "place-value"
        ]
      },
      {
        "id": "d3",
        "question": "7 cộng 5 bằng bao nhiêu, và 8 cộng 7 bằng bao nhiêu?",
        "answer": "7 cộng 5 là 12; 8 cộng 7 là 15. Những phép tính đơn giản này được coi là đã biết. Nếu chưa chắc chắn, hãy dùng vật đếm: lấp đầy mười, rồi đếm số còn lại. Quay lại phép tính cột khi đã nhớ được kết quả mà không cần đếm từng cái.",
        "targets": []
      }
    ]
  },
  "introduction": {
    "hook": "Một máy đếm ở sân vận động ghi nhận 47 người qua cổng này và 25 người qua cổng khác. Các hàng người được tính thành các số lượng: bốn mươi bảy và hai mươi lăm. Cộng các chữ số 4, 7, 2 và 5 theo hàng ngang sẽ không mô tả được số lượng người ở mỗi hàng. Làm thế nào để cộng hai số lượng này lại?",
    "why": "Phép cộng kết hợp hai số lượng cùng loại. Phương pháp đặt tính giữ cho các loại riêng biệt: hàng đơn vị với hàng đơn vị, hàng chục với hàng chục. Khi một cột đạt đến mười, mười đơn vị đó được đổi thành một chục ở cột tiếp theo. Xem việc 'nhớ' như một sự đổi đơn vị giúp phương pháp trở nên đáng tin cậy và dễ kiểm tra."
  },
  "explanation": [
    {
      "heading": "Bạn chỉ có thể cộng những thứ cùng loại",
      "paragraphs": [
        "Hãy tưởng tượng dồn hai đống tiền xu trên bàn. Một đống có bốn mươi bảy đồng, đống kia có hai mươi lăm đồng. Công việc là đếm toàn bộ số tiền một lần. Hãy nhóm các đồng xu trước khi đếm. Hàng chục với hàng chục, đơn vị lẻ với đơn vị lẻ. Phép cộng đặt tính làm chính xác công việc này. Mỗi cột tập hợp các đại lượng cùng loại, vì vậy kết quả mô tả một số lượng thực tế.",
        "Đó là lý do tại sao bạn phải đặt các số theo chiều dọc trước khi cộng. Các chữ số hàng đơn vị phải thẳng hàng với nhau. Giả sử số 7 và số 5 nằm ở các cột khác nhau, tổng sẽ là sự kết hợp của những thứ không cùng loại. Kết quả sẽ mô tả một số lượng không có thực. Việc căn thẳng hàng các cột không chỉ để cho gọn gàng mà là bước giúp phương pháp trở nên chính xác.",
        "Đọc các cột từ trái sang phải giả định rằng mỗi chữ số giữ nguyên giá trị vị trí của nó. Tên cột không thay đổi khi một chữ số di chuyển. Chỉ có vị trí của nó thay đổi. Vì vậy, một cột đơn vị không tự nhiên trở thành cột chục. Bất kỳ sự thay đổi kích thước nào cũng phải đến từ một sự đổi đơn vị mà bạn thực hiện có chủ đích."
      ],
      "taught": {
        "paragraphs": [
          "Phép cộng kết hợp các đếm cùng kích thước. Đơn vị phải được cộng với đơn vị, chục với chục, và trăm với trăm. Đó là lý do tại sao các phép tính đặt tính được căn thẳng hàng theo giá trị vị trí, với các chữ số nằm trong các cột tương ứng. Chữ số mang giá trị của nó theo, vì vậy một cột không bao giờ tự thay đổi thứ nó đang đếm.",
          "Căn thẳng hàng các cột không chỉ để gọn gàng. Đó là quy tắc giúp kết quả mô tả một số lượng có thực. Nếu một chữ số đơn vị được cộng với một chữ số hàng chục, tổng sẽ là sự kết hợp các đại lượng khác loại. Cộng 52 và 31 nghĩa là năm chục cộng ba chục và hai đơn vị cộng một đơn vị, cho tám chục và ba đơn vị."
        ],
        "keyTerms": [
          "giá trị vị trí",
          "cột",
          "chữ số"
        ],
        "question": "Tại sao phép tính 47 + 25 phải được viết với các chữ số hàng đơn vị thẳng hàng với nhau?",
        "choices": [
          {
            "text": "Để đơn vị cộng với đơn vị và chục cộng với chục",
            "correct": true,
            "why": "Mỗi cột giữ một giá trị vị trí, vì vậy các cột tương ứng cộng các giá trị cùng kích thước."
          },
          {
            "text": "Chỉ để trang giấy gọn gàng",
            "correct": false,
            "why": "Việc căn hàng không phải là trang trí. Các cột lệch hàng sẽ cộng các chữ số có giá trị vị trí khác nhau."
          },
          {
            "text": "Vì số lớn hơn phải ở trên",
            "correct": false,
            "why": "Thứ tự nào cũng cho cùng một tổng. Điều quan trọng là các cột giá trị vị trí phải thẳng hàng."
          },
          {
            "text": "Vì việc nhớ (cộng thêm) cần một hàng trống phía trên",
            "correct": false,
            "why": "Việc nhớ đánh dấu một sự đổi đơn vị bên trong các cột. Nó không quyết định các chữ số được căn hàng như thế nào."
          }
        ],
        "why": "Các cột là các đếm cùng kích thước, vì vậy các chữ số phải nằm dưới các chữ số có cùng giá trị vị trí.",
        "rule": "Chỉ các đại lượng cùng giá trị vị trí mới có thể được cộng, vì vậy hãy căn thẳng các cột trước khi cộng.",
        "formula": {
          "notation": "47 + 25\n= (4 chục + 7 đơn vị) + (2 chục + 5 đơn vị)\n= 6 chục + 12 đơn vị\n= 72",
          "meaning": "Căn thẳng chục với chục và đơn vị với đơn vị giữ cho mỗi cột là một đếm cùng kích thước. Mười hai đơn vị sau đó được đổi thành một chục và hai đơn vị.",
          "example": "53 + 24 cộng 50 + 20 = 70 và 3 + 4 = 7 để được 77. Không cần đổi đơn vị vì tổng đơn vị dưới mười."
        },
        "quickGo": {
          "prompt": "52 + 31 bằng bao nhiêu?",
          "choices": [
            {
              "text": "83",
              "correct": true,
              "why": "5 chục + 3 chục = 8 chục và 2 đơn vị + 1 đơn vị = 3 đơn vị, được 83."
            },
            {
              "text": "82",
              "correct": false,
              "why": "Đúng ở phần hàng chục nhưng sai ở phần đơn vị: 2 + 1 = 3, không phải 2."
            },
            {
              "text": "93",
              "correct": false,
              "why": "Thừa một chục. Năm chục cộng ba chục là tám chục, cho 83."
            },
            {
              "text": "73",
              "correct": false,
              "why": "Dùng 50 + 20 cho hàng chục thay vì 50 + 30. Tổng hàng chục là 80, cho 83."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Nhớ (cộng thêm) là một sự đổi đơn vị, không phải mẹo",
      "paragraphs": [
        "Bây giờ hãy thực hiện 47 cộng 25. Ở cột đơn vị, 7 và 5 cho 12. Mười hai đơn vị lẻ sẽ không nằm trong một cột duy nhất. Mười trong số đó được đổi lấy một chục ở cột tiếp theo. Điều đó để lại 2 đơn vị ở vị trí của chúng. Một số 1 nhỏ viết phía trên cột chục ghi lại sự trao đổi này. Nó đánh dấu một chục vừa được chuyển từ bên phải sang.",
        "Vì đó là một sự trao đổi, tổng số lượng không đổi. Chỉ có cách viết thay đổi. Mười đơn vị cộng với hai đơn vị còn lại bằng một chục và hai đơn vị. Người học hiểu được điều đó có thể nhớ (cộng thêm) ở bất kỳ cột nào một cách tự tin. Họ cũng có thể giải thích tại sao tổng cột dưới mười không cần nhớ. Đơn giản là chưa có gì để đổi. Ý tưởng này cũng áp dụng cho cột hàng trăm và hàng nghìn.",
        "Con số nhớ rất dễ quên khi cộng hàng chục. Người học viết số 1 nhỏ nhưng bỏ qua nó sẽ mất đúng mười đơn vị. Phép tính vẫn trông như đã hoàn thành, đó là lý do tại sao lỗi này khó phát hiện. Luôn cộng thêm số chục vừa nhớ vào cột hàng chục. Sau đó kiểm tra kết quả bằng một phép ước lượng nhanh. Phép ước lượng không thể chứng minh kết quả là đúng, nhưng có thể phát hiện ngay lỗi thiếu mười."
      ],
      "taught": {
        "paragraphs": [
          "Trong một cột đạt đến mười trở lên, mười đơn vị được đổi thành một đơn vị ở cột bên trái tiếp theo. Trong 47 + 25, các đơn vị cộng thành 12. Mười hai đơn vị là một chục và hai đơn vị, vì vậy viết 2 ở cột đơn vị và nhớ một chục sang cột hàng chục. Tổng số không đổi; chỉ có cách viết của nó đã thay đổi.",
          "Số chục nhớ sau đó phải được cộng với các hàng chục khác. Bỏ qua nó sẽ mất đúng mười trong khi phép tính trông vẫn hoàn thiện. Một phép ước lượng nhanh phát hiện lỗi loại này: 47 + 25 khoảng 50 + 30 = 80, vì vậy 72 là kích thước phù hợp trong khi đáp án thiếu mười thì không."
        ],
        "keyTerms": [
          "nhớ (cộng thêm)",
          "đổi đơn vị",
          "ước lượng"
        ],
        "question": "Khi 7 + 5 đơn vị bằng 12 ở cột đơn vị, bạn làm gì?",
        "choices": [
          {
            "text": "Viết 2 đơn vị và nhớ 1 chục",
            "correct": true,
            "why": "Mười trong số mười hai đơn vị được đổi thành một chục, để lại hai đơn vị ở cột đơn vị."
          },
          {
            "text": "Viết 12 ở cột đơn vị",
            "correct": false,
            "why": "Một cột chỉ giữ một chữ số. Viết 12 vào đó sẽ ghi nhận mười hai đơn vị và không có chục."
          },
          {
            "text": "Viết 1 đơn vị và nhớ 2 chục",
            "correct": false,
            "why": "Sự trao đổi là mười đơn vị lấy một chục, không phải một đơn vị lấy hai chục. Mười hai đơn vị là một chục và hai đơn vị."
          },
          {
            "text": "Nhớ cả 12 đơn vị sang cột chục",
            "correct": false,
            "why": "Chỉ nhóm mười đơn vị mới được đổi. Hai đơn vị phải ở lại cột đơn vị."
          }
        ],
        "why": "Mười đơn vị bằng một chục, vì vậy mười hai đơn vị là hai đơn vị cộng với một chục nhớ sang.",
        "rule": "Khi một cột đạt đến mười trở lên, giữ chữ số hàng đơn vị tại đó và nhớ mỗi nhóm chục sang cột bên trái tiếp theo.",
        "formula": {
          "notation": "47 + 25:\nđơn vị: 7 + 5 = 12 = 1 chục + 2 đơn vị\nviết 2, nhớ 1 chục\nchục: 4 + 2 + 1 = 7\n47 + 25 = 72",
          "meaning": "Việc đổi mười đơn vị lấy một chục giữ cho tổng không đổi. Số chục nhớ được cộng vào cột hàng chục.",
          "example": "Đối với 68 + 27, đơn vị cộng thành 15: viết 5 và nhớ 1 chục. Sau đó 6 + 2 + 1 = 9 chục, cho 95."
        },
        "quickGo": {
          "prompt": "Tính 58 + 36.",
          "choices": [
            {
              "text": "94",
              "correct": true,
              "why": "8 + 6 = 14, nên viết 4 và nhớ 1 chục. Sau đó 5 + 3 + 1 = 9 chục, cho 94."
            },
            {
              "text": "84",
              "correct": false,
              "why": "Quên cộng số chục vừa nhớ. Các hàng chục là 5 + 3 + 1 = 9, không phải 8."
            },
            {
              "text": "814",
              "correct": false,
              "why": "Viết tổng hai cột cạnh nhau mà không đổi mười đơn vị thành một chục."
            },
            {
              "text": "96",
              "correct": false,
              "why": "Kiểm tra hàng đơn vị: 8 + 6 = 14, nên chữ số đơn vị là 4, không phải 6."
            }
          ],
          "why": ""
        }
      }
    },
    {
      "heading": "Thứ tự không thay đổi tổng, và điều đó rất hữu ích",
      "paragraphs": [
        "Ghép hai đống tiền lại với nhau theo thứ tự ngược lại cũng cho cùng một kết quả. Vì vậy phép cộng có tính chất giao hoán. Bốn mươi bảy cộng hai mươi lăm và hai mươi lăm cộng bốn mươi bảy đều bằng bảy mươi hai. Nhóm ba số theo cách khác cũng không làm thay đổi tổng. Tính chất đó gọi là tính chất kết hợp. Do đó, một danh sách dài có thể được cộng theo bất kỳ thứ tự nào cảm thấy dễ nhất.",
        "Sự tự do đó là một công cụ, không chỉ là một quy tắc để trích dẫn. Hai trăm linh ba cộng một trăm chín mươi tám thực hiện theo cột rất cồng kềnh. Nhìn theo cách khác, đó là hai trăm cộng hai trăm linh một. Kết quả là bốn trăm linh một trong một bước. Phát hiện ra một số gần với một số tròn chục/trăm rất hiệu quả. Điều chỉnh nó, rồi cộng các phần số tròn.",
        "Phép ước lượng cũng sử dụng sự tự do đó theo chiều ngược lại. Làm tròn mỗi số, cộng cặp số đã làm tròn, rồi đánh giá kết quả đặt tính của bạn với nó. Một tổng cột khác xa với kết quả ước lượng nghĩa là có lỗi. Phép tính tắt này giả định các số đã làm tròn vẫn gần với số ban đầu. Khi chúng gần, một đáp án sai rất khó bỏ sót. Đó là một phép thử sơ bộ, không phải là phép chứng minh. Hãy tính lại các cột trước khi tin vào kết quả."
      ],
      "taught": {
        "paragraphs": [
          "Phép cộng có tính chất giao hoán: 47 + 25 và 25 + 47 cho cùng một tổng. Phép cộng cũng có tính chất kết hợp, nghĩa là nhóm ba số khác nhau không làm thay đổi tổng. Những tính chất này cho phép bạn sắp xếp lại phép cộng thành thứ tự dễ hơn mà không thay đổi đáp án.",
          "Một chiến lược hữu ích là điều chỉnh các số gần với giá trị tròn (trục/trăm/nghìn). Thay 198 bằng 200 − 2 và 203 bằng 200 + 3, cộng các phần số tròn, sau đó kết hợp các phần điều chỉnh nhỏ. Phép ước lượng cũng hoạt động tương tự: làm tròn trước, cộng, và dùng kết quả để đánh giá kích thước của đáp án chính xác."
        ],
        "keyTerms": [
          "giao hoán",
          "kết hợp",
          "ước lượng"
        ],
        "question": "Phép điều chỉnh nào giúp tính 198 + 203 dễ dàng nhất?",
        "choices": [
          {
            "text": "(200 − 2) + (200 + 3)",
            "correct": true,
            "why": "Cả hai số đều gần 200, vì vậy phần điều chỉnh chỉ là −2 + 3 = 1."
          },
          {
            "text": "(190 − 2) + (200 + 3)",
            "correct": false,
            "why": "190 không gần 198 bằng 200, vì vậy phần điều chỉnh lớn hơn và khó hơn."
          },
          {
            "text": "(200 − 2) + (200 − 3)",
            "correct": false,
            "why": "203 nhiều hơn 200 là 3, không phải ít hơn 3, vì vậy dấu của phần điều chỉnh bị sai."
          },
          {
            "text": "400 + 2 + 3",
            "correct": false,
            "why": "Cộng các phần điều chỉnh mà không giữ dấu −2. Tổng sẽ lớn hơn 5 đơn vị."
          }
        ],
        "why": "Làm tròn mỗi số đến 200 để lại các phần điều chỉnh dễ kết hợp trong đầu.",
        "rule": "Phép cộng có thể được sắp xếp lại hoặc nhóm lại mà không thay đổi tổng, và các số gần giá trị tròn có thể được điều chỉnh trước khi cộng.",
        "formula": {
          "notation": "198 + 203\n= (200 − 2) + (200 + 3)\n= 400 + 1\n= 401\n47 + 25 = 25 + 47 = 72",
          "meaning": "Tính chất giao hoán và kết hợp cho phép nhóm lại đơn giản hơn. Điều chỉnh gần số tròn giữ cho các phép tính số học nhỏ.",
          "example": "Đối với 203 + 198, các phần điều chỉnh +3 và −2 kết hợp thành +1, nên 400 + 1 = 401."
        },
        "quickGo": {
          "prompt": "Tính 297 + 305 bằng cách điều chỉnh đến 300.",
          "choices": [
            {
              "text": "602",
              "correct": true,
              "why": "297 = 300 − 3 và 305 = 300 + 5. Sau đó 600 − 3 + 5 = 602."
            },
            {
              "text": "592",
              "correct": false,
              "why": "Trừ cả hai phần điều chỉnh. Số thứ hai là 5 lớn hơn 300, nên phần điều chỉnh là +5."
            },
            {
              "text": "612",
              "correct": false,
              "why": "Cộng cả hai phần điều chỉnh là số dương. Số thứ nhất là 3 nhỏ hơn 300, nên phần điều chỉnh là −3."
            },
            {
              "text": "605",
              "correct": false,
              "why": "Giữ lại +5 nhưng bỏ sót phần điều chỉnh −3."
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
      "body": "Phép tính đặt tính cho thấy bốn mươi bảy cộng hai mươi lăm. Hàng đơn vị cộng thành mười hai, vì vậy hai đơn vị ở lại và một chục nhớ sang cột hàng chục.",
      "notation": "47 + 25 = 72",
      "caption": "Bảy đơn vị và năm đơn vị thành mười hai đơn vị. Hai đơn vị ở lại cột đơn vị. Một chục nhớ sang cột hàng chục. Các cột giữ cho các loại riêng biệt, vì vậy hàng chục không bao giờ trộn lẫn với hàng đơn vị."
    },
    {
      "id": "r2",
      "kind": "maths.area-model",
      "body": "Bốn chục và bảy đơn vị cộng hai chục và năm đơn vị thành bảy chục và hai đơn vị. Hình ảnh cho thấy mười đơn vị đổi lấy một thanh chục, vì vậy tổng không thay đổi.",
      "notation": "4 chục + 7 đơn vị  +  2 chục + 5 đơn vị  =  7 chục + 2 đơn vị",
      "caption": "Mười khối lập phương đơn vị trở thành một thanh chục, vì vậy hình ảnh là một sự trao đổi. Số một được nhớ thuộc về cột hàng chục. Nó là một chục, không phải một đơn vị, nên nó tham gia với các chục khác."
    },
    {
      "id": "r3",
      "kind": "maths.number-line",
      "body": "Trục số cộng hai mươi lăm trong hai bước nhảy: đầu tiên bốn mươi bảy cộng hai mươi thành sáu mươi bảy, sau đó cộng năm thành bảy mươi hai. Các bước nhảy thể hiện phép cộng là sự di chuyển dọc theo trục.",
      "notation": "47 → 67 → 72",
      "caption": "Bốn mươi bảy cộng hai mươi là sáu mươi bảy. Sau đó cộng thêm năm là bảy mươi hai. Các bước nhảy trên trục số cho thấy phép cộng là sự di chuyển và là một phương pháp tinh thần được viết ra."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Tính 68 cộng 27 bằng phương pháp đặt tính.",
      "steps": [
        {
          "move": "Viết các số chồng lên nhau, đơn vị thẳng đơn vị.",
          "why": "Phương pháp này chỉ cộng giống với giống nếu các cột thẳng hàng. Căn hàng theo cột biến hai số thành hai tập hợp cùng loại."
        },
        {
          "move": "Cộng hàng đơn vị: 8 và 7 thành 15, viết 5 và nhớ một chục.",
          "why": "Mười lăm đơn vị là một chục và năm đơn vị. Chỉ năm đơn vị có thể ở lại cột đơn vị. Một chục được đổi sang cột đếm hàng chục."
        },
        {
          "move": "Cộng hàng chục, bao gồm cả số chục nhớ: 6 và 2 và 1 thành 9.",
          "why": "Số chục nhớ là một chục, vì vậy nó thuộc về hàng chục. Bỏ qua nó là lỗi phổ biến nhất. Nó làm mất đi mười đơn vị của đáp án."
        },
        {
          "move": "Đọc tổng là 95, và kiểm tra với ước lượng nhanh.",
          "why": "Bảy mươi cộng ba mươi là khoảng một trăm, nên chín mươi lăm là kích thước phù hợp. Phép ước lượng không thể chứng minh đáp án đúng, nhưng có thể loại bỏ kết quả sai lệch quá lớn."
        }
      ],
      "answer": "95"
    },
    {
      "id": "w2",
      "prompt": "Tính 198 cộng 203 mà không cần phương pháp cột.",
      "steps": [
        {
          "move": "Để ý cả hai số đều gần với số tròn trăm.",
          "why": "Một số cách 200 hai đơn vị rất dễ điều chỉnh trong đầu. Dùng cột sẽ chậm hơn. Chọn phương pháp là một phần của việc làm phép tính."
        },
        {
          "move": "Viết 198 là 200 trừ 2, và 203 là 200 cộng 3.",
          "why": "Cả hai cách viết đều mô tả cùng một số lượng. Cách này đặt các phần số tròn cạnh nhau. Chỉ còn lại một phần điều chỉnh nhỏ."
        },
        {
          "move": "Cộng 200 và 200 thành 400, sau đó bớt 2 và thêm 3, cho 401.",
          "why": "Các phần điều chỉnh đối nghịch nhau, nên chúng triệt tiêu một phần. Thực hiện sau khi cộng số tròn. Phép tính số học vẫn nhỏ để có thể tin tưởng."
        }
      ],
      "answer": "401"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Cộng mỗi cột và viết toàn bộ tổng hai chữ số vào cột đó. Vì vậy 47 cộng 25 thành 612.",
      "whyItFails": "Viết 12 vào cột đơn vị đặt một chục vào nơi chỉ đếm đơn vị. Đáp án lúc đó cho là mười hai đơn vị và không có chục. Tổng 612 là một số lượng khác, không chỉ là không gọn gàng. Mỗi cột giữ một chữ số. Số còn lại phải được đổi đơn vị.",
      "correction": "Khi một cột đạt đến mười trở lên, giữ lại một chữ số. Đổi mỗi chục lấy một ở cột bên trái tiếp theo. Mười hai đơn vị thành hai đơn vị và một chục. Số chục được cộng vào hàng chục.",
      "contrast": {
        "wrong": "47 + 25 = 612, với 12 viết ở cột đơn vị",
        "right": "47 + 25 = 72, với 12 đơn vị được đổi thành một chục và hai đơn vị"
      }
    },
    {
      "id": "m2",
      "belief": "Số chục nhớ được viết tách biệt với các chục khác. Nó có thể được viết cạnh đáp án thay vì cộng vào.",
      "whyItFails": "Số nhớ là một chục đã tham gia vào cột hàng chục. Vì vậy nó là một phần tổng của cột đó. Ghi chú riêng làm nó mất khỏi phép cộng. 68 cộng 27 sẽ là 85 thay vì 95. Số mười bị thiếu chính là nhóm đã được đổi.",
      "correction": "Cộng số chục nhớ trong cùng bước với các chục khác. Con số nhỏ phía trên cột là lời nhắc. Nó không phải là nơi để bỏ mặc số chục đó.",
      "contrast": {
        "wrong": "68 + 27 = 85, với số 1 nhớ được viết nhưng không cộng",
        "right": "68 + 27 = 95, với 6 và 2 và số 1 nhớ thành 9 chục"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Tính 36 cộng 48.",
      "hint": "Bắt đầu với cột đơn vị, rồi quyết định xem có cần đổi đơn vị không.",
      "answer": "84, vì 6 và 8 thành 14, cho 4 đơn vị và một chục nhớ sang",
      "feedback": {
        "correct": "Sự đổi đơn vị đã được thực hiện trước khi hàng chục được cộng. Đó là thứ tự chính xác.",
        "incorrect": "Kiểm tra hàng đơn vị: 6 cộng 8 là 14. Vì vậy 4 ở lại và một chục nhớ sang cột hàng chục."
      }
    },
    {
      "id": "p2",
      "prompt": "Ước lượng 397 cộng 205. Cho biết 6.020 có khả thi không.",
      "hint": "Làm tròn cả hai số đến hàng trăm gần nhất trước khi quyết định.",
      "answer": "Khoảng 600, vì vậy 6.020 lớn gấp mười lần",
      "feedback": {
        "correct": "Một phép ước lượng đủ để bác bỏ đáp án sai kích thước.",
        "incorrect": "Bốn trăm cộng hai trăm là sáu trăm. Không phải sáu nghìn."
      }
    },
    {
      "id": "p3",
      "prompt": "Tính 199 cộng 201 bằng cách điều chỉnh số tròn.",
      "hint": "Một số thấp hơn hai trăm một đơn vị và số kia cao hơn một đơn vị.",
      "answer": "400, vì hai phần điều chỉnh triệt tiêu nhau",
      "feedback": {
        "correct": "Các phần điều chỉnh đã triệt tiêu, nên tổng tròn vẫn chính xác.",
        "incorrect": "Thử 200 cộng 200, rồi bớt một và thêm một. Tổng số không đổi."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "short-answer",
      "prompt": "Tính 76 cộng 48.",
      "modelAnswer": "124",
      "marking": [
        "Cộng hàng đơn vị (6 + 8 = 14) và đổi mười đơn vị lấy một chục.",
        "Cộng số chục nhớ với các chục khác, cho mười hai chục và sau đó là một trăm hai mươi tư."
      ],
      "check": {
        "accepted": [
          "124"
        ]
      }
    },
    {
      "id": "a2",
      "kind": "constructed-response",
      "prompt": "Một người học tính 47 cộng 25 và viết 612. Giải thích họ đã làm gì và đáp án đúng. Nói tại sao số nhớ tồn tại.",
      "modelAnswer": "Họ cộng mỗi cột và viết toàn bộ tổng vào cột đó, vì vậy mười hai đơn vị được viết là 12 trong một cột chỉ giữ được một chữ số. Mười hai đơn vị là một chục và hai đơn vị, vì vậy số hai ở lại cột đơn vị và số chục được đổi sang cột hàng chục, tại đó nó cộng với 4 và 2 để cho 7 chục. Đáp án là 72, và số nhớ là bản ghi của sự trao đổi đó.",
      "marking": [
        "Xác định rằng tổng cột đơn vị được viết thành hai chữ số trong một cột.",
        "Giải thích việc đổi mười đơn vị lấy một chục, thay vì mô tả một quy tắc để học thuộc.",
        "Đưa ra 72 và thể hiện số chục nhớ được cộng vào cột hàng chục."
      ]
    },
    {
      "id": "a3",
      "kind": "constructed-response",
      "prompt": "Tính 198 cộng 205 bằng cách điều chỉnh số tròn. Thể hiện phần điều chỉnh và cho biết tại sao tổng không đổi.",
      "modelAnswer": "200 cộng 205 là 405. Nhưng 198 nhỏ hơn 200 là 2, nên tổng đúng là nhỏ hơn 2: 403. Phần điều chỉnh là hợp lệ vì việc di chuyển 2 từ số này sang số kia, hoặc trừ đi 2 dư ra sau khi làm tròn, không làm thay đổi tổng số lượng.",
      "marking": [
        "Sử dụng số tròn như 200 thay vì tổng cột.",
        "Tính toán phần điều chỉnh theo hướng đúng: 405 trừ 2, không phải 405 cộng 2.",
        "Đưa ra 403 và giải thích tại sao tổng không đổi."
      ]
    },
    {
      "id": "a4",
      "kind": "constructed-response",
      "prompt": "Một người học nói 397 cộng 205 là 5.092. Sử dụng ước lượng để chứng minh tại sao 5.092 là không thể. Sau đó đưa ra tổng đúng.",
      "modelAnswer": "397 khoảng 400 và 205 khoảng 200, vì vậy tổng khoảng 600. 5.092 lớn hơn ước lượng đó hơn tám lần và không thể có được từ việc cộng hai số ở kích thước này. Tổng đúng là 602.",
      "marking": [
        "Ước lượng cả hai số đến hàng trăm gần nhất.",
        "So sánh ước lượng khoảng 600 với 5.092 và bác bỏ đáp án sai kích thước.",
        "Đưa ra 602, nhất quán với ước lượng."
      ]
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Ba bộ sưu tập của một câu lạc bộ có 198, 205 và 197 huy hiệu. Tính tổng mà không viết phép cộng cột. Giải thích phần điều chỉnh bạn đã thực hiện.",
      "whyItTransfers": "Các số được chọn để ba số lượng nằm quanh một số tròn, và người học phải quyết định phương pháp trước khi tính. Nhận biết khi nào không dùng phương pháp đặt tính là kỹ năng được kiểm tra.",
      "answer": "600 huy hiệu. Làm tròn hai số cuối thành 200: 200 + 205 + 200 = 605. Nhưng 198 nhỏ hơn 200 là 2 và 197 nhỏ hơn 200 là 3, vì vậy tổng bị dư 2 + 3 = 5 đơn vị. Trừ 5: 605 - 5 = 600.",
      "marking": [
        "Sử dụng số tròn và điều chỉnh, thay vì cộng từng chữ số.",
        "Giải thích mọi điều chỉnh đã thực hiện, theo hướng đúng.",
        "Đưa ra 600 với lập luận có thể kiểm tra được."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Tính 58 cộng 36.",
      "answer": "94, vì 8 và 6 thành 14 và số chục nhớ khiến thành 9 chục.",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "199 cộng 205 bằng bao nhiêu?",
      "answer": "404, vì 200 cộng 205 là 405 và bớt một đơn vị còn 404.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "Tính 276 cộng 158, và cho biết cột nào cần đổi đơn vị.",
      "answer": "434. Hàng đơn vị thành mười bốn, nên mười đơn vị thành một chục; hàng chục sau đó thành mười ba, nên mười chục thành một trăm. Cột hàng trăm giữ số trăm mới.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Bạn có thể giải thích tại sao các chữ số phải được căn thẳng hàng theo giá trị vị trí trước khi cộng?",
    "Bạn có thể nhớ (cộng thêm) một chục như một sự đổi đơn vị và chỉ ra nó đi đâu?",
    "Bạn có thể sử dụng thứ tự dễ hơn hoặc điều chỉnh số tròn để cộng nhẩm không?"
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Một phép cộng đặt tính được đọc cột theo cột, với con số nhớ được gọi tên như một phần của cột hàng chục thay vì một số riêng biệt."
    },
    {
      "need": "dyslexia",
      "alternative": "Các cột được kẻ và dán nhãn (trăm, chục, đơn vị), và con số nhớ được đặt trong một ô đánh dấu phía trên cột của nó thay vì trôi nổi."
    },
    {
      "need": "motor",
      "alternative": "Sự trao đổi có thể được ghi lại bằng cách chọn một nút cộng thêm thay vì viết một con số nhỏ phía trên cột."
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
      "sourceId": "gcse-mathematics-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Scope cited against the published GCSE mathematics subject content for number.",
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
      "translator": "OpenMind machine draft; awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};

export const VIETNAMESE_TITLE = "Phép cộng";
