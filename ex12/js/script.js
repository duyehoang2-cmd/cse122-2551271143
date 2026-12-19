"use strict";

const form = document.getElementById("form-lich");
const oNgay = document.getElementById("o-ngay");
const oThang = document.getElementById("o-thang");
const oNam = document.getElementById("o-nam");
const loiEl = document.getElementById("loi");
const loiChaoEl = document.getElementById("loi-chao");
const cacO = [oNgay, oThang, oNam];

// Bộ định dạng bản địa: lấy tên thứ trong tuần bằng tiếng Việt (vd: "thứ năm")
const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function vietHoaChuDau(chuoi) {
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

// Lời chào theo giờ thực tế của máy tính: trước 12h, 12h–17h, từ 18h
function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi sáng!";
  if (gio >= 18) {
    loiChao = "Chào buổi tối!";
  } else if (gio >= 12) {
    loiChao = "Chào buổi chiều!";
  }
  loiChaoEl.textContent = loiChao;
}

// Tạo đối tượng Date từ ngày/tháng/năm; trả về null nếu ngày không tồn tại
function taoNgay(ngay, thang, nam) {
  if (![ngay, thang, nam].every(Number.isInteger)) {
    return null;
  }
  // monthIndex tính từ 0 nên phải trừ 1
  const d = new Date(nam, thang - 1, ngay);
  // setFullYear để năm < 100 không bị hiểu thành 19xx
  d.setFullYear(nam);
  const hopLe =
    d.getFullYear() === nam && d.getMonth() === thang - 1 && d.getDate() === ngay;
  return hopLe ? d : null;
}

// In tờ lịch ra 4 thẻ .nam, .thang, .ngay, .thu
function inLich(d) {
  document.getElementById("nam").textContent = d.getFullYear();
  document.getElementById("thang").textContent = "Tháng " + (d.getMonth() + 1);
  document.getElementById("ngay").textContent = d.getDate();
  document.getElementById("thu").textContent = vietHoaChuDau(
    dinhDangThu.format(d).toLowerCase()
  );
}

function hienLoi(thongBao) {
  loiEl.textContent = thongBao;
  loiEl.hidden = false;
  cacO.forEach(function (o) { o.setAttribute("aria-invalid", "true"); });
}

function xoaLoi() {
  loiEl.hidden = true;
  loiEl.textContent = "";
  cacO.forEach(function (o) { o.removeAttribute("aria-invalid"); });
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // chặn tải lại trang

  const ngay = parseInt(oNgay.value, 10);
  const thang = parseInt(oThang.value, 10);
  const nam = parseInt(oNam.value, 10);

  if (![ngay, thang, nam].every(Number.isInteger)) {
    hienLoi("Vui lòng nhập đủ Ngày, Tháng và Năm.");
    return;
  }

  const d = taoNgay(ngay, thang, nam);
  if (d === null) {
    hienLoi("Ngày " + ngay + "/" + thang + "/" + nam + " không tồn tại, vui lòng nhập lại.");
    return;
  }

  xoaLoi();
  inLich(d);
  capNhatLoiChao();
});

// Khi mở trang: hiển thị ngày hôm nay
(function khoiTao() {
  const homNay = new Date();
  oNgay.value = homNay.getDate();
  oThang.value = homNay.getMonth() + 1;
  oNam.value = homNay.getFullYear();
  inLich(homNay);
  capNhatLoiChao();
})();
