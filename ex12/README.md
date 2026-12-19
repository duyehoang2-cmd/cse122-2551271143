# Bài 12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

- Mã sinh viên: **2551271143**
- Môn: CSE122 – Lập trình Web
- Họ và tên: _Hoàng Thị Thu Duyên_ – Lớp: _67ANM2_

## Mô tả

Trang `index.html` mô phỏng một **tờ lịch bloc**. Người dùng nhập Ngày, Tháng, Năm rồi bấm **In lịch** để tờ lịch cập nhật ngay, không tải lại trang.

- **Tờ lịch:** Năm (đỏ), Tháng (xanh), Ngày cỡ lớn (đỏ), Thứ trong tuần (xanh).
- **Lời chào:** theo giờ máy – sáng (trước 12h), chiều (12h–17h), tối (từ 18h).
- **Biểu mẫu:** viền xanh, 3 ô số và nút "In lịch".
- **Kiểm tra dữ liệu:** báo lỗi khi ngày không tồn tại (31/4, 29/2 năm không nhuận) hoặc để trống ô.

## Kỹ thuật

- `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- `event.preventDefault()` trong sự kiện `submit`.
- Biến CSS trong `:root`, ảnh nền lặp `images/Nen.gif`, `@media (max-width: 480px)` cho điện thoại.
- Trợ năng: `aria-live`, `role="alert"`, `aria-invalid`, `label for`.

## Cấu trúc

```
ex12/
├── README.md
├── index.html
├── css/style.css
├── js/script.js
└── images/
    ├── Nen.gif
    └── ex12-demo.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt (hoặc Live Server của VS Code).

![Giao diện Bài 12](images/ex12-demo.png)
