# Vietnamese (vi) native-teacher review checklist

Batch 52, 16 December 2026. **Status: machine draft; no native Vietnamese
teacher has checked it.** Every lesson has `translations[language="vi"]` with
`status: "machine"` and no reviewer named. No learner testing has been done and
no learning gain is claimed. The pages show the Vietnamese and English draft
notices:

- `Bài học tiếng Việt này là bản nháp của máy; chưa có giáo viên người Việt bản ngữ nào kiểm tra.`
- `The Vietnamese is a draft awaiting a native Vietnamese teacher check.`

A native Vietnamese-speaking teacher should work through the rows below. Tick a
row only after checking the Vietnamese prose, the subject terms, the figure and
its caption/alt text, the marked checks and accepted answers, and (if audio is
enabled) listening to the clips. Source evidence and disputed terms are in
`reports/VIETNAMESE_SOURCES.md`.

- **Text source:** machine pass over the English lessons with formula
  placeholders (Google Translate web endpoint: `client=gtx` for short strings
  and `client=at` for the remaining longer strings after the first query bucket
  rate-limited), restored formulae, then a hand terminology pass.
- **Audio:** piper Vietnamese voice `rhasspy/piper-voices` `vi_VN/vais1000/medium`
  (espeak-ng `vi` phonemes; voice card dataset VAIS-1000, CC BY 4.0; rendered
  offline with piper-tts 1.9.2). Clips are checked into `public/audio/vi/` and
  catalogued in `audit/vietnamese-audio.json`; every clip was measured with
  ffprobe and decoded with ffmpeg, never played aloud. **No human has heard
  these clips.**
- **Draft notice shown on every Vietnamese page?** Check on `/concepts/<concept>?lang=vi`,
  `/lesson-html/<concept>?lang=vi`, `/learn/...` with teaching language `vi`,
  and `/api/vietnamese-lesson/<concept>`.

## 24-lesson checklist

Legend: **Text** = Vietnamese prose and terms; **Fig** = drawn figure exists
and its caption/alt text names the values; **Checks** = at least 3 marked checks,
English keys still accepted plus Vietnamese comma variants; **Audio** = listen
to all frames and the marked-check instruction clip for the subject.

| # | Concept / page | File | Terms to confirm against sources | Text | Fig | Checks | Audio |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `place-value` — Giá trị theo vị trí | `lib/lessons/authored/vi/place-value.ts` | chữ số, hàng, giá trị theo vị trí (**cần xác nhận** title), dạng khai triển (**cần xác nhận**) | ☐ | ☐ | ☐ | ☐ |
| 2 | `multiplication` — Phép nhân | `lib/lessons/authored/vi/multiplication.ts` | phép nhân, thừa số, tích, nhóm bằng nhau (**cần xác nhận** wording) | ☐ | ☐ | ☐ | ☐ |
| 3 | `negatives` — Số nguyên âm | `lib/lessons/authored/vi/negatives.ts` | số nguyên âm, số nguyên, trục số, số đối, giá trị tuyệt đối | ☐ | ☐ | ☐ | ☐ |
| 4 | `fractions` — Phân số | `lib/lessons/authored/vi/maths-fractions.ts` | phân số, tử số, mẫu số, phân số bằng nhau, phân số đơn vị (**cần xác nhận**), hỗn số, phân số lớn hơn 1 | ☐ | ☐ | ☐ | ☐ |
| 5 | `fraction-ops` — Các phép tính với phân số | `lib/lessons/authored/vi/fraction-ops.ts` | cộng/trừ/nhân/chia phân số, mẫu số chung, phân số nghịch đảo (**cần xác nhận**), rút gọn | ☐ | ☐ | ☐ | ☐ |
| 6 | `factors-primes` — Ước, bội và số nguyên tố | `lib/lessons/authored/vi/factors-primes.ts` | ước, bội, số nguyên tố, hợp số, ƯCLN, BCNN, phân tích ra thừa số nguyên tố | ☐ | ☐ | ☐ | ☐ |
| 7 | `decimals` — Số thập phân | `lib/lessons/authored/vi/decimals.ts` | số thập phân, hàng phần mười/trăm/nghìn, số thập phân hữu hạn, số thập phân vô hạn tuần hoàn | ☐ | ☐ | ☐ | ☐ |
| 8 | `percentages` — Tỉ số phần trăm | `lib/lessons/authored/vi/percentages.ts` | tỉ số phần trăm, phần trăm, tăng/giảm theo tỉ số phần trăm | ☐ | ☐ | ☐ | ☐ |
| 9 | `order-ops` — Thứ tự thực hiện phép tính | `lib/lessons/authored/vi/order-ops.ts` | thứ tự thực hiện phép tính, dấu ngoặc, biểu thức số | ☐ | ☐ | ☐ | ☐ |
| 10 | `indices-intro` — Lũy thừa: nhập môn | `lib/lessons/authored/vi/maths-indices-intro.ts` | lũy thừa, cơ số, số mũ, số mũ nguyên âm, nghịch đảo | ☐ | ☐ | ☐ | ☐ |
| 11 | `algebra-expressions` — Biểu thức đại số | `lib/lessons/authored/vi/maths-algebra-expressions.ts` | biểu thức đại số, hạng tử, hệ số, biến số, hằng số, đơn thức, đa thức | ☐ | ☐ | ☐ | ☐ |
| 12 | `algebra-expand` — Khai triển biểu thức đại số | `lib/lessons/authored/vi/maths-algebra-expand.ts` | khai triển, hằng đẳng thức, bình phương của một tổng/hiệu, hiệu hai bình phương, phân tích đa thức thành nhân tử, nhân tử chung | ☐ | ☐ | ☐ | ☐ |
| 13 | `linear-equations` — Phương trình bậc nhất một ẩn | `lib/lessons/authored/vi/maths-linear-equations.ts` | phương trình bậc nhất một ẩn, nghiệm, vế trái/vế phải, phương trình tương đương, ẩn số | ☐ | ☐ | ☐ | ☐ |
| 14 | `coordinates` — Tọa độ | `lib/lessons/authored/vi/maths-coordinates.ts` | mặt phẳng tọa độ Oxy, trục hoành Ox, trục tung Oy, gốc tọa độ, hoành độ/tung độ, góc phần tư; chấm tọa độ (x; y) | ☐ | ☐ | ☐ | ☐ |
| 15 | `straight-lines` — Đường thẳng và hệ số góc | `lib/lessons/authored/vi/maths-straight-lines.ts` | hàm số bậc nhất, hệ số góc, tung độ gốc (**cần xác nhận**), song song, vuông góc | ☐ | ☐ | ☐ | ☐ |
| 16 | `quadratics` — Phương trình bậc hai | `lib/lessons/authored/vi/maths-quadratics.ts` | phương trình bậc hai một ẩn, biệt thức Δ (**cần xác nhận**), nghiệm, nghiệm kép, parabol, đỉnh, trục đối xứng | ☐ | ☐ | ☐ | ☐ |
| 17 | `surds` — Căn thức | `lib/lessons/authored/vi/maths-surds.ts` | căn bậc hai, căn bậc hai số học, căn thức bậc hai, số vô tỉ, trục căn thức ở mẫu, biểu thức liên hợp (**cần xác nhận**) | ☐ | ☐ | ☐ | ☐ |
| 18 | `completing-square` — Hoàn thành bình phương | `lib/lessons/authored/vi/maths-completing-square.ts` | hoàn thành bình phương (**cần xác nhận**; official wording not located), bình phương của một tổng/hiệu, giá trị nhỏ nhất/lớn nhất | ☐ | ☐ | ☐ | ☐ |
| 19 | `electricity-circuits` — Mạch điện | `lib/lessons/authored/vi/physics-circuits.ts` | mạch điện, đoạn mạch nối tiếp/song song, cường độ dòng điện, hiệu điện thế, điện trở, điện trở tương đương, định luật Ôm, ampe kế, vôn kế | ☐ | ☐ | ☐ | ☐ |
| 20 | `moles-calcs` — Tính toán số mol | `lib/lessons/authored/vi/chemistry-moles-calcs.ts` | mol, số mol, khối lượng mol, thể tích mol, hằng số Avogadro, điều kiện chuẩn (24,79 L/mol), nồng độ mol | ☐ | ☐ | ☐ | ☐ |
| 21 | `equations-stoich` — Phương trình hóa học và tính theo phương trình hóa học | `lib/lessons/authored/vi/chemistry-equations.ts` | phương trình hóa học, cân bằng, hệ số, chỉ số (**cần xác nhận**), chất phản ứng/sản phẩm, tỉ lệ mol, chất phản ứng hết/chất dư, bài kiểm tra thêm `a3` (32 g CH₄ → 88 g CO₂) | ☐ | ☐ | ☐ | ☐ |
| 22 | `energy-changes` — Biến đổi năng lượng | `lib/lessons/authored/vi/chemistry-energy-changes.ts` | phản ứng tỏa nhiệt/thu nhiệt, biến thiên enthalpy, enthalpy tạo thành, điều kiện chuẩn, phương trình nhiệt hóa học, năng lượng liên kết, năng lượng hoạt hóa (**cần xác nhận**), chất xúc tác | ☐ | ☐ | ☐ | ☐ |
| 23 | `cells` — Tế bào | `lib/lessons/authored/vi/biology-cells.ts` | tế bào, màng tế bào/màng sinh chất, thành tế bào, tế bào chất, nhân, ti thể, lục lạp, không bào, ribôxôm, bộ máy Gôngi, bào quan, tế bào nhân thực/nhân sơ, bán thấm | ☐ | ☐ | ☐ | ☐ |
| 24 | `photosynthesis` — Quang hợp | `lib/lessons/authored/vi/biology-photosynthesis.ts` | quang hợp, diệp lục, lục lạp, khí khổng, tế bào bảo vệ (**cần xác nhận**), mạch gỗ, mạch rây, pha sáng/pha tối (**cần xác nhận**), chất nền (stroma), tilacoit, grana, glucose, tinh bột, xenlulôzơ, oxygen, carbon dioxide, yếu tố giới hạn (**cần xác nhận**) | ☐ | ☐ | ☐ | ☐ |

## General checks before signing off

- [ ] All 24 lesson titles and the 15 other concepts' Vietnamese labels read as
  school Vietnamese, not machine calques.
- [ ] The Vietnamese and English draft notices are visible on all 24 pages in
  both `/concepts/<concept>?lang=vi` and `/lesson-html/<concept>?lang=vi`, and
  the API `/api/vietnamese-lesson/<concept>` returns the Vietnamese notice.
- [ ] `/learn` fetches Vietnamese lessons only when the profile's teaching
  language is `vi`; `/learn` in English does not load them.
- [ ] 320 px layout: no clipped text, no horizontal page overflow, page
  `lang="vi"` and `dir="ltr"`, formulas LTR, line-height at least 1.8 on prose
  at 320 px.
- [ ] Every lesson has a drawn figure and its caption/alt text names the values
  in the drawing.
- [ ] Every lesson has at least three marked checks; English answer keys still
  pass; Vietnamese decimal comma answers (for example `0,75`) are accepted where
  a decimal answer is expected.
- [ ] Every audio clip in `public/audio/vi/` is listened to; pronunciation of
  Vietnamese diacritics, regional accent, numbers, decimals, fractions,
  percentages, chemical names and units are checked. Dropped characters recorded
  in `audit/vietnamese-audio.json` are reviewed.
- [ ] No learning-gain claim is added anywhere.
- [ ] When the review is done, the reviewer updates `translations` with
  `status: "human-reviewed"` and their name; until then the lessons stay
  `status: "machine"` with no reviewer.

## Taught-path review focus

The 24 draft lessons now carry the same question-first taught path as the English and Indonesian sets: a hook, a why, four explanation sections with opening questions and quick checks, key terms and a recap. A native Vietnamese teacher should check these points first:

- Every key term in the table `Taught-path key terms used in the 24 Vietnamese lessons` in `reports/VIETNAMESE_SOURCES.md`, especially the terms marked **cần người duyệt xác nhận** there and in the table above.
- The wording of the opening questions, the four choices and the feedback lines, to make sure no choice or explanation leaks the answer or uses an unnatural calque.
- The shortened recap questions and the section headings, which were rewritten for natural Vietnamese rather than translated word for word.
- The figure descriptions and plan-figure captions in `lib/lesson-frame-figures-vi.ts` and `lib/lesson-plan-figures-vi.ts`, including unit names (`jun`, `vôn`, `ampe`, `ôm`) and decimal-comma notation.
- All spoken audio, including the re-rendered taught-path clips, before any claim of human listening.

## Glossary terms from the nine later draft lessons (machine draft, awaiting native-speaker review)

These taught key terms come from the nine draft lessons appended after the first 24 (sound-acoustics, circle-area-arc, work-power, addition, subtraction, division, ratio, proportion, rounding). They are machine translations, kept in their local forms, and are recorded here for native-speaker review.

- sóng dọc
- nén
- dãn
- môi trường truyền
- tần số
- biên độ
- độ to
- decibel
- tiếng vang
- sóng dừng
- nút
- bụng sóng
- hình quạt
- bán kính
- cung
- chu vi đường tròn
- độ dài cung
- nửa đường tròn
- đường kính
- đơn vị vuông
- công suất
- oát
- công suất trung bình
- hiệu suất
- đầu ra có ích
- đầu vào tổng cộng
- đổi đơn vị
- kết hợp
- phép trừ
- chênh lệch
- tổng thể
- mượn
- chia sẻ
- nhóm lại
- số dư
- cách đặt tính
- chuyển số dư
- số chia
- tỉ số tương đương
- dạng tối giản
- mô hình sơ đồ thanh
- tỉ lệ thuận
- hệ số tỉ lệ
- tốc độ đơn vị
- thương số
- tỉ lệ nghịch
- tích không đổi
- ngày-công
- độ chính xác
- gần nhất
- chính giữa
- quy ước
- hòa
