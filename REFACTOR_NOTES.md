# Ghi chú refactor

## Phạm vi

- Tách dữ liệu Home sang `src/data/portfolio.js`; tách kiểm tra phiên intro sang
  `src/pages/home/intro-session.js`.
- Tách ba nhóm effect của Home thành `useHomePanelReveals`, `useHomeIntro` và
  `useHomeNavigation`. Thứ tự gọi, nội dung effect, timing, sự kiện và cleanup
  giữ nguyên. Home giảm từ 633 xuống 162 dòng.
- Dùng chung `ProjectLayout`, `ProjectSection`, `ContentCard`, `ContentList` mà
  không thêm DOM wrapper. Hero và nội dung riêng vẫn thuộc từng trang.
- Gom thuật toán chọn màu chữ swatch vào `src/utils/color.js`.
- Bỏ import, ref và dữ liệu không dùng ở Nobiware/Nutifood sau khi đối chiếu
  lint và nơi tham chiếu. Không xóa component/file cũ chỉ vì hiện chưa import.
- Cập nhật README và tài liệu layout/hook; thêm `npm test` dùng Node test runner.

## Kiểm tra

- Trước refactor: build đạt; lint có 7 lỗi `no-unused-vars` đã có sẵn.
- Sau refactor: `npm run lint`, `npm test` và `npm run build` đạt.
- Hai test kiểm tra lựa chọn màu chữ trên nền sáng/tối và ngưỡng tương phản.
- Đối chiếu AST xác nhận phần thân cả ba effect Home giữ nguyên; chỉ đổi tên
  `goTo`/`openWork` thành `goToRef`/`openWorkRef` và khai báo dependencies ổn định.
- Toàn bộ 24 file CSS, nội dung JSON, lockfile, dependency và cấu hình Vite/ESLint
  không đổi. Không thay cấu hình triển khai.
- Chrome headless: đối chiếu trước/sau ở 1440×1000, 1024×900 và 390×844;
  gồm Home, menu, My Work, Career Journey, hover Medigo, 9 trang dự án/case study,
  Survey và Visual Design CMS. Ảnh tĩnh dùng reduced motion để tránh nhiễu animation.
- 48/48 ảnh cuối trùng bản gốc. Một lượt chụp Nobiware mobile khác đúng 1 pixel;
  chụp lại cả bản gốc và bản refactor cho kết quả giống nhau. Ảnh đầu vẫn được
  giữ trong thư mục kết quả. DOM và bounding box của mọi trường hợp không đổi;
  hai lượt gallery Nutifood có giá trị CSSOM `margin: auto` đã resolve khác nhau,
  nhưng vị trí, kích thước và pixel không đổi.
- Kiểm tra cùng 10 nhóm tương tác trên bản gốc và bản refactor: menu/focus trap/
  Escape; wheel/phím; hover công việc/case study/Back; Back trên 9 route; sticky
  summary/fixed Back; Survey/Target Users; gallery CMS; gallery Nutifood;
  responsive/touch; mở My Work và chọn dự án. Kết quả khớp, không có JS exception.
- Kiểm tra riêng intro có animation, lưu sessionStorage và bỏ qua intro khi
  quay lại: kết quả khớp bản gốc.

Bản gốc và kết quả kiểm tra lưu cục bộ tại `/tmp/portfolio-refactor-before`,
`/tmp/portfolio-refactor-after`, `/tmp/portfolio-refactor-behavior-*` và
`/tmp/portfolio-refactor-intro-*`. Không chứa credential.

## Lỗi có sẵn được giữ nguyên

Nút Up next của Nobiware điều hướng tới `/du-an-tiep-theo`, nhưng router chưa
khai báo route này. Không sửa trong lượt refactor để giữ nguyên hành vi hiện tại.

## Giới hạn

Chưa kiểm tra Safari, Firefox hoặc thiết bị di động thật. Các lượt so sánh
bao phủ những trang, kích thước và luồng liệt kê trên; không phải kiểm thử
mọi tổ hợp trạng thái hoặc mọi kích thước màn hình.
