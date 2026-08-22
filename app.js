(function () {
  "use strict";

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const indicator = document.querySelector(".active-tab-indicator");

  function activate(tab, setFocus = false) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;

      const panel = document.getElementById(item.getAttribute("aria-controls"));
      panel.hidden = !selected;
      panel.classList.toggle("active", selected);
    });

    updateIndicator(tab);
    history.replaceState(null, "", `#${tab.id.replace("tab-", "")}`);
    if (setFocus) tab.focus();
  }

  function updateIndicator(activeTab) {
    if (!indicator || !activeTab) return;
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }

  function activateFromHash() {
    const targetId = location.hash.replace("#", "") || "overview";
    const matchingTab = document.getElementById(`tab-${targetId}`);
    activate(matchingTab || tabs[0]);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        activate(tabs[nextIndex], true);
      }
    });
  });

  document.querySelectorAll("[data-goto]").forEach((button) => {
    button.addEventListener("click", () => {
      const targetTab = document.getElementById(`tab-${button.dataset.goto}`);
      if (targetTab) activate(targetTab);
    });
  });

  window.addEventListener("hashchange", activateFromHash);
  window.addEventListener("resize", () => {
    const activeTab = document.querySelector('[role="tab"][aria-selected="true"]');
    updateIndicator(activeTab);
  });
  window.addEventListener("load", activateFromHash);

  activateFromHash();
})();
