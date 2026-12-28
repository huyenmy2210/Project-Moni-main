(function () {
  const goalsData = {
    "Quỹ du lịch": {
      name: "Quỹ du lịch",
      target: "20.000.000 VND",
      saved: "15.000.000 VND",
      remaining: "5.000.000 VND",
      deadline: "30/06/2027",
    },
    "Quỹ dự phòng": {
      name: "Quỹ dự phòng",
      target: "20.000.000 VND",
      saved: "20.000.000 VND",
      remaining: "0 VND",
      deadline: "30/06/2027",
    },
    "Mua xe": {
      name: "Mua xe",
      target: "20.000.000 VND",
      saved: "10.000.000 VND",
      remaining: "10.000.000 VND",
      deadline: "30/06/2027",
    },
  };

  let activeGoal = goalsData["Quỹ du lịch"];

  // Bấm vào toàn bộ nút tháng đều mở popup
  document.querySelector(".goals-period")?.addEventListener("click", () => {
    document.getElementById("goals-month-popup").showModal();
  });

  document.querySelector(".goals-create-button")?.addEventListener("click", () => {
    document.getElementById("goal-create-popup").showModal();
  });

  // Chọn tháng
  const periodLabel = document.querySelector(".goals-period strong");
  const monthButtons = document.querySelectorAll(".month-option");
  monthButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const month = btn.dataset.month;
      if (periodLabel) periodLabel.textContent = `Tháng ${month}, 2026`;
      monthButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      btn.closest("dialog")?.close();
    });
  });

  // Mở chi tiết mục tiêu khi bấm vào từng thẻ .goal-card
  const detailPopup = document.getElementById("goal-detail-popup");
  document.querySelectorAll(".goal-card").forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
      const title = card.querySelector("h3")?.textContent.trim();
      activeGoal = goalsData[title] || activeGoal;

      document.getElementById("detail-goal-title").textContent = activeGoal.name;
      document.getElementById("detail-goal-target").textContent = activeGoal.target;
      document.getElementById("detail-goal-saved").textContent = activeGoal.saved;
      document.getElementById("detail-goal-remaining").textContent = activeGoal.remaining;
      document.getElementById("detail-goal-deadline").textContent = activeGoal.deadline;

      document.getElementById("btn-open-deposit").style.display =
        activeGoal.remaining === "0 VND" ? "none" : "grid";

      detailPopup.showModal();
    });
  });

  // Tạo mục tiêu
  document.getElementById("goal-create-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("created-goal-name").textContent =
      document.getElementById("create-goal-name").value;
    document.getElementById("created-goal-amount").textContent =
      document.getElementById("create-goal-amount").value;
    document.getElementById("goal-create-popup").close();
    document.getElementById("goal-created-popup").showModal();
  });

  // Nạp tiền
  document.getElementById("btn-open-deposit")?.addEventListener("click", () => {
    detailPopup.close();
    document.getElementById("goal-deposit-popup").showModal();
  });

  document.getElementById("goal-deposit-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("goal-deposit-popup").close();
    document.getElementById("goal-deposited-popup").showModal();
  });

  // Rút tiền
  document.getElementById("btn-open-withdraw")?.addEventListener("click", () => {
    detailPopup.close();
    document.getElementById("goal-withdraw-popup").showModal();
  });

  document.getElementById("goal-withdraw-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("goal-withdraw-popup").close();
    document.getElementById("goal-withdrawn-popup").showModal();
  });

  // Chỉnh sửa mục tiêu
  document.getElementById("btn-open-edit-goal")?.addEventListener("click", () => {
    detailPopup.close();
    document.getElementById("edit-goal-name").value = activeGoal.name;
    document.getElementById("edit-goal-amount").value = activeGoal.target;
    document.getElementById("edit-goal-date").value = activeGoal.deadline;
    document.getElementById("goal-edit-popup").showModal();
  });

  document.getElementById("goal-edit-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("saved-goal-name").textContent =
      document.getElementById("edit-goal-name").value;
    document.getElementById("saved-goal-amount").textContent =
      document.getElementById("edit-goal-amount").value;
    document.getElementById("saved-goal-saved").textContent = activeGoal.saved;
    document.getElementById("goal-edit-popup").close();
    document.getElementById("goal-saved-popup").showModal();
  });

  // Xóa mục tiêu
  document.getElementById("btn-open-delete-goal")?.addEventListener("click", () => {
    detailPopup.close();
    document.getElementById("delete-goal-name").textContent = activeGoal.name;
    document.getElementById("goal-delete-popup").showModal();
  });

  document.getElementById("btn-confirm-delete-goal")?.addEventListener("click", () => {
    document.getElementById("goal-delete-popup").close();
  });

  // Đánh dấu đã đọc tất cả thông báo
  document.getElementById("btn-mark-all-read")?.addEventListener("click", () => {
    document.querySelectorAll("#popup-notifications .notif-item").forEach((item) => {
      item.classList.remove("is-unread");
    });
  });
})();
