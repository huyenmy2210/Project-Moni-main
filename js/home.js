// Nút con mắt chỉ đổi cách hiển thị, không thay đổi số dư mẫu.
const nutMat = document.querySelector(".balance-eye");
const soDu = document.querySelector(".balance-amount");
const soDuMau = soDu.textContent;
nutMat.onclick = function () {
  const dangHien = soDu.textContent === soDuMau;
  soDu.textContent = dangHien ? "•••••• VND" : soDuMau;
  nutMat.setAttribute("aria-label", dangHien ? "Hiện số dư" : "Ẩn số dư");
};

// Đổi nhãn của kỳ báo cáo. Biểu đồ bên dưới vẫn là hình minh họa.
const cacKy = document.querySelectorAll(".period-option");
cacKy.forEach(nut => {
  nut.onclick = function () {
    cacKy.forEach(ky => ky.classList.remove("is-active"));
    nut.classList.add("is-active");
    document.getElementById("ky-bao-cao").textContent = nut.dataset.period;
    nut.closest("dialog").close();
  };
});

// Bỏ dấu chấm chưa đọc của các thông báo mẫu.
const markReadBtn = document.getElementById("btn-mark-all-read");
if (markReadBtn) {
  markReadBtn.addEventListener("click", () => {
    document.querySelectorAll(".notif-item.is-unread").forEach((item) => {
      item.classList.remove("is-unread");
    });
  });
}