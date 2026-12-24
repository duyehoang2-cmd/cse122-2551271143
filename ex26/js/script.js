"use strict";

const form = document.getElementById("frmClb");
const hopKetQua = document.getElementById("ketQua");

/* Lấy chữ hiển thị của radio đang chọn qua nhãn có for khớp id */
const layKyNang = () => {
  const radio = form.querySelector('input[name="kn"]:checked');
  return radio ? form.querySelector(`label[for="${radio.id}"]`).textContent.trim() : "Chưa chọn";
};

const anKetQua = () => {
  hopKetQua.classList.add("d-none");
  hopKetQua.textContent = "";
};

form.addEventListener("submit", (suKien) => {
  suKien.preventDefault(); /* chặn tải lại trang */

  /* Kiểm tra các trường bắt buộc; nếu sai thì báo lỗi và dừng */
  if (!form.checkValidity()) {
    hopKetQua.classList.add("d-none");
    form.reportValidity();
    return;
  }

  const { hoTen, maSv, lop } = form.elements;
  const thongBao = `Đăng ký thành công: ${hoTen.value.trim()} (${maSv.value.trim()} - ${lop.value}) | Kỹ năng: ${layKyNang()}`;

  hopKetQua.textContent = thongBao; /* textContent: không chèn HTML, tránh XSS */
  hopKetQua.classList.remove("d-none");
});

/* Bấm "Nhập lại": ẩn hộp thông báo */
form.addEventListener("reset", anKetQua);
