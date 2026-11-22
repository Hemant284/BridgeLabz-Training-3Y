(() => {
  const maximumCharacters = 100;
  const textInput = document.querySelector("#character-input");
  const counter = document.querySelector("#character-counter");
  const resetButton = document.querySelector("#reset-character-input");

  function updateCounter() {
    const remaining = maximumCharacters - textInput.value.length;
    counter.textContent = `${remaining} ${remaining === 1 ? "character" : "characters"} remaining`;
    counter.classList.toggle("warning", remaining <= 20 && remaining > 0);
    counter.classList.toggle("danger", remaining === 0);
  }

  // Block insertions that would exceed the limit, including paste and drag/drop input.
  textInput.addEventListener("beforeinput", (event) => {
    if (!event.inputType.startsWith("insert")) return;

    const selectionLength = textInput.selectionEnd - textInput.selectionStart;
    const insertedText = event.data || "";
    if (textInput.value.length - selectionLength + insertedText.length > maximumCharacters) {
      event.preventDefault();
    }
  });

  textInput.addEventListener("paste", (event) => {
    const pastedText = event.clipboardData.getData("text");
    const selectionLength = textInput.selectionEnd - textInput.selectionStart;
    if (textInput.value.length - selectionLength + pastedText.length > maximumCharacters) {
      event.preventDefault();
    }
  });

  textInput.addEventListener("input", updateCounter);
  resetButton.addEventListener("click", () => {
    textInput.value = "";
    updateCounter();
    textInput.focus();
  });

  updateCounter();
})();
