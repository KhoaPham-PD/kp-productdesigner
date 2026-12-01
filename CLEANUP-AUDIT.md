# Báo cáo rà soát phần dư và kế hoạch dọn dự án

Ngày rà soát: 11/11/2026. Đây là báo cáo trước khi dọn. Công việc đã được thực hiện theo yêu cầu tiếp theo; xem CLEANUP-RESULTS.md để biết trạng thái hiện tại.

## Phạm vi và giới hạn

Đã đọc entry HTML, cấu hình Vite/build, stylesheet và script đang được nhúng, scene Unicorn, toàn bộ cây public/src và script hỗ trợ. Đối chiếu tham chiếu trong HTML/CSS/JS/scene; không chỉ dựa vào tên thư mục. Danh sách ảnh/video dưới đây không có tham chiếu tìm được trong nguồn đang chạy. Chưa đo Coverage/Network bằng trình duyệt, vì vậy các thư viện Webflow và CSS động cần kiểm chứng runtime trước khi xóa. Không gọi các trang dự án bên ngoài là phần được triển khai bởi repo này.

## Kết quả chính

| Nhóm | Số file | Dung lượng | Mức chắc chắn |
|---|---:|---:|---|
| src/ (React scaffold và tài nguyên chưa nối vào trang) | 266 | 55.13 MiB | Không có entry tới src/main.jsx; README cũng xác nhận |
| Video cũ trong public/videos | 5 | 11.07 MiB | Không tìm thấy tham chiếu trong nguồn đang chạy |
| Ảnh cũ/biến thể/favicon/texture trong public/images | 50 | 3.58 MiB | Không tìm thấy tham chiếu trong nguồn đang chạy |
| Font nhị phân không được @font-face hiện tại dùng | 67 | 2.27 MiB | Giữ 3 font variable đang khai báo và giấy phép |
| logo.png, favicon.svg, icons.svg ở public | 3 | 0.88 MiB | Không có tham chiếu từ entry hiện tại; icons.svg chỉ dùng trong React mẫu |

Đây là số byte trên ổ đĩa, chưa gzip/brotli. Các nhóm public được Vite sao chép vào dist; src không đi vào build hiện tại. Không cộng dist/node_modules vào dung lượng code có thể loại bỏ.

## Code và cấu hình dư

- `src/main.jsx`, `App.jsx`, `App.css`, `index.css`: React starter không được index.html nạp; toàn bộ src/assets hiện không được entry thật sử dụng. Nên lưu trữ tài nguyên case study nếu sẽ dùng cho trang dự án tương lai, rồi mới bỏ khỏi repo triển khai.
- `react`, `react-dom`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react`: không phục vụ UI hiện tại. Chỉ gỡ cùng cập nhật vite.config.js, package.json, lockfile và cấu hình lint React. Giữ Vite và oxlint.
- index.html nhúng ScrollTrigger.min.js và SplitText.min.js hai lần mỗi thư viện. Xóa một thẻ nhúng cho mỗi file; cache có thể tránh tải byte lặp nhưng script cổ điển vẫn có thể bị thực thi lặp.
- `initDynamicTextCursor`, DOM `.cursor-bubble` và CSS cursor: không còn phần tử có data-cursor-hover sau khi bỏ View site. Hiện vẫn tạo tween, bắt mousemove/scroll và đo DOM; có thể bỏ cả cụm sau khi đối chiếu Webflow.
- FAQ auto-close: không còn phần tử data-click="faq"; initHighlightText: không còn data-highlight-text; initMaskTextScrollReveal nhánh heading: không còn data-split="heading"; hiệu ứng button-043: không còn phần tử data-button-043. Bỏ từng nhánh, giữ nhánh reveal hero đang dùng.
- `.nav_btn-wrap` đang display:none nhưng còn wrapper/CSS button-043. Cần gỡ theo cụm sau khi xác nhận không có điều khiển mobile phụ thuộc.
- Cal.eu embed vẫn được khởi tạo, không tìm thấy data-cal-link hoặc callsite mở booking trong HTML. Đề xuất bỏ nếu không có booking được Webflow kích hoạt; kiểm tra runtime trước. Đây là tải mạng bên thứ ba, khác với asset nằm yên trên ổ đĩa.
- CSS `.work_grid-wrap`, `.work_description-*`, `.work_img`, `.work_tag*`, `.work_number`, `.work_title`, logo `.svg-5/.svg-6`, FAQ, button-043 có nhiều rule từ thiết kế cũ. Chỉ là ứng viên cho tới khi kiểm tra selector động. GIỮ `.work_wrap`, `.work_divider`, `.container`, `.label`, `.hero_wrap` vì trang hiện tại vẫn dùng.
- `webflow.css`, `public/js/webflow.js`, jQuery: thư viện nền cũ có thể có phần dư nhưng chưa thể xóa toàn bộ; cần kiểm tra loader, menu, modal, tương tác Webflow ở mọi breakpoint.
- Logo hero có animation trong loaderComplete và một gsap.from riêng ghi chú Safari fix. Có khả năng chồng animation; kiểm tra Safari trước khi hợp nhất.
- Các nhánh shutter vertical/pixel và cấu hình hàng chỉ phục vụ mode khác; hiện còn wave ở hero. Dọn được sau khi chốt không dùng lại các mode khác; giữ init wave.
- `--chroma-accent` được khai báo nhưng không có nơi tiêu thụ tìm thấy. Một số giá trị rgba(24,24,24)/màu contour cũ còn cố định: đây là vấn đề đồng bộ màu, không phải tài nguyên không dùng.

## Font cần giữ

- `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff2`
- `public/fonts/Switzer/Switzer-Variable.woff2`
- `public/fonts/Switzer/Switzer-VariableItalic.woff2`

Switzer italic mới chỉ xác nhận được khai báo, chưa xác nhận glyph được dùng trong màn hình hiện tại; nên giữ ở đợt đầu. Giữ `public/fonts/CabinetGrotesk/License/FFL.txt`; giấy phép không phải file rác. Không xóa cả thư mục CabinetGrotesk vì wordmark/loader đang dùng.

## Công cụ và file hỗ trợ

- `scripts/finalize-build.mjs`: ĐANG DÙNG, tạo /en/index.html, phải giữ.
- `scripts/browser-qa.mjs`: còn test FAQ/ảnh dự án cũ, cần cập nhật thành kiểm tra Info/divider/ảnh About, contour, Chroma, Back to top, menu/modal và favicon. Script dựa vào Chrome debug port 9222.
- `scripts/mirror-reference.py`, `finish-mirror.py`, `vendor-runtime.py`, `mirror-report.json`: phục vụ nhập nguồn ban đầu, không cần chạy/build. Nên lưu vào tools/archive; không chạy lại vì có thể ghi đè nội dung đã sửa.
- README: mô tả nguồn cũ và FAQ/booking cần cập nhật sau cleanup.
- `.DS_Store`: metadata macOS, không cần đưa vào repo/public. Bổ sung ignore khi dọn.
- `dist/`: đầu ra build, có thể tái tạo; không dùng làm nguồn sửa. `node_modules/`: thư viện cài đặt, không xóa thủ công thay cho gỡ package. Giữ package-lock để tái lập build.
- Các file đã bị xóa từ trước như public/css/career.css và public/js/career.js là trạng thái có sẵn, không tính vào dung lượng dọn thêm.

## Ảnh/logo đang dùng cần giữ

Giữ ảnh About `public/images/about-avatar.webp`, banner trong public/images/career được inline --project-image tham chiếu, `public/logo-k.png` cho navbar, `public/logo-k-white.png` cho favicon. Giữ noise_1noise.avif nếu selector phủ noise vẫn hiện diện; ảnh davide/carusio còn được metadata tham chiếu cần rà lại nội dung SEO trước khi bỏ. Giữ scene Unicorn hiện tại: hero vẫn đang dùng. Giữ back-to-top.js, contour-background.js, project-chroma.js và nav-idle.js.

## Danh sách đầy đủ tài nguyên public đề xuất dọn

### Video — 5 file, 11.07 MiB

| File | KiB |
|---|---:|
| `public/videos/Jesuisvir-Showreel-1-1.mp4` | 3909.1 |
| `public/videos/Luca-Maglierie-Showreel-1-1.mp4` | 1624.7 |
| `public/videos/Omar-Essam-Showreel-1-1.mp4` | 3404.1 |
| `public/videos/Team-App-Showreel-1.mp4` | 268.6 |
| `public/videos/Vergnani-Clip-Casa-Compressed-1.mp4` | 2125.9 |

### Ảnh — 50 file, 3.58 MiB

| File | KiB |
|---|---:|
| `public/images/3d3f59f37055c5d4edcc649cd0990b30_iPhone-16-Pro-p-1080.webp` | 40.3 |
| `public/images/3d3f59f37055c5d4edcc649cd0990b30_iPhone-16-Pro-p-500.webp` | 13.4 |
| `public/images/3d3f59f37055c5d4edcc649cd0990b30_iPhone-16-Pro-p-800.webp` | 26.4 |
| `public/images/DSCF5224-p-1080.webp` | 29.7 |
| `public/images/DSCF5224-p-500.webp` | 10.8 |
| `public/images/DSCF5224-p-800.webp` | 20.1 |
| `public/images/DSCF5224.webp` | 54.3 |
| `public/images/HP-Design.jpg-p-1080.webp` | 128.3 |
| `public/images/HP-Design.jpg-p-500.webp` | 46.7 |
| `public/images/HP-Design.jpg-p-800.webp` | 89.7 |
| `public/images/HP-Design.jpg.webp` | 156.9 |
| `public/images/R-mockups-MacBook-Air-15-inch-small-p-500.webp` | 15.9 |
| `public/images/R-mockups-MacBook-Air-15-inch-small-p-800.webp` | 32.4 |
| `public/images/R-mockups-MacBook-Air-15-inch-small.webp` | 36.7 |
| `public/images/Screenshot-2026-07-15-144422-p-1080.webp` | 53.2 |
| `public/images/Screenshot-2026-07-15-144422-p-1600.webp` | 83.9 |
| `public/images/Screenshot-2026-07-15-144422-p-2000.webp` | 107.3 |
| `public/images/Screenshot-2026-07-15-144422-p-500.webp` | 19.1 |
| `public/images/Screenshot-2026-07-15-144422-p-800.webp` | 36.9 |
| `public/images/Screenshot-2026-07-15-144422.webp` | 126.4 |
| `public/images/Screenshot-2026-07-15-160500-p-1080.webp` | 87.9 |
| `public/images/Screenshot-2026-07-15-160500-p-1600.webp` | 138.8 |
| `public/images/Screenshot-2026-07-15-160500-p-2000.webp` | 177.9 |
| `public/images/Screenshot-2026-07-15-160500-p-500.webp` | 26.9 |
| `public/images/Screenshot-2026-07-15-160500-p-800.webp` | 56.4 |
| `public/images/Screenshot-2026-07-15-160500.webp` | 218.7 |
| `public/images/carusio-p-500.avif` | 5.4 |
| `public/images/carusio-p-800.avif` | 8.3 |
| `public/images/davide-p-500.avif` | 5.9 |
| `public/images/davide-p-800.avif` | 8.9 |
| `public/images/e5739d99d0e44d0c86fb8c6d981cbc4c_scene_2026-07-16-p-1080.webp` | 20.6 |
| `public/images/e5739d99d0e44d0c86fb8c6d981cbc4c_scene_2026-07-16-p-500.webp` | 7.9 |
| `public/images/e5739d99d0e44d0c86fb8c6d981cbc4c_scene_2026-07-16-p-800.webp` | 14.0 |
| `public/images/favicon-48.png` | 1.8 |
| `public/images/favicon-dark.png` | 1.1 |
| `public/images/favicon.png` | 1.1 |
| `public/images/grain.svg` | 0.4 |
| `public/images/iPhone-16-Pro.webp` | 44.3 |
| `public/images/img20230227_17424584-p-1080.webp` | 98.0 |
| `public/images/img20230227_17424584-p-1600.webp` | 212.2 |
| `public/images/img20230227_17424584-p-2000.webp` | 313.0 |
| `public/images/img20230227_17424584-p-2600.webp` | 477.7 |
| `public/images/img20230227_17424584-p-500.webp` | 19.9 |
| `public/images/img20230227_17424584-p-800.webp` | 49.7 |
| `public/images/img20230227_17424584.webp` | 491.4 |
| `public/images/paper-fibers.svg` | 0.6 |
| `public/images/scene_2026-07-16.webp` | 21.5 |
| `public/images/webclip-180.png` | 7.2 |
| `public/images/webclip-192.png` | 7.2 |
| `public/images/webclip.png` | 14.9 |

### Font nhị phân không được khai báo — 67 file, 2.27 MiB

| File | KiB |
|---|---:|
| `public/fonts/CabinetGrotesk/Fonts/OTF/CabinetGrotesk-Black.otf` | 36.8 |
| `public/fonts/CabinetGrotesk/Fonts/OTF/CabinetGrotesk-Bold.otf` | 37.3 |
| `public/fonts/CabinetGrotesk/Fonts/OTF/CabinetGrotesk-Extrabold.otf` | 37.5 |
| `public/fonts/CabinetGrotesk/Fonts/OTF/CabinetGrotesk-Extralight.otf` | 37.1 |
| `public/fonts/CabinetGrotesk/Fonts/OTF/CabinetGrotesk-Light.otf` | 36.9 |
| `public/fonts/CabinetGrotesk/Fonts/OTF/CabinetGrotesk-Medium.otf` | 36.9 |
| `public/fonts/CabinetGrotesk/Fonts/OTF/CabinetGrotesk-Regular.otf` | 37.1 |
| `public/fonts/CabinetGrotesk/Fonts/OTF/CabinetGrotesk-Thin.otf` | 36.4 |
| `public/fonts/CabinetGrotesk/Fonts/TTF/CabinetGrotesk-Variable.ttf` | 97.2 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Black.eot` | 37.1 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Black.ttf` | 60.4 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Black.woff` | 24.3 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Black.woff2` | 19.8 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Bold.eot` | 37.5 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Bold.ttf` | 61.4 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Bold.woff` | 24.9 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Bold.woff2` | 20.4 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Extrabold.eot` | 37.7 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Extrabold.ttf` | 61.2 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Extrabold.woff` | 25.2 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Extrabold.woff2` | 20.5 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Extralight.eot` | 37.4 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Extralight.ttf` | 62.6 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Extralight.woff` | 24.9 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Extralight.woff2` | 20.4 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Light.eot` | 37.2 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Light.ttf` | 62.4 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Light.woff` | 24.8 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Light.woff2` | 20.3 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Medium.eot` | 37.1 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Medium.ttf` | 62.1 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Medium.woff` | 24.7 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Medium.woff2` | 20.0 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Regular.eot` | 37.3 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Regular.ttf` | 61.9 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Regular.woff` | 24.9 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Regular.woff2` | 20.3 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Thin.eot` | 36.6 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Thin.ttf` | 62.2 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Thin.woff` | 24.0 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Thin.woff2` | 19.6 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Variable.eot` | 97.4 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Variable.ttf` | 97.2 |
| `public/fonts/CabinetGrotesk/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff` | 34.9 |
| `public/fonts/FunnelDisplay-VariableFont_wght.ttf` | 51.6 |
| `public/fonts/Geist-Bold.woff2` | 45.6 |
| `public/fonts/Geist-Medium.woff2` | 45.4 |
| `public/fonts/Geist-SemiBold.woff2` | 45.2 |
| `public/fonts/GeistMono-SemiBold.woff2` | 50.6 |
| `public/fonts/Switzer/Switzer-Black.woff2` | 14.7 |
| `public/fonts/Switzer/Switzer-BlackItalic.woff2` | 16.0 |
| `public/fonts/Switzer/Switzer-Bold.woff2` | 19.6 |
| `public/fonts/Switzer/Switzer-BoldItalic.woff2` | 16.6 |
| `public/fonts/Switzer/Switzer-Extrabold.woff2` | 19.7 |
| `public/fonts/Switzer/Switzer-ExtraboldItalic.woff2` | 16.7 |
| `public/fonts/Switzer/Switzer-Extralight.woff2` | 17.8 |
| `public/fonts/Switzer/Switzer-ExtralightItalic.woff2` | 16.5 |
| `public/fonts/Switzer/Switzer-Italic.woff2` | 16.0 |
| `public/fonts/Switzer/Switzer-Light.woff2` | 17.9 |
| `public/fonts/Switzer/Switzer-LightItalic.woff2` | 16.5 |
| `public/fonts/Switzer/Switzer-Medium.woff2` | 19.8 |
| `public/fonts/Switzer/Switzer-MediumItalic.woff2` | 16.7 |
| `public/fonts/Switzer/Switzer-Regular.woff2` | 16.3 |
| `public/fonts/Switzer/Switzer-Semibold.woff2` | 19.8 |
| `public/fonts/Switzer/Switzer-SemiboldItalic.woff2` | 16.6 |
| `public/fonts/Switzer/Switzer-Thin.woff2` | 16.1 |
| `public/fonts/Switzer/Switzer-ThinItalic.woff2` | 15.8 |

### Asset public khác — 3 file, 0.88 MiB

| File | KiB |
|---|---:|
| `public/favicon.svg` | 9.3 |
| `public/icons.svg` | 4.9 |
| `public/logo.png` | 886.9 |

## Kế hoạch xóa theo đợt

1. Chụp mốc hiện trạng desktop/tablet/mobile, kiểm tra runtime errors, Network, các tương tác chính; lập commit riêng không ghi đè thay đổi có sẵn.
2. Dọn asset public không tham chiếu, giữ giấy phép font. Build và kiểm tra ảnh/font/favicon không 404. So sánh kích thước dist.
3. Lưu trữ hoặc bỏ src/assets theo nhu cầu case study tương lai; gỡ React scaffold và dependencies đi kèm trong một thay đổi riêng; cập nhật Vite/lint/lockfile.
4. Bỏ nhúng script trùng, cursor cũ, các initializer không có target; kiểm chứng xem có thể bỏ Cal.eu embed. Kiểm tra lại menu, Privacy modal, loader và scroll.
5. Đo CSS Coverage qua các breakpoint và mọi trạng thái hover/focus/open/scroll trước khi dọn Webflow CSS/JS. Không xóa selector chỉ vì chưa xuất hiện trong DOM tĩnh.
6. Cập nhật README và browser QA, chạy build/lint, kiểm tra / và /en, so sánh hình trước/sau, kiểm tra console/network rồi mới chốt.

## Ảnh hưởng

- Dọn public giảm dung lượng build/upload/hosting; file không được request vốn không làm chậm tải trang trực tiếp.
- Dọn src/assets giảm dung lượng source/checkout, gần như không làm thay đổi dist hiện tại.
- Gỡ dependencies React giảm cài đặt và công việc bảo trì; chưa có React bundle chạy ở trang hiện tại nên không hứa giảm JavaScript tải về.
- Dọn script listener/callsite dư và tải bên thứ ba mới có thể giảm công việc CPU/mạng khi mở trang. Cần đo thực tế trước/sau.
- Rủi ro cao nhất là selector/interaction do Webflow sinh động, font dùng trong loader và các mode responsive; xử lý sau các asset độc lập.
