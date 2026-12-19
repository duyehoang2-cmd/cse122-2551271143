# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

- Sinh viên: _Hoàng Thị Thu Duyên_ — Mã sinh viên: 2551271143 — Lớp: _67ANM2_
- Môn: CSE122 — Lập trình Web

![Demo To-do List](../docs/ex16-demo.png)

## Mô tả

Ứng dụng quản lý việc cần làm: thêm việc mới (bấm **Thêm** hoặc nhấn `Enter`), bấm vào dòng hoặc ô vuông để đánh dấu hoàn thành, bấm **Xoá** để xoá. Dòng thống kê "Còn X việc chưa hoàn thành" tự cập nhật sau mỗi thao tác. Không dùng ảnh ngoài.

## Kỹ thuật chính

- Trạng thái công việc lưu trong mảng JavaScript `danhSach` gồm các đối tượng `{ id, ten, done }`; mỗi thao tác sửa mảng rồi vẽ lại danh sách bằng `createElement` và `textContent` (không dùng `innerHTML`, tránh chèn mã HTML).
- Dùng thẻ `<form class="thanh-nhap">` nên `Enter` và nút **Thêm** cùng hoạt động; ô nhập tự xoá trắng sau khi thêm, bỏ qua tên rỗng.
- Uỷ quyền sự kiện cho `<ul>`; `li.done` tô ô `.o-kiem` thành `#6d28d9`, `.ten-viec` gạch ngang `line-through` màu `#9ca3af`.
- Đặc tả giao diện: khung `.ung-dung` rộng tối đa 600px, bo góc 12px, `overflow: hidden`, bóng `0 14px 34px rgba(0,0,0,0.1)`; `<header>` nền `#6d28d9`, `padding: 18px 24px`; dòng công việc viền dưới `1px dashed #ede9fe`; nút Xoá nền `#fde2e2`, chữ `#b91c1c`, `border-radius: 6px`, `padding: 5px 12px`.
- Theo nhận xét của Bài 10: có README, `@media` (≤ 480px), biến CSS trong `:root`, class riêng, `<main>` và `<h1>`, `aria-label`, `role="checkbox"`, `aria-live`, `<noscript>`, `placeholder` thay vì `value` mặc định.

## Cấu trúc thư mục

```
ex16/
├── README.md
├── index.html
├── css/style.css
└── js/script.js
```

Ảnh demo nằm ở `docs/ex16-demo.png` (gốc repo) để thư mục `ex16/` đúng quy chuẩn nộp bài.

## Cách chạy

Mở `ex16/index.html` bằng trình duyệt, không cần cài đặt.
