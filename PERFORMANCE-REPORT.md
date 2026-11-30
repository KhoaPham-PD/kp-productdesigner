# Báo cáo hiệu năng: HTML → React

## Cách đo

- Chrome 157 headless, cùng máy, cùng loại Vite preview server có HTTP compression.
- Mỗi phiên bản: 3 lượt desktop và 3 lượt mobile; bảng dùng trung vị từng chỉ số.
- Desktop: 1440×1000, CPU 1×, mạng không throttle.
- Mobile: 390×844, CPU 4×, latency 40 ms, download 4 Mbps/upload 1 Mbps.
- Tắt cache và xóa browser cache cho từng lượt; lấy mẫu khởi động sau khi loader đã ẩn thêm 1 giây; heap đo sau explicit garbage collection.
- Cuộn qua contour trong 2 giây để lấy phân bố khoảng cách giữa các frame.
- Đây là phép đo lab bằng Chrome CDP, không phải Lighthouse score hay INP từ người dùng thật.

## Desktop

| Chỉ số | HTML trước | React sau |
|---|---:|---:|
| FCP — vẽ nội dung đầu tiên | 0.164 s | 0.220 s |
| Loader complete — tín hiệu reveal nội dung | 3.794 s | 3.758 s |
| CLS — session window | 0.000013 | 0.000013 |
| Blocking time lúc khởi động (proxy) | 2 ms | 5 ms |
| JavaScript CPU lúc khởi động | 210 ms | 248 ms |
| JS heap sau GC | 7.85 MiB | 9.20 MiB |
| Khoảng cách frame cuộn p95 | 33.4 ms | 33.4 ms |

## Mobile giả lập

| Chỉ số | HTML trước | React sau |
|---|---:|---:|
| FCP — vẽ nội dung đầu tiên | 0.408 s | 0.360 s |
| Loader complete — tín hiệu reveal nội dung | 4.621 s | 5.175 s |
| CLS — session window | 0.024345 | 0.024345 |
| Blocking time lúc khởi động (proxy) | 325 ms | 443 ms |
| JavaScript CPU lúc khởi động | 786 ms | 885 ms |
| JS heap sau GC | 3.44 MiB | 4.15 MiB |
| Khoảng cách frame cuộn p95 | 33.4 ms | 33.3 ms |

## Tài nguyên tải ban đầu

| Chỉ số | HTML trước | React sau |
|---|---:|---:|
| Request tài nguyên | 31 | 23 |
| Tổng dữ liệu truyền, gồm HTML/header | 1,127,879 byte | 1,188,537 byte |
| JavaScript nén truyền qua mạng | 111.6 KiB | 183.1 KiB |

Giảm 8 request. Tổng dữ liệu truyền tăng 5.4%; JavaScript nén tăng 71.5 KiB do React/hydration.

## Đánh giá

- Mobile FCP quan sát được 0.408 → 0.360 giây; dao động giữa các lượt đo, không kết luận React luôn nhanh hơn.
- Tín hiệu loader complete mobile chậm thêm 0.55 giây trong cấu hình CPU/mạng này. Thời lượng/easing của animation giữ nguyên; phần tăng nằm ở tải/khởi tạo React.
- CLS mobile giữ nguyên; p95 frame khi cuộn gần mức trước trong môi trường đo.
- JavaScript CPU, blocking lúc khởi động và heap tăng ở mobile. Không có cập nhật React state trên từng frame; canvas/GSAP dùng hiệu ứng có scope và cleanup.
- HTML dựng sẵn từ React giữ nội dung trong bản static và giúp trình duyệt vẽ trang trước khi hydrate. CSS được gom/minify và các script tùy chỉnh được bundle, giúp giảm request.

## Giới hạn và dữ liệu gốc

- LCP thô có trong JSON nhưng candidate dao động giữa chữ loader và nội dung hero có animation/canvas; không dùng riêng giá trị này để kết luận thời gian người dùng thấy trang sẵn sàng.
- Loader complete là thời điểm phát sự kiện reveal, không phải field TTI. Blocking time là tổng phần vượt 50 ms của long task sau FCP tới điểm lấy mẫu, không phải Lighthouse TBT.
- JS heap không gồm toàn bộ RAM/GPU. Frame đo ở headless không đại diện FPS trên mọi thiết bị thật.
- Có phép đo phụ trên server không compression trong `reports/react-migration/performance-uncompressed-*.json`; dùng cặp có compression làm kết quả chính ở đây.
- Kết quả raw từng lượt: `reports/react-migration/performance-before.json` và `performance-after.json`.
