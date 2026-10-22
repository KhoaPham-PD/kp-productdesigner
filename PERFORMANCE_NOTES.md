# Kiểm tra tải ảnh và performance

## Phát hiện

- Kho ảnh nguồn hiện khoảng 169,2 MB; đây là tổng file nguồn, không phải toàn bộ
  dung lượng mỗi lượt truy cập.
- Banner PNG mới: Lạc Lộc Vàng 16,82 MB, Medigo 15,96 MB, Tipping 15,65 MB,
  Doctor 14,22 MB, CMS 10,89 MB, Pepsi 9,89 MB, Nutifood vừa được cập nhật lên 7,33 MB.
- Ví dụ kích thước: Medigo 4096×4096, Lạc Lộc Vàng 6000×4495; avatar 4032×3024
  nặng 4,58 MB. Kích thước nguồn lớn hơn đáng kể khung hiển thị.
- Router trước đây import tất cả trang ngay từ đầu, gồm cả module dữ liệu ảnh
  của các trang chưa mở.
- Hai gallery gọi `image.decode()` cho mọi ảnh lúc mount; CMS còn đặt ảnh slide
  là `loading="eager"`, tạo công việc tải/giải mã cả phần chưa xem.

## Đã thay đổi

- Home vẫn tải trực tiếp; 9 route dự án/case study dùng React.lazy + Suspense.
  URL, component trang và CSS giữ nguyên. Không thêm dependency.
- CMS và Nutifood dùng `loading="lazy"`, `decoding="async"` cho ảnh gallery;
  bỏ giải mã toàn bộ ảnh ngay khi mount. Giữ kích thước khung và logic chuyển slide.
- Sửa My Work tham chiếu tới bộ PNG dùng chung: các JPG cũ đã bị xóa
  khỏi assets trong lúc kiểm tra, khiến local báo lỗi import và không render.
- Không sửa, xóa hay nén các ảnh gốc.

## Build trước / sau

| Tài nguyên entry | Trước | Sau |
| --- | --- | --- |
| JavaScript | 546,34 KB | 332,88 KB |
| JavaScript gzip | 169,95 KB | 112,11 KB |
| CSS | 86,42 KB | 23,21 KB |
| CSS gzip | 12,78 KB | 4,96 KB |

Đây là kích thước build, không phải cam kết tăng tốc tương ứng trên mọi thiết bị.
Các chunk trang chi tiết vẫn được tải khi mở trang đó.

## Phần chưa xử lý

Lệnh tạo bản WebP từ ảnh gốc qua Chrome đã bị từ chối quyền chạy, nên chưa có ảnh
WebP hay derivative nào được tạo. Dung lượng PNG là nút thắt lớn còn tồn tại,
đặc biệt khi lần đầu mở thumbnail hoặc trang dự án. Chưa đo Lighthouse hoặc
benchmark trên thiết bị thật/mạng di động bị giới hạn băng thông.

## Kiểm tra sau thay đổi

- Lint, 2 test Node và production build đạt.
- 10/10 nhóm kiểm tra Chrome đạt: menu/focus/Escape, wheel/phím, hover/case study/
  Back, Back trên mọi route, sticky/fixed, Survey/Target Users, gallery CMS,
  gallery Nutifood, mobile/touch, My Work. Không có JS exception.
- Lượt kiểm tra ban đầu bị lỗi do import JPG đã bị mất; sau khi sửa sang nguồn
  ảnh chung hiện có, đã chạy lại đầy đủ và các luồng trên đều đạt.
