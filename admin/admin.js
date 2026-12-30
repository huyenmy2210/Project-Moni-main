// Hai trang dùng chung một hộp thoại xác nhận. Chỉ minh họa, không ghi dữ liệu.
const confirmBox = document.querySelector("#confirm");

function hoiLai(tieuDe, noiDung, nut, canhBao) {
  document.querySelector("#question").textContent = tieuDe;
  document.querySelector("#message").textContent = noiDung;
  const dongY = document.querySelector("#agree");
  dongY.textContent = nut;
  dongY.className = canhBao ? "danger" : "primary";
  confirmBox.showModal();
}

// Tìm theo tên hoặc email và lọc theo trạng thái hiển thị trên bảng.
const boLoc = document.querySelector("#filters");
if (boLoc) {
  const tim = boLoc.querySelector("input");
  const trangThai = boLoc.querySelector("select");

  function locTaiKhoan() {
    let soDong = 0;
    for (const dong of document.querySelectorAll("tbody tr")) {
      const thongTin = dong.cells[0].textContent.toLowerCase();
      const dungTen = thongTin.includes(tim.value.trim().toLowerCase());
      const dungLoai = !trangThai.value || dong.className === trangThai.value;
      dong.hidden = !(dungTen && dungLoai);
      if (!dong.hidden) soDong++;
    }
    document.querySelector("#empty").hidden = soDong > 0;
  }

  boLoc.oninput = locTaiKhoan;
  boLoc.onsubmit = function (e) { e.preventDefault(); };
  boLoc.onreset = function () { setTimeout(locTaiKhoan, 0); };

  for (const nut of document.querySelectorAll(".access")) {
    nut.onclick = function () {
      const dong = nut.closest("tr");
      const ten = dong.querySelector(".profile div").firstChild.textContent;
      const khoa = dong.className === "active";
      const hanhDong = khoa ? "Khóa" : "Mở khóa";
      const moTa = khoa ? " sẽ tạm thời không thể đăng nhập." : " sẽ có thể đăng nhập lại.";
      hoiLai(hanhDong + " tài khoản?", ten + moTa, hanhDong, khoa);
    };
  }
}

// Dùng chung biểu mẫu cho Thêm và Sửa. method="dialog" giúp đóng khi bấm nút.
const sua = document.querySelector("#editor");
if (sua) {
  const ten = sua.querySelector("#name");
  const loai = sua.querySelector("#type");
  const bieuTuong = sua.querySelector("select:not(#type)");
  document.querySelector("#add").onclick = function () {
    sua.querySelector("form").reset();
    document.querySelector("#form-title").textContent = "Thêm danh mục";
    sua.showModal();
  };

  for (const dong of document.querySelectorAll(".item")) {
    const nhan = dong.querySelector("span").textContent;
    dong.querySelector(".edit").onclick = function () {
      document.querySelector("#form-title").textContent = "Sửa danh mục";
      ten.value = nhan;
      loai.value = dong.closest("article").querySelector("h3").textContent;
      bieuTuong.value = nhan;
      sua.showModal();
    };
    dong.querySelector(".delete").onclick = function () {
      hoiLai("Xóa danh mục?", "Xóa “" + nhan + "” khỏi danh mục mặc định của tài khoản mới?", "Xóa", true);
    };
  }
}
