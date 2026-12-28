// Mỗi loại giao dịch có một popup HTML với ba phần.
// Chỉ hiện phần cần xem. Ẩn form thay vì xóa để nút Sửa giữ lại nội dung.
function hienBuoc(popup, buoc) {
  popup.querySelector(".nhap").hidden = buoc !== "nhap";
  popup.querySelector(".xac-nhan").hidden = buoc !== "xac-nhan";
  popup.querySelector(".ket-qua").hidden = buoc !== "ket-qua";
  popup.scrollTop = 0;
}

// Khi bắt đầu lại, đưa các ô nhập về giá trị mẫu ghi sẵn trong HTML.
function moGiaoDich(loai) {
  const popup = document.getElementById("them-" + loai);
  if (!popup) return;
  popup.querySelector("form").reset();
  hienBuoc(popup, "nhap");
  popup.showModal();
}

// Bấm loại giao dịch để mở popup ngay tại trang hiện tại.
document.querySelectorAll(".tx-type-option").forEach(link => {
  link.onclick = function (event) {
    event.preventDefault(); // Không chuyển sang trang khác khi bấm liên kết.
    link.closest("dialog").close();
    moGiaoDich(link.dataset.loai);
  };
});

document.querySelectorAll(".them-giao-dich").forEach(popup => {
  const form = popup.querySelector("form");

  // Chuyển tiền cần hai ví khác nhau. Dùng thông báo có sẵn của trình duyệt.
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

  // Bước 1: Chép nội dung sang phần xác nhận. Không gửi dữ liệu lên máy chủ.
  form.onsubmit = function (event) {
    event.preventDefault();
    popup.querySelector(".so-tien").textContent = form.elements.amount.value + " VND";
    popup.querySelector(".vi").textContent = form.elements.wallet.value;
    popup.querySelector(".phan-loai").textContent = form.elements.category.value;
    popup.querySelector(".ghi-chu").textContent = form.elements.note.value || "Không có";
    // Ô ngày trả về năm-tháng-ngày. Đổi thành ngày/tháng/năm để hiển thị.
    popup.querySelector(".ngay").textContent = form.elements.date.value.split("-").reverse().join("/");
    hienBuoc(popup, "xac-nhan");
  };

  // Bước 2: Quay lại sửa hoặc xem kết quả mẫu. Không tính hay lưu số dư.
  popup.querySelector(".sua").onclick = () => hienBuoc(popup, "nhap");
  popup.querySelector(".luu").onclick = () => hienBuoc(popup, "ket-qua");

  // Nút Hủy, Đóng và dấu X đều đóng cùng một popup.
  popup.querySelectorAll(".dong").forEach(nut => {
    nut.onclick = () => popup.close();
  });
  popup.onclick = function (event) {
    if (event.target === popup) popup.close();
  };
});

// Hỗ trợ mở trực tiếp đường dẫn transactions.html?type=income.
const loaiGiaoDich = new URLSearchParams(location.search).get("type");
if (loaiGiaoDich) moGiaoDich(loaiGiaoDich);
