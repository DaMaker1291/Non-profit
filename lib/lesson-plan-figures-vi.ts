import type { FigureSpec } from "./types";

/** Vietnamese versions of the plan figure shown beside the Vietnamese lesson
 *  audio. Geometry and numbers match the English and Indonesian plan figures;
 *  only labels and captions are Vietnamese. Labels stay short for 320 px. */
export const VIETNAMESE_PLAN_FIGURES: Record<string, { readonly spec: FigureSpec; readonly caption: string }> = {
  "multiplication": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 3,
          "label": "3"
        }
      ],
      "heightParts": [
        {
          "units": 4,
          "label": "4"
        }
      ],
      "emphasis": [
        "12"
      ]
    },
    "caption": "Bốn hàng ba chiếc ghế được vẽ thành hình chữ nhật. Diện tích là 3 × 4 = 12. Xoay hình chữ nhật giống nhau ta được 4 × 3 = 12 ghế bằng nhau nên thứ tự của các thừa số không làm thay đổi tích."
  },
  "negatives": {
    "spec": {
      "kind": "number-line",
      "min": -6,
      "max": 10,
      "from": 5,
      "to": 8
    },
    "caption": "Bắt đầu từ 5. Trừ −3 sẽ loại bỏ chuyển động sang trái, do đó, thay vào đó, xe sẽ di chuyển sang phải cho đến 8 - biển báo đảo ngược hướng."
  },
  "fractions": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 270,
      "label": "3/4",
      "slices": 4
    },
    "caption": "Ba phần tư của một vòng tròn hoàn chỉnh. Vòng tròn hoàn chỉnh có giá trị bằng 1. Phần được tô bóng là ba trong số bốn lát bằng nhau. Một phần tư là một lát. Ba hình nêm tạo thành 3/4 và bốn hình nêm lấp đầy hình tròn."
  },
  "fraction-ops": {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 240,
      "slices": 6,
      "label": "2/3 = 4/6",
      "showDegrees": false
    },
    "caption": "Hai phần ba, cắt thành phần sáu: diện tích được tô bóng bằng bốn trong số sáu lát bằng nhau, vì mỗi phần ba chia đôi sẽ tạo ra số phần gấp đôi và kích thước bằng một nửa. Vậy 2/3 = 4/6, và bây giờ 5/6 có thể được cộng trực tiếp vì cả hai đều được tính bằng phần sáu."
  },
  "factors-primes": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 6,
          "label": "6"
        }
      ],
      "heightParts": [
        {
          "units": 6,
          "label": "6"
        }
      ]
    },
    "caption": "Hình chữ nhật 6 × 6 có diện tích 36: 6 × 6 = 36 nên 6 là ước của 36. Các cặp thừa số khác là 1 × 36, 2 × 18, 3 × 12 và 4 × 9; mỗi cặp mang lại 36 và phân tích ra thừa số nguyên tố là 2² × 3²."
  },
  "order-ops": {
    "spec": {
      "kind": "flow",
      "nodes": [
        {
          "id": "biểu thức",
          "label": "3 + 4 × 2²",
          "kind": "start"
        },
        {
          "id": "chỉ số",
          "label": "chỉ số đầu tiên",
          "detail": "2² = 4"
        },
        {
          "id": "nhân lên",
          "label": "sau đó nhân",
          "detail": "4 × 4 = 16"
        },
        {
          "id": "thêm vào",
          "label": "sau đó thêm",
          "detail": "3 + 16 = 19",
          "kind": "end"
        }
      ],
      "edges": [
        {
          "from": "biểu thức",
          "to": "chỉ số"
        },
        {
          "from": "chỉ số",
          "to": "nhân lên"
        },
        {
          "from": "nhân lên",
          "to": "thêm vào"
        }
      ]
    },
    "caption": "Thứ tự của các phép tính không chỉ là một danh sách các công thức: cùng một biểu thức mang lại 19 nếu lũy thừa được tính trước, sau đó là phép nhân, cuối cùng là phép cộng. Việc thay đổi thứ tự sẽ đưa ra một câu trả lời khác, do đó cốt truyện được vẽ từ trên xuống dưới."
  },
  "indices-intro": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 2,
          "label": "x"
        }
      ],
      "heightParts": [
        {
          "units": 2,
          "label": "x"
        }
      ]
    },
    "caption": "Hình vuông có cạnh x có diện tích x²: x × x = x². Nhân một số có cùng cơ số sẽ cộng chỉ số, trong khi lũy thừa của lũy thừa sẽ nhân chỉ số."
  },
  "algebra-expressions": {
    "spec": {
      "kind": "rectangle",
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 4,
          "label": "4"
        }
      ],
      "heightParts": [
        {
          "units": 3,
          "label": "3"
        }
      ]
    },
    "caption": "3(x + 4) dưới dạng diện tích: ba hàng, mỗi hàng chứa x và 4. Diện tích là 3x và 12 — 12 là hạng tử còn thiếu khi viết 3x + 4."
  },
  "algebra-expand": {
    "spec": {
      "kind": "rectangle",
      "heightParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 2,
          "label": "2"
        }
      ]
    },
    "caption": "(x + 3)(x + 2) được vẽ thành bốn phần: x², 2x, 3x và 6. Hạng tử ở giữa là kết quả của hai phần chéo cộng lại với nhau; Cộng chúng lại với nhau sẽ là 5x chứ không phải 6x nên kết quả là x² + 5x + 6."
  },
  "linear-equations": {
    "spec": {
      "kind": "balance",
      "left": {
        "bags": 3,
        "units": 5
      },
      "right": {
        "bags": 0,
        "units": 20
      }
    },
    "caption": "3x + 5 = 20 theo tỉ lệ: một bên có ba túi và năm quả cân, mặt kia là 20 quả cân. Lấy bỏ năm quả cân bằng nhau từ hai bên, sau đó là ba túi nặng mười lăm, vậy một túi có giá trị là 5."
  },
  "coordinates": {
    "spec": {
      "kind": "axes",
      "xMin": -1,
      "xMax": 4,
      "yMin": -1,
      "yMax": 6,
      "points": [
        {
          "at": [
            0,
            1
          ]
        },
        {
          "at": [
            1,
            3
          ]
        },
        {
          "at": [
            2,
            5
          ]
        }
      ],
      "lines": [
        {
          "from": [
            -1,
            -1
          ],
          "to": [
            2.5,
            6
          ]
        }
      ]
    },
    "caption": "y = 2x + 1 được rút ra: từ (0, 1), mỗi bước 1 về bên phải tăng thêm 2, sao cho các điểm nằm trên một đường thẳng. Đường dao động có nghĩa là tính toán sai trên biểu đồ, không phải là phát hiện mới."
  },
  "straight-lines": {
    "spec": {
      "kind": "axes",
      "xMin": -1,
      "xMax": 4,
      "yMin": -3,
      "yMax": 6,
      "lines": [
        {
          "from": [
            -1,
            -3
          ],
          "to": [
            3,
            5
          ]
        }
      ],
      "points": [
        {
          "at": [
            0,
            -1
          ],
          "label": "c"
        }
      ],
      "gradient": {
        "from": [
          1,
          1
        ],
        "to": [
          3,
          5
        ],
        "runWord": "ngang",
        "riseWord": "lên"
      }
    },
    "caption": "y = 2x − 1 với tam giác lên-chia-xuống: 4 lên cho 2 ở bên phải, do đó hệ số góc là 4  2 = 2. Đường thẳng cắt trục tung tại c = −1, dưới 0 một bậc."
  },
  "quadratics": {
    "spec": {
      "kind": "axes",
      "xMin": -6,
      "xMax": 1,
      "yMin": -2,
      "yMax": 8,
      "curve": {
        "a": 1,
        "b": 5,
        "c": 6
      },
      "points": [
        {
          "at": [
            -2,
            0
          ]
        },
        {
          "at": [
            -3,
            0
          ]
        }
      ],
      "lines": [
        {
          "from": [
            -2.5,
            -2
          ],
          "to": [
            -2.5,
            8
          ],
          "dashed": true
        }
      ]
    },
    "caption": "y = x² + 5x + 6 được rút ra từ các hệ số: đường cong cắt trục ngang ở −2 và −3, hai nghiệm được cho bởi phân tích thành nhân tử và điểm đỉnh nằm trên đường chấm chính xác ở giữa chúng. Các cặp câu trả lời không giao nhau với một trục như vậy nghĩa là đại số sai."
  },
  "surds": {
    "spec": {
      "kind": "surd-square",
      "total": 50,
      "parts": 25
    },
    "caption": "Một hình vuông có diện tích 50 được cắt thành 25 hình vuông bằng nhau: mỗi hình vuông nhỏ có diện tích 2 nên cạnh của nó là √2, hình vuông lớn gồm 5 hình vuông nhỏ trên mỗi cạnh. Do đó √50 = 5√2 - căn bậc hai là độ dài cạnh của hình vuông đã vẽ."
  },
  "completing-square": {
    "spec": {
      "kind": "rectangle",
      "heightParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "widthParts": [
        {
          "units": 1,
          "label": "x"
        },
        {
          "units": 3,
          "label": "3"
        }
      ],
      "emphasis": [
        "9"
      ]
    },
    "caption": "x² + 6x được vẽ dưới dạng hình: một hình vuông x nhân x cộng với hai dải 3 nhân x (mỗi dải 3x), có khoảng trống ở các góc mà chúng chưa gặp nhau. Số 9 được đánh dấu là góc bao phủ nó, nên x² + 6x + 9 = (x + 3)²."
  },
  "electricity-circuits": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            4,
            8
          ]
        }
      ],
      "gradient": {
        "from": [
          0,
          0
        ],
        "to": [
          4,
          8
        ],
        "runWord": "ngang",
        "riseWord": "lên"
      }
    },
    "caption": "Đồ thị cường độ dòng điện–hiệu điện thế của một điện trở cố định: đường thẳng đi qua gốc tọa độ, nên V tỉ lệ thuận với I. Hệ số góc của đường này là điện trở (8 V ÷ 4 A = 2 Ω)."
  },
  "moles-calcs": {
    "spec": {
      "kind": "chem",
      "variant": "mole"
    },
    "caption": "Một mol nước chứa 6,02 × 10²³ phân tử và có khối lượng 18 g. Một mol là số lượng hạt chứ không phải khối lượng; Khối lượng mol là cầu nối giữa việc đếm và cân đo."
  },
  "equations-stoich": {
    "spec": {
      "kind": "particles",
      "left": [
        {
          "atoms": [
            "H",
            "H"
          ],
          "count": 2
        },
        {
          "atoms": [
            "O",
            "O"
          ],
          "count": 1
        }
      ],
      "right": [
        {
          "atoms": [
            "O",
            "H",
            "H"
          ],
          "count": 2
        }
      ]
    },
    "caption": "2H₂ + O₂ → 2H₂O ở dạng hạt. Bên trái: hai phân tử hydro (bốn nguyên tử H) và một phân tử oxy (hai nguyên tử O). Bên phải: hai phân tử nước, mỗi phân tử có một O và hai H - lại là bốn H và hai O. Các nguyên tử chỉ được sắp xếp lại chứ không được tạo ra; hệ số 2 nhân đôi số lượng PHÂN TỬ nên số lượng nguyên tử không thay đổi."
  },
  "energy-changes": {
    "spec": {
      "kind": "energy-profile",
      "reaction": "H₂ + Cl₂ → 2HCl",
      "activation": 150,
      "delta": -185
    },
    "caption": "Giản đồ phản ứng cho H₂ + Cl₂ → 2HCl, sơ đồ và ngoài thang đo. Trục tung là năng lượng; R đánh dấu các chất phản ứng và P đánh dấu các sản phẩm. Đỉnh là trạng thái chuyển tiếp và Eₐ là năng lượng hoạt hóa - rào cản mà va chạm phải vượt qua. P nhỏ hơn R nên entanpy của sản phẩm nhỏ hơn: ΔH âm và phản ứng tỏa nhiệt. Rào cản được tạo ra chỉ để thể hiện một ý tưởng chứ không phải một giá trị có thể đo lường được."
  },
  "cells": {
    "spec": {
      "kind": "cell",
      "variant": "plant"
    },
    "caption": "Tế bào thực vật, có sơ đồ và không theo tỉ lệ. 1 nhân tế bào, chứa ADN; 2 tế bào chất, nơi xảy ra nhiều phản ứng; 3 không bào lớn, cố định, chứa đầy dịch tế bào; 4 lục lạp, chứa diệp lục; 5 ty thể, nơi hô hấp hiếu khí giải phóng năng lượng; 6 thành tế bào xenlulozơ, nằm ngoài màng. Thành tế bào cung cấp hình dạng và hỗ trợ; màng bên trong là một màng thấm chọn lọc điều chỉnh những gì đi vào và những gì đi ra ngoài."
  },
  "photosynthesis": {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 10,
      "yMin": 0,
      "yMax": 8,
      "xLabel": "cường độ ánh sáng",
      "yLabel": "tốc độ quang hợp",
      "points": [
        {
          "at": [
            0,
            0
          ]
        },
        {
          "at": [
            2,
            3
          ]
        },
        {
          "at": [
            4,
            5
          ]
        },
        {
          "at": [
            6,
            6
          ]
        },
        {
          "at": [
            8,
            6
          ]
        },
        {
          "at": [
            10,
            6
          ]
        }
      ]
    },
    "caption": "Tốc độ quang hợp so với cường độ ánh sáng. Các điểm tăng lên miễn là ánh sáng là yếu tố giới hạn, sau đó chững lại: sau đó các yếu tố khác, chẳng hạn như cacbon đioxit hoặc nhiệt độ, xác định giới hạn trên."
  },
  "circle-area-arc":   {
    "spec": {
      "kind": "pie",
      "sectorDegrees": 90,
      "slices": 4,
      "label": "một phần tư",
      "showDegrees": false
    },
    "caption": "Hình quạt tròn là một phần của cả đường tròn. Với góc 90°, nó bằng một phần tư diện tích và một phần tư chu vi: diện tích = (90/360)πr², độ dài cung = (90/360) × 2πr."
  },
  "work-power":   {
    "spec": {
      "kind": "axes",
      "xMin": 0,
      "xMax": 5,
      "yMin": 0,
      "yMax": 12,
      "xLabel": "thời gian (s)",
      "yLabel": "công thực hiện (J)",
      "lines": [
        {
          "from": [
            0,
            0
          ],
          "to": [
            5,
            10
          ]
        }
      ]
    },
    "caption": "Công suất là công thực hiện trong một giây. Đường thẳng này cho thấy 10 J được truyền trong 5 s, nên công suất là 2 W; độ dốc chính là công suất, và đường dốc hơn nghĩa là cùng một công được thực hiện trong thời gian ngắn hơn."
  },
  "sound-acoustics":   {
    "spec": {
      "kind": "wave",
      "cycles": 3,
      "amplitude": 42,
      "xLabel": "khoảng cách",
      "yLabel": "áp suất",
      "markers": [
        {
          "at": 0.083,
          "label": "nén"
        },
        {
          "at": 0.25,
          "label": "giãn"
        }
      ]
    },
    "caption": "Âm thanh là sóng áp suất: các hạt tập trung lại ở vùng nén và tách xa nhau ở vùng giãn. Sóng truyền năng lượng qua môi trường mà không mang theo các hạt, vì vậy hình dạng sóng di chuyển còn không khí thì không."
  },
  "addition":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 7,
      "to": 12
    },
    "caption": "Bắt đầu tại 7 và cộng thêm 5. Mũi tên di chuyển năm vị trí sang phải và dừng tại 12. Phép cộng là một bước di chuyển dọc theo trục số, và dấu của số quy định hướng di chuyển."
  },
  "subtraction":   {
    "spec": {
      "kind": "number-line",
      "min": 0,
      "max": 15,
      "from": 12,
      "to": 7
    },
    "caption": "Bắt đầu từ 12 và trừ đi 5. Mũi tên di chuyển sang trái năm đơn vị và dừng lại ở 7. Trừ một số dương là di chuyển sang trái, còn trừ một số âm sẽ đảo ngược hướng đó."
  },
  "division": {
    "spec": {"kind":"pie","sectorDegrees":120,"slices":3,"label":"12 ÷ 3 = 4","showDegrees":false},
    "caption": "Cả hình tròn là 12, được chia thành ba phần bằng nhau. Mỗi phần là 4, vì vậy 12 ÷ 3 = 4. Phép chia cho biết mỗi nhóm có bao nhiêu khi một tổng thể được chia đều."
  },
  "ratio": {
    "spec": {"kind":"pie","sectorDegrees":144,"slices":5,"label":"2 : 3","showDegrees":false},
    "caption": "Hình tròn là một tổng thể được chia thành năm phần bằng nhau. Hai phần được tô màu và ba phần không được tô màu, do đó tỉ lệ giữa phần được tô màu và phần không được tô màu là 2:3."
  },
  "rounding": {
    "spec": {"kind":"number-line","min":20,"max":30,"from":27,"to":30},
    "caption": "Số 27 cách 30 ba đơn vị và cách 20 bảy đơn vị, nên nó được làm tròn thành 30. Số chục gần nhất là đầu mút gần hơn của khoảng, không đơn thuần là số tiếp theo trên trục số."
  },
  "standard-form": {
    "spec": {"kind":"flow","nodes":[{"id":"form","label":"3.2 × 10⁴","kind":"start"},{"id":"move","label":"dịch chuyển dấu thập phân 4 hàng","detail":"số mũ của 10 cho biết số hàng cần dịch chuyển"},{"id":"plain","label":"32,000","kind":"end"}],"edges":[{"from":"form","to":"move"},{"from":"move","to":"plain"}]},
    "caption": "Một số, hai cách viết. Số mũ của 10 cho biết dấu thập phân dịch chuyển bao xa. Bốn hàng theo chiều dương biến 3.2 thành 32,000. Số mũ âm dịch chuyển dấu thập phân sang trái, và điều đó tạo ra một số nhỏ."
  },
  "inequalities": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":1,"points":[{"at":[2,0.5],"label":"2","open":true}],"lines":[{"from":[2,0.5],"to":[6,0.5],"arrow":true,"label":"x > 2"}],"xLabel":"x"},
    "caption": "Mũi tên đánh dấu mọi giá trị lớn hơn 2. Vòng tròn rỗng tại 2 cho thấy chính số 2 không nằm trong tập hợp. Một vòng tròn đặc sẽ bao gồm cả số đó."
  },
  "simultaneous": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,1],"to":[5,6],"label":"y = x + 1"},{"from":[0,5],"to":[5,0],"label":"y = -x + 5"}]},
    "caption": "Hai đường thẳng cắt nhau tại (2, 3). Điểm đó nằm trên cả hai đường thẳng, nên x = 2 và y = 3 là nghiệm của cả hai phương trình cùng một lúc. Không có điểm nào khác nằm trên cả hai đường thẳng. Cặp giá trị này là nghiệm duy nhất."
  },
  "sim-equations-quad": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":-1,"yMax":8,"xLabel":"x","yLabel":"y","curve":{"a":1,"b":-4,"c":3},"lines":[{"from":[0,-1],"to":[5,4],"label":"y = x - 1"}]},
    "caption": "Đồ thị của parabol y = x² − 4x + 3 và đường thẳng y = x − 1. Chúng cắt nhau tại hai điểm là (1, 0) và (4, 3). Cả hai điểm này đều thỏa mãn cả hai phương trình, nên nghiệm là các cặp giá trị."
  },
  "functions": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":12,"xLabel":"x","yLabel":"f(x)","lines":[{"from":[0,1],"to":[5,11],"label":"f(x) = 2x + 1"}]},
    "caption": "Vẽ đồ thị của f(x) = 2x + 1 theo x và f(x). Tại x = 2 thì đầu ra là 5. Mỗi đầu vào có chính xác một điểm trên đường thẳng, điều này làm cho quy tắc trở thành một hàm."
  },
  "trig-ratios": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Một tam giác vuông có hai chân 3 và 4 và cạnh huyền 5. Đứng ở góc đã đánh dấu thì cạnh đối diện là 3, cạnh kề là 4. Tiếp tuyến của góc đó là 3/4."
  },
  "trig-identity": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":6,"xLabel":"x","yLabel":"y","lines":[{"from":[0,0],"to":[5,5],"label":"y = x"},{"from":[0,6],"to":[6,0],"label":"y = 6 − x"}]},
    "caption": "Hai đồ thị sin và cos giống nhau. Chúng giao nhau ở nơi sinθ = cosθ. Điều đó xảy ra ở 45° trong góc phần tư thứ nhất. Điểm giao nhau là góc mà cả hai giá trị đều bằng nhau. Có một lối đi qua mỗi vòng 360°."
  },
  "circle-theorems": {
    "spec": {"kind":"circle","points":[{"angle":0,"label":"A"},{"angle":90,"label":"B"},{"angle":180,"label":"C"}],"chords":[[0,1],[1,2],[0,2]],"radii":[0,1],"angles":[{"at":"center","from":0,"to":1,"label":"2θ","radius":34},{"at":2,"from":0,"to":1,"label":"θ","radius":27}],"centerLabel":"O"},
    "caption": "Dây cung AB có hai bán kính là A và B. Góc ở tâm O được đánh dấu là 2θ. Góc tại C trên cùng một cung được ký hiệu là θ. Góc ở tâm gấp đôi góc ở cạnh."
  },
  "pythagoras": {
    "spec": {"kind":"right-triangle","legA":3,"legB":4,"labelA":true,"labelB":true,"labelC":false},
    "caption": "Hai cạnh ngắn hơn là 3 và 4. Cạnh huyền là cạnh đối diện với góc vuông và 3² + 4² = 5² nên độ dài của nó là 5. Hình ảnh đánh dấu mặt chưa biết thay vì in ra câu trả lời."
  },
  "angles-lines": {
    "spec": {"kind":"axes","xMin":0,"xMax":5,"yMin":0,"yMax":5,"lines":[{"from":[0,2],"to":[5,2],"label":"song song"},{"from":[0,4],"to":[5,4]},{"from":[0.5,0.5],"to":[4.5,4.5],"label":"ngang"}],"points":[{"at":[2,2],"label":"45°"},{"at":[4,4],"label":"45°"}]},
    "caption": "Một đường thẳng cắt hai đường thẳng song song. Hai góc được đánh dấu nằm ở cùng một góc tại mỗi điểm giao nhau nên cả hai đều là 45°. Các góc bằng nhau như thế này là bằng chứng cho thấy các đường thẳng song song."
  },
  "area-perimeter": {
    "spec": {"kind":"rectangle","widthParts":[{"units":5,"label":"5"}],"heightParts":[{"units":3,"label":"3"}]},
    "caption": "Hình chữ nhật 5 x 3 có diện tích 15 đơn vị vuông, được tìm bằng cách nhân các hàng và cột của nó; chu vi của nó là 5 + 3 + 5 + 3 = 16 đơn vị. Diện tích tính bề mặt, chu vi đo cạnh và cả nhãn bản vẽ."
  },
  "volume": {
    "spec": {"kind":"axes","xMin":0,"xMax":6,"yMin":0,"yMax":5,"lines":[{"from":[0,0],"to":[4,0],"label":"15cm"},{"from":[4,0],"to":[4,3],"label":"15cm"},{"from":[4,3],"to":[0,3]},{"from":[0,3],"to":[0,0]},{"from":[1,1],"to":[5,1],"label":"15cm"},{"from":[5,1],"to":[5,4]},{"from":[5,4],"to":[1,4]},{"from":[1,4],"to":[1,1]},{"from":[0,0],"to":[1,1]},{"from":[4,0],"to":[5,1]},{"from":[4,3],"to":[5,4]},{"from":[0,3],"to":[1,4]}]},
    "caption": "Một hình hộp chữ nhật có ba cạnh được dán nhãn 4 cm, 2 cm và 3 cm. Nhân chúng sẽ được 4 × 2 × 3 = 24 cm³, số hình lập phương 1 cm lấp đầy nó. Số đó là khoảng trống bên trong hộp."
  },
};

export function vietnamesePlanFigure<T extends { readonly spec: FigureSpec; readonly caption: string }>(
  conceptId: string,
  figure: T | null | undefined,
): T | { readonly spec: FigureSpec; readonly caption: string } | null | undefined {
  if (!figure) return figure;
  return VIETNAMESE_PLAN_FIGURES[conceptId] ?? figure;
}
