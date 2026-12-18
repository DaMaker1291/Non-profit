import type { TaughtLesson } from "../taught";

export const VIETNAMESE_TAUGHT_11: Record<string, TaughtLesson> = {
  "equations-stoich": {
    "hook": "Bếp gas đốt cháy khí metan với ngọn lửa sạch màu xanh. Một nồi hơi bị lỗi đốt cháy cùng loại khí mê-tan với ngọn lửa màu vàng. Ngọn lửa đó tạo ra một loại khí có thể giết chết con người trong giấc ngủ. Nhiên liệu là như nhau. Việc cung cấp không khí là không. Lượng oxy đến ngọn lửa đã làm thay đổi sản phẩm.",
    "why": "Hóa học có một tuyên bố trung tâm về các nguyên tử. Một phản ứng không bao giờ tạo ra chúng và không bao giờ phá hủy chúng. Nó chỉ sắp xếp lại chúng. Một phương trình phải ghi lại điều đó. Sau khi bản ghi đúng, phương trình cũng cho biết mỗi chất cần thiết và được tạo ra bao nhiêu.",
    "summary": [
      "Bạn có thể giải thích tại sao một phương trình cân bằng có cùng các nguyên tử ở cả hai vế không?",
      "Bạn có thể cho biết hệ số từ chỉ số dưới không?",
      "Bạn có thể sử dụng một phương trình cân bằng để tìm tỉ lệ mol giữa hai chất không?",
      "Bạn có thể thay đổi khối lượng thành mol, áp dụng tỉ lệ và thay đổi trở lại khối lượng không?"
    ],
    "sections": [
      {
        "heading": "Một phương trình cân bằng ghi lại sự bảo toàn nguyên tử",
        "paragraphs": [
          "Một phương trình hóa học cân bằng cho thấy cùng số nguyên tử của mỗi nguyên tố trước và sau phản ứng. Các nguyên tử chỉ được sắp xếp lại. Để đốt cháy khí metan, CH₄ + 2O₂ → CO₂ + 2H₂O có một nguyên tử cacbon, bốn hydro và bốn nguyên tử oxy ở mỗi bên.",
          "Đếm từng nguyên tố riêng biệt trên cả hai mặt. Nếu một số khác nhau, phương trình đã phát minh ra hoặc mất đi vật chất. Không có phản ứng thực sự làm điều đó. Đây là lý do tại sao một phương trình cân bằng là một bản ghi về sự bảo toàn chứ không phải là sự mô tả phản ứng xảy ra như thế nào.",
          "Các hệ số cũng lập kế hoạch cho một quá trình thực sự. Bếp gas đốt cháy khí metan trong nhiều không khí và tạo ra ngọn lửa màu xanh lam. Một nồi hơi bị lỗi sẽ đốt cháy cùng loại khí mê-tan trong quá ít không khí và tạo ra khí cacbon monoxit, chất có thể giết chết con người khi họ đang ngủ."
        ],
        "keyTerms": [
          "phương trình hóa học cân bằng",
          "bảo toàn"
        ],
        "question": "Khí metan cháy dưới dạng CH₄ + 2O₂ → CO₂ + 2H₂O. Mỗi bên có bao nhiêu nguyên tử oxy?",
        "choices": [
          {
            "text": "Bốn người mỗi bên",
            "correct": true,
            "why": "2O₂ cho bốn nguyên tử oxy và CO₂ + 2H₂O cũng cho bốn nguyên tử oxy. Phương trình bảo tồn oxy."
          },
          {
            "text": "Hai người mỗi bên",
            "correct": false,
            "why": "2O₂ có nghĩa là hai phân tử oxy, là bốn nguyên tử oxy chứ không phải hai."
          },
          {
            "text": "Ba người mỗi bên",
            "correct": false,
            "why": "Đếm lượng oxy trong CO₂ và trong 2H₂O: hai cộng hai bằng bốn."
          },
          {
            "text": "Sáu người mỗi bên",
            "correct": false,
            "why": "Đếm lượng oxy trong 2O₂ ở bên trái và trong CO₂ + 2H₂O ở bên phải: bốn ở mỗi bên, không phải sáu."
          }
        ],
        "why": "2O₂ cho bốn nguyên tử oxy và CO₂ + 2H₂O cũng cho bốn nguyên tử oxy. Phương trình bảo tồn oxy.",
        "rule": "Một phương trình cân bằng có cùng số nguyên tử của mỗi nguyên tố ở cả hai vế, vì phản ứng chỉ sắp xếp lại các nguyên tử.",
        "formula": {
          "notation": "CH₄ + 2O₂ → CO₂ + 2H₂O",
          "meaning": "CH₄ là metan, O₂ là oxy, CO₂ là cacbon đioxit và H₂O là nước. Các hệ số đếm các phân tử và mỗi nguyên tố có cùng số nguyên tử ở cả hai phía.",
          "example": "Một nguyên tử cacbon, bốn hydro và bốn nguyên tử oxy xuất hiện ở mỗi bên."
        },
        "quickGo": {
          "prompt": "Propan cháy dưới dạng C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Có bao nhiêu nguyên tử oxy ở bên phải?",
          "choices": [
            {
              "text": "mười",
              "correct": true,
              "why": "3CO₂ cho sáu nguyên tử oxy và 4H₂O cho bốn, vì vậy phía bên phải có mười. Năm O₂ ở bên trái cũng cho mười."
            },
            {
              "text": "Tám",
              "correct": false,
              "why": "Đếm lượng oxy trong 3CO₂ và 4H₂O: sáu cộng bốn bằng mười chứ không phải tám."
            },
            {
              "text": "Năm",
              "correct": false,
              "why": "Năm là số lượng phân tử O₂ ở bên trái, không phải số nguyên tử oxy ở bên phải."
            },
            {
              "text": "Mười ba",
              "correct": false,
              "why": "Đếm lượng oxy trong 3CO₂ và 4H₂O: sáu cộng bốn bằng mười chứ không phải mười ba."
            }
          ],
          "why": "3CO₂ cho sáu nguyên tử oxy và 4H₂O cho bốn, vì vậy phía bên phải có mười. Năm O₂ ở bên trái cũng cho mười."
        }
      },
      {
        "heading": "Một hệ số thay đổi số lượng; chỉ số dưới làm thay đổi nội dung",
        "paragraphs": [
          "Số đứng trước công thức là hệ số. Nó nhân lên toàn bộ loài. Hai O₂ có nghĩa là bốn nguyên tử oxy, không phải hai. Một số nhỏ bên trong công thức là chỉ số dưới và nó thuộc về chính nội dung đó.",
          "H₂O là nước, trong khi H₂O₂ là hiđro peoxit, một chất tẩy trắng. Cả hai đều là hóa chất thực sự, vì vậy chỉ số dưới không bao giờ là của bạn để thay đổi. Biến đổi H₂O thành H₂O₂ có thể cân bằng các nguyên tử, nhưng nó mô tả một phản ứng khác.",
          "Động thái duy nhất được phép là đặt một hệ số trước toàn bộ công thức hoặc thay đổi một công thức. Tiếp tục cho đến khi mọi phần tử khớp với cả hai bên. Tập hợp số nguyên nhỏ nhất là câu trả lời mà giám khảo mong đợi."
        ],
        "keyTerms": [
          "hệ số",
          "chỉ số"
        ],
        "question": "Trong 2H₂ + O₂ → 2H₂O, số 2 đứng trước H₂ có nghĩa là gì?",
        "choices": [
          {
            "text": "Hai phân tử hydro",
            "correct": true,
            "why": "Một hệ số nhân toàn bộ công thức. 2H₂ có nghĩa là hai phân tử hydro, gồm bốn nguyên tử hydro."
          },
          {
            "text": "Hai nguyên tử hydro trong mỗi phân tử",
            "correct": false,
            "why": "Đó sẽ được viết là H₂, với 2 là chỉ số dưới. Số 2 phía trước đếm toàn bộ phân tử."
          },
          {
            "text": "Khí hiđro có khối lượng là 2",
            "correct": false,
            "why": "Hệ số đếm hạt. Nó không cho khối lượng tính bằng gam."
          },
          {
            "text": "Có hai nguyên tử oxi",
            "correct": false,
            "why": "Số 2 đứng trước H₂ nên nó đếm phân tử hydro chứ không phải oxy."
          }
        ],
        "why": "Một hệ số nhân toàn bộ công thức. 2H₂ có nghĩa là hai phân tử hydro, gồm bốn nguyên tử hydro.",
        "rule": "Một hệ số thay đổi số lượng hạt có; chỉ số dưới là một phần của công thức của chất và không được thay đổi để cân bằng.",
        "formula": {
          "notation": "2H₂ + O₂ → 2H₂O",
          "meaning": "Hệ số 2 nhân toàn bộ công thức. Hai phân tử hydro và một phân tử oxy tạo thành hai phân tử nước.",
          "example": "Bốn nguyên tử hydro và hai nguyên tử oxy xuất hiện ở mỗi bên."
        },
        "quickGo": {
          "prompt": "Sự thay đổi nào cân bằng H₂ + O₂ → H₂O mà không làm thay đổi chất?",
          "choices": [
            {
              "text": "2H₂ + O₂ → 2H₂O",
              "correct": true,
              "why": "Đặt số 2 trước H₂ và H₂O sẽ tạo ra bốn nguyên tử hydro và hai nguyên tử oxy ở mỗi bên. Thay đổi H₂O thành H₂O₂ làm thay đổi chất."
            },
            {
              "text": "H₂ + O₂ → H₂O₂",
              "correct": false,
              "why": "H₂O₂ là hiđro peoxit, không phải nước. Chỉ số dưới làm thay đổi nội dung."
            },
            {
              "text": "H₂ + O₂ → 2H₂O",
              "correct": false,
              "why": "Điều này tạo ra bốn nguyên tử hydro ở bên phải nhưng chỉ có hai nguyên tử ở bên trái."
            },
            {
              "text": "H₂ + 2O₂ → H₂O",
              "correct": false,
              "why": "Điều này tạo ra bốn nguyên tử oxy ở bên trái nhưng chỉ có một nguyên tử ở bên phải."
            }
          ],
          "why": "Đặt số 2 trước H₂ và H₂O sẽ tạo ra bốn nguyên tử hydro và hai nguyên tử oxy ở mỗi bên. Thay đổi H₂O thành H₂O₂ làm thay đổi chất."
        }
      },
      {
        "heading": "Một phương trình cân bằng cho tỉ lệ số mol chứ không phải khối lượng",
        "paragraphs": [
          "Các hệ số đưa ra tỉ lệ trong đó các hạt phản ứng. Hai phân tử H₂ phản ứng với một phân tử O₂ để tạo ra hai phân tử H₂O. Đếm theo số mol và tỉ lệ giống hệt nhau, vì một mol là một số hạt cố định.",
          "Tỉ số là tỉ số của số lượng, không bao giờ là tỉ số của khối lượng. Một mol phân tử oxy có khối lượng 32 g, trong khi một mol phân tử hydro có khối lượng 2 g. Tỉ lệ mol và tỉ lệ khối lượng là những con số khác nhau.",
          "Tỉ lệ giả định cả hai chất phản ứng đều có mặt với số lượng phù hợp. Chất phản ứng hết trước là chất phản ứng hết và nó quyết định lượng sản phẩm có thể hình thành. Chất phản ứng còn lại là chất dư và còn sót lại một phần."
        ],
        "keyTerms": [
          "mol",
          "chất phản ứng hết",
          "chất dư"
        ],
        "question": "2H₂ + O₂ → 2H₂O. Nếu bạn có 2 mol H₂ và 1 mol O₂ thì có bao nhiêu mol H₂O tạo thành?",
        "choices": [
          {
            "text": "2 mol",
            "correct": true,
            "why": "Phương trình cho hai mol nước cho mỗi hai mol hydro, vì vậy 2 mol H₂ tạo ra 2 mol H₂O."
          },
          {
            "text": "1 mol",
            "correct": false,
            "why": "Một mol O₂ phản ứng với hai mol H₂ và phương trình tạo ra hai mol nước."
          },
          {
            "text": "3 mol",
            "correct": false,
            "why": "Chỉ thêm mol nếu phương trình nói như vậy. Ở đây hai mol H₂ cho hai mol H₂O."
          },
          {
            "text": "4 mol",
            "correct": false,
            "why": "Hệ số của H₂O là 2 chứ không phải 4. Tỉ lệ là 2: 1: 2."
          }
        ],
        "why": "Phương trình cho hai mol nước cho mỗi hai mol hydro, vì vậy 2 mol H₂ tạo ra 2 mol H₂O.",
        "rule": "Các hệ số của phương trình cân bằng cho tỉ lệ mol và chất phản ứng hết quyết định lượng sản phẩm tạo thành.",
        "formula": {
          "notation": "2H₂ + O₂ → 2H₂O",
          "meaning": "Các hệ số 2, 1 và 2 là tỉ lệ mol: 2 mol H₂ phản ứng với 1 mol O₂ tạo thành 2 mol H₂O.",
          "example": "2 mol H₂ và 1 mol O₂ tạo thành 2 mol H₂O."
        },
        "quickGo": {
          "prompt": "2H₂ + O₂ → 2H₂O. Chất phản ứng nào bị hạn chế nếu bạn trộn 2 mol H₂ với 2 mol O₂?",
          "choices": [
            {
              "text": "H₂",
              "correct": true,
              "why": "2 mol H₂ chỉ cần 1 mol O₂ nên H₂ sẽ hết trước. Lượng O₂ dư thừa là quá mức."
            },
            {
              "text": "O₂",
              "correct": false,
              "why": "Có nhiều O₂ hơn nhu cầu H₂ nên O₂ dư thừa chứ không hạn chế."
            },
            {
              "text": "Cả hai đều hạn chế",
              "correct": false,
              "why": "Chỉ có một chất phản ứng hết trước. Ở đây H₂ cần 1 mol O₂ và có 2 mol."
            },
            {
              "text": "Cũng không hạn chế",
              "correct": false,
              "why": "Một chất phản ứng luôn hết trước theo một tỉ lệ cố định."
            }
          ],
          "why": "2 mol H₂ chỉ cần 1 mol O₂ nên H₂ sẽ hết trước. Lượng O₂ dư thừa là quá mức."
        }
      },
      {
        "heading": "Khối lượng và mol được nối bởi một bộ phận",
        "paragraphs": [
          "Một mol chứa số Avogadro hạt, một số lượng cố định và rất lớn. Khối lượng của một mol tính bằng gam là khối lượng phân tử tương đối. Nước có khối lượng phân tử tương đối là 18, nên một mol nước nặng 18 g.",
          "Khối lượng mol bằng nhau chia cho khối lượng phân tử tương đối. Sau đó, tỉ lệ của phương trình sẽ đưa bạn đến chất kia và một phép nhân sẽ đưa bạn trở lại gam. Muốn có 4,4 g propan thì chia cho 44 được 0,1 mol.",
          "Phương trình cho bốn mol nước cho mỗi mol propan, vì vậy 0,1 mol propan tạo ra 0,4 mol nước. Nhân với 18 để được 7,2 g. Viết ba bước xuống trước khi bạn thay thế các số để các đơn vị luôn trung thực."
        ],
        "keyTerms": [
          "số Avogadro",
          "khối lượng phân tử tương đối"
        ],
        "question": "Có bao nhiêu mol trong 18 g nước? (Mᵣ = 18)",
        "choices": [
          {
            "text": "1 mol",
            "correct": true,
            "why": "Số mol = khối lượng % khối lượng phân tử tương đối = 18 18 = 1 mol."
          },
          {
            "text": "18 mol",
            "correct": false,
            "why": "Chia khối lượng cho khối lượng phân tử tương đối. 18 18 = 1 chứ không phải 18."
          },
          {
            "text": "0,5 mol",
            "correct": false,
            "why": "0,5 mol sẽ là 9 g nước chứ không phải 18 g."
          },
          {
            "text": "324 mol",
            "correct": false,
            "why": "Điều đó nhân khối lượng với Mᵣ. Quy tắc là chia khối lượng cho Mᵣ."
          }
        ],
        "why": "Số mol = khối lượng % khối lượng phân tử tương đối = 18 18 = 1 mol.",
        "rule": "Để chuyển từ khối lượng này sang khối lượng khác, hãy đổi khối lượng sang số mol, áp dụng tỉ lệ mol, sau đó đổi số mol về khối lượng.",
        "formula": {
          "notation": "n = m / Mᵣ",
          "meaning": "n là số lượng tính bằng mol, m là khối lượng tính bằng gam và Mᵣ là khối lượng phân tử tương đối, không có đơn vị.",
          "example": "4,4 g propan có Mᵣ = 44 cho n = 4,4/44 = 0,1 mol."
        },
        "quickGo": {
          "prompt": "4,4 g propan (Mᵣ = 44) cháy tạo ra nước. Hỏi đó là bao nhiêu mol propan?",
          "choices": [
            {
              "text": "0,1 mol",
              "correct": true,
              "why": "Số mol = khối lượng ÷ Mᵣ = 4,4 ÷ 44 = 0,1 mol."
            },
            {
              "text": "4,4 mol",
              "correct": false,
              "why": "Chia khối lượng cho Mᵣ. 4,4 44 là 0,1 chứ không phải 4,4."
            },
            {
              "text": "44 mol",
              "correct": false,
              "why": "44 là khối lượng phân tử tương đối, không phải số mol."
            },
            {
              "text": "0,01 mol",
              "correct": false,
              "why": "4,4 44 = 0,1. Kiểm tra vị trí thập phân."
            }
          ],
          "why": "Số mol = khối lượng ÷ Mᵣ = 4,4 ÷ 44 = 0,1 mol."
        }
      }
    ]
  },
  "energy-changes": {
    "hook": "Mở máy sưởi tay ra và nó nóng lên. Bẻ một túi lạnh và nó sẽ lạnh. Cả hai đều là phản ứng hóa học. Cả hai đều không được cắm điện. Sự khác biệt là hướng của năng lượng. Trong máy sưởi tay, sản phẩm giữ ít entanpi hơn chất phản ứng. Năng lượng dự phòng rời đi dưới dạng nhiệt. Trong túi lạnh, sản phẩm giữ được nhiều hơn. Năng lượng bổ sung đó đến từ bàn tay của bạn.",
    "why": "Thay đổi năng lượng là cách hóa học tự chi trả. Nhiên liệu rất hữu ích vì đốt nó sẽ giải phóng năng lượng. Túi chườm lạnh rất hữu ích vì hòa tan muối sẽ hấp thụ năng lượng. Cách tính toán tương tự giải thích đặc điểm phản ứng và tại sao chất xúc tác tạo ra phản ứng nhanh hơn mà không làm thay đổi năng lượng giải phóng.",
    "summary": [
      "Bạn có thể giải thích ΔH âm nghĩa là gì không?",
      "Bạn có thể giải thích tại sao việc phá vỡ liên kết lại tốn năng lượng?",
      "Bạn có thể sử dụng q = m × c × ΔT và chia cho số mol không?",
      "Bạn có thể đọc năng lượng hoạt hóa và ΔH từ hồ sơ phản ứng không?"
    ],
    "sections": [
      {
        "heading": "Dấu hiệu của ΔH cho biết năng lượng đã đi theo hướng nào",
        "paragraphs": [
          "Entanpi là năng lượng mà một hệ giữ ở áp suất không đổi. Một phản ứng có thể thay đổi lượng năng lượng dự trữ đó. Sản phẩm có thể ở mức thấp hơn hoặc cao hơn chất phản ứng. ΔH là năng lượng của sản phẩm trừ năng lượng của chất phản ứng.",
          "Khi sản phẩm giữ ít năng lượng hơn chất phản ứng, ΔH âm. Phản ứng đó tỏa nhiệt. Năng lượng thoát ra khỏi hệ làm ấm môi trường xung quanh. Khi sản phẩm giữ nhiều năng lượng hơn, ΔH dương. Phản ứng đó thu nhiệt nên lấy năng lượng từ môi trường xung quanh và làm môi trường nguội đi.",
          "Nhiệt kế đo môi trường xung quanh chứ không đo trực tiếp hệ. Đó là lý do dấu của ΔH có thể có vẻ ngược với cảm giác. Phản ứng tỏa nhiệt có ΔH âm nhưng làm dung dịch ấm lên. Phản ứng thu nhiệt có ΔH dương và làm dung dịch lạnh đi."
        ],
        "keyTerms": [
          "entanpi",
          "tỏa nhiệt",
          "thu nhiệt",
          "ΔH"
        ],
        "question": "Một phản ứng có ΔH = −120 kJ/mol. Điều này có nghĩa là gì?",
        "choices": [
          {
            "text": "Nó tỏa nhiệt và giải phóng năng lượng ra môi trường xung quanh",
            "correct": true,
            "why": "ΔH là sản phẩm trừ đi chất phản ứng. Giá trị âm có nghĩa là sản phẩm giữ ít entanpi hơn, do đó năng lượng rời khỏi hệ thống và làm ấm môi trường xung quanh."
          },
          {
            "text": "Nó thu nhiệt và lấy năng lượng",
            "correct": false,
            "why": "Một phản ứng thu nhiệt có ΔH dương. ΔH âm có nghĩa là tỏa nhiệt."
          },
          {
            "text": "Nó làm cho khung cảnh xung quanh lạnh hơn",
            "correct": false,
            "why": "Một phản ứng tỏa nhiệt làm nóng môi trường xung quanh. ΔH âm không làm chúng lạnh hơn."
          },
          {
            "text": "Nó không có sự thay đổi năng lượng",
            "correct": false,
            "why": "ΔH = −120 kJ/mol không bằng 0. Năng lượng được giải phóng."
          }
        ],
        "why": "ΔH là sản phẩm trừ đi chất phản ứng. Giá trị âm có nghĩa là sản phẩm giữ ít entanpi hơn, do đó năng lượng rời khỏi hệ thống và làm ấm môi trường xung quanh.",
        "rule": "ΔH là sản phẩm trừ đi chất phản ứng; âm có nghĩa là tỏa nhiệt và dương có nghĩa là thu nhiệt.",
        "quickGo": {
          "prompt": "Phản ứng thu nhiệt có dấu hiệu gì cho ΔH?",
          "choices": [
            {
              "text": "Tích cực",
              "correct": true,
              "why": "Trong phản ứng thu nhiệt, sản phẩm giữ nhiều entanpi hơn chất phản ứng, vì vậy ΔH dương."
            },
            {
              "text": "Tiêu cực",
              "correct": false,
              "why": "ΔH âm là tỏa nhiệt. Thu nhiệt là tích cực."
            },
            {
              "text": "số không",
              "correct": false,
              "why": "Bằng 0 có nghĩa là không có sự thay đổi entanpi. Thu nhiệt có nghĩa là năng lượng được đưa vào."
            },
            {
              "text": "Nó không có dấu hiệu",
              "correct": false,
              "why": "ΔH luôn có dấu chỉ hướng truyền năng lượng."
            }
          ],
          "why": "Trong phản ứng thu nhiệt, sản phẩm giữ nhiều entanpi hơn chất phản ứng, vì vậy ΔH dương."
        }
      },
      {
        "heading": "Phá vỡ liên kết cần năng lượng; tạo liên kết giải phóng năng lượng",
        "paragraphs": [
          "Phá vỡ liên kết cộng hóa trị cần năng lượng; tạo liên kết giải phóng năng lượng.",
          "Phản ứng tỏa nhiệt khi năng lượng giải phóng lớn hơn năng lượng tiêu thụ, và phản ứng thu nhiệt khi năng lượng tiêu thụ lớn hơn. Phá vỡ một liên kết không giải phóng năng lượng; tổng thể chỉ đơn giản là năng lượng vào nhiều hơn năng lượng ra.",
          "Entanpi liên kết là giá trị trung bình, được đo cho các liên kết ở trạng thái khí, nên tổng tính được là ước tính chứ không chính xác tuyệt đối. Phương pháp này dự đoán tốt dấu và độ lớn thô, nhưng cần phép đo nhiệt lượng để có giá trị chính xác."
        ],
        "keyTerms": [
          "entanpi liên kết",
          "tỏa nhiệt",
          "thu nhiệt"
        ],
        "question": "Tại sao việc phá vỡ một liên kết lại tốn năng lượng?",
        "choices": [
          {
            "text": "Liên kết là một sự sắp xếp ổn định nên việc kéo các nguyên tử ra xa nhau sẽ tiêu tốn năng lượng",
            "correct": true,
            "why": "Liên kết cộng hóa trị là sự sắp xếp ổn định của các electron dùng chung. Việc kéo các nguyên tử ra xa nhau sẽ tiêu tốn năng lượng; hình thành một trái phiếu mới giải phóng nó."
          },
          {
            "text": "Sự phá vỡ liên kết sẽ giải phóng năng lượng",
            "correct": false,
            "why": "Phá vỡ một liên kết cần có năng lượng. Sự hình thành liên kết mới sẽ giải phóng năng lượng."
          },
          {
            "text": "Trái phiếu yếu",
            "correct": false,
            "why": "Trái phiếu là sự sắp xếp ổn định. Phá vỡ chúng cần có năng lượng, cho dù chúng có mạnh hay không."
          },
          {
            "text": "Phá vỡ liên kết làm cho môi trường xung quanh lạnh hơn",
            "correct": false,
            "why": "Môi trường xung quanh chỉ nguội đi nếu phản ứng tổng thể là thu nhiệt. Phá vỡ một trái phiếu luôn tiêu tốn năng lượng."
          }
        ],
        "why": "Liên kết cộng hóa trị là sự sắp xếp ổn định của các electron dùng chung. Việc kéo các nguyên tử ra xa nhau sẽ tiêu tốn năng lượng; hình thành một trái phiếu mới giải phóng nó.",
        "rule": "Việc phá vỡ các liên kết sẽ tiêu tốn năng lượng và việc tạo ra các liên kết sẽ giải phóng nó; ΔH là liên kết bị phá vỡ trừ đi liên kết được hình thành.",
        "formula": {
          "notation": "ΔH = Σ(liên kết bị phá vỡ) − Σ(liên kết được hình thành)",
          "meaning": "ΔH là độ biến thiên entanpi tính bằng kJ/mol; Σ có nghĩa là tổng entanpi liên kết. Phá vỡ trái phiếu là một chi phí, hình thành trái phiếu là một khoản thanh toán.",
          "example": "Nếu liên kết bị phá vỡ có giá 2.000 kJ/mol và liên kết hình thành giải phóng 2.400 kJ/mol thì ΔH = 2.000 − 2.400 = −400 kJ/mol."
        },
        "quickGo": {
          "prompt": "Trong phản ứng tỏa nhiệt, điều gì đúng về liên kết?",
          "choices": [
            {
              "text": "Năng lượng được giải phóng khi tạo liên kết nhiều hơn năng lượng lấy đi khi phá vỡ liên kết",
              "correct": true,
              "why": "Tỏa nhiệt có nghĩa là năng lượng được giải phóng khi liên kết mới hình thành lớn hơn năng lượng cần thiết để phá vỡ liên kết cũ."
            },
            {
              "text": "Năng lượng tiêu tốn khi phá vỡ liên kết lớn hơn năng lượng giải phóng khi tạo liên kết",
              "correct": false,
              "why": "Đó sẽ là thu nhiệt. Tỏa nhiệt có nghĩa là việc phát hành trái phiếu nhiều hơn chi phí phá vỡ trái phiếu."
            },
            {
              "text": "Không có trái phiếu nào bị phá vỡ",
              "correct": false,
              "why": "Liên kết bị phá vỡ trong các chất phản ứng trong bất kỳ phản ứng nào. Tỏa nhiệt chỉ có nghĩa là làm cho liên kết giải phóng nhiều năng lượng hơn."
            },
            {
              "text": "Phá vỡ liên kết giải phóng năng lượng",
              "correct": false,
              "why": "Phá vỡ liên kết cần có năng lượng. Nhiệt đến từ việc hình thành các liên kết mới."
            }
          ],
          "why": "Tỏa nhiệt có nghĩa là năng lượng được giải phóng khi liên kết mới hình thành lớn hơn năng lượng cần thiết để phá vỡ liên kết cũ."
        }
      },
      {
        "heading": "Đo nhiệt lượng, sau đó chia cho số mol",
        "paragraphs": [
          "Một phép đo nhiệt lượng cho phép phản ứng làm nóng hoặc làm nguội một khối lượng nước đã biết. Nhiệt lượng trao đổi là q = m × c × ΔT. Ở đây m là khối lượng nước tính bằng gam, c là nhiệt dung riêng, khoảng 4,18 J/g°C đối với nước, và ΔT là độ thay đổi nhiệt độ.",
          "Kết quả, q, là nhiệt lượng của lượng phản ứng trong thí nghiệm đó. Đó không phải là sức nóng cho cả một mol. Để báo cáo ΔH trên mỗi mol, chia q cho số mol đã phản ứng.",
          "Chuyển đổi jun thành kilôjun trước khi báo cáo kJ/mol. Sau đó chọn dấu từ sự thay đổi nhiệt độ. Nếu nước ấm lên, phản ứng tỏa nhiệt nên ΔH âm."
        ],
        "keyTerms": [
          "phép đo nhiệt lượng",
          "nhiệt dung riêng",
          "ΔH"
        ],
        "question": "Một phản ứng làm nóng 100 g nước lên 5,0°C. q là gì? Sử dụng c = 4,18 J/g°C.",
        "choices": [
          {
            "text": "2.090 J",
            "correct": true,
            "why": "q = m × c × ΔT = 100 × 4,18 × 5,0 = 2.090 J."
          },
          {
            "text": "418 J",
            "correct": false,
            "why": "Đó là chia cho 5 thay vì nhân. q = 100 × 4,18 × 5,0 = 2.090 J."
          },
          {
            "text": "20.900 J",
            "correct": false,
            "why": "Nó lớn gấp mười lần. Kiểm tra phép nhân: 100 × 4,18 × 5,0 = 2.090 J."
          },
          {
            "text": "0,0209 J",
            "correct": false,
            "why": "Đó là chia cho các số thay vì nhân. q = 2.090 J."
          }
        ],
        "why": "q = m × c × ΔT = 100 × 4,18 × 5,0 = 2.090 J.",
        "rule": "Phép đo nhiệt lượng cho q = m × c × ΔT đối với lượng đã phản ứng; chia cho số mol và chuyển đổi thành kJ/mol cho ΔH.",
        "formula": {
          "notation": "q = m × c × ΔT",
          "meaning": "q là nhiệt tính bằng jun; m là khối lượng của nước tính bằng gam; c là nhiệt dung riêng, tính bằng J/g°C; ΔT là sự thay đổi nhiệt độ, tính bằng °C.",
          "example": "100 g × 4,18 J/g°C × 5,0 °C = 2.090 J."
        },
        "quickGo": {
          "prompt": "Tại sao q phải chia cho số mol?",
          "choices": [
            {
              "text": "Để tìm sự thay đổi entanpi trên mỗi mol thay vì tổng nhiệt lượng cho thí nghiệm đó",
              "correct": true,
              "why": "q là tổng nhiệt lượng của lượng phản ứng. Chia cho số mol sẽ cho năng lượng trên mỗi mol, đó là kết quả mà ΔH báo cáo."
            },
            {
              "text": "Để đổi jun thành kilôgam",
              "correct": false,
              "why": "Chia cho mol không chuyển đổi đơn vị. Để chuyển đổi jun thành kilôgam, hãy chia cho 1.000."
            },
            {
              "text": "Để làm dấu âm",
              "correct": false,
              "why": "Dấu hiệu đến từ sự thay đổi nhiệt độ, không phải từ việc chia cho số mol."
            },
            {
              "text": "Để đo sự thay đổi nhiệt độ",
              "correct": false,
              "why": "Sự thay đổi nhiệt độ được đo trước khi tính toán. Chia cho số mol cho năng lượng trên mỗi mol."
            }
          ],
          "why": "q là tổng nhiệt lượng của lượng phản ứng. Chia cho số mol sẽ cho năng lượng trên mỗi mol, đó là kết quả mà ΔH báo cáo."
        }
      },
      {
        "heading": "Giản đồ phản ứng cho thấy rào cản và hiệu năng lượng",
        "paragraphs": [
          "Giản đồ phản ứng vẽ năng lượng theo tiến trình phản ứng. Các chất phản ứng ở một mức và sản phẩm ở mức khác. Giữa chúng là một đỉnh cao. Năng lượng cần để đi từ chất phản ứng lên đỉnh là năng lượng hoạt hóa.",
          "Hiệu giữa hai mức là ΔH. Đó là hai đại lượng khác nhau. Nhầm chúng với nhau là lỗi mà sơ đồ dễ bộc lộ nhất.",
          "Chất xúc tác mở ra một con đường khác. Nó hạ thấp đỉnh, nên nhiều va chạm có đủ năng lượng hơn và tốc độ tăng. Chất xúc tác không làm dịch chuyển mức chất phản ứng hay mức sản phẩm, nên ΔH không đổi."
        ],
        "keyTerms": [
          "năng lượng hoạt hóa",
          "chất xúc tác",
          "ΔH"
        ],
        "question": "Trên sơ đồ phản ứng, độ cao từ chất phản ứng đến đỉnh cho thấy điều gì?",
        "choices": [
          {
            "text": "Năng lượng hoạt hóa",
            "correct": true,
            "why": "Việc leo từ chất phản ứng lên đỉnh là năng lượng hoạt hóa. ΔH là độ chênh lệch giữa mức chất phản ứng và mức sản phẩm."
          },
          {
            "text": "Sự thay đổi entanpi",
            "correct": false,
            "why": "ΔH là độ chênh lệch giữa mức chất phản ứng và mức sản phẩm. Việc leo lên đỉnh cao chính là năng lượng hoạt hóa."
          },
          {
            "text": "Số lượng sản phẩm",
            "correct": false,
            "why": "Hồ sơ là bản phác thảo về năng lượng chứ không phải số lượng sản phẩm."
          },
          {
            "text": "Tốc độ phản ứng",
            "correct": false,
            "why": "Hồ sơ hiển thị các rào cản năng lượng, không phải tỉ lệ trực tiếp."
          }
        ],
        "why": "Việc leo từ chất phản ứng lên đỉnh là năng lượng hoạt hóa. ΔH là độ chênh lệch giữa mức chất phản ứng và mức sản phẩm.",
        "rule": "Trên một cấu hình, năng lượng hoạt hóa là mức tăng lên đến đỉnh và ΔH là sự chênh lệch giữa mức chất phản ứng và mức sản phẩm; chất xúc tác chỉ làm giảm đỉnh.",
        "quickGo": {
          "prompt": "Chất xúc tác thay đổi gì trên hồ sơ phản ứng?",
          "choices": [
            {
              "text": "Nó làm giảm đỉnh năng lượng hoạt hóa nhưng vẫn giữ nguyên ΔH",
              "correct": true,
              "why": "Chất xúc tác cung cấp một lộ trình năng lượng thấp hơn, do đó đỉnh thấp hơn. Mức chất phản ứng và mức sản phẩm không đổi nên ΔH không thay đổi."
            },
            {
              "text": "Nó làm thay đổi nồng độ chất phản ứng và sản phẩm",
              "correct": false,
              "why": "Chất xúc tác không làm thay đổi năng lượng của chất phản ứng hoặc sản phẩm."
            },
            {
              "text": "Nó làm cho ΔH âm hơn",
              "correct": false,
              "why": "Chất xúc tác làm cho ΔH không thay đổi. Nó chỉ làm giảm năng lượng hoạt hóa."
            },
            {
              "text": "Nó loại bỏ hoàn toàn năng lượng hoạt hóa",
              "correct": false,
              "why": "Chất xúc tác làm giảm năng lượng hoạt hóa nhưng không bỏ nó đi."
            }
          ],
          "why": "Chất xúc tác cung cấp một lộ trình năng lượng thấp hơn, do đó đỉnh thấp hơn. Mức chất phản ứng và mức sản phẩm không đổi nên ΔH không thay đổi."
        }
      }
    ]
  }
};
