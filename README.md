# Portfolio — React + Vite

Portfolio dùng React, React Router và GSAP. Không có backend, API hay cơ chế xác thực
trong mã nguồn hiện tại. Nội dung dự án nằm trong JSX và JSON đi kèm từng trang.

## Chạy và kiểm tra

```sh
npm run dev
npm run lint
npm test
npm run build
```

Không cần cài thêm thư viện để chạy test: `npm test` dùng test runner của Node.

## Cấu trúc chính

- `src/routes/AppRouter.jsx`: các đường dẫn hiện có; `PageTransition` bọc router.
- `src/data/portfolio.js`: menu, lịch sử công việc và danh sách project của Home.
- `src/data/medigo-case-studies.js`: dữ liệu case study dùng ở Home và Medigo.
- `src/pages/home/home.jsx`: kết nối trạng thái Home, menu và các panel.
- `src/pages/home/hooks/`: intro, reveal chữ và điều hướng panel/cuộn.
- `src/components/project/`: khung trang, section, card và danh sách dùng chung.
- `src/pages/<project>/`: nội dung, JSON, gallery và CSS riêng của dự án.
- `src/utils/color.js`: quy tắc màu chữ của swatch, giữ nguyên thuật toán hiện có.
- `src/index.css`: màu, font, padding và thông số vị trí nút nổi dùng chung.

## Luồng hoạt động

Home có 4 panel: Home, About Me, Career Journey và My Work. Wheel, touch và phím
điều hướng được quản lý bởi `useHomeNavigation`. My Work mở từ mục 04 trong menu;
chọn mục menu chuyển panel ngay. `SCROLL TO VIEW` là chỉ dẫn.

Intro dùng khóa sessionStorage `portfolio-intro-seen`. Vào `/#career-journey` mở
thẳng Career Journey và bỏ qua intro. Hover công việc hiển thị project của công ty;
Medigo hiển thị các case study. Icon Back trên tất cả trang dự án về địa chỉ này.

Các trang chi tiết dùng `ProjectLayout`: cột tóm tắt 40%, cột nội dung 60%, mobile
xếp dọc. `useProjectReveal` quản lý hiệu ứng riêng cho từng page. Cấu trúc DOM,
class, thuộc tính reveal và thứ tự stylesheet là giao ước với GSAP/CSS: giữ chúng
khi tách component.

## Tài liệu liên quan

- [Layout trang dự án](src/pages/PROJECT_LAYOUT.md)
- [Hiệu ứng section](src/hooks/README.md)
- [Page transition](src/components/page-transition/README.md)
- [Phân chia logic Home](src/pages/home/README.md)
