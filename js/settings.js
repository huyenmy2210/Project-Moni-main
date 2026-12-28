document.addEventListener("DOMContentLoaded", () => {

  const toast = document.getElementById("settings-toast");
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function formatCurrency(amount) {
    const currency = document.getElementById("system-currency")?.value || "VND";
    const num = Number(amount) || 0;
    return `${num.toLocaleString("vi-VN")} ${currency}`;
  }

  function getInitials(name) {
    const parts = (name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "AN";
    return parts[parts.length - 1].slice(0, 2).toUpperCase();
  }

  // ==================== CHUYỂN TAB CÀI ĐẶT ====================
  const tabs = document.querySelectorAll("[data-settings-tab]");
  const panels = document.querySelectorAll("[data-settings-panel]");

  function activateTab(tabName, updateHash = true) {
    const valid = ["profile", "wallets", "categories", "system"];
    const target = valid.includes(tabName) ? tabName : "profile";

    tabs.forEach((tab) => {
      const isActive = tab.dataset.settingsTab === target;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.settingsPanel !== target;
    });

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.settingsTab));
  });

  document.querySelectorAll("[data-tab-jump]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      activateTab(link.dataset.tabJump);
    });
  });

  if (window.location.hash) {
    activateTab(window.location.hash.slice(1), false);
  }

  // ==================== POPUP HỒ SƠ CÁ NHÂN ====================
  const nameInput = document.getElementById("profile-name");
  const emailInput = document.getElementById("profile-email");
  const btnEditProfile = document.getElementById("btn-edit-profile");

  const editProfileDialog = document.getElementById("popup-edit-profile");
  const editProfileForm = document.getElementById("form-edit-profile");
  const editNameInput = document.getElementById("edit-profile-name");
  const editEmailDisplay = document.getElementById("edit-profile-email");

  const updatedProfileDialog = document.getElementById("popup-profile-updated");
  const updatedNameDisplay = document.getElementById("updated-profile-name");
  const updatedEmailDisplay = document.getElementById("updated-profile-email");

  btnEditProfile?.addEventListener("click", () => {
    if (editNameInput) editNameInput.value = nameInput?.value || "";
    if (editEmailDisplay) editEmailDisplay.textContent = emailInput?.value || "";
    editProfileDialog?.showModal();
    editNameInput?.focus();
  });

  editProfileForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = (editNameInput?.value || "").trim();
    const currentEmail = emailInput?.value || "";
    if (!newName) return;

    if (nameInput) nameInput.value = newName;
    document.querySelectorAll("[data-user-name]").forEach((el) => {
      el.textContent = newName;
    });
    const initials = getInitials(newName);
    document.querySelectorAll("[data-user-initials]").forEach((el) => {
      el.textContent = initials;
    });

    if (updatedNameDisplay) updatedNameDisplay.textContent = newName;
    if (updatedEmailDisplay) updatedEmailDisplay.textContent = currentEmail;

    editProfileDialog?.close();
    updatedProfileDialog?.showModal();
  });

  // ==================== POPUP QUẢN LÝ VÍ ====================
  const walletList = document.getElementById("wallet-list");

  const addWalletDialog = document.getElementById("popup-add-wallet");
  const addWalletForm = document.getElementById("form-add-wallet");
  const addWalletNameInput = document.getElementById("add-wallet-name");
  const addWalletBalance = document.getElementById("add-wallet-balance");

  const editWalletDialog = document.getElementById("popup-edit-wallet");
  const editWalletForm = document.getElementById("form-edit-wallet");
  const editWalletNameInput = document.getElementById("edit-wallet-name");
  const editWalletBalance = document.getElementById("edit-wallet-balance");

  const deleteWalletDialog = document.getElementById("popup-delete-wallet");
  const deleteWalletName = document.getElementById("delete-wallet-name");
  const cannotDeleteWalletDialog = document.getElementById("popup-cannot-delete-wallet");

  let activeWalletRow = null;

  function createWalletRow(name) {
    // Sao chép mẫu HTML rồi điền thông tin người dùng vừa nhập.
    const mau = document.getElementById("mau-wallet");
    const article = mau.content.firstElementChild.cloneNode(true);
    article.dataset.name = name;
    article.querySelector("strong").textContent = name;
    article.querySelector(".settings-item-copy span").textContent = formatCurrency(0);
    return article;
  }

  // Bấm "Thêm ví" -> mở popup "Thêm ví"
  document.getElementById("btn-add-wallet")?.addEventListener("click", () => {
    if (addWalletNameInput) addWalletNameInput.value = "";
    if (addWalletBalance) addWalletBalance.textContent = `Số dư · ${formatCurrency(0)}`;
    addWalletDialog?.showModal();
    addWalletNameInput?.focus();
  });

  // Bấm "Tạo" -> thêm ví mới vào danh sách
  addWalletForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (addWalletNameInput?.value || "").trim();
    if (!name) return;
    walletList?.appendChild(createWalletRow(name));
    addWalletDialog?.close();
    showToast("Đã thêm ví mới");
  });

  // Bấm icon bút / thùng rác trên từng ví
  walletList?.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-wallet]");
    if (editBtn) {
      activeWalletRow = editBtn.closest("[data-wallet-row]");
      if (editWalletNameInput) editWalletNameInput.value = activeWalletRow.dataset.name || "";
      if (editWalletBalance) {
        editWalletBalance.textContent = `Số dư · ${formatCurrency(activeWalletRow.dataset.balance)}`;
      }
      editWalletDialog?.showModal();
      editWalletNameInput?.focus();
      return;
    }

    const deleteBtn = e.target.closest("[data-delete-wallet]");
    if (deleteBtn) {
      activeWalletRow = deleteBtn.closest("[data-wallet-row]");
      const balance = Number(activeWalletRow.dataset.balance) || 0;
      if (balance > 0) {
        cannotDeleteWalletDialog?.showModal();
        return;
      }
      if (deleteWalletName) deleteWalletName.textContent = activeWalletRow.dataset.name || "";
      deleteWalletDialog?.showModal();
    }
  });

  // Bấm "Lưu" trong popup "Sửa ví"
  editWalletForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = (editWalletNameInput?.value || "").trim();
    if (!newName || !activeWalletRow) return;
    activeWalletRow.dataset.name = newName;
    activeWalletRow.querySelector("strong").textContent = newName;
    editWalletDialog?.close();
    showToast("Đã cập nhật tên ví");
  });

  // Bấm "Xóa" trong popup "Xóa ví?"
  document.getElementById("btn-confirm-delete-wallet")?.addEventListener("click", () => {
    if (activeWalletRow) {
      activeWalletRow.remove();
      activeWalletRow = null;
      showToast("Đã xóa ví");
    }
    deleteWalletDialog?.close();
  });

  // ==================== POPUP QUẢN LÝ DANH MỤC ====================
  const expenseList = document.getElementById("expense-category-list");
  const incomeList = document.getElementById("income-category-list");
  const categoryPanel = document.getElementById("panel-categories");

  const addCategoryDialog = document.getElementById("popup-add-category");
  const addCategoryForm = document.getElementById("form-add-category");
  const addCategoryNameInput = document.getElementById("add-category-name");
  const typeButtons = document.querySelectorAll("[data-category-type]");
  const iconButtons = document.querySelectorAll("#category-icon-grid .settings-icon-option");

  const editCategoryDialog = document.getElementById("popup-edit-category");
  const editCategoryForm = document.getElementById("form-edit-category");
  const editCategoryNameInput = document.getElementById("edit-category-name");
  const editCategoryIcon = document.getElementById("edit-category-icon");
  const editCategoryGroup = document.getElementById("edit-category-group");

  const deleteCategoryDialog = document.getElementById("popup-delete-category");
  const deleteCategoryName = document.getElementById("delete-category-name");

  let selectedCategoryType = "expense";
  let selectedCategoryIcon = "../assets/Icon/Lucide/Category/shopping-bag.svg";
  let activeCategoryRow = null;

  function setCategoryType(type) {
    selectedCategoryType = type === "income" ? "income" : "expense";
    typeButtons.forEach((btn) => {
      const isActive = btn.dataset.categoryType === selectedCategoryType;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  typeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setCategoryType(btn.dataset.categoryType));
  });

  iconButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      iconButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedCategoryIcon = btn.dataset.iconSrc;
    });
  });

  function createCategoryRow(name, type, iconSrc) {
    const label = type === "income" ? "Thu nhập" : "Chi tiêu";
    // Sao chép mẫu HTML rồi điền thông tin người dùng vừa nhập.
    const mau = document.getElementById("mau-category");
    const article = mau.content.firstElementChild.cloneNode(true);
    article.dataset.name = name;
    article.dataset.type = type;
    article.querySelector("img").src = iconSrc;
    article.querySelector("strong").textContent = name;
    article.querySelector(".settings-item-copy span").textContent = label;
    return article;
  }

  // Bấm "Thêm danh mục" -> mở popup "Thêm danh mục"
  document.getElementById("btn-add-category")?.addEventListener("click", () => {
    if (addCategoryNameInput) addCategoryNameInput.value = "";
    setCategoryType("expense");
    iconButtons.forEach((b, idx) => b.classList.toggle("is-active", idx === 0));
    selectedCategoryIcon = iconButtons[0]?.dataset.iconSrc || "../assets/Icon/Lucide/Category/shopping-bag.svg";
    addCategoryDialog?.showModal();
    addCategoryNameInput?.focus();
  });

  // Bấm "Tạo" -> thêm vào đúng cột Chi tiêu / Thu nhập
  addCategoryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (addCategoryNameInput?.value || "").trim();
    if (!name) return;
    const targetList = selectedCategoryType === "income" ? incomeList : expenseList;
    targetList?.appendChild(createCategoryRow(name, selectedCategoryType, selectedCategoryIcon));
    addCategoryDialog?.close();
    showToast("Đã thêm danh mục mới");
  });

  // Bấm icon bút / thùng rác trên từng danh mục
  categoryPanel?.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-category]");
    if (editBtn) {
      activeCategoryRow = editBtn.closest("[data-category-row]");
      const iconSrc = activeCategoryRow.querySelector(".settings-item-icon img")?.getAttribute("src") || "";
      const isIncome = activeCategoryRow.dataset.type === "income";
      if (editCategoryNameInput) editCategoryNameInput.value = activeCategoryRow.dataset.name || "";
      if (editCategoryIcon && iconSrc) editCategoryIcon.src = iconSrc;
      if (editCategoryGroup) editCategoryGroup.textContent = isIncome ? "Nhóm thu nhập" : "Nhóm chi tiêu";
      editCategoryDialog?.showModal();
      editCategoryNameInput?.focus();
      return;
    }

    const deleteBtn = e.target.closest("[data-delete-category]");
    if (deleteBtn) {
      activeCategoryRow = deleteBtn.closest("[data-category-row]");
      if (deleteCategoryName) deleteCategoryName.textContent = activeCategoryRow.dataset.name || "";
      deleteCategoryDialog?.showModal();
    }
  });

  // Bấm "Lưu" trong popup "Sửa danh mục"
  editCategoryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = (editCategoryNameInput?.value || "").trim();
    if (!newName || !activeCategoryRow) return;
    activeCategoryRow.dataset.name = newName;
    activeCategoryRow.querySelector("strong").textContent = newName;
    editCategoryDialog?.close();
    showToast("Đã cập nhật tên danh mục");
  });

  // Bấm "Xóa" trong popup "Xóa danh mục?"
  document.getElementById("btn-confirm-delete-category")?.addEventListener("click", () => {
    if (activeCategoryRow) {
      activeCategoryRow.remove();
      activeCategoryRow = null;
      showToast("Đã xóa danh mục");
    }
    deleteCategoryDialog?.close();
  });

  // ==================== ĐỒNG BỘ CHẾ ĐỘ SÁNG / TỐI ====================
  document.addEventListener("moni:theme", ({ detail }) => {
    showToast(detail === "dark" ? "Đã chọn chế độ tối" : "Đã chọn chế độ sáng");
  });

  // ==================== ĐƠN VỊ TIỀN TỆ & NGÔN NGỮ ====================
  document.getElementById("system-currency")?.addEventListener("change", (e) => {
    document.querySelectorAll("[data-wallet-row]").forEach((row) => {
      row.querySelector(".settings-item-copy span").textContent = formatCurrency(row.dataset.balance);
    });
    showToast(`Đã đổi đơn vị tiền tệ sang ${e.target.value}`);
  });

  document.getElementById("system-language")?.addEventListener("change", (e) => {
    const label = e.target.value === "en" ? "English" : "Tiếng Việt";
    showToast(`Đã chọn ngôn ngữ: ${label}`);
  });

  // ==================== THÔNG BÁO ====================
  document.getElementById("btn-mark-all-read")?.addEventListener("click", () => {
    document.querySelectorAll(".notif-item.is-unread").forEach((item) => {
      item.classList.remove("is-unread");
    });
    showToast("Đã đánh dấu tất cả đã đọc");
  });
});
