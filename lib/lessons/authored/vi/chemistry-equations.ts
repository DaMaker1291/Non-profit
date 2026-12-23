import type { AuthoredLesson } from "../../../lesson-contract";

// Vietnamese draft lesson: Phương trình hóa học và tính theo phương trình hóa học
// Machine draft awaiting a native Vietnamese-speaking teacher check. No reviewer yet.
export const VIETNAMESE_LESSON: AuthoredLesson = {
  "contract": "openmind.lesson/1.0",
  "conceptId": "equations-stoich",
  "version": "1.0.0",
  "subject": "chemistry",
  "curriculum": {
    "reference": "Hóa học GCSE, hóa học định lượng: phương trình hóa học và số mol",
    "level": "THCS đến GCSE",
    "note": "Phạm vi trích dẫn đối với nội dung chủ đề đã công bố; không có văn bản đặc tả được sao chép."
  },
  "declaredStatus": "draft",
  "objectives": [
    {
      "statement": "Cân bằng phương trình ký hiệu bằng cách chỉ thay đổi các số ở phía trước. Cho biết tại sao một số nhỏ trong công thức có thể không bao giờ thay đổi.",
      "evidence": "Với việc đốt propan, người học viết C₃H₈ + 5O₂ → 3CO₂ + 4H₂O và nói rằng việc thay đổi H₂O thành H₂O₂ sẽ phát minh ra một chất khác thay vì cân bằng phản ứng tương tự."
    },
    {
      "statement": "Đọc một phương trình cân bằng dưới dạng tỉ lệ của số mol. Nó không phải là một công thức tính bằng gam.",
      "evidence": "Người học nói rằng hai mol hydro tạo ra hai mol nước và tỉ lệ đó là hai trên hai bất kể sử dụng bao nhiêu gam."
    },
    {
      "statement": "Tìm khối lượng sản phẩm từ khối lượng chất phản ứng. Sử dụng khối lượng công thức tương đối và tỉ lệ số lượng.",
      "evidence": "Từ 4,4 g của propan, người học tìm 0,1 mol, chia tỉ lệ thành 0,4 mol của nước theo tỉ lệ và trả lời 7,2 g thay vì 4,4 g nhân đôi."
    }
  ],
  "priorKnowledge": {
    "conceptIds": [
      "atoms-elements",
      "linear-equations"
    ],
    "check": [
      {
        "id": "d1",
        "question": "Trong phản ứng hóa học, điều gì xảy ra với các nguyên tử?",
        "answer": "Họ được sắp xếp lại thành các nhóm mới. Không có nguyên tử nào được tạo ra. Không có nguyên tử nào bị phá hủy. Vì vậy, mỗi phần tử phải khớp với cả hai vế của phương trình.",
        "targets": [
          "atoms-elements"
        ]
      },
      {
        "id": "d2",
        "question": "Giải 3x = 12 để tìm x. Nói những gì bạn đã làm cho cả hai bên.",
        "answer": "x = 4. Hai bên chia làm ba.",
        "targets": [
          "linear-equations"
        ]
      }
    ]
  },
  "introduction": {
    "hook": "Bếp gas đốt cháy khí metan với ngọn lửa sạch màu xanh. Lò hơi bị lỗi đốt cùng loại khí mê-tan với ngọn lửa màu vàng. Ngọn lửa đó tạo ra một loại khí có thể giết chết con người trong giấc ngủ. Nhiên liệu là như nhau. Việc cung cấp không khí là không. Lượng oxygen đến ngọn lửa đã làm thay đổi sản phẩm.",
    "why": "Hóa học có một tuyên bố trung tâm về các nguyên tử. Phản ứng không bao giờ tạo ra chúng. Nó không bao giờ tiêu diệt chúng. Nó chỉ sắp xếp lại chúng. Một phương trình phải ghi lại điều đó. Khi bản ghi đúng, phương trình sẽ nói lên nhiều điều hơn. Nó cho biết mỗi chất cần thiết và được tạo ra bao nhiêu. Nhà máy, nồi hơi và lá phổi đều phụ thuộc vào đó."
  },
  "explanation": [
    {
      "heading": "Một phương trình ghi lại sự bảo toàn. Nó không phải là một mô tả.",
      "paragraphs": [
        "Phương trình ký hiệu cân bằng cho thấy các nguyên tử giống nhau trước và sau phản ứng. Số đếm không thay đổi. Chỉ có sự sắp xếp của các nguyên tử thay đổi. Đốt metan được viết là CH₄ + 2O₂ → CO₂ + 2H₂O. Đếm carbon: một nguyên tử ở mỗi bên. Đếm hydro: bốn nguyên tử ở mỗi bên. Đếm lượng oxygen: bốn nguyên tử ở mỗi bên. Vậy phương trình ghi lại một quy luật về vật chất. Vật chất không bao giờ được tạo ra trong một phản ứng. Nó cũng không bao giờ bị phá hủy. Vì vậy, bạn có thể kiểm tra một phương trình mà không cần biết phản ứng xảy ra như thế nào. Đếm từng phần tử ở cả hai phía, mỗi lần một phần tử. Nếu một số khác nhau, phương trình đã phát minh ra hoặc mất đi vật chất. Không có phản ứng thực sự làm điều đó. Việc kiểm tra này cũng là cách giám khảo chấm một câu trả lời cân bằng. Propane, C₃H₈, cần năm O₂ để tạo ra ba CO₂ và bốn H₂O. Carbon là ba và ba. Hydro là tám và tám. Oxygen là mười và mười.",
        "Các con số trong phương trình cũng là sơ đồ của một quá trình thực tế. Bếp gas đốt khí metan trong nhiều không khí và tạo ra ngọn lửa màu xanh lam. Lò hơi bị lỗi đốt cùng loại khí mêtan trong quá ít không khí. Ngọn lửa màu vàng đó tạo ra khí carbon monoxide, có thể giết chết người đang ngủ. Nhiên liệu không thay đổi. Lượng oxygen đến ngọn lửa đã thay đổi. Phương trình cân bằng là kỷ lục. Nó cho bạn biết một nguồn cung cấp không khí nhất định có thể tạo ra sản phẩm nào."
      ]
    },
    {
      "heading": "Số ở phía trước thay đổi lượng. Số bên trong làm thay đổi chất.",
      "paragraphs": [
        "Số đứng trước công thức được gọi là hệ số. Nó nhân lên toàn bộ loài. Hai O₂ có nghĩa là bốn nguyên tử oxygen, không phải hai. Số nhỏ bên trong công thức là chỉ số dưới. Con số đó thuộc về chính chất đó. H₂O là nước. H₂O₂ là hydrogen peroxide, một chất tẩy trắng. Cả hai đều là hóa chất thực sự, vì vậy chỉ số dưới không bao giờ là của bạn để thay đổi. Thay đổi H₂O thành H₂O₂ và bạn đã cân bằng được một phản ứng khác. Số lượng nguyên tử trùng khớp và hóa học là sai. Điều đó để lại một nước đi được phép và chỉ một nước đi. Đặt một hệ số trước toàn bộ công thức hoặc thay đổi một công thức. Tiếp tục cho đến khi mọi phần tử khớp với cả hai bên. Hãy nghĩ về nó như đại số với các nguyên tử. Bạn đang tìm kiếm các số nguyên. Tập hợp số nguyên nhỏ nhất là câu trả lời mà giám khảo mong đợi. Hệ số không giữ nguyên thường có nghĩa là phương trình cần nhân đôi. Thay đổi O₂ thành O₃ và bạn có ozone thay vì oxygen. Số lượng có thể phù hợp. Các chất đều sai."
      ]
    },
    {
      "heading": "Phương trình cân bằng là tỉ lệ của số lượng",
      "paragraphs": [
        "Các hệ số đưa ra tỉ lệ trong đó các hạt phản ứng. Hai H₂ cộng với một O₂ sẽ có hai H₂O. Hai phân tử gặp nhau và một phân tử được tạo thành. Đếm theo số mol và tỉ lệ giống hệt nhau. Mol là một số lượng hạt cố định và rất lớn. Tỉ lệ là tỉ lệ của số lượng. Nó không bao giờ là một tỉ lệ khối lượng. Một mol phân tử oxygen có khối lượng 32 g. Một mol phân tử hydro có khối lượng 2 g. Vì vậy, tỉ lệ mol và tỉ lệ khối lượng là những con số hoàn toàn khác nhau. Trộn chúng lên là lỗi phổ biến nhất trong chủ đề này.",
        "Tỉ lệ này cũng giả định rằng cả hai chất phản ứng đều có mặt với số lượng phù hợp. Chất phản ứng hết trước là chất phản ứng hết. Nó quyết định số lượng sản phẩm có thể hình thành. Chất phản ứng còn lại thừa và một phần còn sót lại. Đọc câu hỏi cho cụm từ đó trước khi bạn tính toán. Câu hỏi có thể cho số lượng của hai chất phản ứng. Tìm ra số mol của mỗi người. Sau đó so sánh từng tỷ số trong phương trình."
      ]
    },
    {
      "heading": "Khối lượng và mol được nối bởi một bộ phận",
      "paragraphs": [
        "Mol chứa số lượng hạt của Avogadro. Con số đó là cố định và rất lớn. Khối lượng của một mol, tính bằng gam, là khối lượng công thức tương đối. Nước có khối lượng công thức tương đối là 18. Vậy một mol nước nặng 18 g. Một phép chia sẽ đưa bạn từ khối lượng đến số lượng. Khối lượng mol bằng nhau chia cho khối lượng công thức tương đối. Tỉ lệ của phương trình sau đó sẽ đưa bạn đến chất khác. Một phép nhân sẽ đưa bạn trở lại gam. Lấy 4,4 g của propan. Chia cho 44 và bạn giữ 0,1 mol. Phương trình cho bốn mol nước cho mỗi mol propan. Vì vậy, bạn giữ 0,4 mol nước. Nhân với 18 và đáp án là 7,2 g. Nhân đôi 4,4 g sẽ sai vì tỉ lệ này tính cả các hạt. Viết ba bước xuống trước khi bạn thay thế một số. Sau đó các đơn vị vẫn trung thực. Nếu bạn không bao giờ chia, bạn vẫn giữ gram. Tỉ lệ cần mol."
      ]
    }
  ],
  "representations": [
    {
      "id": "r1",
      "kind": "chemistry.equation",
      "body": "C là cacbon; H là hiđro; O là oxi. Phương trình cho biết metan CH₄ cháy trong 2 phân tử O₂ tạo CO₂ và 2 H₂O, giữ đủ 1 C, 4 H và 4 O.",
      "notation": "CH₄ + 2O₂ → CO₂ + 2H₂O",
      "caption": "Hệ số là số phân tử, không phải số nguyên tử. Đổi hệ số trước O₂ hoặc đổi chỉ số dưới trong H₂O sẽ làm mất cân bằng.",
      "figure": {
        "spec": {
          "kind": "bar",
          "parts": [
            {
              "label": "2 H₂",
              "units": 2
            },
            {
              "label": "1 O₂",
              "units": 1
            }
          ],
          "totalLabel": "2 : 1"
        },
        "caption": "Trong phương trình 2H₂ + O₂ → 2H₂O, tỉ lệ mol H₂ và O₂ là 2 : 1."
      }
    },
    {
      "id": "r2",
      "kind": "chemistry.equation",
      "body": "C là cacbon; H là hiđro; O là oxi. Phương trình cho biết C₃H₈ cháy trong 5 O₂ tạo 3 CO₂ và 4 H₂O, vì 3 C, 8 H và 10 O có ở cả hai bên.",
      "notation": "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
      "caption": "Cân bằng cacbon trước nên cần 3 CO₂. Cân bằng hiđro tiếp nên cần 4 H₂O. Đếm oxi: 3 × 2 + 4 × 1 = 10, tức 5 O₂."
    },
    {
      "id": "r3",
      "kind": "chemistry.particle-model",
      "body": "C là cacbon; H là hiđro; O là oxi. Hình cho biết 1 phân tử CH₄ phản ứng với 2 phân tử O₂ tạo 1 CO₂ và 2 H₂O, với cùng 1 C, 4 H và 4 O.",
      "notation": "1 CH₄ + 2 O₂ → 1 CO₂ + 2 H₂O (số hạt)",
      "caption": "Không có nguyên tử nào mất đi hay sinh thêm; các nguyên tử chỉ sắp xếp lại. Phương trình hóa học ghi gọn hình ảnh này trên một dòng."
    },
    {
      "id": "r4",
      "kind": "chemistry.calculation",
      "body": "Mᵣ là khối lượng mol tương đối, không đơn vị; m là khối lượng tính bằng gam; n là số mol. Quy trình cho biết ba bước: tính n = m / Mᵣ, dùng tỉ lệ phương trình cân bằng, rồi tính m = n × Mᵣ.",
      "notation": "n = m / Mᵣ → tỉ lệ từ phương trình cân bằng → m = n × Mᵣ",
      "caption": "Chia khối lượng cho khối lượng mol tương đối để đổi sang mol. Áp dụng tỉ lệ của phương trình, rồi nhân với khối lượng mol tương đối của chất kia để trở lại gam."
    }
  ],
  "workedExamples": [
    {
      "id": "w1",
      "prompt": "Cân bằng phương trình đốt propan: C₃H₈ + O₂ → CO₂ + H₂O.",
      "steps": [
        {
          "move": "Cân bằng carbon đầu tiên. Ba nguyên tử cacbon ở bên trái cần ba CO₂ ở bên phải.",
          "why": "Carbon chỉ xuất hiện trong một sản phẩm. Vì vậy hệ số của nó có thể được cố định ngay lập tức. Việc bắt đầu bằng một phần tử ở một số vị trí sẽ khiến mọi bước sau đó trở nên tạm thời."
        },
        {
          "move": "Cân bằng hydro tiếp theo. Tám hydrogens ở bên trái cần bốn H₂O.",
          "why": "Mỗi phân tử nước chứa hai nguyên tử hydro. Bốn phân tử nước chứa tám. Hydro cũng chỉ xuất hiện trong một sản phẩm. Vì vậy hệ số này cũng được cố định."
        },
        {
          "move": "Đếm oxygen cuối cùng. Ba CO₂ chứa sáu nguyên tử. Bốn chiếc H₂O chứa thêm bốn chiếc nữa. Cần 10, vậy nên có 5 O₂.",
          "why": "Oxygen xuất hiện trong cả hai sản phẩm. Vì vậy, nó chỉ có thể được tính sau khi những cái khác đã được thiết lập. Năm O₂ cung cấp mười nguyên tử. Điều đó phù hợp với phía bên tay phải."
        }
      ],
      "answer": "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O"
    },
    {
      "id": "w2",
      "prompt": "Khối lượng nước sinh ra khi 4,4 g propan cháy hoàn toàn là bao nhiêu? Khối lượng công thức tương đối của propan là 44 và của nước là 18.",
      "steps": [
        {
          "move": "Thay đổi khối lượng propan thành mol. 4,4 chia cho 44 được 0,1 mol.",
          "why": "Tỉ lệ này là tỉ lệ của số lượng, không phải gam. Vì vậy công việc đầu tiên luôn là tiếp cận mol. Chia cho khối lượng công thức tương đối là con đường duy nhất từ ​​gam."
        },
        {
          "move": "Sử dụng tỉ lệ. Một mol propan cho bốn mol nước. Vì vậy 0,1 mol mang lại 0,4 mol.",
          "why": "Hệ số của nước là bốn. Propane là một. Vậy mỗi mol propan tạo ra bốn mol nước. Tỉ lệ không phụ thuộc vào lượng ban đầu của bạn."
        },
        {
          "move": "Trở lại với đại chúng. 0,4 mol nhân 18 là 7,2 g.",
          "why": "Số mol lần khối lượng công thức tương đối cho ra gam. Nhân 4,4 g với 4 là sai. Bốn là tỉ lệ số lượng. Phân tử nước nhẹ hơn phân tử propan."
        }
      ],
      "answer": "7,2 g của nước"
    }
  ],
  "misconceptions": [
    {
      "id": "m1",
      "belief": "Bạn cân bằng một phương trình bằng cách thay đổi các số nhỏ bên trong công thức.",
      "whyItFails": "Chỉ số là một phần nhận dạng của chất đó. H₂O biến thành H₂O₂ cân bằng hydro. Nó cũng ngừng mô tả nước. Hydrogen peroxide là một hợp chất khác có tính chất khác nhau. Phương trình sẽ được cân bằng và sai.",
      "correction": "Cân bằng các hệ số trước toàn bộ công thức. Chất này cố định công thức của nó. Bạn chỉ chọn số lượng bạn có.",
      "contrast": {
        "wrong": "CH₄ + O₂ → CO₂ + H₂O₂ (cân bằng bằng cách chỉnh sửa chỉ số dưới)",
        "right": "CH₄ + 2O₂ → CO₂ + 2H₂O (cân bằng với các hệ số)"
      }
    },
    {
      "id": "m2",
      "belief": "Phương trình cân bằng nếu cả hai bên có cùng số lượng phân tử.",
      "whyItFails": "Đếm phân tử không phải là đếm nguyên tử. Một propan và năm phân tử oxygen tạo thành tám phân tử sản phẩm. Số lượng nguyên tử vẫn cân bằng. Lỗi ngược lại cũng dễ dàng như vậy. Số lượng phân tử bằng nhau có thể che giấu số lượng nguyên tử không bằng nhau. Các phân tử có kích thước khác nhau.",
      "correction": "Đếm từng phần tử riêng biệt trên cả hai mặt. Việc kiểm tra là theo từng yếu tố, không bao giờ theo loài.",
      "contrast": {
        "wrong": "mỗi bên một phân tử, nên nó cân bằng",
        "right": "một cacbon, bốn hydro và bốn oxygen ở mỗi bên, vì vậy nó cân bằng"
      }
    },
    {
      "id": "m3",
      "belief": "Các hệ số là khối lượng. Vậy 4,4 g của propan cho lượng nước gấp bốn lần.",
      "whyItFails": "Các hệ số đếm hạt. Các hạt khác nhau có khối lượng khác nhau. Bốn mol nước nặng bảy mươi hai gram. Một mol propan nặng 44 gam. Vì vậy, tỉ lệ khối lượng không phải là bốn trên một. Coi tỉ lệ mol là tỉ lệ khối lượng sẽ cho sai kích thước và đơn vị.",
      "correction": "Thay đổi mol trước. Áp dụng tỉ lệ. Sau đó chuyển trở lại khối lượng. Ba bước không phải là tùy chọn. Mỗi cái thay đổi loại tiền bạn nắm giữ.",
      "contrast": {
        "wrong": "4,4 g × 4 = 17,6 g của nước",
        "right": "4,4 g → 0,1 mol → 0,4 mol → 7,2 g của nước"
      }
    }
  ],
  "guidedPractice": [
    {
      "id": "p1",
      "prompt": "Số dư: H₂ + O₂ → H₂O.",
      "hint": "Đếm số nguyên tử oxygen ở bên trái trước: có hai trong một phân tử O₂, vì vậy phía bên phải cũng cần cung cấp hai nguyên tử.",
      "answer": "2H₂ + O₂ → 2H₂O",
      "feedback": {
        "correct": "Hai phân tử nước chiếm cả hai nguyên tử oxygen và bốn nguyên tử hydro ở bên phải được ghép bởi hai H₂ ở bên trái.",
        "incorrect": "Nếu bạn viết H₂ + O₂ → H₂O, lượng oxygen sẽ là hai ở bên trái và một ở bên phải. Chỉ có hệ số có thể thay đổi."
      }
    },
    {
      "id": "p2",
      "prompt": "Có bao nhiêu mol nước được tạo ra khi 4 mol đốt cháy hydro trong lượng oxygen dư?",
      "hint": "Sử dụng phương trình cân bằng 2H₂ + O₂ → 2H₂O và so sánh các hệ số của hydro và nước.",
      "answer": "4 mol của nước",
      "feedback": {
        "correct": "Hệ số của hydro và nước đều là hai, nên tỉ số là 1 trên 1 và 4 mol thì có 4 mol.",
        "incorrect": "Nếu bạn trả lời là 8, bạn đã nhân với hệ số thay vì sử dụng tỉ lệ. Hệ số cho bạn biết tỉ lệ chứ không phải hệ số nhân để áp dụng hai lần."
      }
    },
    {
      "id": "p3",
      "prompt": "Khối lượng carbon dioxide được tạo ra khi 12 g đốt cháy hoàn toàn carbon? Khối lượng công thức tương đối của carbon dioxide là 44.",
      "hint": "Cacbon là 12 g mỗi mol. Tìm số mol cacbon, sau đó dùng C + O₂ → CO₂ để tính tỉ số.",
      "answer": "44 g của carbon dioxide",
      "feedback": {
        "correct": "Mười hai gam cacbon là một mol, tỉ lệ là một trên một, và một mol cacbon đioxit có khối lượng là 44 gam.",
        "incorrect": "Kiểm tra xem bạn có vô tình thêm khối lượng oxygen vào khối lượng carbon rồi nhân lên hay không. Lộ trình là gam đến mol, tỉ lệ, mol đến gam."
      }
    }
  ],
  "assessment": [
    {
      "id": "a1",
      "kind": "constructed-response",
      "prompt": "Người học cân bằng việc đốt khí mêtan như CH₄ + O₂ → CO₂ + H₂O₂. Số lượng nguyên tử khớp nhau. Giải thích vì sao phương trình vẫn sai.",
      "modelAnswer": "Sự thay đổi chỉ số dưới biến nước thành hydro peroxide. Đó là một chất khác. Cân bằng không được thay đổi những hóa chất có mặt. Vì vậy công thức vẫn là H₂O. Thay vào đó, hệ số ở phía trước nó tăng lên hai. Phương trình đã sửa là CH₄ + 2O₂ → CO₂ + 2H₂O.",
      "marking": [
        "Tuyên bố rằng chỉ số dưới là một phần đặc trưng của chất và H₂O₂ là một hợp chất khác.",
        "Trạng thái chỉ có thể thay đổi hệ số khi cân bằng.",
        "Đưa ra phương trình cân bằng chính xác với hệ số hai ở phía trước H₂O và O₂."
      ]
    },
    {
      "id": "a2",
      "kind": "short-answer",
      "prompt": "8,8 g propan cháy hoàn toàn. Khối lượng khí cacbonic được tạo ra là bao nhiêu? Khối lượng công thức tương đối của propan là 44. Carbon dioxide là 44.",
      "modelAnswer": "8,8 g của propan là 0,2 mol. Phương trình C₃H₈ + 5O₂ → 3CO₂ + 4H₂O cho ba mol carbon dioxide trên mỗi mol propan, do đó 0,6 mol của carbon dioxide được tạo ra. Tại 44 g mỗi mol là 26,4 g.",
      "marking": [
        "Chuyển đổi khối lượng propan thành mol bằng cách chia cho 44.",
        "Sử dụng tỉ lệ hệ số của ba trên một từ phương trình cân bằng.",
        "Chuyển đổi số mol khí cacbonic thành khối lượng và nêu đơn vị."
      ],
      "check": {
        "accepted": [
          "26.4 g",
          "26,4 g",
          "26.4g",
          "26,4g",
          "26.40 g",
          "26,40 g",
          "26.40g",
          "26,40g",
          "8.8 g of propane is 0.2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0.6 mol of carbon dioxide is produced. At 44 g per mole that is 26.4 g.",
          "8,8 g of propane is 0,2 mol. The equation C₃H₈ + 5O₂ → 3CO₂ + 4H₂O gives three moles of carbon dioxide per mole of propane, so 0,6 mol of carbon dioxide is produced. At 44 g per mole that is 26,4 g."
        ]
      }
    },
    {
      "id": "a3",
      "kind": "short-answer",
      "prompt": "Nếu đốt cháy hoàn toàn 32 gam methane (CH₄), thu được bao nhiêu gam carbon dioxide (CO₂)? Biết khối lượng mol của CH₄ là 16 g/mol và của CO₂ là 44 g/mol.",
      "modelAnswer": "32 gam CH₄ ứng với 32 : 16 = 2 mol. Phương trình cân bằng CH₄ + 2O₂ → CO₂ + 2H₂O cho tỉ lệ 1 : 1 giữa CH₄ và CO₂, nên thu được 2 mol CO₂. Mỗi mol CO₂ có khối lượng 44 gam, vậy khối lượng là 2 × 44 = 88 gam.",
      "marking": [
        "Chia khối lượng methane cho 16 để được 2 mol.",
        "Lấy tỉ lệ 1 : 1 từ phương trình cân bằng.",
        "Đổi số mol CO₂ thành khối lượng và viết 88 gam."
      ],
      "check": {
        "accepted": [
          "88 g",
          "88g",
          "88,0 g",
          "88.0 g",
          "88.0g",
          "88 gam",
          "88",
          "32 g of methane is 32 ÷ 16 = 2 mol. The equation CH₄ + 2O₂ → CO₂ + 2H₂O gives one mole of carbon dioxide for each mole of methane, so 2 mol of carbon dioxide is produced. At 44 g per mole that is 2 × 44 = 88 g."
        ]
      }
    }
  ],
  "transfer": [
    {
      "id": "t1",
      "prompt": "Trong một căn phòng thông gió kém, lò sưởi đốt cháy khí mê-tan với nguồn cung cấp không khí hạn chế, tạo ra carbon monoxide và nước thay vì carbon dioxide và nước. Viết phương trình cân bằng để đốt cháy khí mêtan thành cacbon monoxit. Giải thích vì sao một nhiên liệu có thể cho hai sản phẩm.",
      "whyItTransfers": "Người học phải xây dựng phương trình phản ứng không được trình bày trong bài học và giải thích sự thay đổi của sản phẩm theo lượng chất phản ứng đã thay đổi. Đó chính là lý luận bảo toàn được áp dụng cho một trường hợp không quen thuộc, đó chính xác là những gì yêu cầu về an toàn cháy nổ.",
      "answer": "2CH₄ + 3O₂ → 2CO + 4H₂O. Với ít oxygen hơn, mỗi carbon chỉ có thể tạo ra carbon monoxide chứ không phải carbon dioxide, do đó các sản phẩm khác nhau trong khi các nguyên tử vẫn được bảo toàn.",
      "marking": [
        "Đưa ra một phương trình cân bằng với số phần tử ở cả hai vế bằng nhau.",
        "Nói rằng các sản phẩm phụ thuộc vào lượng oxygen có sẵn.",
        "Giải thích sự khác biệt về nguồn cung cấp oxygen, không phải về việc thay đổi nhiên liệu."
      ]
    }
  ],
  "retrieval": [
    {
      "id": "x1",
      "prompt": "Số dư: Fe + O₂ → Fe₂O₃.",
      "answer": "4Fe + 3O₂ → 2Fe₂O₃",
      "when": "next-day"
    },
    {
      "id": "x2",
      "prompt": "Giải thích tại sao các hệ số trong phương trình cân bằng không thể dùng làm tỉ số khối lượng.",
      "answer": "Họ đếm các hạt hoặc số mol, và các hạt khác nhau có khối lượng khác nhau, do đó tỉ lệ khối lượng khác với tỉ lệ mol trừ khi các chất có khối lượng công thức tương đối bằng nhau.",
      "when": "week-later"
    },
    {
      "id": "x3",
      "prompt": "24 g magiê cháy trong oxygen. Khối lượng magie oxit tạo thành là bao nhiêu? Magiê là 24 và magiê oxit là 40.",
      "answer": "Một mol magie tạo ra một mol magie oxit, do đó 40 g.",
      "when": "month-later"
    }
  ],
  "summary": [
    "Một phương trình cân bằng các nguyên tử vì phản ứng sẽ bảo toàn chúng.",
    "Hệ số thay đổi số lượng. Chỉ số thay đổi nội dung.",
    "Phương trình cân bằng là tỉ lệ số mol, không phải tỉ lệ khối lượng.",
    "Công việc định lượng có ba bước: khối lượng trên mol, tỉ lệ, mol trên khối lượng."
  ],
  "accessibility": [
    {
      "need": "screen-reader",
      "alternative": "Các công thức được công bố từng phần tử với các chỉ số dưới của chúng được đọc dưới dạng từ - C H bốn - và các hệ số được công bố là 'hai phân tử của'."
    },
    {
      "need": "low-vision",
      "alternative": "Các phương trình hiển thị ở kích thước lớn với các hệ số và chỉ số dưới được phân tách một cách trực quan, do đó hệ số không bao giờ bị nhầm lẫn với chỉ số dưới."
    },
    {
      "need": "dyslexia",
      "alternative": "Phương pháp cân bằng được đưa ra theo một thứ tự cố định - carbon, sau đó là hydro, rồi đến oxygen - được lặp lại trong mọi ví dụ đã làm việc."
    },
    {
      "need": "colour-vision",
      "alternative": "Mô hình hạt gắn nhãn cho mỗi nguyên tử bằng ký hiệu của nó thay vì dựa vào mã màu."
    }
  ],
  "provenance": [
    {
      "sourceId": "openmind-authored",
      "basis": "openmind-authored",
      "licence": "OpenMind internal",
      "attribution": "Được viết cho OpenMind.",
      "reproduction": "none",
      "note": "Tất cả phần giải thích, ví dụ, bài luyện tập và đánh giá trong bài học này do OpenMind biên soạn."
    },
    {
      "sourceId": "gcse-chemistry-subject-content",
      "basis": "curriculum-citation",
      "licence": "official-reference",
      "attribution": "Phạm vi được trích dẫn theo nội dung môn Hóa học GCSE đã công bố cho hóa học định lượng.",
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
      "translator": "OpenMind research-based Vietnamese draft; machine-translated draft awaiting native Vietnamese teacher check",
      "lessonVersion": "1.0.0"
    }
  ]
};
