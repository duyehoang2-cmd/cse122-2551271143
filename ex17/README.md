# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

- Sinh viên: _Hoàng Thị Thu Duyên_ — Mã sinh viên: 2551271143 — Lớp: _67ANM2_
- Môn: CSE122 — Lập trình Web

![Demo Form Validation](../docs/ex17-demo.png)

## Mô tả

Biểu mẫu "Đăng ký tài khoản" gồm 4 trường, được kiểm tra phía trình duyệt (client-side validation) ngay khi người dùng gõ (`input` event) và khi bấm **Đăng ký**. Không dùng ảnh ngoài.

| Trường | Quy tắc |
| --- | --- |
| Họ và tên | Không để trống, tối thiểu 2 ký tự |
| Email | Đúng định dạng (có `@` và tên miền), kiểm tra bằng biểu thức chính quy |
| Mật khẩu | Ít nhất 6 ký tự |
| Xác nhận mật khẩu | Không rỗng và khớp chính xác với Mật khẩu |

## Phản hồi trực quan

- Không hợp lệ: ô `input.loi` viền `2px solid #dc2626`, nền `#fef2f2`, dòng `div.tb.loi` chữ đỏ `✗ [lý do lỗi]`.
- Hợp lệ: ô `input.ok` viền `2px solid #16a34a`, nền `#ffffff`, dòng `div.tb.ok` chữ xanh `✓ Hợp lệ`.
- Thông báo lỗi cụ thể theo từng trường, ví dụ email thiếu `@`, thiếu tên miền, mật khẩu xác nhận không khớp.
- Đổi Mật khẩu thì ô Xác nhận được kiểm tra lại. Khi bấm Đăng ký mà còn lỗi, ô lỗi đầu tiên được focus.

## Kỹ thuật chính

- `<form class="the-dk" novalidate>` rộng tối đa 560px, viền `#fed7aa`, bo góc 12px, nền `#ffffff` trên nền trang `#fff7ed`; nút Đăng ký nền `#c2410c`, rộng 100%, bo góc 8px.
- Mỗi trường là một đối tượng `{ o, kiemTra, tb }`, hàm kiểm tra trả về chuỗi lỗi hoặc chuỗi rỗng, dùng chung một hàm `hienKetQua()` để tô viền và in thông báo (dùng `textContent`).
- Theo nhận xét của Bài 10: có README, `@media` (≤ 480px), biến CSS trong `:root`, class riêng, `<main>` và `<h1>`, `label for`, `autocomplete`, `aria-invalid`, `aria-describedby`, `aria-live`, `<noscript>`, không điền sẵn `value`.

## Cấu trúc thư mục

```
ex17/
├── README.md
├── index.html
├── css/style.css
└── js/script.js
```

Ảnh demo nằm ở `docs/ex17-demo.png` (gốc repo) để thư mục `ex17/` đúng quy chuẩn nộp bài.

## Cách chạy

Mở `ex17/index.html` bằng trình duyệt, không cần cài đặt.
