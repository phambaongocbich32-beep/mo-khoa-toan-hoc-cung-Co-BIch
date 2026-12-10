# Math Magic Lab – Chặng 1 (Bài 53–55)

Học liệu tương tác Toán 4, Tập 2 (Chương trình GDPT 2018, SGK Kết nối tri thức) cho cuộc thi *Mở khóa Toán học 2026*.

Bản hiện tại là **Stage 11.6 r16 (cache `mml-shell-11.6-r16`)**. r15 đồng bộ một nguồn phiên bản (`js/content.js`, footer, Service Worker, README), lập bảng rà soát câu hỏi có kiểm tra tự động (`docs/QUESTION_AUDIT_R15.md`). Bốt Bốp không đè nội dung học (r14). Chi tiết: `docs/STAGE115_CHANGES.md`. Bản trước: r14 (`docs/STAGE114_CHANGES.md`).

Tài liệu theo giai đoạn: `docs/STAGE105_CHANGES.md` (Stage 10.5, ba bài 10 bước), `docs/STAGE104_CHANGES.md` (Stage 10.4, Bốt Bốp theo ngữ cảnh, r11), `docs/STAGE103_CHANGES.md` (Stage 10.3, bàn giao một phần), `docs/STAGE102_CHANGES.md` (Stage 10.2, bàn giao một phần), `docs/DESIGN_SYSTEM.md` (token và thành phần), `docs/STAGE101_CHANGES.md` (giai đoạn hiện tại, gồm cả phần chưa làm), `docs/STAGE10_CHANGES.md` (Stage 10), `docs/TEST_REPORT.md` (kết quả kiểm thử thực tế; mục Stage 10.1 ở cuối là kết quả hiện tại, các mục trước là lịch sử), `docs/STAGE95_CHANGES.md` (Stage 9.5). Các lượt trước: `docs/STAGE9_CHANGES.md` (Stage 9), `docs/STAGE91_CHANGES.md` (Stage 9.1), `docs/STAGE93_CHANGES.md` (Stage 9.3 và 9.3b), `docs/STAGE94_CHANGES.md` (Stage 9.4). Báo cáo Stage 1 (`docs/STAGE1_REPORT.md`) giữ làm lịch sử. Tài liệu Stage 3–8 không phản ánh trạng thái hiện tại.

## Đã hoàn thành (có kiểm thử)

- **Stage 10.1 (có kiểm thử, xem `docs/STAGE101_CHANGES.md`)**: biểu đồ Góc giáo viên từ nhật ký thật có lọc theo bài, Bốt Bốp đồng hành, bản đồ có hiệu ứng theo sự kiện, lời giới thiệu trò chơi, giảm chuyển động, và sửa khung kem trống khi in.
- **Stage 10 (có kiểm thử, xem `docs/STAGE10_CHANGES.md`)**: học tập thích ứng từ nhật ký câu trả lời thật (phân mức chỉ khi đủ 6 câu trở lên), kho sáu trò chơi dùng đáp án kiểm bằng tích chéo, trợ lý Bốt Bốp không lộ đáp án trước khi học sinh thử, và phần phân tích học tập trong Góc giáo viên với xuất CSV.
- **Ba vùng đất Bài 53, 54, 55**: dự đoán trước khi thao tác, mô hình trực quan (chia bánh, trục số, băng giấy, máy biến đổi, kéo thả), câu hỏi có ba cấp gợi ý và đáp án kiểm bằng tích chéo.
- **Quy trình khám phá 12 bước** cho mỗi bài: điều kiện hoàn thành riêng từng bước, lời giải thích riêng cho từng phương án (vì sao đúng hoặc vì sao chưa đúng, kèm gợi ý không lộ đáp án), thứ tự phương án được cố định theo từng câu để đáp án không luôn nằm ở vị trí đầu, lưu tiến trình, bước sau bị khóa cho tới khi bước trước đạt. Bước giải thích cần tự kiểm theo rubric (không phải máy chấm).
- **Ôn tập**: mỗi bước trắc nghiệm hoặc luyện nhập có lần sai hiện thành một dạng lỗi trong danh sách ôn tập, có nút xem lại bước và nút luyện tập bổ sung. Bài luyện lấy từ ngân hàng câu hỏi của bài, hoàn thành khi trả lời đúng mọi câu, và được lưu lại. Chỉ hiện nút luyện tập khi có bài thật.
- **Bản đồ Vương quốc Phân số**: cảnh vật, nhân vật, đường đi, điểm nhiệm vụ, vật phẩm, cổng và hiệu ứng mở khóa chạy một lần mỗi phiên.
- **Trang chủ, Nhật ký, Kho phiếu** (bốn nhóm phiếu, bộ lọc, xem trước, đáp án giáo viên, in A4).
- **Góc giáo viên**: tiêu chí quan sát có thể bỏ chọn và sửa mức, ghi chú minh chứng, xuất CSV quan sát, báo cáo từ dữ liệu thật (có trạng thái trống khi chưa có dữ liệu), dạng lỗi, số dạng đã luyện bổ sung, nội dung cần hỗ trợ, bảng số liệu luôn hiển thị (kể cả khi in), trình chiếu có phím, in A4 (đã kiểm tra tệp PDF thật, có đủ bảng).
- **Đánh giá đầu vào và đầu ra**, báo cáo so sánh, xuất CSV đánh giá.
- **Sao lưu và khôi phục**: kiểm tra tệp trước khi ghi, giữ bản tạm của tiến trình cũ, thông báo rõ khi lỗi.
- **Lưu trữ an toàn**: làm sạch dữ liệu theo từng trường, không ghi đè bản gốc khi dữ liệu hỏng, thông báo khi bộ nhớ đầy.
- **Service Worker ngoại tuyến**: cache đủ mọi tệp của ứng dụng, không trả HTML thay cho JavaScript hay CSS, kiểm chứng mất mạng trên Chrome thật.

## Đang làm

- Kiểm tra trên thiết bị thật: hiện chỉ kiểm thử trên Chrome headless với viewport mô phỏng.

## Chưa kiểm chứng trong môi trường này

- Trình đọc màn hình (NVDA, VoiceOver): chưa có môi trường để kiểm thử.
- Thiết bị cảm ứng thật: chỉ kiểm thử trên Chrome headless với viewport mô phỏng.
- Đối chiếu nhãn "Nội dung SGK" với bản in SGK: chưa làm được vì không có bản in.
- Đánh giá sư phạm của giáo viên về các câu luyện bổ sung: chưa có.
- Khung kem trống ở cuối trang 8 của PDF báo cáo giáo viên: chưa xác định được phần tử gây ra.

## Chưa làm (ngoài phạm vi hoặc chưa cần)

- Hoạt ảnh Bốt Bốp đi trên đường (hiện chỉ có bước nhảy khi vùng đổi).
- Bài luyện bổ sung lấy từ ngân hàng của bài nên có thể trùng với câu học sinh đã làm trong bài; chưa có bộ câu riêng cho ôn tập.
- Bài 53 chưa có câu nhập phân số trong ngân hàng; bài luyện nhập của bài này dùng đáp án đích của câu trắc nghiệm.
- Schema v2 và migration: chưa cần, schema v1 vẫn dùng.
- Học tập thích ứng hiện chỉ dựa trên nhật ký câu trả lời và quy tắc cố định (phân mức chỉ khi đủ 6 câu); chưa có mô hình học máy.

## Chạy thử ngay

Không cần cài đặt. Mở `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox, Safari).

Để thử Service Worker (ngoại tuyến) và thử trên điện thoại, chạy máy chủ tĩnh:

```bash
python3 -m http.server 8000
# rồi mở http://<địa-chỉ-máy>:8000 trên thiết bị
```

Service Worker chỉ đăng ký khi chạy qua `http(s)`; mở trực tiếp `file://` thì ứng dụng vẫn chạy nhưng không dùng được ngoại tuyến.

## Triển khai (GitHub Pages hoặc hosting tĩnh)

1. Đưa toàn bộ thư mục lên một kho GitHub.
2. Vào **Settings → Pages**, chọn nhánh chính và thư mục gốc `/`.
3. Truy cập địa chỉ Pages. Không cần khóa API hay máy chủ.

## Cấu trúc thư mục

```
index.html            Trang chính, sprite nhân vật SVG, khung điều hướng
sw.js                 Service Worker: danh sách SHELL và quy tắc tên cache mml-shell-<giai đoạn>-r<số>
css/style.css         Giao diện và design tokens (đáp ứng, giảm chuyển động)
js/math.js            Lõi toán học thuần (rút gọn, bằng nhau, nhân/chia, đọc phân số tiếng Việt)
js/ui.js              Thành phần tương tác: mô hình hình, chia bánh, trục số, băng giấy, kéo thả, câu hỏi có gợi ý
js/cycle.js           Quy trình 12 bước: nội dung, lời giải từng phương án, điều kiện hoàn thành, dạng lỗi ôn tập (thuần túy, không đụng DOM)
js/adaptive.js        Học tập thích ứng (Stage 10): phân mức từ nhật ký thật, dạng lỗi, xu hướng, đề xuất (thuần túy)
js/assistant.js       Trợ lý Bốt Bốp (Stage 10): khóa gợi ý trước khi thử, lời khen, nhiệm vụ kế tiếp (thuần túy)
js/games.js           Kho trò chơi (Stage 10): sáu máy trạng thái, kiểm đáp án bằng tích chéo, lưu kết quả (thuần túy)
js/gamesview.js       Giao diện Kho trò chơi và luyện tập (Stage 10, chỉ trình duyệt)
js/content.js         Nội dung ba vùng đất, đánh giá, phiếu, phiên bản (nguồn duy nhất)
js/data.js            Xuất CSV, sao lưu, làm sạch tiến trình (sanitizeState), báo cáo, bài luyện bổ sung từ ngân hàng
js/app.js             Điều hướng, bản đồ, quy trình 12 bước, Góc giáo viên, lưu và khôi phục
tests/                Kiểm thử Node (*.test.js) và kiểm thử trình duyệt (browser_*.py)
docs/                 Tài liệu theo giai đoạn, báo cáo kiểm thử, ảnh chụp
```

## Chạy kiểm thử

Kiểm thử Node không cần cài đặt thêm:

```bash
for t in math content assess data bop bop_art data_obs version worksheets cycle teacher design state sw math_audit review adaptive assistant games stage10_state charts access101 design102; do node tests/$t.test.js; done
```

Kiểm thử trình duyệt cần `google-chrome` và `playwright` (python). Chạy từng tệp:

```bash
python3 tests/browser_smoke.py
python3 tests/browser_stage103_home.py   # Stage 10.3: banner Vương quốc Phân số, nút, lâu đài, chồng lấn, giảm chuyển động
python3 tests/browser_stage102_home.py   # Stage 10.2: trang chủ, lời Bốt Bốp theo tiến trình, chạm 44px, bố cục
python3 tests/browser_stage101.py       # Stage 10.1: biểu đồ giáo viên, Bốt Bốp đồng hành, bản đồ theo sự kiện, giảm chuyển động, in
python3 tests/browser_stage10_games.py  # Stage 10: kho trò chơi, luật, lưu kết quả, nhật ký, Góc giáo viên, bố cục 360–1440px
python3 tests/browser_stage95.py        # ngoại tuyến thật, dữ liệu hỏng, bộ nhớ đầy, khôi phục và xóa có bản tạm
python3 tests/browser_stage95_review.py # ôn tập: dạng lỗi, luyện trắc nghiệm và luyện nhập, lưu sau khi tải lại, báo cáo
python3 tests/browser_stage95_layout.py # bố cục 360–1440px: tràn ngang, vùng bấm 44px, thanh đầu, câu hỏi đầu không bị che
python3 tests/capture_stage95.py        # chụp lại ảnh màn hình Stage 9.5 (không phải kiểm thử)
python3 tests/browser_stage94_cycle.py  # quy trình 12 bước
python3 tests/browser_stage94_teacher.py # Góc giáo viên, CSV thật, báo cáo, trình chiếu, PDF A4
python3 tests/browser_stage94_map.py    # hiệu ứng bản đồ
python3 tests/browser_stage93b_map.py   # bố cục bản đồ, responsive
python3 tests/browser_stage7_map.py     # bản đồ (ảnh chụp lưu vào docs/screenshots)
python3 tests/browser_stage5_sw.py      # Service Worker: vệ sinh cache, MIME
# và các tệp browser_* còn lại trong thư mục tests/
```

Các tệp `tests/shots/*.png` do `tests/browser_zones.py` sinh ra mỗi lần chạy. Thư mục này nằm trong `.gitignore` nên không được theo dõi trong Git.

## Lưu trữ dữ liệu

Tiến trình học nằm trong `localStorage` của trình duyệt trên thiết bị đang dùng. Dữ liệu không gửi đi đâu và không chứa họ tên học sinh.

| Khóa | Nội dung |
|---|---|
| `mml-stage1-v1` | Tiến trình hiện tại (schema v1). Không đổi tên khóa để giữ tương thích. |
| `mml-stage1-v1.ban-goc.<thời điểm>` | Bản gốc khi dữ liệu đọc được có vấn đề. Không bị ghi đè. |
| `mml-stage1-v1.truoc-khoi-phuc` | Bản tạm của tiến trình trước khi khôi phục sao lưu hoặc xóa tiến trình. |

Trường `cycle` (tiến trình quy trình 12 bước) là trường tùy chọn trong schema v1; tệp sao lưu cũ không có trường này vẫn đọc được. Có thể xóa tiến trình trong **Nhật ký**, và ứng dụng luôn giữ một bản tạm trước khi xóa.

## Quy ước nhãn nội dung

- **Nội dung SGK**: chỉ dùng cho nội dung đã đối chiếu với SGK Toán 4 Tập 2 (Kết nối tri thức).
- **Tình huống sáng tạo / Nhóm biên soạn**: cốt truyện, tình huống, câu hỏi và trò chơi do nhóm soạn. Nội dung mới của quy trình 12 bước dùng nhãn **Nhóm biên soạn** hoặc **Sáng tạo**, chưa gắn nhãn SGK.
- Nhãn "SGK" của các bước từ giai đoạn trước (Bài 53–55) được lấy từ học liệu đã cung cấp ở Chặng 1 nhưng chưa được đối chiếu lại trong giai đoạn này. Xem `docs/STAGE95_CHANGES.md`.

## Ghi nhận góp ý thực tiễn

- Cô Phạm Thị Ngọc Bich, Trường Tiểu học Đỗ Thúc Tịnh, Xã Hoà Tiến, Thành phố Đà Nẵng.

## Ghi chú về bản quyền

Nhân vật (MIKA, BỐT BỐP, GIÁO SƯ PHÂN SỐ, BÓNG MỜ) được vẽ bằng SVG thuần, là sáng tạo gốc. Không dùng hình ảnh có bản quyền chưa rõ nguồn.

## Ghi chú cho người phát triển

- Service Worker (`sw.js`) dùng mạng trước cho tệp ứng dụng và dùng cache khi mất mạng. Chỉ quản lý cache có tiền tố `mml-shell-`. Khi đổi bất kỳ tệp nào trong SHELL, tăng số `r` trong tên cache. `tests/sw.test.js` kiểm tra tên và danh sách SHELL so với `index.html`.
- Bước khám phá có trường `predict` khóa mô hình cho tới khi học sinh chọn một dự đoán.
- Khi thêm câu hỏi mới, đảm bảo không trùng câu hỏi có sẵn (`tests/cycle.test.js`) và mọi phương án nhiễu không tương đương đích (`tests/math_audit.test.js`).
- Không đưa API key hay thông tin nhạy cảm vào mã nguồn frontend.
