# Chuyển portfolio sang React

## Kết quả

Trang đã dùng React 19 + Vite, với JSX thực và các component riêng cho từng
section. Nội dung Career Journey được render từ dữ liệu. Không dùng Webflow,
jQuery hoặc cơ chế nhúng nguyên trang HTML vào React.

Bản production được dựng HTML bằng `react-dom/server` lúc build rồi hydrate
bằng `react-dom/client`. `/` và `/en` là file tĩnh, không cần backend Node.

## Tổ chức file

- `src/pages/HomePage.jsx`: ghép toàn bộ trang Home.
- `src/main.jsx`: client entry, CSS imports, hydration/StrictMode.
- `src/entry-server.jsx`: renderer dùng trong quá trình build.
- `src/components/PageLoader.jsx`, `SiteHeader.jsx`, `PrivacyModal.jsx`.
- `src/components/HeroSection.jsx`, `ContourSection.jsx`, `AboutSection.jsx`.
- `src/components/CareerJourneySection.jsx`, `SiteFooter.jsx`, `BackToTopButton.jsx`.
- `src/components/career/CareerJob.jsx`, `CareerProjectCard.jsx`.
- `src/data/careerJourney.js`: công ty, thời gian, link và ảnh dự án.
- `src/styles/about-section.css`, `career-journey.css`, `contour-section.css`, `back-to-top-button.css`: style riêng tương ứng.
- `src/styles/portfolio-layout.css`: layout/typography/responsive dùng chung.
- `src/styles/site-overrides.css`, `responsive-scale.css`, `animation-states.css`: các quy tắc tùy chỉnh và trạng thái hiệu ứng.
- `src/hooks/usePortfolioEffects.js`: vòng đời hiệu ứng của trang.
- `src/animations/`: các module có tên theo chức năng, như `heroLoader.js`, `heroBackground.js`, `chromaGrid.js`, `contourBackground.js`, `backToTop.js`.

Bảng đầy đủ để tìm JSX/CSS theo khu vực nằm trong README.

## Giữ giao diện và hành vi

Giữ markup/class đang phục vụ CSS và các selector animation, nội dung, link,
ảnh/font/vendor, shader hero, thông số duration/easing, breakpoint, màu sắc và
các khoảng cách hiện có. CSS được chuyển thành các file nguồn có tên rõ ràng,
gom/minify khi build. Các public script tự chạy được chuyển thành module hiệu
ứng khởi tạo sau khi React mount.

Không cập nhật React state ở mỗi frame. GSAP, canvas và Lenis làm việc trong
scope được sở hữu bởi một lần mount. Scope dọn event listener, timer,
requestAnimationFrame, observer, SplitText, matchMedia, tween/ScrollTrigger và
các trạng thái DOM khi unmount.

Scene WebGL có quản lý tham chiếu riêng cho StrictMode, chờ các callback
khởi tạo của vendor hoàn tất trước khi hủy renderer và giữ registry qua HMR.
Không sửa vendor hay thay hình thức chuyển động của nền.

## Xác minh

- Build production, lint và kiểm tra whitespace: thành công.
- Production HTML chứa đầy đủ nội dung React prerendered; không còn placeholder.
- React hydrate root; không có hydration error/console error trong bộ QA cuối.
- Hai trang `/` và `/en` có cùng HTML xuất ra; 27 tham chiếu asset trong HTML/CSS production đều có file tương ứng.
- Kiểm tra tương tác đầy đủ tại 1440×1000, 834×1112, 390×844.
- Kiểm tra responsive thêm tại 375, 479, 480, 767, 768, 991, 992, 1280, 1920px.
- Các metric bố cục chính ở cả 12 kích thước khớp bản HTML: chiều cao, chiều
  rộng, cột About, divider, filter ảnh, font, màu nền và trạng thái hiệu ứng.
- Ảnh About và Career khớp từng pixel ở cả 3 kích thước chính. Hero/contour
  được kiểm tra tương tác; ảnh có chênh lệch nhỏ theo thời điểm lấy mẫu animation.
- Loader, hero canvas, wave, contour biến dạng theo chuột, Chroma reveal,
  Back to top (600px, 3 giây, cuộn lên), điều hướng, Privacy modal và favicon đều đạt.
- Development StrictMode: không có lỗi runtime hoặc canvas/panel bị tạo trùng.
- Hủy mount sớm ở 0/10/50ms rồi mount lại: đạt. Khi unmount cuối, WebGL scene,
  contour canvas, wave panel và ScrollTrigger đều về 0, Lenis được hủy.

Ở development, một số lần ảnh lazy tải sớm hơn production nên chiều cao đo
trước khi scroll có thể đã bao gồm ảnh. Kích thước/thiết kế khi ảnh hiển thị giữ
nguyên; ảnh production sau khi scroll đã được so sánh pixel với mốc HTML.

Bộ kiểm tra dùng Chrome headless, không thay thế kiểm tra thiết bị thật hoặc
Safari/Firefox. Ảnh chụp/snapshot còn ở `/tmp/react-migration-*`; dữ liệu kết quả
được lưu trong `reports/react-migration/runtime-verification.json`.

## Hiệu năng

Đã đo cold-cache 3 lượt mỗi profile cho mỗi phiên bản, cùng server và điều kiện
CPU/mạng, có HTTP compression. Xem `PERFORMANCE-REPORT.md` và JSON đi kèm.
React giảm request nhưng tăng JavaScript; thời gian loader mobile giả lập tăng
khoảng 0,55 giây. HTML prerender giúp giữ first paint gần mức cũ. Không coi việc
chuyển React là bằng chứng trang nhanh hơn ở mọi chỉ số.

Ảnh case study lưu trữ ở `archives/` được giữ nguyên và không đi vào build.
