"use strict";

/* Mảng dữ liệu đối tượng: mỗi phần tử là một kỳ quan */
var danhSachKyQuan = [
  {
    ten: "Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    anh: "images/1-vinh-ha-long.jpg"
  },
  {
    ten: "Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    anh: "images/2-son-doong.jpg"
  },
  {
    ten: "Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    anh: "images/3-thac-ban-gioc.jpg"
  },
  {
    ten: "Fansipan",
    moTa: "\u201CMái nhà Đông Dương\u201D, cao 3.147 m, thuộc Lào Cai.",
    anh: "images/4-fansipan.jpg"
  },
  {
    ten: "Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    anh: "images/5-mekong.jpg"
  },
  {
    ten: "Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    anh: "images/6-phong-nha.jpg"
  }
];

/* Tạo một thẻ <article class="the"> cho kỳ quan thứ stt (bắt đầu từ 1) */
function taoThe(kyQuan, stt) {
  var the = document.createElement("article");
  the.className = "the";

  var anh = document.createElement("img");
  anh.className = "the__anh";
  anh.src = kyQuan.anh;
  anh.alt = kyQuan.ten;
  anh.loading = "lazy";

  var noiDung = document.createElement("div");
  noiDung.className = "the__noi-dung";

  var tieuDe = document.createElement("h2");
  tieuDe.className = "the__tieu-de";
  tieuDe.textContent = stt + ". " + kyQuan.ten;

  var moTa = document.createElement("p");
  moTa.className = "the__mo-ta";
  moTa.textContent = kyQuan.moTa;

  noiDung.appendChild(tieuDe);
  noiDung.appendChild(moTa);
  the.appendChild(anh);
  the.appendChild(noiDung);
  return the;
}

function hienThiDanhSach() {
  var luoi = document.getElementById("luoi-ky-quan");
  luoi.textContent = ""; /* xoá thông báo <noscript> nếu có */
  danhSachKyQuan.forEach(function (kyQuan, viTri) {
    luoi.appendChild(taoThe(kyQuan, viTri + 1));
  });
}

hienThiDanhSach();
