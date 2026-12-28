document.addEventListener("DOMContentLoaded", () => {
  // Mỗi dòng đã có tên, ví và danh mục trong các thuộc tính data-* của HTML.
  // Chỉ ẩn những dòng không khớp, không thay đổi dữ liệu mẫu.
  const timKiem = document.querySelector(".filter-search input");
  const vi = document.getElementById("selected-wallet-label");
  const danhMuc = document.getElementById("selected-category-label");
  const cacDong = document.querySelectorAll(".transaction-row");

  function locGiaoDich() {
    const tuKhoa = timKiem.value.trim().toLowerCase();
    cacDong.forEach(dong => {
      const dungTen = dong.dataset.title.toLowerCase().includes(tuKhoa);
      const dungVi = vi.textContent === "Tất cả ví" || dong.dataset.wallet.includes(vi.textContent);
      const dungLoai = danhMuc.textContent === "Tất cả danh mục" || dong.dataset.category === danhMuc.textContent;
      dong.hidden = !(dungTen && dungVi && dungLoai);
    });
  }
  timKiem.oninput = locGiaoDich;

  // Cập nhật nhãn trên nút và dấu tích trong popup.
  function chonBoLoc(nut) {
    const nhom = nut.closest("[data-filter-group]");
    const nhan = nhom.dataset.filterGroup === "wallet" ? vi : danhMuc;
    nhan.textContent = nut.dataset.value;
    nhom.querySelector(".is-active").classList.remove("is-active");
    nut.classList.add("is-active");
  }

  document.querySelectorAll(".filter-option").forEach(nut => {
    nut.onclick = function () {
      chonBoLoc(nut);
      locGiaoDich();
      nut.closest("dialog").close();
    };
  });
  document.querySelectorAll("[data-reset-filters]").forEach(nut => {
    nut.onclick = function () {
      chonBoLoc(document.querySelector('[data-value="Tất cả ví"]'));
      chonBoLoc(document.querySelector('[data-value="Tất cả danh mục"]'));
      locGiaoDich();
      nut.closest("dialog").close();
    };
  });

  // Chọn Kỳ báo cáo
  const periodLabel = document.getElementById("selected-period-label");
  document.querySelectorAll(".period-option").forEach((option) => {
    option.addEventListener("click", () => {
      document.querySelectorAll(".period-option").forEach((o) => o.classList.remove("is-active"));
      option.classList.add("is-active");
      if (periodLabel) {
        periodLabel.textContent = option.getAttribute("data-period");
      }
      const dialog = option.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  // Bấm vào từng dòng giao dịch để mở popup Chi tiết giao dịch (dùng chung 1 dialog, tự điền dữ liệu)
  const txDetailDialog = document.getElementById("popup-tx-detail");
  const detailTitle = document.getElementById("tx-detail-title");
  const detailAmount = document.getElementById("tx-detail-amount");
  const detailCategory = document.getElementById("tx-detail-category");
  const detailWallet = document.getElementById("tx-detail-wallet");
  const detailDate = document.getElementById("tx-detail-date");

  document.querySelectorAll("[data-tx-detail]").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest(".row-action")) return; // Không mở nếu bấm nút sửa/xóa
      if (!txDetailDialog) return;

      detailTitle.textContent = row.dataset.title || "";
      detailAmount.textContent = row.dataset.amount || "";
      detailCategory.textContent = row.dataset.category || "";
      detailWallet.textContent = row.dataset.wallet || "";
      detailDate.textContent = row.dataset.date || "";

      txDetailDialog.showModal();
    });
  });

  // Chỉ minh họa thao tác. Không thay đổi danh sách và số dư.
  const action = document.getElementById("tx-action");
  const title = document.getElementById("tx-action-title");
  const edit = document.getElementById("tx-edit-fields");
  const remove = document.getElementById("tx-delete-info");
  const result = document.getElementById("tx-result");
  const form = action.querySelector("form");
  const cancel = action.querySelector("footer button");
  const confirm = action.querySelector("[type=submit]");
  let selected;

  function openAction(row, deleting) {
    const data = row.dataset;
    if (txDetailDialog.open) txDetailDialog.close();
    title.textContent = deleting ? "Xóa giao dịch?" : "Sửa giao dịch";
    edit.hidden = deleting;
    remove.hidden = !deleting;
    result.hidden = true;
    cancel.hidden = false;
    confirm.textContent = deleting ? "Xóa" : "Lưu";
    confirm.classList.toggle("delete-action", deleting);
    form.noValidate = deleting;

    if (deleting) {
      document.getElementById("tx-delete-name").textContent = data.title;
      document.getElementById("tx-delete-amount").textContent = data.amount;
      document.getElementById("tx-delete-wallet").textContent = data.wallet.replace(/\s{2,}/, " → ");
    } else {
      form.elements.txName.value = data.title;
      form.elements.amount.value = data.amount.replace(" VND", "");
      form.elements.note.value = data.note || "";
      form.elements.date.value = data.date.split("/").reverse().join("-");
    }
    action.showModal();
    action.scrollTop = 0;
  }

  document.querySelectorAll("[data-tx-detail]").forEach(row => {
    row.addEventListener("click", () => { selected = row; });
    const [pencil, trash] = row.querySelectorAll(".row-action");
    pencil.onclick = () => openAction(row, false);
    trash.onclick = () => openAction(row, true);
  });
  txDetailDialog.querySelector(".tx-detail-edit-btn").onclick = () => openAction(selected, false);
  txDetailDialog.querySelector(".tx-detail-delete-btn").onclick = () => openAction(selected, true);

  form.onsubmit = event => {
    event.preventDefault();
    if (!result.hidden) return action.close();
    const deleting = !remove.hidden;
    title.textContent = deleting ? "Đã xóa giao dịch" : "Đã cập nhật giao dịch";
    result.textContent = "Đây là bản minh họa. Dữ liệu mẫu vẫn được giữ nguyên.";
    result.hidden = false;
    edit.hidden = remove.hidden = cancel.hidden = true;
    confirm.classList.remove("delete-action");
    confirm.textContent = "Đóng";
    confirm.focus();
  };
  action.onclick = event => {
    if (event.target === action) action.close();
  };


  // Đánh dấu tất cả thông báo đã đọc
  const markReadBtn = document.getElementById("btn-mark-all-read");
  if (markReadBtn) {
    markReadBtn.addEventListener("click", () => {
      document.querySelectorAll(".notif-item.is-unread").forEach((item) => {
        item.classList.remove("is-unread");
      });
    });
  }
});