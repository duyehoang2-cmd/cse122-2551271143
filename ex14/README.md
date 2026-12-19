# Bài 14 – Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"

- Mã sinh viên: **2551271143**
- Môn: CSE122 – Lập trình Web
- Họ và tên: _Hoàng Thị Thu Duyên_ – Lớp: _67ANM2_

## Mô tả

Trang `index.html` giới thiệu 6 kỳ quan thiên nhiên Việt Nam dạng **lưới thẻ 3 cột × 2 hàng**, nội dung thẻ được **kết xuất từ mảng đối tượng JavaScript**.

| Thành phần | Thẻ / Selector | Định dạng |
|------------|----------------|-----------|
| Dải tiêu đề | `<header>` | Nền `#2E7D32`, chữ `#FFEB3B`, `text-align: center; padding: 18px` |
| Đoạn dẫn nhập | `<p class="dan-nhap">` | Chữ `#1b5e20`, in nghiêng, `padding: 14px 24px`, viền dưới `#e0e6df` |
| Lưới 6 kỳ quan | `<section class="luoi-ky-quan">` | `repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px` |
| Mỗi thẻ | `<article class="the">` | Viền `1px solid #e0e6df`, bo góc `8px`; ảnh cao `150px`, `object-fit: cover`, `border-bottom: 3px solid #2E7D32` |

Tiêu đề mỗi thẻ được đánh số `1.` đến `6.` kèm đoạn mô tả.

## Kỹ thuật

- Mảng `danhSachKyQuan` gồm 6 đối tượng `{ ten, moTa, anh }`; hàm `taoThe()` dựng `<article>` bằng `createElement` và `textContent` (không dùng `innerHTML`).
- CSS Grid, biến CSS trong `:root`, class đặt tên theo kiểu BEM (`.the__anh`, `.the__tieu-de`).
- Responsive: 3 cột, `@media (max-width: 760px)` còn 2 cột, `@media (max-width: 480px)` còn 1 cột.
- Trợ năng: `alt` cho từng ảnh, `<noscript>` khi tắt JavaScript, `loading="lazy"` cho ảnh.

## Cấu trúc

```
ex14/
├── README.md
├── index.html
├── css/style.css
├── js/script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── ex14-demo.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt (hoặc Live Server của VS Code).

![Giao diện Bài 14](images/ex14-demo.png)
