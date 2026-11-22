(() => {
  const gallery = document.querySelector("#image-gallery");
  const modal = document.querySelector("#gallery-modal");
  const modalPanel = modal.querySelector(".modal-panel");
  const modalImage = document.querySelector("#modal-image");
  const closeButton = document.querySelector("#close-gallery-modal");

  function closeModal() {
    modal.hidden = true;
    modalImage.removeAttribute("src");
  }

  gallery.addEventListener("click", (event) => {
    const thumbnail = event.target.closest("img");
    if (!thumbnail) return;

    modalImage.src = thumbnail.currentSrc || thumbnail.src;
    modalImage.alt = thumbnail.alt;
    modal.hidden = false;
    closeButton.focus();
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  // Keep clicks inside the preview from bubbling to the backdrop.
  modalPanel.addEventListener("click", (event) => event.stopPropagation());
  closeButton.addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
})();
