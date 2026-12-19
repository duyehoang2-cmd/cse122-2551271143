(function () {
  "use strict";

  var phepTinhEl = document.getElementById("phep-tinh");
  var ketQuaEl = document.getElementById("ket-qua");

  var bieuThuc = "";       // chuỗi biểu thức đang nhập (dùng ký hiệu × ÷ −)
  var daTinhXong = false;  // true sau khi bấm "="

  var TOAN_TU = "+−×÷";

  /* ---------- Bộ tính giá trị biểu thức (không dùng eval) ---------- */

  function tachToken(chuoi) {
    var tokens = [];
    var i = 0;
    while (i < chuoi.length) {
      var c = chuoi[i];
      if (c === " ") { i++; continue; }
      if ((c >= "0" && c <= "9") || c === ".") {
        var j = i;
        var soDiem = 0;
        while (j < chuoi.length && ((chuoi[j] >= "0" && chuoi[j] <= "9") || chuoi[j] === ".")) {
          if (chuoi[j] === ".") soDiem++;
          j++;
        }
        if (soDiem > 1 || chuoi.slice(i, j) === ".") throw new Error("so-sai");
        tokens.push({ loai: "so", giaTri: parseFloat(chuoi.slice(i, j)) });
        i = j;
      } else if (TOAN_TU.indexOf(c) !== -1 || c === "%" || c === "(" || c === ")") {
        tokens.push({ loai: c });
        i++;
      } else {
        throw new Error("ky-tu-la");
      }
    }
    return tokens;
  }

  // Văn phạm: bieuThuc = hang { (+|−) hang } ; hang = donThuc { (×|÷) donThuc }
  // donThuc = [+|−] nguyen { % } ; nguyen = số | "(" bieuThuc ")"
  function tinhBieuThuc(chuoi) {
    var tokens = tachToken(chuoi);
    var vt = 0;

    function xem() { return tokens[vt] ? tokens[vt].loai : null; }

    function bieuThuc() {
      var kq = hang();
      while (xem() === "+" || xem() === "−") {
        var op = tokens[vt++].loai;
        var b = hang();
        kq = op === "+" ? kq + b : kq - b;
      }
      return kq;
    }

    function hang() {
      var kq = donThuc();
      while (xem() === "×" || xem() === "÷") {
        var op = tokens[vt++].loai;
        var b = donThuc();
        if (op === "÷" && b === 0) throw new Error("chia-0");
        kq = op === "×" ? kq * b : kq / b;
      }
      return kq;
    }

    function donThuc() {
      if (xem() === "−") { vt++; return -donThuc(); }
      if (xem() === "+") { vt++; return donThuc(); }
      var kq = nguyen();
      while (xem() === "%") { vt++; kq = kq / 100; }
      return kq;
    }

    function nguyen() {
      var t = tokens[vt];
      if (!t) throw new Error("thieu");
      if (t.loai === "so") { vt++; return t.giaTri; }
      if (t.loai === "(") {
        vt++;
        var kq = bieuThuc();
        if (xem() !== ")") throw new Error("thieu-ngoac");
        vt++;
        return kq;
      }
      throw new Error("sai-cu-phap");
    }

    var ketQua = bieuThuc();
    if (vt < tokens.length) throw new Error("thua");
    return ketQua;
  }

  /* ---------- Hiển thị ---------- */

  function dinhDangSo(n) {
    if (!isFinite(n)) throw new Error("tran-so");
    // làm tròn 12 chữ số có nghĩa để 0.1 + 0.2 = 0.3
    var s = String(parseFloat(n.toPrecision(12)));
    if (s.indexOf("e") !== -1) return s;
    var phan = s.split(".");
    phan[0] = phan[0].replace(/\B(?=(\d{3})+(?!\d))/g, "");
    return phan.join(".");
  }

  function lamDep(chuoi) {
    return chuoi.replace(/([+−×÷])/g, " $1 ").replace(/\s+/g, " ").trim();
  }

  function capNhatManHinh() {
    phepTinhEl.textContent = lamDep(bieuThuc);
    var phanCuoi = bieuThuc.match(/[0-9.]+%*$/);
    if (!daTinhXong) {
      ketQuaEl.textContent = phanCuoi ? phanCuoi[0] : (bieuThuc === "" ? "0" : ketQuaEl.textContent);
    }
  }

  function hienLoi(thongBao) {
    ketQuaEl.textContent = thongBao;
    bieuThuc = "";
    daTinhXong = true;
  }

  /* ---------- Xử lý nhập ---------- */

  function demNgoacMo() {
    var mo = (bieuThuc.match(/\(/g) || []).length;
    var dong = (bieuThuc.match(/\)/g) || []).length;
    return mo - dong;
  }

  function nhapSo(ky) {
    if (daTinhXong) { bieuThuc = ""; daTinhXong = false; }
    if (ky === ".") {
      var so = bieuThuc.match(/[0-9.]*$/)[0];
      if (so.indexOf(".") !== -1) return;
      if (so === "") ky = "0.";
    } else {
      var hienTai = bieuThuc.match(/[0-9.]*$/)[0];
      if (hienTai === "0") bieuThuc = bieuThuc.slice(0, -1); // bỏ số 0 đứng đầu
      if (/[)%]$/.test(bieuThuc)) bieuThuc += "×"; // 2(3 → ngầm hiểu nhân
    }
    bieuThuc += ky;
    capNhatManHinh();
  }

  function nhapPhep(ky) {
    if (daTinhXong) {
      daTinhXong = false;
      if (bieuThuc === "") bieuThuc = ketQuaEl.textContent === "0" ? "0" : "";
    }
    if (ky === "%") {
      if (/[0-9)%]$/.test(bieuThuc)) bieuThuc += "%";
    } else {
      if (bieuThuc === "") {
        if (ky === "−") bieuThuc = "−";
        else bieuThuc = "0" + ky;
      } else if (/[+−×÷]$/.test(bieuThuc)) {
        // đổi phép tính liền trước
        if (bieuThuc === "−") return;
        if (ky === "−" && /[×÷]$/.test(bieuThuc)) {
          bieuThuc += ky; // dấu trừ đứng sau × hoặc ÷ là số âm: 3×−2
        } else {
          bieuThuc = bieuThuc.replace(/[+−×÷]+$/, "") + ky;
        }
      } else if (/\($/.test(bieuThuc)) {
        if (ky === "−") bieuThuc += ky;
      } else {
        bieuThuc += ky;
      }
    }
    capNhatManHinh();
  }

  function nhapNgoac() {
    if (daTinhXong) { bieuThuc = ""; daTinhXong = false; }
    var coTheDong = demNgoacMo() > 0 && /[0-9)%]$/.test(bieuThuc);
    if (coTheDong) {
      bieuThuc += ")";
    } else {
      if (/[0-9)%]$/.test(bieuThuc)) bieuThuc += "×";
      bieuThuc += "(";
    }
    capNhatManHinh();
  }

  function xoaHet() {
    bieuThuc = "";
    daTinhXong = false;
    phepTinhEl.textContent = "";
    ketQuaEl.textContent = "0";
  }

  function xoaMotKyTu() {
    if (daTinhXong) { xoaHet(); return; }
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh();
    if (bieuThuc === "") ketQuaEl.textContent = "0";
  }

  function tinhKetQua() {
    if (bieuThuc === "") return;
    var bt = bieuThuc;
    // tự đóng các ngoặc còn thiếu và bỏ phép tính thừa ở cuối
    bt = bt.replace(/[+−×÷]+$/, "");
    for (var n = demNgoacMo(); n > 0; n--) bt += ")";
    try {
      var kq = dinhDangSo(tinhBieuThuc(bt));
      phepTinhEl.textContent = lamDep(bt) + " =";
      ketQuaEl.textContent = kq;
      bieuThuc = kq.replace("-", "−");
      daTinhXong = true;
      // giữ kết quả để tính tiếp (bấm phép tính sẽ nối vào kết quả)
    } catch (loi) {
      phepTinhEl.textContent = lamDep(bt);
      hienLoi(loi.message === "chia-0" ? "Lỗi: chia cho 0" : "Lỗi biểu thức");
    }
  }

  function xuLyNut(nut) {
    var hanhDong = nut.getAttribute("data-hanh-dong");
    var giaTri = nut.getAttribute("data-gia-tri");
    if (hanhDong === "xoa") xoaHet();
    else if (hanhDong === "bang") tinhKetQua();
    else if (hanhDong === "ngoac") nhapNgoac();
    else if (giaTri !== null) {
      if (/^[0-9.]$/.test(giaTri)) nhapSo(giaTri);
      else nhapPhep(giaTri);
    }
  }

  /* ---------- Lắng nghe sự kiện ---------- */

  document.querySelector(".ban-phim").addEventListener("click", function (e) {
    var nut = e.target.closest(".nut");
    if (nut) xuLyNut(nut);
  });

  var BANG_PHIM = { "*": "×", "/": "÷", "-": "−", "+": "+", "%": "%" };

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;
    if (/^[0-9.]$/.test(k)) { nhapSo(k); }
    else if (BANG_PHIM[k]) { nhapPhep(BANG_PHIM[k]); }
    else if (k === "(" || k === ")") { nhapNgoac(); }
    else if (k === "Enter" || k === "=") {
      if (e.target.closest && e.target.closest(".nut") && k === "Enter") return; // để nút tự xử lý
      tinhKetQua();
    }
    else if (k === "Backspace") { xoaMotKyTu(); }
    else if (k === "Escape" || k === "Delete" || k === "c" || k === "C") { xoaHet(); }
    else return;
    e.preventDefault();
  });
})();
