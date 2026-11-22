(() => {
  const themeButtons = document.querySelectorAll("[data-theme-button]");
  const availableThemes = new Set(["light", "dark", "blue"]);

  function applyTheme(theme) {
    if (!availableThemes.has(theme)) return;

    document.body.setAttribute("class", `theme-${theme}`);
    document.body.setAttribute("data-theme", theme);
    themeButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.themeButton === theme));
    });
  }

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => applyTheme(button.dataset.themeButton));
  });

  applyTheme("light");
})();
