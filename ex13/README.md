# Bài 13 – Đồng hồ số điện tử thời gian thực (setInterval)

- Mã sinh viên: **2551271143**
- Môn: CSE122 – Lập trình Web
- Họ và tên: _Hoàng Thị Thu Duyên_ – Lớp: _67ANM2_

## Mô tả

Trang `index.html` hiển thị **đồng hồ số LED 7 thanh** theo định dạng `hh:mm:ss`, tự nhảy mỗi giây, kèm lời chào theo giờ hệ thống.

- **Khung đồng hồ nền đen `#000000`:** 6 chữ số (2 giờ, 2 phút, 2 giây) bằng ảnh `00.gif` đến `09.gif`, ngăn cách bởi 2 ảnh dấu hai chấm `haicham.gif`.
- **Lời chào:** "Chào buổi sáng" (trước 12h), "Chào buổi chiều" (12h–17h), "Chào buổi tối" (từ 18h), chữ đỏ trong thẻ trắng.

## Kỹ thuật

- Tách chữ số: hàng chục `Math.floor(n / 10)`, hàng đơn vị `n % 10`, rồi gán `src = "images/0" + chuSo + ".gif"`.
- `setInterval(capNhat, 1000)` để đồng hồ tự cập nhật; gọi `capNhat()` một lần ngay khi tải trang nên không bị trễ 1 giây đầu.
- Lấy giờ máy bằng `new Date()` (`getHours`, `getMinutes`, `getSeconds`).
- Biến CSS trong `:root`; `flex-wrap` và `@media (max-width: 640px)` cho điện thoại; `image-rendering: pixelated` giữ ảnh số sắc nét khi phóng to.
- Trợ năng: `role="timer"`, `alt` cho từng ảnh số, `<h1>` ẩn cho trình đọc màn hình.

## Cấu trúc

```
ex13/
├── README.md
├── index.html
├── css/style.css
├── js/script.js
└── images/
    ├── 00.gif ... 09.gif
    ├── haicham.gif
    └── ex13-demo.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt (hoặc Live Server của VS Code).

![Giao diện Bài 13](images/ex13-demo.png)
