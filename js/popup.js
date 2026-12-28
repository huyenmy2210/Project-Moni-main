// Dùng chung cho các trang chính. data-open-popup chứa id của hộp thoại.
document.querySelectorAll("[data-open-popup]").forEach(nut => {
  nut.addEventListener("click", function (event) {
    const popup = document.getElementById(nut.dataset.openPopup);
    if (!popup) return;
    event.preventDefault();
    popup.showModal();
  });
});

// Nút đóng chỉ tác động đến hộp thoại đang chứa nó.
document.querySelectorAll("[data-close-popup]").forEach(nut => {
  nut.addEventListener("click", function () {
    nut.closest("dialog").close();
  });
});

// Bấm vào nền xám cũng có thể đóng popup.
document.querySelectorAll("dialog.moni-popup").forEach(popup => {
  popup.addEventListener("click", function (event) {
    if (event.target === popup) popup.close();
  });
});
