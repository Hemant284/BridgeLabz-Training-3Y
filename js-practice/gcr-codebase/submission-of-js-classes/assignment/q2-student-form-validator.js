"use strict";

(() => {
  const validationRules = {
    name: /^[A-Za-z]+$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^\d{10}$/,
    password: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
  };
  const exampleStudent = { name: "AshaRao", email: "asha@example.com", phone: "9876543210", password: "Learn1!" };

  function validateStudent(values) {
    return Object.fromEntries(
      Object.entries(validationRules).map(([field, rule]) => [field, rule.test(values[field] || "")]),
    );
  }

  if (typeof document === "undefined") {
    console.log("Student validation example:", validateStudent(exampleStudent));
    return;
  }

  const form = document.querySelector("#student-form");
  const result = document.querySelector("#student-form-result");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());
    const validation = validateStudent(values);
    let allValid = true;

    Object.keys(validationRules).forEach((field) => {
      const input = form.elements.namedItem(field);
      const error = document.querySelector(`#student-${field}-error`);
      input.classList.toggle("valid", validation[field]);
      input.classList.toggle("invalid", !validation[field]);
      error.textContent = validation[field] ? "" : `Please enter a valid ${field}.`;
      if (!validation[field]) allValid = false;
    });

    result.textContent = allValid ? "Student details are valid." : "Please correct the highlighted fields.";
  });
})();
