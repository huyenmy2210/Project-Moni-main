document.addEventListener("DOMContentLoaded", () => {
  // Chọn tháng trong popup Ngân sách theo tháng
  const periodLabel = document.getElementById("selected-budget-period");
  document.querySelectorAll(".month-option").forEach((option) => {
    option.addEventListener("click", () => {
      document.querySelectorAll(".month-option").forEach((o) => o.classList.remove("is-active"));
      option.classList.add("is-active");
      const month = option.getAttribute("data-month");
      if (periodLabel) periodLabel.textContent = `Tháng ${month}/2026`;
      const dialog = option.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  // Biến lưu ngân sách đang mở để nối tiếp sang Sửa / Xóa / Đã lưu
  let currentBudget = {
    name: "Ăn uống",
    limit: "4.000.000 VND",
    editLimit: "4.500.000 VND",
    spent: "2.000.000 VND",
    period: "Tháng 12, 2026",
  };

  const detailDialog = document.getElementById("popup-budget-detail");
  const editDialog = document.getElementById("popup-edit-budget");
  const savedDialog = document.getElementById("popup-budget-saved");
  const deleteDialog = document.getElementById("popup-delete-budget");
  const deletedDialog = document.getElementById("popup-budget-deleted");

  // Bấm nút ••• trên thẻ Ăn uống / Di chuyển / Nhà ở
  document.querySelectorAll("[data-budget-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentBudget = {
        name: btn.dataset.name,
        limit: btn.dataset.limit,
        editLimit: btn.dataset.editLimit || btn.dataset.limit,
        spent: btn.dataset.spent,
        period: btn.dataset.period,
      };

      document.getElementById("detail-budget-title").textContent = currentBudget.name;
      document.getElementById("detail-budget-limit").textContent = currentBudget.limit;
      document.getElementById("detail-budget-spent").textContent = currentBudget.spent;
      document.getElementById("detail-budget-diff-label").textContent = btn.dataset.diffLabel;
      const diffValEl = document.getElementById("detail-budget-diff-value");
      diffValEl.textContent = btn.dataset.diffValue;
      diffValEl.classList.toggle("is-over", btn.dataset.diffOver === "true");
      document.getElementById("detail-budget-period").textContent = currentBudget.period;

      detailDialog.showModal();
    });
  });

  // Từ Chi tiết -> Chỉnh sửa -> Sửa ngân sách
  document.getElementById("btn-open-edit-budget")?.addEventListener("click", () => {
    detailDialog.close();
    document.getElementById("edit-category").value = currentBudget.name;
    document.getElementById("edit-limit").value = currentBudget.editLimit;
    document.getElementById("edit-period").value = currentBudget.period;
    editDialog.showModal();
  });

  // Từ Sửa ngân sách -> Lưu -> Đã lưu thay đổi
  document.getElementById("form-edit-budget")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newCat = document.getElementById("edit-category").value;
    const newLimit = document.getElementById("edit-limit").value;
    document.getElementById("saved-budget-category").textContent = newCat;
    document.getElementById("saved-budget-limit").textContent = newLimit;
    document.getElementById("saved-budget-spent").textContent = currentBudget.spent;
    editDialog.close();
    savedDialog.showModal();
  });

  // Từ Tạo ngân sách -> Lưu -> Đã lưu thay đổi
  document.getElementById("form-create-budget")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newCat = document.getElementById("create-category").value;
    const newLimit = document.getElementById("create-limit").value;
    document.getElementById("saved-budget-category").textContent = newCat;
    document.getElementById("saved-budget-limit").textContent = newLimit;
    document.getElementById("saved-budget-spent").textContent = "0 VND";
    document.getElementById("popup-create-budget").close();
    savedDialog.showModal();
  });

  // Từ Chi tiết -> Xóa -> Xác nhận xóa?
  document.getElementById("btn-open-delete-budget")?.addEventListener("click", () => {
    detailDialog.close();
    document.getElementById("delete-budget-name").textContent = currentBudget.name;
    document.getElementById("delete-budget-spent").textContent = currentBudget.spent;
    deleteDialog.showModal();
  });

  // Từ Xác nhận xóa? -> Đã xóa ngân sách
  document.getElementById("btn-confirm-delete-budget")?.addEventListener("click", () => {
    deleteDialog.close();
    deletedDialog.showModal();
  });

  // Đánh dấu tất cả thông báo đã đọc
  document.getElementById("btn-mark-all-read")?.addEventListener("click", () => {
    document.querySelectorAll(".notif-item.is-unread").forEach((item) => {
      item.classList.remove("is-unread");
    });
  });
});