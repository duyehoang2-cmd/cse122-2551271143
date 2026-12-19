(function () {
  "use strict";

  var form = document.getElementById("form-dk");
  var thanhCong = document.getElementById("thanh-cong");

  var oHoTen = document.getElementById("ho-ten");
  var oEmail = document.getElementById("email");
  var oMatKhau = document.getElementById("mat-khau");
  var oXacNhan = document.getElementById("xac-nhan");

  // Biểu thức chính quy kiểm tra email: tên@miền.đuôi
  var MAU_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  // Mỗi hàm trả về chuỗi lỗi, hoặc "" nếu hợp lệ
  function kiemTraHoTen(giaTri) {
    var ten = giaTri.trim();
    if (ten === "") return "Họ và tên không được để trống";
    if (ten.length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
    return "";
  }

  function kiemTraEmail(giaTri) {
    var email = giaTri.trim();
    if (email === "") return "Email không được để trống";
    if (email.indexOf("@") === -1) return "Email không hợp lệ (thiếu @)";
    var phan = email.split("@");
    if (phan[0] === "") return "Email không hợp lệ (thiếu tên người dùng)";
    if (phan[1] === "" || phan[1] === undefined) return "Email không hợp lệ (thiếu tên miền)";
    if (!MAU_EMAIL.test(email)) return "Email không hợp lệ (sai định dạng)";
    return "";
  }

  function kiemTraMatKhau(giaTri) {
    if (giaTri === "") return "Mật khẩu không được để trống";
    if (giaTri.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
    return "";
  }

  function kiemTraXacNhan(giaTri) {
    if (giaTri === "") return "Vui lòng xác nhận mật khẩu";
    if (giaTri !== oMatKhau.value) return "Mật khẩu xác nhận không khớp";
    return "";
  }

  var cacTruong = [
    { o: oHoTen, kiemTra: kiemTraHoTen, tb: document.getElementById("tb-ho-ten") },
    { o: oEmail, kiemTra: kiemTraEmail, tb: document.getElementById("tb-email") },
    { o: oMatKhau, kiemTra: kiemTraMatKhau, tb: document.getElementById("tb-mat-khau") },
    { o: oXacNhan, kiemTra: kiemTraXacNhan, tb: document.getElementById("tb-xac-nhan") }
  ];

  // Hiển thị kết quả kiểm tra của một trường; trả về true nếu hợp lệ
  function hienKetQua(truong) {
    var loi = truong.kiemTra(truong.o.value);
    var hopLe = loi === "";

    truong.o.classList.toggle("loi", !hopLe);
    truong.o.classList.toggle("ok", hopLe);
    truong.o.setAttribute("aria-invalid", hopLe ? "false" : "true");

    truong.tb.classList.toggle("loi", !hopLe);
    truong.tb.classList.toggle("ok", hopLe);
    truong.tb.textContent = hopLe ? "✓ Hợp lệ" : "✗ " + loi;
    return hopLe;
  }

  // Kiểm tra ngay khi người dùng gõ (input event)
  cacTruong.forEach(function (truong) {
    truong.o.addEventListener("input", function () {
      thanhCong.hidden = true;
      hienKetQua(truong);
      // đổi mật khẩu thì phải kiểm tra lại ô xác nhận (nếu đã nhập)
      if (truong.o === oMatKhau && oXacNhan.value !== "") {
        hienKetQua(cacTruong[3]);
      }
    });
  });

  // Kiểm tra toàn bộ khi bấm Đăng ký
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var oLoiDau = null;
    var tatCaHopLe = true;

    cacTruong.forEach(function (truong) {
      if (!hienKetQua(truong)) {
        tatCaHopLe = false;
        if (!oLoiDau) oLoiDau = truong.o;
      }
    });

    if (tatCaHopLe) {
      thanhCong.hidden = false;
    } else {
      thanhCong.hidden = true;
      oLoiDau.focus();
    }
  });
})();
