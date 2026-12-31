// js/tabs.js — Member 1 (Haidah): Accessible Tab Panels for Café Highlights
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll('[role="tab"]');
  const tabPanels = document.querySelectorAll('[role="tabpanel"]');

  if (!tabButtons.length) return;

  function activateTab(selectedTab) {
    // Reset all tabs and hide all panels
    tabButtons.forEach((btn) => {
      btn.setAttribute("aria-selected", "false");
      btn.setAttribute("tabindex", "-1");
      btn.classList.remove("active");
    });

    tabPanels.forEach((panel) => {
      panel.hidden = true;
    });

    // Activate clicked/selected tab and show matching panel
    selectedTab.setAttribute("aria-selected", "true");
    selectedTab.removeAttribute("tabindex");
    selectedTab.classList.add("active");

    const targetPanelId = selectedTab.getAttribute("aria-controls");
    const targetPanel = document.getElementById(targetPanelId);
    if (targetPanel) {
      targetPanel.hidden = false;
    }
  }

  tabButtons.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));

    // Keyboard navigation (Left/Right arrows) for accessibility
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        const nextTab = tabButtons[(index + 1) % tabButtons.length];
        nextTab.focus();
        activateTab(nextTab);
      } else if (e.key === "ArrowLeft") {
        const prevTab = tabButtons[(index - 1 + tabButtons.length) % tabButtons.length];
        prevTab.focus();
        activateTab(prevTab);
      }
    });
  });
});