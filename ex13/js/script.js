"use strict";

/* Thứ tự 8 ảnh trên đồng hồ: giờ (chục, đơn vị), phút, giây */
var anhGioChuc = document.getElementById("gio-chuc");
var anhGioDonVi = document.getElementById("gio-donvi");
var anhPhutChuc = document.getElementById("phut-chuc");
var anhPhutDonVi = document.getElementById("phut-donvi");
var anhGiayChuc = document.getElementById("giay-chuc");
var anhGiayDonVi = document.getElementById("giay-donvi");
var loiChao = document.getElementById("loi-chao");

/* Đặt ảnh theo chữ số: 0 -> images/00.gif ... 9 -> images/09.gif */
function datSo(anh, chuSo) {
  anh.src = "images/0" + chuSo + ".gif";
  anh.alt = String(chuSo);
}

/* Tách số n (0-99) thành hàng chục và hàng đơn vị */
function datHaiSo(anhChuc, anhDonVi, n) {
  datSo(anhChuc, Math.floor(n / 10));
  datSo(anhDonVi, n % 10);
}

/* Lời chào theo giờ: trước 12h sáng, 12h-17h chiều, từ 18h tối */
function layLoiChao(gio) {
  if (gio < 12) {
    return "Chào buổi sáng";
  }
  if (gio < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function capNhat() {
  var bayGio = new Date();
  datHaiSo(anhGioChuc, anhGioDonVi, bayGio.getHours());
  datHaiSo(anhPhutChuc, anhPhutDonVi, bayGio.getMinutes());
  datHaiSo(anhGiayChuc, anhGiayDonVi, bayGio.getSeconds());
  loiChao.textContent = layLoiChao(bayGio.getHours());
}

capNhat(); /* hiện ngay khi mở trang, không chờ 1 giây đầu */
setInterval(capNhat, 1000);
