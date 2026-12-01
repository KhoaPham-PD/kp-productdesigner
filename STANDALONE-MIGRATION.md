# Chuyển dự án sang HTML/CSS/JavaScript độc lập

Giai đoạn lịch sử: dự án hiện đã chuyển sang React, vẫn không phụ thuộc Webflow. Trạng thái mới nhất xem `REACT-MIGRATION.md`.

Ngày hoàn tất: 11/11/2026.

## Các bước đã thực hiện

1. Ghi mốc giao diện và hành vi trước khi thay đổi tại desktop, tablet, mobile; thêm ảnh chụp và snapshot computed style.
2. Chặn riêng Webflow runtime và jQuery trong Chrome, kiểm tra đủ ba viewport. Loader, hero, wave, contour, Chroma, Back to top, điều hướng và Privacy modal đều hoạt động khi hai thư viện bị chặn.
3. Xóa `public/js/webflow.js`, jQuery và các thẻ nhúng. Không có package nào thay thế hai runtime này.
4. Thay `webflow.css` bằng `public/css/base.css` gồm các giá trị mặc định thực sự đang dùng: box sizing, body, ảnh, heading/paragraph/list, link dạng inline và wrapper embed. Bỏ toàn bộ icon font/component CSS của framework.
5. Chuyển các quy tắc thiết kế riêng sang `public/css/site.css`, giữ thứ tự, giá trị, media query và specificity của những selector đang dùng.
6. Bỏ `data-wf-*`, bootstrap `w-mod-*`, editor hooks và class `w-*`. Đổi 8 ID bố cục đang dùng sang tên riêng, chuyển selector tương ứng; bỏ 94 nhánh selector ID không còn phần tử.
7. Giữ hành vi xác định thiết bị cảm ứng bằng code native. Viết `public/js/site.js` để giữ trạng thái logo theo đường dẫn: `/en` và `/` trước đây có padding khác nhau do runtime cũ tự cập nhật class current.
8. Chỉnh metadata cũ đang ghi Webflow/Italy và hình của website nguồn sang thông tin Product Designer ở Ho Chi Minh City, ảnh About cục bộ; bỏ canonical trỏ sang website nguồn. Nội dung hiển thị trong các section không đổi.
9. Cập nhật README, cấu hình lint và browser QA. QA mặc định kiểm tra không có Webflow/jQuery globals, markup hoặc resource request.

## Phần được giữ nguyên

Sáu khối JavaScript inline điều khiển hành vi/animation hiện có khớp từng byte
trước/sau. Các script contour, Chroma, Back to top và nav-idle, scene Unicorn,
GSAP/ScrollTrigger/SplitText/CustomEase và Lenis không bị thay đổi.

Trang không yêu cầu tài khoản, hosting, script hay stylesheet Webflow.
`normalize.css` chỉ là normalization CSS chạy trực tiếp trong trình duyệt.

## Kiểm tra và đối chiếu

- Runtime đầy đủ: 1440×1000, 834×1112, 390×844.
- Responsive bổ sung: rộng 375, 479, 480, 767, 768, 991, 992, 1280 và 1920px.
- Các metric chính tại cả 12 kích thước khớp trước/sau: chiều cao trang,
  chiều rộng, số cột About, divider, filter ảnh, màu nền, font đã tải và trạng thái hiệu ứng.
- Snapshot CSS của các thành phần được đối chiếu. Một số truy vấn auto margin
  của khối sticky chưa vào viewport trả về giá trị khác nhau giữa các lượt
  render; quy tắc CSS giữ nguyên và khi hiển thị, khối vẫn được flex căn giữa.
  Ảnh contour đã được xem lại để kiểm tra vị trí chữ.
- Ảnh Career khớp từng pixel ở cả ba viewport chính. Ảnh About desktop khớp
  từng pixel; tablet/mobile chỉ khác trong vùng nút Back to top đang hiện/ẩn
  theo thời gian. Nội dung tĩnh ngoài vùng này khớp. Ảnh hero/contour có sai
  khác theo thời điểm lấy mẫu animation và vị trí/độ đàn hồi con trỏ.
- Production tại `/` và `/en`: tất cả kiểm tra đều PASS, không có uncaught
  JavaScript exception hoặc response asset localhost từ 400 trở lên.
- Kiểm tra 34 tham chiếu asset HTML/CSS: không có file thiếu.
- Build không có file Webflow hoặc jQuery. Hai entry `/` và `/en` xuất cùng nội dung.
- `npm run build`, `npm run lint`, `git diff --check`: thành công.

Kết quả JSON: `archives/standalone-migration-results.json`.
Ảnh chụp/snapshot trên máy nằm trong các thư mục `/tmp/no-webflow-before`,
`/tmp/no-webflow-after`, `/tmp/no-webflow-production`,
`/tmp/no-webflow-before-breakpoints` và `/tmp/no-webflow-after-breakpoints`.

Kiểm tra được thực hiện trên Chrome headless, không phải Safari/Firefox hoặc
thiết bị thật. Các điều kiện responsive và code animation gốc được giữ nguyên.

## Dung lượng

Lớp CSS/runtime cũ gồm framework CSS, CSS trang, Webflow JS và jQuery:
505.928 byte. Phần thay thế `base.css`, `site.css`, `site.js`: 31.850 byte.
Giảm 474.078 byte, khoảng 463 KiB chưa gzip. Bản build cuối khoảng 5,44 MiB.
Ảnh case study đã lưu trữ từ đợt dọn trước vẫn được bảo toàn ngoài public.
