
function hienBuoc(popup, buoc) {
  popup.querySelector(".nhap").hidden = buoc !== "nhap";
  popup.querySelector(".xac-nhan").hidden = buoc !== "xac-nhan";
  popup.querySelector(".ket-qua").hidden = buoc !== "ket-qua";
  popup.scrollTop = 0;
}

function moGiaoDich(loai) {
  const popup = document.getElementById("them-" + loai);
  if (!popup) return;
  popup.querySelector("form").reset();
  hienBuoc(popup, "nhap");
  popup.showModal();
}

document.querySelectorAll(".tx-type-option").forEach(link => {
  link.onclick = function (event) {
    event.preventDefault(); 
    link.closest("dialog").close();
    moGiaoDich(link.dataset.loai);
  };
});

document.querySelectorAll(".them-giao-dich").forEach(popup => {
  const form = popup.querySelector("form");

  if (popup.id === "them-transfer") {
    const viGui = form.elements.wallet;
    const viNhan = form.elements.category;
    function kiemTraVi() {
      const trungVi = viGui.value === viNhan.value;
      viNhan.setCustomValidity(trungVi ? "Hãy chọn ví nhận khác ví chuyển." : "");
    }
    viGui.onchange = kiemTraVi;
    viNhan.onchange = kiemTraVi;
    form.onreset = () => viNhan.setCustomValidity("");
  }

  form.onsubmit = function (event) {
    event.preventDefault();
    popup.querySelector(".so-tien").textContent = form.elements.amount.value + " VND";
    popup.querySelector(".vi").textContent = form.elements.wallet.value;
    popup.querySelector(".phan-loai").textContent = form.elements.category.value;
    popup.querySelector(".ghi-chu").textContent = form.elements.note.value || "Không có";
    popup.querySelector(".ngay").textContent = form.elements.date.value.split("-").reverse().join("/");
    hienBuoc(popup, "xac-nhan");
  };

  popup.querySelector(".sua").onclick = () => hienBuoc(popup, "nhap");
  popup.querySelector(".luu").onclick = () => hienBuoc(popup, "ket-qua");
  popup.querySelectorAll(".dong").forEach(nut => {
    nut.onclick = () => popup.close();
  });
  popup.onclick = function (event) {
    if (event.target === popup) popup.close();
  };
});

const loaiGiaoDich = new URLSearchParams(location.search).get("type");
if (loaiGiaoDich) moGiaoDich(loaiGiaoDich);
