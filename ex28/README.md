# Bài 28 – Trình chiếu ảnh Carousel & Tabs

- Mã sinh viên: **2551271143**
- Môn: CSE122 – Lập trình Web
- Họ và tên: _(Hoàng Thị Thu Duyên)_ – Lớp: _(67ANM2)_

## Mô tả

Trang `index.html` giới thiệu hành trình du lịch bằng **Carousel** (trình chiếu ảnh, dựng trên CSS `scroll-snap`) kết hợp **Nav Pills / Tabs** (chuyển tab thông tin), dùng **Bootstrap 6 (6.0.0-alpha.2)** qua CDN.

| Thành phần | Lớp Bootstrap 6 | Vai trò |
|------------|-----------------|---------|
| Nền, khung | `body.bg-1` + `.container` | Nền xám nhạt; `.container { max-width: 900px; }` trong `css/style.css` |
| Tiêu đề | `h1.text-center.fg-primary.fw-bold` | "Khám phá điểm đến" căn giữa, xanh đậm |
| Bộ trình chiếu | `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` | Bo góc, cắt tràn, đổ bóng. Muốn tự chạy khi mở trang thì thêm `data-bs-autoplay="true"` |
| Slide | `.carousel-inner` > 3 `.carousel-item.position-relative` | Ảnh `img.d-block.w-100` cao 360px (`object-fit: cover`); slide đầu có `.active` |
| Chú thích ảnh | `position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3` | v6 bỏ `.carousel-caption` nên tự dựng bằng các lớp tiện ích |
| Điều khiển | `.carousel-overlay-controls` | Nút lùi (`carousel-icon-prev`), `.carousel-indicators` 3 nút, nút tiến (`carousel-icon-next`); chữ ẩn "Trước", "Tiếp" bằng `visually-hidden` |
| Thanh tab | `ul.nav.nav-pills` trong `div.d-flex.justify-content-center.mt-9` | `.nav-pills` là khối `inline-flex` nên phải bọc để căn giữa |
| Nút tab | `button.nav-link` + `data-bs-toggle="tab"` | v6 dùng chung giá trị `tab` cho cả tabs lẫn pills |
| Nội dung tab | `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` > 3 `.tab-pane` | `#t1` có `.show.active`; v6 không cần `.fade` |

Ba slide: Vịnh Hạ Long (`1-vinh-ha-long.jpg`), Hang Sơn Đoòng (`2-son-doong.jpg`), Thác Bản Giốc (`3-thac-ban-gioc.jpg`). Ba tab: Giới thiệu, Lịch trình, Chi phí.

Trang không cần JavaScript riêng: Carousel và Tabs chạy bằng thuộc tính `data-bs-*` của Bootstrap.

## Lưu ý Bootstrap 6

- Thẻ `<html data-bs-theme="light">` giữ giao diện sáng. Nếu bỏ đi, Bootstrap 6 sẽ tự chuyển nền tối khi máy người xem đang bật chế độ tối.
- Không còn `.carousel-caption`, `data-bs-ride`, `.fade` cho tab, `.btn-close-white`: thay bằng lớp tiện ích và `data-bs-autoplay`.
- JavaScript của Bootstrap 6 chỉ có dạng module, nên thẻ `<script>` bắt buộc có `type="module"`.
- Trang cần Internet để tải Bootstrap từ CDN.

## Trợ năng

`alt` cho từng ảnh, `aria-label` cho các chỉ mục, chữ ẩn "Trước" và "Tiếp" cho nút điều hướng, `role="tablist"`, `role="tab"`, `role="tabpanel"` cùng `aria-controls` cho khối tab.

## Cấu trúc

```
ex28/
├── README.md
├── index.html
├── css/style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Cách chạy

Mở `index.html` bằng trình duyệt có kết nối Internet (hoặc Live Server của VS Code).
