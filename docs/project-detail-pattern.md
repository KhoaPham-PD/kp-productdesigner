# Chuẩn trang chi tiết dự án

Dùng trang `/cms` làm mẫu cho các trang chi tiết dự án tiếp theo. Đây là cấu trúc người dùng đã chọn; giữ nhất quán khi bổ sung dự án mới. Nội dung, số liệu, font và bảng màu thuộc từng dự án, không sao chép dữ liệu Antoree sang dự án khác.

## Bố cục

- Overview chỉ có một banner, tỷ lệ 3:2 đồng bộ với Courses Management; không thêm ảnh khác vào section này.
- Giữ SiteHeader, liên kết về Career Journey, hero tên dự án, SiteFooter, Back to Top .
- Role và Year nằm cùng một hàng; nhãn và giá trị nằm liền nhau. Không hiển thị Platform. Năm lấy từ nội dung dự án; nếu chưa có mốc cụ thể thì dùng khoảng thời gian làm việc tại công ty tương ứng.
- Dùng cấu trúc Section hiện tại, cùng chiều rộng nội dung, khoảng cách, đường phân cách và nền kem.
- Khoảng cách dùng chung: section heading có padding-top 64px; body padding-block 64px (32px khi màn hình ≤991px); các khối cách nhau 24px; nội dung trong card/mục con cách nhau 14px. Không cộng thêm margin giữa các đoạn hoặc các mục con trong flex layout. Tiêu đề h3 nội dung 22px; giữ kích thước riêng cho mẫu typography và nhãn bảng màu.
- Thứ tự tham chiếu: About Project → Project Goal → Project Timeline → Target Users → UX Research → Interview Questions → Survey & Results → User Persona → Business Value → Information Architecture → User Flow → Typography & Colors → Wireframe → Visual Design.
- Chỉ đưa vào những mục có nội dung của dự án. Giữ nguyên nội dung và số liệu được cung cấp; không tự bịa hoặc sửa dữ liệu.

## Các khối nội dung

- Timeline: Gantt theo tháng, các nhãn tuần nằm trong thanh; milestone Release ở cuối lịch dự án. Màu thanh tối, chữ sáng, các đường kẻ dùng chung và căn pixel. Lịch và thời lượng phải lấy từ dữ liệu của dự án, không mặc định hai tháng là tám tuần. Dùng chart HTML thay ảnh timeline; đọc cả dữ liệu thời gian có sẵn trong ảnh nguồn.
- Target Users: các nhóm người dùng nằm cạnh nhau trên desktop, xếp dọc trên mobile.
- Survey & Results: giữ nhãn và tỷ lệ gốc, thanh biểu đồ chạy từ 0 tới giá trị tương ứng khi cuộn tới.
- Business Value: bảng so sánh, mỗi tính năng là một cột, mỗi mục thông tin là một hàng. Giữ nguyên nhãn, kể cả nhãn trùng, và tất cả đoạn nội dung. Viền ngoài bo góc 12px, đường phân cách bên trong và cuộn ngang khi thiếu chỗ.
- Typography & Colors: hai cột cân nhau, typography bên trái và màu bên phải; xếp dọc trên mobile. Tên font ở trên các dòng weight, mẫu chữ mỗi dòng là `AaBbCc`. Không có mẫu chữ lớn hay bảng chữ cái/số riêng. Ba nhóm Primary, Secondary, Tertiary nằm ngang; ô màu cao 64px, tên và HEX cùng dòng. Dùng font và màu đúng của từng dự án. Chỉ dùng chữ thật cho typography, không dùng ảnh specimen; nếu thiếu file font thì ghi rõ giới hạn font dự phòng khi bàn giao.
- Visual Design: nội dung mô tả đi cùng nhóm ảnh, ảnh hiển thị tĩnh, không có popup phóng lớn.

## Hiệu ứng

- Nội dung text hiện dần từ dưới lên, các từ trong mỗi đoạn chạy đồng thời, không chạy lần lượt trái sang phải.
- Không áp dụng hiệu ứng từng ký tự cho tên dự án. Không split text trong bảng, timeline hoặc mẫu typography.
- Text: bắt đầu ở `top 90%`, kết thúc vùng kích hoạt ở `bottom 10%`, chạy lại khi đi vào từ cả hai hướng (`restart none restart none`), duration 0.5s, ease `power2.out`.
- Survey: scaleX từ 0, gốc trái, duration 0.85s, stagger 0.1s, cùng vùng kích hoạt text.
- Target Users và Business Value: nền `#060510` quét chéo từ trái dưới lên phải trên, text chuyển `#F1EBDD`; cuộn ngược thì thu nền và trả text màu tối (`play none reverse none`). Viền bảng đổi theo màu chữ.
- Target Users: trigger theo section (`top 85%` / `bottom 15%`), quét 1.1s.
- Business Value: trigger theo `.section-title-wrapper` (`top 90%` / `top 20%`), quét 0.8s; không dùng chiều cao toàn bảng để xác định điểm đảo chiều.
- Tôn trọng prefers-reduced-motion. Dọn GSAP, SplitText, observers và listeners khi unmount; cập nhật trigger khi font, ảnh hoặc bố cục thay đổi.

## Mã tham chiếu

- `src/pages/CoursesProjectPage.jsx`
- `src/data/coursesProject.json`
- `src/styles/courses-project.css`
- `src/animations/projectText.js`
- `src/animations/projectUsers.js`

Chạy build khi thêm trang hoặc sửa cấu trúc. Kiểm tra trên trình duyệt desktop/mobile cho layout, scroll hai hướng, ảnh tải chậm và reduced motion; build không xác nhận chất lượng chuyển động.

Ảnh trên mọi trang chi tiết là ảnh tĩnh trong figure, không có nút mở popup, biểu tượng phóng lớn hoặc cursor zoom.

Liên kết Career Journey và All projects trỏ về `/en#services`. Trang chủ dùng `initializeInitialHash` để căn lại đích sau loader, font và ảnh trước section; ngừng căn tự động khi người dùng bắt đầu tương tác.
