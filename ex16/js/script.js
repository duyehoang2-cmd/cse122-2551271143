(function () {
  "use strict";

  var form = document.getElementById("form-them");
  var oNhap = document.getElementById("o-nhap");
  var ul = document.getElementById("danh-sach");
  var chanTrang = document.getElementById("chan-trang");
  var thongBaoTrong = document.getElementById("thong-bao-trong");

  // Mảng trạng thái công việc: { id, ten, done }
  var danhSach = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
  ];
  var idTiepTheo = 4;

  function taoDong(viec) {
    var li = document.createElement("li");
    li.setAttribute("data-id", viec.id);
    if (viec.done) li.classList.add("done");

    var oKiem = document.createElement("button");
    oKiem.type = "button";
    oKiem.className = "o-kiem";
    oKiem.setAttribute("role", "checkbox");
    oKiem.setAttribute("aria-checked", viec.done ? "true" : "false");
    oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);

    var ten = document.createElement("span");
    ten.className = "ten-viec";
    ten.textContent = viec.ten; // textContent để tránh chèn HTML

    var nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", "Xoá công việc: " + viec.ten);

    li.appendChild(oKiem);
    li.appendChild(ten);
    li.appendChild(nutXoa);
    return li;
  }

  function veLai() {
    ul.textContent = "";
    danhSach.forEach(function (viec) {
      ul.appendChild(taoDong(viec));
    });
    thongBaoTrong.hidden = danhSach.length > 0;
    capNhatDem();
  }

  function capNhatDem() {
    var chuaXong = danhSach.filter(function (v) { return !v.done; }).length;
    chanTrang.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
  }

  function themViec(ten) {
    danhSach.push({ id: idTiepTheo++, ten: ten, done: false });
    veLai();
  }

  function batTat(id) {
    danhSach.forEach(function (v) {
      if (v.id === id) v.done = !v.done;
    });
    veLai();
  }

  function xoaViec(id) {
    danhSach = danhSach.filter(function (v) { return v.id !== id; });
    veLai();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // form hỗ trợ cả phím Enter lẫn nút Thêm
    var ten = oNhap.value.trim();
    if (ten === "") {
      oNhap.focus();
      return;
    }
    themViec(ten);
    oNhap.value = "";
    oNhap.focus();
  });

  // Uỷ quyền sự kiện cho <ul>
  ul.addEventListener("click", function (e) {
    var li = e.target.closest("li");
    if (!li) return;
    var id = Number(li.getAttribute("data-id"));
    if (e.target.closest(".nut-xoa")) {
      xoaViec(id);
    } else {
      batTat(id); // bấm vào dòng hoặc ô vuông đều đổi trạng thái
    }
  });

  veLai();
})();
