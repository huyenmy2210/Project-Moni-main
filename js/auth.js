
document.querySelectorAll("[data-toggle-password]").forEach(nut => {
  nut.onclick = function () {
    const oNhap = document.getElementById(nut.dataset.togglePassword);
    const hien = oNhap.type === "password";
    oNhap.type = hien ? "text" : "password";
    nut.setAttribute("aria-pressed", hien);
    nut.setAttribute("aria-label", hien ? "Ẩn mật khẩu" : "Hiện mật khẩu");
  };
});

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

const dangKy = document.getElementById("form-register");
if (dangKy) {
  dangKy.onsubmit = function () {
    sessionStorage.setItem("tenMoni", document.getElementById("register-name").value);
  };
}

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
