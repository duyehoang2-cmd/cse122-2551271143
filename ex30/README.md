# Bài 30 – Bảng điều khiển quản trị Admin Dashboard

- Mã sinh viên: **2551271143**
- Môn: CSE122 – Lập trình Web
- Họ và tên: Hoàng Thị Thu Duyên – Lớp: 67ANM2

## Mô tả

Trang `index.html` là giao diện **CSE.TLU Admin** toàn màn hình gồm **thanh bên**, **4 thẻ thống kê** có thanh tiến độ và **danh sách tiến độ theo chương**, dùng **Bootstrap 6 (6.0.0-alpha.2)** qua CDN.

![Ảnh demo](images/demo.png)

| Thành phần | Lớp Bootstrap 6 | Vai trò |
|------------|-----------------|---------|
| Khung | `.container-fluid.px-0` > `.row.g-0.min-vh-100` | Trải toàn màn hình, không khe hở |
| Thanh bên | `aside.sidebar.bg-inverse.fg-white.p-5` | Rộng 230px, nền tối |
| Menu | `ul.nav.flex-column.gap-1.mt-5` | 4 mục; "Tổng quan" đang chọn (`.active.bg-primary`) |
| Nội dung chính | `main.col.p-7` | Chiếm phần còn lại |
| Tiêu đề, nút | `h3.fw-bold` và `button.btn-solid.theme-primary.btn-sm` | "+ Thêm bài tập" (chỉ là giao diện) |
| Thẻ thống kê | `.row.g-5.mb-7` > 4 `.md:col-3` > `.card.shadow-sm.border-0.h-100` | Sinh viên 128, Đã nộp 96, Chưa nộp 32, Điểm TB 7.8 |
| Thanh tiến độ | `.progress` > `.progress-bar.theme-*` | Cao 6px; lần lượt 80%, 75%, 25%, 78% |
| Tiến độ chương | `ul.list-group.list-group-flush` | 4 chương kèm huy hiệu trạng thái |

## Lưu ý Bootstrap 6

- `bg-inverse` thay `bg-dark`, `fg-white` thay `text-white`, `theme-*` thay `btn-primary` và `text-bg-*`.
- `bg-inverse` đảo màu ở chế độ tối, nên `css/style.css` cố định nền tối cho thanh bên.
- Dưới 768px, thanh bên chuyển lên trên và 4 thẻ xếp thành 1 cột.
- JavaScript của Bootstrap 6 chỉ có dạng module, nên thẻ `<script>` bắt buộc có `type="module"`.
- Trang cần Internet để tải Bootstrap từ CDN.

## Trợ năng

`aria-label` cho menu và khối thống kê, `aria-current="page"` cho mục đang chọn, `role="progressbar"` cùng `aria-label`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` cho thanh tiến độ.

## Cấu trúc

```
ex30/
├── README.md
├── index.html
├── css/style.css
└── images/
    └── demo.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt có kết nối Internet (hoặc Live Server của VS Code).
