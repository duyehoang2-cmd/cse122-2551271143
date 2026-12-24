# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

- Sinh viên: _(Hoàng Thị Thu Duyên)_ — Mã sinh viên: 2551271143 — Lớp: _(67ANM2)_
- Môn: CSE122 — Lập trình Web

![Demo Bảng kết quả học tập](../docs/ex29-demo.png)

## Mô tả

Trang "Bảng kết quả học tập" dùng **Bootstrap 6.0.0-alpha.2** nạp từ CDN jsDelivr: bảng responsive có sọc và hiệu ứng hover, huy hiệu trạng thái, thanh phân trang. Không dùng ảnh ngoài. Theo đề cập nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

## Cấu trúc trang

`body.bg-1` > `main.container` > `.card.shadow-sm` > `.card-body.p-7`

- Thanh tiêu đề: `.d-flex.justify-content-between.align-items-center.mb-5`, bên trái `h4.fw-bold.mb-0`, bên phải `span.badge.badge-lg.theme-primary` ("Học kỳ 2 - 2026").
- Bảng: `.table-responsive > table.table.table-striped.table-hover.align-middle`, đầu bảng `thead[data-bs-theme="dark"]` gồm 6 cột `th[scope="col"]`; thân bảng 5 sinh viên, huy hiệu `.badge.theme-success` ("Đạt") hoặc `.badge.theme-warning` ("Thi lại").
- Phân trang: `nav[aria-label] > ul.pagination.justify-content-center.mb-0`; nút Trước (`.disabled`), trang 1 (`.active`, `aria-current="page"`), 2, 3, nút Sau.
- Đoạn `<script type="module">` nhỏ: bấm trang 1, 2, 3 thì `.active` chuyển theo; Trước/Sau di chuyển một trang và tự khoá ở hai đầu.

## Những điểm khác Bootstrap 5

| Bootstrap 5 | Bootstrap 6 (dùng trong bài) |
| --- | --- |
| `.table-dark` | `data-bs-theme="dark"` trên `<thead>` |
| `text-bg-*`, `bg-success` cho huy hiệu | `.badge.theme-*` |
| `bg-light` | `bg-1` |
| `p-5` lớn hơn | thang `p-7` |
| JS dạng UMD | `<script type="module">` |

## Kỹ thuật và nhận xét của Bài 10

- `css/style.css` chỉ bổ sung nhỏ: biến CSS trong `:root`, độ rộng khung, cỡ chữ bảng, `@media (max-width: 576px)`.
- Có `<main>`, `<h1>` ẩn (`visually-hidden`), `<caption>` ẩn cho bảng, `scope="col"`, `aria-label`, `aria-current`, `aria-disabled`.
- Thu hẹp trình duyệt xuống 375px thì `.table-responsive` xuất hiện thanh cuộn ngang, trang không bị tràn.

## Cấu trúc thư mục

```
ex29/
├── README.md
├── index.html
└── css/style.css
```

Ảnh demo nằm ở `docs/ex29-demo.png` (gốc repo) để thư mục `ex29/` đúng quy chuẩn nộp bài. Cần Internet để nạp Bootstrap từ CDN.

## Cách chạy

Mở `ex29/index.html` bằng trình duyệt có kết nối Internet.
