(() => {
  const trackingBox = document.querySelector("#mouse-box");
  const coordinates = document.querySelector("#mouse-coordinates");

  trackingBox.addEventListener("mousemove", (event) => {
    coordinates.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY}`;
  });

  trackingBox.addEventListener("dblclick", (event) => {
    trackingBox.querySelector(".mouse-dot")?.remove();

    const bounds = trackingBox.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "mouse-dot";
    dot.setAttribute("aria-hidden", "true");
    dot.style.left = `${event.clientX - bounds.left}px`;
    dot.style.top = `${event.clientY - bounds.top}px`;
    trackingBox.append(dot);
  });
})();
