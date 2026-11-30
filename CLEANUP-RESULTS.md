# Kết quả dọn dự án — 11/11/2026

Giai đoạn lịch sử: dự án hiện đã chuyển sang React, vẫn không phụ thuộc Webflow. Trạng thái mới nhất xem `REACT-MIGRATION.md`.

Lưu ý: Đây là đợt dọn asset đầu tiên. Sau đó Webflow/jQuery đã được gỡ hoàn toàn; trạng thái mới nhất xem `STANDALONE-MIGRATION.md`.

## Đã hoàn thành

- Lưu 294 ảnh (ảnh case study gốc và ảnh site cũ không dùng) vào `archives/case-study-images.tar.gz`, giữ nguyên đường dẫn tương đối. Đọc lại toàn bộ archive và đối chiếu SHA-256 với manifest trước khi xóa bản gốc. Archive nằm ngoài public và không đi vào dist.
- Bỏ `src/` React mẫu sau khi lưu ảnh; gỡ React, React DOM, plugin Vite React và hai package type React. Cập nhật Vite, lockfile và lint. Dependencies cấp đầu hiện chỉ còn Vite và oxlint.
- Bỏ 67 file font nhị phân không dùng, giữ Switzer Variable, Switzer Variable Italic và Cabinet Grotesk Variable WOFF2. Giữ giấy phép Cabinet Grotesk.
- Bỏ 5 video cũ, 50 ảnh/favicon/texture cũ, logo/icon không tham chiếu và metadata `.DS_Store`. Danh sách tài nguyên public đã xóa ở `archives/cleanup-removed-files.json`.
- Bỏ thẻ nhúng ScrollTrigger/SplitText lặp, script/DOM cursor View site, button-043 ẩn, nhánh FAQ, heading reveal và highlight không còn target. Giữ nhánh reveal hero, loader, nav hover/theme và modal đang dùng.
- Bỏ khởi tạo Cal.eu không còn trigger booking. Giữ nguyên nội dung Privacy hiện tại.
- Chỉ sau khi kiểm tra runtime trước/sau dọn asset: bỏ 59 rule CSS thuộc các component cũ (work cards, cursor, button-043, logo SVG cũ). Danh sách ở `archives/cleanup-removed-selectors.txt`.
- Giữ `webflow.js`, jQuery, `webflow.css`, normalize và CSS responsive dùng chung. Không xóa runtime động chỉ dựa vào DOM tĩnh.
- Giữ GSAP, ScrollTrigger, SplitText, CustomEase, Lenis, Unicorn scene/runtime và toàn bộ script contour, Chroma, Back to top, nav-idle đang dùng.
- Lưu script nhập nguồn một lần và mirror-report vào `archives/original-import-tools.tar.gz`; cập nhật README và browser QA theo trang hiện tại.

## Dung lượng

Số liệu là tổng byte file, chưa nén HTTP:

| Phần | Trước | Sau |
|---|---:|---:|
| public/ | 24.676.772 byte (23,53 MiB) | 5.975.633 byte (5,70 MiB) |
| Giảm public/ | | 75,8% |
| Bản build cuối | | Khoảng 5,8 MiB |

Archive ảnh khoảng 58,1 MiB vẫn được lưu trong repo theo yêu cầu bảo toàn case study. Vì vậy không coi dung lượng ảnh lưu trữ là dung lượng repo đã loại bỏ; lợi ích chính là giảm tài nguyên triển khai và source đang hoạt động.

## Kiểm chứng

- `npm run build`: thành công, xuất `/` và `/en/index.html`.
- `npm run lint`: thành công. Các vendor đã minify được loại khỏi lint, code tùy chỉnh vẫn được kiểm tra.
- Kiểm tra tĩnh 35 tham chiếu asset HTML/CSS: không có file thiếu.
- Trước khi dọn: Chrome headless tại 1440×1000, 834×1112, 390×844; lưu mốc bố cục và ảnh chụp.
- Sau dọn asset/script: cùng 3 viewport, cùng bộ kiểm tra đều đạt; không có runtime exception hoặc local HTTP lỗi.
- Bản production sau tinh gọn CSS: xem kết quả runtime cuối ở phần dưới.

Bộ kiểm tra bao gồm loader kết thúc, hero canvas và wave, contour được vẽ và biến dạng theo chuột ở thiết bị hỗ trợ hover, ảnh/About/4 đoạn/divider, Chroma reveal, Back to top, điều hướng anchor, mở/đóng modal Privacy và favicon. Kiểm tra cuối bổ sung ngưỡng 600px và tự ẩn 3 giây của Back to top.

Không đổi layout, nội dung hoặc thông số animation hiện có trong quá trình dọn. Kiểm tra trình duyệt giới hạn ở Chrome headless; không khẳng định đã thử Safari/Firefox hoặc thiết bị thật.

## Kết quả production cuối

Cả 3 viewport production đều PASS. Không có runtime exception hoặc response
asset localhost từ 400 trở lên. Tất cả metric bố cục ghi trước/sau khớp chính xác:
chiều cao trang 7987 / 9330 / 7865px, cấu hình cột About, divider, filter ảnh,
font đã tải, màu nền và trạng thái hiệu ứng.

Ảnh chụp và kết quả chi tiết trên máy: `/tmp/portfolio-cleanup-before/` và
`/tmp/portfolio-cleanup-production/`. Bản JSON kết quả trước/sau được lưu tại
`archives/cleanup-runtime-results.json`. Đã xem lại ảnh About desktop của bản
production; ảnh, divider, Info và 4 đoạn giữ bố cục như trước.
