# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

- Sinh viên: _Hoàng Thị Thu Duyên_ — Mã sinh viên: 2551271143 — Lớp: _67ANM2_
- Môn: CSE122 — Lập trình Web

![Demo máy tính](../docs/ex15-demo.png)

## Mô tả

Máy tính bỏ túi hoạt động thực tế: nhập biểu thức bằng chuột hoặc bàn phím, tính đúng thứ tự phép tính, hỗ trợ ngoặc và phần trăm. Không dùng ảnh ngoài.

## Kỹ thuật chính

- Bàn phím lưới: `grid-template-columns: repeat(4, 1fr)`, 4 cột × 5 hàng; nút `0` chiếm 2 cột bằng `grid-column: span 2`.
- Màn hình 2 dòng: `.phep-tinh` (biểu thức) và `.ket-qua` (34px), nền `#022c22`, chữ `#4ade80`, monospace, căn phải.
- Màu nút: số và dấu `.` là `#25313f`; phép tính là `#0d6efd`; `C` là `#dc2626`; `=` là `#16a34a`.
- Vỏ máy: rộng 320px, nền `#111827`, bo góc 16px, bóng `0 20px 50px rgba(0,0,0,0.5)`.
- JavaScript lắng nghe `click` (uỷ quyền sự kiện) và `keydown`.
- Tính biểu thức **an toàn bằng bộ phân tích tự viết** (đệ quy), không dùng `eval()`. Chia cho 0 hoặc biểu thức sai sẽ báo lỗi, không làm hỏng trang.
- Làm tròn 12 chữ số có nghĩa nên `0.1 + 0.2 = 0.3`.
- Biến CSS trong `:root`, class riêng, `@media` cho màn hình hẹp, trợ năng (`aria-label`, `aria-live`, viền focus).

## Phím tắt

| Phím | Chức năng |
| --- | --- |
| `0-9`, `.` | Nhập số |
| `+ - * /` `%` | Phép tính |
| `(` `)` | Ngoặc |
| `Enter` hoặc `=` | Tính kết quả |
| `Backspace` | Xoá một ký tự |
| `Esc`, `Delete` hoặc `C` | Xoá sạch |

## Cấu trúc thư mục

```
ex15/
├── README.md
├── index.html
├── css/style.css
└── js/script.js
```

Ảnh demo nằm ở `docs/ex15-demo.png` (gốc repo) để thư mục `ex15/` đúng quy chuẩn nộp bài.

## Cách chạy

Mở `ex15/index.html` bằng trình duyệt, không cần cài đặt.
