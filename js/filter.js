document.addEventListener("DOMContentLoaded", () => {
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  const items = Array.from(document.querySelectorAll(".menu-item"));
  const status = document.getElementById("filter-status");

  if (!buttons.length || !items.length) return;

  const setCategory = (category) => {
    let shown = 0;

    items.forEach((item) => {
      const match = category === "all" || item.dataset.category === category;
      item.classList.toggle("is-hidden", !match);
      if (match) shown += 1;
    });

    buttons.forEach((btn) => {
      const active = btn.dataset.category === category;
      btn.classList.toggle("is-active", active);
      btn.classList.toggle("btn-secondary", !active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (status) {
      if (shown === 0) {
        status.textContent = "No menu items in this category right now.";
      } else if (category === "all") {
        status.textContent = `Showing all ${shown} menu items.`;
      } else {
        const label = category.replace("-", " ");
        status.textContent = `Showing ${shown} ${label} item${shown === 1 ? "" : "s"}.`;
      }
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setCategory(btn.dataset.category || "all");
    });
  });

  const initial = buttons.find((btn) => btn.classList.contains("is-active"));
  setCategory(initial ? initial.dataset.category || "all" : "all");
});