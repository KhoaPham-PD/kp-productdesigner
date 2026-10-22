# Bố cục trang dự án

## Thành phần và trách nhiệm

- `src/components/project/ProjectLayout.jsx`: khung trang, icon Back, cột tóm tắt,
  cột nội dung và footer. Component không thêm lớp DOM ngoài khung hiện có.
- `ProjectSection.jsx`: tiêu đề, mô tả và nội dung một section; `id` dùng
  `aria-labelledby`, section không có `id` dùng `aria-label`.
- `ContentCard.jsx` / `ContentList.jsx`: card nội dung và danh sách dùng chung.
- `src/pages/project-layout.css`: kiểu nội dung cơ sở cho `data-project-layout="cms"`.
- `src/pages/project-columns.css`: bố cục hiện tại và các điều chỉnh chung cho trang
  chi tiết. Giữ selector và thứ tự CSS khi thay đổi để tránh tác động cascade.
- CSS từng trang: hình ảnh, bảng màu, biểu đồ và gallery riêng của dự án.
- `useProjectReveal`: hiệu ứng intro và section, đọc thuộc tính `data-reveal`.

## Thông số hiện tại

| Thuộc tính | Giá trị |
| --- | --- |
| Padding ngang >1200px | `5rem` (80px) |
| Padding ngang 769–1200px | `2rem` (32px) |
| Padding ngang ≤768px | `1.25rem` (20px) |
| Padding trên / dưới | `80px` / `2.5rem` (40px) |
| Cột trái / phải | `2fr` / `3fr` (40% / 60% sau khi trừ gap) |
| Gap hai cột | `clamp(2rem, 4vw, 4rem)` |
| Padding đầu cột nội dung | `60px` |
| Tiêu đề section / phụ / nội dung | `1.125rem` / `1rem` / `1rem` |
| Tag vai trò | `0.875rem` |
| Bo góc content-card / ảnh | `0.5rem` / `0` |

Biến padding chung nằm trong `src/index.css`, Home và trang dự án cùng dùng.
Cột trái sticky trên desktop, gồm tiêu đề, vai trò và thumbnail; ảnh dùng
`object-fit: cover` và lấp chiều cao còn lại. ≤768px hai cột xếp dọc, cột trái
không sticky, khung ảnh dùng tỷ lệ 3:4. Nội dung section và card xếp dọc, trừ
các thành phần có layout riêng, ví dụ Survey & Results của CMS dùng grid 2×2.

Back nằm ngoài main ở vị trí fixed, không chiếm spacing. Đường dẫn trở về là
`/#career-journey`; Home mở section Career Journey và bỏ qua intro. Footer nằm
cuối cột nội dung để cột tóm tắt giữ vị trí trong suốt trang.

## Dùng cho một trang mới

Giữ CSS riêng tại thư mục trang. Import `project-columns.css`, `project-layout.css`
và CSS riêng theo cùng thứ tự của trang đang có; không chuyển chúng vào component
chung chỉ để rút ngắn import vì thứ tự stylesheet có ảnh hưởng đến cascade.

```jsx
const pageRef = useRef(null);
useProjectReveal(pageRef, { scroller: 'page', resetScroll: true });

return (
  <ProjectLayout
    pageRef={pageRef}
    project="new-project"
    summary={summary}
  >
    <ProjectSection id="new-project-overview" title="Overview" description="…" />
  </ProjectLayout>
);
```

`summary` là JSX hiện có của hero và thumbnail. `layout` mặc định `"cms"`;
Nobiware dùng `layout={null}` để giữ kiểu legacy. Không bật cơ chế reveal hoặc
đổi markup cho trang legacy khi chỉ refactor.
