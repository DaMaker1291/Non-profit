import type { FrameFigure } from "./lesson-frame-figures";

/** Vietnamese frame drawings for the 24 Vietnamese lessons. Labels and
 *  screen-reader descriptions use Vietnamese terms; geometry, weights and
 *  numbers match the English and Indonesian frames exactly. Labels stay short
 *  so they fit inside a 320 px frame. */
export const VIETNAMESE_FRAME_FIGURES: Record<string, FrameFigure> = {
  "place-value": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "hàng trăm",
          "value": "400",
          "weight": 1
        },
        {
          "label": "hàng chục",
          "value": "50",
          "weight": 0.125
        },
        {
          "label": "đơn vị",
          "value": "2",
          "weight": 0.04
        }
      ]
    },
    "description": "Số 452 được mô tả theo giá trị vị trí của nó. Hàng trăm chứa 400, hàng chục chứa 50 và hàng đơn vị chứa 2. Mỗi cột có giá trị gấp 10 lần cột bên phải, vì vậy 400 + 50 + 2 = 452."
  },
  "multiplication": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3×4",
          "value": "12",
          "weight": 0.6
        },
        {
          "label": "5×4",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Hai cách sắp xếp đều sử dụng các hàng 4. Ba hàng 4 là 12. Năm hàng 4 là 20. Mỗi hàng bổ sung sẽ cộng 4 vào tích."
  },
  "negatives": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "sự khởi đầu",
          "value": "5",
          "weight": 0.625
        },
        {
          "label": "kết quả",
          "value": "8",
          "weight": 1
        }
      ]
    },
    "description": "5 − (−3) có nghĩa là di chuyển từ 5 ba bước sang phải, do đó dừng ở 8. Trừ một số âm cũng giống như tăng giá trị của nó: 5 + 3 = 8. Các thanh hiển thị giá trị ban đầu và kết quả."
  },
  "fractions": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "3/4",
          "value": "9/12",
          "weight": 0.75
        },
        {
          "label": "2/3",
          "value": "8/12",
          "weight": 0.6666666666666666
        }
      ]
    },
    "description": "So sánh 3/4 với 2/3 ở phần mười hai. 3/4 = 9/12 và 2/3 = 8/12. Vì 12/9 lớn hơn 12/8 nên 3/4 lớn hơn."
  },
  "fraction-ops": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "1/6",
        "1/6",
        "1/6",
        "1/6"
      ],
      "weights": [
        1,
        1,
        1,
        1
      ],
      "total": "2/3"
    },
    "description": "2/3 chia cho 1/6 hỏi 2/3 bằng bao nhiêu phần sáu. Thân cây chia 2/3 thành bốn phần bằng nhau có kích thước 1/6. Bốn nhân 1/6 = 4/6 = 2/3, vậy đáp án là 4."
  },
  "factors-primes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "24",
          "value": "8",
          "weight": 0.8888888888888888
        },
        {
          "label": "36",
          "value": "9",
          "weight": 1
        }
      ]
    },
    "description": "Các thanh hiển thị số thừa số là 24 và 36. 24 có 8 thừa số và 36 có 9 thừa số. Hệ số nguyên tố là 24 = 2³ × 3 và 36 = 22 × 3 2. FPB = 2² × 3 = 12 và LCM = 2³ × 3² = 72."
  },
  "decimals": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "Đầu tiên",
          "value": "0.45",
          "weight": 0.9
        },
        {
          "label": "thứ hai",
          "value": "0.50",
          "weight": 1
        }
      ]
    },
    "description": "So sánh 0,45 với 0,5. Viết 0,5 thành 0,50 để cả hai đều có hai chữ số thập phân. 0,45 là 4 phần mười và 5 phần trăm; 0,50 là 5 phần mười và 0 phần trăm. Vì 50 lớn hơn 45 ở phần trăm nên 0,5 lớn hơn. Thanh hiển thị cả hai theo tỉ lệ."
  },
  "percentages": {
    "spec": {
      "kind": "price-cards",
      "cards": [
        {
          "price": "£40",
          "reduced": "£34"
        },
        {
          "price": "£400",
          "reduced": "£340"
        }
      ]
    },
    "description": "Hai giá cạnh nhau. £40 nam £34, và £400 nam £340. Khoản khấu trừ là một phần bằng nhau của mỗi mức giá. Xin chào mọi người."
  },
  "order-ops": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "như đã viết",
          "value": "14",
          "weight": 0.7
        },
        {
          "label": "dấu ngoặc đơn",
          "value": "20",
          "weight": 1
        }
      ]
    },
    "description": "Trong 2 + 3 × 4, phép nhân được thực hiện trước phép cộng. Vậy 3 × 4 = 12 và 2 + 12 = 14. Các dấu ngoặc thay đổi thứ tự: (2 + 3) × 4 = 5 × 4 = 20. Các thanh hiển thị cả hai kết quả theo tỉ lệ."
  },
  "indices-intro": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "2⁹",
          "value": "512",
          "weight": 0.5
        },
        {
          "label": "2¹⁰",
          "value": "1024",
          "weight": 1
        }
      ]
    },
    "description": "Hai số có lũy thừa với cơ số 2. 2⁹ = 512 và 2¹⁰ = 1024. Mỗi số tăng thêm một trong chỉ số sẽ nhân đôi giá trị, vì 2 × 512 = 1024. Chỉ số đếm số bản sao của cơ số, vì vậy 2¹⁰ là 10 thừa số của 2."
  },
  "algebra-expressions": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "4"
      ],
      "weights": [
        3,
        1
      ],
      "total": "3x + 4"
    },
    "description": "Một thanh được chia thành hai phần 3x và 4. Toàn bộ thanh là 3x + 4 nên 4 là một phần của chiều dài và không thể bỏ qua."
  },
  "algebra-expand": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8x − 20",
          "value": "20",
          "weight": 0.5714285714285714
        },
        {
          "label": "8x − 5",
          "value": "35",
          "weight": 1
        }
      ]
    },
    "description": "Kiểm tra cách giải thích của 4(2x − 5) tại x = 5. Dạng đúng của 8x − 20 là 40 − 20 = 20. Dạng sai của 8x − 5 là 40 − 5 = 35. Chỉ có 8x − 20 bằng 4 nhân 5, tức là 20."
  },
  "linear-equations": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "5"
      ],
      "weights": [
        15,
        5
      ],
      "total": "20"
    },
    "description": "Một thanh cho phương trình 3x + 5 = 20. Toàn bộ thanh là 20. Một phần là 5, nên phần còn lại, 3x, là 20 − 5 = 15. Chia 15 cho 3 để được x = 5."
  },
  "coordinates": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "x = 3",
          "value": "3",
          "weight": 0.75
        },
        {
          "label": "y = 4",
          "value": "4",
          "weight": 1
        }
      ]
    },
    "description": "Điểm (3, 4). Tọa độ x là 3 nên dịch sang phải 3 đơn vị. Tọa độ y là 4, nên di chuyển lên 4 đơn vị. Hoán đổi hai số sẽ có (4, 3): 4 ở bên phải và 3 ở trên cùng, tức là các điểm khác nhau."
  },
  "straight-lines": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "thay đổi y",
          "value": "8",
          "weight": 1
        },
        {
          "label": "thay đổi x",
          "value": "4",
          "weight": 0.5
        }
      ]
    },
    "description": "Đường thẳng đi qua (2, 5) và (6, 13). Sự thay đổi của y là 13 − 5 = 8. Sự thay đổi của x là 6 − 2 = 4. Hệ số góc là sự thay đổi trong y chia cho sự thay đổi của x: 8 ÷ 4 = 2."
  },
  "quadratics": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "2x",
        "3x"
      ],
      "weights": [
        2,
        3
      ],
      "total": "5x"
    },
    "description": "Hạng tử ở giữa của (x + 2)(x + 3) là 5x. Hạng tử xuất phát từ x × 3 = 3x và 2 × x = 2x. Thanh chia 5x thành 2x và 3x, và 2 + 3 = 5. Hằng số 6 là 2 × 3."
  },
  "surds": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "√36",
          "value": "6",
          "weight": 0.7071067811865476
        },
        {
          "label": "√72",
          "value": "6√2",
          "weight": 1
        }
      ]
    },
    "description": "Hai dạng căn. √36 = 6. √72 = 6√2, vì 72 = 36 × 2. √72 xấp xỉ 8,49, nên thanh dài hơn. Sáu chia cho 8,49 xấp xỉ 0,707, bằng 1/√2."
  },
  "completing-square": {
    "spec": {
      "kind": "bar-parts",
      "parts": [
        "3x",
        "3x"
      ],
      "weights": [
        3,
        3
      ],
      "total": "6x"
    },
    "description": "Hạng tử ở giữa của (x + 3)² là 6x. Các hạng tử được chia thành 3x và 3x, một số từ mỗi khung. 3x + 3x = 6x. Hằng số là 3 × 3 = 9, vì vậy (x + 3)² = x² + 6x + 9."
  },
  "electricity-circuits": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "12 V",
          "value": "3 A",
          "weight": 1
        },
        {
          "label": "6V",
          "value": "1,5 A",
          "weight": 0.5
        }
      ]
    },
    "description": "Một điện trở 4 ôm. Với nguồn 12 vôn thì dòng điện là 12 ÷ 4 = 3 ampe. Với nguồn 6 vôn, dòng điện là 6 ÷ 4 = 1,5 ampe. Tăng gấp đôi hiệu điện thế thì cường độ dòng điện cũng tăng gấp đôi."
  },
  "moles-calcs": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "8,0 g",
          "value": "0,20 mol",
          "weight": 0.8
        },
        {
          "label": "10,0 g",
          "value": "0,25 mol",
          "weight": 1
        }
      ]
    },
    "description": "Khối lượng công thức tương đối của natri hydroxit, NaOH, là 40. Một mol NaOH có khối lượng 40 g. Vậy 8,0 g là 8,0 ÷ 40 = 0,20 mol và 10,0 g là 10,0 ÷ 40 = 0,25 mol. Thanh hiển thị cả khối lượng theo tỉ lệ."
  },
  "equations-stoich": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "H₂",
          "value": "2 mol",
          "weight": 0.66
        },
        {
          "label": "O₂",
          "value": "1 mol",
          "weight": 0.33
        },
        {
          "label": "H₂O",
          "value": "2 mol",
          "weight": 0.66
        }
      ]
    },
    "description": "So sánh 2H₂ + O₂ → 2H₂O. Hai mol hydro cần 1 mol oxy và tạo ra 2 mol nước. Hệ số là sự so sánh của số lượng."
  },
  "energy-changes": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "bị ngắt kết nối",
          "value": "679",
          "weight": 0.7858796296296297
        },
        {
          "label": "hình thành",
          "value": "864",
          "weight": 1
        }
      ]
    },
    "description": "Năng lượng liên kết của H₂ + Cl₂ → 2HCl, tính bằng kJ trên mol. Liên kết bị phá vỡ: 436 + 243 = 679. Liên kết hình thành: 2 × 432 = 864. Năng lượng giải phóng nhiều hơn năng lượng hấp thụ, vì vậy ΔH = 679 − 864 = −185 kJ mỗi mol."
  },
  "cells": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "1 cm",
          "value": "6 : 1",
          "weight": 1
        },
        {
          "label": "2 cm",
          "value": "3 : 1",
          "weight": 0.5
        }
      ]
    },
    "description": "Hai hình khối và tỉ lệ diện tích bề mặt của chúng trên thể tích. Hình lập phương có cạnh 1 cm có diện tích bề mặt là 6 cm² và thể tích 1 cm³, tỉ lệ 6: 1. Hình lập phương có cạnh 2 cm có diện tích 24 cm² và thể tích 8 cm³, tỉ lệ 3: 1. Hình lập phương lớn hơn có diện tích bề mặt nhỏ hơn cho mỗi đơn vị thể tích."
  },
  "photosynthesis": {
    "spec": {
      "kind": "bars",
      "bars": [
        {
          "label": "yếu",
          "value": "chậm",
          "weight": 0.3
        },
        {
          "label": "sáng",
          "value": "nhanh",
          "weight": 0.7
        },
        {
          "label": "rất sáng",
          "value": "không đổi",
          "weight": 0.7
        }
      ]
    },
    "description": "Tốc độ quang hợp so với độ sáng của ánh sáng. Lúc đầu tốc độ tăng, sau đó ngừng tăng: các yếu tố khác, chẳng hạn như cacbon đioxit hoặc nhiệt độ, giờ đây trở thành yếu tố giới hạn."
  }
};
