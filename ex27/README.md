# Bài 27 – Trang sản phẩm du lịch với Card, Modal & Accordion

- Mã sinh viên: **2551271143**
- Môn: CSE122 – Lập trình Web
- Họ và tên: _(Hoàng Thị Thu Duyên)_ – Lớp: _(67ANM2)_

## Mô tả

Trang `index.html` là trang **"Danh lam thắng cảnh"** dùng **Bootstrap 6 (6.0.0-alpha.2)** qua CDN, kết hợp ba thành phần tương tác: **Card**, **Dialog** (thay cho Modal) và **Accordion**.

| Thành phần | Lớp Bootstrap 6 | Vai trò |
|------------|-----------------|---------|
| Nền, khung | `body.bg-white` + `.container` | Nền trắng, nội dung căn giữa |
| Tiêu đề | `h2.text-center.fg-danger` | "Danh lam thắng cảnh" căn giữa, chữ đỏ |
| Lưới thẻ | `row g-7` + `sm:col-6 lg:col-4` | 1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px |
| Thẻ địa danh | `card h-100 shadow-sm` | Ba thẻ cao bằng nhau; ảnh `.card-img-top` cao 175px (`object-fit: cover` trong `css/style.css`) |
| Nút Chi tiết | `btn-solid theme-danger mt-auto w-100` | Dính đáy thẻ, mở hộp thoại bằng `data-bs-toggle="dialog" data-bs-target="#md"`; mang `data-title` và `data-info` |
| Accordion | `accordion theme-primary mt-7 shadow-sm#ac` | 2 thẻ `<details class="accordion-item" name="ac">`; cùng `name` nên mở mục này thì mục kia tự đóng, không cần JavaScript. Mục 1 mặc định mở (`open`) |
| Hộp thoại | `<dialog class="dialog" id="md">` | Có `.dialog-header` (`#mdTitle`, `.btn-close`), `.dialog-body#mdBody`, `.dialog-footer` với nút "Đóng" |

## Tương tác JavaScript

Đề không có tệp `js/script.js`, nên mã nằm trong một thẻ `<script type="module">` ở cuối `index.html`:

- Lắng nghe sự kiện `show.bs.dialog` trên `#md`.
- `event.relatedTarget` là nút "Chi tiết" vừa bấm; đọc `data-title` và `data-info` rồi gán vào `#mdTitle` và `#mdBody` bằng `textContent` (không chèn HTML).
- Cú pháp ES6+: `const`, arrow function, optional chaining `?.`, nullish `??`.

## Lưu ý Bootstrap 6

- Không còn `.modal`, `.collapse`, `.btn-danger`, `.text-muted`, `col-sm-6`: thay bằng `<dialog>`, `<details>`, `btn-solid theme-danger`, `fg-3`, `sm:col-6`.
- Hộp thoại dùng thẻ `<dialog>` gốc nên trình duyệt tự lo nền mờ, phím Esc và giữ tiêu điểm.
- JavaScript của Bootstrap 6 chỉ có dạng module, nên thẻ `<script>` bắt buộc có `type="module"`.
- Trang cần Internet để tải Bootstrap từ CDN.
- Thông tin lịch trình và giá trong `data-info` là dữ liệu minh họa.

## Trợ năng

`alt` cho từng ảnh, `aria-labelledby` cho hộp thoại, `aria-label` cho nút đóng, biểu tượng mũi tên accordion có `aria-hidden="true"`, thẻ ngữ nghĩa `<main>` và `<article>`.

## Cấu trúc

```
ex27/
├── README.md
├── index.html
├── css/style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

Mở `index.html` bằng trình duyệt có kết nối Internet (hoặc Live Server của VS Code).
