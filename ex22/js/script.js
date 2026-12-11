var congGat = document.getElementById("cong-gat");
var ghiChu = document.getElementById("ghi-chu");
var KHOA_LUU = "cse122-ex22-che-do";

// Áp dụng chế độ: thêm/bỏ class .toi trên <body>
function apDungCheDo(laToi) {
  document.body.classList.toggle("toi", laToi);
  congGat.setAttribute("aria-checked", laToi ? "true" : "false");
  ghiChu.textContent =
    "Đây là giao diện ở chế độ " + (laToi ? "TỐI" : "SÁNG") + " (đang bật).";
}

// Bấm nút gạt để đổi chế độ
congGat.addEventListener("click", function () {
  var laToi = !document.body.classList.contains("toi");
  apDungCheDo(laToi);
  try {
    localStorage.setItem(KHOA_LUU, laToi ? "toi" : "sang");
  } catch (loi) {
    // Trình duyệt không cho lưu: bỏ qua, trang vẫn hoạt động bình thường
  }
});

// Khôi phục lựa chọn lần trước (nếu có)
try {
  if (localStorage.getItem(KHOA_LUU) === "toi") {
    apDungCheDo(true);
  }
} catch (loi) {
  // Bỏ qua
}
