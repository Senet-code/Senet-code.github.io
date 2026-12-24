/* Minimal progressive enhancement for the landing page navigation */
(() => {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.getElementById("primary-navigation");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.dataset.open = String(open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  };

  setOpen(false);

  toggle.addEventListener("click", () => {
    setOpen(menu.dataset.open !== "true");
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.dataset.open === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  const desktop = window.matchMedia("(min-width: 761px)");
  desktop.addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
})();
