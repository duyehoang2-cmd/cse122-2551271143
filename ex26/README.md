# Bài 26 – Form đăng ký CLB Lập trình Web với Bootstrap

- Mã sinh viên: **2551271143**
- Môn: CSE122 – Lập trình Web
- Họ và tên: _(Hoàng Thị Thu Duyên)_ – Lớp: _(67ANM2)_

## Mô tả

Trang `index.html` là biểu mẫu **"Đăng ký Câu lạc bộ Lập trình Web"** dùng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua CDN, kiểm tra dữ liệu và hiện thông báo bằng JavaScript. Không dùng ảnh ngoài.

| Thành phần | Lớp Bootstrap 6 | Vai trò |
|------------|-----------------|---------|
| Thẻ biểu mẫu | `card club-card shadow-sm mx-auto` | Căn giữa trang; `.club-card { max-width: 720px; }` trong `css/style.css` |
| Tiêu đề thẻ | `card-header bg-success fg-contrast-success fw-bold fs-lg` | Dải xanh lá, chữ tương phản |
| Lưới biểu mẫu | `row g-5` + `md:col-6` / `col-12` | Chia đôi từ 768px, màn hình nhỏ xếp 1 cột |
| Khung trường | `form-field` + `label.form-label.fw-semibold` | Nhãn ở trên, điều khiển ở dưới |
| Ô nhập, danh sách thả | `form-control` | Cả `<input>`, `<select>` và `<textarea>` (v6 bỏ `.form-select`) |
| Radio, checkbox | `radio`, `check` đặt thẳng trên `<input>` | Không cần lớp bọc `form-check` |
| Ba radio nằm ngang | `d-flex flex-wrap gap-7` | Cách nhau 1.5rem |
| Nút bấm | `btn-solid theme-secondary` / `btn-solid theme-success` | Nút "Nhập lại" (reset) và "Đăng ký ngay" (submit) |
| Hộp thông báo | `alert theme-success mt-5 mb-0 d-none` | Ẩn sẵn, hiện khi đăng ký hợp lệ |

Các trường: Họ và tên, Mã sinh viên, Email, Lớp (64KTPM1, 64KTPM2, 64CNTT1, 64HTTT1), Kỹ năng yêu thích (3 radio, mặc định HTML5 / CSS3), Mục tiêu tham gia, ô cam kết (mặc định đã chọn).

## Tương tác JavaScript (`js/script.js`)

- `e.preventDefault()` để chặn tải lại trang khi gửi biểu mẫu.
- `form.checkValidity()` kiểm tra các trường bắt buộc; nếu sai thì gọi `form.reportValidity()` để trình duyệt báo lỗi và dừng lại.
- Nếu hợp lệ, ghi vào `#ketQua` dòng `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ...` rồi bỏ lớp `d-none`.
- Bấm "Nhập lại" thì ẩn hộp thông báo.
- JavaScript ES6+: `const`, arrow function, template literal, destructuring (`const { hoTen, maSv, lop } = form.elements`). Nội dung gán bằng `textContent` nên không chèn được HTML, tránh XSS.

## Lưu ý Bootstrap 6

- Tiền tố breakpoint viết dạng `md:col-6` (không phải `col-md-6`).
- `data-bs-validate` thay cho lớp `.was-validated`: chỉ tô viền đỏ ô sai sau khi người dùng đã tương tác (`:user-invalid`).
- JavaScript của Bootstrap 6 chỉ có dạng module, nên thẻ `<script>` bắt buộc có `type="module"`.
- Trang cần Internet để tải Bootstrap từ CDN.

## Trợ năng

Mỗi ô nhập có `label for` khớp `id`, nhóm radio có `role="radiogroup"` và `aria-labelledby`, hộp thông báo có `role="alert"`, thuộc tính `autocomplete` và `inputmode` cho các ô phù hợp.

## Cấu trúc

```
ex26/
├── README.md
├── index.html
├── css/style.css
└── js/script.js
```

## Cách chạy

Mở `index.html` bằng trình duyệt có kết nối Internet (hoặc Live Server của VS Code).
