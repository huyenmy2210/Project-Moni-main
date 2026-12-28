// Trang đăng nhập, đăng ký và quên mật khẩu chỉ dùng để minh họa.
// HTML tự kiểm tra required, type="email", minlength và pattern trước khi gửi form.

// 1. Đổi kiểu ô nhập để hiện hoặc che mật khẩu.
document.querySelectorAll("[data-toggle-password]").forEach(nut => {
  nut.onclick = function () {
    const oNhap = document.getElementById(nut.dataset.togglePassword);
    const hien = oNhap.type === "password";
    oNhap.type = hien ? "text" : "password";
    nut.setAttribute("aria-pressed", hien);
    nut.setAttribute("aria-label", hien ? "Ẩn mật khẩu" : "Hiện mật khẩu");
  };
});

// 2. HTML không tự so sánh hai mật khẩu nên cần kiểm tra thêm bằng JavaScript.
function kiemTraMatKhau(idMatKhau, idNhapLai) {
  const matKhau = document.getElementById(idMatKhau);
  const nhapLai = document.getElementById(idNhapLai);
  if (!nhapLai) return;

  function soSanh() {
    const khop = matKhau.value === nhapLai.value;
    nhapLai.setCustomValidity(khop ? "" : "Mật khẩu nhập lại chưa khớp.");
  }
  matKhau.oninput = soSanh;
  nhapLai.oninput = soSanh;
}
kiemTraMatKhau("register-password", "register-confirm");
kiemTraMatKhau("reset-password", "reset-confirm");

// 3. Chỉ ghi nhớ email nếu được chọn. Không lưu mật khẩu.
const dangNhap = document.getElementById("form-login");
if (dangNhap) {
  const email = document.getElementById("login-email");
  const ghiNho = document.getElementById("login-remember");
  email.value = localStorage.getItem("moni_email_nho") || "";
  ghiNho.checked = email.value !== "";
  dangNhap.onsubmit = function () {
    if (ghiNho.checked) localStorage.setItem("moni_email_nho", email.value);
    else localStorage.removeItem("moni_email_nho");
  };
}

// 4. Dùng tên vừa nhập để chào người dùng trên màn hình tạo ví mẫu.
const dangKy = document.getElementById("form-register");
if (dangKy) {
  dangKy.onsubmit = function () {
    sessionStorage.setItem("tenMoni", document.getElementById("register-name").value);
  };
}

// 5. Phần sau dấu # trên địa chỉ cho biết bước cần hiển thị trong verify.html.
const quenMatKhau = document.getElementById("form-forgot");
if (quenMatKhau) {
  const ten = document.getElementById("verify-user-name");
  ten.textContent = sessionStorage.getItem("tenMoni") || "Minh An";
  function hienBuocXacMinh() {
    let buoc = location.hash.slice(1);
    if (!["forgot", "code", "reset", "done"].includes(buoc)) buoc = "wallet";
    document.querySelectorAll("[data-verify-step]").forEach(the => {
      the.hidden = the.dataset.verifyStep !== buoc;
    });
  }
  hienBuocXacMinh();
  window.onhashchange = hienBuocXacMinh;

  // Chuyển bước tại chỗ. Mã chỉ là ví dụ, không gửi email thật.
  document.querySelectorAll(".auth-form").forEach(form => {
    form.onsubmit = function (event) {
      event.preventDefault();
      document.getElementById("verify-email-target").textContent =
        document.getElementById("forgot-email").value || "an@example.com";
      location.hash = form.dataset.buoc;
    };
  });
  document.getElementById("btn-resend-code").onclick = function () {
    document.getElementById("resend-code-note").hidden = false;
  };
}
