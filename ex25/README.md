# Bài 25 – Trang du lịch với Navbar & Grid (Bootstrap 6)

- Mã sinh viên: **2551271143**
- Môn: CSE122 – Lập trình Web
- Họ và tên: _(Hoàng Thị Thu Duyên)_ – Lớp: _(67ANM2)_

## Mô tả

Trang `index.html` giới thiệu 3 điểm đến du lịch của **CSE.TLU Travel**, dùng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua CDN.

| Thành phần | Lớp Bootstrap 6 | Tác dụng |
|------------|-----------------|----------|
| Thanh điều hướng | `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"` | Nền xanh, chữ trắng; dưới 1024px menu thu vào nút hamburger và trượt ra dạng drawer từ phải |
| Căn phải menu | `nav navbar-nav ms-auto` | `ms-auto` đẩy cụm menu sát lề phải |
| Khối Hero | `p-7 mb-7 bg-white rounded-5 shadow-sm` | Đệm 1.5rem, nền trắng, bo góc, bóng nhẹ |
| Tiêu đề Hero | `fs-3xl fw-bold` | Cỡ chữ lớn co giãn, in đậm |
| Lưới 3 cột | `row g-7` + `md:col-4` | Từ 768px chia 3 cột bằng nhau, màn hình nhỏ xếp chồng 1 cột |
| Thẻ đồng chiều cao | `card h-100 shadow-sm` | Ba thẻ luôn cao bằng nhau |
| Chân trang | `bg-black fg-white text-center py-5 mt-7` | Nền đen, chữ trắng căn giữa |

Ba ảnh dùng chung quy tắc trong `css/style.css`: `.card-img-top { height: 180px; object-fit: cover; }`.

## Lưu ý Bootstrap 6

- Tiền tố breakpoint viết dạng `lg:navbar-expand`, `md:col-4` (không phải `col-md-4`).
- Chế độ tối dùng `data-bs-theme="dark"` thay cho `.navbar-dark`.
- Menu thu gọn là `<dialog class="drawer drawer-end">` mở bằng `data-bs-toggle="drawer"`.
- JavaScript của Bootstrap 6 chỉ có dạng module, nên thẻ `<script>` bắt buộc có `type="module"`.
- Trang cần Internet để tải Bootstrap từ CDN.

## Trợ năng

`alt` cho từng ảnh, `aria-label` cho nút mở/đóng menu, `aria-current="page"` cho mục đang chọn, thẻ ngữ nghĩa `<nav>`, `<main>`, `<header>`, `<article>`, `<footer>`.

## Cấu trúc

```
ex25/
├── README.md
├── index.html
├── css/style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Cách chạy

Mở `index.html` bằng trình duyệt có kết nối Internet (hoặc Live Server của VS Code). Thu hẹp cửa sổ dưới 1024px để thấy nút hamburger mở drawer, dưới 768px để thấy 3 thẻ xếp chồng.
