(() => {
  const form = document.querySelector("#validation-form");
  const fields = {
    name: document.querySelector("#validation-name"),
    email: document.querySelector("#validation-email"),
    password: document.querySelector("#validation-password"),
  };
  const errors = {
    name: document.querySelector("#name-error"),
    email: document.querySelector("#email-error"),
    password: document.querySelector("#password-error"),
  };
  const successMessage = document.querySelector("#validation-success");
  let hasSubmitted = false;

  function getError(fieldName) {
    const value = fields[fieldName].value.trim();
    if (fieldName === "name" && !value) return "Name is required.";
    if (fieldName === "email") {
      const atIndex = value.indexOf("@");
      if (!value) return "Email is required.";
      if (atIndex <= 0 || atIndex === value.length - 1) return "Enter an email containing @.";
    }
    if (fieldName === "password") {
      if (!value) return "Password is required.";
      if (value.length < 6) return "Password must be at least 6 characters.";
    }
    return "";
  }

  function validateField(fieldName) {
    const message = getError(fieldName);
    errors[fieldName].textContent = message;
    fields[fieldName].setAttribute("aria-invalid", String(Boolean(message)));
    return message === "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    hasSubmitted = true;
    const isValid = Object.keys(fields).map(validateField).every(Boolean);
    successMessage.hidden = !isValid;
  });

  Object.entries(fields).forEach(([fieldName, input]) => {
    input.addEventListener("input", () => {
      successMessage.hidden = true;
      if (hasSubmitted) validateField(fieldName);
    });
  });
})();
