(() => {
  const dropdown = document.querySelector("#custom-dropdown");
  const toggleButton = document.querySelector("#dropdown-toggle");
  const options = document.querySelector("#dropdown-options");

  function setOpen(isOpen) {
    options.hidden = !isOpen;
    toggleButton.setAttribute("aria-expanded", String(isOpen));
  }

  // Capture outside clicks before the dropdown's own click handlers run.
  document.addEventListener(
    "click",
    (event) => {
      if (!dropdown.contains(event.target)) setOpen(false);
    },
    true,
  );

  toggleButton.addEventListener("click", () => {
    setOpen(options.hidden);
  });

  options.addEventListener("click", (event) => {
    const option = event.target.closest("[data-option]");
    if (!option) return;

    toggleButton.textContent = option.dataset.option;
    setOpen(false);
    toggleButton.focus();
  });
})();
