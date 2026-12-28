
document.querySelectorAll("[data-open-popup]").forEach(nut => {
  nut.addEventListener("click", function (event) {
    const popup = document.getElementById(nut.dataset.openPopup);
    if (!popup) return;
    event.preventDefault();
    popup.showModal();
  });
});

document.querySelectorAll("[data-close-popup]").forEach(nut => {
  nut.addEventListener("click", function () {
    nut.closest("dialog").close();
  });
});

document.querySelectorAll("dialog.moni-popup").forEach(popup => {
  popup.addEventListener("click", function (event) {
    if (event.target === popup) popup.close();
  });
});
