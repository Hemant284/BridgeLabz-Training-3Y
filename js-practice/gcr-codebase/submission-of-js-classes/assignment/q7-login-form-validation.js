"use strict";

function validateCredentials(username, password) {
  const errors = [];
  if (username.length < 5) errors.push("Username must be at least 5 characters.");
  if (password.length < 8) errors.push("Password must be at least 8 characters.");
  if (!/[0-9]/.test(password)) errors.push("Password must include a number.");
  if (!/[A-Z]/.test(password)) errors.push("Password must include an uppercase letter.");
  if (!/[a-z]/.test(password)) errors.push("Password must include a lowercase letter.");
  if (!/[^A-Za-z0-9]/.test(password)) errors.push("Password must include a special character.");
  return errors;
}

if (typeof document === "undefined") {
  console.log("Example validation:", validateCredentials("student1", "LearnJS1!"));
} else {
  const loginForm = document.querySelector("#login-form");
  const result = document.querySelector("#login-result");

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = document.querySelector("#login-username").value.trim();
    const password = document.querySelector("#login-password").value;
    const errors = validateCredentials(username, password);
    document.querySelector("#login-username-error").textContent =
      username.length >= 5 ? "" : "Username must be at least 5 characters.";
    document.querySelector("#login-password-error").textContent = errors
      .filter((message) => message.startsWith("Password"))
      .join(" ");
    result.textContent = errors.length === 0 ? "Login validation successful." : "Please correct the errors above.";
  });
}
