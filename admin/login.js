// Tài khoản mẫu để chuyển giữa hai giao diện tĩnh. Không dùng để xác thực thật.
const oEmail = document.querySelector("#login-email");
const oMatKhau = document.querySelector("#login-password");
const danhSachMau = document.querySelector("#demo-list");
const nutMau = document.querySelector("#demo-open");

function hienTaiKhoan(mo) {
  danhSachMau.hidden = !mo;
  nutMau.setAttribute("aria-expanded", mo);
}

oEmail.onclick = function () { hienTaiKhoan(true); };
oEmail.oninput = function () { hienTaiKhoan(false); };
nutMau.onclick = function () { hienTaiKhoan(danhSachMau.hidden); };

for (const nut of danhSachMau.querySelectorAll("button")) {
  nut.onclick = function () {
    oEmail.value = nut.dataset.email;
    oMatKhau.value = "MoniDemo!26";
    hienTaiKhoan(false);
    oMatKhau.focus();
  };
}
document.addEventListener("click", function (e) {
  if (!oEmail.parentElement.contains(e.target)) hienTaiKhoan(false);
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") hienTaiKhoan(false);
});

// Giữ nguyên phần ghi nhớ email trong auth.js.
document.querySelector("#form-login").addEventListener("submit", function (e) {
  if (oEmail.value.trim().toLowerCase() === "admin@moni.vn") {
    e.preventDefault();
    location.href = "../admin/index.html";
  }
});
